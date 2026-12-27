(() => {
'use strict';
const track=document.getElementById('hubble-scroll');
if(!track)return;
const shadow=track.attachShadow({mode:'open'});
shadow.innerHTML=`<style>*{box-sizing:border-box}
:host{display:block;position:relative;background:#02060d;height:550vh;height:550svh;color-scheme:dark;--ice:#7bdffe;--paper:#eef5ff;--muted:#b4c8da}
#viewer{line-height:normal;margin:0;background:#02060d;font-family:"Segoe UI",system-ui,sans-serif;color:var(--paper)}
#viewer{position:sticky;top:0;width:100%;height:100vh;height:100svh;overflow:hidden;isolation:isolate;background:#02060d;touch-action:manipulation;user-select:none}
#back{position:absolute;inset:0;background:url(assets/hubble-scroll/space.webp) center/100% 100% no-repeat;pointer-events:none}
#plate{position:absolute;top:50%;left:50%;width:1600px;height:1000px;transform-origin:center;transform:translate(-50%,-50%) scale(var(--scale));visibility:hidden}
#viewer.ready #plate{visibility:visible}
header{position:absolute;top:44px;left:62px;z-index:1}
.eyebrow,output,#duration,.num{font:14px/1.2 Consolas,"Courier New",monospace;color:var(--ice);text-transform:uppercase;letter-spacing:2px}
h1,h2,p{margin:0}
h1,h2{font:300 43px/1.25 "Segoe UI Light","Segoe UI",sans-serif;letter-spacing:-1px}
h1{margin-top:6px}
button{border:none;background:none;padding:0;color:inherit;font:inherit;cursor:pointer;touch-action:manipulation}
button:hover,button:focus-visible{color:var(--ice)}
button:focus-visible,input:focus-visible{outline:2px solid var(--ice);outline-offset:4px;border-radius:3px}
button svg{height:28px;fill:none;stroke:var(--muted);stroke-width:1.4}
button:hover svg{stroke:var(--ice)}
#close{position:absolute;right:52px;top:33px;display:grid;place-items:center;width:50px;height:50px;z-index:3}
#scope{position:absolute;left:140px;top:121px;width:1320px;aspect-ratio:16/9;mix-blend-mode:lighten;isolation:isolate;background:black}
#scope>*{display:block;position:absolute;width:100%;height:100%;pointer-events:none;transition:opacity .32s ease,filter .4s}
#scope :is(img,canvas){opacity:0}
.hold #scope #still{opacity:1}
.hold #scope{cursor:default}
.hold #scope.target{cursor:pointer}
.hold.selected #scope #still{filter:brightness(.57)}
.hold.selected #scope #mirror.on,.hold #scope #light.on{opacity:1}
.hold:not(.selected) #scope #light.on{opacity:.62}
#leaders{width:100%;height:100%;position:absolute;pointer-events:none;overflow:visible}
#leaders path{fill:none;stroke:#97dbf4;stroke-width:1.2;stroke-opacity:.83;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:1;filter:drop-shadow(0 1px 1px #020b19)}
#leaders g{opacity:0}
#leaders .ring{fill:#07182b;stroke:#8ddcf6;stroke-width:1.1}
#leaders .point{fill:#b1f5ff}
#leaders .hot path{stroke:#efffff;stroke-opacity:1;stroke-width:1.8}
#leaders .hot .point{fill:white}
.hold #leaders g{animation:appear .23s var(--delay) both}
.hold #leaders path{animation:draw .63s cubic-bezier(.32,.04,.22,1) var(--delay) both}
#pins button{position:absolute;z-index:2;font-size:19px;white-space:nowrap;min-height:48px;text-align:left;opacity:0;pointer-events:none}
.hold:not(.selected) #pins button{animation:appear .34s calc(var(--delay) + .39s) both;pointer-events:auto}
#pins button.hot{color:#a1edff}
.num{font-size:13px;letter-spacing:.25px;margin-right:10px}
@keyframes draw{to{stroke-dashoffset:0}}
@keyframes appear{from{opacity:0}to{opacity:1}}
#panel{position:absolute;left:1001px;top:141px;width:526px;animation:appear .36s both;pointer-events:none}
#panel h2{font-size:40px;margin:12px 0}
#panel #close{pointer-events:auto;right:-4px;top:-13px}
#panel p{font-size:20px;line-height:1.42;color:#dde7f3;max-width:472px}
#description .eyebrow{margin:29px 0 8px}
#panel #work{font-size:18px;color:#b4c8da}
#notice{position:absolute;bottom:114px;width:100%;text-align:center;color:var(--muted)}
footer{position:absolute;left:62px;right:62px;bottom:32px;height:56px;display:flex;align-items:center;gap:20px}
.portrait #back{background-image:url(assets/hubble-scroll/portrait.webp)}
.portrait #plate{width:390px;height:714px}
.portrait header{left:21px;top:21px}
.portrait .eyebrow{font-size:10.5px;letter-spacing:1.25px}
.portrait h1{font-size:26px;letter-spacing:-.7px}
.portrait button svg{height:22px}
.portrait #scope{width:392px;left:-1px;top:224px}
.portrait #leaders path{stroke-width:.78}
.portrait #leaders .hot path{stroke-width:1.15}
.portrait #pins button{font-size:13.5px;min-height:44px}
.portrait .num{font-size:9.5px;margin-right:5px}
.portrait #panel{left:22px;top:118px;width:346px}
.portrait #panel h2{font-size:28px;margin:6px 0;letter-spacing:-.55px}
.portrait #close{right:-10px;top:1px}
.portrait #description{position:absolute;top:344px;width:100%}
.portrait #description p{font-size:15px;line-height:1.31}
.portrait #description .eyebrow{margin:13px 0 6px}
.portrait #description #work{font-size:14px}
.portrait footer{left:21px;right:21px;bottom:10px;justify-content:space-between}
@media(prefers-reduced-motion:reduce){*{animation-duration:.001s!important;animation-delay:0s!important;transition:none!important}}

#base{position:absolute;background:#02060d;pointer-events:none}
#back{transition:opacity .08s linear;will-change:opacity}
.portrait header,.portrait footer,.portrait #skip{transition:transform .55s cubic-bezier(.3,0,.22,1)}
.portrait:not(.hold) header,.portrait:not(.hold) #skip{transform:translateY(64px)}
.portrait:not(.hold) footer{transform:translateY(-83px)}
.portrait #notice{bottom:209px}
#scope #frame{opacity:1;transition:none}
#scope :is(#still,#mirror){object-fit:contain}
#skip{position:absolute;right:60px;top:31px;min-height:48px;font-size:13px;color:var(--muted);letter-spacing:1px}
#skip span{margin-left:6px;color:var(--ice);font-size:18px}
#skip:hover,#step:hover,#jump:hover{color:white}
#step{display:flex;align-items:center;gap:12px;min-height:46px;font-size:18px;text-align:left;width:205px}
#step svg{width:20px;stroke:var(--ice)}
#step.up svg{transform:rotate(180deg)}
#progress{flex:1;height:2px;background:#294058;position:relative}
#progress i{display:block;width:var(--pct,0%);height:100%;background:#70d4f5;position:relative}
#progress i::after{content:"";position:absolute;right:-4px;top:-3px;border-radius:50%;height:8px;width:8px;background:white}
#jump{text-align:right;height:48px;min-width:138px}
#jump:disabled{cursor:default;color:var(--ice)}
.portrait #jump{min-width:90px;font-size:11px}
.portrait #step{font-size:14px;width:auto;gap:7px}
.portrait #progress{position:absolute;left:0;right:0;bottom:63px}
.portrait #skip{right:18px;top:4px;font-size:9px;letter-spacing:.6px}
.portrait #skip span{font-size:14px;margin-left:0}
#plate{font-weight:400}
#scope img{user-select:none}
@media(prefers-reduced-motion:reduce){:host{height:100vh;height:100svh}}
</style>
<div aria-label="Hubble digital twin" id="viewer">
<div id="base"><div id="back"></div></div>
<div id="plate">
<header><div class="eyebrow">Mechanical design</div><h1>Hubble Space Telescope</h1></header>
<button id="skip" class="eyebrow">Project details <span aria-hidden="true">↘</span></button>
<div id="scope">
<canvas id="frame" role="img" aria-label="Hubble CAD assembly separating into its component parts"></canvas>
<img id="still" src="assets/hubble-scroll/twin.webp" alt="">
<canvas id="light" width="1920" height="1080"></canvas>
<img id="mirror" src="assets/hubble-scroll/mirror.webp" alt="">
</div>
<svg aria-hidden="true" id="leaders"></svg><div id="pins"></div>
<div id="panel" hidden>
<div id="cap" class="eyebrow"></div><h2></h2>
<button id="close" title="Show all components" aria-label="Show all components"><svg viewBox="0 0 24 24"><path d="M5 5L19 19M5 19L19 5"/></svg></button>
<div id="description"><p id="role"></p><div class="eyebrow">My CAD work</div><p id="work"></p></div>
</div>
<div id="notice" role="status"></div>

<footer>
<button id="step"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3V21 M4 13L12 21L20 13"/></svg><span>Scroll to explore</span></button>
<div id="progress" aria-hidden="true"><i></i></div>
<button class="eyebrow" id="jump">Inspect</button>
</footer>
</div></div>`;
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
'use strict';
const $=id=>shadow.getElementById(id),root=$('viewer'),plate=$('plate'),scope=$('scope'),
 panel=$('panel'),leaders=$('leaders'),pins=$('pins'),
 jump=$('jump'),light=$('light'),ctx=light.getContext('2d');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const coords=[[.218,.206],[.076,.444],[.182,.488],[.331,.518],[.515,.222],[.506,.555],[.75,.581],[.949,.718]];
const mask=new Image();mask.src='assets/hubble-scroll/groups.png';
const pixels=document.createElement('canvas');pixels.width=1920;pixels.height=1080;
const table=pixels.getContext('2d',{willReadFrequently:true});
let ids,portrait=false,mode='scroll',selected=0,hot=0;
let colors;
$('still').decode().then(()=>{
 table.drawImage($('still'),0,0,1920,1080);
 colors=table.getImageData(0,0,1920,1080).data;
});
const base=new ImageData(1920,1080),ix=Array.from({length:9},()=>[]);
mask.decode().then(()=>{
 table.clearRect(0,0,1920,1080);table.drawImage(mask,0,0);
 ids=table.getImageData(0,0,1920,1080).data;
 for(let k=0;k<ids.length;k+=4){const i=Math.round(ids[k]/28);if(i)ix[i].push(k)}
 if(mode==='hold')illuminate(hot||selected);
});
plate.prepend($('base'));
function resize(){
 const W=root.clientWidth,H=root.clientHeight;
 portrait=W/H<1.075;
 root.classList.toggle('portrait',portrait);
 const scale=portrait?Math.min(W/390,H/714):Math.min(W/1600,H/1000);
 plate.style.setProperty('--scale',scale);
 Object.assign($('base').style,{width:W/scale+'px',height:H/scale+'px',left:'50%',top:'50%',transform:'translate(-50%,-50%)'});
 root.classList.add('ready');
 if(mode==='hold'&&leaders.dataset.size!==String(portrait))annotate();
}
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
function illuminate(i){
 $('mirror').classList.toggle('on',selected===4&&i===4);
 const show=!!i&&!(i===4&&selected===4)&&!!ids;
 if(show){
  const arr=base.data;
  arr.fill(0);
  for(const k of ix[i]){
    const lum=colors?colors[k+1]:80;
    arr[k]=Math.min(255,34+lum*.84);
    arr[k+1]=Math.min(255,78+lum*1.05);
    arr[k+2]=Math.min(255,116+(colors?colors[k+2]:132)*.92);
    arr[k+3]=selected?212:139;
  }
  ctx.putImageData(base,0,0);
 }
 light.classList.toggle('on',show);
}
function hover(i){
 if(mode!=='hold'||hot===i)return;
 hot=i;
 scope.classList.toggle('target',!!i);
 for(const el of shadow.querySelectorAll('[data-id]'))el.classList.toggle('hot',+el.dataset.id===i);
 illuminate(selected||i);
}
function select(i,focus=false){
 if(mode!=='hold')return;
 const old=selected;
 hot=0;selected=i;
 annotate();illuminate(i);
 jump.textContent=i?'All parts':'Inspection';jump.disabled=!i;
 if(focus&&i)$('close').focus({preventScroll:true});
 if(focus&&!i&&old)pins.children[old-1]?.focus({preventScroll:true});
}
function target(e){
 if(!ids||mode!=='hold')return 0;
 const r=scope.getBoundingClientRect(),x=(e.clientX-r.left)*1920/r.width,y=(e.clientY-r.top)*1080/r.height;
 const at=(a,b)=>Math.round(ids[4*(Math.floor(a)+1920*Math.floor(b))]/28)||0;
 let k=at(x,y);
 if(!k){
  const range=(e.pointerType==='touch'?15:8)*1920/r.width;
  for(let j=0;j<8;j++)if(Math.hypot(x-coords[j][0]*1920,y-coords[j][1]*1080)<range)return j+1;
  for(let d=2;d<range;d+=3)for(let l=0;l<8;l++){
   k=at(x+d*Math.cos(l*Math.PI/4),y+d*Math.sin(l*Math.PI/4));if(k)return k;
  }
 }
 return k;
}
scope.onpointermove=e=>{if(e.pointerType!=='touch')hover(target(e))};
scope.onpointerleave=()=>hover(0);
scope.onclick=e=>{
 if(mode==='hold'){const i=target(e);select(i===selected?0:i)}
};
$('close').onclick=()=>select(0,true);
shadow.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&selected)select(0,true);
 if(mode==='hold'&&/^[1-8]$/.test(e.key))select(+e.key,true);
});

// Native page scrolling drives a finite set of stills. The middle span leaves the assembly stationary for inspection.
const frame=$('frame'), paint=frame.getContext('2d',{alpha:false});
const compact=innerWidth<830||navigator.connection?.saveData;
const folder='assets/hubble-scroll/'+(compact?'compact/':'wide/');
const limit=compact?19:17, pool=new Map(), pending=new Map(), unavailable=new Set();
let wanted=-1, shown=-1, direction=1, enabled=false;
const progress=$('progress'),step=$('step');
const path=i=>folder+String(i).padStart(3,'0')+'.webp';
function draw(i){
 const source=pool.get(i);
 if(!source||shown===i)return;
 if(frame.width!==source.width){frame.width=source.width;frame.height=source.height}
 paint.drawImage(source,0,0);$('notice').textContent='';
 shown=i;
}
function pump(){
 if(!enabled||reduce.matches||wanted<0)return;
 const goal=wanted;
 const order=[goal,goal+direction,goal-direction];
 for(let d=2;d<=9;d++)order.push(goal+d*direction);

 for(const i of order){
  if(pending.size>=4)break;
  if(i<0||i>160||pool.has(i)||pending.has(i)||unavailable.has(i))continue;
  const im=new Image();
  pending.set(i,im);im.decoding='async';im.fetchPriority=i===goal?'high':'low';
  im.src=path(i);
  im.decode().then(()=>{
   pool.set(i,im);
   if(Math.abs(i-wanted)<Math.abs(shown-wanted)||shown<0)draw(i);
   if(pool.size>limit){
    let far=-1,dist=-1;
    for(const k of pool.keys())if(k!==shown&&(Math.abs(k-wanted)>9||(k-wanted)*direction < -1)&&Math.abs(k-wanted)>dist){far=k;dist=Math.abs(k-wanted)}
    if(far>=0)pool.delete(far);
   }
  }).catch(()=>{
   unavailable.add(i);
   if(i===wanted&&shown<0)$('notice').textContent='Select Inspect to explore Hubble.';
  }).finally(()=>{pending.delete(i);pump()});
 }
}
function request(i){
 if(i===wanted)return;
 direction=i>wanted?1:-1;wanted=i;
 if(pool.has(i))draw(i);
 else if(pool.size){
  let nearest=shown;
  for(const k of pool.keys())if(Math.abs(k-i)<Math.abs(nearest-i))nearest=k;
  draw(nearest);
 }
 pump();
}
function inspection(on){
 if(on===(mode==='hold'))return;
 mode=on?'hold':'scroll';
 root.classList.toggle('hold',on);
 if(on){annotate();jump.textContent='Inspection';jump.disabled=true}
 else{
  hot=selected=0;illuminate(0);
  root.classList.remove('selected');scope.classList.remove('target');
  leaders.replaceChildren();pins.replaceChildren();panel.hidden=true;
  jump.textContent='Inspect';jump.disabled=false;
 }
}
let now=-1,goal=0,scheduled=0,last=0;
const clamp=x=>Math.max(0,Math.min(1,x));
function display(p){
 const full=p>=.39&&p<=.61;
 const index=full?80:p<.39?Math.round(80*p/.39):80+Math.round(80*(p-.61)/.39);
 request(index);
 inspection(full);
 progress.style.setProperty('--pct',100*p+'%');
 $('back').style.opacity=.43+.57*clamp((Math.min(index,160-index)-28)/31);
 const word=reduce.matches?'Project details':full?'Scroll to reassemble':p>.97?'Back to start':p>.61?'Scroll to finish':'Scroll to explore';
 if(step.lastElementChild.textContent!==word)step.lastElementChild.textContent=word;
 step.classList.toggle('up',p>.97);
}
function animate(time){
 scheduled=0;
 const fraction=1-Math.exp(-Math.min(40,time-last)/53);
 last=time;
 now=reduce.matches||Math.abs(now-goal)<.001?goal:now+(goal-now)*fraction;
 display(now);
 if(now!==goal)scheduled=requestAnimationFrame(animate);
}
function follow(){
 const box=track.getBoundingClientRect();
 enabled=box.top<innerHeight+120&&box.bottom>0;
 if(!enabled){if(scheduled)cancelAnimationFrame(scheduled);scheduled=0;now=-1;return;}
 goal=reduce.matches ? .5 : clamp(-box.top/Math.max(1,box.height-root.clientHeight));
 if(now<0||reduce.matches){now=goal;display(now)}
 if(!scheduled&&now!==goal){last=performance.now()-16;scheduled=requestAnimationFrame(animate)}
 pump();
}
function go(p){
 const length=track.offsetHeight-root.offsetHeight;
 window.scrollTo({top:scrollY+track.getBoundingClientRect().top+length*p,behavior:reduce.matches?'instant':'smooth'});
}
const details=track.nextElementSibling;
function skip(){
 details.tabIndex=-1;details.focus({preventScroll:true});
 details.scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'});
}
$('skip').onclick=skip;
jump.onclick=()=>{if(selected)select(0);else go(.5)};
step.onclick=()=>{
 if(reduce.matches)skip();
 else if(now>.97)go(0);
 else go(now<.39 ? .5 : 1);
};
const heading=track.previousElementSibling;
if(heading?.tagName==='H1')heading.hidden=true;
function update(){
 const page=document.documentElement.clientWidth;
 track.style.width=page+'px';
 track.style.marginLeft=(track.parentElement.clientWidth-page)/2+'px';
 resize();follow();
}
addEventListener('scroll',follow,{passive:true});
addEventListener('resize',update,{passive:true});
addEventListener('pageshow',follow);
reduce.addEventListener('change',update);
new ResizeObserver(resize).observe(root);
update();

})();
