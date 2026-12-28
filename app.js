{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const nice=h=>h.replace(/'(?=[^<>]*(?:<|$))/g,(q,i,t)=>/[\s(>]/.test(t[i-1]||" ")?"‘":"’");
const tile=(e,g)=>`<span class="tile"${g?` data-g="${g}"`:""}>${em(e)}</span>`;
const store={get(k,d){try{return JSON.parse(localStorage.getItem("tp-"+k))??d}catch{return d}},set(k,v){try{localStorage.setItem("tp-"+k,JSON.stringify(v))}catch{}}};
const LAST=EPS.length-1;
let moved=store.get("board",{}),order=null,lit=null,near=true,view="case",brd=1;

/* ---------- people and clues ---------- */
/* each list runs in episode order, so the last entry is where things ended up */
const latest=a=>a?.at(-1);
const PEO=Object.fromEntries(PEOPLE.map(([id,names,actor,group,emb,first,role,facts,links])=>[id,{id,names,group,emb,first,facts,links,role:latest(ROLES[id])?.[1]??role,actor:latest(ACTORS[id])?.[1]??actor}]));
const CLU=Object.fromEntries(CLUES.map(([id,title,emb,found,where,facts,closed,people,slot,set=1])=>[id,{id,found,where,facts,closed,people,slot,set,title,emb}]));
const name=p=>latest(p.names)?.[1]??p.names[0][1];
const lab=n=>EPS[n].label;
const solved=c=>c.closed!==null;
/* links run both ways */
const ties=id=>{const out={};for(const p of Object.values(PEO))for(const[o,,l]of p.links){
  if(p.id===id)out[o]=l;else if(o===id&&!out[p.id]&&!PEO[id].links.some(k=>k[0]===p.id))out[p.id]=REV[l]||l;}return Object.entries(out)};
const REV={...REV2,"daughter":"father","son":"father","father":"child","mother":"child","wife":"husband","husband":"wife","boss":"works for them","deputy":"boss","uncle":"nephew","nephew":"uncle","patient":"doctor","tutor":"taught him","employer":"works for him","employs her":"boss","partner":"partner","delivered her":"delivered as a baby","killed by him":"killed them","killed him":"killed by him","hired him":"hired by him","owes him":"is owed money","supplies him":"buys from him","saw him":"seen by her","seen by her":"saw him","admirer":"admired by","in love with him":"admired by her","owner":"pet bird","has a hold on her":"fears him","fears him":"has a hold on her","beaten by him":"beat him","his earlier case":"worked her case","dreamed of him":"seen in a dream","seen in a dream":"dreamed of him","boss and friend":"employs her","ex-boyfriend":"girlfriend","boyfriend":"girlfriend","secret boyfriend":"in love","girlfriend":"boyfriend","recruited her":"recruited","hired her":"hired by her","her boss":"works for him","calls her cousin":"called cousin by","at his cabin":"was at his cabin","was with her":"was with the bird","offers him evidence":"witness","works for him":"employs","blackmailed by her":"blackmails him","with her that night":"with her that night","helping her":"asked for help"};
const FILM=30,delTag='<span class="del">Deleted scene</span>';
const loc=n=>n?lab(n).toLowerCase():"the pilot";
const tape=n=>`<aside class="tape">${em("tape")}<p>${EPS[n].diane}</p><small>Tape to Diane, ${EPS[n].day}</small></aside>`;
const chipP=(p,l)=>`<a class="chip" href="#who-${p.id}">${em(p.emb)}<span>${name(p)}${l?`<small>${l}</small>`:""}</span></a>`;
const chipC=c=>`<a class="chip" href="#clue-${c.id}">${em(c.emb)}<span>${c.title}</span></a>`;

/* ---------- views ---------- */
const VIEWS={
case:["The case",()=>{const s=BESIDE.map(([id,h])=>[PEO[id],latest(h)]),cl=Object.values(CLU);
return `<section class="hero">${HERO()}<div class="wrap"><h1>Who was Laura Palmer?</h1><p>Every character, clue and episode of the series, the film and its deleted scenes.</p><div class="bar"><a class="btn" href="#episodes">Read the episodes</a><a class="btn quiet" href="#town">See the town</a></div></div></section>
<section class="band"><div class="wrap two"><div><h2>Where the case stands</h2><p class="state">${STATE[LAST]}</p><div class="behind"><h3>Where that leaves Cooper</h3><p>${COOPER[LAST]}</p></div>
<div class="counts"><a href="#board"><b>${cl.length}</b><span>pieces of evidence</span></a><a href="#board"><b>${cl.filter(c=>!solved(c)).length}</b><span>still unexplained</span></a><a href="#people"><b>${PEOPLE.length}</b><span>people on file</span></a></div></div>
${tape(LAST)}</div></section>
<section class="band panel"><div class="wrap split"><h2>Who was close to her</h2><ul class="sus">${s.map(([p,h])=>`<li><a href="#who-${p.id}">${em(p.emb)}<b>${name(p)}</b><em>${h[1]}</em><p>${h[2]}</p></a></li>`).join("")}</ul></div></section>
<section class="band"><div class="wrap split"><h2>Never answered</h2><ul class="asks">${QUESTIONS.filter(q=>q[2]==null).map(q=>`<li>${q[1]}</li>`).join("")}</ul></div></section>`}],

episodes:["Episodes",()=>{const card=e=>`<a class="ep" href="#ep-${e.n}"><span class="no">${e.label}</span><h3>${e.title}</h3><p>${e.sum}</p></a>`;
const part=(h,p,a,z)=>`<section class="part"><h2>${h}</h2><p class="lead">${p}</p><div class="eplist">${EPS.slice(a,z+1).map(card).join("")}</div></section>`;
return `<div class="wrap band"><h1>Episodes</h1>
${part("Season 1","Eight episodes covering eight days, from the morning Laura is found. First shown on ABC between 8 April and 23 May 1990.",0,7)}
${part("Season 2, part one","Nine episodes, and one more week in town. First shown between 30 September and 1 December 1990.",8,16)}
${part("Season 2, part two","Thirteen episodes, first shown between 8 December 1990 and 10 June 1991. The last two went out on one night.",17,29)}
${part("The film","A prequel, and in a few scenes a sequel. It came out the year after the series ended. 91 minutes of deleted scenes followed in 2014, and they are included here.",30,30)}
</div>`}],

people:["People",()=>`<div class="wrap band"><h1>People on file</h1><p class="lead" style="margin-top:14px">Everything the series and the film say about them, in the order it comes out.</p><div class="bar"><input id="find" type="search" placeholder="Name, job or actor" aria-label="Search people"><select id="grp" aria-label="Group"><option value="">Everyone</option>${Object.entries(GROUPS).filter(([k])=>Object.values(PEO).some(p=>p.group===k)).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select></div><div id="folk"></div></div>`,()=>{
const draw=()=>{const q=$("#find").value.trim().toLowerCase(),g=$("#grp").value;
const L=Object.values(PEO).filter(p=>(!g||p.group===g)&&(name(p)+" "+p.role+" "+p.actor).toLowerCase().includes(q));
$("#folk").innerHTML=nice(Object.entries(GROUPS).map(([k,v])=>{const l=L.filter(p=>p.group===k);return l.length?`<section class="group"><h2>${v}</h2><div class="folk">${l.map(p=>`<a class="pol" href="#who-${p.id}">${tile(p.emb,k)}<b>${name(p)}</b><span>${p.role}</span></a>`).join("")}</div></section>`:""}).join("")||"<p>Nobody on file matches that yet.</p>")};
$("#find").oninput=draw;$("#grp").onchange=draw;draw()}],

board:["Evidence",()=>`<div class="wrap" style="padding-top:clamp(34px,4vw,56px)"><h1>The evidence board</h1><div class="bar"><div class="seg" role="group" aria-label="Which board"><button class="btn quiet" data-brd="1" aria-pressed="${brd===1}">Laura’s case</button><button class="btn quiet" data-brd="2" aria-pressed="${brd===2}">Earle and the woods</button><button class="btn quiet" data-brd="3" aria-pressed="${brd===3}">The film</button></div><select id="jump" class="push" aria-label="Go to a card"><option value="">Find a card</option></select><button class="btn quiet" id="zoom"></button><button class="btn quiet" id="tidy">Reset layout</button></div></div>
<div class="cork" id="cork" tabindex="0" aria-label="Evidence board, scrolls both ways"><div class="size"><div class="surface"></div></div></div><div id="peek"></div>`,board],

days:["Last days",()=>{const film=(order||"film")==="film",ord=film?"film":order==="learned"?"learned":"happened",L=[...DAYS].sort((a,b)=>a[0]-b[0]);if(ord==="learned")L.sort((a,b)=>a[2]-b[2]||a[0]-b[0]);
return `<div class="wrap band split"><div><h1>Laura’s last days</h1><p class="lead" style="margin-top:16px">${film?"The film goes through her last week in order. Under each day is how it fits with what the series told us.":"The show tells this out of order, through witnesses who are often lying."}</p><div class="bar"><div class="seg" role="group" aria-label="Order"><button class="btn quiet" data-order="film" aria-pressed="${film}">In the film</button><button class="btn quiet" data-order="happened" aria-pressed="${ord==="happened"}">In the series</button><button class="btn quiet" data-order="learned" aria-pressed="${ord==="learned"}">As we learned it</button></div></div></div><div>${film?week():`
<ol class="days">${L.map(d=>`<li class="${d[3]==="Laura dies"?"death":""}"><time>${d[1]}</time><i></i><div><h3>${d[3]}</h3><p>${d[4]}</p><small>Revealed in ${d[2]?lab(d[2]).toLowerCase():"the pilot"}</small></div></li>`).join("")}</ol>
<p class="lead">That is as much as the series tells. The film goes back for the missing hours.</p>`}</div></div>`},()=>$$("[data-order]").forEach(b=>b.onclick=()=>{order=b.dataset.order;render(true)})],

town:["The town",()=>`<div class="wrap" style="padding-block:clamp(34px,4vw,56px) 24px"><h1>Twin Peaks, Washington</h1><p class="lead" style="margin:12px 0 0">Population 51,201. Pinch or use the buttons to zoom, and drag to look around.</p><div class="bar mapbar"><select id="goto" aria-label="Find a place"><option value="">Find a place</option>${[...PLACES].sort((a,b)=>a[1].replace(/^The /,"")<b[1].replace(/^The /,"")?-1:1).map(p=>`<option value="${p[0]}">${p[1]}</option>`).join("")}</select><div class="seg" role="group" aria-label="Which map"><button class="btn quiet" data-cave="0">The town</button><button class="btn quiet" data-cave="1">The cave drawing</button></div></div></div>${MAP()}<div class="wrap mapnote"><p>The show never gives one agreed layout. This one follows David Lynch’s own sketch for the land, and the 1991 visitors’ guide for the streets, with a few places moved to fit what happens on screen. The cave drawing is a new version of the one in Owl Cave, laid over the same ground.</p></div>`,()=>startMap()],

dream:["The Lodges",()=>lodges()]
};

const dreams=()=>`<div class="dreams">${DREAM.map(d=>{const f=d[2];return `<article><div><h3>${d[0]}</h3><p>${d[1]}</p></div><div>${f.length?f.map(x=>`<p><b>${lab(x[0])}.</b> ${x[1]}</p>`).join(""):'<p class="un">Never explained.</p>'}</div></article>`}).join("")}</div>`;
const lodges=()=>`<div class="lodge"><div class="room">${ROOM(true)}</div><div class="wrap band"><h1>The White Lodge and the Black</h1><p class="lead" style="margin-top:14px">What anyone has said about them, and who said it.</p><ol class="log dark">${LODGE.map(x=>`<li><span>${lab(x[0])}</span><div><b>${x[1]}</b>${x[2]}</div></li>`).join("")}</ol>
<h2 style="margin-top:80px">Cooper’s walk through the Black Lodge</h2><p class="lead" style="margin-top:12px">In the order it happens, for whatever order is worth in there.</p><ol class="walk">${WALK.map(x=>`<li><h3>${x[0]}</h3><p>${x[1]}</p></li>`).join("")}</ol>
<h2 style="margin-top:80px">The dream that started it</h2><p class="lead" style="margin-top:12px">What Cooper saw in episode 2, and what has come true since.</p>${dreams()}</div></div>`;
const week=()=>WEEK.map(([d,note,ev,ser])=>`<section class="day"><h2>${d}</h2>${note?`<p class="lead">${note}</p>`:""}<ul class="plain">${ev.map(x=>`<li>${x[2]?delTag:""}<b>${x[0]}</b>${x[1]}</li>`).join("")}</ul><dl class="fit">${ser.map(x=>`<div><dt data-f="${x[0]}">${x[0]}</dt><dd>${x[1]}</dd></div>`).join("")}</dl></section>`).join("");
/* the film has a page of its own shape: five parts, the deleted scenes, and where it disagrees with the series */
const filmParts=()=>`<div class="wrap band split"><div><h2>The deleted scenes</h2><p class="lead">Released in 2014 as The Missing Pieces. They were cut from the film, so treat them as footnotes to it. Anything taken from one is labelled across the site.</p></div><ul class="plain cuts">${MISSING.map(x=>`<li><small>${x[2]}</small><b>${x[0]}</b>${x[1]}</li>`).join("")}</ul></div>
<div class="band panel"><div class="wrap split"><div><h2>Where film and series disagree</h2><p class="lead">Neither is corrected here to suit the other.</p></div><div class="clash">${CLASH.map(x=>`<section><h3>${x[0]}</h3><div><p><b>Series</b>${x[1]}</p><p><b>Film</b>${x[2]}</p></div></section>`).join("")}</div></div></div>`;
const episode=n=>{const fm=n===FILM,e=EPS[n],cl=Object.values(CLU).filter(c=>c.found===n),up=Object.values(CLU).filter(c=>c.found<n&&c.facts.some(f=>f[0]===n)),pe=Object.values(PEO).filter(p=>p.first===n);
return `<article><div class="eptop"><svg viewBox="0 0 1600 420" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">${woods(61+n,1010,1640,360,150,34,"#22362d")}${woods(90+n,1090,1660,440,250,44,"#0c1311")}</svg><div class="wrap"><h1>${e.title}</h1><p class="sum">${e.sum}</p><dl class="facts">${[...(fm?[]:[["Episode",n||"Pilot"]]),["In the story",e.day],["First shown",e.air],["Written by",e.by],["Directed by",e.dir]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>${fm?`<div class="bar"><a class="btn" href="#days">Laura’s last week, day by day</a></div>`:""}</div></div>
${n<8?`<div class="band panel"><div class="wrap split"><h2>Knowing how it ends</h2><ul class="plain">${HIND.ep[n].map(x=>`<li>${x}</li>`).join("")}${AFTER.ep[n].map(x=>`<li><small>From the film</small>${x}</li>`).join("")}</ul></div></div>`:""}
<div class="wrap band beats">${(fm?Object.keys(e.beats).map(k=>[k,k]):Object.entries(THREADS)).filter(([k])=>e.beats[k]?.length).map(([k,v])=>`<section><h3>${v}</h3><ul>${e.beats[k].map(x=>`<li>${x}</li>`).join("")}</ul></section>`).join("")}</div>
${fm?filmParts():""}
<div class="band panel"><div class="wrap">${[["New evidence",cl.map(chipC)],["Evidence that moved on",up.map(chipC)],[n?"New faces":"Who we meet",pe.map(p=>chipP(p))]].filter(x=>x[1].length).map(([h,l],i)=>`<h2${i?' style="margin-top:44px"':""}>${h}</h2><div class="chips">${l.join("")}</div>`).join("")}</div></div>
<div class="wrap band two"><div><h2>Worth watching for</h2><ul class="plain">${e.watch.map(x=>`<li>${x}</li>`).join("")}</ul>${e.later.length?`<h2 style="margin-top:48px">What it sets up</h2><ul class="log dark">${e.later.map(x=>`<li><span>${lab(x[0])}</span><div>${x[1]}</div></li>`).join("")}</ul>`:""}</div><div>${tape(n)}<div class="behind"><h3>Where the case stands after this</h3><p>${STATE[n]}</p></div>${COOPER[n]?`<div class="behind"><h3>What Cooper knows</h3><p>${COOPER[n]}</p></div>`:""}</div></div>
<div class="wrap pager">${n?`<a class="btn quiet" href="#ep-${n-1}">Back to ${n>1?lab(n-1).toLowerCase():"the pilot"}</a>`:"<span></span>"}${n<LAST?`<a class="btn" href="#ep-${n+1}">On to ${lab(n+1).toLowerCase()}</a>`:'<a class="btn" href="#board">See the evidence board</a>'}</div></article>`};

const ring=(x,y,q,seed,sq)=>{const r=rnd(seed),a=[r()*6,r()*6,r()*6];let d="";for(let i=0;i<=40;i++){const t=i/40*Math.PI*2,k=q*(1+.13*Math.sin(2*t+a[0])+.08*Math.sin(3*t+a[1])+.05*Math.sin(5*t+a[2]));d+=(i?"L":"M")+(x+k*Math.cos(t)*1.5).toFixed(0)+" "+(y+k*Math.sin(t)*sq).toFixed(0)}return d+"z"};
const hills=(x,y,n,seed)=>Array.from({length:n},(_,i)=>`<path d="${ring(x,y,(n-i)*21,seed,.82)}" fill="#e9dfc8" fill-opacity=".028" stroke="#cfd8c4" stroke-opacity="${.13+i*.02}" stroke-width="1.1"/>`).join("");
/* The picture is drawn once for the visible area plus a margin. While it moves, that drawing is slid and scaled,
   and when it rests it is redrawn sharp. Names sit above it at a fixed size and step aside when they would collide. */
const MW=2400,MH=1800;let cam=null,cave=false,spotId="northern",mapWatch;
const RANK="northern station rr palmer mill roadhouse sparkwood owlcave grove school hospital bluepine traincarp jacks store bookhouse motel gasfarm cemetery johnson park bank haroldhouse deaddog lakehouse cabinp loghouse earlecabin powerglory deermeadow".split(" ");
/* long names go on two lines */
const twoLines=t=>{if(t.length<18)return t;const g=[...t.matchAll(/ /g)].map(m=>m.index).sort((a,b)=>Math.abs(a-t.length*.6)-Math.abs(b-t.length*.6))[0];return t.slice(0,g)+" <br>"+t.slice(g+1)};
const MAP=()=>{const L=[...PLACES],A=MAPART,part=i=>L.map(p=>i?`<g class="bld" data-p="${p[0]}">${A.parts[p[0]][1]}</g>`:A.parts[p[0]][0]).join("");
  return `<div class="town"><div class="mapbox" tabindex="0" role="group" aria-label="Map of Twin Peaks. Use the arrow keys to move, plus and minus to zoom"><svg class="art" aria-hidden="true"><defs>${A.defs}</defs><g class="day">${A.under}${part(0)}${A.roads}${A.over}${part(1)}<g class="lettering">${A.text}</g></g><g class="cave">${A.cave}</g></svg><div class="spots">${L.sort((a,b)=>a[4]-b[4]).map(p=>`<button class="spot" data-p="${p[0]}" aria-pressed="false">${twoLines(p[1])}</button>`).join("")}</div><div class="zoom"><button data-z="in" aria-label="Zoom in">+</button><button data-z="out" aria-label="Zoom out">−</button><button data-z="fit" aria-label="Show the whole map"><svg viewBox="0 0 20 20"><path d="M3 5l5-2 5 2 4-2v12l-4 2-5-2-5 2zM8 3v12M13 5v12"/></svg></button><button data-z="full" aria-label="Fill the screen" aria-pressed="false"><svg viewBox="0 0 20 20"><path d="M3 8V3h5M12 3h5v5M17 12v5h-5M8 17H3v-5"/></svg></button></div><p class="hint" role="status"></p></div><div id="place" aria-live="polite"></div></div>`};
function startMap(){
  const town=$(".town"),box=$(".mapbox"),art=$(".art"),spots=$$(".spot"),xy=Object.fromEntries(PLACES.map(p=>[p[0],p])),calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
  let w=0,h=0,min=.3,drawn=null,rest,anim=0,moved_=false;const max=2.6,lim=(v,a,b)=>Math.min(b,Math.max(a,v));
  const clampCam=()=>{cam.k=lim(cam.k,min,max);cam.x=lim(cam.x,w/2/cam.k,MW-w/2/cam.k);cam.y=lim(cam.y,h/2/cam.k,MH-h/2/cam.k)};
  const left=()=>w/2-cam.x*cam.k,top=()=>h/2-cam.y*cam.k;
  const draw=()=>{const mx=w*.35,my=h*.35;drawn={k:cam.k,x:left(),y:top(),mx,my};Object.assign(art.style,{left:-mx+"px",top:-my+"px",width:w+2*mx+"px",height:h+2*my+"px",transformOrigin:`${mx}px ${my}px`,transform:"none",willChange:"auto"});
    art.setAttribute("viewBox",[(-mx-drawn.x)/cam.k,(-my-drawn.y)/cam.k,(w+2*mx)/cam.k,(h+2*my)/cam.k].join(" "));box.classList.toggle("close",cam.k>.8);names()};
  /* names: the chosen place first, then by importance */
  /* names. Each may sit below, above or beside its building, but never on another building, name, piece of lettering or
     the buttons. The chosen place goes first, then by importance. One with no room waits until you zoom in. */
  const big={},boxOf=(e,x=0,y=0)=>{const r=e.getBBox();return[r.x+x,r.y+y,r.x+r.width+x,r.y+r.height+y]};
  $$(".bld",art).forEach(g=>big[g.dataset.p]=boxOf(g.firstElementChild,xy[g.dataset.p][3],xy[g.dataset.p][4]));
  const words=[...$$(".lettering>text",art).map(e=>boxOf(e)),...$$("[data-keep]",art).map(e=>{const t=e.transform.baseVal[0].matrix;return boxOf(e,t.e,t.f)})],homes=$$("[data-h]",art).map(e=>{const[x,y]=e.dataset.h.split(" ");return[e,x-12,y-18,+x+12,+y+1]});let streets=null;
  const scr=([a,b,c,d],m=0)=>[a*cam.k+left()-m,b*cam.k+top()-m,c*cam.k+left()+m,d*cam.k+top()+m],hits=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1];
  /* the cave drawing has its own shapes for three of the places */
  const carved={grove:[2140,770,2388,1015],northern:[425,512,522,655],owlcave:[1950,640,2020,705]},shape=id=>cave&&carved[id]||big[id];
  const spotAt=(b,side,sh)=>{const r=scr(shape(b.dataset.p)),W=b._w??=b.offsetWidth,H=b._h??=b.offsetHeight,cx=(r[0]+r[2])/2,cy=(r[1]+r[3])/2;
    return side==="below"?[cx-W/2+sh*W,r[3]+5]:side==="above"?[cx-W/2+sh*W,r[1]-H-5]:[side==="right"?r[2]+6:r[0]-W-6,cy-H/2+sh*H]};
  const WAYS=[["below",0],["below",.22],["below",-.22],["right",0],["left",0],["above",0],["below",.4],["below",-.4],["above",.3],["above",-.3],["right",.5],["left",.5],["right",-.5],["left",-.5]];
  const place=()=>spots.forEach(b=>{const[x,y]=spotAt(b,...b._at||WAYS[0]);b.style.transform=`translate(${x}px,${y}px)`});
  const names=()=>{const on=cave?["owlcave","northern","grove"]:null,kept=[[w-68,h-206,w,h]],art_=Object.entries(big).map(([id,r])=>[id,scr(r,2)]),text=cave?[]:words.map(r=>scr(r));box.classList.toggle("far",cam.k<.62);
    if(box._far!==(box._far=cam.k<.62))spots.forEach(b=>b._w=b._h=null);
    [...spots].sort((a,b)=>(b.dataset.p===spotId)-(a.dataset.p===spotId)||RANK.indexOf(a.dataset.p)-RANK.indexOf(b.dataset.p)).forEach(b=>{const id=b.dataset.p,mine=scr(shape(id)),out=on&&!on.includes(id);b.hidden=!!out;
      const inView=!out&&mine[2]>8&&mine[0]<w-8&&mine[3]>8&&mine[1]<h-8,tries=b._at?[b._at,...WAYS]:WAYS;
      const free=soft=>tries.find(([s,sh])=>{const[x,y]=spotAt(b,s,sh),r=[x-3,y-3,x+b._w+3,y+b._h+3];return r[0]>1&&r[1]>1&&r[2]<w-1&&r[3]<h-1&&!kept.some(q=>hits(r,q))&&(on||!art_.some(([o,q])=>o!==id&&hits(r,q)))&&(soft||!text.some(q=>hits(r,q)))});
      const at=inView&&(free(false)||free(true));if(at){b._at=at;const[x,y]=spotAt(b,...at);kept.push([x-3,y-3,x+b._w+3,y+b._h+3])}b.classList.toggle("off",!at)});
    /* small houses and street names that would be half covered step aside */
    const over=kept.slice(1);homes.forEach(([e,...r])=>{const q=scr(r);e.style.display=!cave&&over.some(o=>hits(o,q))?"none":""});
    if(cam.k>.8){streets??=$$(".names text",art).map(e=>[e,boxOf(e)]);streets.forEach(([e,r])=>{const q=scr(r,-2);e.style.visibility=over.some(o=>hits(o,q))?"hidden":""})}place()};
  const show=()=>{clampCam();const s=cam.k/drawn.k,dx=left()-drawn.x*s,dy=top()-drawn.y*s;
    if(s>1.9||s<.62||dx-drawn.mx*s>0||dy-drawn.my*s>0||dx+(w+drawn.mx)*s<w||dy+(h+drawn.my)*s<h)draw();else{art.style.willChange="transform";art.style.transform=`translate(${dx}px,${dy}px) scale(${s})`}
    place();clearTimeout(rest);rest=setTimeout(()=>box.isConnected&&draw(),160)};
  const zoomAt=(px,py,k)=>{k=lim(k,min,max);const wx=(px-left())/cam.k,wy=(py-top())/cam.k;cam.k=k;cam.x=wx+(w/2-px)/k;cam.y=wy+(h/2-py)/k;show()};
  const stop=()=>{cancelAnimationFrame(anim);anim=0};
  const fly=(x,y,k)=>{stop();const a={...cam};const to={k:lim(k,min,max)};to.x=lim(x,w/2/to.k,MW-w/2/to.k);to.y=lim(y,h/2/to.k,MH-h/2/to.k);if(calm){Object.assign(cam,to);return show()}
    const t0=performance.now(),step=t=>{if(!box.isConnected)return;const u=Math.min(1,(t-t0)/480),e=1-(1-u)**3;cam.k=a.k*(to.k/a.k)**e;const f=Math.abs(to.k-a.k)<.001?e:(1/a.k-1/cam.k)/(1/a.k-1/to.k);cam.x=a.x+(to.x-a.x)*f;cam.y=a.y+(to.y-a.y)*f;show();anim=u<1?requestAnimationFrame(step):0};anim=requestAnimationFrame(step)};
  const size=first=>{w=box.clientWidth;h=box.clientHeight;if(!w||!h)return;min=Math.max(w/MW,h/MH);cam??={x:1130,y:900,k:Math.max(min,w<700?.42:0)};if(first)drawn=null;clampCam();draw();show()};
  const pick=(id,go)=>{spotId=id;const p=xy[id];spots.forEach(b=>b.setAttribute("aria-pressed",b.dataset.p===id));$$(".bld",art).forEach(g=>g.classList.toggle("on",g.dataset.p===id));$("#place").innerHTML=nice(`${tile(p[5])}<h2>${p[1]}</h2><ul class="plain">${p[6].map(f=>`<li><small>${lab(f[0])}${f[2]===2?", deleted scene":""}</small>${f[1]}</li>`).join("")}</ul>`);$("#place").scrollTop=0;
    if(go)fly(p[3],p[4]-30,Math.max(cam.k,1.15));else names()};
  /* moving: one finger or the mouse drags, two fingers zoom */
  const pts=new Map();let speed=[0,0],last=0,travel=0;const at=e=>{const r=box.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  box.addEventListener("pointerdown",e=>{if(e.button||e.target.closest(".zoom"))return;stop();if(!pts.size)travel=0;pts.set(e.pointerId,at(e));speed=[0,0];last=e.timeStamp});
  box.addEventListener("pointermove",e=>{const a=pts.get(e.pointerId);if(!a)return;if(e.pointerType==="mouse"&&!e.buttons){pts.delete(e.pointerId);return}const b=at(e);
    if(pts.size===1){const d=[b[0]-a[0],b[1]-a[1]];travel+=Math.hypot(...d);if(travel>6){if(!box.hasPointerCapture(e.pointerId))box.setPointerCapture(e.pointerId);box.classList.add("grab");cam.x-=d[0]/cam.k;cam.y-=d[1]/cam.k;const dt=Math.max(8,e.timeStamp-last);speed=speed.map((v,i)=>v*.6+d[i]/dt*.4);last=e.timeStamp;pts.set(e.pointerId,b);show()}else pts.set(e.pointerId,b)}
    else{travel=99;const o=[...pts].find(([i])=>i!==e.pointerId)[1],d0=Math.hypot(a[0]-o[0],a[1]-o[1])||1,d1=Math.hypot(b[0]-o[0],b[1]-o[1])||1,m0=[(a[0]+o[0])/2,(a[1]+o[1])/2],m1=[(b[0]+o[0])/2,(b[1]+o[1])/2];cam.x-=(m1[0]-m0[0])/cam.k;cam.y-=(m1[1]-m0[1])/cam.k;pts.set(e.pointerId,b);clampCam();zoomAt(m1[0],m1[1],cam.k*d1/d0)}});
  const up=e=>{if(!pts.delete(e.pointerId))return;if(pts.size)return speed=[0,0];box.classList.remove("grab");if(travel>6&&e.type==="pointerup"&&!calm&&e.timeStamp-last<60&&Math.hypot(...speed)>.15){let t=performance.now();const glide=n=>{const dt=Math.min(40,n-t);t=n;speed=speed.map(v=>v*.995**dt);cam.x-=speed[0]*dt/cam.k;cam.y-=speed[1]*dt/cam.k;show();anim=Math.hypot(...speed)>.03&&box.isConnected?requestAnimationFrame(glide):0};anim=requestAnimationFrame(glide)}};
  box.addEventListener("pointerup",up);box.addEventListener("pointercancel",up);
  box.addEventListener("click",e=>{const z=e.target.closest("[data-z]")?.dataset.z;if(z){if(z==="in"||z==="out")fly(cam.x,cam.y,cam.k*(z==="in"?1.6:1/1.6));else if(z==="fit")fly(MW/2,MH/2,min);else full(!town.classList.contains("full"));return}
    if(travel>6&&e.detail)return;const p=e.target.closest("[data-p]");if(p&&!(cave&&p.classList.contains("bld")))pick(p.dataset.p,e.detail===0&&e.isTrusted)});
  box.addEventListener("dblclick",e=>{if(e.target.closest(".zoom,.spot"))return;const[x,y]=at(e),k=Math.min(max,cam.k*1.8),wx=(x-left())/cam.k,wy=(y-top())/cam.k;fly(wx+(w/2-x)/k,wy+(h/2-y)/k,k)});
  let ht;box.addEventListener("wheel",e=>{if(e.ctrlKey||e.metaKey||town.classList.contains("full")){e.preventDefault();stop();zoomAt(...at(e),cam.k*Math.exp(-e.deltaY*(e.ctrlKey?.01:.0025)))}else{const t=$(".hint",box);t.textContent="Pinch, or hold ⌘ or Ctrl and scroll, to zoom";t.classList.add("show");clearTimeout(ht);ht=setTimeout(()=>t.classList.remove("show"),1300)}},{passive:false});
  /* a trackpad pinch in Safari arrives as its own kind of event */
  let g0=1;box.addEventListener("gesturestart",e=>{e.preventDefault();g0=cam.k});box.addEventListener("gesturechange",e=>{e.preventDefault();if(!pts.size)zoomAt(...at(e),g0*e.scale)});
  box.addEventListener("keydown",e=>{const d={ArrowLeft:[-90,0],ArrowRight:[90,0],ArrowUp:[0,-90],ArrowDown:[0,90]}[e.key];if(d){e.preventDefault();stop();cam.x+=d[0]/cam.k;cam.y+=d[1]/cam.k;show()}else if(e.key==="+"||e.key==="=")fly(cam.x,cam.y,cam.k*1.6);else if(e.key==="-")fly(cam.x,cam.y,cam.k/1.6)});
  const full=on=>{town.classList.toggle("full",on);document.documentElement.classList.toggle("mapfull",on);const b=$("[data-z=full]");b.setAttribute("aria-pressed",on);b.setAttribute("aria-label",on?"Leave full screen":"Fill the screen")};document.documentElement.classList.remove("mapfull");
  town.addEventListener("keydown",e=>{if(e.key==="Escape"&&town.classList.contains("full"))full(false)});
  const layer=()=>{spots.forEach(b=>b._at=null);box.classList.toggle("incave",cave);$$("[data-cave]").forEach(b=>b.setAttribute("aria-pressed",!!+b.dataset.cave===cave));names()};
  $$("[data-cave]").forEach(b=>b.onclick=()=>{cave=!!+b.dataset.cave;if(cave)pick("owlcave");layer()});
  $("#goto").onchange=e=>{const id=e.target.value;if(id){if(cave&&!["owlcave","northern","grove"].includes(id)){cave=false;layer()}pick(id,true)}};
  mapWatch?.disconnect();mapWatch=new ResizeObserver(()=>box.isConnected?size():mapWatch.disconnect());size(1);mapWatch.observe(box);pick(spotId);layer();document.fonts?.ready.then(()=>{spots.forEach(b=>b._w=b._h=null);if(box.isConnected)names()})}

/* ---------- the board ---------- */
const spot=(id,s)=>moved[id]||[40+s[0]*212+((s[1]*37+s[0]*23)%34),34+s[1]*200+((s[0]*41)%30)];
function board(){
  const two=brd>1,pk=["p-","q-","f-"][brd-1],home=["p-laura","q-earle","f-laura"][brd-1];
  const S=$(".surface"),cork=$("#cork"),cl=Object.values(CLU).filter(c=>c.set===brd),pp=[PINNED,PINNED2,PINNED3][brd-1],pos={},edges=[];
  cl.forEach(c=>pos["c-"+c.id]=spot("c-"+c.id,c.slot));pp.forEach(([id,s])=>pos[pk+id]=spot(pk+id,s));
  cl.forEach(c=>c.people.forEach(([id,,l])=>{if(pos[pk+id])edges.push(["c-"+c.id,pk+id,l])}));
  S.innerHTML=nice(`<svg></svg>`+cl.map(c=>`<button class="pin" data-k="c-${c.id}">${tile(c.emb)}<b>${c.title}</b><span class="st ${solved(c)?"ok":""}">${solved(c)?"Explained":"Open"}</span></button>`).join("")+pp.map(([id])=>`<button class="pin who" data-k="${pk}${id}">${tile(PEO[id].emb,PEO[id].group)}<b>${name(PEO[id])}</b></button>`).join(""));
  const pins=Object.fromEntries($$(".pin",S).map(b=>[b.dataset.k,b]));
  $("#jump").innerHTML='<option value="">Find a card</option>'+Object.keys(pins).map(k=>`<option value="${k}">${$("b",pins[k]).textContent}</option>`).join("");
  const W=Math.max(1760,...Object.values(pos).map(v=>v[0]+200)),H=Math.max(1050,...Object.values(pos).map(v=>v[1]+215));S.style.width=W+"px";S.style.height=H+"px";
  $$("[data-brd]").forEach(b_=>b_.onclick=()=>{brd=+b_.dataset.brd;lit=null;near=true;render(true);$(`[data-brd="${brd}"]`).focus()});
  const scale=()=>near?1:Math.max(.2,(cork.clientWidth)/W);
  const strings=()=>{const mid=k=>[pos[k][0]+82,pos[k][1]+2];$("svg",S).innerHTML=edges.map(([a,b_,l])=>{const[x,y]=mid(a),[u,v]=mid(b_),on=lit&&(a===lit||b_===lit)?" lit":"",sag=Math.hypot(u-x,v-y)*.07;return `<path class="str${on}" d="M${x} ${y}Q${(x+u)/2} ${(y+v)/2+sag} ${u} ${v}"/><text class="${on}" x="${(x+u)/2}" y="${(y+v)/2+sag/2-6}">${l}</text>`}).join("")};
  const place=()=>{const z=scale();S.style.transform=`scale(${z})`;Object.assign($(".size").style,{width:W*z+"px",height:H*z+"px"});cork.style.height=near?"":Math.min(innerHeight*.8,H*z+24)+"px";for(const k in pins){pins[k].style.left=pos[k][0]+"px";pins[k].style.top=pos[k][1]+"px"}strings()};
  const peek=()=>{const k=lit,el=$("#peek");if(!k||!pins[k]){el.innerHTML="<div class='wrap'><h3>Pick a card</h3><p>Its strings light up and its story appears here. With a mouse you can drag cards around.</p></div>";return}
    const id=k.slice(2);if(k[0]==="c"){const c=CLU[id];el.innerHTML=nice(`<div class="wrap"><h3>${c.title}</h3><p>${latest(c.facts)[1]}</p><a class="btn" href="#clue-${id}">Open the full record</a></div>`)}else{const p=PEO[id];el.innerHTML=nice(`<div class="wrap"><h3>${name(p)}</h3><p>${upTo(p.facts).at(-1)?.[1]||p.role}</p><a class="btn" href="#who-${id}">Open the file</a></div>`)}};
  const light=k=>{lit=lit===k?null:k;S.classList.toggle("focus",!!lit);const on=new Set([lit]);edges.forEach(([a,b_])=>{if(a===lit)on.add(b_);if(b_===lit)on.add(a)});for(const q in pins){pins[q].classList.toggle("lit",on.has(q));pins[q].setAttribute("aria-pressed",q===lit)}strings();peek()};
  const go=k=>{const z=scale();cork.scrollTo({left:(pos[k][0]+82)*z-cork.clientWidth/2,top:(pos[k][1]+80)*z-cork.clientHeight/2})};
  for(const k in pins){const b_=pins[k];let d=null,drag=false;
    b_.onpointerdown=e=>{if(e.pointerType==="touch"||e.button)return;drag=false;d=[e.clientX,e.clientY,...pos[k]];b_.setPointerCapture(e.pointerId)};
    b_.onpointermove=e=>{if(!d)return;const z=scale(),x=(e.clientX-d[0])/z,y=(e.clientY-d[1])/z;if(!drag&&Math.hypot(x,y)<6)return;drag=true;pos[k]=[Math.min(W-170,Math.max(4,d[2]+x)),Math.min(H-170,Math.max(10,d[3]+y))];place()};
    b_.onpointerup=b_.onpointercancel=()=>{if(d&&drag){moved[k]=pos[k];store.set("board",moved)}d=null};
    b_.onclick=()=>{if(drag){drag=false;return}light(k)}}
  const zl=()=>$("#zoom").textContent=near?"See the whole board":"Move in close";
  $("#zoom").onclick=()=>{near=!near;zl();place();if(near)go(lit&&pins[lit]?lit:home);else cork.scrollTo(0,0)};
  $("#tidy").onclick=()=>{moved={};store.set("board",moved);render(true)};
  $("#jump").onchange=e=>{const k=e.target.value;if(!k)return;if(lit!==k)light(k);go(k);e.target.value=""};
  zl();place();const keep=lit;lit=null;if(keep&&pins[keep])light(keep);else peek();go(lit||home);window.onresize=()=>view==="board"&&$(".surface")===S&&place();
}

/* ---------- folders ---------- */
const dlg=$("#file");
const rec=fs=>`<ol class="log">${fs.map(f=>`<li><span>${lab(f[0])}</span><div>${f[3]?`<em>Cooper learns it in ${loc(f[3])}</em>`:f[2]===2?"<em>Deleted scene</em>":f[2]?"<em>Secret</em>":""}${f[1]}</div></li>`).join("")}</ol>`;
const look=(k,id)=>(HIND[k][id]?`<div class="behind"><h3>In hindsight</h3><p>${HIND[k][id]}</p></div>`:"")+(AFTER[k][id]?`<div class="behind"><h3>After the film</h3><p>${AFTER[k][id]}</p></div>`:"");
const folder={who(id){const p=PEO[id];const t=ties(id),c=Object.values(CLU).filter(c=>c.people.some(x=>x[0]===id));
return `${tile(p.emb,p.group)}<div class="in"><h2 id="file-title">${name(p)}</h2><p class="role">${p.role}.</p>${p.actor?`<p class="meta">Played by ${p.actor}</p>`:""}${look("who",id)}<h3>What we know</h3>${rec(p.facts)}${t.length?`<h3>Connections</h3><div class="links">${t.map(([o,l])=>chipP(PEO[o],l[0].toUpperCase()+l.slice(1))).join("")}</div>`:""}${c.length?`<h3>Evidence</h3><div class="chips">${c.map(chipC).join("")}</div>`:""}</div>`},
clue(id){const c=CLU[id];const pp=c.people;
return `${tile(c.emb)}<div class="in"><h2 id="file-title">${c.title}</h2><p class="role">${solved(c)?`Explained by ${c.closed?lab(c.closed).toLowerCase():"the pilot"}.`:"Still open."}</p><p class="meta">Found: ${c.where}</p>${look("clue",id)}<h3>What we know</h3>${rec(c.facts)}${pp.length?`<h3>Points to</h3><div class="links">${pp.map(([o,,l])=>chipP(PEO[o],l[0].toUpperCase()+l.slice(1))).join("")}</div>`:""}</div>`}};
const openFile=(kind,id)=>{dlg.innerHTML=nice(`<div class="sheet"><button class="btn x" id="shut">Close</button>${folder[kind](id)}</div>`);if(!dlg.open)dlg.showModal();dlg.scrollTop=0;$("#shut").onclick=()=>dlg.close()};
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
dlg.onclose=()=>{if(/^#(who|clue)-/.test(location.hash))history.replaceState(null,"","#"+base)};

/* ---------- routing ---------- */
let base="case";
const nav=()=>$("#nav").innerHTML=Object.entries(VIEWS).map(([k,v])=>`<a href="#${k}" ${k===view?'aria-current="page"':""}>${v[0]}</a>`).join("");
const epOf=h=>{const m=/^ep-(\d{1,2})$/.exec(h);return m&&+m[1]<=LAST?m:null};
function render(stay){const m=epOf(base),y=scrollY;
  if(m){view="episodes";const n=+m[1];$("#main").innerHTML=nice(episode(n))}
  else{view=VIEWS[base]?base:"case";$("#main").innerHTML=nice(VIEWS[view][1]());VIEWS[view][2]?.()}
  nav();const a=$("#nav [aria-current]");if(a)$("#nav").scrollLeft=a.offsetLeft-60;scrollTo(0,stay?y:0)}
let shown=null;
function route(){const h=location.hash.slice(1),m=/^(who|clue)-([a-z]+)$/.exec(h);
  if(m&&(m[1]==="who"?PEO:CLU)[m[2]]){if(shown===null){render();shown=base}openFile(m[1],m[2]);return}
  if(dlg.open)dlg.close();base=epOf(h)||VIEWS[h]?h:"case";shown=base;render()}
addEventListener("hashchange",route);route();
}
