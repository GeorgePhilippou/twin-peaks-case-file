// Opens every page and fails on broken text, dead links, script errors or sideways overflow. Usage: node tests/check.mjs <playwright dir> <browser path> [shots dir]
import fs from "fs";import {pathToFileURL} from "url";
const [,,pw,exe,shots]=process.argv;const {webkit}=(await import(pathToFileURL(pw+"/index.js"))).default;
const data=new Function(["data.js","data2.js","data3.js","data4.js","data5.js","data6.js"].map(f=>fs.readFileSync(new URL("../"+f,import.meta.url),"utf8")).join("\n")+";return {PEOPLE,CLUES,PLACES,EPS,TOPICS,ANSWERS}")();
const b=await webkit.launch({executablePath:exe});let bad=0;const errs=[];
const ctx=await b.newContext({viewport:{width:1210,height:834}});let pg;
const all=["case","episodes","people","board","days","town","dream","explained","timeline","theories","questions","rivals",...data.ANSWERS.map(a=>"q-"+a.id),...data.TOPICS.map(t=>"x-"+t.id),...Array.from({length:data.EPS.length},(_,i)=>"ep-"+i),...data.PEOPLE.map(p=>"who-"+p[0]),...data.CLUES.map(c=>"clue-"+c[0])];
// WebKit ignores hash changes after a burst of about 100 in one document, so reload between short lists of pages
// moving on while app-update.js is asking for file dates cancels those requests, and WebKit calls that an access control error
const err=m=>/localhost:8947\/\S* due to access control checks/.test(m)||errs.push(m);
let turn=0;const fresh=async()=>{if(!pg){pg=await ctx.newPage();pg.on("pageerror",e=>err(e.message));pg.on("console",m=>m.type()==="error"&&err(m.text()))}await pg.goto("http://localhost:8947/?"+turn++)};
const read=routes=>pg.evaluate(async routes=>{const out=[],$=s=>document.querySelector(s);for(const r of routes){if(location.hash!=="#"+r)await Promise.race([new Promise(ok=>{addEventListener("hashchange",ok,{once:true});location.hash=r}),new Promise(ok=>setTimeout(ok,1500))]);
  const g=$("#file");let t=g.open?g.textContent:$("#main").textContent;if(location.hash!=="#"+r)t="NOT REACHED";
  if(r==="town")document.querySelectorAll(".spot").forEach(x=>{x.click();t+=$("#place").textContent});
  if(r==="board"){$('[data-brd="2"]').click();t+=$("#main").textContent;$('[data-brd="3"]').click();t+=$("#main").textContent;$('[data-brd="4"]').click();t+=$("#main").textContent;$('[data-brd="1"]').click()}
  if(r==="explained")document.querySelectorAll(".node").forEach(x=>{x.click();t+=$("#tie").textContent});
  out.push([r,t.replace(/[‘’]/g,"\u0027")])}return out},routes);
const sweep=async()=>{const out=[];for(let i=0;i<all.length;i+=60){await fresh();out.push(...await read(all.slice(i,i+60)))}return out};
const broken=(r,t)=>{if(/undefined|NaN|\[object|NOT REACHED/.test(t)){bad++;console.log("BROKEN",r)}};
const seen=await sweep();seen.forEach(([r,t])=>broken(r,t));console.log("pages",seen.length);
const ids=new Set(all);await fresh();for(const r of all.filter(r=>!/^(who|clue)-/.test(r))){const l=await pg.evaluate(async r=>{location.hash=r;await new Promise(r=>setTimeout(r,60));return[...document.querySelectorAll('#main a[href^="#"]')].map(a=>a.hash.slice(1))},r);l.filter(h=>!ids.has(h)).forEach(h=>{bad++;console.log("DEAD LINK",r,h)})}
await fresh();
for(const[n,w,h]of[["phone",402,874],["ipad",834,1210],["ipadL",1210,834],["pane",700,900],["small",360,740]]){await pg.setViewportSize({width:w,height:h});
 for(const r of["case","episodes","ep-6","ep-29","people","board","days","town","dream","who-leland","ep-30","clue-owlring","explained","timeline","x-arm","x-judy","ep-38","theories","questions","rivals","q-pole"]){await pg.evaluate(h=>location.hash=h,r);await pg.waitForTimeout(150);const o=await pg.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(o>0){bad++;console.log("WIDE",n,r,o)}if(shots&&n!=="small")await pg.screenshot({path:`${shots}/${n}-${r}.png`})}
 await pg.evaluate(()=>location.hash="case")}
// links in the text go to the right person, and searches find the right page first
await fresh();const want=async(r,word,to)=>{const h=await pg.evaluate(async([r,w])=>{location.hash=r;await new Promise(r=>setTimeout(r,80));return[...document.querySelectorAll(".ref")].filter(a=>a.textContent===w).map(a=>a.hash).join()},[r,word]);if(h!==to){bad++;console.log("LINK",r,word,h)}};
await want("ep-47","Sheriff Truman","#who-frank");await want("ep-0","Sheriff Truman","#who-truman");await want("x-redroom","Red","");await want("ep-32","Red","");await want("ep-36","Red","#who-red");await want("ep-30","Mike","#x-mike");
await pg.evaluate(()=>document.querySelector("#seek").click());for(const[q,to]of[["who is judy","#x-judy"],["jeffrey","#x-jeffries"],["the experiment","#x-judy"],["evil dale","#x-coopers"],["season 3 episode 8","#ep-38"],["desmond missing","#q-desmond"],["pole number","#q-pole"],["frog moth","#q-bug"],["trinity","#x-bomb"],["man from another place","#who-little"],["roadhouse","#town"]]){await pg.fill("#q",q);await pg.waitForTimeout(40);const h=await pg.evaluate(()=>document.querySelector("#hits li a")?.hash);if(h!==to){bad++;console.log("SEARCH",q,h)}}await pg.evaluate(()=>document.querySelector("#search").close());
// the evidence board zooms from the buttons
await pg.evaluate(()=>location.hash="board");await pg.waitForTimeout(300);const zoomK=()=>pg.evaluate(()=>new DOMMatrix(document.querySelector(".surface").style.transform).a),k0=await zoomK();await pg.click("#cork [data-z=in]");await pg.waitForTimeout(700);const k1=await zoomK();await pg.click("#cork [data-z=fit]");await pg.waitForTimeout(700);const k2=await zoomK();if(!(k1>k0&&k2<k0)){bad++;console.log("BOARD ZOOM",k0,k1,k2)}
console.log("problems",bad,"errors",errs);await b.close();process.exit(bad||errs.length?1:0);
