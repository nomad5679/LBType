const sb = window.supabase.createClient("https://xwttioyhiuiewalkelpe.supabase.co", "sb_publishable_aZFwn5loYNyE5CBhmVs5vg_tRwaOeQs");
const R={common:["#8a8aa0","Common"],rare:["#4db8ff","Rare"],epic:["#b36bff","Epic"],legendary:["#ffc83d","Legendary"],mythic:["#ff3da6","Mythic · ultra rare"]};
const ITEMS=[
{id:1,n:"Lime",t:"c",c:"c-lime",r:"common",p:400},{id:2,n:"Sky",t:"c",c:"c-sky",r:"common",p:400},{id:3,n:"Ember",t:"c",c:"c-ember",r:"rare",p:1500},{id:4,n:"Violet",t:"c",c:"c-vio",r:"rare",p:1800},
{id:5,n:"Neon Frame",t:"f",c:"f-neon",r:"rare",p:2500},{id:6,n:"Pixel Frame",t:"f",c:"f-pix",r:"epic",p:6000},{id:7,n:"Gold Frame",t:"f",c:"f-gold",r:"legendary",p:20000},
{id:8,n:"Grid Banner",t:"b",c:"b-grid",r:"rare",p:2200},{id:9,n:"Aurora Banner",t:"b",c:"b-aur",r:"epic",p:7500},{id:10,n:"Gold Leaf",t:"c",c:"c-gold",r:"legendary",p:18000}, {id:11,n:"Johnson Banner",t:"f",c:"c-gold", "f-gold",r:"mythic",p:100000}
{id:11,n:"Prismatic",t:"c",c:"c-rain",r:"mythic",p:90000,lim:25},{id:12,n:"Void Frame",t:"f",c:"f-void",r:"mythic",p:120000,lim:10},{id:13,n:"Supernova Banner",t:"b",c:"b-nova",r:"mythic",p:100000,lim:15}];
const VAULT=[{id:20,n:"S3 Champion Frame",t:"f",c:"f-void",r:"mythic",how:"Season 3 #1 only"},{id:21,n:"Top 10 Prismatic",t:"c",c:"c-rain",r:"legendary",how:"Season reward, top 10"},{id:22,n:"Team Blitz Banner",t:"b",c:"b-nova",r:"epic",how:"Team event winners"}];
const NAMES=["kairo","vexx","slipstream","nyx","dvorak","qwertz","blitz","hexa","motion","ash","pixel","ronin"];
const S={coins:1500,xp:{s:1100,l:1340},prem:false,sr:0,own:[1],eq:{c:null,f:null,b:null},team:null,mode:"season",view:"p"};
const P=NAMES.map((n,i)=>({n,s:9000-i*700-Math.random()*300|0,l:60000-i*4200|0,c:ITEMS[[10,2,3,9,0,1,3,0,2,0,1,0][i]].c,f:[ "f-void","f-gold","f-neon","f-pix",null,null,null,null,null,null,null,null][i],tm:["VOID","VOID","TKO","TKO","","","ZEN","","","","",""][i],bn:["b-nova","b-aur","b-grid","b-aur",null,"b-grid",null,"b-nova","b-grid",null,"b-aur",null][i]}));
const TEAMS=[{n:"VOID",m:10,s:61200,l:410000,b:"🏆 S3"},{n:"TKO",m:9,s:48800,l:350000,b:"🏆 Blitz"},{n:"ZEN",m:6,s:30100,l:190000,b:""},{n:"HOME ROW",m:4,s:12400,l:60000,b:""}];
const WORDS="about above across action active actual after again agree ahead alarm almost alone along always amount ancient angle animal answer anyone appear around arrive artist aspect attack avenue balance banana basket battle beauty before behind belong better beyond bicycle blanket bottle bottom branch bridge bright broken brother budget bubble button cabin camera candle canyon carbon career carpet castle center chance change chapter charge cheese cherry chicken choice circle classic clever client clinic closet cloud coffee collar color column comfort common copper corner cotton country couple courage cousin create credit crisp crowd custom dagger dance danger daring debate decade decide degree deliver desert design detail device dinner direct doctor dollar domain double dragon dream drift driver during eager early earth easily editor effort eight either elbow empire enable energy engine enjoy enough entire equal escape even event exact except expect export extra fabric factor fairly family famous farmer father fellow fiction field figure filter finger finish flame flavor flight float flower fluent follow forest forget formal fortune forward frame freedom fresh friend frozen future galaxy garden gather gentle ginger glass global glory golden govern grace grain grant gravity great green ground growth guard guess guide hammer handle happen harbor hazard health heart heavy height hidden hockey honest honey horizon hotel humble hunter hurry ignore image impact income indeed inside island jacket jungle junior justice kernel kettle kitten knight ladder lagoon launch lawyer leader legend lemon length lesson letter level light limit linen liquid listen little lively local locate lonely lucky lumber machine magnet manage marble margin market master matter meadow member memory mental merchant method middle mirror mission mobile modern moment monkey morning mother motion mountain muscle mystery narrow nation nature nearby needle neither nephew nickel noble nobody normal notice number object obtain ocean offer office online option orange orbit order other output oxygen packet paddle palace panel paper parade parent pardon partner pastel patrol pattern pencil people pepper period person phrase picnic piece pillow pilot planet plastic player please pocket poetry polish ponder potato powder praise prefer pretty prince print prize profit project promise proper public pulse puzzle quality quarter queen quick quiet rabbit radio rather reason recall record reduce reform region relax remain remind remote repair report rescue result return reveal reward rhythm ribbon rocket rubber saddle safety salmon sample sandal school science scout screen script search season second secret select senior series server shadow shelter shield shiver signal silent silver simple single sketch slight smooth snappy social solid sound source space spark speak special speed spirit spoon spring square stable staple station steady stereo stitch stone storm story strange stream street strike strong studio submit sudden summer sunset supply surface surely swift symbol system table talent target teacher temple tender thanks theory thirty though thread three thrive thunder ticket tiger timber title toast today token tomato tongue topic total tower toward trader travel treasure trend tribe trick truck trust tunnel turtle twelve twenty unique unless update upper urban useful valley value velvet vendor verse vessel victory village violet vision visit vital voice volume wagon walnut warm wealth weapon weather wedding weight whale wheel whisper widow wild window winter wisdom wizard wonder wooden world worthy yellow young youth zebra zero zone".split(" ");
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const fmt=n=>Math.round(n).toLocaleString();
const it=id=>ITEMS.concat(VAULT).find(x=>x.id==id);
const nameHtml=(n,c,f,tm)=>{let s=`<span class="${c||""}">${n}</span>`;if(f)s=`<span class="fr ${f}">${s}</span>`;return (tm?`<span class="tb">${tm}</span>`:"")+s};
const myHtml=()=>S.user?nameHtml(S.user.name,S.eq.c&&it(S.eq.c).c,S.eq.f&&it(S.eq.f).c,S.team):'<span class="guest">GUEST</span>';
const guestStrip=()=>S.user?"":`<div class="gs"><span class="guest">GUEST</span><button class="btn lg" data-go="login">Log in</button></div>`;
const all=()=>P.concat(S.user?[{n:"you",dn:S.user.name,s:S.xp.s,l:S.xp.l,me:1,c:S.eq.c&&it(S.eq.c).c,f:S.eq.f&&it(S.eq.f).c,bn:S.eq.b&&it(S.eq.b).c,tm:S.team}]:[]);
const sorted=m=>all().sort((a,b)=>b[m==="season"?"s":"l"]-a[m==="season"?"s":"l"]);
function head(){$("#coins").textContent="◎ "+fmt(S.coins);$("#coins").style.display=S.user?"":"none";$("#myname").innerHTML=myHtml();$("#authBtn").textContent=S.user?"Log out":"Log in";$("#sr").textContent=S.sr}
const RH=54;
const rowHtml=(p,i,rk,k)=>`<div class="row ${p.me?"me":""}" data-n="${p.n}" style="top:${i*RH}px">${p.bn?`<div class="bg ${p.bn}"></div>`:""}<span class="rk">#${rk}</span><span class="nm">${nameHtml(p.dn||p.n,p.c,p.f,p.tm)}</span><span class="ar"></span><span class="xp"><b>${fmt(p[k])}</b> xp</span></div>`;
function drawMini(m,el){const k=m==="season"?"s":"l",srt=sorted(m),mi=srt.findIndex(x=>x.me),lo=Math.max(0,Math.min(mi-1,srt.length-3));
 el.innerHTML=srt.slice(lo,lo+3).map((p,i)=>rowHtml(p,i,lo+i+1,k)).join("")}
function renderMini(){$("#gs1").innerHTML=guestStrip();drawMini(S.mode,$("#mini"))}
function setMode(m){S.mode=m;$$(".tg").forEach(t=>{if(t.querySelector("[data-m]"))t.querySelectorAll("[data-m]").forEach(b=>b.classList.toggle("on",b.dataset.m===m))});renderMini();renderFull()}
$$("[data-m]").forEach(b=>b.onclick=()=>setMode(b.dataset.m));
$$("[data-v]").forEach(b=>b.onclick=()=>{S.view=b.dataset.v;$$("[data-v]").forEach(x=>x.classList.toggle("on",x===b));renderFull()});
function renderFull(){const k=S.mode==="season"?"s":"l";
 if(S.view==="p")$("#full").innerHTML=guestStrip()+"<table><tr><th>#<th>Player<th>Team<th>XP</tr>"+sorted(S.mode).map((p,i)=>`<tr ${p.me?'style="background:color-mix(in srgb,var(--a) 12%,transparent)"':""}><td>${i+1}<td>${nameHtml(p.dn||p.n,p.c,p.f)}<td>${p.tm||"—"}<td>${fmt(p[k])}</tr>`).join("")+"</table>";
 else $("#full").innerHTML=guestStrip()+"<table><tr><th>#<th>Team<th>Badges<th>Members<th>XP</tr>"+TEAMS.slice().sort((a,b)=>b[k]-a[k]).map((t,i)=>`<tr><td>${i+1}<td>${t.n}<td>${t.b||"—"}<td>${t.m}/10<td>${fmt(t[k])}</tr>`).join("")+"</table>"}
/* typing */
let GATE=true,CD=0,T;
const O={mode:"lines",smooth:"smooth"};
try{Object.assign(O,JSON.parse(localStorage.getItem("sweatOpts")||"{}"))}catch(e){}
const CD_MS={smooth:110,medium:55,off:0};
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
function newTest(){
 const ws=shuffle([...new Set(WORDS)]).slice(0,30),W=$("#words");
 T={ws,wi:0,cur:"",start:0,keys:0,good:0,done:0,over:0};
 W.innerHTML='<div id="caret"></div><div id="track">'+ws.map(w=>`<span class="wd">${[...w].map(c=>`<span>${c}</span>`).join("")}</span>`).join("")+'</div>';
 $("#live").classList.remove("on");$("nav").classList.remove("fade");
 if(GATE&&!CD)W.style.filter="blur(16px)";
 $("#lw").textContent="0";$("#la").textContent="100%";$("#la").style.color="";
 paint(true)}
function paint(first){
 $$("#words .wd").forEach((wd,i)=>{const t=i<T.wi?T.ws[i]:i===T.wi?T.cur:"";[...wd.children].forEach((s,j)=>{s.className=j<t.length?"ok":""})});
 place(first)}
function place(first){
 const c=$$("#words .wd")[T.wi],B=$("#words"),cr=$("#caret"),tr=$("#track");if(!c||!cr)return;
 const tl=T.cur.length,n=c.children[tl]||c.lastElementChild,off=n.offsetLeft+(c.children[tl]?0:n.offsetWidth);
 let x,y,tx=null;
 if(O.mode==="scroll"){const cx=B.clientWidth*.3;x=cx;y=(B.clientHeight-50)/2;tx=cx-off}
 else{B.scrollTop=Math.max(0,Math.round((c.offsetTop-14)/48)-1)*48;x=off;y=n.offsetTop+(n.offsetHeight-30)/2}
 const apply=()=>{cr.style.transform=`translate(${x}px,${y}px)`;if(tx!==null)tr.style.transform=`translateX(${tx}px)`};
 if(first){cr.style.transition=tr.style.transition="none";apply();cr.offsetWidth;cr.style.transition=tr.style.transition=""}else apply();
 B.classList.add("t");clearTimeout(window._ct);window._ct=setTimeout(()=>B.classList.remove("t"),600)}
function stats(){if(!T||!T.start||T.done)return;
 const m=Math.max(Date.now()-T.start,1500)/60000,a=T.keys?100*(T.keys-T.over)/T.keys:100;
 $("#lw").textContent=Math.round(T.good/5/m);$("#la").textContent=Math.round(a)+"%";$("#la").style.color=a<90?"#ff4d6d":a<97?"#ffd23b":""}
setInterval(stats,250);
function miss(){T.keys++;T.over++;const c=$$("#words .wd")[T.wi],n=c&&(c.children[T.cur.length]||c.lastElementChild);
 if(n){n.classList.add("err");setTimeout(()=>n.classList.remove("err"),180)}stats()}
/* begin / countdown */
function startCountdown(){if(!GATE||CD)return;CD=1;const g=$("#gate"),L=$$("#gate .lights i"),lab=$("#glabel"),W=$("#words");g.classList.add("run");
 [["READY",9],["SET",5],["GO!",0]].forEach(([t,bl],i)=>setTimeout(()=>{L.forEach((x,k)=>x.classList.toggle("on",k===i));lab.textContent=t;W.style.filter=`blur(${bl}px)`},i*950));
 setTimeout(()=>{g.classList.add("off");GATE=false;CD=0;W.style.filter=""},3000)}
$("#beginBtn").onclick=startCountdown;
/* options */
function applyOpts(rebuild){const W=$("#words");W.classList.toggle("scroll",O.mode==="scroll");W.classList.toggle("sm-off",O.smooth==="off");W.style.setProperty("--cd",CD_MS[O.smooth]+"ms");
 $$("[data-o]").forEach(g=>g.querySelectorAll("[data-ov]").forEach(b=>b.classList.toggle("on",O[g.dataset.o]===b.dataset.ov)));
 try{localStorage.setItem("sweatOpts",JSON.stringify(O))}catch(e){}
 if(rebuild)newTest()}
const optOpen=o=>$("#opt").classList.toggle("on",o);
$("#optBtn").onclick=()=>optOpen(true);$("#optClose").onclick=()=>optOpen(false);
$("#opt").onclick=e=>{if(e.target.id==="opt")optOpen(false);const b=e.target.closest("[data-ov]");if(b){O[b.parentElement.dataset.o]=b.dataset.ov;applyOpts(true)}};
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&$("#opt").classList.contains("on"))optOpen(false)});
/* keys */
document.addEventListener("keydown",e=>{
 if(!$("#typing").classList.contains("on")||$("#ov").classList.contains("on")||$("#opt").classList.contains("on"))return;
 if(GATE){if(e.key==="Enter"){e.preventDefault();startCountdown()}return}
 if(e.key==="Tab"){e.preventDefault();newTest();return}
 if(e.ctrlKey||e.metaKey||e.altKey||T.done)return;
 if(e.key==="Backspace"){if(T.cur.length){T.cur=T.cur.slice(0,-1);T.good--}paint();return}
 if(e.key.length!==1)return;e.preventDefault();
 if(!T.start){T.start=Date.now();$("#live").classList.add("on");$("nav").classList.add("fade")}
 const w=T.ws[T.wi];
 if(e.key===" "){if(T.cur===w){T.good++;T.keys++;T.wi++;T.cur="";paint()}else miss();return}
 if(e.key===w[T.cur.length]){T.keys++;T.good++;T.cur+=e.key;if(T.wi===T.ws.length-1&&T.cur===w){T.wi++;paint();return finish()}paint()}
 else miss()});
let RUN=0;
function cnt(el,to,ms){const t0=performance.now();(function f(t){const p=Math.min(1,(t-t0)/ms);el.textContent="+"+Math.round(to*(1-Math.pow(1-p,3))).toLocaleString();if(p<1)requestAnimationFrame(f)})(t0)}
function finish(){T.done=1;const run=++RUN,later=(fn,ms)=>setTimeout(()=>{if(run===RUN)fn()},ms);
 $("nav").classList.remove("fade");
 const m=Math.max(Date.now()-T.start,2000)/60000,wpm=T.good/5/m,acc=T.keys?100*(T.keys-T.over)/T.keys:100;
 S.sr++;const xp=Math.round(100+wpm*.6+Math.min(S.sr,30)*3),cash=Math.round((40+Math.min(S.sr,30)*4)*(S.prem?2:1));
 const k=S.mode==="season"?"s":"l",before=sorted(S.mode),oldRank=before.findIndex(x=>x.me),snap=before.map(p=>({...p}));
 const guest=!S.user;if(!guest){S.xp.s+=xp;S.xp.l+=xp;S.coins+=cash}
 if(!guest)P.forEach(p=>{if(Math.random()<.4){const g=40+Math.random()*80|0;p.s+=g;p.l+=g}});
 const after=sorted(S.mode),newRank=after.findIndex(x=>x.me),pos=n=>after.findIndex(x=>x.n===n);head();
 const lo3=guest?0:Math.max(0,Math.min(oldRank-1,snap.length-3));
 let lo=Math.max(0,Math.min(newRank-1,snap.length-5));if(oldRank>lo+4)lo=oldRank-4;if(oldRank<lo)lo=oldRank;if(guest)lo=0;
 if(lo3<lo)lo=lo3;if(lo3-lo>2)lo=lo3-2;const shift=lo3-lo;
 const win=snap.slice(lo,lo+5),order=win.map(p=>p.n),passed=(guest?[]:snap.slice(0,oldRank)).filter(p=>pos(p.n)>newRank).map(p=>p.n).reverse().filter(n=>order.includes(n));
 $("#res").innerHTML=`<div class="lbh"><span>RANK · ${S.mode==="season"?"SEASON":"LIFETIME"}</span><span class="sp"></span><span class="mv" id="mv"></span></div>${guestStrip()}<div class="rows" id="rl" style="height:264px;overflow:hidden"><div id="ri" style="top:0">${win.map((p,i)=>rowHtml(p,i,lo+i+1,k)).join("")}</div></div>
 <div class="rb" id="rb"><div class="hero"><div class="tile x"><div class="ico x">XP</div><div><div class="n" id="nx">+0</div><div class="l">XP EARNED${guest?" · NOT SAVED":""}</div></div></div><div class="tile c"><div class="ico c">◎</div><div><div class="n" id="nc">+0</div><div class="l">CASH EARNED${guest?" · NOT SAVED":S.prem?' · PREMIUM ×2':""}</div></div></div></div>
 <div class="big"><div><b>${Math.round(wpm)}</b><span>WPM</span></div><div><b>${acc.toFixed(1)}%</b><span>ACCURACY</span></div><div><b>${(m*60).toFixed(1)}s</b><span>TIME</span></div><div><b>#${S.sr}</b><span>SESSION RACES</span></div></div>
 <div class="act"><span></span><button class="btn nt" id="again">Next test <kbd>ENTER ↵</kbd></button><button class="btn g" id="close">Close</button></div></div>`;
 /* morph: the 3-row leaderboard card grows into the full results popup */
 const ov=$("#ov"),card=$("#res"),lbEl=$(".lb"),r=lbEl.getBoundingClientRect(),rl=$("#rl"),ri=$("#ri");
 card.className="card res";card.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:auto;visibility:hidden;transition:none`;
 ov.classList.add("on");const h=Math.min(card.offsetHeight,innerHeight-24),endTop=Math.max(12,(innerHeight-h)/2);
 rl.style.transition=ri.style.transition="none";rl.style.height=(3*RH-6)+"px";ri.style.top=(-shift*RH)+"px";
 card.style.height=r.height+"px";card.style.visibility="visible";lbEl.style.visibility="hidden";card.offsetWidth;
 rl.style.transition=ri.style.transition="";card.style.transition="";ov.classList.add("dim");
 card.style.top=endTop+"px";card.style.height=h+"px";rl.style.height="264px";ri.style.top="0px";
 later(()=>{rl.style.overflow="visible";if(card.scrollHeight>card.clientHeight+2)card.style.overflowY="auto"},750);
 later(()=>$("#rb").classList.add("on"),350);later(()=>{cnt($("#nx"),xp,900);cnt($("#nc"),cash,900)},500);
 /* rank-up animation */
 const row=n=>rl.querySelector(`[data-n="${n}"]`),setPos=()=>order.forEach((n,i)=>{const e=row(n);e.style.top=i*RH+"px";e.querySelector(".rk").textContent="#"+(lo+i+1)});
 const fin=()=>{order.sort((x,y)=>pos(x)-pos(y));order.forEach((n,i)=>{const e=row(n);e.style.top=i*RH+"px";e.querySelector(".rk").textContent="#"+(pos(n)+1);e.querySelector(".xp b").textContent=fmt(after[pos(n)][k])});
  const d=oldRank-newRank;$("#mv").textContent=guest?"":d>0?"▲ UP "+d+(d>1?" SPOTS":" SPOT"):"HOLDING #"+(newRank+1)};
 const step=i=>{if(i>=passed.length)return fin();const q=passed[i],me=row("you"),qr=row(q),a=me.querySelector(".ar"),b=qr.querySelector(".ar");
  [me,qr].forEach(e=>e.classList.add("sw"));a.className="ar up on";a.textContent="▲";b.className="ar dn on";b.textContent="▼";
  later(()=>{const iq=order.indexOf(q);order.splice(order.indexOf("you"),1);order.splice(iq,0,"you");setPos()},500);
  later(()=>{[me,qr].forEach(e=>e.classList.remove("sw"));a.classList.remove("on");b.classList.remove("on");step(i+1)},1500)};
 later(()=>{if(!guest)row("you").querySelector(".xp b").textContent=fmt(after[newRank][k]);step(0)},1500);
 const next=()=>{RUN++;ov.classList.remove("on","dim");lbEl.style.visibility="";newTest();renderMini();renderFull()};
 $("#again").onclick=next;$("#close").onclick=next}
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&$("#ov").classList.contains("on")){$("#again").click()}});
/* pages */
function go(p){$$(".pg").forEach(x=>x.classList.toggle("on",x.id===p));$$("nav [data-p]").forEach(b=>b.classList.toggle("on",b.dataset.p===p));if(p==="teams")drawTeams();if(p==="shop")drawShop();if(p==="board")renderFull();if(location.hash!=="#"+p)history.replaceState(null,"","#"+p)}
$$("nav [data-p]").forEach(b=>b.onclick=()=>go(b.dataset.p));
/* shop */
let tab="daily";const daily=[1,3,5,8,9,11].map(id=>ITEMS.find(i=>i.id==id));
function card(i,btn,sub){return `<div class="it ${i.r}" style="--rc:${R[i.r][0]}"><span class="rar">${R[i.r][1]}</span><div class="pv ${i.t==="b"?i.c:""}">${i.t==="b"?"you":nameHtml("you",i.t==="c"?i.c:"",i.t==="f"?i.c:"")}</div><div>${i.n}<div class="hint">${{c:"Name color",f:"Name frame",b:"Profile banner"}[i.t]}${i.lim?" · only "+i.lim+" ever":""}</div></div>${sub||""}${btn}</div>`}
function drawShop(){$("#rot").textContent="Rotates in 06:42:10";$$("[data-s]").forEach(b=>b.classList.toggle("g",b.dataset.s!==tab));const B=$("#shopbody");
 if(tab==="daily")B.innerHTML=`<div class="grid">${daily.map(i=>card(i,S.own.includes(i.id)?`<button class="btn g" disabled>Owned</button>`:`<button class="btn" ${S.coins<i.p?"disabled":""} data-buy="${i.id}">◎ ${fmt(i.p)}</button>`)).join("")}</div><h2 style="margin-top:24px">VAULTED · NEVER IN THE SHOP</h2><div class="grid">${VAULT.map(i=>card(i,`<button class="btn g" disabled>🔒 ${i.how}</button>`)).join("")}</div>`;
 if(tab==="inv")B.innerHTML=S.own.length?`<div class="grid">${S.own.map(id=>{const i=it(id),on=S.eq[i.t]===id;return card(i,`<div style="display:flex;gap:6px"><button class="btn ${on?"g":""}" data-eq="${id}">${on?"Unequip":"Equip"}</button><button class="btn g" data-sell="${id}">Sell</button></div>`,`<div class="hint">Market ~◎${fmt(i.p*.9)} · you receive ◎${fmt(i.p*.9*.75)} after 25% fee</div>`)}).join("")}</div>`:`<p class="hint">Nothing yet.</p>`;
 if(tab==="market")B.innerHTML=`<p class="hint">Player listings. Every sale carries a 25% fee, so flipping is expensive.</p><div class="grid">${[[9,2,6800],[7,0,19400],[12,1,171000],[6,4,5500]].map(([id,pi,pr])=>card(it(id),`<button class="btn" ${S.coins<pr?"disabled":""} data-mbuy="${id}:${pr}">◎ ${fmt(pr)}</button>`,`<div class="hint">seller: ${P[pi].n} · market ◎${fmt(it(id).p*.9)}</div>`)).join("")}</div>`;
 if(tab==="cash")B.innerHTML=`<div class="grid">${[["Pocket","$1.99",5000],["Stack","$4.99",15000],["Vault","$19.99",75000]].map(([n,p,c])=>`<div class="it" style="--rc:var(--a)"><b>${n}</b><div class="coin">◎ ${fmt(c)}</div><button class="btn" data-cash="${c}">${p}</button></div>`).join("")}<div class="it" style="--rc:var(--a2)"><b class="prem">Premium</b><div class="hint">2× cash from every test. Cosmetics are never sold for real money.</div><button class="btn" data-prem="1">${S.prem?"Active ✓":"$4.99 / mo"}</button></div></div>`;
}
$("#shop").onclick=e=>{const d=e.target.dataset;if(!S.user&&(d.buy||d.mbuy||d.eq||d.sell||d.cash||d.prem)){go("login");return}if(d.s){tab=d.s}
 if(d.buy){const i=it(d.buy);if(S.coins>=i.p){S.coins-=i.p;S.own.push(i.id)}}
 if(d.mbuy){const[id,pr]=d.mbuy.split(":");if(S.coins>=+pr){S.coins-=+pr;S.own.push(+id)}}
 if(d.eq){const i=it(d.eq);S.eq[i.t]=S.eq[i.t]==i.id?null:i.id}
 if(d.sell){const i=it(d.sell);S.coins+=Math.round(i.p*.9*.75);S.own=S.own.filter(x=>x!=i.id);Object.keys(S.eq).forEach(k=>{if(S.eq[k]==i.id)S.eq[k]=null})}
 if(d.cash)S.coins+=+d.cash;if(d.prem)S.prem=true;
 head();drawShop();renderMini()};
/* teams */
function drawTeams(){const t=S.team;$("#teams").innerHTML=`<div class="ban"><b class="prem">LIVE EVENT: none right now</b><div class="hint">Team events drop without warning. Winners earn team badges, cosmetics for every member, and sometimes cash.</div></div>`+
 (t?`<div class="card" style="margin-bottom:14px"><h2>YOUR TEAM · ${t} · ${TEAMS.find(x=>x.n===t).m}/10</h2><div class="tg" style="display:inline-flex"><button class="on">Season</button><button>Lifetime</button></div><table style="margin-top:8px"><tr><th>#<th>Team<th>Badges<th>XP</tr>${TEAMS.slice().sort((a,b)=>b.s-a.s).map((x,i)=>`<tr ${x.n===t?'style="color:var(--a)"':""}><td>${i+1}<td>${x.n}<td>${x.b||"—"}<td>${fmt(x.s)}</tr>`).join("")}</table><button class="btn g" data-leave="1" style="margin-top:10px">Leave team</button></div>`:"")+
 `<div class="card"><div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><h2 style="margin:0">TEAMS</h2><span class="sp"></span><button class="btn" data-create="1" ${S.coins<50000?"disabled":""}>Create team · ◎50,000</button></div><table><tr><th>Team<th>Members<th>Badges<th><th></tr>${TEAMS.map(x=>`<tr><td>${x.n}<td>${x.m}/10<td>${x.b||"—"}<td><td><button class="btn g" data-join="${x.n}" ${x.m>=10||t?"disabled":""}>${x.m>=10?"Full":"Join"}</button></tr>`).join("")}</table></div>`}
$("#teams").onclick=e=>{const d=e.target.dataset;if(!S.user&&(d.join||d.create||d.leave)){go("login");return}if(d.join){S.team=d.join;const x=TEAMS.find(x=>x.n===d.join);x.m++;x.s+=S.xp.s}
 if(d.leave){const x=TEAMS.find(x=>x.n===S.team);x.m--;x.s-=S.xp.s;S.team=null}
 if(d.create&&S.coins>=50000){const n=prompt("Team name (max 8 chars)");if(n){S.coins-=50000;TEAMS.push({n:n.slice(0,8).toUpperCase(),m:1,s:S.xp.s,l:S.xp.l,b:""});S.team=n.slice(0,8).toUpperCase()}}
 head();drawTeams();renderMini()};
function closeRes(){RUN++;$("#ov").classList.remove("on","dim");$(".lb").style.visibility=""}
document.addEventListener("click",e=>{const g=e.target.closest("[data-go]");if(g){closeRes();newTest();go(g.dataset.go)}});
let lm="in";$$("[data-lm]").forEach(b=>b.onclick=()=>{lm=b.dataset.lm;$$("[data-lm]").forEach(x=>x.classList.toggle("on",x===b));$("#lgun").style.display=lm==="up"?"block":"none";$("#lgt").textContent=lm==="up"?"Create your account":"Welcome back";$("#lgsub").textContent=lm==="up"?"Sign up":"Log in";$("#lge").textContent=""});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&$("#login").classList.contains("on"))$("#lgsub").click()});
$("#lgsub").onclick = async () => {
  const em=$("#em").value.trim(), pw=$("#pw").value, un=$("#un").value.trim(), E=$("#lge");
  if(!/^\S+@\S+\.\S+$/.test(em)) return E.textContent="Enter a valid email.";
  if(pw.length<6) return E.textContent="Password must be at least 6 characters.";
  if(lm==="up" && !/^[a-zA-Z0-9_]{3,16}$/.test(un)) return E.textContent="Username: 3-16 letters, numbers or underscore.";
  E.textContent="Working...";
  const res = lm==="up"
    ? await sb.auth.signUp({email:em,password:pw,options:{data:{username:un}}})
    : await sb.auth.signInWithPassword({email:em,password:pw});
  if(res.error) return E.textContent=res.error.message;
  E.textContent = (lm==="up" && !res.data.session) ? "Check your email to confirm, then log in." : "";
};
$$("[data-oa]").forEach(b=>b.onclick=()=>sb.auth.signInWithOAuth({provider:b.dataset.oa,options:{redirectTo:location.href.split("#")[0]}}));
$("#authBtn").onclick=()=>S.user ? sb.auth.signOut() : go("login");
sb.auth.onAuthStateChange((_e, session) => {
  setTimeout(async () => {
    if (!session) { S.user = null; }
    else {
      const { data } = await sb.from("profiles").select("username,coins").eq("id", session.user.id).maybeSingle();
      S.user = { id: session.user.id, name: data?.username || "player" };
      S.coins = data?.coins ?? 0;
    }
    head(); renderMini(); renderFull();
    if (session && $("#login").classList.contains("on")) go("typing");
  }, 0);
});
applyOpts(false);
head();renderMini();newTest();go((location.hash||"#typing").slice(1).replace(/[^a-z]/g,"")||"typing");
