import * as T from 'three';
import { GLTFLoader } from './vendor/GLTFLoader.js';


const vertexShader = `
attribute float _finish;
uniform mat4 opened, closed;
uniform vec3 home;
uniform vec4 chart, closedUV;
uniform vec3 tint[20];
uniform vec2 metal[20];
varying vec3 surface, rest, base;
varying vec4 uvPair;
varying vec2 mr;
vec2 projectUV(vec4 v,vec4 c){
  return (vec2(.5,-.5)*v.xy/v.w+.5)*c.xy+c.zw;
}
void main(){
 rest=position;
 surface=(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*vec4(surface,1.);
 uvPair=vec4(projectUV(opened*vec4(position,1.),chart),projectUV(closed*vec4(position+home,1.),closedUV));
 base=tint[int(_finish+.5)]; mr=metal[int(_finish+.5)];
}
`;
const fragmentShader=`
uniform sampler2D silver, coating, folded;
uniform vec3 eye, key;
uniform float blade, intensity, focus, low, remap, part;
varying vec3 surface,rest,base;
varying vec4 uvPair;
varying vec2 mr;
float rule(float x){return 1.-smoothstep(.05,.89,abs(fract(x+.5)-.5)/max(.0001,fwidth(x)));}
void main(){
 vec3 n=normalize(cross(dFdx(surface),dFdy(surface)));
 vec3 v=normalize(eye-surface);
 float nv=abs(dot(n,v));
 vec3 reflection=reflect(-v,n);
 float rim=pow(1.-nv,3.);
 float solar=max(0.,dot(n,key));
 float sheen=pow(max(0.,dot(reflection,key)),14.+54.*(1.-mr.y));
 vec3 fallback=sqrt(base)*(.38+.33*solar)+vec3(.22*rim+.09*sheen);
 vec4 film=texture2D(silver,uvPair.xy);
 vec4 wrap=texture2D(folded,uvPair.zw);
 vec4 ink=texture2D(coating,uvPair.xy);
 vec3 physical=mix(fallback,film.rgb,smoothstep(.05,.76,film.a));
 physical=mix(physical,wrap.rgb,remap*smoothstep(.05,.78,wrap.a));
 physical=physical*(intensity+.045*(solar-.44))+(sheen*.103+rim*.025)*mr.x;
 float angle=atan(rest.y,rest.x)/6.2831853;
 float marks=.19*rule(rest.z*3.)+.165*rule(angle*40.);
 if(part==16.)marks=.25*rule(length(rest.xy)*5.)+.18*rule(angle*48.);
 if(part>21.&&part<29.)marks=.13*rule(rest.x*6.35);
 vec3 cyan=vec3(.27,.77,1.);
 vec3 dark=vec3(.027,.11,.22)*(.8+.41*solar)+cyan*(rim*.25+marks);
 vec3 digital=mix(dark,ink.rgb,smoothstep(.07,.76,ink.a)) + cyan*(marks*.18+.057*rim);
 float delta=dot(surface,vec3(.45,.25,1.))-blade;
 float mask=smoothstep(-.55,.41,delta);
 float wave=exp(-delta*delta*38.)+.23*exp(-abs(delta)*2.7);
 vec3 color=mix(physical,digital,mask);
 color+=wave*vec3(.55,1.,1.18);
 color*=1.-.46*low;
 color+=focus*(.29*color+vec3(.23,.39,.50)*(.63+.47*solar+.4*rim));
 gl_FragColor=vec4(color,1.);
}
`;
// The matrix supplied by Blender is the combined camera projection in the assembly coordinate system.
const groups=[[22,23,24,26,27,28],[1],[8,9,10,11],[16],[29,30,51,52],[17],[20],[53]];
const matrix=a=>new T.Matrix4().set(...a);
const mix=(x,y,t)=>x+(y-x)*t;
export async function build(canvas){
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
 renderer.setClearColor(0,0);
 const camera=new T.Camera(),scene=new T.Scene();
 const tex=new T.TextureLoader();
 const [model,rig,...maps]=await Promise.all([
  new GLTFLoader().loadAsync('./native/hubble/Hubble.glb'),
  fetch('./native/hubble/rig.json').then(r=>r.json()),
  ...['finish0','finish1','shell0'].map(f=>tex.loadAsync('./native/hubble/'+f+'.webp'))
 ]);
 for(const t of maps){t.flipY=false;t.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());t.needsUpdate=true}
 const {keys,materials}=rig;
 const shared={
  opened:{value:matrix(keys[40].view)},closed:{value:matrix(keys[0].view)},
  tint:{value:materials.map(x=>new T.Vector3(...x))},
  metal:{value:materials.map(x=>new T.Vector2(x[3],x[4]))},
  silver:{value:maps[0]},coating:{value:maps[1]},folded:{value:maps[2]},
  eye:{value:new T.Vector3()},key:{value:new T.Vector3()},blade:{value:20},intensity:{value:1},remap:{value:1}
 };
 const pieces=[];
 model.scene.traverse(o=>{
  if(!o.isMesh)return;
  const id=o.userData.part;
  o.frustumCulled=false;
  o.userData.group=groups.findIndex(g=>g.includes(id))+1;
  o.material=new T.ShaderMaterial({vertexShader,fragmentShader,side:T.DoubleSide,uniforms:{
    ...shared,part:{value:id},home:{value:new T.Vector3(...keys[0].parts[id])},
    chart:{value:new T.Vector4(...rig.uv[id])},closedUV:{value:new T.Vector4(...rig.shell[id])},
    focus:{value:0},low:{value:0}
  }});
  pieces.push(o);
 });
 scene.add(model.scene);
 const state={pose:0,camera:0,blade:18,key:.14,exposure:1,dim:0};
 const targets=new Array(9).fill(0);

 // Compress the long stationary lead-in while retaining the original motion curves.
 const timing=[[0,0],[24,67],[53,97],[141,141],[240,240],[275,309],[411,399],[443,425],[480,480]];
 function sample(clock){
  let n=1;
  while(n<timing.length-1&&clock>timing[n][0])n++;
  const [a,b]=timing[n-1],[c,d]=timing[n];
  const t=mix(b,d,(clock-a)/(c-a));
  const f=Math.min(80,Math.max(0,t/6)),i=Math.min(Math.floor(f),79);
  return [keys[i],keys[i+1],f-i];
 }
 function paint(reveal){
  const [a,b,t]=sample(state.camera),[p,q,u]=sample(state.pose);
  camera.projectionMatrix.set(...a.view.map((x,k)=>mix(x,b.view[k],t)));
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  shared.eye.value.set(...a.eye.map((x,k)=>mix(x,b.eye[k],t)));
  shared.key.value.set(.42+state.key,.72,-.8+state.key).normalize();
  shared.intensity.value=state.exposure;
  shared.blade.value=state.blade;
  shared.remap.value=1-T.MathUtils.smoothstep(Math.min(state.pose,480-state.pose),90,154);
  for(const o of pieces){
   const id=o.userData.part,group=o.userData.group;
   o.position.set(...p.parts[id].map((x,k)=>mix(x,q.parts[id][k],u)));
   o.material.uniforms.focus.value=targets[group]*reveal;
   o.material.uniforms.low.value=state.dim*reveal*(1-targets[group]);
  }
  renderer.render(scene,camera);
 }
 function resize(){
  const w=canvas.parentElement.offsetWidth*parseFloat(canvas.getRootNode().getElementById("plate").style.getPropertyValue("--scale"));
  const size=Math.round(Math.min(w*Math.max(devicePixelRatio,innerWidth<850?1:1.24),innerWidth<850?1152:1856)/16);
  renderer.setSize(16*size,9*size,false);
 }
 const caster=new T.Raycaster();
 function hit(x,y){
  const xy=new T.Vector3(x*2-1,1-y*2,.2).applyMatrix4(camera.projectionMatrixInverse);
  caster.set(shared.eye.value,xy.sub(shared.eye.value).normalize());
  return caster.intersectObjects(pieces,false)[0]?.object.userData.group||0;
 }
 resize();
 return {state,paint,resize,hit,lights:targets,stats:()=>renderer.info.render.triangles};
}
