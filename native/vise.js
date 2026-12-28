import * as T from 'three';
import {eases} from './vendor/anime.esm.min.js';
const scope=document.getElementById('native-viewer').attachShadow({mode:'open'});
scope.innerHTML="<style>\n*{box-sizing:border-box}:host{display:block;margin:0;background:#030914;color:#edf5ff;font:15px \"Segoe UI\",Arial,sans-serif}main{height:100svh;min-height:560px;max-height:1600px;position:relative;overflow:hidden;background:radial-gradient(ellipse at 50% 49%,#102747,#050e1d 57%,#02060e)}\ncanvas,svg,header,footer,article,nav,aside,#notice{position:absolute}canvas,svg,nav{inset:0;width:100%;height:100%}\nheader{top:4%;left:4%;right:4%;display:flex;align-items:flex-start;justify-content:space-between}h1,h2{font-weight:450;letter-spacing:-.034em;margin:6px 0;font-size:clamp(20px,2.05vw,32px)}\nsmall,b,em{font:11px Consolas,monospace;color:#8cdffc;letter-spacing:1px}em{color:#b4c8de;font-style:normal}\nbutton,select{font:inherit;background:none;color:inherit;cursor:pointer;border:0;padding:0;touch-action:manipulation}button:hover,button:focus-visible{color:#8be6ff}button:focus-visible{outline:2px solid #83dfff;outline-offset:3px}\n#source{font-size:14px;color:#c9d9e8;padding:9px 0 7px;border-bottom:1px solid #426481}#source span{margin-left:8px;color:#8ae1ff}\nfooter{bottom:3.5%;width:100%;text-align:center}#steps{display:inline-flex;background:#061223;border:1px solid #2b4058;border-radius:12px;padding:4px}\n#steps button{font-size:14px;color:#bbccdf;padding:11px 20px;border-radius:8px}#steps b{font-size:11px;margin-right:9px;color:#7194b1}\n#steps button[aria-pressed=true]{background:#153651;color:white;box-shadow:0 0 0 1px #3b6787 inset}#steps button[aria-pressed=true] b{color:#8de9ff}\nfooter p{font-size:13px;margin:12px auto 0;color:#afc2d7;line-height:1.45}\narticle{top:50%;right:4%;width:26%;max-width:390px;padding:clamp(18px,2vw,32px);background:#07172bef;border:1px solid #395977;border-radius:13px;transform:translateY(-50%)}\narticle p,dialog p{font-size:15px;line-height:1.55;color:#bfd1e4;margin:10px 0}\narticle h2{font-size:clamp(21px,1.9vw,31px);margin:18px 0 10px}\narticle div{display:flex;align-items:center;justify-content:space-between;margin-top:22px;padding-top:9px;border-top:1px solid #294762}article div button{width:38px;height:37px;font-size:20px}\n.close{position:absolute;right:8px;top:6px;font-size:24px;color:#a8cce6;width:40px;height:40px}\nnav,svg{pointer-events:none}nav button{position:absolute;text-align:left;font-size:clamp(12px,1.12vw,18px);height:42px;white-space:nowrap;pointer-events:auto}nav b{margin-right:8px;font-size:.77em}\n#notice{top:47%;text-align:center;width:100%}dialog{background:#0a1728;color:white;padding:25px;border:1px solid #40627d;border-radius:14px;width:min(95%,860px);max-height:95svh}dialog::backdrop{background:#010710df}dialog img{max-height:57svh;width:100%;object-fit:contain;display:block;margin:14px auto}dialog select{background:#162943;border:1px solid #365577;padding:9px;font-size:14px;border-radius:5px;max-width:100%}dialog h2{margin:4px 0 12px}\n.portrait header{top:3%}.portrait h1{font-size:clamp(17px,4.8vw,25px);max-width:59vw}.portrait small,.portrait em{font-size:10px}.portrait #source{font-size:12px;margin-top:14px}.portrait #source span{margin-left:3px}\n.portrait footer{bottom:2.5%;padding:0 3%}.portrait footer p{font-size:12px;margin-top:9px}.portrait #steps{width:100%;max-width:510px}.portrait #steps button{padding:10px 2px;flex:1;font-size:clamp(11px,3.1vw,14px)}.portrait #steps b{display:none}\n.portrait nav{inset:auto 4% 14%;width:92%;height:min(23%,220px);display:grid;grid-template-columns:1fr 1fr;gap:0 4%}.portrait nav button{position:static;height:auto;border-bottom:1px solid #34516b;font-size:clamp(11px,3.12vw,16px)}\n.portrait article{left:4%;right:4%;width:auto;max-width:none;top:auto;bottom:14%;transform:none;padding:14px 16px}.portrait article h2{margin:8px 0 4px;font-size:21px}.portrait article p{font-size:13px;margin:5px 0}.portrait article div{margin-top:8px;padding-top:4px}.portrait article div button{height:31px}\n[hidden]{display:none!important}\n@media(max-height:670px){.portrait footer p{display:none}.portrait article,.portrait nav{bottom:12%}.portrait article p{line-height:1.35}.portrait article h2{font-size:17px}.portrait article{padding:11px}.portrait article div{padding-top:1px}}\n#track{height:525vh;height:525svh}main{position:sticky;top:0;height:100vh;height:100svh;min-height:0;max-height:none}aside{position:absolute;bottom:0;height:2px;width:100%;pointer-events:none;background:#70c4e8;opacity:.55;transform-origin:left;transform:scaleX(0)}\nfooter{pointer-events:none;bottom:3%}footer strong{font-weight:400;letter-spacing:-.03em;font-size:clamp(18px,1.6vw,27px);display:block;transition:opacity .2s}footer p{margin:7px auto 0;font-size:13px}nav,svg,article{opacity:0;transition:opacity .18s,visibility 0s .18s;visibility:hidden}article{pointer-events:none}main.inspect nav,main.inspect svg,main.detail article{opacity:1;visibility:visible;transition-delay:0s}main.detail article{pointer-events:auto}nav button{pointer-events:none}.inspect nav button{pointer-events:auto}\n#sheet{color:#92ddff;font-size:14px;padding:5px 0;border-bottom:1px solid #436278}#sheet:hover{color:white}\ndialog{overscroll-behavior:contain}html:has(dialog[open]){overflow:hidden}\n.portrait footer p{display:block;line-height:1.3;font-size:clamp(11px,3vw,13px);margin-top:5px}.portrait footer strong{font-size:clamp(16px,4.3vw,21px)}.portrait article{bottom:12.5%}.portrait #sheet{font-size:13px}\n@media(max-height:700px){.portrait article{bottom:10%}.portrait footer{bottom:1.6%}.portrait article p{font-size:12px;margin:3px 0}.portrait #sheet{padding:3px 0}.portrait article div{margin-top:4px}.portrait h1{font-size:16px}.portrait nav{bottom:12%}}\n@media(max-height:545px) and (orientation:landscape){header{top:2%}h1{font-size:17px;margin:1px 0}small{font-size:9px}#source{padding:4px}footer{bottom:2%}footer strong{font-size:14px}footer p{font-size:11px;margin-top:3px}nav button{font-size:11px}article{width:29%;right:2%;padding:12px}article p{font-size:12px;line-height:1.35;margin:5px 0}article h2{font-size:17px;margin:9px 0 4px}article div{margin-top:6px;padding-top:2px}#sheet{font-size:12px}.close{top:1px;right:1px}}\n@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n\n#paper{margin:14px auto;overflow:auto;overscroll-behavior:contain;max-height:57svh;background:white}#paper img{height:auto;width:100%;margin:0;object-fit:contain;cursor:zoom-in;user-select:none}\n#paper.zoom img{width:max(140%,872px);max-height:none;cursor:zoom-out}\n#zoom{display:block;color:#a2dcfa;font-size:13px;margin:10px 0 0;min-height:26px}\ndialog select{width:auto}dialog{padding:20px}dialog h2{padding-right:24px}\nfooter strong{transition:none}\n@media(max-height:680px) and (orientation:portrait){.portrait article{bottom:10.5%}.portrait footer p{font-size:10px}}\n</style><div id=track><main><canvas aria-label=\"Proportional 3D reconstruction of the mechanical vise and bench clamp\"></canvas><svg aria-hidden=true></svg><nav aria-label=\"Choose a part\"></nav><header><div><small>AKILESH YELCHURU &nbsp; / &nbsp; MEE 2024</small><h1>Mechanical Vise &amp; Bench Clamp</h1></div><button id=source>Drawings <span>↗</span></button></header><article inert aria-live=polite><button class=close aria-label=\"Back to exploded view\">×</button><small></small><h2></h2><p></p><button id=sheet></button><div><button id=prev aria-label=\"Previous part\">←</button><em></em><button id=next aria-label=\"Next part\">→</button></div></article>\n<footer><strong></strong><p>Proportional reconstruction from the original Creo drawings</p></footer><aside></aside><div id=notice>Preparing the assembly…</div></main></div>\n<dialog><button class=close aria-label=\"Close drawings\">×</button><small>FLORIDA TECH &nbsp; / &nbsp; MINI PROJECT 4</small><h2>Original drawings</h2><select aria-label=\"Choose drawing sheet\"></select><button id=zoom aria-controls=paper>Enlarge drawing ↗</button><div id=paper tabindex=0 aria-label=\"Drawing viewport\"><img alt=\"Original Creo drawing views\"></div><p>This model was reconstructed from 13 Creo drawing sheets. The original CAD assembly was unavailable. Sheet 01 defines the assembled pose. The square slide belongs to the moving jaw. The four mounting screws share one part drawing.</p><p>Dimensions are relative. Thread pitch, fits, edge radii and metal finishes are illustrative. Sheets 02 and 03 show workpieces that are separate from the vise.</p></dialog>\n\n";
const modelURL=new URL('./vise.bin',import.meta.url);
const request=fetch(modelURL);
const data=[[0, 0, 19068, 24174, 14334], [1, 230304, 13698, 18810, 11316], [2, 405600, 9108, 9060, 4080], [2, 494592, 47820, 71712, 23904], [3, 1068336, 36702, 66648, 4050], [4, 1497936, 1218, 1200, 582], [5, 1509936, 8496, 8412, 7164], [6, 1606224, 3048, 3030, 1746], [6, 1637520, 24780, 37152, 12384], [7, 1934784, 36702, 66648, 4050], [8, 2364384, 4596, 5460, 1752], [9, 2411616, 1326, 1272, 690], [9, 2424768, 6348, 9504, 3168], [9, 2500848, 1326, 1272, 690], [9, 2514000, 6348, 9504, 3168], [9, 2590080, 1326, 1272, 690], [9, 2603232, 6348, 9504, 3168], [9, 2679312, 1326, 1272, 690], [9, 2692464, 6348, 9504, 3168]],sheets=Array.from({length:13},(_,i)=>new URL('./drawings/'+String(i+1).padStart(2,'0')+'.png',import.meta.url).href);
const $=s=>scope.querySelector(s),root=$('main'),nav=$('nav'),svg=$('svg'),panel=$('article'),canvas=$('canvas')
const names=['Stationary jaw','Sliding jaw','Screw spindle','Spindle handle','Alignment rod','Base clamp frame','Base spindle','Base handle','Stopper','Mounting screws']
const sheet=[5,4,10,11,12,6,9,7,8,13]
const info=[
'The fixed jaw provides the reaction face. Its body carries the threaded bore and guides the square slide below the spindle.',
'The moving face closes against the stationary jaw. Its square tail passes through the fixed body to resist rotation.',
'The handle turns the spindle through the threaded stationary jaw. The shoulder at the sliding jaw transfers axial force to the moving face.',
'The crossbar passes through the spindle head. Its enlarged ends keep it captive while the bar slides to change leverage.',
'This round rod runs parallel to the spindle. It works with the square slide to keep the jaw faces aligned.',
'The upper plate bolts to the stationary jaw. The lower arm carries the vertical spindle and wraps under the bench edge.',
'The vertical screw advances through the lower arm of the frame to press the stopper against the underside of the bench.',
'The lower crossbar turns the base spindle independently of the jaw screw. Enlarged ends limit its travel through the spindle.',
'The flared stopper sits at the upper end of the base spindle. Its wide rim bears against the underside of the bench.',
'Four hex-head screws connect the stationary jaw flange to the clamp frame. The two rows lie on either side of the jaw body.'
]
let W,H,M
const R=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'}),S=new T.Scene(),C=new T.OrthographicCamera(-1,1,1,-1,.01,50),groups=[],cache={},V=T.Vector3
const buf=await new Response((await request).body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
const light=new T.OrthographicCamera(-2,2,2,-2,.1,12),rt=new T.WebGLRenderTarget(2048,2048)
rt.depthTexture=new T.DepthTexture(1024,1024);light.position.set(-2.8,4,2.2);light.lookAt(0,0,.5);light.updateMatrixWorld()
const shadow=new T.MeshDepthMaterial(),shared={blade:{value:-2},sunMap:{value:rt.depthTexture},sunVP:{value:new T.Matrix4().multiplyMatrices(light.projectionMatrix,light.matrixWorldInverse)},eye:{value:new V()},coat:{value:0}}
const focus=names.map(()=>({value:0})),mats=new Map()
function material(g,color,metal,rough,line){
 const key=[g,...color,metal,rough,line].join()
 if(mats.has(key))return mats.get(key)
 const mat=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:!line,polygonOffset:!line,polygonOffsetFactor:1,polygonOffsetUnits:1,uniforms:{...shared,base:{value:new V(...color)},mr:{value:new T.Vector2(metal,rough)},focus:focus[g]},vertexShader:`
 varying vec3 surface,rest;

 void main(){
 rest=(position+vec3(-82.,-18.,142.5))/285.; surface=(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(surface,1.);}`,fragmentShader:`
 varying vec3 surface,rest;uniform vec3 base,eye;uniform vec2 mr;uniform float blade,focus,coat;uniform mat4 sunVP;uniform sampler2D sunMap;
 float rule(float x){float w=max(.0001,fwidth(x));return (1.-smoothstep(.03,.82,abs(fract(x+.5)-.5)/w))*smoothstep(.001,.025,w);}
 void main(){
 float d=blade-dot(rest,vec3(.91,.13,-.49)),mask=smoothstep(-.052,.052,d);
 ${line?`if(mask<.002)discard;gl_FragColor=vec4(.46,.84,1.,mask*(.72+.28*focus));`:`
 vec3 n=normalize(cross(dFdx(surface),dFdy(surface))),v=eye,r=reflect(-v,n);
 float rim=pow(1.-abs(dot(n,v)),2.6),sun=max(0.,dot(n,normalize(vec3(-.56,.8,.34))));
 float shade=1.;
 if(mask<1.){
 vec3 uv=(sunVP*vec4(surface+n*.0017,1.)).xyz*.5+.5;
 for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)shade-=.058*step(texture2D(sunMap,uv.xy+vec2(float(x),float(y))/2048.).x+.00023,uv.z);
 }
 float strip=pow(max(0.,dot(r,normalize(vec3(-.3,.7,-.7)))),12.)+pow(max(0.,dot(r,normalize(vec3(.6,.5,.4)))),24.);
 float band=exp(-abs(dot(r,normalize(vec3(.28,.94,-.2)))-.24)*(14.-mr.y*11.));
 float env=.3+.24*r.y+.45*smoothstep(.13,.29,r.y)+.47*exp(-abs(r.y+.33)*9.)+.4*strip+.61*band;
 vec3 physical=sqrt(base)*mix(.58+.75*sun,env+.22*sun,mr.x)+vec3(.75,.87,1.)*(rim*.24+strip*(.32-mr.y*.32)+.035+.08*band);
 physical+=sqrt(base)*(.29*max(0.,n.x)+.15*max(0.,n.z));physical*=shade;
 vec3 q=surface*40.;float marks=rule(q.x)+rule(q.y)+rule(q.z);
 vec3 digital=vec3(.04,.16,.31)*(.88+.7*sun)+vec3(.25,.69,1.)*(.48*rim+.07*marks+.13*strip);
 float wave=.83*exp(-d*d*4200.)+.25*exp(-abs(d)*23.);
 vec3 col=mix(physical,digital,mask)+vec3(.46,.91,1.05)*wave;
 col*=1.+min(focus,0.)*.58;col+=max(focus,0.)*vec3(.23,.49,.65)*(.58+.5*sun);
 gl_FragColor=vec4(col,1.-mask*.18*(1.-rim));`}}`})
 mat.forceSinglePass=true;mats.set(key,mat);return mat
}
let grid=new T.GridHelper(8,80,0x3575a8,0x285885);grid.material.transparent=true;grid.material.opacity=.135;grid.material.onBeforeCompile=h=>{h.vertexShader="varying vec3 coord;\n"+h.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\ncoord=position;");h.fragmentShader="varying vec3 coord;\n"+h.fragmentShader.replace("#include <opaque_fragment>","diffuseColor.a*=1.-smoothstep(.55,2.1,length(coord.xz));\n#include <opaque_fragment>")};S.add(grid)

grid.position.z=.5;grid.renderOrder=-1

const scale=1/285,offset=new V(-82,-18,142.5)
function pt(a){return new V(...a).add(offset).multiplyScalar(scale)}
let satin=[[.34,.39,.45],.86,.36],body=[[.245,.294,.35],.85,.37],machined=[[.46,.49,.53],.95,.25],black=[[.12,.145,.18],.92,.28]
let metals=[body,body,black,machined,machined,satin,black,machined,machined,black]
let pieces=names.map(()=>{let g=new T.Group();S.add(g);return g}),surfaces=[]
const pins=[[-38,133,32],[250,119,32],[133,70,11],[299,47,40],[32,101,9],[-93,-65,26],[-43,-144,5],[-31,-185,-32],[-48,-64,12],[-10,2,40]]
let partBtns=names.map((name,i)=>{
 let b=document.createElement('button');b.innerHTML='<b>'+String(i+1).padStart(2,'0')+'</b>'+name;b.onclick=()=>select(i,true);nav.append(b);return b
})
function labels(){
 const place=[[0,.314],[1,.282],[1,.50],[1,.612],[1,.138],[0,.55],[0,.757],[1,.745],[0,.661],[0,.407]]
 const extra=[[-38,-26],[29,-22],[6,28],[21,24],[3,-30],[-30,2],[-28,6],[30,4],[30,-12],[-22,-24]]
 let out=''
 projected.forEach(([x,y],i)=>{
  let btn=partBtns[i],id=String(i+1).padStart(2,'0')
  if(M){
   let u=Math.max(16,Math.min(W-16,x+extra[i][0])),v=Math.min(H*.623-15,Math.max(16+Math.max(70,H*.1),y+extra[i][1]))
   if(i===4 && H<670){u=x+28;v=y+29}
   btn.removeAttribute('style')
   out+='<path stroke="#90cde9" stroke-width=".9" d="M'+x+' '+y+' L'+u+' '+v+'"/><g data-id="'+i+'" style="pointer-events:all;cursor:pointer"><circle cx="'+u+'" cy="'+v+'" r="12" fill="#09213a" stroke="#8bdafa"/><text x="'+u+'" y="'+(v+3.8)+'" text-anchor="middle" font-family="Consolas" font-size="11" fill="white">'+id+'</text></g>'
  }else{
   let [right,h]=place[i],a=W*(right?.96:.04),b=H*h
   btn.style.cssText=(right?'right':'left')+':4%;top:'+(b-32)+'px'
   let c=right?Math.min(a-btn.offsetWidth-6,x+Math.max(32,Math.abs(b-y))):Math.max(a+btn.offsetWidth+6,x-Math.max(32,Math.abs(b-y)))
   out+='<path stroke="#92bed5" fill="none" d="M'+a+' '+b+' H'+c+' L'+x+' '+y+'"/><circle cx="'+x+'" cy="'+y+'" r="5" fill="#03182e" stroke="#90dfff"/><circle cx="'+x+'" cy="'+y+'" r="2" fill="white"/>'
  }
 })
 svg.innerHTML=out
}
let sel=$('select'),dialog=$('dialog')
sheets.forEach((s,i)=>sel.add(new Option(String(i+1).padStart(2,'0')+'   /   '+(i<3?['Open assembly','Round workpiece','Block workpiece'][i]:names[sheet.indexOf(i+1)]),i)))
const paper=$('#paper'),zoom=$('#zoom'),drawing=$('dialog img')
function magnify(on,x=.5,y=.5){
 paper.classList.toggle('zoom',on)
 zoom.textContent=on?'Fit drawing ↙':'Enlarge drawing ↗'
 zoom.setAttribute('aria-pressed',String(on))
 if(on){paper.scrollLeft=x*drawing.offsetWidth-paper.clientWidth/2;paper.scrollTop=y*drawing.offsetHeight-paper.clientHeight/2}
 else{paper.scrollLeft=0;paper.scrollTop=0}
}
drawing.onclick=e=>magnify(!paper.classList.contains('zoom'),e.offsetX/drawing.offsetWidth,e.offsetY/drawing.offsetHeight)
zoom.onclick=()=>magnify(!paper.classList.contains('zoom'))
sel.onchange=()=>{
 magnify(false)
 drawing.alt=sel.selectedOptions[0].text+' · Original Creo drawing sheet'
 drawing.src=sheets[sel.selectedIndex]
}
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
const poses=[[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,-0.0158808,0.1228015,1.3366765,1.421079],[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0002072,-0.0158501,0.1228123,1.3369641,1.4210809],[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0040165,0.0,0.0008241,-0.0157564,0.1228463,1.3378292,1.4210855],[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.1419502,0.0,0.0018438,-0.015595,0.1229069,1.339278,1.4210897],[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.4682257,0.0,0.0032593,-0.0153587,0.1229999,1.3413201,1.4210886],[0.0,0.0,0.0,0.0587078,0.0,0.0,0.0587078,0.0,0.0,0.0587078,-0.0027685,0.0047952,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0034277,0.0,-0.005937,0.0,0.0,0.0,0.0,0.9718288,0.0,0.0050637,-0.0150389,0.1231322,1.3439675,1.4210773],[0.0,0.0,0.0,0.2945686,0.0,0.0,0.2945686,0.0,0.0,0.2945686,-0.0981026,0.1699184,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.1214604,0.0,-0.2103764,0.0,0.0,0.0,0.0,1.6417453,0.0,0.00725,-0.0146261,0.1233121,1.3472328,1.4210876],[0.0,0.0,0.0,0.7063964,0.0,0.0,0.7063964,0.0,0.0,0.7063964,-0.3244748,0.5620059,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.4017307,0.0,-0.6958208,0.0,0.0,0.0,0.0,2.4669613,0.0,0.0098113,-0.0141115,0.123548,1.3511282,1.4212705],[0.0,0.0,0.0,1.2893031,0.0,0.0,1.2893031,0.0,0.0,1.2893031,-0.6753659,1.1697659,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.8361673,0.0,-1.44829,0.0,0.0,0.0,0.0,3.4364624,0.0,0.0127407,-0.0134876,0.1238479,1.3556638,1.4212927],[-0.0190602,0.0,0.0,2.0384008,0.0,0.0,2.0384008,0.0,0.0,2.0384008,-1.1442565,1.9819068,0.0,0.0,0.0,-0.0190602,0.0,0.0,-0.0190602,0.0,0.0,1.3976384,0.0,-2.4538036,-0.0190602,0.0,0.0,-0.0190602,4.5392346,0.0,0.0160312,-0.0127498,0.1242184,1.3608472,1.421149],[-0.1342771,0.0,0.0,2.9488015,0.0,0.0,2.9488015,0.0,0.0,2.9488015,-1.7246274,2.9871368,0.0,0.0,0.0,-0.1342771,0.0,0.0,-0.1342771,0.0,0.0,2.0009759,0.0,-3.6983813,-0.1342771,0.0,0.0,-0.1342771,5.7642637,0.0,0.0196759,-0.0118955,0.1246638,1.3666818,1.420724],[-0.351243,0.0,0.0,4.0156172,0.0,0.0,4.0156172,0.0,0.0,4.0156172,-2.4099591,4.174164,0.0,0.0,0.0,-0.351243,0.0,0.0,-0.351243,0.0,0.0,2.632516,0.0,-5.1680426,-0.351243,0.0,0.0,-0.351243,7.1005356,0.0,0.0236678,-0.010925,0.1251855,1.3731668,1.4205397],[-0.667,0.0,0.0,5.23396,0.0,0.0,5.23396,0.0,0.0,5.23396,-3.1937325,5.5316968,0.0,0.0,0.0,-0.667,0.0,0.0,-0.667,0.0,0.0,3.287145,0.0,-6.8488073,-0.667,0.0,0.0,-0.667,8.5370361,0.0,0.028,-0.0098415,0.125781,1.3802981,1.4203856],[-1.0785904,0.0,0.0,6.5989419,0.0,0.0,6.5989419,0.0,0.0,6.5989419,-4.0694282,7.0484434,0.0,0.0,0.0,-1.0785904,0.0,0.0,-1.0785904,0.0,0.0,3.9597493,0.0,-8.726695,-1.0785904,0.0,0.0,-1.0785904,10.0627512,0.0,0.0326655,-0.00865,0.1264446,1.3880686,1.420254],[-1.5830562,0.0,0.0,8.1056749,0.0,0.0,8.1056749,0.0,0.0,8.1056749,-5.0305268,8.713112,0.0,0.0,0.0,-1.5830562,0.0,0.0,-1.5830562,0.0,0.0,4.6452151,0.0,-10.7877252,-1.5830562,0.0,0.0,-1.5830562,11.6666667,0.0,0.0376574,-0.0073573,0.1271664,1.3964699,1.4201822],[-2.1774398,0.0,0.0,9.7492711,0.0,0.0,9.7492711,0.0,0.0,9.7492711,-6.0705091,10.5144109,0.0,0.0,0.0,-2.1774398,0.0,0.0,-2.1774398,0.0,0.0,5.3384287,0.0,-13.0179178,-2.1774398,0.0,0.0,-2.1774398,13.3377684,0.0,0.0429688,-0.0059706,0.1279331,1.4054939,1.4202189],[-2.8587833,0.0,0.0,11.5248425,0.0,0.0,11.5248425,0.0,0.0,11.5248425,-7.1828558,12.4410483,0.0,0.0,0.0,-2.8587833,0.0,0.0,-2.8587833,0.0,0.0,6.0342763,0.0,-15.4032923,-2.8587833,0.0,0.0,-2.8587833,15.0650422,0.0,0.0485926,-0.0044975,0.128728,1.4151343,1.4204235],[-3.6241288,0.0,0.0,13.4275011,0.0,0.0,13.4275011,0.0,0.0,13.4275011,-8.3610475,14.4817325,0.0,0.0,0.0,-3.6241288,0.0,0.0,-3.6241288,0.0,0.0,6.7276444,0.0,-17.9298683,-3.6241288,0.0,0.0,-3.6295168,16.8374739,0.0,0.054522,-0.0029453,0.1295316,1.4253881,1.4208637],[-4.4705185,0.0,0.0,15.452359,0.0,0.0,15.452359,0.0,0.0,15.452359,-9.598565,16.6251717,0.0,0.0,0.0,-4.4705185,0.0,0.0,-4.4705185,0.0,0.0,7.4134191,0.0,-20.5836656,-4.4705185,0.0,0.0,-4.6623265,18.6440495,0.0,0.06075,-0.0013204,0.130322,1.4362583,1.4216127],[-5.3949947,0.0,0.0,17.5945281,0.0,0.0,17.5945281,0.0,0.0,17.5945281,-10.8888889,18.8600741,0.0,0.0,0.0,-5.3949947,0.0,0.0,-5.3949947,0.0,0.0,8.0864868,0.0,-23.3507037,-5.3949947,0.0,0.0,-6.0324227,20.4737548,0.0,0.0672697,0.0003712,0.1310755,1.4477539,1.4227454],[-6.3945995,0.0,0.0,19.8491205,0.0,0.0,19.8491205,0.0,0.0,19.8491205,-12.2254999,21.175148,0.0,0.0,0.0,-6.3945995,0.0,0.0,-6.3945995,0.0,0.0,8.7417337,0.0,-26.2170023,-6.3945995,0.0,0.0,-7.7278475,22.3155756,0.0,0.0740741,0.0021246,0.1317664,1.4598901,1.4243333],[-7.466375,0.0,0.0,22.2112483,0.0,0.0,22.2112483,0.0,0.0,22.2112483,-13.6018787,23.5591016,0.0123028,0.0,0.0,-7.466375,0.0,0.0,-7.466375,0.0,0.0,9.3740462,0.0,-29.1685811,-7.466375,0.0,0.0,-9.736643,24.1584978,0.0,0.0811562,0.0039318,0.1323678,1.4726879,1.4264411],[-8.6073635,0.0,0.0,24.6760234,0.0,0.0,24.6760234,0.0,0.0,24.6760234,-15.011506,26.0006432,0.0863734,0.0,0.0,-8.6073635,0.0,0.0,-8.6073635,0.0,0.0,9.9783105,0.0,-32.1914597,-8.6073635,0.0,0.0,-12.0468515,25.9915074,0.0,0.0885093,0.0057851,0.1328511,1.4861728,1.4291239],[-9.8146072,0.0,0.0,27.238558,0.0,0.0,27.238558,0.0,0.0,27.238558,-16.4478624,28.488481,0.2251405,0.0,0.0,-9.8146072,0.0,0.0,-9.8146072,0.0,0.0,10.549413,0.0,-35.2716577,-9.8146072,0.0,0.0,-14.6465152,27.80359,0.0,0.0961262,0.0076755,0.1331872,1.5003723,1.4324258],[-11.0851481,0.0,0.0,29.8939639,0.0,0.0,29.8939639,0.0,0.0,29.8939639,-17.9044288,31.0113232,0.4259955,0.0,0.0,-11.0851481,0.0,0.0,-11.0851481,0.0,0.0,11.0822398,0.0,-38.3951949,-11.0851481,0.0,0.0,-17.5236761,29.5837317,0.0,0.104,0.009591,0.1333461,1.5153128,1.4363789],[-12.4160286,0.0,0.0,32.6373534,0.0,0.0,32.6373534,0.0,0.0,32.6373534,-19.3746856,33.5578781,0.6863295,0.0,0.0,-12.4160286,-0.0090052,0.0,-12.4160286,-0.1089813,0.0,11.5716774,-0.1030616,-41.5480907,-12.4160286,-0.0090052,0.0,-20.6663766,31.3209182,0.0,0.1121238,0.0115145,0.1332982,1.5310201,1.4410046],[-13.8042908,0.0,0.0,35.4638383,0.0,0.0,35.4638383,0.0,0.0,35.4638383,-20.8521138,36.116854,1.003534,0.0,0.0,-13.8042908,-0.1092792,0.0,-13.8042908,-0.5051767,0.0,12.0126119,-0.4817354,-44.716365,-13.8042908,-0.1092792,0.0,-24.0626588,33.0041354,0.0,0.1204907,0.0134235,0.1330148,1.547514,1.4463146],[-15.2469769,0.0,0.0,38.3685307,0.0,0.0,38.3685307,0.0,0.0,38.3685307,-22.3301938,38.676959,1.375,0.0,0.0,-15.2556019,-0.3181089,0.0,-15.2521519,-1.1998622,0.0,12.3999298,-1.1476531,-47.8860373,-15.2469769,-0.3181089,0.0,-27.7005649,34.6223693,0.0,0.1290938,0.0152878,0.1324693,1.5648024,1.4523129],[-16.7411289,0.0,0.0,41.3465427,0.0,0.0,41.3465427,0.0,0.0,41.3465427,-23.8024065,41.2269015,1.7981189,0.0,0.0,-16.8018396,-0.6323291,0.0,-16.7775554,-2.1838624,0.0,12.7285172,-2.0919953,-51.0431273,-16.7411289,-0.6323291,0.0,-31.5681369,36.1646056,0.0,0.1379259,0.0170688,0.131638,1.5828807,1.4589973],[-18.2837893,0.0,0.0,44.3929863,0.0,0.0,44.3929863,0.0,0.0,44.3929863,-25.2622325,43.7553896,2.270282,0.0,0.0,-18.4424575,-1.0487752,0.0,-18.3789902,-3.4480018,0.0,12.9932605,-3.3059424,-54.1736546,-18.2837893,-1.0487752,0.0,-35.6534173,37.6198301,0.0,0.1469803,0.018718,0.1305013,1.6017308,1.4663611],[-19.872,0.0,0.0,47.5029734,0.0,0.0,47.5029734,0.0,0.0,47.5029734,-26.7031525,46.2511316,2.7888805,0.0,0.0,-20.1730368,-1.5642821,0.0,-20.0526221,-4.983105,0.0,13.1890459,-4.7806746,-57.2636389,-19.872,-1.5642821,0.0,-39.944448,38.9770289,0.0,0.15625,0.0201794,0.1290434,1.6213218,1.4743942],[-21.5028033,0.0,0.0,50.6716163,0.0,0.0,50.6716163,0.0,0.0,50.6716163,-28.1186471,48.7028358,3.3513058,0.0,0.0,-21.9891589,-2.175685,0.0,-21.7946167,-6.7799963,0.0,13.3107598,-6.5073726,-60.2990998,-21.4771918,-2.175685,0.0,-44.4292713,40.2251877,0.0,0.165728,0.0213913,0.1272536,1.641612,1.4830836],[-23.1732414,0.0,0.0,53.8940267,0.0,0.0,53.8940267,0.0,0.0,53.8940267,-29.5021972,51.0992104,3.9549489,0.0,0.0,-23.886405,-2.879819,0.0,-23.6011396,-8.8295004,0.0,13.3532884,-8.4772167,-63.266057,-22.8652568,-2.879819,0.0,-49.0959294,41.3532924,0.0,0.1754074,0.0222877,0.1251254,1.6625532,1.4924139],[-24.8803565,0.0,0.0,57.1653169,0.0,0.0,57.1653169,0.0,0.0,57.1653169,-30.8472833,53.4289635,4.5972014,0.0,0.0,-25.8603565,-3.6735192,0.0,-25.4683565,-11.1224419,0.0,13.311518,-10.6813873,-66.15053,-23.9921764,-3.6735192,0.0,-53.9324645,42.3503289,0.0,0.1852813,0.0228036,0.1226564,1.6840957,1.5023677],[-26.6211907,0.0,0.0,60.4805988,0.0,0.0,60.4805988,0.0,0.0,60.4805988,-32.1473861,55.6808036,5.2754543,0.0,0.0,-27.9065946,-4.5536208,0.0,-27.392433,-13.6496451,0.0,13.180335,-13.1110648,-68.9385387,-24.8726155,-4.5536208,0.0,-58.9269187,43.205283,0.0,0.1953426,0.0228802,0.1198477,1.7061933,1.5129259],[-28.3927862,0.0,0.0,63.8349845,0.0,0.0,63.8349845,0.0,0.0,63.8349845,-33.3959864,57.8434387,5.987099,0.0,0.0,-30.0207006,-5.5169589,0.0,-29.3695348,-16.4019348,0.0,12.9546256,-15.7574296,-71.6161026,-25.5212389,-5.5169589,0.0,-64.0673342,43.9071405,0.0,0.2055845,0.0224705,0.1167037,1.7288079,1.5240674],[-30.1921852,0.0,0.0,67.223586,0.0,0.0,67.223586,0.0,0.0,67.223586,-34.5865648,59.9055772,6.7295267,0.0,0.0,-32.1982558,-6.5603685,0.0,-31.3958276,-19.3701353,0.0,12.629276,-18.6116622,-74.1692413,-25.9527114,-6.5603685,0.0,-69.3417532,44.4448875,0.0,0.216,0.0215436,0.1132308,1.7519123,1.5357684],[-32.0164299,0.0,0.0,70.6415152,0.0,0.0,70.5592463,0.0,0.0,70.6415152,-35.712602,61.8559273,7.5001287,0.0,0.0,-34.4348415,-7.6806848,0.0,-33.4674769,-22.5450712,0.0,12.1991727,-21.664943,-76.5839745,-26.1816977,-7.6806848,0.0,-74.7382179,44.8075096,0.0,0.2265822,0.0200886,0.1094369,1.7754899,1.5480045],[-33.8625624,0.0,0.0,74.0838844,0.0,0.0,73.732033,0.0,0.0,74.0838844,-36.7675788,63.6831973,8.2962963,0.0,0.0,-36.7260391,-8.8747429,0.0,-35.5806484,-25.917567,0.0,11.6592018,-24.9084524,-78.8463219,-26.2228628,-8.8747429,0.0,-80.2447704,44.9839928,0.0,0.2373241,0.0181161,0.1053311,1.7995327,1.5607509],[-35.727625,0.0,0.0,77.5458054,0.0,0.0,76.7049409,0.0,0.0,77.5458054,-37.7449757,65.3760953,9.1154207,0.0,0.0,-39.0674297,-10.1393779,0.0,-37.7315078,-29.4784473,0.0,11.0042497,-28.3333708,-80.942303,-26.0908713,-10.1393779,0.0,-85.849453,45.0,0.0,0.2482188,0.0156579,0.1009235,1.8240366,1.5739811],[-37.6086598,0.0,0.0,81.0223903,0.0,0.0,79.4438873,0.0,0.0,81.0223903,-38.6382735,66.9233296,9.9548933,0.0,0.0,-41.4545946,-11.471425,0.0,-39.9162207,-33.2185366,0.0,10.2292026,-31.9308786,-82.8579376,-25.800388,-11.471425,0.0,-91.5403078,45.0,0.0,0.2592593,0.0127641,0.0962245,1.8489955,1.5876681],[-39.502709,0.0,0.0,84.5087512,0.0,0.0,81.9179351,0.0,0.0,84.5087512,-39.4409529,68.3136085,10.8121052,0.0,0.0,-43.8831153,-12.8677192,0.0,-42.1309528,-37.1286594,0.0,9.3289469,-35.6921563,-84.5792453,-25.3660779,-12.8677192,0.0,-97.305377,45.0,0.0,0.2704387,0.0094992,0.0912453,1.8743964,1.6017849],[-41.4068148,0.0,0.0,88.0,0.0,0.0,84.0994931,0.0,0.0,88.0,-40.1464945,69.5356402,11.6844478,0.0,0.0,-46.3485729,-14.3250957,0.0,-44.3718697,-41.1996402,0.0,8.2983689,-39.6083843,-86.0922458,-24.8026057,-14.3250957,0.0,-103.1327028,45.0,0.0,0.28175,0.0059365,0.0859972,1.9002144,1.6163038],[-43.3180194,0.0,0.0,91.4912488,0.0,0.0,85.9644945,0.0,0.0,91.4912488,-40.7483791,70.578133,12.5693123,0.0,0.0,-48.8465487,-15.8403896,0.0,-46.635137,-45.4223036,0.0,7.1323547,-43.6707429,-87.3829586,-24.1246361,-15.8403896,0.0,-109.0103274,45.0,0.0,0.2931863,0.0021525,0.0804917,1.9264101,1.6311971],[-45.2333649,0.0,0.0,94.9776097,0.0,0.0,87.4925508,0.0,0.0,94.9776097,-41.2400873,71.429795,13.4640899,0.0,0.0,-51.3726241,-17.410436,0.0,-48.9169204,-49.7874741,0.0,5.8257908,-47.8704126,-88.4374034,-23.346834,-17.410436,0.0,-114.9262929,45.0,0.0,0.3047407,-0.0017794,0.0747403,1.9529289,1.6464379],[-47.1498935,0.0,0.0,98.4541946,0.0,0.0,88.6670851,0.0,0.0,98.4541946,-41.6150998,72.0793346,14.3661721,0.0,0.0,-53.9223804,-19.03207,0.0,-51.2133856,-54.2859762,0.0,4.3735634,-52.1985739,-89.2415999,-22.4838642,-19.03207,0.0,-120.8686415,45.0,0.0,0.3164062,-0.0057928,0.0687549,1.9797031,1.662],[-49.0646475,0.0,0.0,101.9161156,0.0,0.0,89.4754406,0.0,0.0,101.9161156,-41.8668974,72.5154599,15.2729499,0.0,0.0,-56.4913987,-20.7021267,0.0,-53.5206982,-58.9086345,0.0,2.7705588,-56.6464071,-89.7815678,-21.5503915,-20.7021267,0.0,-126.8254155,45.0,0.0,0.3281759,-0.009832,0.0625473,2.0066546,1.6778592],[-50.9746689,0.0,0.0,105.3584848,0.0,0.0,89.9089675,0.0,0.0,105.3584848,-41.9889606,72.7268793,16.1818147,0.0,0.0,-59.0752605,-22.4174413,0.0,-55.8350239,-63.6462734,0.0,1.0116633,-61.2050926,-90.0433266,-20.5610807,-22.4174413,0.0,-132.7846569,45.0,0.0,0.3400428,-0.0138541,0.0561296,2.0336987,1.6939931],[-52.877,0.0,0.0,108.776414,0.0,0.0,89.9630871,0.0,0.0,108.776414,-42.0,72.746,17.0901578,0.0,0.0,-61.669547,-24.1748488,0.0,-58.1525282,-68.4897176,0.0,-0.877,-65.8658109,-90.067,-19.5305966,-24.1748488,0.0,-138.734408,45.0,0.0,0.352,-0.0178287,0.0495143,2.0607479,1.7103818],[-54.768683,0.0,0.0,112.1650155,0.0,0.0,89.6373323,0.0,0.0,112.1650155,-42.0,72.746,17.9953704,0.0,0.0,-64.2698394,-25.9711844,0.0,-60.4693768,-73.4297915,0.0,-2.768683,-70.6197424,-90.067,-18.4736039,-25.9711844,0.0,-144.662711,45.0,0.0,0.3640405,-0.021737,0.0427142,2.0877152,1.7270082],[-56.6467599,0.0,0.0,115.5194012,0.0,0.0,88.9353661,0.0,0.0,115.5194012,-42.0,72.746,18.8948438,0.0,0.0,-66.8717192,-27.8032832,0.0,-62.7817355,-78.4573196,0.0,-4.6467599,-75.4580674,-90.067,-17.4047676,-27.8032832,0.0,-150.5576079,45.0,0.0,0.3761574,-0.0255694,0.0357424,2.114516,1.7438578],[-58.5082731,0.0,0.0,118.8346831,0.0,0.0,87.8649772,0.0,0.0,118.8346831,-42.0,72.746,19.7859692,0.0,0.0,-69.4707675,-29.6679803,0.0,-65.0857698,-83.5631265,0.0,-6.5082731,-80.3719665,-90.067,-16.3387524,-29.6679803,0.0,-156.4071411,45.0,0.0,0.3883437,-0.0293231,0.0286128,2.1410695,1.7609183],[-60.3502647,0.0,0.0,122.1059733,0.0,0.0,86.4380523,0.0,0.0,122.1059733,-42.0,72.746,20.666138,0.0,0.0,-72.0625657,-31.5621108,0.0,-67.3776453,-88.7380367,0.0,-8.3502647,-85.3526201,-90.067,-15.290223,-31.5621108,0.0,-162.1993527,45.0,0.0,0.4005926,-0.0329971,0.0213398,2.1672987,1.7781786],[-62.1697769,0.0,0.0,125.3283837,0.0,0.0,84.6705263,0.0,0.0,125.3283837,-42.0,72.746,21.5327413,0.0,0.0,-74.6426951,-33.4825099,0.0,-69.6535278,-93.9728748,0.0,-10.1697769,-90.3912085,-90.067,-14.2738444,-33.4825099,0.0,-167.9222849,45.0,0.0,0.412897,-0.0365946,0.0139386,2.1931306,1.795628],[-63.9638519,0.0,0.0,128.4970266,0.0,0.0,82.582309,0.0,0.0,128.4970266,-42.0,72.746,22.3831705,0.0,0.0,-77.2067369,-35.4260126,0.0,-71.9095829,-99.2584652,0.0,-11.9638519,-95.4789121,-90.067,-13.3042812,-35.4260126,0.0,-173.5639799,45.0,0.0,0.42525,-0.0401186,0.0064251,2.2184956,1.8132546],[-65.7295317,0.0,0.0,131.6070137,0.0,0.0,80.1971898,0.0,0.0,131.6070137,-42.0,72.746,23.2148169,0.0,0.0,-79.7502725,-37.3894541,0.0,-74.1419762,-104.5856326,0.0,-13.7295317,-100.6069115,-90.067,-12.3961984,-37.3894541,0.0,-179.1124797,45.0,0.0,0.4376447,-0.0435703,-0.001184,2.2433268,1.8310444],[-67.4638587,0.0,0.0,134.6534573,0.0,0.0,77.542719,0.0,0.0,134.6534573,-42.0,72.746,24.0250717,0.0,0.0,-82.2688831,-39.3696695,0.0,-76.3468733,-109.9452013,0.0,-15.4638587,-105.7663869,-90.067,-11.5642607,-39.3696695,0.0,-184.5558267,45.0,0.0,0.4500741,-0.0469486,-0.0088714,2.2675571,1.8489799],[-69.163875,0.0,0.0,137.6314693,0.0,0.0,74.6500664,0.0,0.0,137.6314693,-42.0,72.746,24.8113261,0.0,0.0,-84.75815,-41.3634939,0.0,-78.52044,-115.327996,0.0,-17.130989,-110.9485189,-90.067,-10.8231328,-41.3634939,0.0,-189.882063,45.0,0.0,0.4625312,-0.0502502,-0.0166193,2.2911215,1.8670396],[-70.8266228,0.004055,0.0,140.5361617,0.0076594,0.0,71.5538575,0.0,0.0,140.5361617,-42.0124653,72.7564009,25.5709714,0.0382007,0.0,-87.2136545,-43.3677624,0.0,-80.6588418,-120.7248411,0.0,-18.5954367,-116.1444878,-90.067,-10.1874797,-43.3677624,0.0,-195.0792308,45.0,0.0,0.4750093,-0.0534699,-0.0244097,2.3139582,1.8851978],[-72.4491442,0.0490835,0.0,143.3626466,0.0927133,0.0,68.2919864,0.0,0.0,143.3626466,-42.1508864,72.8718975,26.301399,0.4618811,0.0,-89.630978,-45.3793101,0.0,-82.7582445,-126.1265613,0.0,-19.8457178,-121.3454741,-90.067,-9.6719661,-45.3793101,0.0,-200.1353722,45.0,0.0,0.4875012,-0.0566004,-0.0322243,2.3360057,1.9034248],[-74.0284815,0.1425118,0.0,146.1060361,0.2691889,0.0,64.9054062,0.0,0.0,146.1060361,-42.4380918,73.1115374,27.0,1.3395047,0.0,-92.0057016,-47.3949722,0.0,-84.8148136,-131.523981,0.0,-20.8851313,-126.5426581,-90.067,-9.2912568,-47.3949722,0.0,-205.0385295,45.0,0.0,0.5,-0.0596335,-0.0400453,2.357203,1.9216876],[-75.5616768,0.2825337,0.0,148.761442,0.5336748,0.0,61.4378967,0.0,0.0,148.761442,-42.8685296,73.4706886,27.6641658,2.6524674,0.0,-94.3334068,-49.4115838,0.0,-86.8247148,-136.9079247,0.0,-21.7169765,-131.7272203,-90.067,-9.0600166,-49.4115838,0.0,-209.7767448,45.0,0.0,0.5124988,-0.0625605,-0.0478552,2.3774898,1.9399508],[-77.0457723,0.4673435,0.0,151.3239766,0.8827599,0.0,57.9358089,0.0,0.0,151.3239766,-43.4366484,73.9447187,28.2912875,4.3821648,0.0,-96.6096747,-51.4259799,0.0,-88.7841137,-142.269217,0.0,-22.3445521,-136.8903411,-90.067,-8.9929103,-51.523526,0.0,-214.3380603,45.0,0.0,0.5249907,-0.0653723,-0.0556373,2.3968065,1.9581773],[-78.4778102,0.695135,0.0,153.7887517,1.3130328,0.0,54.4477874,0.0,0.0,153.7887517,-44.1368964,74.5289955,28.8787566,6.5099928,0.0,-98.8300867,-53.4349957,0.0,-90.6891761,-147.5986824,0.0,-22.7711573,-142.023201,-90.067,-9.1046027,-53.9211069,0.0,-218.7105182,45.0,0.0,0.5374688,-0.0680583,-0.0633754,2.415096,1.9763294],[-79.8548326,0.9641024,0.0,156.1508795,1.8210822,0.0,51.0244692,0.0,0.0,156.1508795,-44.9637221,75.2188869,29.4239642,9.0173472,0.0,-100.990224,-55.4354664,0.0,-92.5360675,-152.8871455,0.0,-23.0000912,-147.1169803,-90.067,-9.4097587,-56.5930643,0.0,-222.8821606,45.0,0.0,0.5499259,-0.0706081,-0.0710545,2.4323051,1.9943689],[-81.1738819,1.2724396,0.0,158.4054719,2.4034971,0.0,47.7181601,0.0,0.0,158.4054719,-45.9115737,76.0097605,29.9243016,11.8856236,0.0,-103.085668,-57.424227,0.0,-94.3209536,-158.1254307,0.0,-23.0346526,-152.1628594,-90.067,-9.9230429,-59.5219445,0.0,-226.8410299,45.0,0.0,0.5623553,-0.0730118,-0.0786601,2.448386,2.0122581],[-82.432,1.6183408,0.0,160.547641,3.056866,0.0,44.5824887,0.0,0.0,160.547641,-46.9748996,76.8969843,30.37716,15.0962179,0.0,-105.112,-59.3981126,0.0,-96.04,-163.3043626,0.0,-22.8781406,-157.1520188,-90.067,-10.6591203,-62.6902937,0.0,-230.575168,45.0,0.0,0.57475,-0.0752599,-0.0861784,2.4632996,2.0299595],[-83.6262293,2.0,0.0,162.5724989,3.7777778,0.0,41.672037,0.0,0.0,162.5724989,-48.1481481,77.8759259,30.7799309,18.6305259,0.0,-107.0648012,-61.3539584,0.0,-97.6893724,-168.4147657,0.0,-22.5338544,-162.0756389,-90.067,-11.6326556,-66.0806578,0.0,-234.0726173,45.0,0.0,0.587103,-0.0773437,-0.0935965,2.477018,2.0474357],[-84.7536118,2.4156112,0.0,164.4751575,4.5628211,0.0,39.0419482,0.0,0.0203032,164.4751575,-49.4257677,78.9419532,31.1300053,22.4699432,0.0,-108.9396529,-63.2885994,0.0,-99.2652365,-173.4474645,0.0,-22.0050927,-166.9249002,-90.067,-12.7536118,-69.6755831,0.0,-237.3214198,45.0,0.0,0.5994074,-0.0792559,-0.1009017,2.4895278,2.0646496],[-85.8111898,2.8633684,0.0,166.2507289,5.4085848,0.0,36.7475124,0.0,0.7105,166.2507289,-50.8022066,80.090434,31.4247746,26.5958658,0.0,-110.7321365,-65.1988708,0.0,-100.7637578,-178.3932837,0.0,-21.2951548,-171.6909829,-90.067,-13.8111898,-73.4576157,0.0,-240.3096178,45.0,0.0,0.6116562,-0.0809909,-0.1080816,2.5008331,2.0815633],[-86.7960055,3.3414658,0.0,167.8943251,6.3116576,0.0,34.8437289,0.0,2.3194468,167.8943251,-52.2719133,81.3167359,31.6616301,30.9896892,0.0,-112.4378331,-67.0816078,0.0,-102.1811021,-183.2430476,0.0,-20.4073396,-176.3650676,-90.067,-14.7960055,-77.4093017,0.0,-243.0252535,45.0,0.0,0.6238426,-0.0825452,-0.1151238,2.5109569,2.0981385],[-87.705101,3.8480972,0.0,169.4010581,7.2686281,0.0,33.3848458,0.0,4.7620741,169.4010581,-53.829336,82.6162269,31.837963,35.6328094,0.0,-114.0523242,-68.9336454,0.0,-103.5134349,-187.9875808,0.0,-19.3449462,-180.9383346,-90.067,-15.705101,-81.5131874,0.0,-245.456369,45.0,0.0,0.6359595,-0.0839182,-0.1220162,2.5199429,2.1143426],[-88.5355185,4.3814569,0.0,170.76604,8.2760853,0.0,32.4238767,0.0,7.9533125,170.76604,-55.4689231,83.9842747,31.9511645,40.5066221,0.0,-115.5711909,-70.7518187,0.0,-104.756922,-192.6177079,0.0,-18.1112735,-185.4019644,-90.067,-16.5355185,-85.7518187,0.0,-247.5910065,45.0,0.0,0.648,-0.0851124,-0.1287463,2.5278547,2.1301408],[-89.2843002,4.9397388,0.0,171.9843828,9.3306177,0.0,32.0120953,0.0,11.8080926,171.9843828,-57.1851229,85.416247,31.9986261,45.592523,0.0,-116.9900147,-72.5329628,0.0,-105.9077289,-197.1242533,0.0,-16.7096206,-189.7471375,-90.067,-17.2843002,-90.1077418,0.0,-249.4172082,45.0,0.0,0.6599572,-0.0861337,-0.135301,2.5347733,2.1455017],[-89.9484883,5.5211369,0.0,173.0511985,10.4288142,0.0,32.0,-0.0956406,16.2413449,173.0511985,-58.9723839,86.9075118,32.0,50.8719079,0.0,-118.3043767,-74.273913,0.0,-106.9620214,-201.4980417,0.0,-15.1432866,-193.9650341,-90.067,-17.9484883,-94.563503,0.0,-250.9230163,45.0,0.0,0.6718241,-0.0869914,-0.1416672,2.5407944,2.1603987],[-90.525125,6.1238454,0.0,173.9615992,11.5672635,0.0,32.0,-0.4763965,21.168,173.9615992,-60.8251543,88.4534366,32.0,56.3261725,0.0,-119.5098583,-75.9715042,0.0,-107.915965,-205.7298975,0.0,-13.4155703,-198.0468347,-90.067,-18.525125,-99.1016482,0.0,-252.096473,45.0,0.0,0.6835938,-0.0876982,-0.1478324,2.5460232,2.1748131],[-91.0112524,6.7460582,0.0,174.7106969,12.7425544,0.0,32.0244445,-1.1339259,26.5029884,174.7278806,-62.7378826,90.0493894,31.9956436,61.9367128,0.0,-120.6020407,-77.6225716,0.0,-108.7657254,-209.8106452,0.0,-11.5297709,-201.9837198,-90.0452016,-19.0112524,-103.7047237,0.0,-252.9256204,45.0,0.0,0.6952593,-0.0882692,-0.1537836,2.5505693,2.1887366],[-91.4039127,7.3859694,0.0,175.2936036,13.9512755,0.0,32.2949213,-2.0538136,32.1612407,175.5009245,-64.705017,91.6907379,31.9474398,67.6849243,0.0,-121.5765053,-79.2239503,0.0,-109.5074683,-213.7311095,0.0,-9.4891874,-205.7668698,-89.8040032,-19.4039127,-108.3552756,0.0,-253.4039127,45.0,0.0,0.7068137,-0.0887218,-0.1595079,2.5545415,2.2021751],[-91.7001481,8.041773,0.0,175.7054314,15.1900157,0.0,32.8534144,-3.2216443,38.0576875,176.3053564,-66.7210059,93.3728499,31.8479063,73.552203,0.0,-122.4288333,-80.7724755,0.0,-110.1373593,-217.4821147,0.0,-7.2971188,-209.387465,-89.3059656,-19.7001481,-113.03585,0.0,-253.7001481,45.0,0.0,0.71825,-0.0890739,-0.1649929,2.5580426,2.2151518],[-91.8970009,8.7116631,0.0,175.9412922,16.4553637,0.0,33.6860769,-4.6230027,44.1072593,177.1265542,-68.7802977,95.0910932,31.6995111,79.5199444,0.0,-123.1546061,-82.2649822,0.0,-110.651564,-221.0544855,0.0,-4.9568641,-212.8366859,-88.5634368,-19.8970009,-117.728993,0.0,-253.8970009,45.0,0.0,0.7295613,-0.0893436,-0.1702269,2.5611658,2.2277095],[-91.991513,9.3938337,0.0,176.0,17.7439082,0.0,34.7790617,-6.2434735,50.2248866,177.9535979,-70.8773407,96.8408356,31.5047217,85.5695445,0.0,-123.7494049,-83.6983056,0.0,-111.0462482,-224.4390463,0.0,-2.4717224,-216.105713,-87.5887648,-19.991513,-122.4172508,0.0,-253.991513,45.0,0.0,0.7407407,-0.0895479,-0.175195,2.5639924,2.2399163],[-92.0,10.0864789,0.0,176.0,19.0522379,0.0,36.1185221,-8.0686414,56.3255,178.8951987,-73.0065833,98.6174448,31.266006,91.682399,0.0,-124.2280841,-85.0692807,0.0,-111.3368505,-227.6266217,0.0,0.1357343,-219.1857265,-86.3942977,-20.0,-127.0831696,0.0,-254.0,45.0,0.0,0.7517813,-0.0897023,-0.1798861,2.5665898,2.2518569],[-92.0,10.7877927,0.0,176.0,20.3769417,0.0,37.690611,-10.0840911,62.3240301,180.0003305,-75.1624738,100.4162887,30.9858317,97.8399037,0.0,-124.6667212,-86.3747427,0.0,-111.6000327,-230.6080363,0.0,2.7817107,-222.067907,-84.9923836,-20.0,-131.7092954,0.0,-254.0,45.0,0.0,0.7626759,-0.0898197,-0.1842901,2.5690123,2.2636317],[-92.0,11.4959691,0.0,176.0,21.7146083,0.0,39.4814815,-12.2754074,68.1354074,181.2592593,-77.3394606,102.232735,30.6666667,104.0234543,0.0,-125.0723422,-87.6115268,0.0,-111.8434053,-233.3741144,0.0,5.4514631,-224.7434349,-83.3953704,-20.0,-136.2781744,0.0,-254.0,45.0,0.0,0.7734178,-0.0899108,-0.1883969,2.5713012,2.275352],[-92.0,12.2092022,0.0,176.0,23.0618264,0.0,41.4772866,-14.6281749,73.6745625,182.662251,-79.5319919,104.0621515,30.3109786,110.2144465,0.0,-125.4434861,-88.776468,0.0,-112.0660917,-235.9156808,0.0,8.1387347,-227.2034906,-81.6156062,-20.0,-140.7723528,0.0,-254.0,45.0,0.0,0.784,-0.0899839,-0.1921954,2.5734871,2.2871334],[-92.0,12.925686,0.0,176.0,24.4151847,0.0,43.6641795,-17.1279784,78.8564259,184.1995717,-81.7345163,105.8999059,29.9212353,116.3942763,0.0,-125.7786922,-89.8664014,0.0,-112.2672153,-238.2235599,0.0,10.8372686,-229.4392544,-79.665439,-20.0,-145.1743766,0.0,-254.0,45.0,0.0,0.7944155,-0.090045,-0.1956719,2.5755915,2.2990874],[-92.0,13.6436146,0.0,176.0,25.771272,0.0,46.0283132,-19.7604025,83.5959282,185.8614875,-83.941482,107.7413662,29.4999046,122.5443392,0.0,-126.0764994,-90.8781622,0.0,-112.4458997,-240.2885761,0.0,13.540808,-231.4419069,-77.557217,-20.0,-149.466792,0.0,-254.0,45.0,0.0,0.8046574,-0.0900986,-0.1988082,2.5776289,2.3113145],[-92.0,14.361182,0.0,176.0,27.1266771,0.0,48.5558407,-22.5110321,87.808,187.6382643,-86.1473373,109.5819,29.0494541,128.6460312,0.0,-126.335447,-91.8085854,0.0,-112.6012682,-242.1015542,0.0,16.243096,-233.2026284,-75.3032881,-20.0,-153.6321451,0.0,-254.0,45.0,0.0,0.8147188,-0.0901473,-0.2015806,2.5796085,2.3238968],[-92.0,15.0765823,0.0,176.0,28.4779887,0.0,51.2329152,-25.3654517,91.4075718,189.5201681,-88.3465307,111.4168751,28.5723518,134.6807479,0.0,-126.5540741,-92.6545063,0.0,-112.7324444,-243.6533185,0.0,18.9378758,-234.7125993,-72.9160003,-20.0,-157.6529821,0.0,-254.0,45.0,0.0,0.8245926,-0.0901932,-0.2039594,2.5815358,2.3368921],[-92.0,15.7880094,0.0,176.0,29.8217955,0.0,54.0456896,-28.3092461,94.3095741,191.497465,-90.5335104,113.2416594,28.0710652,140.6298851,0.0,-126.7309197,-93.4127598,0.0,-112.8385518,-244.9346936,0.0,21.6188905,-235.9630001,-70.4077017,-20.0,-161.5118491,0.0,-254.0,45.0,0.0,0.834272,-0.0902373,-0.2059098,2.5834142,2.3503298],[-92.0,16.4936575,0.0,176.0,31.1546863,0.0,56.9803171,-31.328,96.4289375,193.5604209,-92.7027248,115.0516205,27.5480623,146.4748387,0.0,-126.8645229,-94.0801812,0.0,-112.9187137,-245.936504,0.0,24.2798834,-236.9450112,-67.7907404,-20.0,-165.1912923,0.0,-254.0,45.0,0.0,0.84375,-0.0902803,-0.2073951,2.585245,2.3642067],[-92.0,17.1917205,0.0,176.0,32.4732499,0.0,60.0229506,-34.4072981,97.6805926,195.6993019,-94.8486224,116.8421264,27.0058108,152.1970043,0.0,-126.9534229,-94.6536055,0.0,-112.9720538,-246.6495744,0.0,26.9145975,-237.649813,-65.0774644,-20.0,-168.6738577,0.0,-254.0,45.0,0.0,0.8530197,-0.0903227,-0.2083811,2.5870289,2.3784858],[-92.0,17.8803926,0.0,176.0,33.7740749,0.0,63.1597434,-37.5327252,98.0,197.9043741,-96.9656513,118.6085448,26.4467784,157.7777778,0.0,-126.9961588,-95.1298678,0.0,-112.9976953,-247.1298678,0.0,29.516776,-238.1298678,-62.2802217,-20.1931156,-171.9420915,0.0,-254.0,45.0,0.0,0.8620741,-0.0903648,-0.2088425,2.5887664,2.3930955],[-92.0,18.5578677,0.0,176.0,35.0537501,0.0,66.3768484,-40.6898659,98.0,200.1659033,-99.04826,120.3462434,25.873433,163.1985548,0.0,-127.0,-95.5058033,0.0,-113.0,-247.5058033,0.0,32.0801622,-238.5058033,-59.4113604,-20.9545898,-174.9785399,0.0,-254.0,45.0,0.0,0.8709063,-0.0904068,-0.208769,2.5904584,2.4079301],[-92.0,19.2223399,0.0,176.0,36.3088643,0.0,69.6604186,-43.8643049,98.0,202.4741557,-101.0908969,122.05059,25.2882422,168.4407313,0.0,-127.0,-95.7782471,0.0,-113.0,-247.7782471,0.0,34.5984991,-238.7782471,-56.4832285,-22.2540777,-177.765749,0.0,-254.0,45.0,0.0,0.8795093,-0.0904486,-0.2081711,2.5921057,2.4228526],[-92.0,19.8720033,0.0,176.0,37.5360063,0.0,72.9966073,-47.041627,98.0,204.8193972,-103.0880102,123.7169525,24.693674,173.4857029,0.0,-127.0,-95.9440343,0.0,-113.0,-247.9440343,0.0,37.0655298,-238.9440343,-53.508174,-24.0488797,-180.2862649,0.0,-254.0,45.0,0.0,0.8878762,-0.0904903,-0.2070831,2.5937099,2.4376971],[-92.0,20.5050519,0.0,176.0,38.7317646,0.0,76.3715673,-50.2074169,98.0,207.1918939,-105.0340483,125.3406986,24.0921959,178.3148654,0.0,-127.0,-96.0,0.0,-113.0,-248.0,0.0,39.4749977,-239.0,-50.498545,-26.2962963,-182.5226337,0.0,-254.0,45.0,0.0,0.896,-0.0905318,-0.2055639,2.5952732,2.4522784],[-92.0,21.1196796,0.0,176.0,39.8927282,0.0,79.7714519,-53.3472593,98.0,209.5819117,-106.9234597,126.9171961,23.4862759,182.9096145,0.0,-127.0,-96.0,0.0,-113.0,-248.0,0.0,41.8206457,-239.0,-47.4666895,-28.953628,-184.5144223,0.0,-254.0,45.0,0.0,0.9038738,-0.0905732,-0.2036948,2.5968014,2.4664023],[-92.0,21.7140807,0.0,176.0,41.0154858,0.0,83.182414,-56.4467388,98.0,211.9797168,-108.7506925,128.4418128,22.8783817,187.2513461,0.0,-127.0,-96.0,0.0,-113.0,-248.0,0.0,44.0962172,-239.0,-44.4249557,-31.9781754,-186.3033074,0.0,-254.0,45.0,0.0,0.9114907,-0.0906144,-0.2015737,2.5982999,2.4798784],[-92.0,22.2864491,0.0,176.0,42.096626,0.0,86.5906067,-59.4914402,98.0,214.375575,-110.5101952,129.9099164,22.270981,191.321456,0.0,-127.0,-96.0,0.0,-113.0,-248.0,0.0,46.2954551,-239.0,-41.3856914,-35.3272389,-187.875,0.0,-254.0,45.0,0.0,0.9188438,-0.0906543,-0.1993085,2.5997751,2.4925335],[-92.0,22.8349788,0.0,176.0,43.1327377,0.0,89.9821831,-62.4669483,98.0,216.7597524,-112.1964162,131.3168748,21.6665416,195.1013398,0.0,-127.0,-96.0,0.0,-113.0,-248.0,0.0,48.4121028,-239.0,-38.3612447,-38.958119,-189.2152111,0.0,-254.0,45.0,0.0,0.9259259,-0.0906915,-0.1970086,2.601235,2.5042242],[-92.0,23.3578639,0.0,176.0,44.1204095,0.0,93.3432962,-65.3588476,98.0,219.1225151,-113.8038037,132.6580557,21.0675314,198.5723933,0.0,-127.0,-96.0,0.0,-113.0,-248.0,0.0,50.4399033,-239.0,-35.3639638,-42.8281163,-190.3096517,0.0,-254.0,45.0,0.0,0.9327303,-0.0907244,-0.1947771,2.602689,2.5148465],[-92.0,23.8532984,0.0,176.0,45.0562303,0.0,96.6600991,-68.152723,98.0,221.4541291,-115.3268062,133.9288269,20.476418,201.7160124,0.0,-127.0,-96.0,0.0,-113.0,-248.0,0.0,52.3725999,-239.0,-32.4061966,-46.8945312,-191.1440329,0.0,-254.0,45.0,0.0,0.93925,-0.0907506,-0.1927043,2.6041481,2.5243389],[-92.0,24.3194764,0.0,176.0,45.9367888,0.0,99.9187449,-70.8341592,98.0,223.7448603,-116.7598719,135.1245563,19.8956692,204.5135928,0.0,-127.0,-96.0,0.0,-113.0,-248.0,0.0,54.2039356,-239.0,-29.5002911,-51.1146644,-191.7040657,0.0,-254.0,45.0,0.0,0.945478,-0.0907667,-0.190863,2.605625,2.5326917],[-92.0,24.7545919,0.0,176.0,46.7586737,0.0,103.1053866,-73.3887407,98.0,225.9849747,-118.0974493,136.2406115,19.3277529,206.9465302,0.0,-127.0,-96.0,0.0,-113.0,-248.0,0.0,55.9276536,-239.0,-26.6585955,-55.4458162,-191.9754611,0.0,-254.0,45.0,0.0,0.9514074,-0.0907683,-0.1893055,2.6071325,2.539939],[-92.0,25.156839,0.0,176.0,47.5184737,0.0,106.2061773,-75.8020525,98.0,228.1647385,-119.3339867,137.2723604,18.7751367,208.9962205,0.0,-127.0,-96.0,0.0,-113.0,-248.0,0.0,57.5374971,-239.0,-23.8934577,-59.8452872,-192.0,0.0,-254.0,45.0,0.0,0.9570312,-0.0907496,-0.1880629,2.6086824,2.5461505],[-92.0,25.5244117,0.0,176.0,48.2127777,0.0,109.2072701,-78.0596791,98.0,230.2744176,-120.4639324,138.2151708,18.2402885,210.6440593,0.0,-127.0,-96.0,0.0,-113.0,-248.0,0.0,59.0272093,-239.0,-21.2172258,-64.2703779,-192.0,0.0,-254.0,45.0,0.0,0.9623426,-0.0907036,-0.1871451,2.6102839,2.5514219],[-92.0,25.8555041,0.0,176.0,48.8381744,0.0,112.094818,-80.1472053,98.0,232.304278,-121.4817348,139.0644104,17.725676,211.8714425,0.0,-127.0,-96.0,0.0,-113.0,-248.0,0.0,60.3905333,-239.0,-18.6422478,-68.6783888,-192.0,0.0,-254.0,45.0,0.0,0.9673345,-0.0906226,-0.1865445,2.6119414,2.5558639],[-92.0,26.1483101,0.0,176.0,49.3912524,0.0,114.854974,-82.0502157,98.0,234.2445857,-122.3818422,139.815447,17.233767,212.6597658,0.0,-127.0,-96.0,0.0,-113.0,-248.0,0.0,61.6212122,-239.0,-16.1808718,-73.0266204,-192.0,0.0,-254.0,45.0,0.0,0.972,-0.0904986,-0.1862376,2.6136527,2.5595905],[-92.0,26.4010239,0.0,176.0,49.8686006,0.0,117.4738913,-83.7542952,98.0,236.0856068,-123.158703,140.4636484,16.7670293,212.990425,0.0,-127.0,-96.0,0.0,-113.0,-248.0,0.0,62.7129893,-239.0,-13.8454458,-77.2723732,-192.0,0.0,-254.0,45.0,0.0,0.9763322,-0.0903248,-0.1861888,2.6154075,2.5627105],[-92.0,26.6118394,0.0,176.0,50.2668077,0.0,119.937723,-85.2450284,98.0,237.8176072,-123.8067655,141.0043824,16.3279306,213.0,0.0,-127.0,-96.0,0.0,-113.0,-248.0,0.0,63.6596077,-239.0,-11.6483179,-81.3729477,-192.0,0.0,-254.0,45.0,0.0,0.9803241,-0.0900966,-0.1863541,2.6171857,2.5653202],[-92.0,26.7789507,0.0,176.0,50.5824625,0.0,122.232622,-86.508,98.0,239.4308531,-124.3204781,141.4330168,15.9189387,213.0,0.0,-127.0,-96.0,0.0,-113.0,-248.0,0.0,64.4548105,-239.0,-9.601836,-85.2856445,-192.0,0.0,-254.0,45.0,0.0,0.9839688,-0.0898134,-0.1866873,2.6189581,2.5674977],[-92.0,26.9005519,0.0,176.0,50.8121536,0.0,124.3447414,-87.5287947,98.0,240.9156103,-124.6942892,141.7449193,15.5425213,213.0,0.0,-127.0,-96.0,0.0,-113.0,-248.0,0.0,65.0923409,-239.0,-7.7183483,-88.9677641,-192.0,0.0,-254.0,45.0,0.0,0.9872593,-0.089479,-0.187136,2.6206879,2.5693102],[-92.0,26.974837,0.0,176.0,50.9524699,0.0,126.2602343,-88.2929973,98.0,242.2621449,-124.922647,141.9354578,15.2011464,213.0,0.0,-127.0,-96.0,0.0,-113.0,-248.0,0.0,65.5659421,-239.0,-6.0102027,-92.3766068,-192.0,0.0,-254.0,45.0,0.0,0.9901887,-0.0891029,-0.1876503,2.6223334,2.5708103],[-92.0,27.0,0.0,176.0,51.0,0.0,127.9652538,-88.7861924,98.0,243.460723,-125.0,142.0,14.8972815,213.0,0.0,-127.0,-96.0,0.0,-113.0,-248.0,0.0,65.8693572,-239.0,-4.4897474,-95.4694734,-192.0,0.0,-254.0,45.0,0.0,0.99275,-0.0887015,-0.1881849,2.6238512,2.5720383],[-92.0,27.0,0.0,176.0,51.0,0.0,129.4459529,-88.9939648,98.0,244.5016104,-125.0,142.0,14.6333945,213.0,0.0,-127.0,-96.0,0.0,-113.0,-248.0,0.0,65.9963293,-239.0,-3.1693303,-98.2036642,-192.0,0.0,-254.0,45.0,0.0,0.9949363,-0.0882962,-0.1887002,2.6252031,2.5730255],[-92.0,27.0,0.0,176.0,51.0,0.0,130.6884847,-89.0,98.0,245.3750734,-125.0,142.0,14.4119532,213.0,0.0,-127.0,-96.0,0.0,-113.0,-248.0,0.0,66.0,-239.0,-2.0612995,-100.5364798,-192.0,0.0,-254.0,45.0,0.0,0.9967407,-0.0879128,-0.1891634,2.6263541,2.5737969],[-92.0,27.0,0.0,176.0,51.0,0.0,131.6790022,-89.0,98.0,246.0713778,-125.0,142.0,14.2354253,213.0,0.0,-127.0,-96.0,0.0,-113.0,-248.0,0.0,66.0,-239.0,-1.178003,-102.4252206,-192.0,0.0,-254.0,45.0,0.0,0.9981562,-0.0875782,-0.1895485,2.6272761,2.5743891],[-92.0,27.0,0.0,176.0,51.0,0.0,132.4036586,-89.0,98.0,246.5807897,-125.0,142.0,14.1062787,213.0,0.0,-127.0,-96.0,0.0,-113.0,-248.0,0.0,66.0,-239.0,-0.5317889,-103.8271873,-192.0,0.0,-254.0,45.0,0.0,0.9991759,-0.0873177,-0.1898365,2.6284712,2.5753505],[-92.0,27.0,0.0,176.0,51.0,0.0,132.8486068,-89.0,98.0,246.8935751,-125.0,142.0,14.026981,213.0,0.0,-127.0,-96.0,0.0,-113.0,-248.0,0.0,66.0,-239.0,-0.1350052,-104.6996802,-192.0,0.0,-254.0,45.0,0.0,0.9997928,-0.0871523,-0.1900143,2.6303297,2.5759372],[-92.0,27.0,0.0,176.0,51.0,0.0,133.0,-89.0,98.0,247.0,-125.0,142.0,14.0,213.0,0.0,-127.0,-96.0,0.0,-113.0,-248.0,0.0,66.0,-239.0,0.0,-105.0,-192.0,0.0,-254.0,45.0,0.0,1.0,-0.0870955,-0.1900744,2.63096,2.5761372]],pose=new Float64Array(35),look=new V(0,0,.5)
function setPose(u){
 const idx=Math.min(119,Math.floor(120*u)),k=120*u-idx
 const a=poses[Math.max(0,idx-1)],b=poses[idx],c=poses[idx+1],d=poses[Math.min(120,idx+2)]
 for(let i=0;i<35;i++){
  let vel0=idx===0?0:(c[i]-a[i])*.5,vel1=idx===119?0:(d[i]-b[i])*.5
  pose[i]=b[i]+k*(vel0+k*(3*(c[i]-b[i])-2*vel0-vel1+k*(2*(b[i]-c[i])+vel0+vel1)))
 }
 for(let i=0;i<10;i++)pieces[i].position.set(pose[3*i],pose[3*i+1],pose[3*i+2]).multiplyScalar(scale)
 C.position.set(5.95-1.8*pose[30],4.4-1.2*pose[30],8);C.lookAt(look);C.updateMatrixWorld()
 shared.eye.value.copy(C.position).sub(look).normalize()
}
function camera(k){
 let top=M?Math.max(.145,86/H):Math.max(.145,67/H)
 let bottom=M?mix(.837,.595,smooth((pose[30]-.16)/.84)):.813
 if(M)bottom=mix(bottom,Math.min(.616,.86-(panelH+16)/H),k)
 const fraction=M?.896:mix(.84,.677,pose[30])-.094*k
 const a=W*fraction/pose[33],b=H*(bottom-top)/pose[34],gap=Math.abs(a-b)
 const band=.07*Math.min(a,b)
 C.zoom=Math.min(a,b)-Math.pow(Math.max(0,band-gap),2)/(4*band)
 let x=pose[31]+(M?0:.155*k)*W/C.zoom,y=pose[32]+((top+bottom)/2-.5)*H/C.zoom
 C.left=x-W/2;C.right=x+W/2;C.top=y+H/2;C.bottom=y-H/2;C.updateProjectionMatrix()
}
// One surface and one crease draw per part, with original geometry indices.
setPose(1)
S.updateMatrixWorld()
for(let i=0;i<10;i++){
 const segments=data.filter(row=>row[0]===i)
 let nv=0,nf=0,nl=0
 for(const [g,start,n,f,l] of segments){nv+=n;nf+=f;nl+=l}
 const v=new Float32Array(nv),ix=new Uint32Array(nf),line=new Float32Array(nl)
 let iv=0,it=0,il=0
 for(let [g,start,n,f,l] of segments){
  v.set(new Float32Array(buf,start,n),iv)
  const src=new Uint32Array(buf,start+n*4,f)
  for(let j=0;j<f;j++)ix[it+j]=src[j]+iv/3
  line.set(new Float32Array(buf,start+(n+f)*4,l),il)
  iv+=n;it+=f;il+=l
 }
 const geo=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(v,3)).setIndex(new T.BufferAttribute(ix,1))
 const mesh=new T.Mesh(geo,material(i,...metals[i],false))
 const wire=new T.LineSegments(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(line,3)),material(i,...metals[i],true))
 wire.layers.set(1);wire.renderOrder=2
 for(let obj of [mesh,wire]){
  obj.scale.setScalar(scale);obj.position.copy(offset).multiplyScalar(scale);pieces[i].add(obj)
  obj.frustumCulled=false;obj.matrixAutoUpdate=false;obj.updateMatrix()
 }
 mesh.updateWorldMatrix(true,false)
 const transform=new T.Matrix4().multiplyMatrices(C.matrixWorldInverse,mesh.matrixWorld),p=new V(),pos=new Float32Array(nv)
 for(let j=0;j<nv;j+=3)p.fromArray(v,j).applyMatrix4(transform).toArray(pos,j)
 indexPick(geo,i,pos)
}
grid.layers.set(1);shadow.side=T.BackSide
let projected=[],panelH=0,highlight=null,active=false,selected=-1,hover=-1,amount=0,oldU=-1,shadowU=-1,separating=true,oldCard=-1,oldAlpha=-1,restore=-1,dirty=true
const footer=$('footer'),subtitle=$('footer strong'),end=6,story=$('#track'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
const captions=['Scroll to explore ↓','Separating the assembly','Select a component to inspect it','Reassembling the vise','Scroll up to explore ↑']
function fade(){
 highlight={start:performance.now(),from:amount,to:selected<0?0:1,prev:focus.map(v=>v.value),next:focus.map((_,i)=>selected>=0?(i===selected?1:-1):hover===i?.34:0)}
 wake()
}
function over(i){
 if(active&&i!==hover){hover=i;fade()}
}
function present(now){
 const m=motion,u=limit(Math.min(m.at,6-m.at)/3),hold=m.at===3&&m.chapter===3
 if(!hold&&(selected>=0||hover>=0)){
  restore=-1;select(-1)
 }
 if(highlight){
  const h=highlight,f=reduce.matches?1:limit((now-h.start)/320),k=eases.outCubic(f)
  amount=mix(h.from,h.to,k)
  for(let i=0;i<10;i++)focus[i].value=mix(h.prev[i],h.next[i],k)
  if(f===1)highlight=null
 }
 if(u!==oldU){
  setPose(u);oldU=u
  shared.blade.value=-1.21+2.01*u
  grid.position.y=-.77-pose[30]*.89;grid.material.opacity=.235*smooth(u*1.85)
  grid.visible=u>0
  if(u>.005)C.layers.enable(1);else C.layers.disable(1)
 }
 camera(amount)
 if(u<.97&&(Math.abs(u-shadowU)>.00035||(u===0&&shadowU!==0))){
  S.overrideMaterial=shadow;R.setRenderTarget(rt);R.render(S,light);R.setRenderTarget(null);S.overrideMaterial=null
  shadowU=u
 }
 R.render(S,C)
 const inspect=hold&&selected<0&&amount===0
 if(active!==inspect||dirty){
  active=inspect
  if(active){
   projected=pins.map((a,i)=>{let r=pt(a).add(pieces[i].position).project(C);return [(1+r.x)*W/2,(1-r.y)*H/2]})
   labels()
  }else{canvas.style.cursor='';if(!hold)restore=-1}
  root.classList.toggle('inspect',active);nav.inert=!active
  if(active&&restore>=0){partBtns[restore].focus({preventScroll:true});restore=-1}
  dirty=false
 }
 if(Math.abs(m.velocity)>.015)separating=(m.at<3)===(m.velocity>0)
 const card=hold?2:u<.04?(m.at<3?0:4):(separating?1:3)
 if(card!==oldCard){subtitle.textContent=captions[card];oldCard=card}
 if(oldAlpha!==amount){subtitle.style.opacity=1-amount;oldAlpha=amount}
}
function select(i,key=false){
 if(i>=0&&(motion.at!==3||motion.chapter!==3))return
 const old=selected
 selected=i;hover=-1
 if(i>=0){
  const chosen=i
  $('article small').textContent='SHEET '+String(sheet[chosen]).padStart(2,'0')+'  /  '+([5,6,7,8,9].includes(chosen)?'BENCH CLAMP':'WORKHOLDING')
 $('article h2').textContent=names[chosen];$('article p').textContent=info[chosen]
 $('article em').textContent=String(chosen+1).padStart(2,'0')+' / 10'

  $('#sheet').textContent='View drawing '+String(sheet[i]).padStart(2,'0')+' ↗'
  panel.inert=false;panelH=panel.offsetHeight
  if(key)$('#sheet').focus({preventScroll:true})
 }else{
  panel.inert=true
  if(key&&old>=0)restore=old
 }
 root.classList.toggle('detail',i>=0)
 fade()
}
function resize(){
 W=root.clientWidth;H=root.clientHeight;M=W/H<1.075
 root.classList.toggle('portrait',M)
 R.setPixelRatio(Math.min(devicePixelRatio||1,M?2:1.6))
 R.setSize(W,H,false);dirty=true
 if(selected>=0)panelH=panel.offsetHeight
 follow();present(performance.now())
}
$('#prev').onclick=()=>select((selected+9)%10)
$('#next').onclick=()=>select((selected+1)%10)
$('article .close').onclick=()=>select(-1,true)
svg.onclick=e=>{let el=e.target.closest('g');if(active&&el)select(+el.dataset.id)}
canvas.onclick=e=>{if(selected>=0){select(-1);return}if(active){let i=hit(e);if(i>=0)select(i)}}
canvas.onpointermove=e=>{if(active&&e.pointerType==='mouse'){let i=hit(e);canvas.style.cursor=i>=0?'pointer':'';over(i)}}
canvas.onpointerleave=()=>over(-1)
partBtns.forEach((btn,i)=>{btn.onpointerenter=e=>{if(e.pointerType==='mouse')over(i)};btn.onpointerleave=()=>over(-1)})
function drawings(){
 sel.selectedIndex=selected>=0?sheet[selected]-1:0
 sel.onchange();dialog.showModal();scope.host.toggleAttribute("data-modal",true);dialog.scrollTop=0
}
$('#sheet').onclick=$('#source').onclick=drawings
$('dialog .close').onclick=()=>dialog.close()
 dialog.addEventListener('close',()=>scope.host.removeAttribute('data-modal'))
addEventListener('keydown',e=>{
 if(dialog.open||e.altKey||e.metaKey||e.ctrlKey)return
 if(e.key==='Escape'&&selected>=0)select(-1,true)
 if((active||selected>=0)&&/^[0-9]$/.test(e.key))select((+e.key+9)%10,true)
 if(selected>=0&&['ArrowRight','ArrowLeft'].includes(e.key))select((selected+(e.key==='ArrowRight'?1:9))%10)
})
addEventListener('resize',resize,{passive:true})
addEventListener('scroll',()=>follow(),{passive:true})
addEventListener('pageshow',()=>follow(),{passive:true})
reduce.addEventListener('change',()=>follow(true))
resize();follow(true);$('#notice').remove();root.dataset.ready='yes'
