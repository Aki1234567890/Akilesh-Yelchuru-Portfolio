import * as T from 'three';
import {eases} from './vendor/anime.esm.min.js';
const scope=document.getElementById('native-viewer').attachShadow({mode:'open'});
scope.innerHTML="<style>\n*{box-sizing:border-box}:host{display:block;margin:0;background:#030914;color:#eff6ff;font:15px \"Segoe UI\",Arial,sans-serif}main{height:525vh;height:525svh}section{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden;background:radial-gradient(ellipse at 50% 56%,#0d2342,#040b19 62%,#02060e);isolation:isolate}\ncanvas,svg,header,footer,article,nav,#notice{position:absolute}canvas,svg{inset:0;width:100%;height:100%}header{top:4%;left:4%;right:4%;font-weight:600;letter-spacing:-.5px}small,b{font:11px Consolas,monospace;color:#8cdffc;letter-spacing:1px}small{float:right;color:#c3d5ea}footer{text-align:center;width:100%;bottom:5%;font-size:clamp(19px,1.8vw,29px);letter-spacing:-.7px;pointer-events:none}p{color:#bdcfe3;font:14px/1.5 \"Segoe UI\",sans-serif;letter-spacing:0;margin:7px 0 0}article{top:50%;right:4%;width:27%;padding:clamp(15px,2vw,30px);background:#07172bf5;border:1px solid #395977;border-radius:13px;transform:translateY(-50%);opacity:0;pointer-events:none;transition:opacity .18s}h2{font-size:clamp(21px,1.9vw,30px);font-weight:400;margin:20px 0 8px;letter-spacing:-.5px}\nbutton{font:inherit;background:none;color:inherit;cursor:pointer;border:0;padding:0;touch-action:manipulation}button:focus-visible{outline:2px solid #83dfff;outline-offset:2px}#close{position:absolute;right:7px;top:6px;font-size:24px;color:#a8cce6;width:40px;height:40px}\nnav,svg{inset:0;pointer-events:none;opacity:0;transition:opacity .19s}svg{overflow:visible}nav button{position:absolute;text-align:left;font-size:clamp(12px,1.13vw,18px);height:42px;white-space:nowrap}nav button:hover,button:hover b{color:#8be6ff}nav b{margin-right:7px;font-size:.76em}section.inspect nav,section.inspect svg,section.detail article{opacity:1}section.inspect nav button,section.detail article{pointer-events:auto}#notice{top:49%;text-align:center;width:100%;color:#b4d7f2}aside{position:absolute;bottom:0;height:2px;background:#76cef3;width:100%;transform-origin:left;opacity:.5}\n.portrait footer{bottom:5%;font-size:clamp(18px,5vw,25px)}.portrait p{font-size:clamp(12px,3.4vw,15px)}.portrait header{font-size:14px}.portrait small{font-size:9px}.portrait nav{inset:auto 3% 15%;height:min(21%,192px);display:grid;grid-template-columns:1fr 1fr;gap:0 2%}.portrait nav button{position:static;height:auto;border-bottom:1px solid #34516b;font-size:clamp(11px,3.25vw,16px)}.portrait article{left:4%;right:4%;width:auto;top:auto;bottom:4%;transform:none;padding:17px}.portrait h2{margin:10px 0 6px;font-size:21px}\n@media(max-height:550px) and (orientation:landscape){header{font-size:12px}footer{font-size:16px;bottom:2%}p{font-size:11px;margin-top:3px}article{width:31%;right:2%}h2{font-size:18px;margin:10px 0 3px}nav button{font-size:11px}}\n@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n</style>\n<main><section><canvas aria-label=\"NASA Lunabotics Rover, interactive 2026 CAD assembly\"></canvas><header>Akilesh Yelchuru<small>NASA LUNABOTICS &nbsp; / &nbsp; 2026</small></header><svg aria-hidden=true></svg><nav inert aria-label=\"Inspect subsystems\"></nav><footer></footer><article inert aria-live=polite><button id=close aria-label=\"Close detail\">×</button><b></b><h2></h2><p></p><p></p></article><div id=notice>Preparing the CDR assembly…</div><aside></aside></section></main>\n";
const modelURL=new URL('./lunabotics.bin',import.meta.url);
const request=fetch(modelURL);
const [data,parts]=await fetch(new URL('./lunabotics.json',import.meta.url)).then(r=>r.json());
const limit=(x,min=0,max=1)=>Math.max(min,Math.min(max,x))
const mix=(a,b,t)=>a+(b-a)*t
function smooth(x){x=limit(x);return x*x*(3-2*x)}
const motion={at:0,goal:0,velocity:0,last:0,raf:0,chapter:0}
const progress=scope.querySelector('aside')
let running=false,previousProgress=-1
// Critical damping close to the target, smoothly limited speed on a fling.
// Substeps keep the acceleration curve independent of the display refresh rate.
function integrate(dt){
 const m=motion,n=Math.ceil(dt*240),h=dt/n
 for(let j=0;j<n;j++){
  const gap=m.goal-m.at
  const speed=4.6,wn=15
  const wanted=speed*Math.tanh(.5*wn*gap/speed)
  m.velocity+=(wanted-m.velocity)*(-Math.expm1(-2*wn*h))
  m.at=limit(m.at+h*m.velocity,0,end)
  if(Math.abs(gap)<.0015&&Math.abs(m.velocity)<.018){m.at=m.goal;m.velocity=0;break}
 }
}
function frame(now){
 const m=motion
 m.raf=0;running=true
 const dt=limit((now-m.last)*.001,0,.07)
 m.last=now
 if(m.at!==m.goal||m.velocity)integrate(dt)
 present(now)
 running=false
 if(m.at!==m.goal||m.velocity||highlight)m.raf=requestAnimationFrame(frame)
}
function wake(){
 if(running||motion.raf)return
 motion.last=performance.now()-5
 motion.raf=requestAnimationFrame(frame)
}
function follow(reset=false){
 const box=story.getBoundingClientRect(),u=limit(-box.top/Math.max(1,box.height-H)),m=motion
 if(u===previousProgress&&!reset)return
 previousProgress=u
 progress.style.transform='scaleX('+u+')'
 // Hubble's inspection interval, with a narrow hysteresis at both edges.
 const left=m.chapter===3?.476:.482,right=m.chapter===3?.729:.723
 if(u<left){m.chapter=0;m.goal=3*limit(u/.482)}
 else if(u>right){m.chapter=4;m.goal=3+3*limit((u-.723)/.277)}
 else{m.chapter=3;m.goal=3}
 if(reduce.matches)m.goal=m.chapter===3?3:u<left?0:end
 if(reset||reduce.matches||box.bottom<=0||box.top>=innerHeight){
  cancelAnimationFrame(m.raf);m.raf=0;m.at=m.goal;m.velocity=0
  present(performance.now());return
 }
 if(m.at!==m.goal||m.velocity||highlight)wake()
}

const $=s=>scope.querySelector(s),root=$('section'),story=$('main'),nav=$('nav'),svg=$('svg'),panel=$('article'),canvas=$('canvas'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
const names=['Structural chassis','Electrical enclosure','Drive screws','Motors & shafts','Drive pod frames','Actuator linkage','Auger rotors','Excavation tubes']
const info=[
['Structures','The central shaft, side members and braces tie the two drive pods together. The pivot brackets transfer excavation loads into this frame.','My role · Structures Lead, Panther Robotics'],
['Electrical integration','The box houses the rover electronics. Mounting plates secure it to the chassis, above the screw drives and behind the excavation assembly.','CDR · Electrical box mounts and plates'],
['Quad-screw mobility','Four helical drums propel the rover. As the flights turn, they push against loose regolith to generate thrust.','CDR · Two drive screws per pod'],
['Power transmission','The planetary gearboxes reduce motor speed and increase torque. The motor shafts transmit rotation into the drive assemblies.','CDR · MAXPlanetary three-stage gearboxes'],
['Drive structure','Side rails and bearing plates support the rotating shafts and maintain alignment between the two screw assemblies on each side.','CDR · Left and right drive pods'],
['Excavation control','The linear actuator changes the angle of the excavation assembly about its pivots. The actuator block and frame brackets carry the reaction forces.','CDR · PA-14, 4-inch stroke'],
['Material transport','The paired augers have opposite helical flights. Rotation moves collected material along the inside of the excavation tubes.','CDR · CW and CCW augers'],
['Excavation','The two housings surround the auger rotors and guide excavated material along the assembly. End plates locate the shaft bearings.','CDR · Left and right 30-inch tubes']]
const end=6,stops=[0,.92,1.65,3,end],model=true
let lastView='',highlight=null,portrait,W,H,selected=-1,active=false,hover=-1
const R=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'}),S=new T.Scene(),C=new T.OrthographicCamera(-1,1,1,-1,.01,50),groups=[],cache={},V=T.Vector3
const buf=await new Response((await request).body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
const light=new T.OrthographicCamera(-2,2,2,-2,.1,12),rt=new T.WebGLRenderTarget(1024,1024)
rt.depthTexture=new T.DepthTexture(1024,1024);light.position.set(-2.8,4,2.2);light.lookAt(0,0,.5);light.updateMatrixWorld()
const shadow=new T.MeshDepthMaterial(),shared={blade:{value:-2},sunMap:{value:rt.depthTexture},sunVP:{value:new T.Matrix4().multiplyMatrices(light.projectionMatrix,light.matrixWorldInverse)},eye:{value:new V()},coat:{value:0}}
const focus=names.map(()=>({value:0})),mats=new Map()
function material(g,color,metal,rough,line){
 const key=[g,...color,metal,rough,line].join()
 if(mats.has(key))return mats.get(key)
 const mat=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:!line,polygonOffset:!line,polygonOffsetFactor:1,polygonOffsetUnits:1,uniforms:{...shared,base:{value:new V(...color)},mr:{value:new T.Vector2(metal,rough)},focus:focus[g]},vertexShader:`
 varying vec3 surface;

 void main(){
 surface=(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(surface,1.);}`,fragmentShader:`
 varying vec3 surface;uniform vec3 base,eye;uniform vec2 mr;uniform float blade,focus,coat;uniform mat4 sunVP;uniform sampler2D sunMap;
 float rule(float x){float w=max(.0001,fwidth(x));return (1.-smoothstep(.03,.82,abs(fract(x+.5)-.5)/w))*smoothstep(.001,.025,w);}
 void main(){
 float d=blade-dot(surface,vec3(.91,.13,-.49)),mask=smoothstep(-.052,.052,d);
 ${line?`if(mask<.002)discard;gl_FragColor=vec4(.46,.84,1.,mask*(.72+.28*focus));`:`
 vec3 n=normalize(cross(dFdx(surface),dFdy(surface))),v=eye,r=reflect(-v,n);
 float rim=pow(1.-abs(dot(n,v)),2.6),sun=max(0.,dot(n,normalize(vec3(-.56,.8,.34))));
 float shade=1.;
 if(mask<1.){
 vec3 uv=(sunVP*vec4(surface+n*.0017,1.)).xyz*.5+.5;
 for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)shade-=.058*step(texture2D(sunMap,uv.xy+vec2(float(x),float(y))/1024.).x+.00023,uv.z);
 }
 float strip=pow(max(0.,dot(r,normalize(vec3(-.3,.7,-.7)))),12.)+pow(max(0.,dot(r,normalize(vec3(.6,.5,.4)))),24.);
 float band=exp(-abs(dot(r,normalize(vec3(.28,.94,-.2)))-.24)*(14.-mr.y*11.));
 float env=.3+.24*r.y+.45*smoothstep(.13,.29,r.y)+.47*exp(-abs(r.y+.33)*9.)+.4*strip+.61*band;
 vec3 physical=sqrt(base)*mix(.58+.75*sun,env+.22*sun,mr.x)+vec3(.75,.87,1.)*(rim*.24+strip*(.32-mr.y*.32)+.035+.08*band);
 physical*=shade;
 vec3 q=surface*40.;float marks=rule(q.x)+rule(q.y)+rule(q.z);
 vec3 digital=vec3(.04,.16,.31)*(.88+.7*sun)+vec3(.25,.69,1.)*(.48*rim+.07*marks+.13*strip);
 float wave=.83*exp(-d*d*4200.)+.25*exp(-abs(d)*23.);
 vec3 col=mix(physical,digital,mask)+vec3(.46,.91,1.05)*wave;
 col*=1.+min(focus,0.)*.58;col+=max(focus,0.)*vec3(.23,.49,.65)*(.58+.5*sun);
 gl_FragColor=vec4(col,1.-mask*.18*(1.-rim));`}}`})
 mat.forceSinglePass=true;mats.set(key,mat);return mat
}
const meshes=[],lines=[]
for(let [g,s,k,[color,metal,rough],ws] of parts){
 let [o,v,f,e,low,step]=data[k]
 if(!cache[k]){
 let values=Float32Array.from(new Uint16Array(buf,o,v),(x,i)=>low[i%3]+x*step[i%3]),I=v/3>65535?Uint32Array:Uint16Array
 let geo=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(values,3))
 o+=2*v+2*(v%2);geo.setIndex(new T.BufferAttribute(new I(buf,o,f),1));o+=f*I.BYTES_PER_ELEMENT;o+=o%4
 cache[k]=[geo,new T.BufferAttribute(new I(buf,o,e),1)]
 }
 let [geo,edges]=cache[k],group=groups[g*2+(s<0)]??=new T.Group()
 if(!group.parent)S.add(group)
 let mesh=new T.InstancedMesh(geo,material(g,color,metal,rough,false),ws.length)
 ws.forEach((w,i)=>mesh.setMatrixAt(i,new T.Matrix4().fromArray(w)))
 mesh.edgeIndex=edges;mesh.userData.g=g;meshes.push(mesh);group.add(mesh)
 if(e){
 let eg=new T.InstancedBufferGeometry().setAttribute('position',geo.attributes.position).setIndex(edges)
 eg.setAttribute('placement',mesh.instanceMatrix);eg.instanceCount=ws.length
 let obj=new T.LineSegments(eg,material(g,color,metal,rough,true));obj.frustumCulled=false;obj.renderOrder=2;group.add(obj);lines.push(obj)
 }
}
let grid=new T.GridHelper(8,80,0x3575a8,0x285885);grid.material.transparent=true;grid.material.opacity=.135;grid.material.onBeforeCompile=h=>{h.vertexShader="varying vec3 coord;\n"+h.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\ncoord=position;");h.fragmentShader="varying vec3 coord;\n"+h.fragmentShader.replace("#include <opaque_fragment>","diffuseColor.a*=1.-smoothstep(.55,2.1,length(coord.xz));\n#include <opaque_fragment>")};S.add(grid)

grid.position.z=.5;grid.renderOrder=-1
function place(t){


let target=new T.Vector3(0,0,.5);C.position.set(4.8-t*1.6,3.7+t*1.9,7.5);C.lookAt(target);C.updateMatrixWorld()
let bounds=new T.Box3()
groups.forEach((group,j)=>{
let s=j%2?-1:1,g=j>>1
group.position.set(...[[0,.25,-.13],[0,.78,-.27],[s*.92,-.43,0],[s*.64,.29,-.32],[s*.47,-.08,0],[.78,.65,-.12],[0,-.31,1.12],[0,.23,.96]][g]).multiplyScalar(t)
group.updateMatrixWorld()
for(let obj of group.children){

 if(obj.isLine)continue
 let a=obj.geometry.attributes.position,p=new T.Vector3(),m=new T.Matrix4()
 for(let h=0;h<obj.count;h++){obj.getMatrixAt(h,m);m.premultiply(obj.matrixWorld).premultiply(C.matrixWorldInverse);for(let z=0;z<a.count;z+=7)bounds.expandByPoint(p.fromBufferAttribute(a,z).applyMatrix4(m))}
}
})
let size=bounds.getSize(new T.Vector3()),center=bounds.getCenter(new T.Vector3())


return {size,center}
}
const fits=Array.from({length:25},(_,i)=>place(i/24))
const anchor=[],ray=new T.Raycaster(),buttons=names.map((name,i)=>{
 let b=document.createElement('button');b.innerHTML='<b>0'+(i+1)+'</b>'+name
 b.onclick=()=>select(i,true);b.onpointerenter=e=>{if(e.pointerType!='touch')over(i)};b.onpointerleave=()=>over(-1)
 nav.append(b);return b
})
const camSize=new V(),camCenter=new V(),look=new V(0,0,.5),footer=$('footer')
let shadowT=-Infinity,lastActive=null,lastDetail=null,oldOpacity=-1


function camera(t,k){
 let a=Math.min(23,Math.floor(24*t)),b=24*t-a
 let size=camSize.copy(fits[a].size).lerp(fits[a+1].size,b),center=camCenter.copy(fits[a].center).lerp(fits[a+1].center,b)
 C.position.set(4.8-t*1.6,3.7+t*1.9,7.5);C.lookAt(0,0,.5);C.updateMatrixWorld()
 shared.eye.value.copy(C.position).sub(look).normalize()
 C.zoom=Math.min(W*(portrait?.966:mix(.87,.71,t)-k*.115)/size.x,H*(portrait?mix(.61,.474,t):.71)/size.y)
 let x=center.x+(portrait?0:k*.167)*W/C.zoom,y=center.y-(portrait?.03+.093*t+.065*k:.025)*H/C.zoom
 C.left=x-W/2;C.right=x+W/2;C.top=y+H/2;C.bottom=y-H/2;C.updateProjectionMatrix()
}
function anchors(){
 W=864;H=540;portrait=false;camera(1,0);S.updateMatrixWorld()
 const ref=[[444,182],[477,95],[228,327],[325,182],[541,329],[575,202],[342,419],[351,319]]
 ref.forEach(([x,y],i)=>{
 let pool=meshes.filter(m=>m.userData.g===i)
 for(let r=0;r<40&&!anchor[i];r+=2)for(let j=0;j<8;j++){
 ray.setFromCamera({x:(x+r*Math.cos(j*.785))/432-1,y:1-(y+r*Math.sin(j*.785))/270},C)
 let hit=ray.intersectObjects(pool,false)[0]
 if(hit){anchor[i]=hit.point;break}
 }
 if(!anchor[i])throw Error('Missing anchor '+i)
 })
}
anchors()
// Project once at the only selectable pose. Orthographic zoom and pan do
// not change the view-space triangle grid. Store the nearest face at hit time.
const cells=Array.from({length:128*128},()=>[]),pickData=[]
const tile=x=>Math.min(127,Math.max(0,Math.floor(x*32+64)))
function indexPick(geo,g,pos){
 const ix=geo.index.array
 const key=pickData.length
 pickData.push({g,pos,ix})
 for(let i=0;i<ix.length;i+=3){
  let a=ix[i]*3,b=ix[i+1]*3,c=ix[i+2]*3
  let x0=tile(Math.min(pos[a],pos[b],pos[c])),x1=tile(Math.max(pos[a],pos[b],pos[c]))
  let y0=tile(Math.min(pos[a+1],pos[b+1],pos[c+1])),y1=tile(Math.max(pos[a+1],pos[b+1],pos[c+1]))
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)cells[y*128+x].push(key,i)
 }
}
function hit(e){
 const rect=canvas.getBoundingClientRect(),x=(C.left+C.right)/2+(e.clientX-rect.left-W/2)/C.zoom,y=(C.top+C.bottom)/2+(H/2-e.clientY+rect.top)/C.zoom
 const list=cells[tile(y)*128+tile(x)]
 let nearest=-Infinity,id=-1
 for(let j=0;j<list.length;j+=2){
  const {g,pos:p,ix}=pickData[list[j]],i=list[j+1],a=ix[i]*3,b=ix[i+1]*3,c=ix[i+2]*3
  const bx=p[b]-p[a],by=p[b+1]-p[a+1],cx=p[c]-p[a],cy=p[c+1]-p[a+1],det=bx*cy-by*cx
  if(Math.abs(det)<1e-14)continue
  const dx=x-p[a],dy=y-p[a+1],u=(dx*cy-dy*cx)/det,v=(dy*bx-dx*by)/det
  if(u<0||v<0||u+v>1)continue
  const z=(1-u-v)*p[a+2]+u*p[b+2]+v*p[c+2]
  if(z>nearest){nearest=z;id=g}
 }
 return id
}
// Bake only the fixed instance transforms. Each mechanical group retains
// its original translation, face indices, surface finishes and crease edges.
const moving=[],vec=new V(),matrix=new T.Matrix4()
groups.forEach((group,j)=>{
 const g=j>>1,rate=group.position.clone()
 moving.push({group,rate})
 const batches=new Map()
 let edgeMat
 for(const o of group.children){
  if(o.isLine){edgeMat=o.material;continue}
  if(!batches.has(o.material))batches.set(o.material,[])
  batches.get(o.material).push(o)
 }
 const all=Array.from(batches.values()).flat()
 let count=0,ne=0
 for(let o of all){count+=o.count*o.geometry.attributes.position.count;ne+=o.count*(o.edgeIndex?.count||0)}
 const vertices=new Float32Array(count*3),edges=new Uint32Array(ne),attr=new T.BufferAttribute(vertices,3)
 let start=0,edge=0
 group.clear()
 for(const [mat,items] of batches){
  let total=0
  for(let o of items)total+=o.count*o.geometry.index.count
  const idx=new Uint32Array(total)
  let face=0
  for(const o of items){
   const xyz=o.geometry.attributes.position.array,f=o.geometry.index.array,e=o.edgeIndex?.array
   for(let h=0;h<o.count;h++){
    o.getMatrixAt(h,matrix)
    for(let i=0;i<xyz.length;i+=3)vec.fromArray(xyz,i).applyMatrix4(matrix).toArray(vertices,start*3+i)
    for(let i=0;i<f.length;i++)idx[face++]=start+f[i]
    if(e)for(let i=0;i<e.length;i++)edges[edge++]=start+e[i]
    start+=xyz.length/3
   }
  }
  const geo=new T.BufferGeometry().setAttribute('position',attr).setIndex(new T.BufferAttribute(idx,1))
  const mesh=new T.Mesh(geo,mat);mesh.frustumCulled=false;group.add(mesh)
 }
 const line=new T.LineSegments(new T.BufferGeometry().setAttribute('position',attr).setIndex(new T.BufferAttribute(edges,1)),edgeMat)
 line.frustumCulled=false;line.renderOrder=2;line.layers.set(1);group.add(line)
 const projected=new Float32Array(vertices.length),transform=new T.Matrix4().multiplyMatrices(C.matrixWorldInverse,group.matrixWorld)
 for(let i=0;i<vertices.length;i+=3)vec.fromArray(vertices,i).applyMatrix4(transform).toArray(projected,i)
 for(const mesh of group.children)if(mesh.isMesh)indexPick(mesh.geometry,g,projected)
})
meshes.length=lines.length=0
for(const k in cache)delete cache[k]
grid.layers.set(1)
function labels(){
 let out=''
 const layout=[[0,.235,.405],[1,.16,.75],[0,.58,.21],[0,.375,.31],[1,.65,.77],[1,.33,.755],[1,.846,.54],[0,.748,.29]]
 const deltas=[[-20,-32],[38,-31],[-10,37],[-32,-31],[-41,26],[23,-37],[42,33],[34,-34]]
 buttons.forEach((btn,i)=>{
 let p=anchor[i].clone().project(C),x=(p.x+1)*W/2,y=(1-p.y)*H/2
 if(portrait){
 let u=limit(x+deltas[i][0],16,W-16),v=limit(y+deltas[i][1],H*.099,H*.616)
 btn.removeAttribute('style')
 out+='<path stroke="#90cde9" d="M'+x+' '+y+' L'+u+' '+v+'"/><g data-id="'+i+'" style="pointer-events:all;cursor:pointer"><circle cx="'+u+'" cy="'+v+'" r="18" fill="transparent"/><circle cx="'+u+'" cy="'+v+'" r="12" fill="#09213a" stroke="#8bdafa"/><text x="'+u+'" y="'+(v+4)+'" text-anchor="middle" font-family="Consolas" font-size="12" fill="white">0'+(i+1)+'</text></g>'
 }else{
 let [right,h,j]=layout[i],a=W*(right?.96:.04),b=H*h
 btn.style.cssText=(right?'right':'left')+':4%;top:'+(b-32)+'px'
 let c=right?Math.min(j*W,a-btn.offsetWidth-6):Math.max(j*W,a+btn.offsetWidth+6)
 out+='<path stroke="#92bed5" fill="none" d="M'+a+' '+b+' H'+c+' L'+x+' '+y+'"/><circle cx="'+x+'" cy="'+y+'" r="5" fill="#03182e" stroke="#90dfff"/><circle cx="'+x+'" cy="'+y+'" r="2" fill="white"/>'
 }
 })
 svg.innerHTML=out
}
let lastT=-1,lastCard='',amount=0
function present(now){
 let m=motion,u=limit(Math.min(m.at,end-m.at)/3),t=smooth(u)
 let hold=m.chapter===3&&m.at===3
 if(!hold&&(selected>=0||hover>=0)){selected=hover=-1;fade()}
 if(highlight){
 let h=highlight,f=reduce.matches?1:limit((now-h.start)/300),k=eases.outCubic(f)
 amount=mix(h.from,h.to,k);focus.forEach((v,i)=>v.value=mix(h.prev[i],h.next[i],k))
 if(f===1)highlight=null
 }
 active=hold&&selected<0&&amount===0
 if(active!==lastActive){
  root.classList.toggle('inspect',active);nav.inert=!active;lastActive=active
  if(!active){svg.replaceChildren();canvas.style.cursor=''}
 }
 const detail=hold&&selected>=0
 if(detail!==lastDetail){root.classList.toggle('detail',detail);panel.inert=!detail;lastDetail=detail}
 if(t!==lastT){
  for(let i=0;i<moving.length;i++){
   const part=moving[i];part.group.position.copy(part.rate).multiplyScalar(t)
  }
  lastT=t
 }
 camera(t,amount)
 shared.blade.value=-.245+(u-.5)*(1.74+1.86*t)
 grid.position.y=-.31-.33*t;grid.material.opacity=.22*smooth(u*2);grid.visible=u>0
 if(u>.015)C.layers.enable(1);else C.layers.disable(1)
 // Cache an unchanged or sub-texel shadow pose. Fully coated parts
 // sample no shadow map, and linework is excluded via camera layers.
 if(u<.965 && (Math.abs(t-shadowT)>.00045 || (t===0 && shadowT!==0))){
  S.overrideMaterial=shadow;R.setRenderTarget(rt);R.render(S,light);R.setRenderTarget(null);S.overrideMaterial=null
  shadowT=t
 }
 R.render(S,C)
 if(active&&!svg.childElementCount){labels();if(root.dataset.restore){buttons[+root.dataset.restore].focus({preventScroll:true});delete root.dataset.restore}}
 let card=hold?3:u<.065?0:u<.38?1:2
 if(card+(m.at>3?4:0)!==lastCard){
 $('footer').innerHTML=['NASA Lunabotics Rover','Mapping the assembly',m.at>3?'Reassembling the rover':'Separating the subsystems','Inspect the assembly'][card]+'<p>'+['Panther Robotics · Florida Tech &nbsp; ↓','2026 CDR · Surface scan','Quad-screw mobility and excavation','Select a subsystem to explore its function.'][card]+'</p>'
 lastCard=card+(m.at>3?4:0)
 }
 if(oldOpacity!==amount){footer.style.opacity=1-amount;oldOpacity=amount}
 if(m.at===m.goal&&m.velocity===0&&root.dataset.pose!==String(m.at))root.dataset.pose=m.at
 if(+root.dataset.selected!==selected)root.dataset.selected=selected
}
function fade(){
 highlight={start:performance.now(),from:amount,to:selected<0?0:1,prev:focus.map(v=>v.value),next:focus.map((_,i)=>selected>=0?(i===selected?1:-1):hover===i?.34:0)}
 wake()
}
function over(i){if(active&&i!==hover){hover=i;fade()}}
function select(i,key=false){
 if(motion.chapter!==3||motion.at!==3)return
 let old=selected;selected=i;hover=-1;canvas.style.cursor=''
 if(i>=0){
 let [kind,copy,role]=info[i]
 $('article b').textContent='0'+(i+1)+' / '+kind.toUpperCase();$('h2').textContent=names[i];$('article p').textContent=copy;$('article p:last-child').textContent=role
 panel.inert=false;if(key)$('#close').focus({preventScroll:true})
 }else if(key&&old>=0){root.dataset.restore=old}
 fade()
}
canvas.onclick=e=>{if(selected>=0)select(-1);else if(active){let i=hit(e);if(i>=0)select(i)}}
canvas.onpointermove=e=>{if(active&&e.pointerType==='mouse'){let i=hit(e);canvas.style.cursor=i>=0?'pointer':'';over(i)}}
canvas.onpointerleave=()=>over(-1)
svg.onclick=e=>{let el=e.target.closest('g');if(active&&el)select(+el.dataset.id)}
$('#close').onclick=()=>select(-1,true)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&selected>=0)select(-1,true);if(/^[1-8]$/.test(e.key)&&!e.ctrlKey&&!e.altKey)select(+e.key-1,true)})
function resize(){
 W=root.clientWidth;H=root.clientHeight;portrait=W/H<1.075
 root.classList.toggle('portrait',portrait);R.setPixelRatio(Math.min(devicePixelRatio,portrait?2:1.5));R.setSize(W,H,false);svg.replaceChildren()
 if(W&&H){follow();present(performance.now())}
}
addEventListener('resize',resize,{passive:true})
addEventListener('scroll',()=>follow(),{passive:true})
addEventListener('pageshow',()=>follow(),{passive:true})
reduce.addEventListener('change',()=>follow(true))
resize();follow(true);$('#notice').remove();root.dataset.ready='yes'
