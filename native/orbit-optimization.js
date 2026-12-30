
const host=document.getElementById('orbit-viewer')
const scope=host.attachShadow({mode:'open'})
scope.innerHTML="<style>\n*{box-sizing:border-box}:host{display:block;margin:0;background:#03060b;color:#f6f8fc;font:16px/1.4 'Segoe UI',Arial,sans-serif}\n#journey{height:830vh;height:830svh}\n#frame{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden;isolation:isolate;--x:clamp(28px,5.1vw,120px);--gold:#ffbd79;--mono:'Consolas','Courier New',monospace}\ncanvas,#shade{position:absolute;inset:0;width:100%;height:100%;z-index:-2}\n#shade{z-index:-1;pointer-events:none;background:linear-gradient(0deg,#02050be8,rgba(2,5,11,.64) 14%,transparent 38%,transparent 84%,#01040b44),radial-gradient(ellipse 53% 44% at 9% 67%,#00040acc,transparent),linear-gradient(55deg,#01040a99 5%,transparent 53%)}\nheader,.data,nav,#copy,.hint,#legend{position:absolute;left:var(--x);right:var(--x)}\nheader,.brand,.clock,nav,.data,.hint,#legend{display:flex;align-items:center}\nheader{top:5.3%;justify-content:space-between;color:#f3f7fc}\n.brand{font-size:clamp(15px,1.3vw,21px);font-weight:600;gap:13px;letter-spacing:.025em}\n.brand svg{width:42px;height:36px}.brand span{opacity:.74;font-weight:400;font-size:.78em;letter-spacing:.05em;border-left:1px solid #ffffff45;padding-left:16px;margin-left:5px}\n.clock{font:13px var(--mono);letter-spacing:.04em;gap:12px}.clock b{color:var(--gold);font-weight:400}\n#copy{bottom:27%;right:auto;max-width:min(44%,640px);pointer-events:none}\n.eyebrow{color:var(--gold);font:600 clamp(11px,.85vw,15px) var(--mono);text-transform:uppercase;letter-spacing:.14em;display:flex;gap:13px;align-items:center}\n.eyebrow:before{content:'';width:31px;height:1px;background:currentColor}\nh1{font-size:clamp(44px,4.9vw,98px);line-height:1.04;font-weight:450;letter-spacing:-.056em;margin:16px 0}\n#copy p{margin:0;max-width:28em;color:#d8e2ed;font-size:clamp(15px,1.19vw,23px);line-height:1.52;text-wrap:pretty;text-shadow:0 1px 9px #000}\n.data{bottom:13%;gap:clamp(30px,5vw,100px);font-variant-numeric:tabular-nums}\n.data small,.hint,#legend{font:clamp(11px,.87vw,16px) var(--mono);color:#b8c6d5}\n.data small{display:block;margin-bottom:4px;letter-spacing:.07em;text-transform:uppercase}\n.data strong{font-size:clamp(23px,1.92vw,40px);font-weight:450;letter-spacing:-.035em}.data em{margin-left:6px;font-style:normal;font-size:.63em;color:#c6d1de;letter-spacing:0}\n.hint{right:0;left:auto;gap:10px;color:#d1d7df}.hint svg{width:14px;height:19px}\nbutton{appearance:none;cursor:pointer;color:inherit;background:none;border:0;padding:0;font:inherit}button:focus-visible{outline:2px solid white;outline-offset:4px}\nnav{bottom:3%;height:6%;justify-content:space-between}\nnav:before,aside{position:absolute;content:'';height:1px;top:12px;left:0;right:0;background:#f1f6ff42}\naside{background:#ffbb73;transform-origin:left;transform:scaleX(0)}\nnav button{position:relative;padding-top:24px;min-height:44px;color:#a0adbd;font-size:clamp(12px,.96vw,18px);transition:color .2s;white-space:nowrap}\nnav button:before{content:'';position:absolute;top:9px;left:calc(50% - 3px);width:7px;height:7px;border-radius:50%;background:#8596a9;box-shadow:0 0 0 4px #060c14}\nnav button:first-of-type:before{left:0}nav button:last-child:before{left:auto;right:0}\nnav [aria-current=true],nav button:hover{color:#fff}nav .visited:before{background:var(--gold)}nav [aria-current=true]:before{box-shadow:0 0 0 4px #35291f,0 0 14px #ff9e5e77;background:var(--gold)}\n#legend{top:13%;gap:22px;transition:opacity .32s;opacity:0}#legend span:before{content:'';display:inline-block;width:22px;height:2px;vertical-align:middle;background:var(--l);margin-right:8px}\n#marker{position:absolute;width:9px;height:9px;margin:-4.5px;border-radius:100%;background:#fff4d4;box-shadow:0 0 0 4px #ffbb5d46,0 0 14px 4px #f7923466;opacity:0;pointer-events:none}\n#loader{position:absolute;inset:0;display:grid;place-items:center;background:#050910;transition:opacity .45s;font:14px var(--mono);color:#d6e2ed}\n#loader.done{opacity:0;pointer-events:none}\n#notes{background:#080b10;padding:70px max(6vw,(100vw - 1000px)/2) 90px;color:#b9c4d0}\n#notes h2{color:white;font-size:clamp(28px,3.4vw,48px);font-weight:450;letter-spacing:-.04em;margin:14px 0 28px}\n#notes p{max-width:75ch;line-height:1.7}#notes b{color:white;font-weight:500}\n#notes button{margin-top:25px;color:#ffbd79}\n@media(min-aspect-ratio:1/1){#frame.wide #copy{max-width:32%;bottom:33%}#frame.wide h1{font-size:clamp(37px,4.25vw,90px)}}\n@media(max-aspect-ratio:1/1),(max-width:700px){\n#frame{--x:5vw}.brand{font-size:15px;gap:7px}.brand svg{width:32px}.brand span,.hint{display:none}.clock{font-size:11px;gap:6px}header{top:3.4%}\n#copy{bottom:27%;max-width:90%;right:var(--x)}h1,#frame.wide h1{font-size:clamp(34px,8.8vw,63px);margin:10px 0 9px}\n#copy p{font-size:clamp(14px,3.6vw,20px);max-width:32em}.eyebrow{font-size:10px}\n.data{bottom:14.6%;justify-content:space-between;gap:6px}.data small{font-size:clamp(9px,2.4vw,14px);letter-spacing:0}.data strong{font-size:clamp(16px,4.6vw,30px)}.data em{font-size:.62em;margin-left:2px}\nnav{height:48px;bottom:3%}nav button{font-size:clamp(10px,2.9vw,16px)}#legend{top:11%;gap:15px;font-size:10px}#legend span:before{width:14px;margin-right:5px}\n#shade{background:linear-gradient(0deg,#02060d 1%,#02060dba 35%,transparent 63%,transparent 85%,#0103066b)}\n}\n@media(max-height:600px){header{top:2%}.hint,.brand span{display:none}#legend{top:15%;font-size:10px}#copy{bottom:31%}#copy p{font-size:13px}h1,#frame.wide h1{font-size:32px;margin:7px 0}nav{bottom:2%;height:44px}.data{bottom:16%;gap:5vw}.data small{font-size:9px}.data strong{font-size:18px}}\n@media(prefers-reduced-motion:reduce){#journey{height:auto}#frame{position:relative}*{transition:none!important}}\n\n:host(#orbit-notes){background:transparent}#notes{background:transparent;padding:40px 0 0;border-top:1px solid #333;margin-top:44px}\n#notes .eyebrow{color:#ffbd79;font:13px Consolas,monospace}\n#notes h2{font-size:clamp(27px,3vw,38px)}\n#notes button{min-height:44px}\n#skip{position:absolute;top:0;left:0;z-index:5;transform:translateY(-140%);background:#111820;padding:12px 18px}\n#skip:focus{transform:translateY(0)}\n@media(min-width:1050px) and (min-aspect-ratio:1/1){.data>div:first-child{min-width:4.95em;font-size:clamp(23px,1.92vw,40px)}}\n@media(max-width:375px){.data{gap:4px}.data strong{font-size:clamp(14px,4.55vw,17px);white-space:nowrap}.data small{font-size:8.5px}}\n@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n</style><div id=\"journey\"><section id=\"frame\">\n<button id=\"skip\">Skip to project overview</button><canvas aria-label=\"Earth and the simulated low-thrust transfer to the GEO acceptance window\"></canvas><div id=\"marker\"></div><div id=\"shade\"></div>\n<header><div class=\"brand\"><svg viewBox=\"0 0 48 40\" fill=\"none\"><circle cx=\"23\" cy=\"20\" r=\"11\" stroke=\"white\" stroke-width=\"1.6\"/><ellipse cx=\"23\" cy=\"20\" rx=\"23\" ry=\"7\" transform=\"rotate(-34 23 20)\" stroke=\"white\" stroke-width=\"1.6\"/><circle cx=\"39\" cy=\"7\" r=\"3.5\" fill=\"#ffbd79\"/></svg>LEO \u2192 GEO<span>Low-thrust transfer</span></div><div class=\"clock\"><b>T+</b><time>00d 00h 00m</time></div></header>\n<div id=\"legend\"><span style=\"--l:#87ccff\">LEO</span><span style=\"--l:#ffc486\">Transfer</span><span style=\"--l:#9af4df\">GEO target</span></div>\n<div id=\"copy\"><div class=\"eyebrow\" id=\"phase\"></div><h1></h1><p></p></div>\n<div class=\"data\"><div><small>Altitude</small><strong><span></span><em>km</em></strong></div><div><small>Speed</small><strong><span></span><em>km/s</em></strong></div><div><small>Inclination</small><strong><span></span>\u00b0</strong></div><div><small>Total \u0394v</small><strong><span></span><em>km/s</em></strong></div>\n<button class=\"hint\"><span>Scroll to follow</span><svg viewBox=\"0 0 16 22\" fill=\"none\" stroke=\"currentColor\"><path d=\"M8 2V20 M2 14L8 20L14 14\"/></svg></button></div>\n<nav aria-label=\"Mission phases\"><aside></aside><button>LEO</button><button>Thrust on</button><button>Spiral</button><button>Capture</button><button>GEO</button></nav>\n<div id=\"loader\">Loading the orbital model\u2026</div></section></div>"
const detail=document.createElement('div')
detail.id='orbit-notes'
document.getElementById('overview').after(detail)
const notes=detail.attachShadow({mode:'open'})
notes.innerHTML="<style>\n*{box-sizing:border-box}:host{display:block;margin:0;background:#03060b;color:#f6f8fc;font:16px/1.4 'Segoe UI',Arial,sans-serif}\n#journey{height:830vh;height:830svh}\n#frame{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden;isolation:isolate;--x:clamp(28px,5.1vw,120px);--gold:#ffbd79;--mono:'Consolas','Courier New',monospace}\ncanvas,#shade{position:absolute;inset:0;width:100%;height:100%;z-index:-2}\n#shade{z-index:-1;pointer-events:none;background:linear-gradient(0deg,#02050be8,rgba(2,5,11,.64) 14%,transparent 38%,transparent 84%,#01040b44),radial-gradient(ellipse 53% 44% at 9% 67%,#00040acc,transparent),linear-gradient(55deg,#01040a99 5%,transparent 53%)}\nheader,.data,nav,#copy,.hint,#legend{position:absolute;left:var(--x);right:var(--x)}\nheader,.brand,.clock,nav,.data,.hint,#legend{display:flex;align-items:center}\nheader{top:5.3%;justify-content:space-between;color:#f3f7fc}\n.brand{font-size:clamp(15px,1.3vw,21px);font-weight:600;gap:13px;letter-spacing:.025em}\n.brand svg{width:42px;height:36px}.brand span{opacity:.74;font-weight:400;font-size:.78em;letter-spacing:.05em;border-left:1px solid #ffffff45;padding-left:16px;margin-left:5px}\n.clock{font:13px var(--mono);letter-spacing:.04em;gap:12px}.clock b{color:var(--gold);font-weight:400}\n#copy{bottom:27%;right:auto;max-width:min(44%,640px);pointer-events:none}\n.eyebrow{color:var(--gold);font:600 clamp(11px,.85vw,15px) var(--mono);text-transform:uppercase;letter-spacing:.14em;display:flex;gap:13px;align-items:center}\n.eyebrow:before{content:'';width:31px;height:1px;background:currentColor}\nh1{font-size:clamp(44px,4.9vw,98px);line-height:1.04;font-weight:450;letter-spacing:-.056em;margin:16px 0}\n#copy p{margin:0;max-width:28em;color:#d8e2ed;font-size:clamp(15px,1.19vw,23px);line-height:1.52;text-wrap:pretty;text-shadow:0 1px 9px #000}\n.data{bottom:13%;gap:clamp(30px,5vw,100px);font-variant-numeric:tabular-nums}\n.data small,.hint,#legend{font:clamp(11px,.87vw,16px) var(--mono);color:#b8c6d5}\n.data small{display:block;margin-bottom:4px;letter-spacing:.07em;text-transform:uppercase}\n.data strong{font-size:clamp(23px,1.92vw,40px);font-weight:450;letter-spacing:-.035em}.data em{margin-left:6px;font-style:normal;font-size:.63em;color:#c6d1de;letter-spacing:0}\n.hint{right:0;left:auto;gap:10px;color:#d1d7df}.hint svg{width:14px;height:19px}\nbutton{appearance:none;cursor:pointer;color:inherit;background:none;border:0;padding:0;font:inherit}button:focus-visible{outline:2px solid white;outline-offset:4px}\nnav{bottom:3%;height:6%;justify-content:space-between}\nnav:before,aside{position:absolute;content:'';height:1px;top:12px;left:0;right:0;background:#f1f6ff42}\naside{background:#ffbb73;transform-origin:left;transform:scaleX(0)}\nnav button{position:relative;padding-top:24px;min-height:44px;color:#a0adbd;font-size:clamp(12px,.96vw,18px);transition:color .2s;white-space:nowrap}\nnav button:before{content:'';position:absolute;top:9px;left:calc(50% - 3px);width:7px;height:7px;border-radius:50%;background:#8596a9;box-shadow:0 0 0 4px #060c14}\nnav button:first-of-type:before{left:0}nav button:last-child:before{left:auto;right:0}\nnav [aria-current=true],nav button:hover{color:#fff}nav .visited:before{background:var(--gold)}nav [aria-current=true]:before{box-shadow:0 0 0 4px #35291f,0 0 14px #ff9e5e77;background:var(--gold)}\n#legend{top:13%;gap:22px;transition:opacity .32s;opacity:0}#legend span:before{content:'';display:inline-block;width:22px;height:2px;vertical-align:middle;background:var(--l);margin-right:8px}\n#marker{position:absolute;width:9px;height:9px;margin:-4.5px;border-radius:100%;background:#fff4d4;box-shadow:0 0 0 4px #ffbb5d46,0 0 14px 4px #f7923466;opacity:0;pointer-events:none}\n#loader{position:absolute;inset:0;display:grid;place-items:center;background:#050910;transition:opacity .45s;font:14px var(--mono);color:#d6e2ed}\n#loader.done{opacity:0;pointer-events:none}\n#notes{background:#080b10;padding:70px max(6vw,(100vw - 1000px)/2) 90px;color:#b9c4d0}\n#notes h2{color:white;font-size:clamp(28px,3.4vw,48px);font-weight:450;letter-spacing:-.04em;margin:14px 0 28px}\n#notes p{max-width:75ch;line-height:1.7}#notes b{color:white;font-weight:500}\n#notes button{margin-top:25px;color:#ffbd79}\n@media(min-aspect-ratio:1/1){#frame.wide #copy{max-width:32%;bottom:33%}#frame.wide h1{font-size:clamp(37px,4.25vw,90px)}}\n@media(max-aspect-ratio:1/1),(max-width:700px){\n#frame{--x:5vw}.brand{font-size:15px;gap:7px}.brand svg{width:32px}.brand span,.hint{display:none}.clock{font-size:11px;gap:6px}header{top:3.4%}\n#copy{bottom:27%;max-width:90%;right:var(--x)}h1,#frame.wide h1{font-size:clamp(34px,8.8vw,63px);margin:10px 0 9px}\n#copy p{font-size:clamp(14px,3.6vw,20px);max-width:32em}.eyebrow{font-size:10px}\n.data{bottom:14.6%;justify-content:space-between;gap:6px}.data small{font-size:clamp(9px,2.4vw,14px);letter-spacing:0}.data strong{font-size:clamp(16px,4.6vw,30px)}.data em{font-size:.62em;margin-left:2px}\nnav{height:48px;bottom:3%}nav button{font-size:clamp(10px,2.9vw,16px)}#legend{top:11%;gap:15px;font-size:10px}#legend span:before{width:14px;margin-right:5px}\n#shade{background:linear-gradient(0deg,#02060d 1%,#02060dba 35%,transparent 63%,transparent 85%,#0103066b)}\n}\n@media(max-height:600px){header{top:2%}.hint,.brand span{display:none}#legend{top:15%;font-size:10px}#copy{bottom:31%}#copy p{font-size:13px}h1,#frame.wide h1{font-size:32px;margin:7px 0}nav{bottom:2%;height:44px}.data{bottom:16%;gap:5vw}.data small{font-size:9px}.data strong{font-size:18px}}\n@media(prefers-reduced-motion:reduce){#journey{height:auto}#frame{position:relative}*{transition:none!important}}\n\n:host(#orbit-notes){background:transparent}#notes{background:transparent;padding:40px 0 0;border-top:1px solid #333;margin-top:44px}\n#notes .eyebrow{color:#ffbd79;font:13px Consolas,monospace}\n#notes h2{font-size:clamp(27px,3vw,38px)}\n#notes button{min-height:44px}\n#skip{position:absolute;top:0;left:0;z-index:5;transform:translateY(-140%);background:#111820;padding:12px 18px}\n#skip:focus{transform:translateY(0)}\n@media(min-width:1050px) and (min-aspect-ratio:1/1){.data>div:first-child{min-width:4.95em;font-size:clamp(23px,1.92vw,40px)}}\n@media(max-width:375px){.data{gap:4px}.data strong{font-size:clamp(14px,4.55vw,17px);white-space:nowrap}.data small{font-size:8.5px}}\n@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n</style><section id=\"notes\"><div class=\"eyebrow\">AEE 4263 &nbsp; / &nbsp; Space Flight Mechanics</div>\n<h2>Inside the 5 N baseline</h2>\n<p><b>Continuous thrust.</b> The MATLAB model integrates position, velocity and mass in an Earth-centered inertial frame. A 4,000 kg spacecraft uses 1,040.199 kg of propellant in 56.233 days. The 5.907 km/s cumulative \u0394v follows from the simulated mass history and a specific impulse of 2,000 s. There are no separate injection and insertion impulses.</p>\n<p><b>Time and scale.</b> The MATLAB replay produced 86,829 states over 288.62 turns. It skips revolutions and interpolates between similar orbital phases to keep the spacecraft in view. Selected turns are drawn at their calculated scale. The camera, Earth orientation, Legion-derived spacecraft, exhaust and tracking point are illustrative.</p>\n<p><b>Where the simulation stops.</b> The final semi-major axis is 42,094.91 km, within the project\u2019s \u00b1100 km tolerance of 42,164.137 km. Final eccentricity is 0.000177 and inclination is 0.100\u00b0. The ideal equatorial GEO reference stays above one longitude. The simulated endpoint permits drift.</p>\n<button id=\"again\">\u2191 &nbsp; Return to low Earth orbit</button></section>\n"
const article=document.getElementById('project')
function overview(){
 const firstLink=article.querySelector('a');firstLink.focus({preventScroll:true});article.scrollIntoView({behavior:'instant'})
}
scope.querySelector('#skip').onclick=scope.querySelector('.hint').onclick=overview
const mount=async()=>{
try{

const bytes=a=>a
const names={"land": "earth.webp", "cloud": "vapor.webp", "states": "states.bin", "bus": "bus.bin"}
const requests=Object.entries(names).map(async ([key,name])=>{
 const r=await fetch(new URL('./orbit/'+name,import.meta.url))
 if(!r.ok)throw Error('Orbital resource '+r.status)
 return [key,await r.arrayBuffer()]
})
const [T,entries]=await Promise.all([import('three'),Promise.all(requests)])
let data=Object.fromEntries(entries)
const $=s=>scope.querySelector(s),root=$('#frame'),story=$('#journey'),canvas=$('canvas'),loader=$('#loader'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
const pi=Math.PI,TAU=2*pi,rad=pi/180,R=6378.137,end=5,meta={"N": 180, "last": 288.6218819043202, "a": 42094.91453005707, "e": 0.00017698463544343963, "ref": 42164.137, "t": 4858550.68279377, "dv": 5.906983323676521}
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
  const speed=1.48-.48*smooth((m.at-1.08)/.38)*(1-smooth((m.at-1.9)/.54)),wn=13
  const wanted=speed*Math.tanh(.5*wn*gap/speed)
  m.velocity+=(wanted-m.velocity)*(-Math.expm1(-2*wn*h))
  m.at=limit(m.at+h*m.velocity,0,end)
  if(Math.abs(gap)<.00012&&Math.abs(m.velocity)<.002){m.at=m.goal;m.velocity=0;break}
 }
}

const ease=(a,b,x)=>smooth((x-a)/(b-a)),v=(...q)=>new T.Vector3(...q)
const camera=new T.PerspectiveCamera(),scene=new T.Scene(),near=new T.Scene(),macro=new T.PerspectiveCamera()
const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance',alpha:false})
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.autoClear=false;renderer.setClearColor(0x02050b)
const unzip=async a=>new Response(new Blob([bytes(a)]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
async function texture(data){
 const uri=URL.createObjectURL(new Blob([bytes(data)],{type:'image/webp'}))
 const tex=await new T.TextureLoader().loadAsync(uri);URL.revokeObjectURL(uri)
 tex.wrapT=tex.wrapS=T.RepeatWrapping;tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return tex
}
const [land,cloud,states,bus]=await Promise.all([texture(data.land),texture(data.cloud),unzip(data.states),unzip(data.bus)])
data=null
const table=new Float32Array(states),N=meta.N,last=meta.last
function sample(u){
 u=limit(u,0,last)
 const j=Math.min(Math.floor(u*N),table.length/7-2),t=(u*N-j)/Math.min(1,last*N-j)
 return Array.from({length:7},(_,k)=>mix(table[j*7+k],table[(j+1)*7+k],t))
}
const xyz=(p,q)=>{const h=1+q[1]/R,y=q[5],z=Math.sqrt(1-y*y);return v(z*Math.cos(TAU*p),y,-z*Math.sin(TAU*p)).multiplyScalar(h)}
const sun=v(.40,.64,-.65).normalize(),earth=new T.Group();scene.add(earth)
const uniforms={map0:{value:land},cloud:{value:cloud},light:{value:sun},rot:{value:0},farMix:{value:0}}
let sphereVS=`varying vec3 pos;
void main(){pos=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`
const surface=new T.ShaderMaterial({uniforms,vertexShader:sphereVS,fragmentShader:`
 varying vec3 pos;
 uniform sampler2D map0,cloud;uniform vec3 light;uniform float rot,farMix;
 vec2 coord(vec3 n){return vec2(atan(-n.z,n.x)/6.2831853+rot,.5+asin(n.y)/3.14159265);}
 void main(){
 vec3 n=normalize(pos),eye=normalize(cameraPosition-pos);
 float d=dot(n,light),mu=max(.0,dot(n,eye)),sun=smoothstep(-.115,.12,d);
 vec2 uv=coord(n);
 vec3 tex=texture2D(map0,uv).rgb;
 float water=smoothstep(.025,.155,tex.b-tex.r);
 vec3 base=mix(pow(tex,vec3(1.09))*vec3(.99,1.02,1.10),vec3(.012,.082,.16)+tex*vec3(.16,.48,.68),water);
 float spec=pow(max(0.,dot(reflect(-light,n),eye)),48.)*water;
 vec2 wind=vec2(.0018,.0009);
 float c=texture2D(cloud,uv).r,co=texture2D(cloud,uv+wind).r;
 vec2 detail=(uv-vec2(.5))*5.+vec2(.17,.61);
 float micro=texture2D(cloud,detail).r;
 float mi=texture2D(cloud,(uv-vec2(.5))*22.+vec2(.66,.57)).r;
 float influence=(1.-farMix);
 c=mix(c,c*.73+micro*.78+mi*.29,influence);
 co=mix(co,co*.7+texture2D(cloud,detail+vec2(.0017,.0015)).r*.98,influence);
 c=smoothstep(.088,.94,c*1.2);
 float diffuse=sqrt(max(0.,d))*.92+.15;
 base*=1.-.74*co;
 base+=vec3(.93,.85,.76)*spec*.7;
 base=mix(base,vec3(.85,.93,1.)*(1.02+.26*(c-co)),c*.97);
 vec3 day=base*diffuse*vec3(1.,.986,.97);
 float rim=pow(1.-mu,3.0);
 vec3 haze=mix(vec3(.015,.075,.20),vec3(.14,.40,.81),rim);
 day=mix(day,haze,.07+rim*.45);
 day+=vec3(.17,.35,.55)*pow(1.-mu,10.);
 day+=vec3(.36,.21,.12)*exp(-abs(d)*20.)*rim;
 vec3 night=vec3(.001,.008,.023)+base*.022;
 vec3 color=mix(night,day,sun)+vec3(.05,.24,.58)*pow(1.-mu,22.)*smoothstep(-.53,.42,d);
 gl_FragColor=vec4(color,1.);}`})
const globe=new T.SphereGeometry(1,256,144);earth.add(new T.Mesh(globe,surface))
const atmosphere=new T.ShaderMaterial({uniforms,vertexShader:sphereVS,side:T.BackSide,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fragmentShader:`
 varying vec3 pos;uniform vec3 light;uniform float farMix;
 void main(){vec3 d=normalize(pos-cameraPosition);
 vec3 p=cameraPosition-d*dot(cameraPosition,d);float h=max(0.,length(p)-1.);
 float l=dot(normalize(p),light);float t=h/(.0036+farMix*.004);
 vec3 c=vec3(.09,.30,.85)*exp(-t*.86)+vec3(.62,.76,.98)*exp(-t*3.8);
 gl_FragColor=vec4(c*smoothstep(-.5,.35,l)*(1.-smoothstep(.022,.036,h)),1.);}`})
const distantGlobe=new T.SphereGeometry(1,128,80)
const shell=new T.Mesh(globe,atmosphere);shell.scale.setScalar(1.036);earth.add(shell)
let seed=34;const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
const stars=[],rgb=[]
for(let j=0;j<9600;j++){
 let q=rand()*TAU,b=2*rand()-1,c=Math.sqrt(1-b*b),int=.05+.73*rand()**7
 stars.push(c*Math.cos(q)*60,b*60,c*Math.sin(q)*60);rgb.push(int*.82,int*.9,int)
}
const sg=new T.BufferGeometry();sg.setAttribute('position',new T.Float32BufferAttribute(stars,3));sg.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
const star=new T.Points(sg,new T.ShaderMaterial({vertexColors:true,transparent:true,depthWrite:false,vertexShader:`
 varying vec3 col;void main(){col=color;gl_PointSize=1.2+color.b*2.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 col;void main(){gl_FragColor=vec4(col,1.-smoothstep(0.,.52,length(gl_PointCoord-.5)));}`}))
scene.add(star)
const busGroup=new T.Group();near.add(busGroup)
// Static studio reflections on the close-up spacecraft only.
const envPixels=new Uint8Array(512*256*4)
for(let y=0;y<256;y++)for(let x=0;x<512;x++){
 const a=x/512,b=y/256,k=(x+y*512)*4
 const fill=b<.39?.16:.018,band=b>.35&&b<.58?.27:0
 const hot=(a>.13&&a<.26&&b>.29&&b<.75)||(a>.65&&a<.85&&b>.51&&b<.69)
 for(let i=0;i<3;i++)envPixels[k+i]=Math.min(255,255*(fill*(.42+i*.32)+band*(.7+i*.15)+(hot?.97:0)))
 envPixels[k+3]=255
}
const env=new T.DataTexture(envPixels,512,256)
env.mapping=T.EquirectangularReflectionMapping;env.needsUpdate=true;near.environment=env
const fields=new T.InterleavedBuffer(new Float32Array(bus),6)
const shipColors=[0x65768e,0x78899f,0xd3d1c0,0x243554,0x192334,0x102841,0xd3c9ad,0xeeb455,0x141518,0x909ca4]
let offset=0
const mat=(color,metalness=.48,roughness=.32)=>new T.MeshStandardMaterial({color,metalness,roughness})
const insulation=mat(0xa18458,.76,.445)
insulation.onBeforeCompile=shader=>{
 shader.vertexShader='varying vec3 foilXYZ;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfoilXYZ=position;')
 shader.fragmentShader='varying vec3 foilXYZ;\n'+shader.fragmentShader.replace('#include <normal_fragment_begin>',`#include <normal_fragment_begin>
 vec3 p=foilXYZ;
 vec3 crease=sin(p.xyz*17.+sin(p.yzx*11.+p.zxy*4.))*cos(p.zxy*23.+sin(p.xyz*13.));
 vec3 bumps=sin(p.zxy*185.+sin(p.xyz*64.))*cos(p.yzx*163.);
 normal=normalize(normal+.22*crease+.08*bumps);`)
}
Object.values({"Machined titanium": 28944, "Brushed aluminum": 4200, "Ceramic thermal control": 1164, "Material.001": 108, "Material.002": 5400, "Recessed objective": 756, "Layered silver insulation": 10716, "Muted champagne MLI": 1692, "Optical black": 1728}).forEach((length,i)=>{
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.InterleavedBufferAttribute(fields,3,0));geo.setAttribute('normal',new T.InterleavedBufferAttribute(fields,3,3))
 geo.setDrawRange(offset,length);offset+=length
 busGroup.add(new T.Mesh(geo,i===6||i===7?insulation:mat(shipColors[i],i===2?.38:.7)))
})
const metal=mat(0xbac5cf),foil=mat(0xdb9840,.54,.35),carbon=mat(0x1c2331,.35)
const boxg=new T.BoxGeometry()
function box(parent,x,y,z,w,h,d,m){let o=new T.Mesh(boxg,m);o.position.set(x,y,z);o.scale.set(w,h,d);parent.add(o);return o}
const cells=new T.ShaderMaterial({side:T.DoubleSide,vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
 varying vec2 st;
 void main(){vec2 g=st*vec2(12.,16.),b=abs(fract(g)-.5);
 vec2 fw=fwidth(g);vec2 bar=smoothstep(vec2(.482)-fw*.55,vec2(.493)+fw*.55,b);
 float a=fract(sin(dot(floor(g),vec2(4.582,13.21)))*1435.);
 vec3 col=mix(vec3(.025,.064,.156),vec3(.115,.21,.33),a*.43+.38*st.y);
 col+=vec3(.16,.22,.38)*exp(-pow((st.x+.6*st.y-.86)*2.9,2.));
 col=mix(col,vec3(.63,.74,.96),.6*max(bar.x,bar.y));
 gl_FragColor=vec4(col,1.);}`})
for(const sign of [-1,1]){
 const wing=new T.Group();wing.position.set(0,0,.46);wing.rotation.x=-.83;busGroup.add(wing)
 box(wing,sign*1.62,0,0,1.36,.105,.15,metal)
 box(wing,sign*1.87,0,0,.24,.21,.24,foil)
 for(let j=0;j<3;j++){
  let x=sign*(3.06+j*1.79)
  box(wing,x,0,0,1.757,.067,2.34,metal)
  box(wing,x,0,0,1.696,.078,2.275,cells)
  box(wing,x,0,0,.026,.093,2.29,foil)
 }
 for(let y of [-1,1])box(busGroup,y*.76,sign*1.032,-.32,.36,.055,1.71,foil)
}
// Illustrative radiator, array brackets and thruster surround on the reused bus.
for(const sign of [-1,1]){
 box(busGroup,0,sign*1.043,-.16,1.16,.028,2.93,carbon)
 for(let j=0;j<16;j++)box(busGroup,0,sign*1.077,-1.55+j*.182,1.11,.034,.133,j%4?metal:foil)
 for(let j=0;j<3;j++){
  const z=-1.42+j*1.45
  box(busGroup,sign*1.06,0,z,.045,1.9,1.384,insulation)
  box(busGroup,sign*1.09,0,z+.61,.035,1.97,.038,metal)
 }
 for(let j=0;j<5;j++)box(busGroup,sign*.89,0,-2.182+j*.02,.052,1.94,.029,metal)
}
function cylinder(x,y,z,r,len,material){
 let obj=new T.Mesh(new T.CylinderGeometry(r,r,len,52),material)
 obj.rotation.x=pi/2;obj.position.set(x,y,z);busGroup.add(obj);return obj
}
cylinder(0,0,-2.33,.6,.14,carbon)
cylinder(0,0,-2.44,.48,.15,metal)
cylinder(0,0,-2.525,.425,.03,carbon)
for(let i=0;i<16;i++){
 const a=i*pi/8;cylinder(.535*Math.cos(a),.535*Math.sin(a),-2.407,.028,.055,metal)
}
const ion=new T.MeshBasicMaterial({color:0x8adfff,transparent:true})
cylinder(0,0,-2.55,.35,.02,ion)
const gas=new T.ShaderMaterial({uniforms:{power:{value:0}},transparent:true,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending,vertexShader:`
varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
varying vec2 st;uniform float power;void main(){float x=(st.x-.5)*2.,y=st.y;float w=.16+.65*y;
float a=exp(-x*x/(w*w))*pow(1.-y,2.5);gl_FragColor=vec4(mix(vec3(.67,.95,1.),vec3(.08,.37,1.),smoothstep(0.,.46,y)),a*power*.5);}`})
for(let i=0;i<3;i++){
 const plane=new T.Mesh(new T.PlaneGeometry(3.3,5.8),gas);plane.rotation.order='ZXY';plane.rotation.x=-pi/2;plane.rotation.z=i*pi/3;plane.position.z=-5.46;busGroup.add(plane)
}
const lamp=new T.PointLight(0x589bff,0,3.6);lamp.position.z=-2.96;busGroup.add(lamp)
// Bake the fixed hardware transforms in spacecraft coordinates once.
busGroup.updateMatrixWorld(true)
const batches=new Map()
busGroup.traverse(o=>{
 if(!o.isMesh||!o.material.isMeshStandardMaterial)return
 const g=o.geometry
 if(g!==boxg&&g.type!=='CylinderGeometry')return
 const key=o.material.uuid+':'+g.type+':'+(g===boxg?'':JSON.stringify(g.parameters))
 if(!batches.has(key))batches.set(key,[])
 batches.get(key).push(o)
})
for(const parts of batches.values()){
 if(parts.length<2)continue
 const first=parts[0],group=new T.InstancedMesh(first.geometry,first.material,parts.length)
 parts.forEach((o,i)=>{group.setMatrixAt(i,o.matrixWorld);o.removeFromParent()})
 busGroup.add(group)
}
batches.clear()
let keyShadow,shadowPose=-1
busGroup.traverse(o=>{if(o.isMesh&&o.material!==gas){o.castShadow=true;o.receiveShadow=true}})
near.add(new T.HemisphereLight(0xe4efff,0x527eae,.37))
for(const [color,power,p] of [[0xfff2de,4.05,v(.38,.9,.11)],[0xcee7ff,3.4,v(-.5,.55,-1)],[0x91bfff,.38,v(.6,-1,.6)]]){
 const l=new T.DirectionalLight(color,power);l.position.copy(p).normalize().multiplyScalar(16);near.add(l)
 if(power>4){l.castShadow=true;keyShadow=l.shadow;keyShadow.autoUpdate=false;l.shadow.mapSize.set(1024,1024);Object.assign(l.shadow.camera,{left:-8,right:8,bottom:-8,top:8,near:5,far:30});l.shadow.camera.updateProjectionMatrix();l.shadow.normalBias=.014;l.shadow.bias=-.00015}
}
const blue=0x7abfee,amber=0xffbd73,green=0x95eddc
const rows=[]
function track(points,color,closed=false){
 const g=new T.BufferGeometry().setFromPoints(points)
 const l=new (closed?T.LineLoop:T.Line)(g,new T.LineBasicMaterial({color,transparent:true,depthWrite:false,opacity:0}))
 scene.add(l);return l
}
function circle(a,i,n=640){
 return Array.from({length:n},(_,j)=>{let t=j*TAU/n;return v(Math.cos(t),Math.sin(t)*Math.sin(i),-Math.sin(t)*Math.cos(i)).multiplyScalar(a)})
}
const leo=track(circle(1+250/R,28.5*rad,2048),blue,true)
const geo=track(circle(meta.ref/R,0),green,true)
const refDot=new T.Mesh(new T.SphereGeometry(.05,16,12),new T.MeshBasicMaterial({color:green,transparent:true}))
const spoke=track([v(1,0,0),v(meta.ref/R,0,0)],green);scene.add(refDot)
const point=(u)=>xyz(u,sample(u))
// A single indexed buffer for the selected revolutions. Only update the
// alpha of the turns the spacecraft is crossing in either direction.
const verts=[],colors=[],indices=[],lineColor=new T.Color(amber)
for(let k of [8,42,78,117,147,168,185,201,215,227,237,244,250,255,259,263,266,269,272,274,276,278,280,282,284,286,287]){
 rows.push({k,offset:colors.length,alpha:0,strength:.35+.15*ease(200,286,k)})
 for(let j=0;j<=N;j++){
  const idx=verts.length/3
  point(k+j/N).toArray(verts,verts.length)
  colors.push(lineColor.r,lineColor.g,lineColor.b,0)
  if(j<N)indices.push(idx,idx+1)
 }
}
const paths=new T.BufferGeometry()
const rgba=new T.Float32BufferAttribute(colors,4).setUsage(T.DynamicDrawUsage)
paths.setAttribute('position',new T.Float32BufferAttribute(verts,3))
paths.setAttribute('color',rgba);paths.setIndex(indices)
verts.length=colors.length=indices.length=0
const arcs=new T.LineSegments(paths,new T.LineBasicMaterial({vertexColors:true,transparent:true,depthWrite:false}))
scene.add(arcs)
const tail=track(circle(1,0,181),0xffd69a);tail.frustumCulled=false;tail.geometry.attributes.position.setUsage(T.DynamicDrawUsage)
const localPath=track([v(0,-.477,.879).multiplyScalar(1700),v(0,.477,-.879).multiplyScalar(1700)],blue)
near.add(localPath);localPath.renderOrder=-1
const tmp=new T.Object3D(),axis=v(0,1,0),zero=v(0,0,0),unitX=v(1,0,0),unitZ=v(0,0,1)
const Q=(dir,up)=>{tmp.position.set(0,0,0);tmp.up.copy(up);tmp.lookAt(dir.clone().negate());return tmp.quaternion.clone()}
const rot=(q,u)=>u.clone().applyQuaternion(q)
let W,H,portrait,ratio,navX
const fieldsUI=[...scope.querySelectorAll('.data strong span')],nav=[...scope.querySelectorAll('nav button')],pin=$('#marker')
const cards=[
 ['01   /   Parking orbit','Low Earth orbit','At 250 km, the spacecraft circles Earth every 89.5 minutes in a plane tilted 28.5° to the equator.'],
 ['02   /   Electric propulsion','Thrust begins','A 5 N electric thruster adds energy along the flight path. The orbit rises with each revolution.'],
 ['03   /   Orbit raising','Outward spiral','The orbit expands as the spacecraft gains energy. Its speed falls with altitude. Selected turns show the climb.'],
 ['04   /   Plane change','Closing in','Steering out of the orbital plane reduces the tilt. Radial feedback damps the remaining eccentricity.'],
 ['05   /   GEO window','Arrival','The final semi-major axis is 42,094.91 km, with eccentricity 0.000177. The green line marks an ideal fixed longitude.']
]
let shown=-1
const phaseLabel=$('#phase'),clock=$('time'),copy=$('#copy')
let titleChange
function put(e,s){if(e.textContent!==s)e.textContent=s}
const two=x=>String(x).padStart(2,'0')
const dvUnit=scope.querySelector('.data div:nth-child(4) em')
const commas=new Intl.NumberFormat('en-US',{maximumFractionDigits:0})
function hud(p,q){
 const id=p<.78?0:p<1.86?1:p<3.32?2:p<4.21?3:4
 if(shown!==id){
  titleChange?.cancel()
  if(shown>=0&&!reduce.matches)titleChange=copy.animate([{opacity:.5,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:185,easing:'ease-out'})
  shown=id
  root.classList.toggle('wide',id>1)
  const [tag,headline,txt]=cards[id]
  put($('#phase'),tag);put($('h1'),headline);put($('#copy p'),txt)
  $('#legend').style.opacity=id>1?'1':'0'
  nav.forEach((x,j)=>{x.setAttribute('aria-current',String(j===id));x.classList.toggle('visited',j<=id)})
  put($('.hint span'),reduce.matches||id===4?'Project overview':'Scroll to follow')
 }
 put(dvUnit,q[4]<.099?'m/s':'km/s')
 if(id>0&&id<4)put(phaseLabel,cards[id][0]+'  ·  '+(q[6]*5).toFixed(2)+' N')
 const m=Math.floor(q[0]*86400+.01)
 put(clock,m<3600?'00h '+two(Math.floor(m/60))+'m '+two(m%60)+'s':two(Math.floor(m/86400))+'d '+two(Math.floor(m/3600)%24)+'h '+two(Math.floor(m/60)%60)+'m')
 ;[commas.format(q[1]),q[2].toFixed(3),q[3].toFixed(2),q[4]<.099?(q[4]*1000).toFixed(2):q[4].toFixed(3)].forEach((s,j)=>put(fieldsUI[j],s))
 const id0=Math.min(3,Math.max(0,stops.findLastIndex(x=>p>=x)))
 const x=mix(navX[id0],navX[id0+1],limit((p-stops[id0])/(stops[id0+1]-stops[id0])))
 progress.style.transform='scaleX('+x+')'
}
function scalar(u,k){
 const z=u*N,n=Math.min(z|0,table.length/7-2),j=n*7+k
 return mix(table[j],table[j+7],(z-n)/Math.min(1,last*N-n))
}
const phaseTime=u=>scalar(u,0)
function phaseAt(day){
 let lo=0,hi=last
 for(let j=0;j<24;j++){let mid=(lo+hi)/2;if(phaseTime(mid)<day)lo=mid;else hi=mid}
 return (lo+hi)/2
}
function draw(p){
 const open=ease(.04,1.22,p),pull=ease(1.19,2.46,p),wide=ease(1.72,2.62,p),finish=ease(3.56,4.36,p),hold=ease(4.32,4.96,p)
 // Exact early states, then interpolate between adjacent revolutions at matched ECI azimuth.
 const early=.003*ease(.78,1.4,p)
 const z=limit((p-1.38)/2.86),ramp=z*z*z*(10+z*(-15+6*z))
 const phase=early+(last-288-.003)*ramp**1.25
 let u=z===1?last:!z?phase:phaseAt(mix(phaseTime(early),meta.t/86400,ramp))
 const revolutions=limit(u-phase,0,288),j=Math.floor(revolutions),a=j+phase,b=Math.min(last,a+1),t=revolutions-j
 const raw=sample(a),other=sample(b),q=raw.map((x,j)=>mix(x,other[j],t))
 const ship=xyz(phase,q),normal=ship.clone().normalize(),angle=phase*TAU
 const omega=angle-1.19+.24*finish-.26*hold
 const from=v(Math.cos(omega),1.1-.37*finish,-Math.sin(omega)).normalize()
 const start=v(portrait?-.295:-.353,-.089-.077*open,-1).normalize(),startQ=Q(start,unitX)
 startQ.premultiply(new T.Quaternion().setFromAxisAngle(axis,angle))
 startQ.multiply(new T.Quaternion().setFromAxisAngle(unitZ,-.165+.057*open))
 const endQ=Q(from.clone().negate(),axis)
 camera.quaternion.copy(startQ).slerp(endQ,wide)
 const back=rot(camera.quaternion,unitZ),right=rot(camera.quaternion,unitX),up=rot(camera.quaternion,axis)
 const fov=mix(48,39,wide),dy=Math.tan(fov*rad/2),dx=dy*W/H
 const orbitScale=meta.ref/R
 const nearD=(portrait?54:30)-open*(portrait?15:6.6)
 const close=nearD/R/1000
 const far=orbitScale/(Math.min(dx*(portrait?.855:.62),dy*(portrait?.39:.76)))+1.2
 const distance=close+close*Math.expm1(Math.log1p(.09/close)*ease(1.21,1.85,p))+1.91*ease(1.67,2.4,p)**2+(far*(.933-.04*ease(2.94,4.36,p))-2)*ease(2.05,2.96,p)**2
 const center=ship.clone().multiplyScalar(1-ease(1,2.48*ship.length(),distance))
 const sx=portrait?0:mix(.26,.288,wide),sy=portrait?mix(.385,.335,wide):mix(.335,.095,wide)
 camera.position.copy(center).addScaledVector(back,distance).addScaledVector(right,-sx*distance*dx).addScaledVector(up,-sy*distance*dy)
 // Smooth screen-space pan at intermediate ranges, without changing the 3D trajectory.
 const delta=ship.clone().sub(camera.position),depth=-delta.dot(back)
 if(depth>0){
  for(const [dir,size,bound] of [[right,dx,portrait?.82:.87],[up,dy,.59]]){
   const p=delta.dot(dir)/(depth*size),over=Math.max(0,Math.abs(p)-bound)
   if(over>0)camera.position.addScaledVector(dir,Math.sign(p)*(over-.048*Math.tanh(over/.048))*depth*size)
  }
 }
 camera.fov=fov;camera.aspect=W/H;camera.near=Math.min(.035,.00002+distance*.003);camera.far=150
 camera.updateProjectionMatrix();camera.updateMatrixWorld()
 star.position.copy(camera.position)
 uniforms.rot.value=.47+.043*open-.043*ramp-.058*hold
 uniforms.farMix.value=wide
 // The ideal GEO marker follows the same rotation as its sub-satellite point.
 const spin=TAU*(.095-uniforms.rot.value)
 spoke.rotation.y=spin
 refDot.position.set(Math.cos(spin)*orbitScale,0,-Math.sin(spin)*orbitScale)
 refDot.material.opacity=spoke.material.opacity=ease(4.12,4.45,p)*.84
 refDot.visible=spoke.visible=p>4.12
 geo.material.opacity=ease(2.42,2.94,p)*(.72+.24*finish)
 leo.material.opacity=ease(.16,.46,distance)*(.87-.21*wide)
 geo.visible=geo.material.opacity>0;leo.visible=leo.material.opacity>0
 let count=0
 for(const row of rows){
  const alpha=ease(row.k-1,row.k+1,u)*row.strength
  if(alpha>0)count++
  if(alpha===row.alpha)continue
  row.alpha=alpha
  for(let j=0;j<=N;j++)rgba.array[row.offset+4*j+3]=alpha
  rgba.addUpdateRange(row.offset,(N+1)*4);rgba.needsUpdate=true
 }
 arcs.visible=count>0;paths.setDrawRange(0,2*N*count);arcs.material.opacity=1-.72*finish
 earth.children[0].geometry=shell.geometry=distance>6?distantGlobe:globe
 tail.visible=p>1.47
 if(tail.visible){
  let a=tail.geometry.attributes.position
  for(let j=0;j<=180;j++){
   const x=phase+(j-180)/180
   const u0=Math.max(0,(revolutions|0)+x),u1=Math.min(last,u0+1)
   const alt=mix(scalar(u0,1),scalar(u1,1),t),latitude=mix(scalar(u0,5),scalar(u1,5),t)
   const radius=1+alt/R,rho=radius*Math.sqrt(1-latitude*latitude)
   a.setXYZ(j,rho*Math.cos(x*TAU),latitude*radius,-rho*Math.sin(x*TAU))
  }
  a.needsUpdate=true;tail.material.opacity=ease(1.47,1.71,p)*(.95-.81*finish)
 }
 const proj=ship.clone().project(camera)
 const nearZoom=nearD+Math.max(0,distance-close)*R*1000
 const dot=ease(200,1050,nearZoom)
 pin.style.transform='translate('+((proj.x*.5+.5)*W)+'px,'+((.5-proj.y*.5)*H)+'px)'
 pin.style.opacity=dot
 renderer.clear();renderer.render(scene,camera)
 if(nearZoom<1250){
  const V=v(0,.477,-.879).normalize(),N=v().crossVectors(unitX,V)
  busGroup.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(N,unitX,V))
  busGroup.rotateZ(-.25-.14*open)
  if(Math.abs(shadowPose-open)>.03||(p===m.goal&&open!==shadowPose)){
   keyShadow.needsUpdate=true;shadowPose=open
  }
  localPath.material.opacity=.40*(1-ease(500,1240,nearZoom));const power=ease(.78,1.1,p)
  gas.uniforms.power.value=power;ion.opacity=power;lamp.intensity=power*3
  macro.position.copy(camera.position).sub(ship).multiplyScalar(R*1000)
  macro.quaternion.copy(camera.quaternion);macro.fov=fov;macro.aspect=W/H;macro.near=.15;macro.far=1900;macro.updateProjectionMatrix()
  renderer.clearDepth();renderer.render(near,macro)
 }
 hud(p,q)
}
const stops=[0,1.18,2.94,3.66,4.74]
const m=motion
let span=1,startY=0,dirty=true
function wake(){if(running&&!document.hidden&&!m.raf)m.raf=requestAnimationFrame(frame)}
function frame(now){
 m.raf=0
 if(document.hidden||!running){m.last=0;return}
 const dt=m.last?Math.min(.05,(now-m.last)*.001):1/60;m.last=now
 if(reduce.matches){m.at=m.goal;m.velocity=0}else integrate(dt)
 draw(m.at);dirty=false
 if(m.at!==m.goal||m.velocity)wake();else {m.last=0;root.dataset.settled=m.at}
}
function follow(first=false){
 if(!reduce.matches){
  m.goal=end*limit((scrollY-startY)/span)
  for(const stop of stops)if(Math.abs(m.goal-stop)<end*.8/span)m.goal=stop
 }
 if(first){m.at=m.goal;m.velocity=0;dirty=true}
 if(!dirty&&m.at===m.goal&&!m.velocity)return
 if(root.hasAttribute('data-settled'))root.removeAttribute('data-settled')
 wake()
}
function jump(i){
 if(reduce.matches){m.goal=stops[i];follow();return}
 window.scrollTo({top:startY+span*stops[i]/end,behavior:'instant'})
 follow()
}
nav.forEach((e,i)=>e.onclick=()=>jump(i))
notes.querySelector('#again').onclick=()=>{
 window.scrollTo({top:startY,behavior:'instant'});jump(0);nav[0].focus({preventScroll:true})
}
function resize(){
 const w=root.clientWidth,h=root.clientHeight
 const dpr=Math.min(devicePixelRatio,2,Math.sqrt(3000000/(w*h)))
 const b=story.getBoundingClientRect()
 startY=b.top+scrollY;span=Math.max(1,b.height-h)
 navX=nav.map((e,i)=>i===0?0:i===4?1:(e.offsetLeft+e.offsetWidth*.5)/e.parentElement.offsetWidth)
 if(w!==W||h!==H||ratio!==dpr){
  W=w;H=h;portrait=W<=H||W<700;ratio=dpr
  renderer.setDrawingBufferSize(W,H,ratio);dirty=true
 }
 follow()
}
function suspend(){cancelAnimationFrame(m.raf);m.raf=0;m.last=0}
const io=new IntersectionObserver(([entry])=>{
 running=entry.isIntersecting
 if(running)follow(true);else suspend()
})
window.addEventListener('scroll',()=>{if(running&&!reduce.matches)follow()},{passive:true})
document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend();else if(running)follow(true)})
canvas.addEventListener('webglcontextrestored',()=>{shadowPose=-1;dirty=true;wake()})
window.addEventListener('resize',resize)
reduce.addEventListener('change',()=>{titleChange?.cancel();m.goal=stops[Math.max(0,shown)];dirty=true;resize()})
resize();follow(true);draw(m.at);loader.className='done'
io.observe(story)


}catch(error){
 console.error('Transfer unavailable',error)
 host.remove()
 notes.querySelector('#again').hidden=true
}
}
const lazy=new IntersectionObserver(([e])=>{if(e.isIntersecting){lazy.disconnect();mount()}},{rootMargin:'200px'})
lazy.observe(host)
