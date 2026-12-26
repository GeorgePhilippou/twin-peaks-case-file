// Opens every page at every dial setting and fails if a later name or fact is visible. Usage: node tests/check.mjs <playwright dir> <browser path> [shots dir]
import fs from "fs";import {pathToFileURL} from "url";
const [,,pw,exe,shots]=process.argv;const {webkit}=(await import(pathToFileURL(pw+"/index.js"))).default;
const data=new Function(fs.readFileSync(new URL("../data.js",import.meta.url),"utf8")+";return {PEOPLE,CLUES,PLACES,EPS}")();
const words=[];data.PEOPLE.forEach(p=>p[1].forEach(([e,n],i)=>{const f=i?e:p[5];if(f>0)words.push([f,n==="BOB"?/\bBOB\b/:new RegExp(n.replace(/^The /,""),"i"),n])}));
data.PLACES.forEach(p=>p[2]>0&&words.push([p[2],new RegExp(p[1].replace(/^(The |Jacques's |Horne's )/,""),"i"),p[1]]));
data.EPS.forEach(e=>e.n&&words.push([e.n,new RegExp(e.title==="The One-Armed Man"?"\\bThe One-Armed Man\\b":e.title),"title "+e.title]));
[[1,/Jacques|Renault/],[2,/Jerry|red room|One Eyed/i],[3,/Maddy|Hank|Bernard|Bookhouse/],[4,/bitten chip|Waldo|Gerard|myna|Corvette|poker/i],[5,/Battis|log heard|Icelander/],[6,/Hester|insurance/i],[7,/smother|explod|pregnant|Owns One Eyed/i]].forEach(([e,r])=>words.push([e,r,String(r)]));
const b=await webkit.launch({executablePath:exe});let bad=0;const errs=[];
const ctx=await b.newContext({viewport:{width:1210,height:834}}),pg=await ctx.newPage();pg.on("pageerror",e=>errs.push(e.message));pg.on("console",m=>m.type()==="error"&&errs.push(m.text()));
await pg.goto("http://localhost:8947/");
for(let d=0;d<8;d++){await pg.click(`#dial [data-set="${d}"]`).catch(()=>{});const routes=["case","episodes","people","board","days","town","dream",...Array.from({length:8},(_,i)=>"ep-"+i),...data.PEOPLE.map(p=>"who-"+p[0]),...data.CLUES.map(c=>"clue-"+c[0])];
 for(const r of routes){await pg.evaluate(h=>location.hash=h,r);await pg.waitForTimeout(12);const t=await pg.evaluate(()=>{const g=document.querySelector("#file");return g.open?g.textContent:document.querySelector("#main").textContent});
  let txt=t;if(r==="town"){for(const s of await pg.$$(".spot")){await s.evaluate(x=>x.click());txt+=await pg.textContent("#place")}}
  for(const[e,re,n]of words)if(e>d&&re.test(txt)){bad++;console.log(`LEAK dial ${d} #${r}: ${n} (ep ${e}) …${txt.slice(Math.max(0,txt.search(re)-50),txt.search(re)+50).replace(/\s+/g," ")}`)}
  if(/undefined|NaN|\[object/.test(txt)){bad++;console.log("BROKEN",d,r)}}
 await pg.evaluate(()=>location.hash="case");await pg.waitForTimeout(20)}
for(const[n,w,h]of[["phone",402,874],["ipad",834,1210],["ipadL",1210,834],["pane",700,900],["small",360,740]]){await pg.setViewportSize({width:w,height:h});
 for(const r of["case","episodes","ep-7","people","board","days","town","dream","who-laura"]){await pg.evaluate(h=>location.hash=h,r);await pg.waitForTimeout(150);const o=await pg.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(o>0){bad++;console.log("WIDE",n,r,o)}if(shots&&n!=="small")await pg.screenshot({path:`${shots}/${n}-${r}.png`})}
 await pg.evaluate(()=>location.hash="case")}
console.log("problems",bad,"errors",errs);await b.close();process.exit(bad||errs.length?1:0);
