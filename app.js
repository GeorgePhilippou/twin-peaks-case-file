{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const nice=h=>h.replace(/'(?=[^<>]*(?:<|$))/g,(q,i,t)=>/[\s(>]/.test(t[i-1]||" ")?"‘":"’");
const tile=(e,g)=>`<span class="tile"${g?` data-g="${g}"`:""}>${em(e)}</span>`;
const store={get(k,d){try{return JSON.parse(localStorage.getItem("tp-"+k))??d}catch{return d}},set(k,v){try{localStorage.setItem("tp-"+k,JSON.stringify(v))}catch{}}};
const LAST=EPS.length-1;
let dial=Math.min(LAST,Math.max(0,+store.get("dial",0)||0)),moved=store.get("board",{}),order=null,lit=null,near=true,view="case",hind=store.get("hind",false),brd=1;

/* ---------- what is known at the dial ---------- */
const PEO=Object.fromEntries(PEOPLE.map(([id,names,actor,group,emb,first,role,facts,links])=>[id,{id,names,group,emb,first,facts,links,get role(){return latest(ROLES[id]||[])?.[1]??role},get actor(){return latest(ACTORS[id]||[])?.[1]??actor}}]));
const CLU=Object.fromEntries(CLUES.map(([id,title,emb,found,where,facts,closed,people,slot,set=1])=>[id,{id,found,where,facts,closed,people,slot,set,get title(){const e=EARLY[id];return e&&dial<e[0]?e[1]:title},get emb(){const e=EARLY[id];return e&&dial<e[0]?e[2]:emb}}]));
const upTo=a=>a.filter(x=>x[0]<=dial),latest=a=>upTo(a).at(-1);
const name=p=>latest(p.names)?.[1]??p.names[0][1];
const knows=p=>p&&p.first<=dial,has=c=>c&&c.found<=dial;
const lab=n=>EPS[n].label,isNew=x=>dial>0&&x.facts.some(f=>f[0]===dial);
const tag=x=>isNew(x)?'<span class="new">New</span>':"";
const solved=c=>c.closed!==null&&c.closed<=dial;
/* links run both ways, but only once both ends and the link itself are known */
const ties=id=>{const out={};for(const p of Object.values(PEO))for(const[o,e,l]of p.links){if(e>dial||!knows(p)||!knows(PEO[o]))continue;
  if(p.id===id)out[o]=l;else if(o===id&&!out[p.id]&&!PEO[id].links.some(k=>k[0]===p.id&&k[1]<=dial))out[p.id]=REV[l]||l;}return Object.entries(out)};
const REV={...REV2,"daughter":"father","son":"father","father":"child","mother":"child","wife":"husband","husband":"wife","boss":"works for them","deputy":"boss","uncle":"nephew","nephew":"uncle","patient":"doctor","tutor":"taught him","employer":"works for him","employs her":"boss","partner":"partner","delivered her":"delivered as a baby","killed by him":"killed them","killed him":"killed by him","hired him":"hired by him","owes him":"is owed money","supplies him":"buys from him","saw him":"seen by her","seen by her":"saw him","admirer":"admired by","in love with him":"admired by her","owner":"pet bird","has a hold on her":"fears him","fears him":"has a hold on her","beaten by him":"beat him","his earlier case":"worked her case","dreamed of him":"seen in a dream","seen in a dream":"dreamed of him","boss and friend":"employs her","ex-boyfriend":"girlfriend","boyfriend":"girlfriend","secret boyfriend":"in love","girlfriend":"boyfriend","recruited her":"recruited","hired her":"hired by her","her boss":"works for him","calls her cousin":"called cousin by","at his cabin":"was at his cabin","was with her":"was with the bird","offers him evidence":"witness","works for him":"employs","blackmailed by her":"blackmails him","with her that night":"with her that night","helping her":"asked for help"};
const FILM=30,isFilm=()=>dial===FILM,delTag='<span class="del">Deleted scene</span>';
const loc=n=>n?lab(n).toLowerCase():"the pilot";
/* looking back: notes on season 1, once Laura's case is over */
const canHind=()=>dial>=16;
const hindBtn=()=>canHind()?`<button class="btn quiet" data-hind aria-pressed="${hind}">Season 1 in hindsight: ${hind?"on":"off"}</button>`:"";
const hindOn=()=>canHind()&&hind;
const tape=n=>`<aside class="tape">${em("tape")}<p>${EPS[n].diane}</p><small>Tape to Diane, ${EPS[n].day}</small></aside>`;
const chipP=(p,l)=>`<a class="chip" href="#who-${p.id}">${em(p.emb)}<span>${name(p)}${l?`<small>${l}</small>`:""}</span></a>`;
const chipC=c=>`<a class="chip" href="#clue-${c.id}">${em(c.emb)}<span>${c.title}</span></a>`;

/* ---------- views ---------- */
const VIEWS={
case:["The case",()=>{const late=dial>16,s=(isFilm()?BESIDE:late?WATCHING:SUSPECTS).map(([id,h])=>[PEO[id],latest(h)]).filter(x=>x[1]&&knows(x[0])&&!(dial>7&&!isFilm()&&/^(james|bobby)$/.test(x[0].id))),cl=Object.values(CLU).filter(has),op=cl.filter(c=>!solved(c));
return `<section class="hero">${HERO()}<div class="wrap"><h1>${isFilm()?"Who was Laura Palmer?":late?"Where is BOB?":"Who killed Laura Palmer?"}</h1><p>Every character, clue and episode, with nothing past the point you’ve reached.</p><button class="btn" data-open>Choose where I’m up to</button></div></section>
<section class="band"><div class="wrap two"><div><h2>Where the case stands after ${loc(dial)}</h2><p class="state">${STATE[dial]}</p>${COOPER[dial]?`<div class="behind"><h3>Where that leaves Cooper</h3><p>${COOPER[dial]}</p></div>`:""}
<div class="counts"><a href="#board"><b>${cl.length}</b><span>pieces of evidence</span></a><a href="#board"><b>${op.length}</b><span>still unexplained</span></a><a href="#people"><b>${Object.values(PEO).filter(knows).length}</b><span>people on file</span></a></div></div>
${tape(dial)}</div></section>
<section class="band panel"><div class="wrap split"><h2>${isFilm()?"Who was close to her":late?"Who to keep an eye on":"Who we’re looking at"}</h2><ul class="sus">${s.map(([p,h])=>`<li><a href="#who-${p.id}">${em(p.emb)}<b>${name(p)}</b><em>${h[1]}</em><p>${h[2]}</p></a></li>`).join("")}</ul></div></section>
<section class="band"><div class="wrap split"><div><h2>Open questions</h2><div class="bar"><a class="btn" href="#ep-${dial}">Read ${loc(dial)}</a>${hindBtn()}</div>${canHind()?`<p class="lead">Hindsight adds a note to season 1 episodes, people and clues, now that you know who did it.</p>`:""}</div><ul class="asks">${(dial<2?["Who killed Laura Palmer?","Who is the grey-haired man, if there is one?"].slice(0,dial+1):QUESTIONS.filter(q=>q[0]<=dial&&!(q[2]<=dial)).map(q=>q[1])).map(q=>`<li>${q}</li>`).join("")}</ul></div></section>`}],

episodes:["Episodes",()=>{const card=e=>`<a class="ep" href="#ep-${e.n}"><span class="no">${e.label}</span><h3>${e.title}</h3><p>${e.sum}</p></a>`;
const part=(h,p,a,z)=>{if(dial<a-1)return"";const n=dial+1;return `<section class="part"><h2>${h}</h2><p class="lead">${p}</p><div class="eplist">${EPS.slice(a,Math.min(dial,z)+1).map(card).join("")}${n>=a&&n<=z?`<button class="ep shut" data-set="${n}"><span class="no">${lab(n)}</span><h3>Sealed</h3><p>I’ve watched this one. Open it.</p></button>`:""}</div></section>`};
return `<div class="wrap band"><h1>Episodes</h1>${canHind()?`<div class="bar">${hindBtn()}</div>`:""}
${part("Season 1","Eight episodes covering eight days, from the morning Laura is found. First shown on ABC between 8 April and 23 May 1990.",0,7)}
${part("Season 2, part one","Nine episodes, and one more week in town. First shown between 30 September and 1 December 1990.",8,16)}
${part("Season 2, part two","Thirteen episodes, first shown between 8 December 1990 and 10 June 1991. The last two went out on one night.",17,29)}
${part("The film","A prequel, and in a few scenes a sequel. It came out the year after the series ended. 91 minutes of deleted scenes followed in 2014, and they are included here.",30,30)}
${dial<28?`<p class="lead" style="margin-top:26px">${28-dial} more ${28-dial===1?"episode is":"episodes are"} sealed after that. If you’re further on, change the red button at the top.</p>`:""}</div>`}],

people:["People",()=>`<div class="wrap band"><h1>People on file</h1><p class="lead" style="margin-top:14px">Each file opens with what the show has told you so far.</p><div class="bar"><input id="find" type="search" placeholder="Name, job or actor" aria-label="Search people"><select id="grp" aria-label="Group"><option value="">Everyone</option>${Object.entries(GROUPS).filter(([k])=>Object.values(PEO).some(p=>p.group===k&&knows(p))).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select></div><div id="folk"></div></div>`,()=>{
const draw=()=>{const q=$("#find").value.trim().toLowerCase(),g=$("#grp").value;
const L=Object.values(PEO).filter(p=>knows(p)&&(!g||p.group===g)&&(name(p)+" "+p.role+" "+p.actor).toLowerCase().includes(q));
$("#folk").innerHTML=nice(Object.entries(GROUPS).map(([k,v])=>{const l=L.filter(p=>p.group===k);return l.length?`<section class="group"><h2>${v}</h2><div class="folk">${l.map(p=>`<a class="pol" href="#who-${p.id}">${tile(p.emb,k)}<b>${name(p)}</b><span>${p.role}</span>${tag(p)}</a>`).join("")}</div></section>`:""}).join("")||"<p>Nobody on file matches that yet.</p>")};
$("#find").oninput=draw;$("#grp").onchange=draw;draw()}],

board:["Evidence",()=>`<div class="wrap" style="padding-top:clamp(34px,4vw,56px)"><h1>The evidence board</h1><div class="bar">${dial>=9?`<div class="seg" role="group" aria-label="Which board"><button class="btn quiet" data-brd="1" aria-pressed="${brd===1}">Laura’s case</button><button class="btn quiet" data-brd="2" aria-pressed="${brd===2}">Earle and the woods</button>${isFilm()?`<button class="btn quiet" data-brd="3" aria-pressed="${brd===3}">The film</button>`:""}</div>`:""}<select id="jump" class="push" aria-label="Go to a card"><option value="">Find a card</option></select><button class="btn quiet" id="zoom"></button><button class="btn quiet" id="tidy">Reset layout</button></div></div>
<div class="cork" id="cork" tabindex="0" aria-label="Evidence board, scrolls both ways"><div class="size"><div class="surface"></div></div></div><div id="peek"></div>`,board],

days:["Last days",()=>{const film=isFilm()&&(order||"film")==="film",ord=film?"film":order==="learned"?"learned":"happened",L=DAYS.filter(d=>d[2]<=dial).sort((a,b)=>a[0]-b[0]);if(ord==="learned")L.sort((a,b)=>a[2]-b[2]||a[0]-b[0]);
return `<div class="wrap band split"><div><h1>Laura’s last days</h1><p class="lead" style="margin-top:16px">${film?"The film goes through her last week in order. Under each day is how it fits with what the series told us.":"The show tells this out of order, through witnesses who are often lying."}</p><div class="bar"><div class="seg" role="group" aria-label="Order">${isFilm()?`<button class="btn quiet" data-order="film" aria-pressed="${film}">In the film</button>`:""}<button class="btn quiet" data-order="happened" aria-pressed="${ord==="happened"}">${isFilm()?"In the series":"As it happened"}</button><button class="btn quiet" data-order="learned" aria-pressed="${ord==="learned"}">As we learned it</button></div></div></div><div>${film?week():`
<ol class="days">${L.map(d=>`<li class="${d[3]==="Laura dies"?"death":""} ${dial&&d[2]===dial?"fresh":""}"><time>${d[1]}</time><i></i><div><h3>${d[3]}</h3><p>${d[4]}</p><small>Revealed in ${d[2]?lab(d[2]).toLowerCase():"the pilot"}</small></div></li>`).join("")}</ol>
${dial<16?`<p class="lead">There are gaps here. Later episodes fill some of them.</p>`:`<p class="lead">That is as much as the series tells. Hours are still missing, and the film Fire Walk with Me goes back for them.</p>`}`}</div></div>`},()=>$$("[data-order]").forEach(b=>b.onclick=()=>{order=b.dataset.order;render(true)})],

town:["The town",()=>`<div class="wrap" style="padding-block:clamp(34px,4vw,56px) 28px"><h1>Twin Peaks, Washington</h1><p class="lead" style="margin:12px 0 0">Population 51,201. The layout is imagined, as the show never gives one.</p></div><div class="town"><div class="mapbox"><div class="map">${MAP()}${PLACES.filter(p=>p[2]<=dial).map(p=>`<button class="spot" data-p="${p[0]}" aria-pressed="false" style="left:${p[3]/12}%;top:${p[4]/8}%"><i></i><span>${p[1]}</span></button>`).join("")}</div></div><div id="place" aria-live="polite"></div></div>`,()=>{
const pick=id=>{const p=PLACES.find(x=>x[0]===id);$$(".spot").forEach(b=>b.setAttribute("aria-pressed",b.dataset.p===id));$("#place").innerHTML=nice(`${tile(p[5])}<h2>${p[1]}</h2><ul class="plain">${upTo(p[6]).map(f=>`<li><small>${lab(f[0])}${f[2]===2?", deleted scene":""}</small>${f[1]}</li>`).join("")}</ul>`)};
$$(".spot").forEach(b=>b.onclick=()=>pick(b.dataset.p));pick("northern")}],

dream:["The dream",()=>dial>16?lodges():dial<2?`<div class="lodge"><div class="room">${ROOM(false)}</div><div class="wrap band"><h1>Nothing here yet</h1><p class="lead" style="margin-top:14px">The curtains open in episode 2.</p></div></div>`:
`<div class="lodge"><div class="room">${ROOM(true)}</div><div class="wrap band"><h1>What the dream told Cooper</h1><p class="lead" style="margin-top:14px">On the left, what he saw. On the right, what has come true so far, and only where an episode shows it. The rest is left open.</p>${dreams()}</div></div>`]
};

const dreams=()=>`<div class="dreams">${DREAM.map(d=>{const f=upTo(d[2]);return `<article><div><h3>${d[0]}</h3><p>${d[1]}</p></div><div>${f.length?f.map(x=>`<p><b>${lab(x[0])}.</b> ${x[1]}</p>`).join(""):'<p class="un">Not explained so far.</p>'}</div></article>`}).join("")}</div>`;
const lodges=()=>`<div class="lodge"><div class="room">${ROOM(true)}</div><div class="wrap band"><h1>The White Lodge and the Black</h1><p class="lead" style="margin-top:14px">What anyone has said about them so far, and who said it.</p><ol class="log dark">${LODGE.filter(x=>x[0]<=dial).map(x=>`<li><span>${lab(x[0])}</span><div><b>${x[1]}</b>${x[2]}</div></li>`).join("")}</ol>
${dial>=29?`<h2 style="margin-top:80px">Cooper’s walk through the Black Lodge</h2><p class="lead" style="margin-top:12px">In the order it happens, for whatever order is worth in there.</p><ol class="walk">${WALK.map(x=>`<li><h3>${x[0]}</h3><p>${x[1]}</p></li>`).join("")}</ol>`:""}
<h2 style="margin-top:80px">The dream that started it</h2><p class="lead" style="margin-top:12px">What Cooper saw in episode 2, and what has come true since.</p>${dreams()}</div></div>`;
const week=()=>WEEK.map(([d,note,ev,ser])=>`<section class="day"><h2>${d}</h2>${note?`<p class="lead">${note}</p>`:""}<ul class="plain">${ev.map(x=>`<li>${x[2]?delTag:""}<b>${x[0]}</b>${x[1]}</li>`).join("")}</ul><dl class="fit">${ser.map(x=>`<div><dt data-f="${x[0]}">${x[0]}</dt><dd>${x[1]}</dd></div>`).join("")}</dl></section>`).join("");
/* the film has a page of its own shape: five parts, the deleted scenes, and where it disagrees with the series */
const filmParts=()=>`<div class="wrap band split"><div><h2>The deleted scenes</h2><p class="lead">Released in 2014 as The Missing Pieces. They were cut from the film, so treat them as footnotes to it. Anything taken from one is labelled across the site.</p></div><ul class="plain cuts">${MISSING.map(x=>`<li><small>${x[2]}</small><b>${x[0]}</b>${x[1]}</li>`).join("")}</ul></div>
<div class="band panel"><div class="wrap split"><div><h2>Where film and series disagree</h2><p class="lead">Neither is corrected here to suit the other.</p></div><div class="clash">${CLASH.map(x=>`<section><h3>${x[0]}</h3><div><p><b>Series</b>${x[1]}</p><p><b>Film</b>${x[2]}</p></div></section>`).join("")}</div></div></div>`;
const episode=n=>{const fm=n===FILM,e=EPS[n],cl=Object.values(CLU).filter(c=>c.found===n),up=Object.values(CLU).filter(c=>c.found<n&&c.facts.some(f=>f[0]===n)),pe=Object.values(PEO).filter(p=>p.first===n),lt=upTo(e.later);
return `<article><div class="eptop"><svg viewBox="0 0 1600 420" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">${woods(61+n,1010,1640,360,150,34,"#22362d")}${woods(90+n,1090,1660,440,250,44,"#0c1311")}</svg><div class="wrap"><h1>${e.title}</h1><p class="sum">${e.sum}</p><dl class="facts">${[...(fm?[]:[["Episode",n||"Pilot"]]),["In the story",e.day],["First shown",e.air],["Written by",e.by],["Directed by",e.dir]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>${fm?`<div class="bar"><a class="btn" href="#days">Laura’s last week, day by day</a></div>`:""}</div></div>
${n<8&&canHind()?`<div class="band panel"><div class="wrap split"><div><h2>Knowing what we know now</h2><div class="bar">${hindBtn()}</div></div>${hind?`<ul class="plain">${HIND.ep[n].map(x=>`<li>${x}</li>`).join("")}${isFilm()?AFTER.ep[n].map(x=>`<li><small>From the film</small>${x}</li>`).join(""):""}</ul>`:"<p class='lead'>Turn hindsight on to see what this episode was hiding.</p>"}</div></div>`:""}
<div class="wrap band beats">${(fm?Object.keys(e.beats).map(k=>[k,k]):Object.entries(THREADS)).filter(([k])=>e.beats[k]?.length).map(([k,v])=>`<section><h3>${v}</h3><ul>${e.beats[k].map(x=>`<li>${x}</li>`).join("")}</ul></section>`).join("")}</div>
${fm?filmParts():""}
<div class="band panel"><div class="wrap">${[["New evidence",cl.map(chipC)],["Evidence that moved on",up.map(chipC)],[n?"New faces":"Who we meet",pe.map(p=>chipP(p))]].filter(x=>x[1].length).map(([h,l],i)=>`<h2${i?' style="margin-top:44px"':""}>${h}</h2><div class="chips">${l.join("")}</div>`).join("")}</div></div>
<div class="wrap band two"><div><h2>Worth watching for</h2><ul class="plain">${e.watch.map(x=>`<li>${x}</li>`).join("")}</ul>${e.later.length?`<h2 style="margin-top:48px">What it sets up</h2>${lt.length?`<ul class="log dark">${lt.map(x=>`<li><span>${lab(x[0])}</span><div>${x[1]}</div></li>`).join("")}</ul>`:""}${lt.length<e.later.length?`<p class="lead" style="margin-top:18px">${e.later.length-lt.length} ${lt.length?"more ":""}${e.later.length-lt.length>1?"payoffs are":"payoff is"} sealed until you get there.</p>`:""}`:""}</div>${tape(n)}</div>
<div class="wrap pager">${n?`<a class="btn quiet" href="#ep-${n-1}">Back to ${n>1?lab(n-1).toLowerCase():"the pilot"}</a>`:"<span></span>"}${n<LAST?(n<dial?`<a class="btn" href="#ep-${n+1}">On to ${lab(n+1).toLowerCase()}</a>`:`<button class="btn" data-set="${n+1}">I’ve watched ${lab(n+1).toLowerCase()} too</button>`):'<a class="btn" href="#board">See the evidence board</a>'}</div></article>`};

const ring=(x,y,q,seed,sq)=>{const r=rnd(seed),a=[r()*6,r()*6,r()*6];let d="";for(let i=0;i<=40;i++){const t=i/40*Math.PI*2,k=q*(1+.13*Math.sin(2*t+a[0])+.08*Math.sin(3*t+a[1])+.05*Math.sin(5*t+a[2]));d+=(i?"L":"M")+(x+k*Math.cos(t)*1.5).toFixed(0)+" "+(y+k*Math.sin(t)*sq).toFixed(0)}return d+"z"};
const hills=(x,y,n,seed)=>Array.from({length:n},(_,i)=>`<path d="${ring(x,y,(n-i)*21,seed,.82)}" fill="#e9dfc8" fill-opacity=".028" stroke="#cfd8c4" stroke-opacity="${.13+i*.02}" stroke-width="1.1"/>`).join("");
const MAP=()=>`<svg viewBox="0 0 1200 800" aria-hidden="true"><defs><linearGradient id="land" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3f3a"/><stop offset=".5" stop-color="#213a30"/><stop offset="1" stop-color="#1a2f27"/></linearGradient><linearGradient id="lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4c6d78"/><stop offset="1" stop-color="#2f4b57"/></linearGradient></defs>
<rect width="1200" height="800" fill="url(#land)"/>${hills(205,70,9,17)}${hills(745,40,9,29)}${hills(1120,520,7,41)}${hills(70,760,7,53)}${hills(560,800,6,67)}
<path d="M300 0c-10 50 12 90 0 150s-8 80 0 90 30 50 100 70 180-20 300-10" fill="none" stroke="#3f5f6b" stroke-width="13" stroke-linecap="round"/>
<path d="M700 250c60-40 190-40 250 0s40 90-40 100-120-10-190-10-80-50-20-90z" fill="url(#lake)" stroke="#7d9aa1" stroke-width="1.5"/><path d="M716 262c62-30 170-32 222 4M712 282c70-28 180-26 226 8" fill="none" stroke="#a9c0c2" stroke-opacity=".28"/>
${["#0f1b16 9","#b9a983 4.5"].map(x=>{const[a,b]=x.split(" ");return `<path d="M0 700c200-40 420 20 640 0s400-60 560-20M640 780c-10-140-30-210-60-300S380 420 300 500 160 560 0 520M580 480c120 0 200-80 380-60s150 60 240 40M250 250c-20 60 40 100 90 150M640 340v150" fill="none" stroke="${a}" stroke-width="${b}" stroke-linecap="round"/>`}).join("")}
<path d="M820 800C900 640 1100 560 1010 290S1100 60 1200 40" fill="none" stroke="#0f1b16" stroke-width="3"/><path d="M820 800C900 640 1100 560 1010 290S1100 60 1200 40" fill="none" stroke="#0f1b16" stroke-width="10" stroke-dasharray="2 10"/>
<path d="M1000 0c-20 60 30 110 90 180s60 60 110 70" fill="none" stroke="#e9dfc8" stroke-opacity=".6" stroke-width="2" stroke-dasharray="14 7 2 7"/><text x="1130" y="206" fill="#e9dfc8" fill-opacity=".75" font-family="Jost,sans-serif" font-size="19">Canada</text>
${[[3,20,240,330,26],[5,430,640,262,24],[13,860,1190,392,26],[17,20,190,476,26],[31,20,420,775,28],[37,700,1190,785,30],[51,690,860,428,22]].map(a=>woods(a[0],a[1],a[2],a[3],a[4],13,"#10201a")).join("")}</svg>`;

/* ---------- the board ---------- */
const spot=(id,s)=>moved[id]||[40+s[0]*212+((s[1]*37+s[0]*23)%34),34+s[1]*200+((s[0]*41)%30)];
function board(){
  if(dial<9||brd===3&&!isFilm())brd=1;const two=brd>1,pk=["p-","q-","f-"][brd-1],home=["p-laura","q-earle","f-laura"][brd-1];
  const S=$(".surface"),cork=$("#cork"),cl=Object.values(CLU).filter(c=>has(c)&&c.set===brd),pp=[PINNED,PINNED2,PINNED3][brd-1].filter(([id])=>knows(PEO[id])),pos={},edges=[];
  cl.forEach(c=>pos["c-"+c.id]=spot("c-"+c.id,c.slot));pp.forEach(([id,s])=>pos[pk+id]=spot(pk+id,s));
  cl.forEach(c=>c.people.forEach(([id,e,l])=>{if(e<=dial&&pos[pk+id])edges.push(["c-"+c.id,pk+id,l])}));
  S.innerHTML=nice(`<svg></svg>`+cl.map(c=>`<button class="pin" data-k="c-${c.id}">${tile(c.emb)}<b>${c.title}</b><span class="st ${solved(c)?"ok":""}">${solved(c)?"Explained":"Open"}</span>${tag(c)}</button>`).join("")+pp.map(([id])=>`<button class="pin who" data-k="${pk}${id}">${tile(PEO[id].emb,PEO[id].group)}<b>${name(PEO[id])}</b></button>`).join(""));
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
const rec=fs=>`<ol class="log">${upTo(fs).map(f=>`<li><span>${lab(f[0])}</span><div>${f[3]>dial?"<em>Cooper doesn’t know yet</em>":f[2]===2?"<em>Deleted scene</em>":f[2]?"<em>Secret</em>":""}${f[1]}</div></li>`).join("")}</ol>`;
const sealed=`${tile("key")}<div class="in"><h2 id="file-title">Sealed</h2><p class="role">This turns up in a later episode. Move the red button on once you’ve seen it.</p></div>`;
const look=(k,id)=>hindOn()?(HIND[k][id]?`<div class="behind"><h3>In hindsight</h3><p>${HIND[k][id]}</p></div>`:"")+(isFilm()&&AFTER[k][id]?`<div class="behind"><h3>After the film</h3><p>${AFTER[k][id]}</p></div>`:""):"";
const folder={who(id){const p=PEO[id];if(!knows(p))return sealed;const t=ties(id),c=Object.values(CLU).filter(c=>has(c)&&c.people.some(x=>x[0]===id&&x[1]<=dial));
return `${tile(p.emb,p.group)}<div class="in"><h2 id="file-title">${name(p)}</h2><p class="role">${p.role}.</p>${p.actor?`<p class="meta">Played by ${p.actor}</p>`:""}${look("who",id)}<h3>What we know</h3>${rec(p.facts)}${t.length?`<h3>Connections</h3><div class="links">${t.map(([o,l])=>chipP(PEO[o],l[0].toUpperCase()+l.slice(1))).join("")}</div>`:""}${c.length?`<h3>Evidence</h3><div class="chips">${c.map(chipC).join("")}</div>`:""}</div>`},
clue(id){const c=CLU[id];if(!has(c))return sealed;const pp=c.people.filter(x=>x[1]<=dial&&knows(PEO[x[0]]));
return `${tile(c.emb)}<div class="in"><h2 id="file-title">${c.title}</h2><p class="role">${solved(c)?`Explained by ${c.closed?lab(c.closed).toLowerCase():"the pilot"}.`:"Still open."}</p><p class="meta">Found: ${c.where}</p>${look("clue",id)}<h3>What we know</h3>${rec(c.facts)}${pp.length?`<h3>Points to</h3><div class="links">${pp.map(([o,,l])=>chipP(PEO[o],l[0].toUpperCase()+l.slice(1))).join("")}</div>`:""}</div>`}};
const openFile=(kind,id)=>{dlg.innerHTML=nice(`<div class="sheet"><button class="btn x" id="shut">Close</button>${folder[kind](id)}</div>`);if(!dlg.open)dlg.showModal();dlg.scrollTop=0;$("#shut").onclick=()=>dlg.close()};
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
dlg.onclose=()=>{if(/^#(who|clue)-/.test(location.hash))history.replaceState(null,"","#"+base)};

/* ---------- dial and routing ---------- */
let base="case";
const dialBox=$("#dial");
const drawDial=()=>{const keys=(a,z)=>`<div>${EPS.slice(a,z+1).map(e=>`<button data-set="${e.n}" class="${e.n<=dial?"on":""}" aria-pressed="${e.n===dial}" aria-label="${e.label}">${e.key||e.n||"Pilot"}</button>`).join("")}</div>`;
  dialBox.innerHTML=`<summary aria-label="I’ve watched up to ${loc(dial)}. Change it">Up to ${loc(dial)}</summary><div class="keys"><p>Choose the last episode you’ve watched. Everything after it stays sealed.</p><h3>Season 1</h3>${keys(0,7)}<h3>Season 2</h3>${keys(8,29)}<h3>The film</h3>${keys(30,30)}</div>`};
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&dialBox.open){dialBox.open=false;$("summary",dialBox).focus()}});
document.addEventListener("click",e=>{if(e.target.closest("[data-open]")){dialBox.open=true;$("[aria-pressed=true]",dialBox).focus()}else if(!e.target.closest("#dial"))dialBox.open=false},true);
let tt;const say=m=>{const t=$("#toast");t.textContent=nice(m);t.classList.add("show");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("show"),3800)};
const setDial=n=>{const up=n>dial,from=dial;dial=n;store.set("dial",n);drawDial();
  if(up){const f=a=>a.filter(x=>x>from&&x<=n).length,c=f(Object.values(CLU).map(x=>x.found)),p=f(Object.values(PEO).map(x=>x.first));say(!c&&!p?`File updated with ${lab(n).toLowerCase()}`:`File updated: ${c} new ${c===1?"piece":"pieces"} of evidence, ${p} new ${p===1?"face":"faces"}`)}else say(n?`Back to ${lab(n).toLowerCase()}. Later facts are sealed again`:"Back to the pilot. Later facts are sealed again")};
const nav=()=>$("#nav").innerHTML=Object.entries(VIEWS).map(([k,v])=>`<a href="#${k}" ${k===view?'aria-current="page"':""}>${k==="dream"&&dial>16?"The Lodges":v[0]}</a>`).join("");
const epOf=h=>{const m=/^ep-(\d{1,2})$/.exec(h);return m&&+m[1]<=LAST?m:null};
function render(stay){const m=epOf(base),y=scrollY;
  if(m){view="episodes";const n=+m[1];$("#main").innerHTML=n<=dial?nice(episode(n)):`<div class="wrap band"><h1>Sealed</h1><p class="lead" style="margin:12px 0 20px">You haven’t marked ${lab(n).toLowerCase()} as watched.</p><button class="btn" data-set="${n}">I’ve watched it</button></div>`}
  else{view=VIEWS[base]?base:"case";$("#main").innerHTML=nice(VIEWS[view][1]());VIEWS[view][2]?.()}
  nav();const a=$("#nav [aria-current]");if(a)$("#nav").scrollLeft=a.offsetLeft-60;scrollTo(0,stay?y:0)}
let shown=null;
function route(){const h=location.hash.slice(1),m=/^(who|clue)-([a-z]+)$/.exec(h);
  if(m&&(m[1]==="who"?PEO:CLU)[m[2]]){if(shown===null){render();shown=base}openFile(m[1],m[2]);return}
  if(dlg.open)dlg.close();base=epOf(h)||VIEWS[h]?h:"case";shown=base;render()}
document.addEventListener("click",e=>{if(e.target.closest("[data-hind]")){hind=!hind;store.set("hind",hind);render(true);$("[data-hind]")?.focus();return}
  const b_=e.target.closest("[data-set]");if(!b_)return;const n=+b_.dataset.set,inDial=!!b_.closest("#dial");if(inDial)dialBox.open=false;if(n===dial)return;setDial(n);if(!inDial){if(location.hash==="#ep-"+n)render();else location.hash="ep-"+n}else{render(true);$("summary",dialBox).focus()}});
addEventListener("hashchange",route);drawDial();route();
}
