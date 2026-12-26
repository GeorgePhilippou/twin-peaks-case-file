{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get(k,d){try{return JSON.parse(localStorage.getItem("tp-"+k))??d}catch{return d}},set(k,v){try{localStorage.setItem("tp-"+k,JSON.stringify(v))}catch{}}};
let dial=Math.min(7,Math.max(0,+store.get("dial",0)||0)),moved=store.get("board",{}),order="happened",lit=null,near=true,view="case";

/* ---------- what is known at the dial ---------- */
const PEO=Object.fromEntries(PEOPLE.map(([id,names,actor,group,emb,first,role,facts,links])=>[id,{id,names,actor,group,emb,first,role,facts,links}]));
const CLU=Object.fromEntries(CLUES.map(([id,title,emb,found,where,facts,closed,people,slot])=>[id,{id,found,where,facts,closed,people,slot,get title(){const e=EARLY[id];return e&&dial<e[0]?e[1]:title},get emb(){const e=EARLY[id];return e&&dial<e[0]?e[2]:emb}}]));
const upTo=a=>a.filter(x=>x[0]<=dial),latest=a=>upTo(a).at(-1);
const name=p=>latest(p.names)?.[1]??p.names[0][1];
const knows=p=>p&&p.first<=dial,has=c=>c&&c.found<=dial;
const lab=n=>EPS[n].label,isNew=x=>dial>0&&x.facts.some(f=>f[0]===dial);
const tag=x=>isNew(x)?'<span class="new">New</span>':"";
const solved=c=>c.closed!==null&&c.closed<=dial;
/* links run both ways, but only once both ends and the link itself are known */
const ties=id=>{const out={};for(const p of Object.values(PEO))for(const[o,e,l]of p.links){if(e>dial||!knows(p)||!knows(PEO[o]))continue;
  if(p.id===id)out[o]=l;else if(o===id&&!out[p.id]&&!PEO[id].links.some(k=>k[0]===p.id&&k[1]<=dial))out[p.id]=REV[l]||l;}return Object.entries(out)};
const REV={"daughter":"father","son":"father","father":"child","mother":"child","wife":"husband","husband":"wife","boss":"works for them","deputy":"boss","uncle":"nephew","nephew":"uncle","patient":"doctor","tutor":"taught him","employer":"works for him","employs her":"boss","partner":"partner","delivered her":"delivered as a baby","killed by him":"killed them","killed him":"killed by him","hired him":"hired by him","owes him":"is owed money","supplies him":"buys from him","saw him":"seen by her","seen by her":"saw him","admirer":"admired by","in love with him":"admired by her","owner":"pet bird","has a hold on her":"fears him","fears him":"has a hold on her","beaten by him":"beat him","his earlier case":"worked her case","dreamed of him":"seen in a dream","seen in a dream":"dreamed of him","boss and friend":"employs her","ex-boyfriend":"girlfriend","boyfriend":"girlfriend","secret boyfriend":"in love","girlfriend":"boyfriend","recruited her":"recruited","hired her":"hired by her","her boss":"works for him","calls her cousin":"called cousin by","at his cabin":"was at his cabin","was with her":"was with the bird","offers him evidence":"witness","works for him":"employs","blackmailed by her":"blackmails him","with her that night":"with her that night","helping her":"asked for help"};
const chipP=(p,l)=>`<a class="chip" href="#who-${p.id}">${em(p.emb)}<span>${name(p)}${l?`<small>${l}</small>`:""}</span></a>`;
const chipC=c=>`<a class="chip" href="#clue-${c.id}">${em(c.emb)}<span>${c.title}</span></a>`;

/* ---------- views ---------- */
const VIEWS={
case:["The case",()=>{const s=SUSPECTS.map(([id,h])=>[PEO[id],latest(h)]).filter(x=>x[1]&&knows(x[0])),cl=Object.values(CLU).filter(has),op=cl.filter(c=>!solved(c));
return `<section class="hero">${HERO()}<div class="wrap"><h1>Who killed Laura Palmer?</h1><p>Set the red dial to the last episode you’ve watched. The file only knows what you know.</p></div></section>
<section class="band"><div class="wrap two"><div><h2>Where the case stands after ${dial?lab(dial).toLowerCase():"the pilot"}</h2><p class="state">${STATE[dial]}</p>
<div class="counts"><a href="#board"><b>${cl.length}</b><span>pieces of evidence</span></a><a href="#board"><b>${op.length}</b><span>still unexplained</span></a><a href="#people"><b>${Object.values(PEO).filter(knows).length}</b><span>people on file</span></a></div></div>
<aside class="tape">${em("tape")}<p>${EPS[dial].diane}</p><small>Tape to Diane, ${EPS[dial].day}</small></aside></div></section>
<section class="band manila"><div class="wrap"><h2>Who we’re looking at</h2><ul class="sus">${s.map(([p,h])=>`<li><a href="#who-${p.id}">${em(p.emb)}<b>${name(p)}</b><em>${h[1]}</em><p>${h[2]}</p></a></li>`).join("")}</ul></div></section>
<section class="band"><div class="wrap"><h2>Open questions</h2><ul class="plain">${(dial<2?["Who killed Laura Palmer?","Who is the grey-haired man, if there is one?"].slice(0,dial+1):QUESTIONS.filter(q=>q[0]<=dial).map(q=>q[1])).map(q=>`<li><h3>${q}</h3></li>`).join("")}</ul><p style="margin-top:22px"><a class="btn" href="#ep-${dial}">Read ${dial?lab(dial).toLowerCase():"the pilot"} in full</a></p></div></section>`}],

episodes:["Episodes",()=>`<div class="wrap band"><h1>Season 1</h1><p class="lead" style="margin-top:12px">Eight episodes covering eight days, from the morning Laura is found. First shown on ABC between 8 April and 23 May 1990.</p>
<div class="eplist">${EPS.map(e=>e.n<=dial?`<a class="ep" href="#ep-${e.n}"><span class="no">${e.label}</span><h3>${e.title}</h3><p>${e.sum}</p></a>`:`<button class="ep shut" data-set="${e.n}"><span class="no">${e.label}</span><h3>Sealed</h3><p>I’ve watched this one. Open it.</p></button>`).join("")}</div></div>`],

people:["People",()=>`<div class="wrap band"><h1>People on file</h1><div class="bar"><input id="find" type="search" placeholder="Name, job or actor" aria-label="Search people"><select id="grp" aria-label="Group"><option value="">Everyone</option>${Object.entries(GROUPS).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select></div><div id="folk"></div></div>`,()=>{
const draw=()=>{const q=$("#find").value.trim().toLowerCase(),g=$("#grp").value;
const L=Object.values(PEO).filter(p=>knows(p)&&(!g||p.group===g)&&(name(p)+" "+p.role+" "+p.actor).toLowerCase().includes(q));
$("#folk").innerHTML=Object.entries(GROUPS).map(([k,v])=>{const l=L.filter(p=>p.group===k);return l.length?`<section class="group"><h2>${v}</h2><div class="folk">${l.map(p=>`<a class="pol" data-g="${k}" href="#who-${p.id}"><span class="pic">${em(p.emb)}</span><b>${name(p)}</b><span>${p.role}</span>${tag(p)}</a>`).join("")}</div></section>`:""}).join("")||"<p>Nobody on file matches that yet.</p>"};
$("#find").oninput=draw;$("#grp").onchange=draw;draw()}],

board:["Evidence",()=>`<div class="wrap" style="padding-top:28px"><h1>The evidence board</h1><div class="bar"><button class="btn quiet" id="zoom"></button><button class="btn quiet" id="tidy">Put cards back</button><select id="jump" aria-label="Go to a card"><option value="">Find a card</option></select></div></div>
<div class="cork" id="cork" tabindex="0" aria-label="Evidence board, scrolls both ways"><div class="size"><div class="surface"></div></div></div><div id="peek"></div>`,board],

days:["Last days",()=>{const L=DAYS.filter(d=>d[2]<=dial);if(order==="learned")L.sort((a,b)=>a[2]-b[2]||a[0]-b[0]);
return `<div class="wrap band"><h1>Laura’s last days</h1><p class="lead" style="margin-top:12px">The show tells this out of order, through witnesses who are often lying.</p><div class="bar" role="group" aria-label="Order"><button class="btn quiet" data-order="happened" aria-pressed="${order==="happened"}">As it happened</button><button class="btn quiet" data-order="learned" aria-pressed="${order==="learned"}">As we learned it</button></div>
<ol class="days">${L.map(d=>`<li class="${d[3]==="Laura dies"?"death":""} ${dial&&d[2]===dial?"fresh":""}"><time>${d[1]}</time><i></i><div><h3>${d[3]}</h3><p>${d[4]}</p><small>Revealed in ${d[2]?lab(d[2]).toLowerCase():"the pilot"}</small></div></li>`).join("")}</ol>
${dial<7?`<p class="lead">There are gaps here. Later episodes fill some of them.</p>`:`<p class="lead">Between the last man’s footsteps and Laura’s death, season 1 leaves a hole.</p>`}</div>`},()=>$$("[data-order]").forEach(b=>b.onclick=()=>{order=b.dataset.order;render(true)})],

town:["The town",()=>`<div class="wrap" style="padding-block:28px 18px"><h1>Twin Peaks, Washington</h1><p class="lead" style="margin:10px 0 0">Population 51,201. The layout is imagined, as the show never gives one.</p></div><div class="mapbox"><div class="map">${MAP()}${PLACES.filter(p=>p[2]<=dial).map(p=>`<button class="spot" data-p="${p[0]}" aria-pressed="false" style="left:${p[3]/12}%;top:${p[4]/8}%">${em(p[5])}<span>${p[1]}</span></button>`).join("")}</div></div><div class="wrap" id="place"></div>`,()=>{
const pick=id=>{const p=PLACES.find(x=>x[0]===id);$$(".spot").forEach(b=>b.setAttribute("aria-pressed",b.dataset.p===id));$("#place").innerHTML=`<h2>${p[1]}</h2><ul class="plain">${upTo(p[6]).map(f=>`<li><b>${lab(f[0])}.</b> ${f[1]}</li>`).join("")}</ul>`};
$$(".spot").forEach(b=>b.onclick=()=>pick(b.dataset.p));pick("northern")}],

dream:["The dream",()=>dial<2?`<div class="lodge"><div class="room">${ROOM(false)}</div><div class="wrap band"><h1>Nothing here yet</h1><p class="lead" style="margin-top:12px;color:#f0cfc4">The curtains open in episode 2.</p></div></div>`:
`<div class="lodge"><div class="room">${ROOM(true)}</div><div class="wrap band"><h1>What the dream told Cooper</h1><p style="margin:12px 0 28px;max-width:60ch">On the left, what he saw. On the right, what has come true so far, and only where an episode shows it. The rest is left open.</p><div class="dreams">${DREAM.map(d=>{const f=upTo(d[2]);return `<article><div><h3>${d[0]}</h3><p>${d[1]}</p></div><div>${f.length?f.map(x=>`<p><b>${lab(x[0])}.</b> ${x[1]}</p>`).join(""):'<p class="un">Not explained so far.</p>'}</div></article>`}).join("")}</div></div></div>`]
};

const episode=n=>{const e=EPS[n],cl=Object.values(CLU).filter(c=>c.found===n),up=Object.values(CLU).filter(c=>c.found<n&&c.facts.some(f=>f[0]===n)),pe=Object.values(PEO).filter(p=>p.first===n),lt=upTo(e.later);
return `<article><div class="eptop band"><div class="wrap"><h1>${e.title}</h1><p>${e.sum}</p><div class="facts"><span>${e.label}</span><span>${e.day}</span><span>First shown ${e.air}</span><span>Written by ${e.by}</span><span>Directed by ${e.dir}</span></div></div></div>
<div class="wrap band beats">${Object.entries(THREADS).filter(([k])=>e.beats[k]).map(([k,v])=>`<section><h3>${v}</h3><ul>${e.beats[k].map(x=>`<li>${x}</li>`).join("")}</ul></section>`).join("")}</div>
<div class="band manila"><div class="wrap two"><div>${cl.length?`<h2>New evidence</h2><div class="chips">${cl.map(chipC).join("")}</div>`:""}${up.length?`<h2 style="margin-top:${cl.length?30:0}px">Evidence that moved on</h2><div class="chips">${up.map(chipC).join("")}</div>`:""}</div>
<div><h2>${n?"New faces":"Who we meet"}</h2>${pe.length?`<div class="chips">${pe.map(p=>chipP(p)).join("")}</div>`:"<p>Nobody new. Everyone is busy enough.</p>"}</div></div></div>
<div class="wrap band two"><div><h2>Worth watching for</h2><ul class="plain">${e.watch.map(x=>`<li>${x}</li>`).join("")}</ul>${e.later.length?`<h2 style="margin-top:32px">What it sets up</h2>${lt.length?`<ul class="plain">${lt.map(x=>`<li><b>${lab(x[0])}.</b> ${x[1]}</li>`).join("")}</ul>`:""}${lt.length<e.later.length?`<p class="lead">${e.later.length-lt.length} ${lt.length?"more ":""}${e.later.length-lt.length>1?"payoffs are":"payoff is"} sealed until you get there.</p>`:""}`:""}</div><aside class="tape">${em("tape")}<p>${e.diane}</p><small>Tape to Diane, ${e.day}</small></aside></div>
<div class="wrap pager" style="padding-bottom:50px">${n?`<a class="btn quiet" href="#ep-${n-1}">Back to ${n>1?lab(n-1).toLowerCase():"the pilot"}</a>`:"<span></span>"}${n<7?(n<dial?`<a class="btn" href="#ep-${n+1}">On to ${lab(n+1).toLowerCase()}</a>`:`<button class="btn" data-set="${n+1}">I’ve watched ${lab(n+1).toLowerCase()} too</button>`):'<a class="btn" href="#board">See the finished board</a>'}</div></article>`};

const MAP=()=>`<svg viewBox="0 0 1200 800" aria-hidden="true"><rect width="1200" height="800" fill="#3f6a58"/>
<path d="M0 0h1200v120c-160 60-300 0-460 40S420 90 260 130 80 170 0 140z" fill="#6f8a86"/><path d="M60 150L200 20l60 60 40-40 130 110zM560 150L700 30l50 46 44-50 130 130z" fill="#56706f"/><path d="M200 20l60 60-34-8-22 26-20-24-30 14zM700 30l50 46-30-6-22 22-24-20-22 10zM794 26l52 52-28-4-18 22-24-26z" fill="#efe4cb"/>
<path d="M0 560c200-60 300 40 520-10s420-60 680 30v220H0z" fill="#4b7a60"/>
<path d="M700 250c60-40 190-40 250 0s40 90-40 100-120-10-190-10-80-50-20-90z" fill="#7fa3b0"/><path d="M730 262c60-24 150-24 196 4" stroke="#c6d8da" stroke-width="4" fill="none"/>
<path d="M300 120c-6 40 10 70 0 110s30 60 100 80 180-20 300-10" fill="none" stroke="#7fa3b0" stroke-width="20"/><path d="M300 150c-4 30 8 50 2 84" stroke="#f6ead2" stroke-width="13" fill="none"/>
<path d="M0 700c200-40 420 20 640 0s400-60 560-20M640 780c-10-140-30-210-60-300S380 420 300 500 160 560 0 520M580 480c120 0 200-80 380-60s150 60 240 40M250 250c-20 60 40 100 90 150M640 340v150" fill="none" stroke="#d8c79c" stroke-width="9" stroke-linecap="round"/>
<path d="M820 800C900 640 1100 560 1010 290S1100 60 1200 40" fill="none" stroke="#2b1d17" stroke-width="10" stroke-dasharray="3 9"/>
<path d="M1000 0c-20 60 30 110 90 180s60 60 110 70" fill="none" stroke="#fff6e2" stroke-width="4" stroke-dasharray="18 12"/><text x="1128" y="206" fill="#fff6e2" font-family="Source Sans 3,sans-serif" font-weight="600" font-size="18">Canada</text>
${[[3,20,240,330,44],[5,430,640,260,40],[13,860,1190,400,46],[17,20,190,480,44],[23,1040,1190,560,50],[31,20,420,770,48],[37,700,1190,780,52],[41,330,480,400,34],[51,690,860,430,36]].map(a=>woods(a[0],a[1],a[2],a[3],a[4],15,"#28493c")).join("")}</svg>`;

/* ---------- the board ---------- */
const spot=(id,s)=>moved[id]||[40+s[0]*212+((s[1]*37+s[0]*23)%34),34+s[1]*200+((s[0]*41)%30)];
function board(){
  const S=$(".surface"),cork=$("#cork"),cl=Object.values(CLU).filter(has),pp=PINNED.filter(([id])=>knows(PEO[id])),pos={},edges=[];
  cl.forEach(c=>pos["c-"+c.id]=spot("c-"+c.id,c.slot));pp.forEach(([id,s])=>pos["p-"+id]=spot("p-"+id,s));
  cl.forEach(c=>c.people.forEach(([id,e,l])=>{if(e<=dial&&pos["p-"+id])edges.push(["c-"+c.id,"p-"+id,l])}));
  S.innerHTML=`<svg></svg>`+cl.map(c=>`<button class="pin" data-k="c-${c.id}">${em(c.emb)}<b>${c.title}</b><span class="st ${solved(c)?"ok":""}">${solved(c)?"Explained":"Open"}</span>${tag(c)}</button>`).join("")+pp.map(([id])=>`<button class="pin who" data-k="p-${id}">${em(PEO[id].emb)}<b>${name(PEO[id])}</b></button>`).join("");
  const pins=Object.fromEntries($$(".pin",S).map(b=>[b.dataset.k,b]));
  $("#jump").innerHTML='<option value="">Find a card</option>'+Object.keys(pins).map(k=>`<option value="${k}">${$("b",pins[k]).textContent}</option>`).join("");
  const scale=()=>near?1:Math.max(.2,(cork.clientWidth)/1760);
  const strings=()=>{const mid=k=>[pos[k][0]+82,pos[k][1]+2];$("svg",S).innerHTML=edges.map(([a,b_,l])=>{const[x,y]=mid(a),[u,v]=mid(b_),on=lit&&(a===lit||b_===lit)?" lit":"",sag=Math.hypot(u-x,v-y)*.07;return `<path class="str${on}" d="M${x} ${y}Q${(x+u)/2} ${(y+v)/2+sag} ${u} ${v}"/><text class="${on}" x="${(x+u)/2}" y="${(y+v)/2+sag/2-6}">${l}</text>`}).join("")};
  const place=()=>{const z=scale();S.style.transform=`scale(${z})`;Object.assign($(".size").style,{width:1760*z+"px",height:1250*z+"px"});cork.style.height=near?"":Math.min(innerHeight*.8,1250*z+24)+"px";for(const k in pins){pins[k].style.left=pos[k][0]+"px";pins[k].style.top=pos[k][1]+"px"}strings()};
  const peek=()=>{const k=lit,el=$("#peek");if(!k||!pins[k]){el.innerHTML="<div class='wrap'><h3>Pick a card</h3><p>Its strings light up and its story appears here. With a mouse you can drag cards around.</p></div>";return}
    const id=k.slice(2);if(k[0]==="c"){const c=CLU[id];el.innerHTML=`<div class="wrap"><h3>${c.title}</h3><p>${latest(c.facts)[1]}</p><a class="btn" href="#clue-${id}">Open the full record</a></div>`}else{const p=PEO[id];el.innerHTML=`<div class="wrap"><h3>${name(p)}</h3><p>${upTo(p.facts).at(-1)?.[1]||p.role}</p><a class="btn" href="#who-${id}">Open the file</a></div>`}};
  const light=k=>{lit=lit===k?null:k;S.classList.toggle("focus",!!lit);const on=new Set([lit]);edges.forEach(([a,b_])=>{if(a===lit)on.add(b_);if(b_===lit)on.add(a)});for(const q in pins){pins[q].classList.toggle("lit",on.has(q));pins[q].setAttribute("aria-pressed",q===lit)}strings();peek()};
  const go=k=>{const z=scale();cork.scrollTo({left:(pos[k][0]+82)*z-cork.clientWidth/2,top:(pos[k][1]+80)*z-cork.clientHeight/2})};
  for(const k in pins){const b_=pins[k];let d=null,drag=false;
    b_.onpointerdown=e=>{if(e.pointerType==="touch"||e.button)return;drag=false;d=[e.clientX,e.clientY,...pos[k]];b_.setPointerCapture(e.pointerId)};
    b_.onpointermove=e=>{if(!d)return;const z=scale(),x=(e.clientX-d[0])/z,y=(e.clientY-d[1])/z;if(!drag&&Math.hypot(x,y)<6)return;drag=true;pos[k]=[Math.min(1590,Math.max(4,d[2]+x)),Math.min(1080,Math.max(10,d[3]+y))];place()};
    b_.onpointerup=b_.onpointercancel=()=>{if(d&&drag){moved[k]=pos[k];store.set("board",moved)}d=null};
    b_.onclick=()=>{if(drag){drag=false;return}light(k)}}
  const zl=()=>$("#zoom").textContent=near?"See the whole board":"Move in close";
  $("#zoom").onclick=()=>{near=!near;zl();place();if(near)go(lit&&pins[lit]?lit:"p-laura");else cork.scrollTo(0,0)};
  $("#tidy").onclick=()=>{moved={};store.set("board",moved);render(true)};
  $("#jump").onchange=e=>{const k=e.target.value;if(!k)return;if(lit!==k)light(k);go(k);e.target.value=""};
  zl();place();const keep=lit;lit=null;if(keep&&pins[keep])light(keep);else peek();go(lit||"p-laura");window.onresize=()=>view==="board"&&$(".surface")===S&&place();
}

/* ---------- folders ---------- */
const dlg=$("#file");
const rec=fs=>`<ol class="log">${upTo(fs).map(f=>`<li><span>${lab(f[0])}</span><div>${f[2]?"<em>Secret</em>":""}${f[1]}</div></li>`).join("")}</ol>`;
const sealed=`<h2 id="file-title">Sealed</h2><p class="role">This turns up in a later episode. Move the dial once you’ve seen it.</p>`;
const folder={who(id){const p=PEO[id];if(!knows(p))return sealed;const t=ties(id),c=Object.values(CLU).filter(c=>has(c)&&c.people.some(x=>x[0]===id&&x[1]<=dial));
return `<div class="big">${em(p.emb)}</div><h2 id="file-title">${name(p)}</h2><p class="role">${p.role}.</p>${p.actor?`<p class="meta">Played by ${p.actor}</p>`:""}<h3>What we know</h3>${rec(p.facts)}${t.length?`<h3>Connections</h3><div class="links">${t.map(([o,l])=>chipP(PEO[o],l[0].toUpperCase()+l.slice(1))).join("")}</div>`:""}${c.length?`<h3>Evidence</h3><div class="chips">${c.map(chipC).join("")}</div>`:""}`},
clue(id){const c=CLU[id];if(!has(c))return sealed;const pp=c.people.filter(x=>x[1]<=dial&&knows(PEO[x[0]]));
return `<div class="big">${em(c.emb)}</div><h2 id="file-title">${c.title}</h2><p class="role">${solved(c)?`Explained by ${c.closed?lab(c.closed).toLowerCase():"the pilot"}.`:"Still open."}</p><p class="meta">Found: ${c.where}</p><h3>What we know</h3>${rec(c.facts)}${pp.length?`<h3>Points to</h3><div class="links">${pp.map(([o,,l])=>chipP(PEO[o],l[0].toUpperCase()+l.slice(1))).join("")}</div>`:""}`}};
const openFile=(kind,id)=>{dlg.innerHTML=`<div class="sheet"><button class="btn x" id="shut">Close</button>${folder[kind](id)}</div>`;if(!dlg.open)dlg.showModal();dlg.scrollTop=0;$("#shut").onclick=()=>dlg.close()};
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
dlg.onclose=()=>{if(/^#(who|clue)-/.test(location.hash))history.replaceState(null,"","#"+base)};

/* ---------- dial and routing ---------- */
let base="case";
const drawDial=()=>{$("#dial").innerHTML=`<b>I’ve watched up to</b><div class="keys">${EPS.map(e=>`<button data-set="${e.n}" class="${e.n<=dial?"on":""}" aria-pressed="${e.n===dial}" aria-label="${e.label}">${e.n||"Pilot"}</button>`).join("")}</div><i>${dial===7?"The whole season is open":"Everything later is sealed"}</i>`};
let tt;const say=m=>{const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("show"),3800)};
const setDial=n=>{const up=n>dial,from=dial;dial=n;store.set("dial",n);drawDial();
  if(up){const f=a=>a.filter(x=>x>from&&x<=n).length,c=f(Object.values(CLU).map(x=>x.found)),p=f(Object.values(PEO).map(x=>x.first));say(!c&&!p?`File updated with ${lab(n).toLowerCase()}`:`File updated: ${c} new ${c===1?"piece":"pieces"} of evidence, ${p} new ${p===1?"face":"faces"}`)}else say(n?`Back to ${lab(n).toLowerCase()}. Later facts are sealed again`:"Back to the pilot. Later facts are sealed again")};
const nav=()=>$("#nav").innerHTML=Object.entries(VIEWS).map(([k,v])=>`<a href="#${k}" ${k===view?'aria-current="page"':""}>${v[0]}</a>`).join("");
function render(stay){const m=/^ep-([0-7])$/.exec(base),y=scrollY;
  if(m){view="episodes";const n=+m[1];$("#main").innerHTML=n<=dial?episode(n):`<div class="wrap band"><h1>Sealed</h1><p class="lead" style="margin:12px 0 20px">You haven’t marked ${lab(n).toLowerCase()} as watched.</p><button class="btn" data-set="${n}">I’ve watched it</button></div>`}
  else{view=VIEWS[base]?base:"case";$("#main").innerHTML=VIEWS[view][1]();VIEWS[view][2]?.()}
  nav();const a=$("#nav [aria-current]");if(a)$("#nav").scrollLeft=a.offsetLeft-60;scrollTo(0,stay?y:0)}
let shown=null;
function route(){const h=location.hash.slice(1),m=/^(who|clue)-([a-z]+)$/.exec(h);
  if(m&&(m[1]==="who"?PEO:CLU)[m[2]]){if(shown===null){render();shown=base}openFile(m[1],m[2]);return}
  if(dlg.open)dlg.close();base=/^ep-[0-7]$/.test(h)||VIEWS[h]?h:"case";shown=base;render()}
document.addEventListener("click",e=>{const b_=e.target.closest("[data-set]");if(!b_)return;const n=+b_.dataset.set,inDial=!!b_.closest("#dial");if(n===dial)return;setDial(n);if(!inDial){if(location.hash==="#ep-"+n)render();else location.hash="ep-"+n}else{render(true);$(`#dial [data-set="${n}"]`).focus()}});
addEventListener("hashchange",route);drawDial();route();
}
