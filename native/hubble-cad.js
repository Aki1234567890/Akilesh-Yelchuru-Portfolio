import {eases} from './vendor/anime.esm.min.js';
import {build} from './hubble.js';
const tree=document.getElementById('native-viewer').attachShadow({mode:'open'});
tree.innerHTML="<style>*{box-sizing:border-box}\n:host{display:block;color-scheme:dark;--ice:#7bdffe;--paper:#eef5ff;--muted:#b4c8da}\n#viewer{line-height:normal;margin:0;background:#02060d;font-family:\"Segoe UI\",system-ui,sans-serif;color:var(--paper)}\n#viewer{position:sticky;top:0;width:100%;height:100vh;height:100svh;overflow:hidden;isolation:isolate;background:#02060d;touch-action:manipulation;user-select:none}\n#back{position:absolute;inset:0;background:url(./native/hubble/space.webp) center/100% 100% no-repeat;pointer-events:none}\n#plate{position:absolute;top:50%;left:50%;width:1600px;height:1000px;transform-origin:center;transform:translate(-50%,-50%) scale(var(--scale));visibility:hidden}\n#viewer.ready #plate{visibility:visible}\nheader{position:absolute;top:44px;left:62px;z-index:1}\n.eyebrow,output,#duration,.num{font:14px/1.2 Consolas,\"Courier New\",monospace;color:var(--ice);text-transform:uppercase;letter-spacing:2px}\nh1,h2,p{margin:0}\nh1,h2{font:300 43px/1.25 \"Segoe UI Light\",\"Segoe UI\",sans-serif;letter-spacing:-1px}\nh1{margin-top:6px}\nbutton{border:none;background:none;padding:0;color:inherit;font:inherit;cursor:pointer;touch-action:manipulation}\nbutton:hover,button:focus-visible{color:var(--ice)}\nbutton:focus-visible,input:focus-visible{outline:2px solid var(--ice);outline-offset:4px;border-radius:3px}\nbutton svg{height:28px;fill:none;stroke:var(--muted);stroke-width:1.4}\nbutton:hover svg{stroke:var(--ice)}\n#close{position:absolute;right:52px;top:33px;display:grid;place-items:center;width:50px;height:50px;z-index:3}\n#scope{position:absolute;left:140px;top:121px;width:1320px;aspect-ratio:16/9;transform-origin:center;transform:translate3d(var(--x,0px),var(--y,0px),0) scale(var(--size,1))}\n#scope>*{display:block;position:absolute;width:100%;height:100%;pointer-events:none;transition:opacity .32s ease,filter .4s}\n#leaders{width:100%;height:100%;position:absolute;pointer-events:none;overflow:visible}\n#leaders path{fill:none;stroke:#97dbf4;stroke-width:1.2;stroke-opacity:.83;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:1;filter:drop-shadow(0 1px 1px #020b19)}\n#leaders g{opacity:0}\n#leaders .ring{fill:#07182b;stroke:#8ddcf6;stroke-width:1.1}\n#leaders .point{fill:#b1f5ff}\n#leaders .hot path{stroke:#efffff;stroke-opacity:1;stroke-width:1.8}\n#leaders .hot .point{fill:white}\n.hold #leaders g{animation:appear .23s var(--delay) both}\n.hold #leaders path{animation:draw .63s cubic-bezier(.32,.04,.22,1) var(--delay) both}\n#pins button{position:absolute;z-index:2;font-size:19px;white-space:nowrap;min-height:48px;text-align:left;opacity:0;pointer-events:none}\n.hold:not(.selected) #pins button{animation:appear .34s calc(var(--delay) + .39s) both;pointer-events:auto}\n#pins button.hot{color:#a1edff}\n.num{font-size:13px;letter-spacing:.25px;margin-right:10px}\n@keyframes draw{to{stroke-dashoffset:0}}\n@keyframes appear{from{opacity:0}to{opacity:1}}\n#panel{position:absolute;left:1001px;top:141px;width:526px;animation:appear .36s both;pointer-events:none}\n#panel h2{font-size:40px;margin:12px 0}\n#panel #close{pointer-events:auto;right:-4px;top:-13px}\n#panel p{font-size:20px;line-height:1.42;color:#dde7f3;max-width:472px}\n#description .eyebrow{margin:29px 0 8px}\n#panel #work{font-size:18px;color:#b4c8da}\n#notice{position:absolute;bottom:114px;width:100%;text-align:center;color:var(--muted)}\n.portrait #leaders path{stroke-width:.78}\n.portrait #leaders .hot path{stroke-width:1.15}\n.portrait #pins button{font-size:13.5px;min-height:44px}\n.portrait .num{font-size:9.5px;margin-right:5px}\n.portrait #panel{left:22px;top:118px;width:346px}\n.portrait #panel h2{font-size:28px;margin:6px 0;letter-spacing:-.55px}\n.portrait #close{right:-10px;top:1px}\n.portrait #description{position:absolute;top:344px;width:100%}\n.portrait #description p{font-size:15px;line-height:1.31}\n.portrait #description .eyebrow{margin:13px 0 6px}\n.portrait #description #work{font-size:14px}\n@media(prefers-reduced-motion:reduce){*{animation-duration:.001s!important;animation-delay:0s!important;transition:none!important}}\nhtml{background:#02060d;color:var(--paper);font-family:'Segoe UI',system-ui,sans-serif}\nbody{margin:0}\na{text-decoration:none;color:inherit}\na:hover,a:focus-visible{color:var(--ice)}\n#story{height:740vh;height:740svh;position:relative}\n#viewer{height:100vh;height:100dvh}\n#back{opacity:var(--grid,.29);background-size:100% 100%}\n#plate{--scale:1}\nheader{top:38px;left:66px;right:66px;display:flex;align-items:center;justify-content:space-between;font-size:20px;font-weight:500;letter-spacing:-.6px;color:#d9e5ee}\nheader a:last-child{font:14px Consolas,monospace;text-transform:uppercase;letter-spacing:1.5px;color:#b9cbdd}\nheader a span{color:var(--ice);font-size:20px}\n#scope{will-change:transform}\n#scope.target{cursor:pointer}\n.copy{position:absolute;top:330px;left:74px;width:480px;opacity:0;pointer-events:none}\n.copy.right{left:auto;right:62px;width:440px}\n.copy.hero{top:234px;width:495px}\n.copy .eyebrow{font-size:17px;letter-spacing:3px;margin-bottom:26px}\n.copy :is(h1,h2){font-family:'Segoe UI',system-ui,sans-serif;font-weight:350;letter-spacing:-4px;line-height:1.01;font-size:76px}\n.copy h1{font-size:102px;letter-spacing:-5px;line-height:.99;font-weight:400}\n.copy p{font-size:23px;line-height:1.48;margin-top:34px;color:#b7c8d9;max-width:390px;font-weight:350}\n.copy.inspection{left:0;top:878px;width:100%;text-align:center}\n.copy.inspection h2{font-size:30px;letter-spacing:-.8px}\n.copy.inspection p{font-size:18px;max-width:none;margin-top:10px}\n.copy.inspection .eyebrow{display:none}\n.selected .inspection{visibility:hidden}\n.caption{display:flex;align-items:center;gap:16px;position:absolute;bottom:58px;left:74px;color:var(--muted);font:15px Consolas,monospace;text-transform:uppercase;letter-spacing:1.3px;transition:none}\n.caption i{width:40px;height:1px;background:#4e7791}\n.caption span{color:var(--ice)}\n\n#notice{bottom:86px;color:var(--ice);pointer-events:none}\n#project{max-width:1120px;margin:auto;padding:11vh 5vw 5vh}\n#project h2{font-weight:350;line-height:1.1;letter-spacing:-.04em;font-size:clamp(36px,5.2vw,72px);margin:20px 0 48px}\n.details{display:grid;grid-template-columns:1.4fr 1fr;gap:8%;border-top:1px solid #223043;padding:38px 0 68px}\n#overview{font-size:clamp(18px,1.6vw,23px);font-weight:350;color:#c5d5e3;line-height:1.55}\ndl,dd{margin:0}\ndt{font:13px Consolas,monospace;letter-spacing:1.5px;text-transform:uppercase;color:var(--ice)}\ndd{margin:5px 0 22px}\nfooter{display:flex;justify-content:space-between;padding:25px 0;border-top:1px solid #223043;color:#d3e1ef}\n.portrait #plate{width:390px;height:714px}\n.portrait header{top:5px;left:20px;right:20px;font-size:14px;letter-spacing:-.35px}\n.portrait header a:last-child{font-size:10px;letter-spacing:1px}\n.portrait header a span{font-size:13px}\n.portrait #scope{width:392px;left:-1px;top:224px}\n.portrait #back{background-image:url(./native/hubble/portrait.webp)}\n.portrait .copy:not(.inspection){top:85px;left:21px;width:346px}\n.portrait .copy .eyebrow{font-size:10px;letter-spacing:1.5px;margin-bottom:14px}\n.portrait .copy:not(.inspection) :is(h1,h2){font-size:47px;line-height:1.01;letter-spacing:-2px}\n.portrait .copy.hero h1 br:first-child{display:none}\n.portrait .copy:not(.inspection) p{max-width:340px;font-size:16px;margin-top:16px;line-height:1.42}\n.portrait .copy.inspection{top:628px}\n.portrait .copy.inspection h2{font-size:21px}\n.portrait .copy.inspection p{font-size:13px;max-width:295px;margin:7px auto}\n.portrait .caption{left:20px;bottom:12px;gap:10px;font-size:10px}\n.portrait .caption i{width:20px}\n.portrait #notice{bottom:52px;font-size:13px}\n.portrait .eyebrow{font-size:11px}\n.portrait button svg{height:22px}\n@media(max-width:700px){.details{grid-template-columns:1fr;gap:30px;padding-bottom:20px}footer{font-size:14px}}\n@media(prefers-reduced-motion:reduce){#story{height:100dvh}}\n\n.hold.passing #leaders g,.hold.passing:not(.selected) #pins button{opacity:1;animation:none}\n.hold.passing #leaders path{stroke-dashoffset:0;animation:none}\n#pins[inert] button,#panel[inert] button{pointer-events:none}\n#viewDrawing{display:inline-flex;align-items:center;gap:11px;border-bottom:1px solid #466882;color:#91e1ff;letter-spacing:.06px;font:18px/1.5 \"Segoe UI\",sans-serif;padding:6px 0;margin-top:17px;pointer-events:auto}\n#panel[inert] #viewDrawing{pointer-events:none}\n#viewDrawing:hover{color:white;border-color:currentColor}\n.portrait #viewDrawing{font-size:14px;padding:5px 0;margin-top:6px;min-height:34px}\n#drawingDialog{box-sizing:border-box;width:min(96vw,1340px);height:min(95dvh,1060px);max-width:none;max-height:none;margin:auto;border:1px solid #385671;border-radius:14px;background:#091729;color:#edf5ff;padding:clamp(12px,2vw,24px);font:15px/1.4 \"Segoe UI\",system-ui,sans-serif;overflow:hidden;overscroll-behavior:contain}\n#drawingDialog::backdrop{background:#010710df}\n#drawingDialog[open]{display:flex;flex-direction:column;gap:13px}\n#drawingDialog .kicker{font:12px/1.3 Consolas,monospace;letter-spacing:1.5px;color:#8addff}\n#drawingDialog .sheetName{margin-top:5px;font:450 clamp(18px,2.1vw,28px)/1.18 \"Segoe UI\",sans-serif;letter-spacing:-.02em;color:#f4f8ff}\n#drawingDialog .title{padding-right:42px}\n#drawingDialog .dismiss{position:absolute;right:9px;top:9px;width:40px;height:40px;font-size:27px;color:#b9d5e9}\n#drawingDialog .tools,#drawingDialog .zoomRow,#drawingDialog .meta{display:flex;gap:10px;align-items:center;flex-wrap:wrap}\n#drawingDialog .tools,#drawingDialog .meta{justify-content:space-between}\n#drawingDialog button,#drawingDialog select{min-height:36px;touch-action:manipulation}\n#drawingDialog select{flex:1;min-width:0;max-width:480px;background:#12273e;color:white;border:1px solid #3e5e77;border-radius:6px;padding:7px;font:14px \"Segoe UI\",sans-serif;text-overflow:ellipsis}\n#drawingDialog select:focus-visible,#drawingDialog a:focus-visible,#drawingDialog .paper:focus-visible{outline:2px solid #8addff;outline-offset:2px}\n#drawingDialog .zoomRow{gap:4px;color:#9ee4ff}\n#drawingDialog .zoomRow button{padding:0 10px;min-width:36px;border-radius:5px}\n#drawingDialog .zoomRow button:hover{background:#183752;color:white}\n#drawingDialog button:disabled{color:#6a8497;cursor:default}\n#drawingDialog .step{font-size:21px}\n#drawingDialog .level{font:13px Consolas,monospace;text-align:center;width:50px}\n#drawingDialog .paper{position:relative;display:flex;overflow:auto;flex:1;min-height:0;align-items:flex-start;overscroll-behavior:contain;background:#040c16;border-radius:6px;scrollbar-color:#618299 #101e30}\n#drawingDialog img{display:block;flex:none;max-width:none;margin:auto;cursor:zoom-in;user-select:none;touch-action:pan-x pan-y pinch-zoom}\n#drawingDialog .zoomed{cursor:grab}\n#drawingDialog img.dragging{cursor:grabbing}\n#drawingDialog .meta{font-size:13px;color:#b3cadd}\n#drawingDialog .meta a{color:#91e1ff}\n#drawingDialog .pending{position:absolute;inset:42% 0 auto;text-align:center;pointer-events:none;color:#b4d5eb}\n@media(max-width:760px){\n #drawingDialog{width:96vw;height:88dvh;max-height:94dvh;padding:14px}\n #drawingDialog[open]{gap:10px}\n #drawingDialog .kicker{font-size:10px}\n #drawingDialog select{width:100%;max-width:100%;flex-basis:100%}\n #drawingDialog .zoomRow{width:100%;justify-content:space-between;gap:0;font-size:13px}\n #drawingDialog .paper{flex:1;height:auto}\n #drawingDialog .meta{font-size:12px;gap:5px}\n}\n@media(max-height:540px){\n #drawingDialog{height:98dvh;max-height:98dvh;padding:8px 13px}\n #drawingDialog[open]{gap:5px}\n #drawingDialog .title{display:none}\n #drawingDialog .tools{padding-right:37px;flex-wrap:nowrap}\n #drawingDialog select{flex:1;font-size:13px}\n #drawingDialog .zoomRow{width:auto;font-size:13px;gap:0}\n #drawingDialog .zoomRow button{padding:0 6px;min-width:32px}\n #drawingDialog .dismiss{top:4px;right:4px}\n #drawingDialog .paper{flex:1;min-height:0}\n #drawingDialog .meta{font-size:11px}\n}\n@media(max-width:520px) and (max-height:540px){\n #drawingDialog .tools{flex-wrap:wrap}\n #drawingDialog select{flex-basis:100%}\n #drawingDialog .zoomRow{width:100%}\n}\n\n</style><div id=\"story\">\n<div id=\"viewer\">\n<div id=\"back\"></div>\n<div id=\"plate\">\n<header><a href=\"https://aki1234567890.github.io/Akilesh-Yelchuru-Portfolio/\">Akilesh Yelchuru</a><a href=\"#project\">Project details <span aria-hidden=\"true\">↘</span></a></header>\n<div id=\"scope\"><canvas id=\"surface\" role=\"img\" aria-label=\"Three-dimensional Hubble Space Telescope assembly\"></canvas></div>\n<section class=\"copy hero\"><div class=\"eyebrow\">Mechanical design</div>\n<h1>Hubble <br>Space<br>Telescope</h1>\n<p>I modeled Hubble in CAD, from the instruments behind its primary mirror to the panels on each solar wing.</p>\n</section>\n<section class=\"copy right\"><div class=\"eyebrow\">Assembly structure</div><h2>Inside the<br>aft shroud</h2>\n<p>The rear enclosure slides away to expose four axial instrument modules. I placed four instances of the same part in the assembly.</p></section>\n<section class=\"copy\"><div class=\"eyebrow\">Optical assembly</div><h2>Along the<br>optical axis</h2>\n<p>The main baffle screens stray light. As it moves away, the primary mirror comes into view behind it.</p></section>\n<section class=\"copy inspection\"><div class=\"eyebrow\">Digital twin</div><h2>Inspect the assembly</h2><p>Select a component to explore its function and how I modeled it.</p></section>\n<svg aria-hidden=\"true\" id=\"leaders\"></svg>\n<div id=\"pins\"></div>\n<aside id=\"panel\" hidden aria-live=\"polite\"><div id=\"cap\" class=\"eyebrow\"></div><h2></h2>\n<button id=\"close\" title=\"Show all components\" aria-label=\"Show all components\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 5L19 19M5 19L19 5\"/></svg></button>\n<div id=\"description\"><p id=\"role\"></p><div class=\"eyebrow\">My CAD work</div><p id=\"work\"></p><button id=\"viewDrawing\" aria-haspopup=\"dialog\">View Engineering Drawing <span aria-hidden=\"true\">↗</span></button></div></aside>\n<section class=\"copy right\"><div class=\"eyebrow\">Reassembly</div><h2>Back in<br>alignment</h2>\n<p>The shells close around the optics. I assembled each solar wing from two half-array panels and their connectors.</p></section>\n<div id=\"notice\" role=\"status\">Loading the CAD assembly…</div>\n<div class=\"caption\"><span>Florida Tech</span><i></i>MEE 2024 &nbsp; / &nbsp; Solids Modeling</div>\n</div>\n</div>\n</div>\n<dialog id=\"drawingDialog\" aria-label=\"Hubble engineering drawings\">\n <div class=\"title\"><div class=\"kicker\">HUBBLE &nbsp; / &nbsp; CAD-DERIVED DRAWINGS</div><div class=\"sheetName\" aria-live=\"polite\"></div></div>\n <button class=\"dismiss\" aria-label=\"Close drawing\" autofocus>×</button>\n <div class=\"tools\">\n  <select aria-label=\"Engineering drawing\"></select>\n  <div class=\"zoomRow\">\n   <button class=\"assembly\">Assembly</button>\n   <button class=\"step minus\" aria-label=\"Zoom out\">−</button>\n   <span class=\"level\" aria-live=\"polite\">100%</span>\n   <button class=\"step plus\" aria-label=\"Zoom in\">+</button>\n   <button class=\"fit\">Fit sheet</button>\n  </div>\n </div>\n <div class=\"paper\" tabindex=\"0\" aria-label=\"Drawing sheet. Zoom in to pan.\"><img draggable=\"false\" alt=\"\"><span class=\"pending\" role=\"status\"></span></div>\n <div class=\"meta\"><span>NX-converted Creo geometry · mm · Reference only</span><a download>Download SVG ↓</a></div>\n</dialog>\n";
const $=id=>tree.getElementById(id),root=$('viewer'),plate=$('plate'),scope=$('scope'),
 panel=$('panel'),leaders=$('leaders'),pins=$('pins'),story=$('story');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let model,portrait=false,mode='read',selected=0,hot=0;
const parts=[
 ['Solar arrays','Power',.217,.208,'The arrays convert sunlight into electricity for the observatory and its battery charging system.','I modeled the half-array panels and their connectors, then assembled them into the two wings.'],
 ['Aft shroud','Structure',.080,.434,'This rear enclosure surrounds the science instruments and fine guidance sensors.','I modeled the aft enclosure and positioned it around the instrument assembly.'],
 ['Axial modules','Science instruments',.187,.496,'These modules house instruments behind the primary mirror, where the telescope delivers focused light.','I placed four occurrences of the axial instrument module in the rear assembly.'],
 ['Primary mirror','Optics',.333,.514,'The large concave mirror collects light and reflects it toward the secondary mirror.','I modeled the primary mirror and located it along the optical axis in the assembly.'],
 ['High-gain antennas','Communications',.515,.223,'The steerable dishes send science data to relay satellites for transmission to Earth.','I modeled the antenna dishes and their support rods and assembled the opposing units.'],
 ['Main baffle','Stray light control',.502,.542,'The inner tube screens stray light outside the intended optical path, helping preserve image contrast.','I modeled the tubular baffle and positioned it inside the forward shell.'],
 ['Forward shell','Structure',.725,.596,'This cylindrical structure surrounds the optical assembly at the front of the observatory.','I modeled the forward shell as a separate part and fitted it around the optical assembly.'],
 ['Aperture door','Protection',.947,.712,'The door closes over the telescope opening to protect its optics from intense light.','I modeled the aperture door and positioned it at the open end of the telescope.']
];
const coords=[[.218,.206],[.076,.444],[.182,.488],[.331,.518],[.515,.222],[.506,.555],[.75,.581],[.949,.718]];
const num=i=>String(i).padStart(2,'0');
function anchor(i){
 const [u,v]=coords[i-1];return portrait?[-1+392*u,224+220.5*v]:[140+1320*u,121+742.5*v];
}
function leader(i,route,delay=0){
 const [x,y]=anchor(i),r=portrait?4:6.1;
 const g=document.createElementNS('http://www.w3.org/2000/svg','g');
 g.style.setProperty('--delay',delay+'s');g.dataset.id=i;
 const d='M'+[x,y].join(' ')+' L'+route.map(p=>p.join(' ')).join(' ');
 g.innerHTML='<path pathLength="1" d="'+d+'"/><circle class="ring" cx="'+x+'" cy="'+y+'" r="'+r+'"/><circle class="point" cx="'+x+'" cy="'+y+'" r="'+r*.38+'"/>';
 leaders.append(g);
}
const places=[
 [[63,210,342,0],[63,344,164,0],[63,641,251,0],[175,789,343,0],[1320,213,976,1],[1377,337,912,1],[1534,451,1285,1],[1503,824,1345,1]],
 [[21,122,138,0],[21,192,32,0],[21,483,46,0],[21,564,145,0],[369,122,216,1],[369,192,302,1],[369,564,245,1],[369,483,361,1]]
];
function annotate(){
 leaders.dataset.size=String(portrait);
 pins.replaceChildren();leaders.replaceChildren();
 panel.hidden=!selected;
 root.classList.toggle('selected',!!selected);
 if(selected){
  const i=selected,[x,y]=anchor(i),[name,category,,,role,work]=parts[i-1];
  $('cap').textContent=num(i)+'   /   '+category;
  panel.querySelector('h2').textContent=name;
  $('role').textContent=role;$('work').textContent=work;
  if(portrait){
   const elbow=Math.min(328,Math.max(69,x+30));
   leader(i,[[elbow,Math.min(y-20,211)],[elbow,182],[22,182]]);
  }else if(i<6){
   leader(i,[[Math.min(x+95,875),Math.min(325,y-46)],[922,Math.min(325,y-46)],[977,Math.min(269,y-56)],[977,141]]);
  }else{
   leader(i,[[Math.max(975,x-66),438],[977,400],[977,141]]);
  }
  return;
 }
 places[+portrait].forEach(([tx,y,bend,right],idx)=>{
   const i=idx+1,[ax,ay]=anchor(i),b=document.createElement('button'),delay=.045*idx;
   b.innerHTML='<span class="num">'+num(i)+'</span>'+parts[idx][0];
   b.dataset.id=i;b.style.setProperty('--delay',delay+'s');
   b.style.left=tx+'px';b.style.top=y-(portrait?(y>400?6:38):41)+'px';
   if(right)b.style.transform='translateX(-100%)';
   b.onclick=()=>select(i,true);
   b.onpointerenter=e=>{if(e.pointerType!=='touch')hover(i)};
   b.onfocus=()=>hover(i);b.onblur=b.onpointerleave=()=>hover(0);
   pins.append(b);
   if(!portrait)leader(i,[[bend,y],[tx,y]],delay);
   else {
    const gy=y+(ay-y)*([2,3,6,8].includes(i)?.47:.29);
    const outer=[2,3,6,8].includes(i);
    const end=outer?tx+(right?-1:1)*b.offsetWidth:tx;
    leader(i,[[bend,gy],[bend,y],[end,y]],delay);
   }
 });
}
function hover(i){
 if(mode!=='hold'||hot===i)return;
 hot=i;
 scope.classList.toggle('target',!!i);
 for(const el of tree.querySelectorAll('[data-id]'))el.classList.toggle('hot',+el.dataset.id===i);
 illuminate(selected||i);
}
function select(i,focus=false){
 if(mode!=='hold')return;
 const old=selected;
 root.classList.remove('passing');
 hot=0;selected=i;
 annotate();illuminate(i);
 root.classList.toggle('selected',!!i);
 if(focus&&i)$('close').focus({preventScroll:true});
 if(focus&&!i&&old)pins.children[old-1]?.focus({preventScroll:true});
}

// The story advances at section boundaries. No scroll coordinate enters the renderer.
const poses=[
 {pose:0, camera:0, blade:18, exposure:1, key:.28,x:268,y:0,size:.82,grid:.29},
 {pose:141,camera:137,blade:4.3,exposure:1.035,key:-.19,x:-238,y:20,size:.81,grid:.66},
 {pose:171,camera:167,blade:-5.82,exposure:1.02,key:.09,x:244,y:4,size:.825,grid:.92},
 {pose:240,camera:240,blade:-20,exposure:1,key:.28,x:0,y:0,size:1,grid:1},
 {pose:480,camera:480,blade:18,exposure:1,key:.28,x:-238,y:0,size:.83,grid:.32}
];
const copies=[...tree.querySelectorAll('.copy')];
const layout={x:0,y:0,size:1,grid:0};
// A destination may change at any time. Only the integrator advances the scene.
// The central plateau holds the exact CAD pose while the annotations come and go.
const openStart=3, openEnd=3.6, end=5.14;
const stops=[0,1.04,2,(openStart+openEnd)/2,end];
const boundaries=[.083,.286,.482,.723];
const motion={at:0,velocity:0,goal:0,chapter:0,last:0,raf:0,edge:0,drift:0,offset:0};
const limit=(x,min=0,max=1)=>Math.max(min,Math.min(max,x));
const mix=(a,b,t)=>a+(b-a)*t;
function smooth(t){t=limit(t);return t*t*(3-2*t)}
const caption=tree.querySelector('.caption');
const layers=[pins,leaders,panel];
let lastView='',lastOpacity=-1;
function poseOf(i){
 return portrait?{...poses[i],x:0,y:i===3?0:165,size:i===3?1:.984}:poses[i];
}
function position(){
 scope.style.setProperty('--x',layout.x+'px');
 scope.style.setProperty('--y',layout.y+'px');
 scope.style.setProperty('--size',layout.size);
 root.style.setProperty('--grid',layout.grid);
}

// Selection shares the render clock. Re-target from the last displayed highlight.
let highlight=null;
function illuminate(id){
 highlight={id,start:performance.now(),from:model.lights.slice(),dim:model.state.dim,
            to:selected?1:0,amount:selected?1:.48};
 wake();
}
function lighting(now){
 if(!highlight)return;
 const h=highlight,t=reduce.matches?1:limit((now-h.start)/330),k=eases.outCubic(t);
 model.state.dim=mix(h.dim,h.to,k);
 for(let i=1;i<model.lights.length;i++){
  model.lights[i]=mix(h.from[i],i===h.id?h.amount:0,k);
 }
 if(t===1)highlight=null;
}
function leave(){
 if(mode==='read')return;
 mode='read';selected=hot=0;highlight=null;
 root.classList.remove('hold','selected');scope.classList.remove('target');
 panel.hidden=true;pins.replaceChildren();leaders.replaceChildren();
 root.classList.remove('passing');lastOpacity=-1;
 model.lights.fill(0);model.state.dim=0;
}
function inspection(stage,alpha){
 const interactive=stage&&motion.chapter===3&&alpha>.01;
 if(!stage){leave();return}
 if(mode==='read'||leaders.dataset.size!==String(portrait)){
  // A fast pass still shows the full illustration. Its callouts fade with
  // the pose instead of starting staggered timers that would finish offscreen.
  root.classList.toggle('passing',motion.chapter!==3);
  root.classList.add('hold');annotate();
 }
 mode=interactive?'hold':'fading';
 if(alpha===lastOpacity&&pins.inert===!interactive)return;
 lastOpacity=alpha;
 for(const layer of layers){
  layer.inert=!interactive;
  layer.style.opacity=alpha;
 }
}
function present(now){
 const p=motion.at;
 const full=p>=openStart&&p<=openEnd;
 const segment=p<stops[1]?0:p<stops[2]?1:p<openStart?2:3;
 const a=poseOf(segment),b=poseOf(segment+1);
 const start=segment===3?openEnd:stops[segment];
 const finish=segment===2?openStart:stops[segment+1];
 const local=limit((p-start)/(finish-start));
 // Match the approved envelopes, but sample them in either direction from one
 // position. Their slopes vanish at every junction, including the inspection pose.
 const travel=smooth(local/.93);
 const mechanical=smooth((local-.04)/.92);
 const scan=smooth((local-(segment===3 ? .13 : .075))/(segment===3 ? .76 : .87));
 for(const k of ['x','y','size','grid'])layout[k]=mix(a[k],b[k],travel);
 for(const k of ['pose','camera'])model.state[k]=mix(a[k],b[k],mechanical);
 for(const k of ['key','exposure'])model.state[k]=mix(a[k],b[k],smooth(local));
 model.state.blade=mix(a.blade,b.blade,scan);
 position();
 const reveal=smooth(Math.min(p-openStart,openEnd-p)/.23);
 const lit=!!highlight;
 lighting(now);
 // Commit the rendered pose in the same browser frame as its layout and callouts.
 // Avoid submitting an identical 3D frame while only DOM labels are changing.
 const view=segment+':'+local;
 if(view!==lastView||lit||selected||hot||model.state.dim||model.lights.some(Boolean))model.paint(reveal);
 lastView=view;
 inspection(full,reveal);
 const current=segment+(local>=.5?1:0);
 if(root.dataset.chapter!==String(current))root.dataset.chapter=current;
 const phase=segment+local;
 caption.style.opacity=1-smooth(phase/.3);
 for(let i=0;i<copies.length;i++){
  const el=copies[i],distance=phase-i;
  const alpha=i===3?reveal:1-smooth((Math.abs(distance)-.08)/.34);
  el.style.opacity=alpha;
  el.style.transform='translateY('+(-limit(distance*2,-1,1)*22+(i===3?0:motion.offset))+'px)';
  const hidden=alpha<.5?'true':'false';
  if(el.getAttribute('aria-hidden')!==hidden)el.setAttribute('aria-hidden',hidden);
 }
}

// Bound the distance covered per display frame, even after a long main-thread
// stall. Track speed across a reversal, brake near the destination and never
// overshoot an endpoint. No chapter events, queues or timers drive the sequence.
function integrate(dt){
 const m=motion;
 const steps=Math.max(1,Math.ceil(dt*120)),step=dt/steps;
 for(let n=0;n<steps;n++){
  const gap=m.goal-m.at;
  if(!gap){m.velocity=0;break}
  const cruise=1.43+limit((Math.abs(gap)-.74)*.85,0,1.05)+m.edge*.78;
  // Allow room for each lateral camera sweep and ease across the optical stop.
  const stopWeight=1-smooth((Math.abs(m.at-stops[3])-.29)/.39);
  const top=mix(Math.min(cruise,2.54),1.26,stopWeight);
  const desired=limit(8.4*gap,-top,top);
  m.velocity+=(desired-m.velocity)*(1-Math.exp(-step*22));
  const d=m.velocity*step;
  if((gap-d)*gap<=0 || (Math.abs(gap)<.0005&&Math.abs(m.velocity)<.012)){
   m.at=m.goal;m.velocity=0;break;
  }
  m.at=limit(m.at+d,0,end);
 }
 m.offset=mix(m.offset,m.drift,1-Math.exp(-dt*14));
 if(Math.abs(m.offset-m.drift)<.045)m.offset=m.drift;
}
function frame(now){
 motion.raf=0;
 const dt=limit((now-motion.last)/1000,0,.033);
 motion.last=now;
 integrate(dt);
 present(now);
 if(motion.at!==motion.goal||motion.offset!==motion.drift||highlight)motion.raf=requestAnimationFrame(frame);
}
function wake(){
 if(!model||motion.raf)return;
 motion.last=performance.now();
 motion.raf=requestAnimationFrame(frame);
}
function follow(reset=false){
 if(!model)return;
 const box=story.getBoundingClientRect();
 const distance=Math.max(1,box.height-root.offsetHeight);
 const u=limit(-box.top/distance);
 const m=motion;
 let next=m.chapter;
 if(reset||reduce.matches)next=reduce.matches?3:boundaries.filter(b=>u>=b).length;
 else{
  // A small dead band absorbs high-resolution wheel jitter. Crossing several
  // boundaries changes only the goal, never the currently rendered pose.
  while(next<4&&u>=boundaries[next]+.006)next++;
  while(next>0&&u<boundaries[next-1]-.006)next--;
 }
 m.chapter=next;m.goal=stops[next];
 m.edge=next===0?smooth((.128-u)/.128):next===4?smooth((u-.79)/.2):0;
 const center=[0,.185,.384,.6,.88][next];
 m.drift=next===3?0:-limit((u-center)*9,-1,1)*(portrait?14:36);
 if(reset||reduce.matches||box.bottom<=0||box.top>=innerHeight){
  if(m.raf)cancelAnimationFrame(m.raf);
  lastView='';m.raf=0;m.at=m.goal;m.velocity=0;m.offset=m.drift;
  present(performance.now());
  return;
 }
 wake();
}


function resize(){
 const w=root.clientWidth,h=root.clientHeight;
 portrait=w/h<1.075;
 root.classList.toggle('portrait',portrait);
 plate.style.setProperty('--scale',portrait?Math.min(w/390,h/714):Math.min(w/1600,h/1000));
 root.classList.add('ready');
 if(model){model.resize();lastView=null;follow();}
}
function target(e){
 if(mode!=='hold')return 0;
 const r=scope.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
 for(let i=0;i<coords.length;i++){
  const [u,v]=coords[i];
  if(Math.hypot((u-x)*r.width,(v-y)*r.height)<(e.pointerType==='touch'?15:8))return i+1;
 }
 return model.hit(x,y);
}
scope.onpointermove=e=>{if(e.pointerType!=='touch')hover(target(e))};
scope.onpointerleave=()=>hover(0);
scope.onclick=e=>{if(mode==='hold'){const i=target(e);select(i===selected?0:i)}};
$('close').onclick=()=>select(0,true);
document.addEventListener('keydown',e=>{
 if(drawingDialog.open)return;
 if(e.key==='Escape'&&selected)select(0,true);
 if(mode==='hold'&&/^[1-8]$/.test(e.key))select(+e.key,true);
});
addEventListener('resize',resize,{passive:true});
addEventListener('scroll',()=>follow(),{passive:true});
addEventListener('pageshow',()=>follow(),{passive:true});
reduce.addEventListener('change',()=>follow(true));
// Keep the drawing UI outside the transformed plate. The image receives no URL until requested.
const drawingDialog=$('drawingDialog');
{
 const lookup=selector=>drawingDialog.querySelector(selector);
 const selectSheet=lookup('select'),paper=lookup('.paper'),image=lookup('img');
 const open=$('viewDrawing'),sheets=[{"id":"HST-01","title":"Hubble Space Telescope"},{"id":"HST-02","title":"Support systems module"},{"id":"HST-03","title":"Solar array assembly"},{"id":"HST-04","title":"Solar array half-panel"},{"id":"HST-05","title":"Solar array connector"},{"id":"HST-06","title":"Aft shroud"},{"id":"HST-07","title":"Axial science instrument module"},{"id":"HST-08","title":"Primary mirror"},{"id":"HST-09","title":"High-gain antenna"},{"id":"HST-10","title":"Antenna rod"},{"id":"HST-11","title":"Main baffle"},{"id":"HST-12","title":"Forward shell"},{"id":"HST-13","title":"Aperture door"},{"id":"HST-14","title":"Rear ring truss"},{"id":"HST-15","title":"Side star tracker"},{"id":"HST-16","title":"Middle star tracker"},{"id":"HST-17","title":"Fixed-head tracker base"},{"id":"HST-18","title":"Radial science instrument module"},{"id":"HST-19","title":"Fine guidance optical control sensor"},{"id":"HST-20","title":"Curved instrument"},{"id":"HST-21","title":"Focal plane structure"},{"id":"HST-22","title":"Main ring"}],mapping=[3,6,7,8,9,11,12,13];
 let factor=1,drag=null,savedOverflow='',current=0;
 const stepIn=lookup('.plus'),stepOut=lookup('.minus');
 for(let i=0;i<sheets.length;i++){
  let item=sheets[i];
  selectSheet.add(new Option(item.id+'   /   '+item.title,i+1));
 }
 function zoom(value,x=paper.clientWidth/2,y=paper.clientHeight/2){
  const old=image.getBoundingClientRect(),box=paper.getBoundingClientRect();
  const u=old.width?(x+box.left-old.left)/old.width:.5;
  const v=old.height?(y+box.top-old.top)/old.height:.5;
  const fitting=Math.min(paper.clientWidth/1584,paper.clientHeight/1224);
  factor=Math.max(1,Math.min(8,value));
  const width=Math.max(1,Math.floor(1584*fitting*factor));
  image.style.width=width+'px';image.style.height=Math.floor(width*1224/1584)+'px';
  image.classList.toggle('zoomed',factor>1);
  paper.scrollLeft=factor===1?0:u*width-x;paper.scrollTop=factor===1?0:v*image.offsetHeight-y;
  stepOut.disabled=factor===1;stepIn.disabled=factor===8;
  lookup('.level').textContent=Math.round(100*factor)+'%';
 }
 function show(number){
  const entry=sheets[number-1];
  current=number;selectSheet.value=String(number);
  lookup('.sheetName').textContent=entry.title;
  lookup('.pending').textContent='Loading '+entry.id+'…';
  image.style.visibility='hidden';image.alt=entry.id+' · '+entry.title+' — CAD-derived engineering drawing in millimetres';
  const file='./native/hubble/drawings/'+entry.id+'.svg';
  lookup('a').href=file;lookup('a').download=entry.id+'.svg';
  image.onload=()=>{lookup('.pending').textContent='';image.style.visibility='visible';zoom(1)};
  image.onerror=()=>{lookup('.pending').textContent='Drawing unavailable. Choose another sheet or reopen this one.'};
  zoom(1);image.src=file;
 }
 open.onclick=()=>{
  if(!selected||mode!=='hold')return;
  savedOverflow=document.documentElement.style.overflow;
  document.documentElement.style.overflow='hidden';
  drawingDialog.showModal();show(mapping[selected-1]);
 };
 lookup('.dismiss').onclick=()=>drawingDialog.close();
 drawingDialog.addEventListener('close',()=>{
  document.documentElement.style.overflow=savedOverflow;
  if(selected)open.focus({preventScroll:true});
 });
 drawingDialog.addEventListener('keydown',e=>{
  e.stopPropagation();
  if(e.target===selectSheet||e.ctrlKey||e.metaKey)return;
  if(e.key==='+'||e.key==='=')zoom(factor*1.6);
  if(e.key==='-')zoom(factor/1.6);
  if(e.key==='0')zoom(1);
 });
 selectSheet.onchange=()=>show(+selectSheet.value);
 lookup('.assembly').onclick=()=>show(1);
 lookup('.fit').onclick=()=>zoom(1);
 stepIn.onclick=()=>zoom(factor*1.6);
 stepOut.onclick=()=>zoom(factor/1.6);
 image.onpointerdown=e=>{
  drag=null;
  if(e.pointerType==='touch'||e.button!==0)return;
  image.setPointerCapture(e.pointerId);
  drag={x:e.clientX,y:e.clientY,left:paper.scrollLeft,top:paper.scrollTop,moved:false};
 };
 image.onpointermove=e=>{
  if(!drag||factor===1)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(Math.hypot(dx,dy)>3)drag.moved=true;
  if(drag.moved){image.classList.add('dragging');paper.scrollLeft=drag.left-dx;paper.scrollTop=drag.top-dy}
 };
 image.onpointerup=()=>image.classList.remove('dragging');
 image.onpointercancel=()=>{drag=null;image.classList.remove('dragging')};
 image.onclick=e=>{
  const moved=drag?.moved;drag=null;if(moved)return;
  const box=paper.getBoundingClientRect();
  zoom(factor===1?(paper.clientWidth<600?3.5:2.2):1,e.clientX-box.left,e.clientY-box.top);
 };
 new ResizeObserver(()=>{if(drawingDialog.open&&current)zoom(factor)}).observe(paper);
}


resize();
try{
 model=await build($('surface'));
 follow(true);
 $('notice').textContent='';
 root.dataset.ready='yes';
}catch(e){
 throw e;
}
