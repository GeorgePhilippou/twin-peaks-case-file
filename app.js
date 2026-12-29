{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const nice=h=>h.replace(/'(?=[^<>]*(?:<|$))/g,(q,i,t)=>/[\s(>]/.test(t[i-1]||" ")?"‘":"’");
const tile=e=>`<span class="tile">${em(e)}</span>`;
const store={get(k,d){try{return JSON.parse(localStorage.getItem("tp-"+k))??d}catch{return d}},set(k,v){try{localStorage.setItem("tp-"+k,JSON.stringify(v))}catch{}}};
const LAST=EPS.length-1,FILM=30,TOP=Object.fromEntries(TOPICS.map(t=>[t.id,t])),ASK=Object.fromEntries(ANSWERS.map(a=>[a.id,a]));
/* which people and clues have an Explained page of their own */
const PAGE={who:{bob:"bob",little:"arm",onearm:"mike",giant:"fireman",jeffries:"jeffries",major:"briggs",diane:"diane",naido:"diane",sarah:"sarah",audrey:"audrey",laura:"laura",carrie:"laura",cooper:"coopers",double:"coopers",doug:"coopers",tremond:"tremonds",jumping:"tremonds",alice:"tremonds",woodsmen:"woodsmen",experiment:"judy",girl:"sarah",lois:"bluerose"},clue:{judy:"judy",mark:"judy",bluerose:"bluerose",owlring:"ring",corn:"garmonbozia",store:"store",three:"numbers",orb:"fireman",seeds:"doubles",glassbox:"judy",pole:"electricity",dream:"redroom",cave:"redroom",caller:"jeffries",capsule:"briggs",scratch:"ending",radio:"bomb"}};
let moved=store.get("board",{}),order=null,lit=null,view="case",brd=1;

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
const delTag='<span class="del">Deleted scene</span>';
const loc=n=>n?lab(n).replace(/^(Episode|The)/,s=>s.toLowerCase()):"the pilot";
const tape=n=>`<aside class="tape">${em("tape")}<p>${EPS[n].diane}</p><small>Tape to Diane, ${EPS[n].day}</small></aside>`;
const chipP=(p,l)=>`<a class="chip" href="#who-${p.id}">${em(p.emb)}<span>${name(p)}${l?`<small>${l}</small>`:""}</span></a>`;
const chipT=k=>`<a class="chip" href="#x-${k}">${em(TOP[k].emb)}<span>${TOP[k].title}</span></a>`;
const chipC=c=>`<a class="chip" href="#clue-${c.id}">${em(c.emb)}<span>${c.title}</span></a>`;

const asks=L=>L.length?`<ul class="qs">${L.map(a=>`<li><a href="#q-${a.id}">${a.q}</a></li>`).join("")}</ul>`:"";
const HOW={3:"Settled",2:"Likely",1:"Our guess"};
const three=v=>`<div class="wrap sub"><div class="seg"><a class="btn quiet" href="#theories" ${v==="theories"?'aria-current="page"':""}>The big theory</a><a class="btn quiet" href="#questions" ${v==="questions"?'aria-current="page"':""}>Every question</a><a class="btn quiet" href="#rivals" ${v==="rivals"?'aria-current="page"':""}>Other theories</a></div></div>`;
const rests=L=>`<dl class="rests">${L.map(([k,x])=>`<div data-k="${k}"><dt>${k==="reading"?"Our guess":SURE[k]}</dt><dd>${x}</dd></div>`).join("")}</dl>`;
const answer=a=>`<details class="qa" id="q-${a.id}"><summary>${em(a.emb)}<span><b>${a.q}</b><em>${a.short}</em></span><small data-n="${a.sure}">${HOW[a.sure]}</small></summary><div class="ans"><div class="auto"><h3>Why we think so</h3><ul class="plain">${a.why.map(x=>`<li>${x}</li>`).join("")}</ul></div><div class="auto"><h3>What doesn't fit</h3><p>${a.but}</p>${a.other.length?`<h3>Other ideas</h3><ul class="plain">${a.other.map(x=>`<li>${x}</li>`).join("")}</ul>`:""}</div><div class="chips">${a.see.map(chipT).join("")+a.who.map(k=>chipP(PEO[k])).join("")}</div></div></details>`;
const MARKW=["Not covered","Partly","Yes"];

/* ---------- views ---------- */
const VIEWS={
case:["The case",()=>{const s=BESIDE.map(([id,h])=>[PEO[id],latest(h)]),cl=Object.values(CLU);
return `<section class="hero">${HERO()}<div class="wrap"><h1>Who was Laura Palmer?</h1><p>The whole of Twin Peaks, from the atom bomb to the last scream, and how it fits together.</p><div class="bar"><a class="btn" href="#explained">Explain it to me</a><a class="btn quiet" href="#episodes">Read the episodes</a></div></div></section>
<section class="band"><div class="wrap split"><div><h2>Start with a question</h2><p class="lead">Each has a page of its own, and says how sure we can be.</p></div><ul class="ask2">${["judy","bob","mike","arm","fireman","jeffries","coopers","diane","ring","bomb","audrey","ending"].map(k=>`<li><a href="#x-${k}">${em(TOP[k].emb)}<span>${TOP[k].q}</span></a></li>`).join("")}</ul></div></section>
<section class="band panel"><div class="wrap"><h2>The whole story in ten steps</h2>${story()}<div class="bar" style="margin-top:34px"><a class="btn quiet" href="#timeline">See the full timeline</a></div></div></section>
<section class="band"><div class="wrap split"><div><h2>What we think it means</h2><p class="lead">One theory that ties all of it together, and our best answer to ${ANSWERS.length} questions.</p><div class="bar"><a class="btn" href="#theories">Read the theory</a><a class="btn quiet" href="#questions">Every question</a></div></div><ul class="ask2">${["desmond","pole","chalfonts","bug","richardhelp","scream"].map(k=>`<li><a href="#q-${k}">${em(ASK[k].emb)}<span>${ASK[k].q}</span></a></li>`).join("")}</ul></div></section>
<section class="band panel"><div class="wrap two"><div><h2>Where it ends</h2><p class="state">${STATE[LAST]}</p>
<div class="counts"><a href="#board"><b>${cl.length}</b><span>pieces of evidence</span></a><a href="#board"><b>${cl.filter(c=>!solved(c)).length}</b><span>still unexplained</span></a><a href="#people"><b>${PEOPLE.length}</b><span>people on file</span></a></div></div>
<div class="behind" style="margin-top:0"><h3>Where that leaves Cooper</h3><p>${COOPER[LAST]}</p></div></div></section>
<section class="band"><div class="wrap split"><h2>Who was close to her</h2><ul class="sus">${s.map(([p,h])=>`<li><a href="#who-${p.id}">${em(p.emb)}<b>${name(p)}</b><em>${h[1]}</em><p>${h[2]}</p></a></li>`).join("")}</ul></div></section>
<section class="band panel"><div class="wrap split"><h2>Never answered</h2><ul class="asks">${QUESTIONS.map(q=>`<li><a href="#${q[3]}">${q[1]}</a></li>`).join("")}</ul></div></section>`}],

episodes:["Episodes",()=>{const card=e=>`<a class="ep" href="#ep-${e.n}"><span class="no">${e.label}</span><h3>${e.title}</h3><p>${e.sum}</p></a>`;
const part=(h,p,a,z)=>`<section class="part"><h2>${h}</h2><p class="lead">${p}</p><div class="eplist">${EPS.slice(a,z+1).map(card).join("")}</div></section>`;
return `<div class="wrap band"><h1>Episodes</h1>
${part("Season 1","Eight episodes covering eight days, from the morning Laura is found. First shown on ABC between 8 April and 23 May 1990.",0,7)}
${part("Season 2, part one","Nine episodes, and one more week in town. First shown between 30 September and 1 December 1990.",8,16)}
${part("Season 2, part two","Thirteen episodes, first shown between 8 December 1990 and 10 June 1991. The last two went out on one night.",17,29)}
${part("The film","A prequel, and in a few scenes a sequel. It came out the year after the series ended. 91 minutes of deleted scenes followed in 2014, and they are included here.",30,30)}
${part("The Return","Eighteen parts, made 25 years later and all directed by David Lynch. First shown between 21 May and 3 September 2017. Each part starts with what happened in plain words.",31,48)}
</div>`}],

people:["People",()=>`<div class="wrap band"><h1>People on file</h1><p class="lead" style="margin-top:14px">Everything the series, the film and The Return say about them, in the order it comes out.</p><div class="bar"><input id="find" type="search" placeholder="Name, job or actor" aria-label="Search people"><select id="grp" aria-label="Group"><option value="">Everyone</option>${Object.entries(GROUPS).filter(([k])=>Object.values(PEO).some(p=>p.group===k)).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select></div><div id="folk"></div></div>`,()=>{
const draw=()=>{const q=$("#find").value.trim().toLowerCase(),g=$("#grp").value;
const L=Object.values(PEO).filter(p=>(!g||p.group===g)&&(name(p)+" "+p.role+" "+p.actor).toLowerCase().includes(q));
$("#folk").innerHTML=nice(Object.entries(GROUPS).map(([k,v])=>{const l=L.filter(p=>p.group===k);return l.length?`<section class="group"><h2>${v}</h2><div class="folk">${l.map(p=>`<a class="pol" href="#who-${p.id}">${tile(p.emb)}<b>${name(p)}</b><span>${p.role}</span></a>`).join("")}</div></section>`:""}).join("")||"<p>Nobody on file matches that yet.</p>")};
$("#find").oninput=draw;$("#grp").onchange=draw;draw()}],

board:["Evidence",()=>`<div class="wrap" style="padding-top:clamp(34px,4vw,56px)"><h1>The evidence board</h1><p class="lead" style="margin:12px 0 0">Drag to look around, pinch or use the buttons to zoom. Pick a card to light up its strings.</p><div class="bar"><div class="seg" role="group" aria-label="Which board"><button class="btn quiet" data-brd="1" aria-pressed="${brd===1}">Laura’s case</button><button class="btn quiet" data-brd="2" aria-pressed="${brd===2}">Earle and the woods</button><button class="btn quiet" data-brd="3" aria-pressed="${brd===3}">The film</button><button class="btn quiet" data-brd="4" aria-pressed="${brd===4}">The Return</button></div><select id="jump" class="push" aria-label="Go to a card"><option value="">Find a card</option></select><button class="btn quiet" id="tidy">Reset layout</button></div></div>
<div class="desk"><div class="cork" id="cork" tabindex="0" role="group" aria-label="Evidence board. Use the arrow keys to move, plus and minus to zoom"><div class="surface"></div>${ZOOMS("board")}</div><div id="peek" aria-live="polite"></div></div>`,board],

days:["Laura’s last days",()=>{const film=(order||"film")==="film",ord=film?"film":order==="learned"?"learned":"happened",L=[...DAYS].sort((a,b)=>a[0]-b[0]);if(ord==="learned")L.sort((a,b)=>a[2]-b[2]||a[0]-b[0]);
return `${when("days")}<div class="wrap band split"><div><h1>Laura’s last days</h1><p class="lead" style="margin-top:16px">${film?"The film goes through her last week in order. Under each day is how it fits with what the series told us.":"The show tells this out of order, through witnesses who are often lying."}</p><div class="bar"><div class="seg" role="group" aria-label="Order"><button class="btn quiet" data-order="film" aria-pressed="${film}">In the film</button><button class="btn quiet" data-order="happened" aria-pressed="${ord==="happened"}">In the series</button><button class="btn quiet" data-order="learned" aria-pressed="${ord==="learned"}">As we learned it</button></div></div></div><div>${film?week():`
<ol class="days">${L.map(d=>`<li class="${d[3]==="Laura dies"?"death":""}"><time>${d[1]}</time><i></i><div><h3>${d[3]}</h3><p>${d[4]}</p><small>Revealed in ${loc(d[2])}</small></div></li>`).join("")}</ol>
<p class="lead">That is as much as the series tells. The film goes back for the missing hours.</p>`}</div></div>`},()=>$$("[data-order]").forEach(b=>b.onclick=()=>{order=b.dataset.order;render(true)})],

town:["The town",()=>`<div class="wrap" style="padding-block:clamp(34px,4vw,56px) 24px"><h1>Twin Peaks, Washington</h1><p class="lead" style="margin:12px 0 0">Population 51,201. Pinch or use the buttons to zoom, and drag to look around.</p><div class="bar mapbar"><select id="goto" aria-label="Find a place"><option value="">Find a place</option>${[...PLACES].sort((a,b)=>a[1].replace(/^The /,"")<b[1].replace(/^The /,"")?-1:1).map(p=>`<option value="${p[0]}">${p[1]}</option>`).join("")}</select><div class="seg" role="group" aria-label="Which map"><button class="btn quiet" data-cave="0">The town</button><button class="btn quiet" data-cave="1">The cave drawing</button></div></div></div>${MAP()}<div class="wrap mapnote"><p>The show never gives one agreed layout. This one follows David Lynch’s own sketch for the land, and the 1991 visitors’ guide for the streets, with a few places moved to fit what happens on screen. The cave drawing is a new version of the one in Owl Cave, laid over the same ground.</p></div>`,()=>startMap()],

dream:["The Lodges",()=>lodges()],

/* one page for the whole history, with the last week as its close-up */
timeline:["Timeline",()=>`${when("timeline")}<div class="wrap band"><h1>The full timeline</h1><p class="lead" style="margin-top:14px">In the order things happened, which is not the order we were told. Events only the books mention are marked.</p>${[...new Set(HISTORY.map(h=>h[0]))].map(k=>`<section class="era"><h2>${k}</h2><ol class="days">${HISTORY.filter(h=>h[0]===k).map(h=>`<li><time>${h[1]}</time><i></i><div><h3><a href="#${h[5]}">${h[2]}</a></h3><p>${h[3]}</p><small>${h[6]?SURE[h[6]]:`Revealed in ${loc(h[4])}`}</small></div></li>`).join("")}</ol></section>`).join("")}</div>`],

explained:["Explained",()=>`<div class="wrap band"><h1>How it all fits together</h1><p class="lead" style="margin-top:14px">Underneath the murder there is one long fight between a few very old powers. Pick any of them to see who they are tied to.</p>${web()}</div>
${Object.entries(TGROUPS).map(([k,v],i)=>`<section class="band${i%2?"":" panel"}"><div class="wrap split"><div><h2>${v[0]}</h2><p class="lead">${v[1]}</p></div><ul class="topics">${TOPICS.filter(t=>t.group===k).map(t=>`<li><a href="#x-${t.id}">${em(t.emb)}<b>${t.title}</b><p>${t.short}</p></a></li>`).join("")}</ul></div></section>`).join("")}
<section class="band"><div class="wrap split"><div><h2>What got answered</h2><p class="lead">Every big question the show raised, and how it was left.</p></div><ul class="open">${OPEN.map(q=>`<li data-s="${q[1]}"><small>${{yes:"Answered",half:"Half answered",no:"Never answered"}[q[1]]}</small><b><a href="#${q[3]}">${q[0]}</a></b><p>${q[2]}</p></li>`).join("")}</ul></div></section>`,()=>startWeb()],

theories:["Theories",()=>`${three("theories")}<div class="wrap band"><h1>One theory for all of it</h1><p class="lead" style="margin-top:14px">Explained tells you what the show says. This is what we think it means. It is a theory, not the answer, so every step says what it rests on.</p>
<p class="gist">An old power called Judy got into the world through the first atom bomb, and settled in the Palmer family. The Fireman answered with Laura. Everything else, from the ring to the last scream, is the two of them fighting over what she would become.</p></div>
<section class="band panel"><div class="wrap"><h2>How it goes</h2><ol class="big">${THEORY.map((t,i)=>`<li id="t-${t[0]}">${em(t[2])}<div class="auto"><h3><i>${i+1}</i> ${t[1]}</h3>${t[3].map(x=>`<p>${x}</p>`).join("")}</div><aside>${rests(t[4])}${asks(t[5].map(k=>ASK[k]))}</aside></li>`).join("")}</ol></div></section>
<section class="band"><div class="wrap split"><div><h2>Where it could be wrong</h2><p class="lead">The weak spots, as fairly as we can put them.</p></div><ul class="plain weak">${WEAK.map(w=>`<li><b>${w[0]}</b>${w[1]}</li>`).join("")}</ul></div></section>
<div class="wrap pager"><a class="btn" href="#questions">See every question</a><a class="btn quiet" href="#rivals">Compare it with other theories</a></div>`],

questions:["Every question",()=>`${three("questions")}<div class="wrap band"><h1>Every question, answered</h1><p class="lead" style="margin-top:14px">Our best answer to ${ANSWERS.length} of them. Open one to see the reasons, what doesn't fit, and what else it could be. Settled means the show tells us. Likely means most of the evidence points one way.</p><div class="bar jump">${Object.entries(AGROUPS).map(([k,v])=>`<button class="btn quiet" data-to="${k}">${v[0]}</button>`).join("")}</div></div>
${Object.entries(AGROUPS).map(([k,v],i)=>`<section class="band${i%2?"":" panel"}" id="g-${k}"><div class="wrap split"><div><h2>${v[0]}</h2><p class="lead">${v[1]}</p></div><div>${ANSWERS.filter(a=>a.group===k).map(answer).join("")}</div></div></section>`).join("")}`,()=>{$$("[data-to]").forEach(b=>b.onclick=()=>$("#g-"+b.dataset.to).scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"}));$$(".qa").forEach(d=>d.addEventListener("toggle",()=>{if(d.open&&d.id!==base&&(base==="questions"||askOf(base))){base=shown=d.id;history.replaceState(null,"","#"+d.id)}}))}],

rivals:["Other theories",()=>`${three("rivals")}<div class="wrap band"><h1>The other theories</h1><p class="lead" style="margin-top:14px">People have been arguing about this since 1990. These are the ideas that have lasted, told as fairly as we can, with what each one gets right.</p></div>
<section class="band panel"><div class="wrap riv">${RIVALS.slice(1).map(v=>`<article id="r-${v.id}">${tile(v.emb)}<div><h2>${v.title}</h2><p class="sum">${v.short}</p>${v.body.map(x=>`<p>${x}</p>`).join("")}<p class="by">${v.by}</p></div><dl><dt>What it gets right</dt><dd>${v.good}</dd><dt>Where it struggles</dt><dd>${v.bad}</dd><dt>What we make of it</dt><dd>${v.take}</dd></dl></article>`).join("")}</div></section>
<section class="band"><div class="wrap"><h2>How much does each one explain?</h2><p class="lead">Twelve of the biggest questions. The marks are ours, and our own theory was built to answer them, so of course it does well. Pick a question to read the answer.</p><div class="tw"><table class="cmp"><thead><tr><td></td>${RIVALS.map(v=>`<th scope="col"><span>${v.title}</span></th>`).join("")}</tr></thead><tbody>${MARKS.map(m=>`<tr><th scope="row"><a href="#q-${m[1]}">${m[0]}</a></th>${m[2].map(n=>`<td><i data-n="${n}" role="img" aria-label="${MARKW[n]}"></i></td>`).join("")}</tr>`).join("")}</tbody></table></div><p class="key">${[2,1,0].map(n=>`<span><i data-n="${n}"></i>${MARKW[n]}</span>`).join("")}</p></div></section>`]
};
const NAV=["case","explained","theories","episodes","people","board","timeline","town","dream"];
const when=v=>`<div class="wrap sub"><div class="seg"><a class="btn quiet" href="#timeline" ${v==="timeline"?'aria-current="page"':""}>The full timeline</a><a class="btn quiet" href="#days" ${v==="days"?'aria-current="page"':""}>Laura’s last days</a></div></div>`;
const story=()=>`<ol class="story">${STORY.map(s=>`<li>${em(TOP[s[3]].emb)}<small>${s[0]}</small><h3><a href="#x-${s[3]}">${s[1]}</a></h3><p>${s[2]}</p></li>`).join("")}</ol>`;

/* ---------- the map of who is tied to whom ---------- */
let node="judy";
const NOD=Object.fromEntries(NODES.map(n=>[n[0],n])),nodeHref=n=>`#${n[5]||"x"}-${n[0]}`;
const web=()=>{const lines=(i,w,h,c)=>`<svg class="${c}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">${EDGES.map(e=>{const[a,b_]=[NOD[e[0]][i],NOD[e[1]][i]];return `<line x1="${a[0]}" y1="${a[1]}" x2="${b_[0]}" y2="${b_[1]}" data-e="${e[0]} ${e[1]}"${e[3]?' class="guess"':""}/>`}).join("")}</svg>`;
  return `<div class="web"><div class="net">${lines(3,1000,660,"wide")}${lines(4,400,770,"tall")}${NODES.map(n=>`<button class="node" data-n="${n[0]}" style="--x:${n[3][0]/10}%;--y:${n[3][1]/6.6}%;--tx:${n[4][0]/4}%;--ty:${n[4][1]/7.7}%">${em(n[1])}<span>${n[2]}</span></button>`).join("")}</div><div class="tie" id="tie" aria-live="polite"></div></div>`};
const startWeb=()=>{const pick=id=>{node=id;const on=new Set([id]),n=NOD[id],mine=EDGES.filter(e=>e[0]===id||e[1]===id);mine.forEach(e=>e.slice(0,2).forEach(x=>on.add(x)));$$(".node").forEach(b_=>{b_.classList.toggle("on",on.has(b_.dataset.n));b_.setAttribute("aria-pressed",b_.dataset.n===id)});$$(".net line").forEach(l=>l.classList.toggle("on",l.dataset.e.split(" ").includes(id)));
  $("#tie").innerHTML=nice(`<h2>${n[2]}</h2><a class="btn" href="${nodeHref(n)}">${n[5]?"Open the file":"Read the full page"}</a><ul class="plain">${mine.map(e=>{const o=NOD[e[0]===id?e[1]:e[0]];return `<li><b>${o[2]}</b>${e[2]}${e[3]?"<small>A reading, not confirmed</small>":""}</li>`}).join("")}</ul>`)};$$(".node").forEach(b_=>b_.onclick=()=>pick(b_.dataset.n));pick(node)};

/* ---------- an Explained page ---------- */
const topic=id=>{const t=TOP[id],i=TOPICS.indexOf(t),nx=TOPICS[(i+1)%TOPICS.length],cl=Object.keys(PAGE.clue).filter(k=>PAGE.clue[k]===id&&CLU[k]).map(k=>chipC(CLU[k]));
return `<article class="topic"><div class="eptop"><div class="wrap"><a class="back" href="#explained">Explained</a><div class="tophead"><div><h1>${t.title}</h1><p class="sum">${t.short}</p></div>${tile(t.emb)}</div></div></div>
${t.stages?`<div class="band panel"><div class="wrap"><h2>${t.stagesT}</h2><ol class="stages n${t.stages.length}">${t.stages.map(s=>`<li>${tile(s[3])}<h3>${s[1]}</h3><p>${s[2]}</p><small><a href="#ep-${s[0]}">${lab(s[0])}</a></small></li>`).join("")}</ol></div></div>`:""}
<div class="wrap band two"><div class="prose auto">${t.body.map(([h,p])=>`<h2>${h}</h2>${p.map(x=>`<p>${x}</p>`).join("")}`).join("")}</div>
<aside class="sure"><h2>How sure are we?</h2>${Object.entries(SURE).map(([k,v])=>{const l=t.sure.filter(s=>s[0]===k);return l.length?`<section data-k="${k}"><h3>${v}</h3><ul>${l.map(s=>`<li>${s[1]}</li>`).join("")}</ul></section>`:""}).join("")}</aside></div>
<div class="band panel"><div class="wrap"><h2>People</h2><div class="chips">${t.who.map(w=>chipP(PEO[w])).join("")}</div>${cl.length?`<h2 style="margin-top:44px">Evidence</h2><div class="chips">${cl.join("")}</div>`:""}
<h2 style="margin-top:44px">Where to watch it</h2><div class="watch">${t.eps.map(e=>`<a href="#ep-${e}"><b>${lab(e)}</b><span>${EPS[e].title}</span></a>`).join("")}</div></div></div>
${(q=>q.length?`<div class="wrap band split"><div><h2>What we think</h2><p class="lead">Our best answers, with the evidence for and against.</p></div>${asks(q)}</div>`:"")(ANSWERS.filter(a=>a.see[0]===id||a.see.includes(id)&&ANSWERS.filter(b=>b.see.includes(id)).length<9))}
<div class="wrap band"><h2>Read next</h2><div class="chips">${t.see.map(chipT).join("")}</div></div><div class="wrap pager"><a class="btn quiet" href="#explained">Back to Explained</a><a class="btn" href="#x-${nx.id}">Next: ${nx.title}</a></div></article>`};

const dreams=()=>`<div class="dreams">${DREAM.map(d=>{const f=d[2];return `<article><div><h3>${d[0]}</h3><p>${d[1]}</p></div><div>${f.length?f.map(x=>`<p><b>${lab(x[0])}.</b> ${x[1]}</p>`).join(""):'<p class="un">Never explained.</p>'}</div></article>`}).join("")}</div>`;
const lodges=()=>`<div class="lodge"><div class="room">${ROOM(true)}</div><div class="wrap band"><h1>The White Lodge and the Black</h1><p class="lead" style="margin-top:14px">What anyone has said about them, and who said it.</p><ol class="log dark">${LODGE.map(x=>`<li><span>${lab(x[0])}</span><div><b>${x[1]}</b>${x[2]}</div></li>`).join("")}</ol>
<h2 style="margin-top:80px">Cooper’s walk through the Black Lodge</h2><p class="lead" style="margin-top:12px">In the order it happens, for whatever order is worth in there.</p><ol class="walk">${WALK.map(x=>`<li><h3>${x[0]}</h3><p>${x[1]}</p></li>`).join("")}</ol>
<h2 style="margin-top:80px">The dream that started it</h2><p class="lead" style="margin-top:12px">What Cooper saw in episode 2, and what has come true since.</p>${dreams()}</div></div>`;
const week=()=>WEEK.map(([d,note,ev,ser])=>`<section class="day"><h2>${d}</h2>${note?`<p class="lead">${note}</p>`:""}<ul class="plain">${ev.map(x=>`<li>${x[2]?delTag:""}<b>${x[0]}</b>${x[1]}</li>`).join("")}</ul><dl class="fit">${ser.map(x=>`<div><dt data-f="${x[0]}">${x[0]}</dt><dd>${x[1]}</dd></div>`).join("")}</dl></section>`).join("");
/* the film has a page of its own shape: five parts, the deleted scenes, and where it disagrees with the series */
const filmParts=()=>`<div class="wrap band split"><div><h2>The deleted scenes</h2><p class="lead">Released in 2014 as The Missing Pieces. They were cut from the film, so treat them as footnotes to it. Anything taken from one is labelled across the site.</p></div><ul class="plain cuts">${MISSING.map(x=>`<li><small>${x[2]}</small><b>${x[0]}</b>${x[1]}</li>`).join("")}</ul></div>
<div class="band panel"><div class="wrap split"><div><h2>Where film and series disagree</h2><p class="lead">Neither is corrected here to suit the other.</p></div><div class="clash">${CLASH.map(x=>`<section><h3>${x[0]}</h3><div><p><b>Series</b>${x[1]}</p><p><b>Film</b>${x[2]}</p></div></section>`).join("")}</div></div></div>`;
const episode=n=>{const fm=n===FILM,own=n>=FILM,e=EPS[n],cl=Object.values(CLU).filter(c=>c.found===n),up=Object.values(CLU).filter(c=>c.found<n&&c.facts.some(f=>f[0]===n)),pe=Object.values(PEO).filter(p=>p.first===n);
return `<article><div class="eptop"><svg viewBox="0 0 1600 420" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">${woods(61+n,1010,1640,360,150,34,"#22362d")}${woods(90+n,1090,1660,440,250,44,"#0c1311")}</svg><div class="wrap"><h1>${e.title}</h1><p class="sum">${e.sum}</p><dl class="facts">${[...(fm?[]:[n>FILM?["Part",n-30]:["Episode",n||"Pilot"]]),["In the story",e.day],["First shown",e.air],["Written by",e.by],["Directed by",e.dir]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>${fm?`<div class="bar"><a class="btn" href="#days">Laura’s last week, day by day</a></div>`:""}</div></div>
${e.plain?`<div class="band panel"><div class="wrap split"><h2>In plain words</h2><div class="auto"><p class="state" style="margin:0">${e.plain}</p>${e.topics?.length?`<div class="chips" style="margin-top:28px">${e.topics.map(chipT).join("")}</div>`:""}</div></div></div>`:""}
${n<8?`<div class="band panel"><div class="wrap split"><h2>Knowing how it ends</h2><ul class="plain">${HIND.ep[n].map(x=>`<li>${x}</li>`).join("")}${AFTER.ep[n].map(x=>`<li><small>From the film</small>${x}</li>`).join("")}</ul></div></div>`:""}
<div class="wrap band beats auto">${(own?Object.keys(e.beats).map(k=>[k,k]):Object.entries(THREADS)).filter(([k])=>e.beats[k]?.length).map(([k,v])=>`<section><h3>${v}</h3><ul>${e.beats[k].map(x=>`<li>${x}</li>`).join("")}</ul></section>`).join("")}</div>
${fm?filmParts():""}
<div class="band panel"><div class="wrap">${[["New evidence",cl.map(chipC)],["Evidence that moved on",up.map(chipC)],[n?"New faces":"Who we meet",pe.map(p=>chipP(p))]].filter(x=>x[1].length).map(([h,l],i)=>`<h2${i?' style="margin-top:44px"':""}>${h}</h2><div class="chips">${l.join("")}</div>`).join("")}</div></div>
<div class="wrap band two"><div><h2>Worth watching for</h2><ul class="plain">${e.watch.map(x=>`<li>${x}</li>`).join("")}</ul>${e.later.length?`<h2 style="margin-top:48px">What it sets up</h2><ul class="log dark">${e.later.map(x=>`<li><span>${lab(x[0])}</span><div>${x[1]}</div></li>`).join("")}</ul>`:""}</div><div>${e.diane?tape(n):""}${STATE[n]?`<div class="behind"${e.diane?"":' style="margin-top:0"'}><h3>Where the case stands after this</h3><p>${STATE[n]}</p></div>`:""}${COOPER[n]?`<div class="behind"><h3>What Cooper knows</h3><p>${COOPER[n]}</p></div>`:""}</div></div>
<div class="wrap pager">${n?`<a class="btn quiet" href="#ep-${n-1}">Back to ${loc(n-1)}</a>`:"<span></span>"}${n<LAST?`<a class="btn" href="#ep-${n+1}">On to ${loc(n+1)}</a>`:'<a class="btn" href="#board">See the evidence board</a>'}</div></article>`};

const ring=(x,y,q,seed,sq)=>{const r=rnd(seed),a=[r()*6,r()*6,r()*6];let d="";for(let i=0;i<=40;i++){const t=i/40*Math.PI*2,k=q*(1+.13*Math.sin(2*t+a[0])+.08*Math.sin(3*t+a[1])+.05*Math.sin(5*t+a[2]));d+=(i?"L":"M")+(x+k*Math.cos(t)*1.5).toFixed(0)+" "+(y+k*Math.sin(t)*sq).toFixed(0)}return d+"z"};
const hills=(x,y,n,seed)=>Array.from({length:n},(_,i)=>`<path d="${ring(x,y,(n-i)*21,seed,.82)}" fill="#e9dfc8" fill-opacity=".028" stroke="#cfd8c4" stroke-opacity="${.13+i*.02}" stroke-width="1.1"/>`).join("");
/* The picture is drawn once for the visible area plus a margin. While it moves, that drawing is slid and scaled,
   and when it rests it is redrawn sharp. Names sit above it at a fixed size and step aside when they would collide. */
const MW=2400,MH=1800;let cam=null,cave=false,spotId="northern",mapWatch;
const RANK="northern station rr palmer mill roadhouse sparkwood owlcave grove school hospital bluepine traincarp jacks store bookhouse motel gasfarm cemetery johnson park bank haroldhouse deaddog lakehouse cabinp loghouse earlecabin powerglory deermeadow".split(" ");
/* long names go on two lines */
const twoLines=t=>{if(t.length<18)return t;const g=[...t.matchAll(/ /g)].map(m=>m.index).sort((a,b)=>Math.abs(a-t.length*.6)-Math.abs(b-t.length*.6))[0];return t.slice(0,g)+" <br>"+t.slice(g+1)};
const MAP=()=>{const L=[...PLACES],A=MAPART,part=i=>L.map(p=>i?`<g class="bld" data-p="${p[0]}">${A.parts[p[0]][1]}</g>`:A.parts[p[0]][0]).join("");
  return `<div class="town"><div class="mapbox" tabindex="0" role="group" aria-label="Map of Twin Peaks. Use the arrow keys to move, plus and minus to zoom"><svg class="art" aria-hidden="true"><defs>${A.defs}</defs><g class="day">${A.under}${part(0)}${A.roads}${A.over}${part(1)}<g class="lettering">${A.text}</g></g><g class="cave">${A.cave}</g></svg><div class="spots">${L.sort((a,b)=>a[4]-b[4]).map(p=>`<button class="spot" data-p="${p[0]}" aria-pressed="false">${twoLines(p[1])}</button>`).join("")}</div>${ZOOMS("map")}<p class="hint" role="status"></p></div><div id="place" aria-live="polite"></div></div>`};
const ZOOMS=what=>`<div class="zoom"><button data-z="in" aria-label="Zoom in">+</button><button data-z="out" aria-label="Zoom out">−</button><button data-z="fit" aria-label="Show the whole ${what}"><svg viewBox="0 0 20 20"><path d="M2 4h16v12H2zM5 7h3v3H5zM12 7h3v3h-3zM8.500 12h3"/></svg></button><button data-z="full" aria-label="Fill the screen" aria-pressed="false"><svg viewBox="0 0 20 20"><path d="M3 8V3h5M12 3h5v5M17 12v5h-5M8 17H3v-5"/></svg></button></div>`;
/* Moving about, shared by the map and the evidence board: one finger or the mouse drags and glides on, two fingers zoom.
   A trackpad pinch in Safari arrives as its own kind of event. */
function drags(box,{pan,zoom,stop,skip}){
  const calm=matchMedia("(prefers-reduced-motion:reduce)").matches,pts=new Map();let speed=[0,0],last=0,travel=0,glideId=0;
  const at=e=>{const r=box.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]},halt=()=>{cancelAnimationFrame(glideId);stop()};
  box.addEventListener("pointerdown",e=>{if(!pts.size)travel=0;if(e.button||skip(e))return;halt();pts.set(e.pointerId,at(e));speed=[0,0];last=e.timeStamp});
  box.addEventListener("pointermove",e=>{const a=pts.get(e.pointerId);if(!a)return;if(e.pointerType==="mouse"&&!e.buttons){pts.delete(e.pointerId);return}const b=at(e);pts.set(e.pointerId,b);
    if(pts.size===1){const d=[b[0]-a[0],b[1]-a[1]];travel+=Math.hypot(...d);if(travel<=6)return;if(!box.hasPointerCapture(e.pointerId))box.setPointerCapture(e.pointerId);box.classList.add("grab");const dt=Math.max(8,e.timeStamp-last);speed=speed.map((v,i)=>v*.6+d[i]/dt*.4);last=e.timeStamp;pan(...d)}
    else{travel=99;const o=[...pts].find(([i])=>i!==e.pointerId)[1],gap=p=>Math.hypot(p[0]-o[0],p[1]-o[1])||1,mid=p=>[(p[0]+o[0])/2,(p[1]+o[1])/2],m0=mid(a),m1=mid(b);pan(m1[0]-m0[0],m1[1]-m0[1]);zoom(...m1,gap(b)/gap(a))}});
  const up=e=>{if(!pts.delete(e.pointerId))return;if(pts.size)return speed=[0,0];box.classList.remove("grab");if(travel>6&&e.type==="pointerup"&&!calm&&e.timeStamp-last<60&&Math.hypot(...speed)>.15){let t=performance.now();const glide=n=>{const dt=Math.min(40,n-t);t=n;speed=speed.map(v=>v*.995**dt);pan(speed[0]*dt,speed[1]*dt);if(Math.hypot(...speed)>.03&&box.isConnected)glideId=requestAnimationFrame(glide)};glideId=requestAnimationFrame(glide)}};
  box.addEventListener("pointerup",up);box.addEventListener("pointercancel",up);
  let g0=1;box.addEventListener("gesturestart",e=>{e.preventDefault();g0=1});box.addEventListener("gesturechange",e=>{e.preventDefault();if(!pts.size){zoom(...at(e),e.scale/g0);g0=e.scale}});
  return{at,moved:()=>travel>6,halt}}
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
  const fly=(x,y,k)=>{hand.halt();const a={...cam};const to={k:lim(k,min,max)};to.x=lim(x,w/2/to.k,MW-w/2/to.k);to.y=lim(y,h/2/to.k,MH-h/2/to.k);if(calm){Object.assign(cam,to);return show()}
    const t0=performance.now(),step=t=>{if(!box.isConnected)return;const u=Math.min(1,(t-t0)/480),e=1-(1-u)**3;cam.k=a.k*(to.k/a.k)**e;const f=Math.abs(to.k-a.k)<.001?e:(1/a.k-1/cam.k)/(1/a.k-1/to.k);cam.x=a.x+(to.x-a.x)*f;cam.y=a.y+(to.y-a.y)*f;show();anim=u<1?requestAnimationFrame(step):0};anim=requestAnimationFrame(step)};
  const size=first=>{w=box.clientWidth;h=box.clientHeight;if(!w||!h)return;min=Math.max(w/MW,h/MH);cam??={x:1130,y:900,k:Math.max(min,w<700?.42:0)};if(first)drawn=null;clampCam();draw();show()};
  const pick=(id,go)=>{spotId=id;const p=xy[id];spots.forEach(b=>b.setAttribute("aria-pressed",b.dataset.p===id));$$(".bld",art).forEach(g=>g.classList.toggle("on",g.dataset.p===id));$("#place").innerHTML=nice(`${tile(p[5])}<h2>${p[1]}</h2><ul class="plain">${p[6].map(f=>`<li><small>${lab(f[0])}${f[2]===2?", deleted scene":""}</small>${f[1]}</li>`).join("")}</ul>`);$("#place").scrollTop=0;
    if(go)fly(p[3],p[4]-30,Math.max(cam.k,1.15));else names()};
  const hand=drags(box,{stop,skip:e=>e.target.closest(".zoom"),pan:(x,y)=>{cam.x-=x/cam.k;cam.y-=y/cam.k;show()},zoom:(x,y,f)=>zoomAt(x,y,cam.k*f)}),at=hand.at;
  box.addEventListener("click",e=>{const z=e.target.closest("[data-z]")?.dataset.z;if(z){if(z==="in"||z==="out")fly(cam.x,cam.y,cam.k*(z==="in"?1.6:1/1.6));else if(z==="fit")fly(MW/2,MH/2,min);else full(!town.classList.contains("full"));return}
    if(hand.moved()&&e.detail)return;const p=e.target.closest("[data-p]");if(p&&!(cave&&p.classList.contains("bld")))pick(p.dataset.p,e.detail===0&&e.isTrusted)});
  box.addEventListener("dblclick",e=>{if(e.target.closest(".zoom,.spot"))return;const[x,y]=at(e),k=Math.min(max,cam.k*1.8),wx=(x-left())/cam.k,wy=(y-top())/cam.k;fly(wx+(w/2-x)/k,wy+(h/2-y)/k,k)});
  let ht;box.addEventListener("wheel",e=>{if(e.ctrlKey||e.metaKey||town.classList.contains("full")){e.preventDefault();stop();zoomAt(...at(e),cam.k*Math.exp(-e.deltaY*(e.ctrlKey?.01:.0025)))}else{const t=$(".hint",box);t.textContent="Pinch, or hold ⌘ or Ctrl and scroll, to zoom";t.classList.add("show");clearTimeout(ht);ht=setTimeout(()=>t.classList.remove("show"),1300)}},{passive:false});
  box.addEventListener("keydown",e=>{const d={ArrowLeft:[-90,0],ArrowRight:[90,0],ArrowUp:[0,-90],ArrowDown:[0,90]}[e.key];if(d){e.preventDefault();stop();cam.x+=d[0]/cam.k;cam.y+=d[1]/cam.k;show()}else if(e.key==="+"||e.key==="=")fly(cam.x,cam.y,cam.k*1.6);else if(e.key==="-")fly(cam.x,cam.y,cam.k/1.6)});
  const full=on=>{town.classList.toggle("full",on);document.documentElement.classList.toggle("mapfull",on);const b=$("[data-z=full]");b.setAttribute("aria-pressed",on);b.setAttribute("aria-label",on?"Leave full screen":"Fill the screen")};document.documentElement.classList.remove("mapfull");
  town.addEventListener("keydown",e=>{if(e.key==="Escape"&&town.classList.contains("full"))full(false)});
  const layer=()=>{spots.forEach(b=>b._at=null);box.classList.toggle("incave",cave);$$("[data-cave]").forEach(b=>b.setAttribute("aria-pressed",!!+b.dataset.cave===cave));names()};
  $$("[data-cave]").forEach(b=>b.onclick=()=>{cave=!!+b.dataset.cave;if(cave)pick("owlcave");layer()});
  $("#goto").onchange=e=>{const id=e.target.value;if(id){if(cave&&!["owlcave","northern","grove"].includes(id)){cave=false;layer()}pick(id,true)}};
  mapWatch?.disconnect();mapWatch=new ResizeObserver(()=>box.isConnected?size():mapWatch.disconnect());size(1);mapWatch.observe(box);pick(spotId);layer();document.fonts?.ready.then(()=>{spots.forEach(b=>b._w=b._h=null);if(box.isConnected)names()})}

/* ---------- the board ---------- */
const bcam={};let boardWatch;
const spot=(id,s)=>moved[id]||[40+s[0]*212+((s[1]*37+s[0]*23)%34),34+s[1]*200+((s[0]*41)%30)];
function board(){
  const two=brd>1,pk=["p-","q-","f-","r-"][brd-1],home=["p-laura","q-earle","f-laura","r-double"][brd-1];
  const S=$(".surface"),cork=$("#cork"),cl=Object.values(CLU).filter(c=>c.set===brd),pp=[PINNED,PINNED2,PINNED3,PINNED4][brd-1],pos={},edges=[];
  cl.forEach(c=>pos["c-"+c.id]=spot("c-"+c.id,c.slot));pp.forEach(([id,s])=>pos[pk+id]=spot(pk+id,s));
  cl.forEach(c=>c.people.forEach(([id,,l])=>{if(pos[pk+id])edges.push(["c-"+c.id,pk+id,l])}));
  S.innerHTML=nice(`<svg class="lines"></svg><svg class="words"></svg>`+cl.map(c=>`<button class="pin" data-k="c-${c.id}">${tile(c.emb)}<b>${c.title}</b><span class="st ${solved(c)?"ok":""}">${solved(c)?"Explained":"Open"}</span></button>`).join("")+pp.map(([id])=>`<button class="pin who" data-k="${pk}${id}">${tile(PEO[id].emb)}<b>${name(PEO[id])}</b></button>`).join(""));
  const pins=Object.fromEntries($$(".pin",S).map(b=>[b.dataset.k,b]));
  $("#jump").innerHTML='<option value="">Find a card</option>'+Object.keys(pins).map(k=>`<option value="${k}">${$("b",pins[k]).textContent}</option>`).join("");
  const W=Math.max(1760,...Object.values(pos).map(v=>v[0]+200)),H=Math.max(1050,...Object.values(pos).map(v=>v[1]+215));S.style.width=W+"px";S.style.height=H+"px";
  $$("[data-brd]").forEach(b_=>b_.onclick=()=>{brd=+b_.dataset.brd;lit=null;render(true);$(`[data-brd="${brd}"]`).focus()});
  /* the camera: x and y are the point of the board in the middle of the view, k is the zoom */
  const desk=$(".desk"),calm=matchMedia("(prefers-reduced-motion:reduce)").matches,EDGE=46,lim=(v,a,b)=>a>b?(a+b)/2:Math.min(b,Math.max(a,v));let w=0,h=0,min=.2,anim=0,rest;const max=2.2;
  const cam=bcam[brd]??={x:0,y:0,k:0};
  const inside=c=>{c.k=lim(c.k,min,max);const mx=w/2/c.k-EDGE,my=h/2/c.k-EDGE;c.x=lim(c.x,mx,W-mx);c.y=lim(c.y,my,H-my);return c};
  const show=()=>{inside(cam);S.style.transform=`translate(${w/2-cam.x*cam.k}px,${h/2-cam.y*cam.k}px) scale(${cam.k})`;S.classList.toggle("far",cam.k<.62);S.style.willChange="transform";clearTimeout(rest);rest=setTimeout(()=>S.style.willChange="",180)};
  const stop=()=>cancelAnimationFrame(anim);
  const zoomAt=(px,py,k)=>{k=Math.min(max,Math.max(min,k));const x=cam.x+(px-w/2)/cam.k,y=cam.y+(py-h/2)/cam.k;cam.k=k;cam.x=x-(px-w/2)/k;cam.y=y-(py-h/2)/k;show()};
  const fly=(x,y,k)=>{hand.halt();const a={...cam},to=inside({x,y,k});if(calm||!w){Object.assign(cam,to);return show()}const t0=performance.now(),step=t=>{if(!cork.isConnected)return;const u=Math.min(1,Math.max(0,(t-t0)/420)),e=1-(1-u)**3;cam.k=a.k*(to.k/a.k)**e;const f=Math.abs(to.k-a.k)<.001?e:(1/a.k-1/cam.k)/(1/a.k-1/to.k);cam.x=a.x+(to.x-a.x)*f;cam.y=a.y+(to.y-a.y)*f;show();if(u<1)anim=requestAnimationFrame(step)};anim=requestAnimationFrame(step)};
  /* a mouse on a card moves the card; anywhere else, and with a finger, it moves the board */
  const hand=drags(cork,{stop,skip:e=>e.target.closest(".zoom")||e.pointerType!=="touch"&&e.target.closest(".pin"),pan:(x,y)=>{cam.x-=x/cam.k;cam.y-=y/cam.k;show()},zoom:(x,y,f)=>zoomAt(x,y,cam.k*f)});
  const full=on=>{desk.classList.toggle("full",on);document.documentElement.classList.toggle("mapfull",on);const b=$("[data-z=full]",cork);b.setAttribute("aria-pressed",on);b.setAttribute("aria-label",on?"Leave full screen":"Fill the screen")};document.documentElement.classList.remove("mapfull");
  cork.onclick=e=>{const z=e.target.closest("[data-z]")?.dataset.z;if(z==="in"||z==="out")fly(cam.x,cam.y,cam.k*(z==="in"?1.5:1/1.5));else if(z==="fit")fly(W/2,H/2,min);else if(z)full(!desk.classList.contains("full"));else if(lit&&!hand.moved()&&!e.target.closest(".pin"))light(lit)};
  cork.ondblclick=e=>{if(e.target.closest(".zoom,.pin"))return;const[x,y]=hand.at(e),k=Math.min(max,cam.k*1.7),X=cam.x+(x-w/2)/cam.k,Y=cam.y+(y-h/2)/cam.k;fly(X-(x-w/2)/k,Y-(y-h/2)/k,k)};
  /* scrolling moves the board, and hands over to the page once the board has reached its edge */
  cork.addEventListener("wheel",e=>{if(e.ctrlKey||e.metaKey){e.preventDefault();hand.halt();return zoomAt(...hand.at(e),cam.k*Math.exp(-e.deltaY*(e.ctrlKey?.01:.0025)))}const u=e.deltaMode?18:1,o=[cam.x,cam.y];hand.halt();cam.x+=(e.shiftKey&&!e.deltaX?e.deltaY:e.deltaX)*u/cam.k;cam.y+=(e.shiftKey?0:e.deltaY)*u/cam.k;show();if(Math.abs(cam.x-o[0])+Math.abs(cam.y-o[1])>.01||desk.classList.contains("full"))e.preventDefault()},{passive:false});
  cork.onkeydown=e=>{const d={ArrowLeft:[-90,0],ArrowRight:[90,0],ArrowUp:[0,-90],ArrowDown:[0,90]}[e.key];if(d){e.preventDefault();hand.halt();cam.x+=d[0]/cam.k;cam.y+=d[1]/cam.k;show()}else if(e.key==="+"||e.key==="=")fly(cam.x,cam.y,cam.k*1.5);else if(e.key==="-")fly(cam.x,cam.y,cam.k/1.5)};
  desk.onkeydown=e=>{if(e.key==="Escape"&&desk.classList.contains("full"))full(false)};
  const size=()=>{w=cork.clientWidth;h=cork.clientHeight;if(!w||!h)return;min=Math.min(w/(W+2*EDGE),h/(H+2*EDGE),1);if(!cam.k){const c=pos[lit||home];Object.assign(cam,{x:c[0]+82,y:c[1]+90,k:w<700?.8:1})}show()};
  const strings=()=>{const mid=k=>[pos[k][0]+82,pos[k][1]+2];let words="";$(".lines",S).innerHTML=edges.map(([a,b_,l])=>{const[x,y]=mid(a),[u,v]=mid(b_),on=lit&&(a===lit||b_===lit)?" lit":"",sag=Math.hypot(u-x,v-y)*.07,path=`d="M${x} ${y}Q${(x+u)/2} ${(y+v)/2+sag} ${u} ${v}"`;if(on){/* the label sits just above the lower card's pin when one card hangs below the other */const t=v-y>90?.8:y-v>90?.2:.5,q=(a,b,c)=>(1-t)**2*a+2*t*(1-t)*b+t*t*c;words+=`<text x="${q(x,(x+u)/2,u)}" y="${q(y,(y+v)/2+sag,v)-6}">${l}</text>`}return `<path class="shade${on}" ${path}/><path class="str${on}" ${path}/>`}).join("");$(".words",S).innerHTML=words};
  const place=()=>{for(const k in pins){pins[k].style.left=pos[k][0]+"px";pins[k].style.top=pos[k][1]+"px"}strings()};
  const peek=()=>{const k=lit,el=$("#peek");if(!k||!pins[k]){el.innerHTML="<div class='wrap'><h3>Pick a card</h3><p>Its strings light up and its story appears here. With a mouse you can drag cards around.</p></div>";return}
    const id=k.slice(2);if(k[0]==="c"){const c=CLU[id];el.innerHTML=nice(`<div class="wrap"><h3>${c.title}</h3><p>${latest(c.facts)[1]}</p><a class="btn" href="#clue-${id}">Open the full record</a></div>`)}else{const p=PEO[id];el.innerHTML=nice(`<div class="wrap"><h3>${name(p)}</h3><p>${latest(p.facts)?.[1]||p.role}</p><a class="btn" href="#who-${id}">Open the file</a></div>`)}};
  const light=k=>{lit=lit===k?null:k;S.classList.toggle("focus",!!lit);const on=new Set([lit]);edges.forEach(([a,b_])=>{if(a===lit)on.add(b_);if(b_===lit)on.add(a)});for(const q in pins){pins[q].classList.toggle("lit",on.has(q));pins[q].setAttribute("aria-pressed",q===lit)}strings();peek()};
  const go=k=>fly(pos[k][0]+82,pos[k][1]+90,Math.max(cam.k,.9));
  for(const k in pins){const b_=pins[k];let d=null,drag=false;
    b_.onpointerdown=e=>{if(e.pointerType==="touch"||e.button)return;drag=false;d=[e.clientX,e.clientY,...pos[k]];b_.setPointerCapture(e.pointerId)};
    b_.onpointermove=e=>{if(!d)return;const x=(e.clientX-d[0])/cam.k,y=(e.clientY-d[1])/cam.k;if(!drag&&Math.hypot(x,y)*cam.k<6)return;drag=true;pos[k]=[Math.min(W-170,Math.max(4,d[2]+x)),Math.min(H-170,Math.max(10,d[3]+y))];place()};
    b_.onpointerup=b_.onpointercancel=()=>{if(d&&drag){moved[k]=pos[k];store.set("board",moved)}d=null};
    b_.onclick=e=>{if(drag){drag=false;return}if(hand.moved()&&e.detail)return;light(k)};
    b_.onfocus=()=>{if(!b_.matches(":focus-visible"))return;const x=w/2+(pos[k][0]+82-cam.x)*cam.k,y=h/2+(pos[k][1]+90-cam.y)*cam.k;if(x<90||y<90||x>w-90||y>h-90)fly(pos[k][0]+82,pos[k][1]+90,cam.k)}}
  $("#tidy").onclick=()=>{moved={};store.set("board",moved);render(true)};
  $("#jump").onchange=e=>{const k=e.target.value;if(!k)return;if(lit!==k)light(k);go(k);e.target.value=""};
  place();const keep=lit;lit=null;if(keep&&pins[keep])light(keep);else peek();
  boardWatch?.disconnect();boardWatch=new ResizeObserver(()=>cork.isConnected?size():boardWatch.disconnect());size();boardWatch.observe(cork);
}

/* ---------- folders ---------- */
const dlg=$("#file");
const rec=fs=>`<ol class="log">${fs.map(f=>`<li><span>${f[2]===3?"The books":lab(f[0])}</span><div>${f[3]?`<em>Cooper learns it in ${loc(f[3])}</em>`:f[2]===2?"<em>Deleted scene</em>":f[2]===3?"":f[2]?"<em>Secret</em>":""}${f[1]}</div></li>`).join("")}</ol>`;
const look=(k,id)=>(HIND[k][id]?`<div class="behind"><h3>In hindsight</h3><p>${HIND[k][id]}</p></div>`:"")+(AFTER[k][id]?`<div class="behind"><h3>After the film</h3><p>${AFTER[k][id]}</p></div>`:"")+(RETN[k][id]?`<div class="behind"><h3>After The Return</h3><p>${RETN[k][id]}</p></div>`:"");
const more=(k,id)=>PAGE[k][id]?`<p style="margin-top:20px"><a class="btn" href="#x-${PAGE[k][id]}">Explained: ${TOP[PAGE[k][id]].title}</a></p>`:"";
const folder={who(id){const p=PEO[id];const t=ties(id),c=Object.values(CLU).filter(c=>c.people.some(x=>x[0]===id));
return `${tile(p.emb)}<div class="in"><h2 id="file-title">${name(p)}</h2><p class="role">${p.role}.</p>${p.actor?`<p class="meta">Played by ${p.actor}</p>`:""}${more("who",id)}${look("who",id)}<h3>What we know</h3>${rec(p.facts)}${t.length?`<h3>Connections</h3><div class="links">${t.map(([o,l])=>chipP(PEO[o],l[0].toUpperCase()+l.slice(1))).join("")}</div>`:""}${c.length?`<h3>Evidence</h3><div class="chips">${c.map(chipC).join("")}</div>`:""}${(q=>q.length?`<h3>Questions and theories</h3>${asks(q)}`:"")(ANSWERS.filter(a=>a.who.includes(id)))}</div>`},
clue(id){const c=CLU[id];const pp=c.people;
return `${tile(c.emb)}<div class="in"><h2 id="file-title">${c.title}</h2><p class="role">${solved(c)?`Explained by ${loc(c.closed)}.`:"Still open."}</p><p class="meta">Found: ${c.where}</p>${more("clue",id)}${look("clue",id)}<h3>What we know</h3>${rec(c.facts)}${pp.length?`<h3>Points to</h3><div class="links">${pp.map(([o,,l])=>chipP(PEO[o],l[0].toUpperCase()+l.slice(1))).join("")}</div>`:""}</div>`}};
const openFile=(kind,id)=>{dlg.innerHTML=nice(`<div class="sheet"><button class="btn x" id="shut">Close</button>${folder[kind](id)}</div>`);if(!dlg.open)dlg.showModal();dlg.scrollTop=0;$("#shut").onclick=()=>dlg.close()};
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
dlg.onclose=()=>{if(/^#(who|clue)-/.test(location.hash))history.replaceState(null,"","#"+base)};

/* ---------- routing ---------- */
let base="case";
const nav=()=>$("#nav").innerHTML=NAV.map(k=>`<a href="#${k}" ${k===view||k==="timeline"&&view==="days"||k==="theories"&&(view==="questions"||view==="rivals")?'aria-current="page"':""}>${VIEWS[k][0]}</a>`).join("");
const epOf=h=>{const m=/^ep-(\d{1,2})$/.exec(h);return m&&+m[1]<=LAST?m:null};
const askOf=h=>/^q-/.test(h)&&ASK[h.slice(2)]?h.slice(2):null;
const topOf=h=>/^x-/.test(h)&&TOP[h.slice(2)]?h.slice(2):null;
function render(stay){const m=epOf(base),x=topOf(base),y=scrollY;
  if(m){view="episodes";const n=+m[1];$("#main").innerHTML=nice(episode(n))}
  else if(x){view="explained";$("#main").innerHTML=nice(topic(x))}
  else{view=askOf(base)?"questions":VIEWS[base]?base:"case";$("#main").innerHTML=nice(VIEWS[view][1]());VIEWS[view][2]?.()}
  weave();document.title=(askOf(base)?ASK[askOf(base)].q+" ":m?EPS[+m[1]].title+", ":x?TOP[x].title+", ":view==="case"?"":VIEWS[view][0]+", ")+"Twin Peaks case file";nav();const a=$("#nav [aria-current]");if(a)$("#nav").scrollLeft=a.offsetLeft-60;scrollTo(0,stay?y:0);const d=askOf(base)&&$("#"+base);if(d){d.open=true;d.scrollIntoView()}}
let shown=null;
function route(){const h=location.hash.slice(1),m=/^(who|clue)-([a-z]+)$/.exec(h);
  if(m&&(m[1]==="who"?PEO:CLU)[m[2]]){if(shown===null){render();shown=base}openFile(m[1],m[2]);return}
  if(dlg.open)dlg.close();base=epOf(h)||topOf(h)||askOf(h)||VIEWS[h]?h:"case";shown=base;render()}

/* ---------- links in the text: the first time a page mentions somebody, the name leads to their page ---------- */
const WORDS=[];
{const T=(s,h)=>s.split("|").forEach(w=>WORDS.push([w,h]));
for(const[k,s]of Object.entries({judy:"Judy|Jowday",fireman:"the Fireman|The Fireman|the Giant",bob:"BOB",arm:"the arm|The arm|the small man|The small man",woodsmen:"Woodsmen|Woodsman",tremonds:"Mrs Tremond|Mrs Chalfont|Chalfont",jeffries:"Phillip Jeffries|Jeffries",briggs:"Major Briggs|the Major|The Major",redroom:"the red room|The red room|Black Lodge|White Lodge|the Lodge",store:"convenience store",ring:"the green ring|green ring",garmonbozia:"garmonbozia|pain and sorrow|creamed corn",bluerose:"blue rose",bomb:"atom bomb",electricity:"electricity",doubles:"tulpa"}))T(s,"x-"+k);
for(const[k,s]of Object.entries({laura:"Laura Palmer|Laura",cooper:"Dale Cooper|Cooper",leland:"Leland Palmer|Leland",sarah:"Sarah Palmer|Sarah",audrey:"Audrey Horne|Audrey",maddy:"Maddy",donna:"Donna",james:"James",bobby:"Bobby",shelly:"Shelly",norma:"Norma",ed:"Big Ed|Ed",nadine:"Nadine",ben:"Ben Horne|Ben",jerry:"Jerry",hawk:"Hawk",andy:"Andy",lucy:"Lucy",albert:"Albert Rosenfield|Albert",cole:"Gordon Cole|Cole",truman:"Harry Truman|Sheriff Truman|Truman|Harry",log:"The Log Lady|the Log Lady|Log Lady",annie:"Annie Blackburn|Annie",earle:"Windom Earle|Earle",teresa:"Teresa Banks|Teresa",ronette:"Ronette",harold:"Harold Smith|Harold",jacques:"Jacques",leo:"Leo",josie:"Josie",catherine:"Catherine",pete:"Pete",carl:"Carl Rodd",desmond:"Chester Desmond|Desmond",lil:"Lil",mike:"Mike Nelson",jacoby:"Jacoby",hayward:"Doc Hayward",denise:"Denise Bryson",hank:"Hank",jean:"Jean Renault",caroline:"Caroline"}))T(s,"who-"+k);}
/* these names meant somebody else, or nobody, before the film */
const LATER=[];
{const T=(s,h)=>s.split("|").forEach(w=>LATER.push([w,h]));T("Mike","x-mike");T("Diane","x-diane");for(const[k,s]of Object.entries({double:"the double|The double",doug:"Dougie Jones|Dougie",janey:"Janey-E",sonnyjim:"Sonny Jim",bushnell:"Bushnell Mullins",mitchum:"the Mitchums|The Mitchums|the Mitchum brothers",sinclair:"Tony Sinclair",todd:"Duncan Todd",ike:"Ike the Spike",jade:"Jade",tammy:"Tammy Preston|Tammy",frank:"Frank Truman",chad:"Chad",wally:"Wally",naido:"Naido",dido:"Señorita Dido",experiment:"white figure|White figure",red:"Red",freddie:"Freddie",richard:"Richard Horne",sylvia:"Sylvia",charlie:"Charlie",beverly:"Beverly",becky:"Becky",steven:"Steven",miriam:"Miriam",hastings:"William Hastings|Hastings",ruth:"Ruth Davenport|Ruth",sam:"Sam Colby|Tracey",ray:"Ray",darya:"Darya",hutch:"Hutch and Chantal|Chantal",lois:"Lois Duffy",carrie:"Carrie Page|Carrie",alice:"Alice Tremond"}))T(s,"who-"+k);}
const finder=L=>[Object.fromEntries(L),new RegExp("(?<![\\w-])("+[...new Set(L.map(w=>w[0]))].sort((a,b)=>b.length-a.length).map(w=>w==="Red"?"Red(?! curtain)":w).join("|")+")(?![\\w-])","g")];
/* in The Return the sheriff is Frank, not Harry */
const EARLY=finder(WORDS),FULL=finder([...WORDS,...LATER]),RETURN=finder([...WORDS,...LATER,["Sheriff Truman","who-frank"],["Truman","who-frank"]]);
function weave(){const m=epOf(base),n=m?+m[1]:99,[map,re]=n<FILM?EARLY:n===FILM?FULL:RETURN,done=new Set([base]);
  const own=topOf(base);if(own)Object.keys(PAGE.who).forEach(k=>PAGE.who[k]===own&&done.add("who-"+k));
  $$(".auto").forEach(box=>{const w=document.createTreeWalker(box,NodeFilter.SHOW_TEXT,n=>n.parentElement.closest("a,h1,h2,h3,button")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT),L=[];while(w.nextNode())L.push(w.currentNode);
    L.forEach(n=>{const s=n.data;let at=0,out=null;for(const f of s.matchAll(re)){const h=map[f[0]];if(done.has(h))continue;done.add(h);out??=document.createDocumentFragment();out.append(s.slice(at,f.index));const a=document.createElement("a");a.href="#"+h;a.className="ref";a.textContent=f[0];out.append(a);at=f.index+f[0].length}if(out){out.append(s.slice(at));n.replaceWith(out)}})})}

/* ---------- search ---------- */
const box=$("#search"),plain=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[’']/g,"");let index;
const build=()=>[...TOPICS.map(t=>["Explained",t.title,t.q,"x-"+t.id,t.emb,[t.short,...t.body.flatMap(b=>[b[0],...b[1]]),...t.sure.map(s=>s[1])],t.id==="judy"?"mother experiment jumping man joudy":t.id==="bomb"?"trinity nuclear test new mexico":t.id==="doubles"?"doppelganger tulpa clone":t.id==="jeffries"?"jeffrey jeffreys phillip philip":t.id==="arm"?"man from another place small man dwarf evolution tree":t.id==="mike"?"one armed man gerard":t.id==="coopers"?"mr c doppelganger evil bad cooper dale":t.id==="fireman"?"giant":""]),
  ...ANSWERS.map(a=>["Question",a.q,a.short,"q-"+a.id,a.emb,[...a.why,a.but,...a.other],a.words||""]),
  ...THEORY.map(t=>["Theory",t[1],t[3][0].split(". ")[0].replace(/\.$/,"")+".","theories",t[2],t[3],""]),
  ...RIVALS.slice(1).map(v=>["Theory",v.title,v.short,"rivals",v.emb,[...v.body,v.by],"fan theory theories"]),
  ...Object.values(PEO).map(p=>["Person",name(p),p.role,"who-"+p.id,p.emb,p.facts.map(f=>f[1]),p.actor+" "+p.names.map(n=>n[1]).join(" ")+({experiment:" mother",double:" doppelganger evil bad dale",bob:" killer",doug:" tulpa"}[p.id]||"")]),
  ...EPS.map(e=>["Episode",(e.n===FILM?"":e.label+": ")+e.title,e.sum,"ep-"+e.n,null,[e.plain||"",...Object.values(e.beats).flat(),...e.watch],e.n>FILM?`season 3 episode ${e.n-FILM} the return`:e.n===FILM?"film movie":"season "+(e.n<8?1:2)]),
  ...Object.values(CLU).map(c=>["Evidence",c.title,latest(c.facts)[1],"clue-"+c.id,c.emb,c.facts.map(f=>f[1]),""]),
  ...PLACES.map(p=>["Place",p[1],p[6][0][1],"town",p[5],p[6].map(f=>f[1]),"",p[0]])].map(r=>({kind:r[0],title:r[1],sub:r[2],h:r[3],emb:r[4],place:r[7],a:plain(r[1]),k:plain(r[6]),z:plain(r[2]+" "+r[5].join(" "))}));
const near1=(a,b)=>{if(Math.abs(a.length-b.length)>2)return 9;let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=q}return p.at(-1)};
const seek=q=>{index??=build();const w=plain(q).split(/[^a-z0-9]+/).filter(x=>x&&!/^(who|what|where|when|why|how|is|are|the|a|an|of|does|did|do|was|s)$/.test(x));if(!w.length)return[];
  const score=(r,loose)=>{let s=0;for(const x of w){const T=r.a.split(/[^a-z0-9]+/),K=r.k.split(/[^a-z0-9]+/);const v=T.includes(x)?12:T.some(t=>t.startsWith(x))?9:K.some(t=>t.startsWith(x))?8:r.a.includes(x)?5:new RegExp("\\b"+x).test(r.z)?2:loose&&x.length>3&&[...T,...K].some(t=>near1(t,x)<=(x.length>5?2:1))?4:0;if(!v)return 0;s+=v}return s+(r.kind==="Explained"?3:r.kind==="Person"?1:0)};
  let L=index.map(r=>[score(r),r]).filter(x=>x[0]);if(!L.some(x=>x[0]>=8))L=index.map(r=>[score(r,1),r]).filter(x=>x[0]);return L.sort((a,b)=>b[0]-a[0]).slice(0,30).map(x=>x[1])};
const openSearch=()=>{box.innerHTML='<div class="find"><input type="search" id="q" placeholder="A name, place or clue" aria-label="Search everything" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn quiet" id="noq">Close</button></div><div id="hits" aria-live="polite"></div>';box.showModal();const q=$("#q"),hits=$("#hits");
  const draw=()=>{const L=seek(q.value);hits.innerHTML=nice(L.length?`<ul>${L.map(r=>`<li><a href="#${r.h}"${r.place?` data-place="${r.place}"`:""}>${em(r.emb||"film")}<span><small>${r.kind}</small><b>${r.title}</b><em>${r.sub}</em></span></a></li>`).join("")}</ul>`:q.value.trim()?"<p>Nothing on file under that. Try a name or a place.</p>":`<h2>Try one of these</h2><div class="chips">${["judy","arm","mike","bob","jeffries","coopers","ring","ending"].map(chipT).join("")}</div>`)};
  q.oninput=draw;q.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();$("a",hits)?.click()}};$("#noq").onclick=()=>box.close();hits.onclick=e=>{const a=e.target.closest("a");if(!a)return;if(a.dataset.place){spotId=a.dataset.place;const p=PLACES.find(p=>p[0]===spotId);cave=false;cam={x:p[3],y:p[4],k:1.15};if(base==="town")render()}box.close()};draw();q.focus()};
$("#seek").onclick=openSearch;box.addEventListener("click",e=>{if(e.target===box)box.close()});
addEventListener("keydown",e=>{if((e.key==="/"&&!/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement.tagName)||e.key==="k"&&(e.metaKey||e.ctrlKey))&&!box.open){e.preventDefault();openSearch()}});
addEventListener("hashchange",route);route();
}
