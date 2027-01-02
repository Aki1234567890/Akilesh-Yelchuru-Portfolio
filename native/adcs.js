const host=document.getElementById('legion-viewer')
const scope=host.attachShadow({mode:'open'})
scope.innerHTML="<style>\n*{box-sizing:border-box}:host{display:block;margin:0;background:#03060b;color:#f6f8fc;font:16px/1.4 'Segoe UI',Arial,sans-serif}\n#journey{height:830vh;height:830svh}\n#frame{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden;isolation:isolate;--x:clamp(28px,5.1vw,120px);--gold:#ffbd79;--mono:'Consolas','Courier New',monospace}\ncanvas,#shade{position:absolute;inset:0;width:100%;height:100%;z-index:-2}\n#shade{z-index:-1;pointer-events:none;background:linear-gradient(0deg,#02050be8,rgba(2,5,11,.64) 14%,transparent 38%,transparent 84%,#01040b44),radial-gradient(ellipse 53% 44% at 9% 67%,#00040acc,transparent),linear-gradient(55deg,#01040a99 5%,transparent 53%)}\nheader,.data,nav,#copy,.hint,#legend{position:absolute;left:var(--x);right:var(--x)}\nheader,.brand,.clock,nav,.data,.hint,#legend{display:flex;align-items:center}\nheader{top:5.3%;justify-content:space-between;color:#f3f7fc}\n.brand{font-size:clamp(15px,1.3vw,21px);font-weight:600;gap:13px;letter-spacing:.025em}\n.brand svg{width:42px;height:36px}.brand span{opacity:.74;font-weight:400;font-size:.78em;letter-spacing:.05em;border-left:1px solid #ffffff45;padding-left:16px;margin-left:5px}\n.clock{font:13px var(--mono);letter-spacing:.04em;gap:12px}.clock b{color:var(--gold);font-weight:400}\n#copy{bottom:27%;right:auto;max-width:min(44%,640px);pointer-events:none}\n.eyebrow{color:var(--gold);font:600 clamp(11px,.85vw,15px) var(--mono);text-transform:uppercase;letter-spacing:.14em;display:flex;gap:13px;align-items:center}\n.eyebrow:before{content:'';width:31px;height:1px;background:currentColor}\nh1{font-size:clamp(44px,4.9vw,98px);line-height:1.04;font-weight:450;letter-spacing:-.056em;margin:16px 0}\n#copy p{margin:0;max-width:28em;color:#d8e2ed;font-size:clamp(15px,1.19vw,23px);line-height:1.52;text-wrap:pretty;text-shadow:0 1px 9px #000}\n.data{bottom:13%;gap:clamp(30px,5vw,100px);font-variant-numeric:tabular-nums}\n.data small,.hint,#legend{font:clamp(11px,.87vw,16px) var(--mono);color:#b8c6d5}\n.data small{display:block;margin-bottom:4px;letter-spacing:.07em;text-transform:uppercase}\n.data strong{font-size:clamp(23px,1.92vw,40px);font-weight:450;letter-spacing:-.035em}.data em{margin-left:6px;font-style:normal;font-size:.63em;color:#c6d1de;letter-spacing:0}\n.hint{right:0;left:auto;gap:10px;color:#d1d7df}.hint svg{width:14px;height:19px}\nbutton{appearance:none;cursor:pointer;color:inherit;background:none;border:0;padding:0;font:inherit}button:focus-visible{outline:2px solid white;outline-offset:4px}\nnav{bottom:3%;height:6%;justify-content:space-between}\nnav:before,aside{position:absolute;content:'';height:1px;top:12px;left:0;right:0;background:#f1f6ff42}\naside{background:#ffbb73;transform-origin:left;transform:scaleX(0)}\nnav button{position:relative;padding-top:24px;min-height:44px;color:#a0adbd;font-size:clamp(12px,.96vw,18px);transition:color .2s;white-space:nowrap}\nnav button:before{content:'';position:absolute;top:9px;left:calc(50% - 3px);width:7px;height:7px;border-radius:50%;background:#8596a9;box-shadow:0 0 0 4px #060c14}\nnav button:first-of-type:before{left:0}nav button:last-child:before{left:auto;right:0}\nnav [aria-current=true],nav button:hover{color:#fff}nav .visited:before{background:var(--gold)}nav [aria-current=true]:before{box-shadow:0 0 0 4px #35291f,0 0 14px #ff9e5e77;background:var(--gold)}\n#legend{top:13%;gap:22px;transition:opacity .32s;opacity:0}#legend span:before{content:'';display:inline-block;width:22px;height:2px;vertical-align:middle;background:var(--l);margin-right:8px}\n#marker{position:absolute;width:9px;height:9px;margin:-4.5px;border-radius:100%;background:#fff4d4;box-shadow:0 0 0 4px #ffbb5d46,0 0 14px 4px #f7923466;opacity:0;pointer-events:none}\n#loader{position:absolute;inset:0;display:grid;place-items:center;background:#050910;transition:opacity .45s;font:14px var(--mono);color:#d6e2ed}\n#loader.done{opacity:0;pointer-events:none}\n#notes{background:#080b10;padding:70px max(6vw,(100vw - 1000px)/2) 90px;color:#b9c4d0}\n#notes h2{color:white;font-size:clamp(28px,3.4vw,48px);font-weight:450;letter-spacing:-.04em;margin:14px 0 28px}\n#notes p{max-width:75ch;line-height:1.7}#notes b{color:white;font-weight:500}\n#notes button{margin-top:25px;color:#ffbd79}\n@media(min-aspect-ratio:1/1){#frame.wide #copy{max-width:32%;bottom:33%}#frame.wide h1{font-size:clamp(37px,4.25vw,90px)}}\n@media(max-aspect-ratio:1/1),(max-width:700px){\n#frame{--x:5vw}.brand{font-size:15px;gap:7px}.brand svg{width:32px}.brand span,.hint{display:none}.clock{font-size:11px;gap:6px}header{top:3.4%}\n#copy{bottom:27%;max-width:90%;right:var(--x)}h1,#frame.wide h1{font-size:clamp(34px,8.8vw,63px);margin:10px 0 9px}\n#copy p{font-size:clamp(14px,3.6vw,20px);max-width:32em}.eyebrow{font-size:10px}\n.data{bottom:14.6%;justify-content:space-between;gap:6px}.data small{font-size:clamp(9px,2.4vw,14px);letter-spacing:0}.data strong{font-size:clamp(16px,4.6vw,30px)}.data em{font-size:.62em;margin-left:2px}\nnav{height:48px;bottom:3%}nav button{font-size:clamp(10px,2.9vw,16px)}#legend{top:11%;gap:15px;font-size:10px}#legend span:before{width:14px;margin-right:5px}\n#shade{background:linear-gradient(0deg,#02060d 1%,#02060dba 35%,transparent 63%,transparent 85%,#0103066b)}\n}\n@media(max-height:600px){header{top:2%}.hint,.brand span{display:none}#legend{top:15%;font-size:10px}#copy{bottom:31%}#copy p{font-size:13px}h1,#frame.wide h1{font-size:32px;margin:7px 0}nav{bottom:2%;height:44px}.data{bottom:16%;gap:5vw}.data small{font-size:9px}.data strong{font-size:18px}}\n#journey{height:1680svh}html{overscroll-behavior-y:none}\n#frame{height:100dvh}\n#shade{background:linear-gradient(0deg,#02050bf5,rgba(2,6,14,.69) 16%,transparent 49%,transparent 80%,#01040b66),linear-gradient(70deg,#010610d9,transparent 63%),radial-gradient(ellipse 43% 49% at 9% 65%,#030912b3,transparent)}\n#copy{bottom:27%;max-width:40%}\n#copy p{max-width:26em}h1{font-size:clamp(37px,4.55vw,94px);font-weight:350}\n#copy p,.data{text-shadow:0 1px 12px #0006}\n.data{right:auto;gap:0;font-variant-numeric:tabular-nums}\n.data>div{width:clamp(138px,14vw,264px)}\n#note{position:absolute;bottom:13.4%;right:var(--x);text-align:right;font:clamp(11px,.85vw,16px)/1.55 var(--mono);color:#c5d0de}\n#play{background:#090f178a;border:1px solid #ffffff50;display:flex;align-items:center;justify-content:center;gap:10px;width:100px;height:40px;border-radius:24px;color:#fff}\n#play:hover{border-color:var(--gold)}\n#play i{width:0;height:0;border:5px solid transparent;border-right:0;border-left:8px solid var(--gold)}\n#play.active i{width:8px;height:11px;border:solid var(--gold);border-width:0 2px}\n.clock{gap:24px}.clock time{font-variant-numeric:tabular-nums;text-shadow:0 1px 6px #000}\nnav [aria-current=true]:before{box-shadow:0 0 0 4px #30241a}\n@media(max-aspect-ratio:1/1){\n#frame{--x:5.6vw}.brand span{display:none}\n#shade{background:linear-gradient(0deg,#02060d 1%,#02060dcf 39%,transparent 65%,transparent 85%,#01030688)}\n#copy{bottom:30%;max-width:90%}h1{font-size:clamp(30px,8.5vw,54px);margin:8px 0}\n#copy p{max-width:31em;line-height:1.4}\n.data{bottom:19%;right:var(--x);justify-content:space-between}.data>div{width:auto;min-width:26%}\n#note{bottom:11%;text-align:left;left:var(--x);font-size:clamp(9px,2.45vw,13px)}\n.clock{gap:10px}#play{width:80px;height:38px;gap:7px}\nnav{bottom:2%}.data small{font-size:clamp(9px,2.52vw,14px)}\n}\n@media(max-height:700px) and (orientation:portrait){\n#copy{bottom:32%}#copy p{font-size:13px}.data{bottom:21%}#note{bottom:12%;line-height:1.25}nav{bottom:1%}}\n@media(max-height:540px) and (orientation:landscape){\n#copy{bottom:33%;max-width:43%}#copy p{font-size:12px;line-height:1.28}h1{font-size:27px}\n.data{bottom:16%}.data>div{width:17vw}#note{font-size:9px;bottom:16%}\nnav{bottom:1%}nav button{font-size:11px}.clock{gap:11px}#play{width:83px;height:32px}}\n@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n#frame{--x:clamp(24px,5vw,120px)}\n#frame[data-intro] #copy{bottom:30%}\n@media(max-aspect-ratio:1/1){#frame{--x:5.5vw}nav button{font-size:clamp(10px,2.8vw,15px)}}\n@media(max-width:355px){#note{font-size:8px}.data small{font-size:8px}}\n\n#more{position:absolute;right:var(--x);bottom:19%;font:13px var(--mono);color:var(--gold);padding:10px 0;z-index:1;text-shadow:0 1px 5px #000}\n#more:hover,#more:focus-visible{color:white}\n@media(max-aspect-ratio:1/1){\n #more{bottom:10%;font-size:0;min-height:42px}#more:after{content:'Record \u2193';font:12px var(--mono)}\n #note{right:28%;font-size:clamp(8px,2.32vw,13px)}\n}\n@media(max-height:570px) and (orientation:landscape){#more{font-size:11px;bottom:22%}}\n</style><div id=\"journey\"><section id=\"frame\" aria-label=\"Legion 1 mission\">\n<button id=\"more\">Engineering record \u2193</button><canvas aria-label=\"Interactive 3D replay of the attitude maneuver and illustrative aircraft view\"></canvas><div id=\"shade\"></div>\n<header><div class=\"brand\"><svg viewBox=\"0 0 48 40\" fill=\"none\"><circle cx=\"23\" cy=\"20\" r=\"11\" stroke=\"white\" stroke-width=\"1.6\"/><ellipse cx=\"23\" cy=\"20\" rx=\"23\" ry=\"7\" transform=\"rotate(-34 23 20)\" stroke=\"white\" stroke-width=\"1.6\"/><circle cx=\"39\" cy=\"7\" r=\"3.5\" fill=\"#ffbd79\"/></svg>Legion 1<span>Satellite Attitude Control</span></div><div class=\"clock\"><time></time><button id=\"play\" aria-label=\"Play preview\"><i></i><span>Play</span></button></div></header>\n<div id=\"copy\"><div class=\"eyebrow\" id=\"phase\"></div><h1></h1><p></p></div>\n<div class=\"data\"><div><small></small><strong><span></span><em></em></strong></div><div><small></small><strong><span></span><em></em></strong></div><div><small></small><strong><span></span><em></em></strong></div></div>\n<div id=\"note\">MATLAB replay \u00b7 Illustrative camera &amp; scale<br>Variable time compression</div>\n<nav aria-label=\"Mission phases\"><aside></aside><button>Earth</button><button>Fleet</button><button>Approach</button><button>Slew</button><button>Observe</button><button>Track</button></nav>\n<div id=\"loader\">Preparing the maneuver\u2026</div></section></div>"
const record=document.createElement('div')
record.id='legion-record'
document.getElementById('overview').after(record)
const notes=record.attachShadow({mode:'open'})
notes.innerHTML="<style>\n*{box-sizing:border-box}:host{display:block;margin:0;background:#03060b;color:#f6f8fc;font:16px/1.4 'Segoe UI',Arial,sans-serif}\n#journey{height:830vh;height:830svh}\n#frame{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden;isolation:isolate;--x:clamp(28px,5.1vw,120px);--gold:#ffbd79;--mono:'Consolas','Courier New',monospace}\ncanvas,#shade{position:absolute;inset:0;width:100%;height:100%;z-index:-2}\n#shade{z-index:-1;pointer-events:none;background:linear-gradient(0deg,#02050be8,rgba(2,5,11,.64) 14%,transparent 38%,transparent 84%,#01040b44),radial-gradient(ellipse 53% 44% at 9% 67%,#00040acc,transparent),linear-gradient(55deg,#01040a99 5%,transparent 53%)}\nheader,.data,nav,#copy,.hint,#legend{position:absolute;left:var(--x);right:var(--x)}\nheader,.brand,.clock,nav,.data,.hint,#legend{display:flex;align-items:center}\nheader{top:5.3%;justify-content:space-between;color:#f3f7fc}\n.brand{font-size:clamp(15px,1.3vw,21px);font-weight:600;gap:13px;letter-spacing:.025em}\n.brand svg{width:42px;height:36px}.brand span{opacity:.74;font-weight:400;font-size:.78em;letter-spacing:.05em;border-left:1px solid #ffffff45;padding-left:16px;margin-left:5px}\n.clock{font:13px var(--mono);letter-spacing:.04em;gap:12px}.clock b{color:var(--gold);font-weight:400}\n#copy{bottom:27%;right:auto;max-width:min(44%,640px);pointer-events:none}\n.eyebrow{color:var(--gold);font:600 clamp(11px,.85vw,15px) var(--mono);text-transform:uppercase;letter-spacing:.14em;display:flex;gap:13px;align-items:center}\n.eyebrow:before{content:'';width:31px;height:1px;background:currentColor}\nh1{font-size:clamp(44px,4.9vw,98px);line-height:1.04;font-weight:450;letter-spacing:-.056em;margin:16px 0}\n#copy p{margin:0;max-width:28em;color:#d8e2ed;font-size:clamp(15px,1.19vw,23px);line-height:1.52;text-wrap:pretty;text-shadow:0 1px 9px #000}\n.data{bottom:13%;gap:clamp(30px,5vw,100px);font-variant-numeric:tabular-nums}\n.data small,.hint,#legend{font:clamp(11px,.87vw,16px) var(--mono);color:#b8c6d5}\n.data small{display:block;margin-bottom:4px;letter-spacing:.07em;text-transform:uppercase}\n.data strong{font-size:clamp(23px,1.92vw,40px);font-weight:450;letter-spacing:-.035em}.data em{margin-left:6px;font-style:normal;font-size:.63em;color:#c6d1de;letter-spacing:0}\n.hint{right:0;left:auto;gap:10px;color:#d1d7df}.hint svg{width:14px;height:19px}\nbutton{appearance:none;cursor:pointer;color:inherit;background:none;border:0;padding:0;font:inherit}button:focus-visible{outline:2px solid white;outline-offset:4px}\nnav{bottom:3%;height:6%;justify-content:space-between}\nnav:before,aside{position:absolute;content:'';height:1px;top:12px;left:0;right:0;background:#f1f6ff42}\naside{background:#ffbb73;transform-origin:left;transform:scaleX(0)}\nnav button{position:relative;padding-top:24px;min-height:44px;color:#a0adbd;font-size:clamp(12px,.96vw,18px);transition:color .2s;white-space:nowrap}\nnav button:before{content:'';position:absolute;top:9px;left:calc(50% - 3px);width:7px;height:7px;border-radius:50%;background:#8596a9;box-shadow:0 0 0 4px #060c14}\nnav button:first-of-type:before{left:0}nav button:last-child:before{left:auto;right:0}\nnav [aria-current=true],nav button:hover{color:#fff}nav .visited:before{background:var(--gold)}nav [aria-current=true]:before{box-shadow:0 0 0 4px #35291f,0 0 14px #ff9e5e77;background:var(--gold)}\n#legend{top:13%;gap:22px;transition:opacity .32s;opacity:0}#legend span:before{content:'';display:inline-block;width:22px;height:2px;vertical-align:middle;background:var(--l);margin-right:8px}\n#marker{position:absolute;width:9px;height:9px;margin:-4.5px;border-radius:100%;background:#fff4d4;box-shadow:0 0 0 4px #ffbb5d46,0 0 14px 4px #f7923466;opacity:0;pointer-events:none}\n#loader{position:absolute;inset:0;display:grid;place-items:center;background:#050910;transition:opacity .45s;font:14px var(--mono);color:#d6e2ed}\n#loader.done{opacity:0;pointer-events:none}\n#notes{background:#080b10;padding:70px max(6vw,(100vw - 1000px)/2) 90px;color:#b9c4d0}\n#notes h2{color:white;font-size:clamp(28px,3.4vw,48px);font-weight:450;letter-spacing:-.04em;margin:14px 0 28px}\n#notes p{max-width:75ch;line-height:1.7}#notes b{color:white;font-weight:500}\n#notes button{margin-top:25px;color:#ffbd79}\n@media(min-aspect-ratio:1/1){#frame.wide #copy{max-width:32%;bottom:33%}#frame.wide h1{font-size:clamp(37px,4.25vw,90px)}}\n@media(max-aspect-ratio:1/1),(max-width:700px){\n#frame{--x:5vw}.brand{font-size:15px;gap:7px}.brand svg{width:32px}.brand span,.hint{display:none}.clock{font-size:11px;gap:6px}header{top:3.4%}\n#copy{bottom:27%;max-width:90%;right:var(--x)}h1,#frame.wide h1{font-size:clamp(34px,8.8vw,63px);margin:10px 0 9px}\n#copy p{font-size:clamp(14px,3.6vw,20px);max-width:32em}.eyebrow{font-size:10px}\n.data{bottom:14.6%;justify-content:space-between;gap:6px}.data small{font-size:clamp(9px,2.4vw,14px);letter-spacing:0}.data strong{font-size:clamp(16px,4.6vw,30px)}.data em{font-size:.62em;margin-left:2px}\nnav{height:48px;bottom:3%}nav button{font-size:clamp(10px,2.9vw,16px)}#legend{top:11%;gap:15px;font-size:10px}#legend span:before{width:14px;margin-right:5px}\n#shade{background:linear-gradient(0deg,#02060d 1%,#02060dba 35%,transparent 63%,transparent 85%,#0103066b)}\n}\n@media(max-height:600px){header{top:2%}.hint,.brand span{display:none}#legend{top:15%;font-size:10px}#copy{bottom:31%}#copy p{font-size:13px}h1,#frame.wide h1{font-size:32px;margin:7px 0}nav{bottom:2%;height:44px}.data{bottom:16%;gap:5vw}.data small{font-size:9px}.data strong{font-size:18px}}\n#journey{height:1680svh}html{overscroll-behavior-y:none}\n#frame{height:100dvh}\n#shade{background:linear-gradient(0deg,#02050bf5,rgba(2,6,14,.69) 16%,transparent 49%,transparent 80%,#01040b66),linear-gradient(70deg,#010610d9,transparent 63%),radial-gradient(ellipse 43% 49% at 9% 65%,#030912b3,transparent)}\n#copy{bottom:27%;max-width:40%}\n#copy p{max-width:26em}h1{font-size:clamp(37px,4.55vw,94px);font-weight:350}\n#copy p,.data{text-shadow:0 1px 12px #0006}\n.data{right:auto;gap:0;font-variant-numeric:tabular-nums}\n.data>div{width:clamp(138px,14vw,264px)}\n#note{position:absolute;bottom:13.4%;right:var(--x);text-align:right;font:clamp(11px,.85vw,16px)/1.55 var(--mono);color:#c5d0de}\n#play{background:#090f178a;border:1px solid #ffffff50;display:flex;align-items:center;justify-content:center;gap:10px;width:100px;height:40px;border-radius:24px;color:#fff}\n#play:hover{border-color:var(--gold)}\n#play i{width:0;height:0;border:5px solid transparent;border-right:0;border-left:8px solid var(--gold)}\n#play.active i{width:8px;height:11px;border:solid var(--gold);border-width:0 2px}\n.clock{gap:24px}.clock time{font-variant-numeric:tabular-nums;text-shadow:0 1px 6px #000}\nnav [aria-current=true]:before{box-shadow:0 0 0 4px #30241a}\n@media(max-aspect-ratio:1/1){\n#frame{--x:5.6vw}.brand span{display:none}\n#shade{background:linear-gradient(0deg,#02060d 1%,#02060dcf 39%,transparent 65%,transparent 85%,#01030688)}\n#copy{bottom:30%;max-width:90%}h1{font-size:clamp(30px,8.5vw,54px);margin:8px 0}\n#copy p{max-width:31em;line-height:1.4}\n.data{bottom:19%;right:var(--x);justify-content:space-between}.data>div{width:auto;min-width:26%}\n#note{bottom:11%;text-align:left;left:var(--x);font-size:clamp(9px,2.45vw,13px)}\n.clock{gap:10px}#play{width:80px;height:38px;gap:7px}\nnav{bottom:2%}.data small{font-size:clamp(9px,2.52vw,14px)}\n}\n@media(max-height:700px) and (orientation:portrait){\n#copy{bottom:32%}#copy p{font-size:13px}.data{bottom:21%}#note{bottom:12%;line-height:1.25}nav{bottom:1%}}\n@media(max-height:540px) and (orientation:landscape){\n#copy{bottom:33%;max-width:43%}#copy p{font-size:12px;line-height:1.28}h1{font-size:27px}\n.data{bottom:16%}.data>div{width:17vw}#note{font-size:9px;bottom:16%}\nnav{bottom:1%}nav button{font-size:11px}.clock{gap:11px}#play{width:83px;height:32px}}\n@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n#frame{--x:clamp(24px,5vw,120px)}\n#frame[data-intro] #copy{bottom:30%}\n@media(max-aspect-ratio:1/1){#frame{--x:5.5vw}nav button{font-size:clamp(10px,2.8vw,15px)}}\n@media(max-width:355px){#note{font-size:8px}.data small{font-size:8px}}\n\n#more{position:absolute;right:var(--x);bottom:19%;font:13px var(--mono);color:var(--gold);padding:10px 0;z-index:1;text-shadow:0 1px 5px #000}\n#more:hover,#more:focus-visible{color:white}\n@media(max-aspect-ratio:1/1){\n #more{bottom:10%;font-size:0;min-height:42px}#more:after{content:'Record \u2193';font:12px var(--mono)}\n #note{right:28%;font-size:clamp(8px,2.32vw,13px)}\n}\n@media(max-height:570px) and (orientation:landscape){#more{font-size:11px;bottom:22%}}\n#frame{--x:clamp(20px,5vw,110px)}\n#shade{background:linear-gradient(0deg,#02050bfa,#02050b91 19%,transparent 42%),linear-gradient(90deg,#02060de6,#030915b3 30%,transparent 56%),linear-gradient(180deg,#010511a6,transparent 21%)}\n#copy{bottom:31%;max-width:36%}#copy p{font-size:clamp(16px,1.26vw,24px);line-height:1.5;color:#cad8e8}\n#copy h1{font-family:'Segoe UI Light','Segoe UI',Arial,sans-serif;font-size:min(4.55vw,7.3svh);line-height:1.04;letter-spacing:-.046em;font-weight:300}\n#phase{white-space:pre;letter-spacing:.105em}\n#legend,#tracking,.pin,#mode,.foot{pointer-events:none}\n.pin{position:absolute;left:0;top:0;background:#030913a8;color:#ffcd91;padding:4px 7px;white-space:nowrap;font:12px var(--mono);border-radius:3px}\n#tracking{position:absolute;top:13%;left:var(--x);color:#dceafa;font:13px var(--mono);display:flex;gap:22px;align-items:center}\n#tracking b{color:var(--gold);font-weight:500}\n#ret,#cross{position:absolute;transform:translate(-50%,-50%);pointer-events:none}\n#ret{width:min(45vw,47vh);height:min(27vw,27vh);--c:#e6f5ffb8;--a:linear-gradient(var(--c),var(--c));background:var(--a) left top,var(--a) left top,var(--a) right top,var(--a) right top,var(--a) left bottom,var(--a) left bottom,var(--a) right bottom,var(--a) right bottom;background-repeat:no-repeat;background-size:19px 1px,1px 19px,19px 1px,1px 19px,19px 1px,1px 19px,19px 1px,1px 19px}\n#ret.valid{--c:#ffbe71}#cross{width:20px;height:20px;background:linear-gradient(#ffbc68,#ffbc68) center/100% 1.5px no-repeat,linear-gradient(#ffbc68,#ffbc68) center/1.5px 100% no-repeat;filter:drop-shadow(0 0 2px #191506)}\n.data{gap:4vw;bottom:14.5%}.data strong{letter-spacing:-.026em}\n.hint{display:block;text-align:right;max-width:35%;font-size:13px}.hint small{color:#adbdd0;display:block;margin-top:7px;letter-spacing:.01em}\n.clock b{margin-right:.7em}.brand a{color:inherit;text-decoration:none}.brand span{color:#cad5e4}\n.mobile-note{display:none}#loader{z-index:10}#loader.done{visibility:hidden}\n#notes{background:#070d16;--gold:#ffbd79;--mono:Consolas,monospace;color:#c5d1df;padding:86px max(5vw,(100% - 1080px)/2)}\n#notes h2{letter-spacing:-.04em;font-weight:350;line-height:1.15}#notes h3{color:white;font-weight:500;font-size:22px;margin:0 0 14px}\n#notes p{margin:.6em 0;max-width:70ch}#notes section{border-top:1px solid #263346;margin-top:56px;padding-top:46px}\n.cols{display:grid;grid-template-columns:1fr 1fr;gap:38px}\n#notes .eyebrow{margin-bottom:20px}\n#notes a{color:#c6d5e6}#notes .sub{font:14px/1.6 var(--mono);color:#9bacbf}\n#notes button{min-height:44px;margin:0;padding:8px 12px;border:1px solid #3d506a;font-size:14px;color:#ccd6e5}\n#notes .tabs{display:flex;flex-wrap:wrap;gap:7px;margin:28px 0}\n#notes [aria-selected=true],#notes button:hover{color:#ffcc95;background:#f5b86a0d;border-color:var(--gold)}\n#notes canvas{position:relative;z-index:auto;width:100%;height:350px;display:block}\n#notes #again{margin-top:36px}#notes ol{padding:0;list-style:none}#notes li{display:grid;grid-template-columns:120px auto;padding:14px 0;border-bottom:1px solid #243045}#notes time{font:16px var(--mono);color:var(--gold)}\n.timeline{margin:34px 0 24px}.scale{height:7px;position:relative;background:linear-gradient(90deg,#608bc0 47.19%,#92d5ff 47.19% 50.654%,var(--gold) 50.654% 99.923%,#fff 99.923%);margin:14px 4px}\n.scale>*{width:10px;height:10px;background:#e5f3ff;position:absolute;top:50%;border-radius:50%;transform:translate(-50%,-50%);box-shadow:0 0 0 2px #070d16}\n.scale i{left:0}.scale b{left:47.19%;height:14px;width:1px;box-shadow:none}.scale em{left:50.654%}.scale u{left:100%}\n.tlabels{font:clamp(12px,1.05vw,16px) var(--mono);display:flex;justify-content:space-between;color:#e4ecf5}\n.timeline figcaption{margin-top:16px;color:#9eb2c5;font-size:14px}\n#notes summary{cursor:pointer;padding:20px 0;color:#ffcb8f}#notes img{width:100%}\n#keys,#readout{display:flex;flex-wrap:wrap;gap:8px 23px;margin:22px 0 0;font:14px/1.5 var(--mono)}\n#chart{cursor:crosshair;touch-action:pan-y}\n#sample{width:100%;accent-color:#ffbd79}\n#readout{padding:16px;background:#101c29;margin-top:16px}\n#notes #readout b{color:white}\n#record{bottom:10%}\n#role{margin-top:8px;color:#c5d5e3;font-size:12px;line-height:1.4;letter-spacing:.02em}\n#frame:not([data-phase=\"0\"]) #role{display:none}\n#frame[data-phase=\"3\"] #shade{background:linear-gradient(0deg,#02050bf7,#03060b8a 18%,transparent 41%),linear-gradient(90deg,#030711ed,#030811b3 31%,transparent 61%),linear-gradient(#020511a6,transparent 22%)}\n#frame[data-phase=\"3\"] .clock{background:#0209169e;padding:6px 10px}\n#frame[data-phase=\"3\"] #ret{filter:drop-shadow(0 1px 2px #010712)}\n#frame[data-phase=\"0\"] .data{bottom:14.3%}\n#record{position:absolute;right:var(--x);bottom:14%;color:#dbe8f4;font:12px var(--mono);text-decoration:none;z-index:1}\n@media(max-aspect-ratio:1/1),(max-width:700px){\n.mobile-note{display:block;position:absolute;left:var(--x);bottom:11.5%;font:clamp(9px,2.42vw,12px)/1.25 var(--mono);color:#b5c3d2}#frame{--x:5.1vw}#copy{bottom:27%;max-width:91%}#copy p{font-size:clamp(14px,3.52vw,19px);line-height:1.43}#copy h1{font-size:clamp(31px,8.8vw,58px)}\n#shade{background:linear-gradient(0deg,#02050b 0,#030710d9 31%,transparent 61%,#01040777)}\n#role{font-size:11px;margin-top:5px}#phase{font-size:10px}#frame[data-phase='3'] #shade{background:linear-gradient(0deg,#02050bf7,#03060bd9 31%,transparent 58%,#010713d9)}#frame[data-phase='3'] .clock{padding:0}#record{top:7.8%;bottom:auto}#ret{width:77vw;height:42vw}\n#tracking,#legend{top:10%;font-size:10px;gap:10px}\n.data{gap:6px;bottom:15%}.data small{font-size:clamp(9px,2.42vw,13px)}\n#mode{font-size:10px;margin:0}.clock{gap:5px;font-size:10px}header .brand{font-size:14px}\n.hint{display:none}#record{top:7.6%;bottom:auto;font-size:10px}\nnav button{font-size:clamp(10px,2.9vw,16px)}\n#notes{padding-top:48px}.cols{grid-template-columns:1fr;gap:20px}#notes li{grid-template-columns:85px auto}\n}\n@media(max-height:580px) and (min-aspect-ratio:1/1){#copy{bottom:32%;max-width:41%}#copy p{font-size:13px}#copy h1{font-size:30px}.data{bottom:16%}.data strong{font-size:16px}.hint{display:none}nav{bottom:3%;height:10%}}\n@media(prefers-reduced-motion:reduce){#journey{height:auto}}\n\n:host{background:transparent}\n#notes{background:transparent;padding:42px 0 0;margin-top:42px;border-top:1px solid #333;overflow-wrap:anywhere}\n#notes h2{font-size:clamp(26px,3vw,38px)}\n#notes p{line-height:1.63}\n#notes .eyebrow{line-height:1.6}\n#notes #chart{max-width:100%}\n</style><article id=\"notes\">\n<div class=\"eyebrow\">Flight software &nbsp; / &nbsp; Florida Tech \u00b7 AEE 4807</div>\n<h2>Engineering record</h2>\n<p><b>Akilesh Yelchuru \u00b7 MATLAB development and integration</b><br>Team JAMBR \u00b7 Space Vehicle Control \u00b7 Fall 2026</p>\n<p>Could a satellite point at a moving aircraft long enough to take a picture and get it to a ground station? I integrated the flight path, attitude controller and communication model to test that sequence on a common clock.</p>\n<p class=\"sub\">Simulation replay \u00b7 Camera motion, apparent object sizes, lighting and time compression are illustrative. The aircraft close-up follows the target for clarity. It is not imagery from the spacecraft.</p>\n<section><div class=\"eyebrow\">01 &nbsp; / &nbsp; Mission architecture</div>\n<h2>Predict the crossing, then turn</h2>\n<div class=\"cols\"><div><h3>Find a usable view</h3>\n<p>Six spacecraft follow two-line orbital elements propagated in MATLAB. The Airbus Beluga flies a waypoint route from Hamburg to Hawarden. A 21-day search tested departures every five minutes. The simulation then sampled the selected flight every two seconds.</p>\n<p>The image logic requires a moving aircraft, an unobstructed line of sight, a view zenith angle at or below 20\u00b0 and a solar zenith angle at or below 40\u00b0. The boresight must be within 0.5\u00b0 of the aircraft, with body rate at or below 0.5\u00b0/s, apparent target rate at or below 1\u00b0/s and valid wheel states.</p></div>\n<div><h3>Command the body +Z axis</h3>\n<p>In Sun-pointing mode the spacecraft aligns with the modeled Sun direction. Six minutes before the first crossing, the commanded direction switches to the predicted line of sight at that crossing. In tracking mode it updates with the moving aircraft.</p>\n<p>The feedback loop uses the simulated attitude directly. A scalar-last unit quaternion represents the body orientation. A proportional\u2013derivative controller converts quaternion error and body rate into wheel torques. MATLAB\u2019s ode45 integrates four quaternion components, three angular rates and three wheel speeds. The simulation omits sensor noise and disturbance torques.</p></div></div>\n</section>\n<section><div class=\"eyebrow\">02 &nbsp; / &nbsp; MATLAB telemetry</div><h2>One valid sample out of 24</h2>\n<p>Predictive pointing reduced the reported slew-end error from 29.0958\u00b0 to 0.1598\u00b0. At 11:42:44 UTC, the boresight came within 0.0086\u00b0 of the aircraft. The target moved at an average of 0.83\u00b0/s across the window, faster than the permitted imaging body rate at every sample. By the final visible sample, the error reached 30.16\u00b0.</p>\n<div class=\"tabs\" role=\"group\" aria-label=\"Choose a telemetry plot\"></div>\n<h3 id=\"plotTitle\"></h3><p id=\"plotDesc\"></p>\n<div id=\"keys\"></div><canvas id=\"chart\" aria-label=\"Telemetry versus modeled UTC\"></canvas>\n<input id=\"sample\" type=\"range\" step=\"1\" aria-label=\"Inspect a simulation sample\">\n<output id=\"readout\" for=\"sample\"></output>\n<p class=\"sub\">Drag across the plot or use the slider for exact sample values. Lines join two-second samples. The vertical amber marker identifies the single valid image flag.</p>\n<details><summary>Original project figure \u00b7 tracking and wheel limits</summary><img loading=\"lazy\" src=\"native/legion/source.webp\" alt=\"JAMBR slide 11 comparing the original and predictive slew results, with boresight, rate and photo-flag plots.\"></details>\n</section>\n<section><div class=\"eyebrow\">03 &nbsp; / &nbsp; Mission events \u00b7 18 June 2027</div><h2>From acquisition to Svalbard</h2>\n<figure class=\"timeline\" aria-label=\"Time from departure to estimated delivery. First slew begins at 4904 seconds, image acquisition at 5264 seconds and Svalbard contact at 10384 seconds.\">\n<div class=\"tlabels\"><span>Departure</span><span>Image flag</span><span>Delivery</span></div>\n<div class=\"scale\"><i></i><b></b><em></em><u></u></div>\n<div class=\"tlabels\"><span>10:15:00</span><span>11:42:44</span><span>13:08:12</span></div>\n<figcaption>Modeled UTC \u00b7 Flight and observation in blue, onboard storage in amber. The final eight seconds occupy less than one pixel at this scale.</figcaption></figure>\n<ol><li><time>10:15:00</time>Aircraft departs Hamburg.</li>\n<li><time>11:36:44</time>Legion 1 commands the predicted crossing direction.</li>\n<li><time>11:42:44</time>Tracking starts. One sample passes the image checks. The model stores an image flag.</li>\n<li><time>11:43:30</time>Last visible sample. The controller continues tracking until 11:44:00.</li>\n<li><time>13:08:04</time>First modeled direct downlink opportunity to Svalbard.</li>\n<li><time>13:08:12</time>Estimated delivery after an eight-second contact hold and signal travel time.</li></ol>\n<p>All times are UTC. The routing logic checks direct access first, then up to two inter-satellite hops. Relays added zero percentage points of access during the simulated flight. A separate 24-hour search at ten-second intervals found the direct contact. Estimated latency was 5,128 seconds, about 85.5 minutes.</p>\n</section>\n<section><div class=\"eyebrow\">04 &nbsp; / &nbsp; Verification</div><h2>What the simulation established</h2>\n<div class=\"cols\"><div><h3>Controller and wheel limits</h3><p>All nine internal checks passed. Independent boresight and image-flag checks agreed with the baseline. Each provisional wheel was limited to 0.5 N\u00b7m and 90.44 N\u00b7m\u00b7s. Torque reached its limit. Peak wheel momentum was 17.38 N\u00b7m\u00b7s. The feedforward trial produced zero valid samples, so the baseline controller was retained.</p></div>\n<div><h3>Limits of the evidence</h3><p>One accepted sample cannot establish a continuous two-second exposure. No camera image or RF packet was transmitted. The model extrapolates July 2026 orbital elements to June 2027. The station locations, antenna alignment, link budget and uninterrupted transfer assumptions need external validation.</p></div></div>\n<h3 style=\"margin-top:36px\">My contribution</h3><p>I developed and integrated the MATLAB simulation, including frame transformations, attitude dynamics, predictive slewing, actuator checks, aircraft geometry, communication routing and verification exports. The mission design and presentation were team work.</p>\n<p class=\"sub\">Sources \u00b7 AEE4807 Final Standalone Mission, replayed at its original cadence. JAMBR feedback presentation, slides 8\u201315. Legion and Beluga geometry from the project\u2019s existing visualization assets. Earth and cloud imagery adapted from <a href=\"https://www.solarsystemscope.com/textures/\">Solar System Scope</a> under <a href=\"https://creativecommons.org/licenses/by/4.0/\">CC BY 4.0</a>.</p>\n<button id=\"again\">\u2191 Return to constellation</button>\n</section></article>"
const article=document.querySelector('main')
const again=notes.querySelector('#again')
function showRecord(){
 article.querySelector('a').focus({preventScroll:true})
 article.scrollIntoView({behavior:'instant'})
}
let overview=showRecord
scope.querySelector('#more').onclick=()=>overview()
again.onclick=()=>host.scrollIntoView({behavior:'instant'})
async function load(name){
 const r=await fetch(new URL(name,import.meta.url))
 if(!r.ok)throw Error(name+' '+r.status)
 return r.arrayBuffer()
}
const mission=load('./legion/mission.bin').then(b=>new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
function plots(states){
 const table=new Float32Array(states),$=s=>notes.querySelector(s),TAU=Math.PI*2
 const mix=(a,b,u)=>a+(b-a)*u,limit=x=>Math.max(0,Math.min(1,x))
 const clk=t=>new Date((36900+t)*1000).toISOString().slice(11,19)
// Chart values use the exported samples, independently of the animated camera.
const plotDefs=[
 ['Tracking error','Boresight error · degrees','The first tracking sample passes the 0.5° tolerance. The separating lines show why acquisition was brief.',[2629,2658],[0,35],['Error','Tolerance'],[36,()=>.5],'°',4],
 ['Quaternion','Attitude response · unit quaternion','The vector components and scalar part describe the simulated attitude during the predictive turn. The scalar is last.',[2442,2658],[-1,1],['qₓ','qᵧ','qᶻ','qₛ'],[24,25,26,27],'',4],
 ['Angular velocity','Body angular velocity · degrees per second','The three body-frame components and their magnitude during slew and tracking. The 0.5°/s gate applies to imaging.',[2442,2658],[-2,2],['ωₓ','ωᵧ','ωᶻ','Magnitude'],[46,47,48,37],'°/s',3],
 ['Tracking rates','Motion across the field of view · degrees per second','The target stays below the 1°/s target-rate gate, but above the 0.5°/s imaging body-rate cap throughout the crossing.',[2632,2655],[0,1],['Target','Body','Body cap'],[41,37,()=>.5],'°/s',3],
 ['Wheel momentum','Reaction wheel momentum · N·m·s','Individual wheel histories over the complete aircraft simulation. The largest absolute value is 17.38 N·m·s, below the 90.44 N·m·s limit.',[0,2707],[-20,20],['Wheel X','Wheel Y','Wheel Z'],[38,39,40],' N·m·s',3],
 ['Geometry','Acquisition geometry · degrees','View zenith and solar zenith at the aircraft. The two dashed lines mark the corresponding 20° and 40° gates.',[2624,2663],[0,50],['View zenith','Solar zenith','View cap','Solar cap'],[42,43,()=>20,()=>40],'°',2]
]
const graph=$('#chart'),ctx=graph.getContext('2d'),range=$('#sample'),tabs=$('.tabs')
const palette=['#80ceff','#f6bd7d','#80dfbc','#d1b0ff']
let plot=0,hoverIndex=2632,box
function renderGraph(){
 const [,,desc,[lo,hi],[y0,y1],names,fields,unit,precision]=plotDefs[plot]
 const w=graph.clientWidth,h=graph.clientHeight,ratio=Math.min(2,devicePixelRatio)
 graph.width=w*ratio;graph.height=h*ratio;ctx.scale(ratio,ratio)
 const left=w<550?39:57,right=w-16,top=24,bottom=h-41
 box={lo,hi,left,right}
 const X=i=>left+(i-lo)*(right-left)/(hi-lo),Y=y=>bottom-(y-y0)/(y1-y0)*(bottom-top)
 const val=(key,i)=>typeof key=='function'?key():table[i*56+key]
 function path(points,col,l=1,dash=[]){
  ctx.beginPath();ctx.setLineDash(dash);ctx.strokeStyle=col;ctx.lineWidth=l
  for(let j=0;j<points.length;j++){const [x,y]=points[j];if(j)ctx.lineTo(x,y);else ctx.moveTo(x,y)}
  ctx.stroke();ctx.setLineDash([])
 }
 ctx.font='13px Consolas, monospace';ctx.fillStyle='#a8bed0';ctx.textAlign='right'
 for(let i=0;i<=5;i++){
  const v=mix(y0,y1,i/5),y=Y(v);path([[left,y],[right,y]],'#29394b')
  ctx.fillText(Number(v.toFixed(2)),left-9,y+4)
 }
 const n=w<480?2:5
 for(let j=0;j<=n;j++){
  let i=Math.round(mix(lo,hi,j/n));ctx.textAlign=j===0?'left':j===n?'right':'center'
  ctx.fillText(clk(2*i),X(i),h-13)
 }
 path([[X(2632),top],[X(2632),bottom]],'#e9aa64',1.5,[4,4])
 fields.forEach((key,j)=>{
  const pts=[]
  for(let i=lo;i<=hi;i++)pts.push([X(i),Y(val(key,i))])
  path(pts,palette[j],typeof key==='function'?1.2:2,typeof key==='function'?[6,4]:[])
 })
 const x=X(hoverIndex)
 path([[x,top],[x,bottom]],'#e3eefa70')
 let html='<b>'+clk(hoverIndex*2)+' UTC</b>'
 fields.forEach((key,j)=>{
  const v=val(key,hoverIndex);ctx.fillStyle=palette[j];ctx.beginPath();ctx.arc(x,Y(v),4,0,TAU);ctx.fill()
  html+='<span style="color:'+palette[j]+'">'+names[j]+' '+v.toFixed(precision)+unit+'</span>'
 })
 $('#readout').innerHTML=html
}
function choose(i){
 plot=i;const [,title,desc,[lo,hi],,names]=plotDefs[plot]
 $('#plotTitle').textContent=title;$('#plotDesc').textContent=desc
 graph.setAttribute('aria-label',title+' versus UTC')
 $('#keys').innerHTML=names.map((n,j)=>'<span style="color:'+palette[j]+'">━ '+n+'</span>').join('')
 Array.from(tabs.children).forEach((b,j)=>b.setAttribute('aria-selected',String(i===j)))
 range.min=lo;range.max=hi;hoverIndex=2632;range.value=hoverIndex;renderGraph()
}
plotDefs.forEach(([name],i)=>{const b=document.createElement('button');b.textContent=name;b.onclick=()=>choose(i);tabs.append(b)})
range.oninput=()=>{hoverIndex=Number(range.value);renderGraph()}
function pointer(e){
 const {left,right,lo,hi}=box
 range.value=Math.round(mix(lo,hi,limit((e.clientX-graph.getBoundingClientRect().left-left)/(right-left))))
 range.oninput()
}
graph.onpointermove=e=>{if(e.buttons||e.pointerType==='mouse')pointer(e)}
graph.onpointerdown=pointer
choose(0);new ResizeObserver(()=>renderGraph()).observe(graph)

}
mission.then(plots).catch(error=>{console.error('Telemetry unavailable',error);notes.querySelector('#plotDesc').textContent='Telemetry could not load. The original tracking figure is available below.'})
async function mount(){
 const [T,landBytes,cloudBytes,motionBytes,busBytes,meshBytes,...maps]=await Promise.all([
  import('three'),load('./orbit/earth.webp'),load('./orbit/vapor.webp'),mission,load('./orbit/bus.bin'),load('./legion/hardware.bin'),
  ...['cells',0,1,2,3].map(n=>load('./legion/'+n+'.webp'))
 ])
 let data={land:landBytes,cloud:cloudBytes,states:motionBytes,bus:busBytes,hardware:meshBytes,images:maps}
// Reuse the orbital-transfer Earth, atmospheric limb, star field and spacecraft optics.
const $=s=>scope.querySelector(s),root=$('#frame'),story=$('#journey'),canvas=$('canvas'),loader=$('#loader'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
const pi=Math.PI,TAU=2*pi,rad=pi/180,R=6378.137,end=5
const limit=(x,min=0,max=1)=>Math.max(min,Math.min(max,x))
const mix=(a,b,t)=>a+(b-a)*t
function smooth(x){x=limit(x);return x*x*(3-2*x)}

const ease=(a,b,x)=>smooth((x-a)/(b-a)),v=(...q)=>new T.Vector3(...q)
const camera=new T.PerspectiveCamera(),scene=new T.Scene(),near=new T.Scene(),macro=new T.PerspectiveCamera()
const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance',alpha:false})
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.autoClear=false;renderer.setClearColor(0x02050b)
const bytes=s=>s
async function unzip(s){return new Response(new Blob([bytes(s)]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}
async function img(s){
 const url=URL.createObjectURL(new Blob([bytes(s)],{type:'image/webp'}))
 const tex=await new T.TextureLoader().loadAsync(url);URL.revokeObjectURL(url)
 tex.wrapT=tex.wrapS=T.RepeatWrapping;tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return tex
}
const [land,cloud,states,bus,hardware,...images]=await Promise.all([img(data.land),img(data.cloud),data.states,unzip(data.bus),unzip(data.hardware),...data.images.map(img)])
data=null
const sun=v(.40,.64,-.65).normalize(),earth=new T.Group();scene.add(earth)
const uniforms={aerial:{value:0},map0:{value:land},cloud:{value:cloud},light:{value:sun},rot:{value:0},farMix:{value:0}}
let sphereVS=`varying vec3 pos;
void main(){pos=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`
const surface=new T.ShaderMaterial({uniforms,vertexShader:sphereVS,fragmentShader:`
 varying vec3 pos;
 uniform sampler2D map0,cloud;uniform vec3 light;uniform float rot,farMix,aerial;
 vec2 coord(vec3 n){return vec2(atan(-n.z,n.x)/6.2831853+rot,.5+asin(n.y)/3.14159265);}
 void main(){
 vec3 n=normalize(pos),eye=normalize(cameraPosition-pos);
 float d=dot(n,light),mu=max(.0,dot(n,eye)),sun=smoothstep(-.115,.12,d);
 vec2 uv=coord(n);
 vec2 dx=dFdx(uv),dy=dFdy(uv);dx.x-=round(dx.x);dy.x-=round(dy.x);
 vec3 tex=textureGrad(map0,uv,dx,dy).rgb;
 float water=smoothstep(.025,.155,tex.b-tex.r);
 vec3 base=mix(pow(tex,vec3(1.09))*vec3(.99,1.02,1.10),vec3(.012,.082,.16)+tex*vec3(.16,.48,.68),water);
 float spec=pow(max(0.,dot(reflect(-light,n),eye)),48.)*water;
 vec2 wind=vec2(.0018,.0009);
 float c=textureGrad(cloud,uv,dx,dy).r,co=textureGrad(cloud,uv+wind,dx,dy).r;
 vec2 detail=(uv-vec2(.5))*5.+vec2(.17,.61);
 float micro=textureGrad(cloud,detail,5.*dx,5.*dy).r;
 float mi=textureGrad(cloud,(uv-vec2(.5))*22.+vec2(.66,.57),22.*dx,22.*dy).r;
 float influence=(1.-farMix);
 c=mix(c,c*.73+micro*.78+mi*.29,influence);
 co=mix(co,co*.7+textureGrad(cloud,detail+vec2(.0017,.0015),5.*dx,5.*dy).r*.98,influence);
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
 if(aerial>.5){
  vec2 local=mat2(.81,.59,-.59,.81)*vec2(uv.x*.60,uv.y);
  vec2 p=local*9.;
  float large=texture2D(cloud,p+vec2(.49,.08)).r;
  float wisps=texture2D(cloud,p*3.2+.15).r;
  float cirrus=texture2D(cloud,p*12.1+.58).r;
  vec3 air=mix(vec3(.09,.185,.285),vec3(.54,.63,.71),smoothstep(.0,.98,.64*large+.43*wisps+.32*cirrus));
  color=mix(color,air,.91);
 }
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

for(const t of images)t.colorSpace=T.SRGBColorSpace
const aircraft=new T.Group(),extra=new T.InterleavedBuffer(new Float32Array(hardware),8)
let idx=0
for(const [key,[size,file,props]] of Object.entries({"SmallSat_Tex": [18576, null, [[0.800000011920929, 0.800000011920929, 0.800000011920929, 1.0], 0.3799999952316284, 0.27000001072883606]], "BaseTexture": [65901, "textureImage_0.img", [[0.800000011920929, 0.800000011920929, 0.800000011920929, 1.0], 0.10000000149011612, 0.30000001192092896]], "Blades": [3024, "textureImage_0.img", [[0.800000011920929, 0.800000011920929, 0.800000011920929, 1.0], 0.6972479820251465, 0.2867310047149658]], "WingR": [19170, "textureImage_1.img", [[0.800000011920929, 0.800000011920929, 0.800000011920929, 1.0], 0.0, 0.5527859926223755]], "material_0": [12, null, [[1.0, 1.0, 1.0, 1.0], 0.0, 0.6000000238418579]], "BaseTextureMetallic": [5229, "textureImage_0.img", [[0.800000011920929, 0.800000011920929, 0.800000011920929, 1.0], 0.6788989901542664, 0.36012598872184753]], "Random": [2016, "textureImage_2.img", [[0.800000011920929, 0.800000011920929, 0.800000011920929, 1.0], 0.0, 0.5527859926223755]], "Glass": [834, null, [[0.2852446734905243, 0.3980344235897064, 1.0, 1.0], 1.0, 0.13330253958702087]], "WingL": [10080, "textureImage_3.img", [[0.800000011920929, 0.800000011920929, 0.800000011920929, 1.0], 0.0, 0.5527859926223755]]})){
 const geo=new T.BufferGeometry()
 for(const [name,n,k] of [['position',3,0],['normal',3,3],['uv',2,6]])geo.setAttribute(name,new T.InterleavedBufferAttribute(extra,n,k))
 geo.setDrawRange(idx,size);idx+=size
 const panel=key==='SmallSat_Tex'
 const tex=panel?images[0]:file?images[Number(file.split('_')[1][0])+1]:null
 const m=new T.MeshStandardMaterial({color:panel?0x92abca:key==='Glass'?0x254869:0xffffff,map:tex,side:T.DoubleSide,roughness:panel?.35:.46,metalness:panel?.39:.12})
 const part=new T.Mesh(geo,m);part.frustumCulled=false
 ;(panel?busGroup:aircraft).add(part)
}
near.add(aircraft)
busGroup.traverse(a=>{if(a.isMesh){a.castShadow=true;a.receiveShadow=true}})
const hemi=new T.HemisphereLight(0xe8f3ff,0x587398,.64);near.add(hemi)
for(const [tone,intensity,dir] of [[0xfff0d6,2.32,[-4,6,4]],[0xaacfff,2.14,[3,2,-5]],[0xb7d6ff,.82,[3,-3,4]]]){
 const lamp=new T.DirectionalLight(tone,intensity);lamp.position.set(...dir);near.add(lamp);if(tone===0xfff0d6){lamp.castShadow=true;lamp.shadow.mapSize.set(1024,1024);lamp.shadow.normalBias=.013;lamp.shadow.bias=-.0003;Object.assign(lamp.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.3,far:15});lamp.shadow.camera.updateProjectionMatrix()}
}
const table=new Float32Array(states),V=T.Vector3,Q=T.Quaternion
const frameX=new Q().setFromAxisAngle(v(1,0,0),-pi/2)
const pair=(t)=>{const late=t>=5414,k=late?(t-5414)/10:t/2,step=late?21:56
 let i=Math.min(Math.floor(k),late?497:2706),j=late?2708*56+(i-1)*21:i*56
 const a=late&&i===0?2707*56:j,b=j+step,f=limit(k-i)
 return c=>mix(table[a+c],table[b+c],f)
}
const pos=(r,i)=>v(r(i),r(i+2),-r(i+1)).divideScalar(R)
function attitude(t,col=24){
 const k=limit(t/2,0,2707),i=Math.min(Math.floor(k),2706),a=i*56+col
 return frameX.clone().multiply(new Q().fromArray(table,a).normalize().slerp(new Q().fromArray(table,a+56).normalize(),k-i))
}
const flight=t=>pair(Math.min(5414,t))
const gold=0xffbd79,ice=0x9ed6ff
function line(parent,n,color,opacity){
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3))
 const l=new T.Line(g,new T.LineBasicMaterial({color,transparent:true,opacity,depthWrite:false}))
 l.frustumCulled=false;parent.add(l);return l
}
function points(l,list){
 const a=l.geometry.attributes.position;list.forEach((p,i)=>a.setXYZ(i,p.x,p.y,p.z));a.needsUpdate=true;l.geometry.setDrawRange(0,list.length)
}

function project(cam,x,y){
 cam.aspect=W/H;cam.updateProjectionMatrix()
 const a=cam.projectionMatrix.elements;a[8]=1-2*x;a[9]=2*y-1
 cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();cam.updateMatrixWorld()
}
// Wall-clock seconds at normal preview speed. Only the time map is retimed.
const start=13,settle=27,cut=31,release=31.95,duration=36.4
const soft=x=>{x=limit(x);return x*x*x*(10+x*(-15+6*x))}
// Unwrap quaternion signs, solve a uniform natural cubic through the recorded
// samples and project back onto the unit sphere. Two guard samples at each end.
const keys=[]
for(let t=4900;t<=5266;t+=2){
 const q=attitude(t)
 if(keys.length&&q.dot(keys.at(-1))<0)q.set(-q.x,-q.y,-q.z,-q.w)
 keys.push(q)
}
const row=keys.map(q=>q.toArray()),N=row.length
const curv=row.map(()=>[0,0,0,0]),upper=new Float64Array(N)
for(let i=1;i<N-1;i++){
 const d=4-upper[i-1];upper[i]=1/d
 for(let j=0;j<4;j++)curv[i][j]=(6*(row[i-1][j]-2*row[i][j]+row[i+1][j])-curv[i-1][j])/d
}
for(let i=N-2;i>0;i--)for(let j=0;j<4;j++)curv[i][j]-=upper[i]*curv[i+1][j]
function pose(t){
 if(t<4902||t>=5264)return attitude(t)
 const u=(t-4900)/2,i=Math.floor(u),b=u-i,a=1-b
 return new Q(...row[i].map((v,j)=>a*v+b*row[i+1][j]+((a*a*a-a)*curv[i][j]+(b*b*b-b)*curv[i+1][j])/6)).normalize()
}
// Regularized angular distance avoids over-compressing the slow tail.
// Presentation pacing alone changes. The clock and telemetry use the inverse map.
const div=16,count=179*div,lengths=[0]
let prior=pose(4904)
for(let i=1;i<=count;i++){
 const q=pose(4904+2*i/div)
 lengths.push(lengths.at(-1)+Math.hypot(q.angleTo(prior),.042*rad*2/div))
 prior=q
}
const schedule=lengths.map(x=>x/lengths.at(-1)),knots=schedule.filter((_,i)=>i%div===0)
function slewTime(f){
 let lo=0,hi=count
 while(hi-lo>1){const m=(lo+hi)>>1;if(schedule[m]<f)lo=m;else hi=m}
 const h=schedule[hi]-schedule[lo],u=limit((f-schedule[lo])/h)
 const a=lo===0?1:2*h/(schedule[hi]-schedule[lo-1])
 const b=hi===count?1:2*h/(schedule[hi+1]-schedule[lo])
 return 4904+(lo+smooth(u)+u*(1-u)*((1-u)*a-u*b))*2/div
}
function sampleTime(s){
 if(s<8)return 3136+160*s
 if(s<start){
  const u=(s-8)/5
  return 4416+800*u-312*u*u
 }
 if(s<settle){
  const u=(s-start)/(settle-start)
  return slewTime(.12*u+.88*smooth(u))
 }
 if(s<cut)return mix(5262,5264,(s-settle)/(cut-settle))
 if(s<release)return 5264
 const u=limit((s-release)/(duration-release))
 return 5264+46*(u*u*(2-u))
}

const orientation=(x,y,z)=>new Q().setFromEuler(new T.Euler(x,y,z,'YXZ'))
const axis=v(0,0,1),mount=orientation(0,pi,0),origin=v()
const q0=attitude(4904),q1=attitude(5264)
const rig=q0.clone().multiply(mount).multiply(orientation(.31,pi+.79,.43).invert())
const look=axis.clone().applyQuaternion(q1)
const lensRig=new Q().setFromUnitVectors(axis.clone().applyQuaternion(rig),look).multiply(rig)
const lights=near.children.filter(l=>l.isLight)
for(const l of lights)l.position.applyQuaternion(rig)
near.environmentRotation.setFromQuaternion(rig)
const beam=line(near,2,ice,.55),guide=line(near,2,gold,.68)
const vectors=[beam,guide]
const base=pair(5264),region=pos(base,32).normalize()
const north=v(0,1,0).addScaledVector(region,-region.y).normalize()
const east=north.clone().cross(region)
const forward=north.clone().multiplyScalar(.94).addScaledVector(east,.35).normalize()
// Original Blender export, Door_3 and DoorHandles_4 in the BaseTexture draw range.
const first=aircraft.children[0].geometry.drawRange.start
const hinge=v(0,-4.1566,.6652),closeDoor=orientation(pi/4,0,0)
for(let i=first+3372;i<first+6309;i++){
 const j=i*8
 v().fromArray(extra.array,j).sub(hinge).applyQuaternion(closeDoor).add(hinge).toArray(extra.array,j)
 v().fromArray(extra.array,j+3).applyQuaternion(closeDoor).toArray(extra.array,j+3)
}
extra.needsUpdate=true
const picture=orientation(-.83,.04,1.74)
for(const mesh of aircraft.children){mesh.castShadow=mesh.receiveShadow=true;mesh.material.color.multiplyScalar(.82)}
busGroup.children[5].material.roughness=.17
busGroup.children[5].material.metalness=.56
const panel=busGroup.children.at(-1).material
panel.roughness=.49;panel.metalness=.53;panel.color.set(0x6484ae)
near.environmentIntensity=.68
lights[0].intensity=.52
lights[1].intensity=3.1
lights[2].intensity=2.7
lights[3].intensity=.54
aircraft.scale.setScalar(.532)
aircraft.quaternion.copy(rig).multiply(picture)
camera.near=.0003;camera.far=100;macro.near=.05;macro.far=60
const eye=pos(pair(4904),0).normalize()
const travel=pos(pair(4906),0).sub(pos(pair(4902),0))
travel.addScaledVector(eye,-travel.dot(eye)).normalize()
const horizon=travel.clone().multiplyScalar(.947).addScaledVector(eye,-.32).normalize()
const plate=new T.Object3D()
plate.up.copy(eye);plate.lookAt(horizon.clone().negate());plate.rotateZ(-.16)
const station=pos(base,18)
let W,H,portrait
// Reuse the six inertial histories in the approved V1 scene. Depth testing
// against the opaque globe handles occultation for both dots and paths.
const fleet=[]
for(let i=0;i<6;i++){
 const path=[]
 for(let t=0;t<=10394;t+=10)path.push(pos(pair(t),i*3))
 const arc=line(scene,560,i?0xb6d2eb:gold,0)
 const dot=new T.Mesh(new T.SphereGeometry(1,16,12),new T.MeshBasicMaterial({color:i?0xc6deef:gold,transparent:true,depthWrite:false}))
 scene.add(dot);fleet.push({path,arc,dot})
}
const initialView=v(.87,.03,.49).normalize(),fleetView=v(1,.46,.085).normalize()
const starAlpha=star.material.fragmentShader.replace('vec4(col,','vec4(col*.68,')
star.material.fragmentShader=starAlpha
function opening(s,t,r,x,y){
 const reveal=soft(s/7.8),lock=soft((s-6.3)/3.55),join=soft((s-6.8)/4.45)
 const ship=pos(r,0),dir=initialView.clone().lerp(fleetView,reveal).normalize()
 const focus=ship.clone().multiplyScalar(lock).lerp(eye.clone().multiplyScalar(1.083),soft((s-10.35)/2.65))
 const world=new T.Object3D();world.lookAt(dir)
 const limbRig=new Q().setFromUnitVectors(eye,focus.lengthSq()>.01?focus.clone().normalize():ship.clone().normalize()).multiply(plate.quaternion)
 world.quaternion.slerp(limbRig,join)
 const scale=Math.min(H*(portrait?.214:.335),W*(portrait?.377:.248))
 const fov=portrait?57:42
 const wide=Math.sqrt(1+Math.pow(H/(2*scale*Math.tan(rad*fov/2)),2))
 const dive=soft((s-7.6)/4.85)
 const distance=Math.exp(mix(Math.log(wide*(1.44-.44*reveal)),Math.log(.002),dive))-.002*dive
 camera.position.copy(axis).applyQuaternion(world.quaternion).multiplyScalar(distance).add(focus)
 camera.quaternion.copy(world.quaternion)
 camera.fov=fov
 const frame=soft((s-10.4)/2.6)
 const horizontal=mix(mix(portrait?.5:.665,x,lock),.5,frame)
 project(camera,horizontal,mix(mix(portrait?.31:.46,y,lock),portrait?.36:.448,frame))
 const liveSite=pos(r,18)
 const spin=.5-(Math.atan2(-liveSite.z,liveSite.x)-15.4078*rad)/TAU
 const finalRot=.5-(Math.atan2(-station.z,station.x)-15.4078*rad)/TAU
 uniforms.rot.value=mix(spin+Math.round(finalRot-spin),finalRot,join)
 uniforms.farMix.value=mix(.94,.08,join)
 const acquire=soft((s-9.15)/3.85)
 const fade=ease(2.25,4.15,s),lines=fade*(1-ease(7.55,9.6,s))
 for(let i=0;i<6;i++){
  const {arc,path,dot}=fleet[i]
  arc.visible=lines>.002
  if(arc.visible){
   const j=limit(Math.floor((t-2800)/10),0,path.length-560)
   points(arc,path.slice(j,j+560));arc.material.opacity=lines*(i?.195:.295)
  }
  dot.position.copy(pos(r,3*i))
  dot.material.opacity=fade*(i?1-ease(8.1,9.4,s):1-ease(9.42,9.88,s))
  dot.visible=dot.material.opacity>.002
  const depth=-dot.position.clone().applyMatrix4(camera.matrixWorldInverse).z
  dot.scale.setScalar(Math.max(0,depth)*2*Math.tan(rad*fov/2)/H*(i?2.02:2.6))
 }
 // The distant marker and the resolved optical assembly share a projected center.
 const anchor=soft((s-9.88)/.45),point=anchor===1?origin:ship.clone().project(camera)
 const mx=mix((point.x+1)/2,x,anchor),my=mix((1-point.y)/2,y,anchor)
 macro.quaternion.copy(rig).multiply(orientation(0,-.09*(1-acquire),0))
 const range=15/(.010+.99*acquire)
 macro.position.copy(axis).applyQuaternion(macro.quaternion).multiplyScalar(range)
 macro.far=Math.max(60,range+10)
 project(macro,mx,my)
 busGroup.visible=s>9.32
}

const stops=[0,4.85,11.95,19.7,29.5,cut]
,nav=Array.from(scope.querySelectorAll('nav button'))
const metrics=Array.from(scope.querySelectorAll('.data>div')).map(d=>['small','span','em'].map(k=>d.querySelector(k)))
const text=(n,s)=>{if(n.textContent!==s)n.textContent=s}
const titles=['Legion 1','Six satellites','Legion 1','Predictive slew','Line of sight','Airbus Beluga']
const phases=['Earth orbit','Constellation','Spacecraft acquisition','Attitude control','Observation','Target tracking']
const descriptions=[
 'Six spacecraft share one mission. Photograph an Airbus Beluga in flight.',
 'The amber point marks Legion 1. The paths trace the six spacecraft’s simulated orbits.',
 'Legion 1 holds its Sun-pointing attitude as the aircraft approaches the observation window.',
 'Six minutes before the crossing, the telescope turns toward the predicted aim. Blue marks its optical axis and amber marks the command.',
 'The slew ends with 0.1598° of attitude error. At the crossing, the controller begins following the aircraft.',
 'The first visible sample triggers one simulated image. The boresight then falls behind the moving aircraft.'
]
let chapter=-1
function hud(s,t,r){
 const breaks=[0,4,8,start,settle,cut]
 const k=breaks.filter(n=>s>=n).length-1
 $('.data').style.opacity=ease(2.75,4,s)
 $('#copy p').style.opacity=ease(1.4,2.85,s)
 if(k!==chapter){
  chapter=k
  text($('#phase'),'0'+(k+1)+'   /   '+phases[k]);text($('h1'),titles[k]);text($('#copy p'),descriptions[k])
  nav.forEach((b,i)=>{b.classList.toggle('visited',i<=k);b.setAttribute('aria-current',String(k===i))})
  $('#note').innerHTML=k===5?'Illustrative aircraft view · No satellite imagery<br>MATLAB replay · Cinematic time compression':'MATLAB replay · Illustrative camera &amp; scale<br>Variable cinematic time compression'
 }
 
 const x=k===5?1:mix(k/5,(k+1)/5,(s-breaks[k])/(breaks[k+1]-breaks[k]))
 $('aside').style.transform='scaleX('+x+')'
 text($('time'),new Date((36900+Math.floor(t))*1000).toISOString().slice(11,19)+' UTC')
 const values=k<3?[['Spacecraft','6',''],['Legion 1 speed',r(54).toFixed(2),'km/s'],['Until slew',String(Math.ceil(4904-t)),'s']]:k===5?[['Boresight error',r(36).toFixed(t===5264?4:2),'°'],['Target rate',r(41).toFixed(2),'°/s'],['Body rate cap','0.50','°/s']]:
 [['Attitude error',(t<4904&&t>4902?pair(4902)(35):r(35)).toFixed(2),'°'],['Body rate',r(37).toFixed(3),'°/s'],k===2?['Until slew',String(Math.ceil(4904-t)),'s']:['To crossing',String(Math.ceil(5264-t)),'s']]
 metrics.forEach((fields,i)=>fields.forEach((n,j)=>text(n,values[i][j])))
}
function draw(s){
 const t=sampleTime(s),r=pair(t),q=pose(t),track=s>=cut
 const arrive=0,push=soft((s-settle-.58)/(cut-settle-.58))
 const x=portrait?.5:.631,y=portrait?.324:.486
 const size=Math.min(W*(portrait?.684:.421),H*(portrait?.33:.518))
 const ratio=H/size
 macro.fov=2*Math.atan(ratio*6.7/30)/rad
 busGroup.visible=!track;aircraft.visible=track
 // Fixed in inertial space. The sole model transform maps local -Z to MATLAB body +Z.
 busGroup.quaternion.copy(q).multiply(mount)
 const alpha=ease(13.05,14.65,s)*(1-ease(24.6,26.9,s))
 vectors.forEach((l,i)=>{
  l.visible=alpha>.002
  if(!l.visible)return
  const dir=axis.clone().applyQuaternion(i?attitude(t,28):q)
  points(l,[dir.clone().multiplyScalar(2.37),dir.clone().multiplyScalar(4.33)])
  l.material.opacity=alpha*(i?.72:.6)
 })
 sun.copy(pos(r,21)).normalize()
 uniforms.aerial.value=track?1:0
 if(s<start)opening(s,t,r,x,y)
 else{
  for(const a of fleet)a.arc.visible=a.dot.visible=false
  macro.far=60
 }
 if(s>=start&&!track){
  // The planet is a separate cinematic layer. Keep its limb fixed during the slew.
  uniforms.rot.value=.5-(Math.atan2(-station.z,station.x)-15.4078*rad)/TAU-.005*(s-start)/(settle-start)
  uniforms.farMix.value=.08
  camera.position.copy(eye).multiplyScalar(1.083)
  camera.quaternion.copy(plate.quaternion)
  camera.fov=portrait?57:42
  project(camera,.5,(portrait?.36:.448)+arrive*.056+push*.21)
  macro.quaternion.copy(rig).multiply(orientation(0,-.09*arrive,0)).slerp(lensRig,push)
  const pivot=look.clone().multiplyScalar(2.18*push)
  const distance=15*Math.pow((portrait?2.72:2.8)/15,push)+3.7*arrive
  macro.position.copy(axis).applyQuaternion(macro.quaternion).multiplyScalar(distance).add(pivot)
  project(macro,x-.03*arrive,y+.025*arrive)
 }else if(track){
  // Match cut at the acquisition sample. Follow the aircraft independently of the boresight.
  const flightProgress=limit((r(52)-base(52))/(pair(5310)(52)-base(52)))
  uniforms.rot.value=.5-(Math.atan2(-station.z,station.x)-15.4078*rad)/TAU
  uniforms.farMix.value=.14
  const center=region.clone().addScaledVector(forward,.012*flightProgress).normalize()
  camera.position.copy(center).multiplyScalar(1.056).addScaledVector(east,.029)
  camera.up.copy(east).negate().addScaledVector(forward,.25).normalize()
  camera.lookAt(center);camera.fov=37
  project(camera,.5,.5)
  macro.quaternion.copy(rig);macro.position.copy(axis).applyQuaternion(rig).multiplyScalar(15)
  project(macro,x-.045+.09*flightProgress,y-.017-.03*flightProgress)
 }
 renderer.clear();renderer.render(scene,camera);renderer.clearDepth();renderer.render(near,macro)
 hud(s,t,r)
}
let span=1,at=0,goal=0,velocity=0,raf=0,last=0,playing=false,internal=-1
const play=$('#play')
function pause(){
 playing=false;play.classList.remove('active')
 const label=at>=duration-.001?'Replay':'Play'
 text($('#play span'),label);play.setAttribute('aria-label',label+' preview')
}
function sync(s){
 internal=Math.round(span*s/duration)
 window.scrollTo(0,internal)
}
function wake(){
 if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}
}
function tick(now){
 raf=0
 const dt=limit((now-last)/1000,0,.075);last=now
 if(playing){
  at=goal=Math.min(duration,at+dt);sync(at)
  if(at===duration)pause()
 }else if(reduce.matches){at=goal;velocity=0}
 else{
  // Critically damped response with bounded speed and acceleration, even on a long fling.
  for(let left=dt;left>0;left-=1/120){
   const h=Math.min(left,1/120),error=goal-at
   velocity+=h*limit(169*error-26*velocity,-48,48)
   velocity=limit(velocity,-5.2,5.2)
   at=limit(at+velocity*h,0,duration)
  }
  if(Math.abs(at-goal)<.003&&Math.abs(velocity)<.03){at=goal;velocity=0}
 }
 draw(at)
 if(!playing&&at===goal)pause()
 if(playing||at!==goal||velocity)raf=requestAnimationFrame(tick)
}
function resize(){
 W=root.clientWidth;H=root.clientHeight;portrait=W<=H
 span=Math.max(1,story.offsetHeight-H)
 renderer.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(2400000/(W*H))))
 renderer.setSize(W,H,false)
 if(!playing){at=goal=limit(scrollY/span)*duration;velocity=0}
 draw(at)
}
function toggle(){
 if(playing){pause();return}
 if(at>=duration-.001){at=goal=0;sync(0)}
 playing=true;velocity=0;play.classList.add('active');text($('#play span'),'Pause');play.setAttribute('aria-label','Pause preview');wake()
}
play.addEventListener('click',toggle)
nav.forEach((b,i)=>b.addEventListener('click',()=>{pause();goal=stops[i];sync(goal);wake()}))
window.addEventListener('scroll',()=>{
 const own=Math.abs(scrollY-internal)<.6;internal=-1
 if(own)return
 pause();goal=limit(scrollY/span)*duration
 if(scrollY>span+H){at=goal;velocity=0;return}
 if(goal!==at||velocity)wake()
},{passive:true})
function takeControl(){if(playing){pause();goal=at;velocity=0}}
window.addEventListener('wheel',takeControl,{passive:true})
window.addEventListener('touchstart',e=>{if(!e.composedPath()[0].closest('button'))takeControl()},{passive:true})
window.addEventListener('keydown',e=>{
 if(['PageUp','PageDown','ArrowUp','ArrowDown','End','Home'].includes(e.code))takeControl()
 if(e.code==='Space'&&scrollY<=span&&[document.body,canvas,root].includes(e.composedPath()[0])){e.preventDefault();toggle()}
})
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
function jump(to){
 pause();velocity=0;at=goal=to;draw(at)
}
overview=()=>{jump(duration);showRecord()}
again.onclick=()=>{jump(0);sync(0);play.focus({preventScroll:true})}
resize()
// Upload both aircraft materials and the thin indicators before revealing the stage.
draw(cut);draw(19);draw(6);draw(at)
window.addEventListener('resize',resize)
new ResizeObserver(resize).observe(root)
loader.classList.add('done')

}
mount().catch(error=>{host.remove();again.hidden=true;console.error('Legion 1 scene unavailable',error)})
