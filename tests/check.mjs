// Opens every page at every dial setting and fails if a later name or fact is visible. Usage: node tests/check.mjs <playwright dir> <browser path> [shots dir]
import fs from "fs";import {pathToFileURL} from "url";
const [,,pw,exe,shots]=process.argv;const {webkit}=(await import(pathToFileURL(pw+"/index.js"))).default;
const data=new Function(["data.js","data2.js","data3.js"].map(f=>fs.readFileSync(new URL("../"+f,import.meta.url),"utf8")).join("\n")+";return {PEOPLE,CLUES,PLACES,EPS}")();
const words=[];data.PEOPLE.forEach(p=>p[1].forEach(([e,n],i)=>{const f=i?e:p[5];if(f>0)words.push([f,n==="BOB"?/\bBOB\b/:n==="Irene"?/\bIrene\b/:n==="Buck"?/\bBuck\b/:new RegExp(n.replace(/^The /,""),"i"),n])}));
data.PLACES.forEach(p=>p[2]>0&&words.push([p[2],new RegExp(p[1].replace(/^(The |Jacques's |Horne's )/,""),"i"),p[1]]));
data.EPS.forEach(e=>e.n&&e.n<30&&words.push([e.title==="Miss Twin Peaks"?24:e.n,new RegExp(e.title==="The One-Armed Man"?"\\bThe One-Armed Man\\b":e.title),"title "+e.title]));
[[1,/Jacques|Renault/],[2,/Jerry|red room|One Eyed/i],[3,/Maddy|Hank|Bernard|Bookhouse/],[4,/bitten chip|Waldo|Gerard|myna|Corvette|poker/i],[5,/Battis|log heard|Icelander/],[6,/Hester|insurance/i],[7,/smother|explod|pregnant|Owns One Eyed/i],[8,/\bgiant\b|Hungry Horse|smiling bag|wood tick/i],[9,/Windom|creamed corn/i],[10,/secret diary|called Robertson|Tremayne/i],[12,/Tojamura/i],[13,/inhabit|human host|hunting BOB|many rooms/i],[14,/killed Maddy|killed Laura and|Leland killed Laura|his host\b|hanged/i],[16,/my father killed me|short for Robert|hindsight|vacuum|fox fur is/i],[17,/White Lodge/],[18,/Black Lodge|Andrew Packard (is|isn)|Eckhardt|Denise/i],[20,/Blue Book|three triangles/i],[21,/Caroline/],[23,/Josie shot|drawer knob|Annie\b|Wheeler/],[25,/Owl Cave|bonsai/i],[27,/Jupiter/],[28,/Miss Twin Peaks, and is|Ben Horne is her father/],[29,/Glastonbury|sycamore|doppel|25 years\. Mean|How’s Annie|How's Annie/i],[30,/Deleted scene/],[30,/Deer Meadow|garmonbozia|Judy\b|blue rose|Philadelphia|Missing Pieces|good Dale|Moira|After the film|Let's rock/i]].forEach(([e,r])=>words.push([e,r,String(r)]));
const b=await webkit.launch({executablePath:exe});let bad=0;const errs=[];
const ctx=await b.newContext({viewport:{width:1210,height:834}});let pg;
const all=["case","episodes","people","board","days","town","dream",...Array.from({length:31},(_,i)=>"ep-"+i),...data.PEOPLE.map(p=>"who-"+p[0]),...data.CLUES.map(c=>"clue-"+c[0])];
// WebKit ignores hash changes after a burst of about 100 in one document, so reload between short lists of pages
let turn=0;const fresh=async()=>{if(!pg){pg=await ctx.newPage();pg.on("pageerror",e=>errs.push(e.message));pg.on("console",m=>m.type()==="error"&&errs.push(m.text()))}await pg.goto("http://localhost:8947/?"+turn++)};
const read=routes=>pg.evaluate(async routes=>{const out=[],$=s=>document.querySelector(s);for(const r of routes){if(location.hash!=="#"+r)await Promise.race([new Promise(ok=>{addEventListener("hashchange",ok,{once:true});location.hash=r}),new Promise(ok=>setTimeout(ok,1500))]);
  const g=$("#file");let t=g.open?g.textContent:$("#main").textContent;if(location.hash!=="#"+r)t="NOT REACHED";
  if(r==="town")document.querySelectorAll(".spot").forEach(x=>{x.click();t+=$("#place").textContent});
  if(r==="board"&&$('[data-brd="2"]')){$('[data-brd="2"]').click();t+=$("#main").textContent;if($('[data-brd="3"]')){$('[data-brd="3"]').click();t+=$("#main").textContent}$('[data-brd="1"]').click()}
  out.push([r,t.replace(/[‘’]/g,"\u0027")])}return out},routes);
const sweep=async()=>{const out=[];for(let i=0;i<all.length;i+=60){await fresh();out.push(...await read(all.slice(i,i+60)))}return out};
const broken=(d,r,t)=>{if(/undefined|NaN|\[object|NOT REACHED/.test(t)){bad++;console.log("BROKEN",d,r)}};
await fresh();
for(let d=0;d<31;d++){await fresh();await pg.click("#dial summary");await pg.click(`#dial [data-set="${d}"]`,{timeout:3000}).catch(()=>{if(d){bad++;console.log("NO DIAL",d)}});
 for(const[r,t]of await sweep()){broken(d,r,t);for(const[e,re,n]of words)if(e>d&&re.test(t)){bad++;const i=t.search(re);console.log(`LEAK dial ${d} #${r}: ${n} (ep ${e}) …${t.slice(Math.max(0,i-50),i+50).replace(/\s+/g," ")}`)}}
 console.log("done",d)}
await fresh();await pg.evaluate(()=>document.querySelector("[data-hind]").click());const seen=await sweep();seen.forEach(([r,t])=>broken("hindsight",r,t));
if(seen.filter(x=>x[1].includes("Knowing what we know now")).length!==8){bad++;console.log("hindsight missing")}
await fresh();
for(const[n,w,h]of[["phone",402,874],["ipad",834,1210],["ipadL",1210,834],["pane",700,900],["small",360,740]]){await pg.setViewportSize({width:w,height:h});
 for(const r of["case","episodes","ep-6","ep-29","people","board","days","town","dream","who-leland","ep-30","clue-owlring"]){await pg.evaluate(h=>location.hash=h,r);await pg.waitForTimeout(150);const o=await pg.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(o>0){bad++;console.log("WIDE",n,r,o)}if(shots&&n!=="small")await pg.screenshot({path:`${shots}/${n}-${r}.png`})}
 await pg.evaluate(()=>location.hash="case")}
console.log("problems",bad,"errors",errs);await b.close();process.exit(bad||errs.length?1:0);
