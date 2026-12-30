const host=document.getElementById('raptor-uav')
const scope=host.attachShadow({mode:'open'})
scope.innerHTML="<style>*{box-sizing:border-box} :host{display:block;color:#f3f7ff;background:#030710;--blue:#91d7ff;--muted:#b8c9dc;--mono:Consolas,'Courier New',monospace;font:16px/1.45 'Segoe UI',Arial,sans-serif}\n#story{height:655vh;height:655svh}\n#stage{--u:min(1vw,1.6svh);--edge:4.5%;height:100vh;height:100svh;position:sticky;top:0;isolation:isolate;overflow:hidden;background:radial-gradient(ellipse 49% 65% at 67% 49%,#24394f,#0b1726 63%,#030710)}\nbutton,a{font:inherit;background:none;color:inherit;border:0;text-decoration:none;cursor:pointer;touch-action:manipulation;padding:0}\nbutton{min-height:42px}button:focus-visible,a:focus-visible{outline:2px solid var(--blue);outline-offset:4px}\nbutton:hover,a:hover,button[aria-pressed=true]{color:var(--blue)}\n[hidden]{display:none!important} [inert]{pointer-events:none}\nh1,h2,p,figure{margin:0}\n#stage>*{position:absolute}\n#skip{z-index:5;transform:translateY(-150%);background:#152c47;padding:12px}#skip:focus{transform:none}\n#grid,#inspect,canvas,#leaders{inset:0;width:100%;height:100%}\n#grid{background:linear-gradient(#4882ab0a 1px,transparent 1px),linear-gradient(90deg,#4882ab0a 1px,transparent 1px),radial-gradient(ellipse at 50% 49%,#102846,#030814 73%);background-size:3.1vw 3.1vw,3.1vw 3.1vw,cover;opacity:0}\n#floor{left:66%;width:calc(47 * var(--u));top:79%;height:15%;transform:translate(-50%,-50%);background:radial-gradient(ellipse,#000814eb 0%,#01061177 37%,transparent 72%)}\ncanvas,#leaders,.backup{pointer-events:none} canvas{display:block}\n.backup{transform:translate(-50%,-50%);opacity:0}\nheader,nav{left:var(--edge);right:var(--edge);display:flex;align-items:center;z-index:2}\nheader{top:4%;gap:1.4vw;font-weight:600;font-size:clamp(15px,1.33vw,23px);letter-spacing:-.04em}\nheader span,header button,.eyebrow,small,#explore,#switch button{font:clamp(11px,.95vw,17px)/1.35 var(--mono);color:var(--blue);letter-spacing:.095em;text-transform:uppercase}\nheader span{color:var(--muted);border-left:1px solid #597086;padding-left:1.4vw}\nheader button{margin-left:auto;color:#cedbec}b{color:var(--blue);font-weight:400;font-size:1.6em;vertical-align:middle;margin-left:.35em}\n#lead,#bridge{left:4.7%;width:37%;top:50%;transform:translateY(-50%)}\n.eyebrow{display:flex;align-items:center;gap:1em;letter-spacing:.14em}.eyebrow:before{content:'';width:2.3em;height:2px;background:currentColor}\nh1,h2,#prompt,.axes{font-weight:300;line-height:1.08;letter-spacing:-.045em}\nh1{font-size:calc(5.72 * var(--u));margin:.38em 0 .47em;white-space:nowrap}\np{font-size:clamp(15px,1.43 * var(--u),28px);color:#d3dfed;line-height:1.54;max-width:32em;text-wrap:pretty}\n#lead p{max-width:22em}\n#explore{margin-top:calc(4 * var(--u));font-size:clamp(12px,.93vw,17px);letter-spacing:.12em}#explore b{margin:0 .5em 0 0;font:300 2.2em 'Segoe UI'}\nnav{bottom:2.75%;justify-content:space-between;align-items:start}\nnav button{position:relative;padding:clamp(11px,1.25vw,25px) 0 0;color:#a0b5ca;font-size:clamp(13px,1.12vw,19px)}\nnav button:nth-of-type(2){position:absolute;left:50%;transform:translateX(-50%)}\nnav button:before{content:'';position:absolute;left:50%;top:0;transform:translate(-50%,-50%);background:#7894ad;width:7px;height:7px;border-radius:50%;box-shadow:0 0 0 3px #081425}\nnav button:first-of-type:before{left:0}nav button:last-child:before{left:100%}\nnav [aria-current]{color:white}nav [aria-current]:before{background:var(--blue);box-shadow:0 0 0 3px #081425,0 0 0 4px var(--blue)}\n#rail,#rail i{position:absolute;top:0;left:0;width:100%;height:1px;background:#536476}\n#rail i{transform-origin:left;background:var(--blue);transform:scaleX(0)}\n#inspect,#bridge,#flow{opacity:0}\n#tags button{position:absolute;display:flex;align-items:center;gap:.72em;font-size:clamp(13px,1.33 * var(--u),25px);white-space:nowrap;letter-spacing:-.018em;transform:translateY(-100%);min-height:max(36px,2.6vw)}\n#tags button:nth-child(n+5){flex-direction:row-reverse}\n#tags small{font-size:.78em}\n#leaders{overflow:visible}#leaders path{fill:none;stroke:#82a7c6;stroke-width:1;opacity:.82}\n#leaders circle{fill:#effbff;stroke:#143352;stroke-width:2}\n#leaders .on path{stroke:#c4ecff;stroke-width:1.6;opacity:1}#leaders .on circle{stroke:#e7f6ff;fill:#459ddd}\n#prompt{position:absolute;bottom:12%;width:100%;font-size:clamp(20px,1.78vw,33px);text-align:center;pointer-events:none}\n#prompt small{display:block;text-transform:none;font:clamp(12px,1.04vw,18px)/1.5 'Segoe UI',sans-serif;letter-spacing:0;color:var(--muted);margin-top:.4em}\n#panel{position:absolute;bottom:11.6%;left:50%;transform:translateX(-50%);display:flex;width:min(650px,49%);gap:1em;align-items:start;background:#071426f5;border:1px solid #669dc463;border-radius:12px;padding:clamp(14px,1.25vw,24px);box-shadow:0 12px 48px #0006}\n#panel h2{font-size:clamp(21px,1.55vw,29px);margin:5px 0 8px;font-weight:400;letter-spacing:-.03em}\n#panel p{font-size:clamp(14px,1.04vw,19px);max-width:none;line-height:1.44}\n#dismiss,#closePic{margin:-9px -9px 0 auto;font-size:26px;color:var(--muted);min-width:42px}\n#bridge{width:91%;display:grid;grid-template-columns:37% 57%;grid-template-rows:1fr auto 1fr;column-gap:6%;align-items:start}\n#bridge .eyebrow{align-self:end}#bridge figure{grid-column:2;grid-row:1/4;align-self:center}#bridge img{display:block;width:100%;max-height:57svh;object-fit:contain}\nfigcaption,#caption,#disclosure,#legend{font-size:clamp(12px,1.04 * var(--u),20px);color:var(--muted)}\nfigcaption{margin-top:.85em;text-align:center}\n#bridge h2,#flow h2{font-size:calc(4.3 * var(--u));margin:.38em 0 .5em}\n#flow{width:min(91%,147svh);left:50%;top:50%;transform:translate(-50%,-50%);display:grid;grid-template-columns:32% 63%;gap:0 5%;align-items:start}\n.study{padding-top:1.4%}.study p{font-size:clamp(13px,1.33 * var(--u),26px);line-height:1.43}\n#meshDetail{display:flex;gap:5%;margin:calc(2.55 * var(--u)) 0;align-items:center;font-size:clamp(12px,1.08 * var(--u),20px);color:var(--muted)}\n#meshDetail button{flex:0 0 51%}#meshDetail img{width:100%;display:block}\n#meshDetail small{display:block;margin-bottom:.42em}\n#force{padding:calc(1.85 * var(--u)) 0;border-block:1px solid #395067}\n#force>small{display:flex;justify-content:space-between}#force span,.axes small{color:var(--muted)}\n.axes{display:flex;justify-content:space-between;font-size:calc(1.88 * var(--u));font-variant-numeric:tabular-nums;margin-top:calc(1.42 * var(--u))}\n.axes small{display:block;margin-bottom:.55em}\n#drift{font-size:clamp(12px,1.15 * var(--u),21px);color:var(--muted);margin-top:calc(1.8 * var(--u))}\n#switch{display:flex;gap:2.2vw}#switch button{color:#a6bad3;letter-spacing:.05em}#switch [aria-pressed=true]{color:var(--blue);box-shadow:inset 0 -2px var(--blue)}\n#figure{width:100%;display:block;aspect-ratio:1249/804;position:relative;margin-top:6px}#figure img{width:100%;height:100%;object-fit:contain;display:block;position:absolute;inset:0}\n#figure span{position:absolute;bottom:7px;right:7px;font-size:20px;background:#03121fcc;border:1px solid #aac5de70;border-radius:5px;line-height:30px;width:32px}\n#caption{margin-top:.75em;color:#d9e6f3}#disclosure{grid-column:1/3;display:flex;justify-content:space-between;margin-top:1.2em}\ndialog{margin:auto;background:#071324;border:1px solid #455e79;border-radius:10px;color:white;padding:18px;width:min(96vw,1450px);max-width:none;max-height:95svh}\ndialog::backdrop{background:#010611e8}.bar{display:flex;justify-content:space-between;align-items:center;padding-bottom:8px}.full{overflow:auto;max-height:65svh;overscroll-behavior:contain}.full img{display:block;width:100%;max-height:65svh;object-fit:contain}.full.large img{width:auto;max-height:none;margin:auto}#legend{padding-top:12px}#zoom{color:var(--blue)}\n@media(max-height:650px) and (min-aspect-ratio:6/5){\nheader{top:1%}nav{bottom:1%}#flow{top:48%;width:min(91%,151svh)}#switch button{min-height:28px}\n#meshDetail{display:none}.study p,#drift{font-size:clamp(11px,2.45svh,14px)}#force{margin-top:2vh}#disclosure{margin-top:.4em}\n#flow h2{font-size:6vh}#prompt{bottom:14%;font-size:17px}#prompt small{display:none}#panel{width:58%;bottom:15%}\n#lead p,#bridge p{font-size:clamp(12px,2.8svh,16px)}#explore{margin-top:2vh}#tags button{min-height:28px;font-size:clamp(10px,2.2svh,13px)}\n}\n@media(max-aspect-ratio:6/5){\n#stage{background:radial-gradient(ellipse 75% 48% at 54% 38%,#233951,#081425 68%,#030710)}\nheader{top:2.5%;font-size:14px}header span{display:none}header button{font-size:10px}\n#floor{left:51%;top:54%;width:78vw;height:9%}\n#lead{left:6%;top:60%;transform:none;width:89%}\nh1{font-size:min(11.7vw,6.7svh);margin:.26em 0 .36em}#lead p{font-size:clamp(13px,1.95svh,19px);max-width:32em;line-height:1.38}\n#explore{margin-top:.8svh;font-size:11px}#explore b{font-size:1.65em}\n#leaders{display:none}#tags{position:absolute;left:5%;right:5%;top:53%;display:grid;grid-template-columns:47% 51%;column-gap:2%;grid-auto-flow:column;grid-template-rows:repeat(4,min(5.6svh,62px))}\n#tags button,#tags button:nth-child(n+5){transform:none;position:static;min-height:0;flex-direction:row;font-size:clamp(11px,3.12vw,17px);border-bottom:1px solid #65819c57;gap:.5em;text-align:left;white-space:normal;line-height:1.2}\n#prompt{bottom:12.6%;font-size:clamp(19px,2.65svh,28px)}\n#panel{bottom:auto;top:51.5%;width:91%;min-height:25%;max-height:36%;overflow:auto}\n#flow{top:49.7%;display:flex;flex-direction:column;gap:.7svh;width:min(90%,65svh);align-items:stretch}\n.study{display:contents}#flow h2{font-size:min(9vw,4.6svh);margin:.05em 0}.study p{font-size:clamp(12px,1.75svh,17px)}\n#meshDetail{display:none}#plots{order:3}#force{order:4;padding:1.15svh 0}#drift{order:5;margin:0;font-size:clamp(11px,1.55svh,16px)}\n#switch{justify-content:space-between;gap:0}#switch button,#force small{font-size:clamp(9px,2.52vw,13px);letter-spacing:.04em}\n#switch button{min-height:4.5svh}#figure{height:27svh;aspect-ratio:auto;margin-top:4px}#figure span{font-size:17px;line-height:24px;width:26px}\n#caption{margin-top:.55em;font-size:clamp(11px,1.45svh,16px);line-height:1.3;min-height:2.7em}\n.axes{font-size:clamp(17px,2.48svh,25px);margin-top:.8svh}.axes small{margin-bottom:.15em}#disclosure{order:6;margin-top:.25em;font-size:clamp(10px,1.22svh,13px)}#disclosure span{margin-left:auto}\n#bridge{display:block}#bridge h2{font-size:8vw}#bridge figure{margin-top:3vh}#bridge img{max-height:35svh}\nnav{bottom:1.8%}nav button{font-size:clamp(10px,2.86vw,15px)}\n}\n@media(max-height:740px) and (max-aspect-ratio:6/5){#lead{top:56%}#prompt{bottom:12%}#prompt small{margin:0}#flow .eyebrow,#disclosure{display:none}#tags{top:51%}#panel{top:50%}}\n@media(prefers-reduced-motion:reduce){#story{height:390svh}}\n#stage,dialog{font-family:'Segoe UI',Arial,sans-serif}\nh1,h2,#prompt,.axes{font-family:'Segoe UI Light','Segoe UI',Arial,sans-serif}\n#figure span{bottom:auto;top:6%;right:1%}\n@media(max-aspect-ratio:6/5){#figure span{top:12%}}\n#panel{background:#071426}\n#figure span{top:14%}\n#panel.above{bottom:auto;top:12%}\n@media(max-aspect-ratio:6/5){\n #tags[inert]{visibility:hidden}\n #panel.above{top:51.5%}\n}\n@media(max-height:740px) and (max-aspect-ratio:6/5){\n #disclosure{display:flex;font-size:10px}#disclosure span{margin-left:0}\n #flow{gap:.52svh}#figure{height:25svh}\n}\n@media(max-height:520px) and (min-aspect-ratio:6/5){\n #flow{width:min(91%,183svh);top:48.5%;grid-template-columns:38% 57%;column-gap:5%}\n #flow .eyebrow{display:none}\n #flow h2{margin:.1em 0 .35em;font-size:6svh}\n #force{padding:2svh 0}#flow small,#switch button{font-size:clamp(9px,2.4svh,11px)}\n #flow .axes{font-size:4svh}\n #figure{height:52svh;aspect-ratio:auto}\n #figure span{width:22px;font-size:14px;line-height:22px}\n #caption,#disclosure{font-size:clamp(9px,2.45svh,11px);margin-top:4px}\n #switch button{min-height:24px}#switch{gap:2vw}\n #panel{padding:10px 14px}#panel h2{font-size:18px;margin:2px 0 4px}#panel p{font-size:13px}\n #leaders circle{r:3px}\n header button{min-height:30px}\n #panel.above{top:15%}\n}\n</style><div id=\"story\">\n<section id=\"stage\" aria-label=\"RAPTOR UAV interactive case study\">\n<button id=\"skip\">Skip to project details</button>\n<div id=\"grid\"></div><div id=\"floor\"></div>\n<canvas aria-label=\"RAPTOR UAV mechanical assembly\"></canvas>\n<img class=\"backup\" id=\"still\" alt=\"Folded UAV assembly\"><img class=\"backup\" id=\"split\" alt=\"Eight separated subsystems\">\n<header><a id=\"home\" href=\"./\">Akilesh Yelchuru</a><span>RAPTOR / UAV</span><button id=\"more\">Project details <b>↘</b></button></header>\n<div id=\"lead\">\n<div class=\"eyebrow\">Mechanical assembly</div><h1>RAPTOR UAV</h1>\n<p>Four folding propellers surround the avionics stack. Two battery packs sit below the frame.</p>\n<button id=\"explore\"><b>↓</b> Scroll to inspect</button>\n</div>\n<section id=\"inspect\" inert aria-label=\"Inspect the assembly\">\n<svg id=\"leaders\" aria-hidden=\"true\"></svg>\n<div id=\"tags\"></div>\n<div id=\"prompt\">Inspect the assembly<small>Select a subsystem to explore its function.</small></div>\n<div id=\"panel\" hidden role=\"region\" aria-live=\"polite\"><div><small id=\"partid\"></small><h2></h2><p></p></div><button id=\"dismiss\" aria-label=\"Close subsystem description\">×</button></div>\n</section>\n<div id=\"bridge\" inert>\n<div class=\"eyebrow\">Computational geometry</div>\n<h2>From hardware to airflow</h2>\n<p>The mechanical CAD shows how the aircraft fits together. Fluent uses a simplified airframe and a rotor forcing model to drive air through the mesh.</p>\n<figure><img data-img=\"mesh\" alt=\"Refined Fluent mesh through the simplified UAV\"><figcaption>Fluent mesh section · Local refinement around the aircraft</figcaption></figure>\n</div>\n<section id=\"flow\" inert aria-label=\"Powered-hover results\">\n<div class=\"study\">\n<div class=\"eyebrow\">ANSYS Fluent</div><h2>Powered hover</h2>\n<p>The rotor-center section shows two fast jets merging into a broader wake below the UAV.</p>\n<div id=\"meshDetail\"><button data-enlarge=\"mesh\" aria-label=\"View the full computational mesh\"><img data-img=\"detail\" alt=\"Detail of the computational mesh\"></button><div><small>CFD mesh</small>A rotor model drives flow around the simplified airframe.</div></div>\n<div id=\"force\"><small>Airframe force <span>Iteration 14,356</span></small><div class=\"axes\"><div><small>Fx / N</small>+0.00683</div><div><small>Fy / N</small>+0.02043</div><div><small>Fz / N</small>−0.73819</div></div></div>\n<p id=\"drift\">Moments were still drifting at this checkpoint. Steady hover trim remains unconfirmed.</p>\n</div>\n<div id=\"plots\">\n<div id=\"switch\" role=\"group\" aria-label=\"Fluent figure\"><button data-plot=\"velocity\" aria-pressed=\"true\">Velocity magnitude</button><button data-plot=\"stream\">Streamlines</button><button data-plot=\"mesh\">Mesh</button></div>\n<button id=\"figure\" aria-label=\"Enlarge Fluent figure\"><img alt=\"\"><span>⤢</span></button>\n<div id=\"caption\"></div>\n</div>\n<div id=\"disclosure\">Original Fluent figures <span>Assembly motion is illustrative.</span></div>\n</section>\n<nav aria-label=\"UAV chapters\"><div id=\"rail\"><i></i></div><button data-to=\"0\">01　Aircraft</button><button data-to=\"1\">02　Subsystems</button><button data-to=\"2\">03　Powered hover</button></nav>\n</section></div>\n<dialog aria-label=\"Fluent figure\"><div class=\"bar\"><span></span><button id=\"closePic\" aria-label=\"Close figure\">×</button></div><div class=\"full\"><img alt=\"\"></div><div id=\"legend\"></div><button id=\"zoom\">Actual size</button></dialog>\n"
const rows=[["Folding propellers", "Two clockwise and two counterclockwise propellers produce thrust when deployed. The CAD shows all four folded.", "Floppy_Proppy_CW_folded v2 · CCW_folded v2"], ["V1507 motors", "Each of the four motors drives one propeller at the end of a frame arm.", "V1507 × 4"], ["Airframe & mounts", "The frame connects the four motor locations to the center structure. The avionics mount supports the electronics stack.", "Drone v14 · AvMount v1"], ["Landing legs", "Four legs support the aircraft on the ground and provide clearance beneath the battery packs.", "DroneLeg v5 × 4"], ["Pixhawk 6C", "The flight controller receives commands from the companion computer and controls the aircraft. Its mount stays with it in the exploded view.", "Pixhawk6C-3D-CAD v1 · PixhawkMount"], ["Raspberry Pi 5 & AI HAT+", "The Pi handles onboard computing and sends flight commands to the Pixhawk over MAVLink. The AI HAT+ accelerates inference.", "rpi-5b_no_graphics v2 · RPiAIHATPlusBoard v1"], ["Heatsink & fan", "The heatsink draws heat from the Pi. The fan moves air across its fins.", "Heatsink+fan RPi-5 v1"], ["LiPo batteries", "The 6S pack feeds the flight system and propulsion. The 3S pack supplies the companion computer through a regulator.", "6S LiPo v2 · 3S LiPo v2"]]
const inflate=async b=>new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
const parse=async b=>JSON.parse(new TextDecoder().decode(await inflate(b)))
const asset=name=>new URL('./raptor-uav/'+name,import.meta.url).href
const assets=Object.fromEntries(Object.entries({"hero": "assembled.webp", "blue": "separated.webp", "mesh": "mesh.png", "detail": "mesh-detail.png", "stream": "streamlines.png", "velocity": "velocity.png"}).map(([k,f])=>[k,asset(f)]))
async function load3d(){
 const load=async key=>{const res=await fetch(asset(key+'.bin'));if(!res.ok)throw Error('CAD resource '+res.status);return res.arrayBuffer()}
 return Promise.all([import('three'),load('assembly').then(parse),load('parts').then(inflate)])
}
// Original XCAF placements are evaluated once. Only the display groups move.
async function makeModel(T, manifest, buffer){
 const {parts,nodes,materials}=manifest, V=T.Vector3, M=T.Matrix4
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'})
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(),eye=new V(),world=[],cache=new Map(),batch=new Map()
 const pigment=materials.map(([name,kd])=>{
  if(name.includes('Red'))kd=[.78,.115,.08]
  return [...kd.map(x=>Math.round(x*255)),/^(Aluminum|Steel)/.test(name)?207:18]
 })
 const uv=new T.Vector2(),picker=new T.Raycaster(),solids=[]
 const light=new T.OrthographicCamera(-141,141,141,-141,2,900)
 light.position.set(-145,-240,410);light.up.set(0,0,1);light.lookAt(0,0,0);light.updateMatrixWorld()
 const rt=new T.WebGLRenderTarget(1024,1024);rt.depthTexture=new T.DepthTexture(1024,1024)
 const U={coat:{value:0},focus:{value:0},sun:{value:rt.depthTexture},sunVP:{value:new M().multiplyMatrices(light.projectionMatrix,light.matrixWorldInverse)}}
 function surface(g){
  return new T.ShaderMaterial({side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1,
   uniforms:{...U,subsystem:{value:g}},
   vertexShader:`
   attribute vec4 tint;
   varying vec4 paint; varying vec3 P,N;
   void main(){
    paint=tint;N=normalMatrix*normal;
    vec4 p=modelMatrix*vec4(position,1.);P=p.xyz;
    gl_Position=projectionMatrix*viewMatrix*p;
   }`,
   fragmentShader:`
   varying vec4 paint; varying vec3 P,N;
   uniform float coat,focus,subsystem;
   uniform sampler2D sun;uniform mat4 sunVP;
   float visibility(vec3 p){
    vec3 a=(sunVP*vec4(p,1.)).xyz*.5+.5;
    float s=0.;
    for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)
      s+=step(a.z-.00077,texture2D(sun,a.xy+vec2(float(i),float(j))*.0013).x);
    return s/9.;
   }
   void main(){
    vec3 n=normalize(N);if(!gl_FrontFacing)n=-n;
    vec3 v=vec3(0.,0.,1.),r=reflect(-v,n);
    float rim=pow(1.-abs(n.z),2.5);
    float top=max(0.,dot(n,normalize(vec3(-.48,.75,.42))));
    float edge=max(0.,dot(n,normalize(vec3(.35,.55,-.70))));
    float fill=max(0.,dot(n,normalize(vec3(.8,.1,.6))));
    vec3 base=paint.rgb;float metal=paint.a;
    float shade=mix(.55,1.,visibility(P));
    float strip=pow(max(0.,dot(r,normalize(vec3(-.42,.86,-.24)))),8.)+
                .65*pow(max(0.,dot(r,normalize(vec3(.72,.35,.51)))),19.);
    float band=exp(-abs(dot(r,normalize(vec3(.21,.94,-.25)))-.29)*11.);
    vec3 studio=base*(.41+top*.56*shade+.29*fill+.12*edge)*(.84+.16*shade);
    studio+=mix(vec3(.88,.96,1.),base,metal*.83)*((.085+.19*metal)*strip+(.055+.17*metal)*band);
    studio+=vec3(.61,.79,1.)*(.12*edge+.18*rim+.095*top*shade);
    studio+=vec3(.75,.85,1.)*metal*(.07+.085*sin(P.x*.046+P.y*.034+P.z*.015));
    vec3 blue=vec3(.021,.107,.213)+vec3(.055,.245,.37)*(.22+.75*top+.25*fill)+rim*vec3(.11,.28,.31);
    if(focus>0.)blue*=focus==subsystem?vec3(2.15,1.68,1.4):vec3(.52,.57,.65);
    float k=smoothstep(0.,1.,coat*1.38-.19-P.z*.002);
    gl_FragColor=vec4(mix(studio,blue,k),1.);
   }`})
 }
 function geometry(key){
  if(cache.has(key))return cache.get(key)
  const [o,v,f,e,sz]=parts[key],I=sz===2?Uint16Array:Uint32Array
  const pos=new Float32Array(buffer,o,3*v),idx=new I(buffer,o+v*12,3*f)
  const eo=o+12*v+Math.ceil(3*f*sz/4)*4,edges=new I(buffer,eo,2*e)
  const mat=new Uint8Array(buffer,eo+e*2*sz,f)
  const mesh=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(pos,3)).setIndex(new T.BufferAttribute(idx,1))
  mesh.computeVertexNormals()
  const geo={pos,idx,edges,mat,norm:mesh.attributes.normal.array};cache.set(key,geo);return geo
 }
 function offset(i,g){
  const fixed={3:[-13,69],5:[26,-209],6:[-33,-79],7:[275,-148],8:[-96,251]}
  if(fixed[g])return fixed[g]
  const j=g===1?[3,1,0,2][i-4339]:g===4?i-4332:i===1?0:i-4328
  const d=[[139,134],[185,-44],[-132,-53],[-156,26]][j]
  if(g===1){d[0]+=[77,70,-48,-50][j];d[1]-=[45,101,100,111][j]}
  if(g===4){d[0]+=[30,10,-14,-21][j];d[1]+=[36,75,75,104][j]}
  return d
 }
 for(let i=0;i<nodes.length;i++){
  const [parent,,key,m,,g]=nodes[i],t=new M().set(...m.flat())
  if(parent!==null)t.premultiply(world[parent])
  world.push(t)
  if(!parts[key])continue
  const {pos,idx,norm,edges,mat}=geometry(key),off=offset(i,g),id=g+':'+off.join()
  if(!batch.has(id))batch.set(id,{g,off,p:[],n:[],c:[],tri:[],edge:[]})
  const b=batch.get(id),pt=new V(),nm=new V(),first=new Int32Array(pos.length/3).fill(-1),extra=new Map()
  function put(j,color){
   const index=b.p.length/3
   pt.fromArray(pos,j*3).applyMatrix4(t).multiplyScalar(1000);nm.fromArray(norm,j*3).transformDirection(t)
   b.p.push(pt.x,pt.y,pt.z);b.n.push(nm.x,nm.y,nm.z);b.c.push(...pigment[color])
   return index
  }
  const chosen=new Uint8Array(first.length)
  for(let k=0;k<idx.length;k++){
   const j=idx[k],color=mat[Math.floor(k/3)]
   let vertex=first[j]
   if(vertex<0){first[j]=vertex=put(j,color);chosen[j]=color}
   else if(chosen[j]!==color){const code=j*256+color;if(!extra.has(code))extra.set(code,put(j,color));vertex=extra.get(code)}
   b.tri.push(vertex)
  }
  for(let k=0;k<edges.length;k++)b.edge.push(first[edges[k]])
 }
 const right=new V(.8660254,.5,0),up=new V(-.2525,.437343,.86312)
 const lines=[],groups=[]
 for(let {g,off:[x,y],p,n,c,tri,edge} of batch.values()){
  const geo=new T.BufferGeometry(),pos=new T.Float32BufferAttribute(p,3)
  geo.setAttribute('position',pos);geo.setAttribute('normal',new T.Float32BufferAttribute(n,3))
  geo.setAttribute('tint',new T.Uint8BufferAttribute(c,4,true));geo.setIndex(tri)
  const obj=new T.Mesh(geo,surface(g));obj.userData.g=g;solids.push(obj)
  const wire=new T.LineSegments(new T.BufferGeometry().setAttribute('position',pos).setIndex(edge),new T.LineBasicMaterial({color:0x97d9fa,transparent:true,opacity:0,depthWrite:false}))
  wire.visible=false;wire.renderOrder=3;obj.add(wire);lines.push(wire);scene.add(obj)
  const delta=right.clone().multiplyScalar(x/3.18).addScaledVector(up,-y/3.18)
  groups.push({obj,g,delta,wire})
 }
 cache.clear();batch.clear()
 const shadow=new T.MeshDepthMaterial({side:T.DoubleSide})
 function bake(){
  lines.forEach(l=>l.visible=false)
  scene.overrideMaterial=shadow;renderer.setRenderTarget(rt);renderer.render(scene,light);renderer.setRenderTarget(null);scene.overrideMaterial=null
 }
 bake()
 let last=''
 function draw(t,mark,force=false){
  const key=[t,mark,W,H].join()
  if(key===last&&!force)return
  last=key
  const k=ease(.08,.98,t),s=ease(.15,1,t),b=ease(.17,.91,t)
  const az=mix(.575,Math.PI/6,k)+.52*Math.sin(Math.PI*k)
  const el=mix(.586,Math.asin(.505),k)+.184*Math.sin(Math.PI*k)
  const depth=lift(540,14000,k),target=new V(0,0,mix(1.2,0,k))
  eye.set(Math.sin(az)*Math.cos(el),-Math.cos(az)*Math.cos(el),Math.sin(el))
  camera.position.copy(target).addScaledVector(eye,depth);camera.up.set(0,0,1);camera.lookAt(target)
  const {cx,cy,px}=framing(s)
  camera.aspect=W/H;camera.fov=360/Math.PI*Math.atan(H*.5/(px*depth));camera.near=depth-300;camera.far=depth+300
  camera.updateProjectionMatrix()
  const pr=camera.projectionMatrix.elements
  pr[8]=1-2*cx/W;pr[9]=2*cy/H-1
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
  U.coat.value=b;U.focus.value=mark
  for(const {obj,g,delta,wire} of groups){
   const lag=[0,.10,.16,.24,.12,.11,.20,.15,.17][g]
   obj.position.copy(delta).multiplyScalar(ease(lag,.87+lag*.47,t))
   wire.visible=b>.02;wire.material.opacity=b*(mark?(mark===g?1:.31):.69)
  }
  renderer.render(scene,camera)
 }
 function lift(a,b,t){return 1/((1-t)/a+t/b)}
 return {draw,resize(){
   renderer.setPixelRatio(Math.min(devicePixelRatio||1,2,Math.sqrt(3200000/(W*H))))
   renderer.setSize(W,H,false);last=''
  },pick(x,y){
   uv.set(2*x/W-1,1-2*y/H);picker.setFromCamera(uv,camera)
   return picker.intersectObjects(solids,false)[0]?.object.userData.g||0
  },get stats(){return [solids.reduce((a,b)=>a+b.geometry.index.count/3,0),renderer.info.render.calls]}}
}


const $=s=>scope.querySelector(s),all=s=>Array.from(scope.querySelectorAll(s))
const story=$('#story'),stage=$('#stage'),canvas=$('canvas'),lead=$('#lead'),inspect=$('#inspect'),flow=$('#flow'),bridge=$('#bridge'),panel=$('#panel'),tags=$('#tags'),dialog=$('dialog')
const mq=matchMedia('(max-aspect-ratio:6/5)'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
const clamp=x=>Math.max(0,Math.min(1,x)),mix=(x,y,a)=>x+(y-x)*a
function ease(a,b,x){const k=clamp((x-a)/(b-a));return k*k*(3-2*k)}
const chapters=[0,.505,.963],end=1
let W,H,mobile,model,selected=0,hover=0,hold=false,plot='velocity',layoutDirty=true
const motion={goal:0,at:0,velocity:0,last:0,raf:0}
// Critical damping close to the target, smoothly limited speed on a fling.
// Substeps keep the acceleration curve independent of the display refresh rate.
function integrate(dt){
 const m=motion,n=Math.ceil(dt*240),h=dt/n
 for(let j=0;j<n;j++){
  const gap=m.goal-m.at
  const speed=1.02,wn=17
  const wanted=speed*Math.tanh(.5*wn*gap/speed)
  m.velocity+=(wanted-m.velocity)*(-Math.expm1(-2*wn*h))
  m.at=clamp(m.at+h*m.velocity)
  if(Math.abs(gap)<.00009&&Math.abs(m.velocity)<.001){m.at=m.goal;m.velocity=0;break}
 }
}

const routes=[
 [227,[425,230],[582,276],[642,275]],[567,[312,603],[500,609]],[706,[350,756],[622,693]],[898,[300,967],[480,810]],
 [167,[1380,164],[1051,208]],[289,[1115,298],[967,382]],[523,[1588,555],[1490,470],[1305,470],[1198,354]],[901,[1580,970],[1356,886],[1035,886],[913,902]]
]
const buttons=rows.map(([name,description],j)=>{
 const btn=document.createElement('button'),id=j+1
 btn.innerHTML='<small>0'+id+'</small>'+name;btn.setAttribute('aria-controls','panel');btn.setAttribute('aria-expanded','false')
 btn.onclick=()=>select(selected===id?0:id)
 btn.onpointerenter=e=>{if(e.pointerType==='mouse')highlight(id)}
 btn.onpointerleave=()=>highlight(0)
 btn.onfocus=()=>highlight(id);btn.onblur=()=>highlight(0)
 tags.append(btn)
 $('#leaders').insertAdjacentHTML('beforeend','<g><path/><circle r="4.4"/></g>')
 return btn
})
const leaders=all('#leaders g'),nav=all('nav button')
function framing(s){
 const a=Math.min(W/1920,H/1200),m=mobile,sh=H<=740
 const px0=m?Math.min(W*.88/192,H*(sh?.415:.45)/170):a*(H<520?4.83:5.17)
 const px1=m?Math.min(.90*W/326,H*(sh?.402:.425)/287):a*2.8938
 return {cx:mix(m?W*.5:W*.67,m?W*.5:W*.5-29.52*a,s),
 cy:mix(m?H*(sh?.302:.324):H*.461,m?H*(sh?.29:.302):H*.5-32.36*a,s),
 px:mix(px0,px1,s)*(1-.058*Math.sin(Math.PI*s))}
}
function layout(){
 W=stage.clientWidth;H=stage.clientHeight;mobile=mq.matches
 const a=Math.min(W/1920,H/1200),{cx,cy,px}=framing(1),start=framing(0)
 Object.assign($('#still').style,{left:start.cx+'px',top:(start.cy+start.px*4.4)+'px',width:(start.px*191.5)+'px'})
 Object.assign($('#split').style,{left:(cx+32*px/3.18)+'px',top:(cy-4*px/3.18)+'px',width:(px*1920/3.18)+'px'})
 routes.forEach(([v,...path],j)=>{
  const side=j<4?'left':'right',btn=buttons[j],y=H*.5+(v-600)*a
  btn.style.cssText=mobile?'':side+':4.5%;top:'+y+'px'
  const pts=path.map(([x,y])=>[cx+(x-928)*px/3.18,cy+(y-604)*px/3.18])
  const [x,z]=pts.at(-1),g=leaders[j]
  g.firstChild.setAttribute('d','M'+(W*(j<4?.045:.955))+','+y+'L'+pts.join('L'))
  g.lastChild.setAttribute('cx',x);g.lastChild.setAttribute('cy',z)
 })
 tags.inert=!!selected&&mobile;model?.resize();layoutDirty=false
}
function highlight(id){
 if(hover===id)return
 hover=id;wake()
}
function select(id,restore=false){
 const old=selected
 selected=id;hover=0;panel.classList.toggle("above",id===8||id===4);panel.hidden=!id;$('#prompt').hidden=!!id
 buttons.forEach((b,j)=>b.setAttribute('aria-expanded',String(j===id-1)))
 tags.inert=!!id&&mobile
 if(id){
  $('#partid').textContent='Subsystem 0'+id+' / 08'
  $('#panel h2').textContent=rows[id-1][0];$('#panel p').textContent=rows[id-1][1]
  $('#dismiss').focus({preventScroll:true})
 }else if(old&&restore)buttons[old-1].focus({preventScroll:true})
 wake()
}
$('#dismiss').onclick=()=>select(0,true)
scope.addEventListener('keydown',e=>{
 if(dialog.open)return
 if(e.key==='Escape'&&selected){select(0,true);e.preventDefault()}
 if(hold&&(e.key==='ArrowRight'||e.key==='ArrowLeft')&&(selected||buttons.includes(e.target))){
  const i=selected||buttons.indexOf(e.target)+1
  select((i-1+(e.key==='ArrowRight'?1:7))%8+1);e.preventDefault()
 }
})
function hit(e){
 const rect=stage.getBoundingClientRect()
 return model?.pick(e.clientX-rect.left,e.clientY-rect.top)||0
}
let lastPick=0
inspect.onpointermove=e=>{
 if(!hold||e.target!==inspect||e.pointerType!=='mouse'||performance.now()-lastPick<42)return
 lastPick=performance.now();const id=hit(e);highlight(id);inspect.style.cursor=id?'pointer':''
}
inspect.onpointerleave=()=>highlight(0)
inspect.onclick=e=>{if(e.target===inspect){const g=hit(e);select(g===selected?0:g)}}
const figures={
 velocity:['Velocity magnitude','Rotor-center plane · Contour scale 0–23.84 m/s','Velocity magnitude in powered hover through the rotor centers. The contour shows two jets merging below the airframe. The figure has no iteration stamp. The force values come from a separate checkpoint record. See Rocket amd Drone CFD Pictures, p. 16.'],
 stream:['Streamlines','Local air velocity ≈ 25.4 m/s · PDR slide 38','The streamline legend reaches 25.38 m/s. The presentation rounds this local airflow speed to 25.4 m/s. This is a separate figure from the rotor-center contour. See RAPTOR Final PDR Presentation, slide 38.'],
 mesh:['Computational mesh','Simplified airframe · Local mesh refinement','The simplified model uses rotor forcing. The locally refined cells resolve flow near the airframe. See Rocket amd Drone CFD Pictures, p. 19.']
}
function setPlot(key){
 plot=key;const [title,caption]=figures[key]
 $('#figure img').src=assets[key];$('#figure img').alt=title+' — '+caption
 $('#caption').textContent=caption
 all('#switch button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.plot===key)))
}
function enlarge(key){
 const [name,,text]=figures[key];$('.bar span').textContent=name
 $('.full img').src=assets[key];$('.full img').alt=name;$('#legend').textContent=text
 $('.full').classList.remove('large');$('#zoom').textContent='Actual size'
 dialog.showModal();host.setAttribute('data-modal','');$('#closePic').focus({preventScroll:true})
}
$('#zoom').onclick=()=>{$('#zoom').textContent=$('.full').classList.toggle('large')?'Fit figure':'Actual size'}
$('#figure').onclick=()=>enlarge(plot);$('#meshDetail button').onclick=()=>enlarge('mesh')
$('#closePic').onclick=()=>dialog.close()
dialog.onclose=()=>host.removeAttribute('data-modal')
dialog.onclick=e=>{if(e.target===dialog&&e.clientY<dialog.getBoundingClientRect().top)dialog.close()}
all('#switch button').forEach(b=>b.onclick=()=>setPlot(b.dataset.plot))
all('[data-img]').forEach(img=>img.src=assets[img.dataset.img])
$('#still').src=assets.hero;$('#split').src=assets.blue;setPlot('velocity')
function go(n){
 const y=scrollY+story.getBoundingClientRect().top+(story.offsetHeight-stage.offsetHeight)*chapters[n]
 window.scrollTo({top:y,behavior:'instant'})
 if(reduce.matches)follow()
}
nav.forEach((b,j)=>b.onclick=()=>go(j))
$('#explore').onclick=()=>go(1)
function project(){
 const main=document.querySelector('main');main.tabIndex=-1;main.focus({preventScroll:true});main.scrollIntoView({behavior:'instant'})
}
$('#skip').onclick=project;$('#more').onclick=project
function fade(el,amount,enabled=amount>.8){
 el.style.opacity=amount;el.inert=!enabled;el.style.visibility=amount<=0?'hidden':'visible'
}
function present(u){
 if(layoutDirty)layout()
 let t=clamp((u-.015)/.38)*(1-ease(.62,.75,u))
 const reduced=reduce.matches
 if(reduced)t=u<.32||u>.685?0:1
 const next=t===1&&u>=.32&&u<=.685
 if(!next&&hold){select(0);inspect.style.cursor=''}
 hold=next
 const a=reduced?+(u<.32):1-ease(.032,.176,u)
 const b=reduced?+hold:ease(.38,.412,u)*(1-ease(.603,.624,u))
 const c=reduced?+(u>.685&&u<.84):ease(.737,.772,u)*(1-ease(.811,.862,u))
 const d=reduced?+(u>=.84):ease(.835,.894,u)
 const opacity=reduced?+(u<=.685):1-ease(.704,.758,u)
 const mark=hold?(selected||hover):0
 const chapter=u<.32?0:u<.71?1:2
 fade(lead,a);fade(inspect,b,hold);fade(bridge,c,false);fade(flow,d)
 lead.style.transform='translateY('+((mobile?0:-50)-12*(1-a))+'%)'
 $('#grid').style.opacity=Math.max(ease(.05,.39,u),c,d)
 $('#floor').style.opacity=a
 $('#rail i').style.transform='scaleX('+(u<.4?ease(0,.4,u)/2:.5+ease(.62,.93,u)/2)+')'
 for(let i=0;i<3;i++){
  if(i===chapter)nav[i].setAttribute('aria-current','step');else nav[i].removeAttribute('aria-current')
 }
 leaders.forEach((g,i)=>g.classList.toggle('on',i+1===mark))
 const still=$('#still'),split=$('#split')
 if(model){
  if(opacity)model.draw(t,mark)
  canvas.style.opacity=opacity;still.style.opacity=split.style.opacity=0
 }else{
  const blend=ease(.25,.75,t)
  still.style.opacity=opacity*(1-blend);split.style.opacity=opacity*blend
 }
 stage.dataset.phase=hold?'inspection':d>.8?'hover':c>.75?'mesh':t>0?'transition':'aircraft'
}
function frame(now){
 const m=motion;m.raf=0
 const dt=Math.min(.07,Math.max(.001,(now-m.last)/1000));m.last=now
 if(reduce.matches){m.at=m.goal;m.velocity=0}
 else if(m.at!==m.goal||m.velocity)integrate(dt)
 present(m.at)
 if(m.at!==m.goal||m.velocity)wake()
}
function wake(){if(!motion.raf){if(performance.now()-motion.last>120)motion.last=performance.now()-16;motion.raf=requestAnimationFrame(frame)}}
function follow(){
 const rect=story.getBoundingClientRect()
 motion.goal=clamp(-rect.top/Math.max(1,rect.height-stage.offsetHeight))
 wake()
}
function resize(){layoutDirty=true;follow()}
window.addEventListener('scroll',follow,{passive:true});window.addEventListener('resize',resize);reduce.addEventListener('change',resize)
new ResizeObserver(resize).observe(stage)
follow();motion.at=motion.goal;present(motion.at)
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();model=null;canvas.style.opacity=0;wake()})
canvas.addEventListener('webglcontextrestored',init)
async function init(){
 try{
  const [T,desc,buf]=await load3d()
  model=await makeModel(T,desc,buf)
  stage.dataset.geometry=model.stats[0];stage.dataset.renderer='webgl';resize()
 }catch(error){
  console.warn('RAPTOR static CAD fallback',error);stage.dataset.renderer='fallback';wake()
 }
}
init()

