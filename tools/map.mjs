// Draws the town map and writes map.js. Run: node tools/map.mjs
// Roads are laid out as lines that snap to each other, so junctions are exact. The script stops if a road
// ends in mid-air, runs through a building or a mountain, or squeezes past another road without joining it.
import fs from "fs";
const root=new URL("../",import.meta.url),W=2400,H=1800;
const PLACES=new Function(["data.js","data2.js","data3.js","data4.js"].map(f=>fs.readFileSync(new URL(f,root),"utf8")).join("\n")+";return PLACES")();
const INK="#13231d",LAND="#a3baa5",MEAD="#b4c8b1",WOOD="#8aa793",TOWN="#c2ceb4",PAPER="#f1e8d2",RED="#c2362b",WATER="#1c4850";
let seed=7;const rnd=()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},R=(a,b)=>a+rnd()*(b-a);
const f=n=>String(Math.round(n*10)/10),pt=p=>f(p[0])+" "+f(p[1]);
const path=(d,fill,stroke,w,x="")=>`<path d="${d}" fill="${fill||"none"}"${stroke?` stroke="${stroke}" stroke-width="${w}"`:""}${x?" "+x:""}/>`;
const problems=[];

/* ---------- geometry ---------- */
const curve=(P,closed)=>{const n=P.length,g=i=>closed?P[(i+n)%n]:P[Math.max(0,Math.min(n-1,i))],seg=[];
  for(let i=0;i<(closed?n:n-1);i++){const[a,b,c,d]=[g(i-1),g(i),g(i+1),g(i+2)];seg.push([b,[b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6],[c[0]-(d[0]-b[0])/6,c[1]-(d[1]-b[1])/6],c])}
  const line=[seg[0][0]];for(const[a,b,c,d]of seg){const m=Math.max(4,Math.ceil(Math.hypot(d[0]-a[0],d[1]-a[1])/9));for(let j=1;j<=m;j++){const t=j/m,u=1-t;line.push([0,1].map(k=>u*u*u*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t*t*t*d[k]))}}
  return {d:"M"+pt(seg[0][0])+seg.map(s=>"C"+s.slice(1).map(pt).join(" ")).join("")+(closed?"Z":""),line}};
const poly=(P,z=1)=>"M"+P.map(pt).join("L")+(z?"Z":"");
const near=(L,p)=>{let best=[1e9];for(let i=1;i<L.length;i++){const[a,b]=[L[i-1],L[i]],dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1))),q=[a[0]+t*dx,a[1]+t*dy],d=Math.hypot(q[0]-p[0],q[1]-p[1]);if(d<best[0])best=[d,q,Math.atan2(dy,dx)]}return best};
const cross=(A,B)=>{const out=[];for(let i=1;i<A.length;i++)for(let j=1;j<B.length;j++){const[p,q,r,s]=[A[i-1],A[i],B[j-1],B[j]],a=[q[0]-p[0],q[1]-p[1]],b=[s[0]-r[0],s[1]-r[1]],D=a[0]*b[1]-a[1]*b[0];if(!D)continue;const t=((r[0]-p[0])*b[1]-(r[1]-p[1])*b[0])/D,u=((r[0]-p[0])*a[1]-(r[1]-p[1])*a[0])/D;if(t>=0&&t<=1&&u>=0&&u<=1)out.push([[p[0]+t*a[0],p[1]+t*a[1]],Math.atan2(a[1],a[0])])}return out};
const inside=(P,[x,y])=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=[P[i],P[j]];if(a[1]>y!==b[1]>y&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
const off=p=>p[0]<0||p[1]<0||p[0]>W||p[1]>H;

/* ---------- water ---------- */
const lake=curve([[1010,-60],[1035,70],[1018,190],[1052,300],[1120,385],[1215,425],[1310,400],[1400,345],[1500,310],[1590,235],[1660,150],[1700,60],[1690,-60]],1);
const river=curve([[1090,350],[1010,425],[900,455],[790,440],[690,455],[590,440],[505,470],[470,535]]),lower=curve([[470,640],[430,705],[340,730],[240,790],[130,800],[-40,865]]);
const pearls=[[2252,395,34,25],[2272,462,30,22],[2280,524,24,18]],stream=curve([[2252,395],[2272,462],[2280,524],[2305,610],[2290,700],[2330,790],[2365,900],[2440,980]]);

/* ---------- roads ---------- */
const roads={},road=(id,w,P,o={})=>{roads[id]={id,w,...curve(P.map(p=>typeof p[0]==="string"?near(roads[p[0]].line,[p[1],p[2]])[1]:p)),...o}};
const at=(id,x,y)=>[id,x,y];
road("hwy",30,[[955,-40],[962,120],[940,270],[985,410],[1050,540],[1085,650],[1092,770],[1125,900],[1138,1040],[1110,1180],[1050,1310],[995,1460],[955,1630],[930,1840]]);
road("sparkS",20,[[630,1840],[680,1600],[728,1400],[748,1240],[754,1080],[752,900],[800,780],[930,690],at("hwy",1085,650)]);
road("sparkN",20,[at("hwy",1085,650),[1150,575],[1235,530],[1330,520],[1410,480]],{end:1});
road("falls",16,[[290,1120],[510,1116],[754,1112],[940,1110],[1140,1108],[1330,1110],[1628,1110],[1850,1106]]);
road("moon",16,[[-40,1420],[130,1370],[300,1318],[510,1304],[740,1300],[900,1298],at("hwy",1056,1298)]);
road("main",16,[at("hwy",1056,1298),[1190,1300],[1330,1300],[1628,1300],[1850,1300]]);
road("frost",13,[at("sparkS",752,900),[620,908],[510,912],[300,925]]);road("frostE",13,[at("sparkS",752,900),[890,900],at("hwy",1125,900)]);
road("church",13,[[300,1020],[510,1014],[754,1008],[895,1006],at("hwy",1138,1006)]);
road("tony",13,[[295,1220],[510,1212],[750,1208],[905,1206],at("hwy",1100,1206)]);
road("steeple",16,[at("frost",300,925),[300,1020],[290,1120],[295,1220],at("moon",300,1318)]);
road("lakeside",13,[at("frost",510,912),at("moon",510,1304)]);road("pine",13,[at("frostE",890,900),[895,1006],[902,1110],[905,1206],at("moon",900,1298)]);
road("inn",16,[at("sparkS",800,780),[715,755],[650,700],[634,650],[620,614]],{end:1});
road("owl",13,[at("moon",510,1304),[492,1400],[440,1490],[385,1560],[350,1640]],{end:1});
road("snow",16,[[1330,880],[1330,1110],at("main",1330,1300)]);
road("milford",16,[[1330,880],[1500,880],[1628,880],[1740,880],[1850,880]]);
road("maple",13,[at("snow",1330,1000),[1628,1000],[1850,1000]]);road("mill",13,[at("snow",1330,1205),[1628,1205],[1850,1205]]);
road("josh",13,[at("milford",1500,880),at("main",1500,1300)]);road("douglas",13,[at("milford",1628,880),at("main",1628,1300)]);road("lenhoff",13,[at("milford",1740,880),at("main",1740,1300)]);road("pinewood",16,[at("milford",1850,880),at("main",1850,1300)]);
road("j",16,[at("milford",1850,880),[1960,868],[2090,838],[2210,800],[2310,792],[2440,800]]);
road("north",16,[at("j",1960,868),[1900,800],[1862,720],[1812,630],[1790,540],[1800,440],[1822,340],[1850,250],[1960,215],[2110,205],[2260,190],[2440,130]]);
road("lakes",13,[at("j",2210,800),[2196,700],[2205,600],[2180,520],[2160,470]],{end:1});
road("deep",16,[at("main",1850,1300),[1960,1322],[2060,1370],[2180,1390],[2300,1405],[2440,1460]]);
road("lynch",20,[at("main",1330,1300),[1318,1420],[1330,1540],[1345,1680],[1352,1840]]);
road("tanner",16,[at("main",1628,1300),[1620,1400],[1560,1475],[1450,1512],at("lynch",1330,1540)]);
road("low1",13,[at("lynch",1336,1600),[1480,1590],[1640,1584],[1790,1580]]);road("low2",16,[at("lynch",1345,1690),[1480,1682],[1640,1676],[1790,1672],[1900,1700],[1990,1760],[2040,1840]]);
road("low3",13,[at("low1",1480,1590),[1480,1682],[1482,1748]]);road("low4",13,[at("low1",1640,1584),[1640,1676],[1642,1742]]);road("low5",13,[at("low1",1790,1580),at("low2",1790,1672)]);
road("low6",13,[at("lynch",1350,1755),at("low3",1482,1748),at("low4",1642,1742)]);
const rail=curve([[1000,1840],[1030,1640],[1075,1480],[1140,1330],[1196,1200],[1214,1060],[1212,930],[1260,835],[1370,798],[1560,800],[1740,800],[1900,770],[2060,740],[2230,730],[2440,705]]),
 millspur=curve([near(rail.line,[1213,945])[1],[1200,850],[1192,770],[1196,700]]),wreck=curve([near(rail.line,[1960,759])[1],[2040,722],[2090,690],[2138,664]]);

/* ---------- places: x, y and size come from the data and this list ---------- */
const box={northern:[150,120],mill:[150,100],bluepine:[110,80],station:[96,62],rr:[92,64],hospital:[92,70],school:[124,82],palmer:[88,80],roadhouse:[84,76],gasfarm:[108,72],johnson:[92,68],traincarp:[96,56],sparkwood:[58,92],store:[96,84],jacks:[108,82],bookhouse:[84,64],cemetery:[96,64],motel:[116,72],loghouse:[84,60],cabinp:[84,62],park:[72,66],haroldhouse:[92,66],lakehouse:[84,66],deaddog:[124,76],earlecabin:[80,58],owlcave:[100,66],grove:[136,84],bank:[92,66],powerglory:[96,66],deermeadow:[116,66]};
const bb=p=>{const[w,h]=box[p[0]];return[p[3]-w/2,p[4]-h,p[3]+w/2,p[4]]},hit=(b,[x,y],m=0)=>x>b[0]-m&&x<b[2]+m&&y>b[1]-m&&y<b[3]+m;
const TRAIL={grove:1,earlecabin:1,owlcave:1,traincarp:1},NODRIVE={sparkwood:1};
const LANE={gasfarm:["tanner",[1630,1395],[1642,1404]],cemetery:["moon",[880,1298],[880,1386]],mill:["sparkN",[1150,574],[1194,676],[1158,640]]};const drives={};PLACES.forEach(p=>{const[id,,,x,y]=p;if(!box[id])throw Error("no size for "+id);if(NODRIVE[id])return;let best=[1e9];for(const r of Object.values(roads)){const n=near(r.line,[x,y+3]);if(n[0]<best[0])best=[...n,r.id]}
  const q=near(roads[LANE[id]?.[0]||best[3]].line,LANE[id]?.[1]||best[1])[1];if(!TRAIL[id]&&best[0]>160)problems.push(`${id} is ${Math.round(best[0])} from a road (${best[3]})`);
  const s=LANE[id]?.[2]||[x,y-4],mid=LANE[id]?.[3]||[(s[0]+q[0])/2+(TRAIL[id]?R(-14,14):0),(s[1]+q[1])/2+(TRAIL[id]?R(8,18):0)];drives[id]={...(best[0]>45?curve([s,mid,q]):curve([s,q])),trail:!!TRAIL[id]}});

/* ---------- mountains ---------- */
const solid=[];
const wedge=(a,b,w)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,n=[-dy/l*w/2,dx/l*w/2],m=[a[0]+dx*.35,a[1]+dy*.35];return`M${pt(a)}L${pt([m[0]+n[0],m[1]+n[1]])}L${pt(b)}L${pt([m[0]-n[0],m[1]-n[1]])}Z`};
const jag=(a,b,n,k)=>Array.from({length:n+1},(_,i)=>{const t=i/n,e=i&&i<n?1:0;return[a[0]+(b[0]-a[0])*t+e*R(-k,k),a[1]+(b[1]-a[1])*t+e*R(-k,k)*.7]});
const mountain=(px,py,xl,xr,by,snow)=>{const h=by-py,L=jag([xl,by],[px,py],9,h*.028),Rr=jag([px,py],[xr,by],9,h*.028),spine=jag([px,py],[px+(xr-px)*.12,by],7,h*.045);
  const body=[...L,...Rr.slice(1),[(px+xr)/2,by+h*.035],[px,by+h*.05],[(px+xl)/2,by+h*.03]];solid.push(body);
  const sp=t=>{const i=Math.min(spine.length-2,Math.floor(t*(spine.length-1))),u=t*(spine.length-1)-i;return[0,1].map(k=>spine[i][k]+(spine[i+1][k]-spine[i][k])*u)};
  const dl=[xl-px,by-py],dr=[xr-px,by-py],lit=[],dark=[];
  const lay=(from,dir,len,w,to)=>{const a=from,room=(by-8-a[1])/dir[1];if(room<=.03)return;const u=Math.min(room,len);to.push(wedge(a,[a[0]+dir[0]*u,a[1]+dir[1]*u],w))};
  for(let y=.05;y<.97;y+=6.4/h){const a=sp(y);lay([a[0]-R(3,10),a[1]],[dl[0],dl[1]*R(.94,1)],R(.14,.34)*(1.15-y*.45),R(3.2,5.4),lit)}
  for(let k=1;k<=3;k++)for(let y=.12*k;y<.95;y+=8.6/h){const a=sp(y),d=(a[1]-py)/h,xL=px+dl[0]*d;lay([a[0]+(xL-a[0])*(k*.27+R(-.03,.03)),a[1]+R(-4,4)],dl,R(.06,.2),R(2.4,4.6),lit)}
  for(let k=0;k<3;k++)for(let y=.2+k*.13;y<.95;y+=17/h){const a=sp(y),d=(a[1]-py)/h,xR=px+dr[0]*d;lay([a[0]+(xR-a[0])*(.86-k*.27+R(-.04,.04)),a[1]+R(-6,6)],dr,R(.05,.13),R(1.8,3.4),dark)}
  let cap="";if(snow){const s=.27,pl=[],n=9;for(let i=0;i<=n;i++){const u=i/n,yy=py+h*s*(i%2?1.28:.78)+R(-5,5),d=(yy-py)/h;pl.push([px+dl[0]*d*.93+(dr[0]-dl[0])*.93*d*u,yy])}cap=path(poly([[px,py+5],...pl]),PAPER)+path(poly([[px+2,py+16],...pl.slice(5).map(q=>[q[0]+2,q[1]-2])]),"#93aaa0")}
  return path(poly(body),INK,LAND,6,'stroke-linejoin="round" paint-order="stroke"')+path(lit.join(""),PAPER)+path(dark.join(""),"#6f8f80")+cap};
const peaks=[mountain(150,175,-40,330,455),mountain(690,215,560,850,425),mountain(400,85,150,650,440,1),
 mountain(1985,330,1880,2125,600),mountain(2110,400,2035,2185,560),mountain(1655,540,1570,1735,742),mountain(1510,395,1335,1700,752,1)].join("");
const hills=[mountain(130,1560,-40,260,1700),mountain(60,1610,-60,190,1762),mountain(2290,1580,2160,2440,1755),mountain(2130,1140,2060,2205,1250)].join("");

/* ---------- checks on roads ---------- */
const RL=Object.values(roads),lines=[...RL,...Object.entries(drives).map(([id,d])=>({id:"drive to "+id,w:d.trail?6:10,line:d.line,drive:id}))];
for(const r of RL)for(const e of[r.line[0],r.line.at(-1)]){if(off(e))continue;const d=Math.min(...RL.filter(o=>o!==r).map(o=>near(o.line,e)[0]));const atEnd=e===r.line.at(-1);if(d>1.2&&!(r.end&&atEnd))problems.push(`${r.id} ends in mid-air at ${pt(e)} (${f(d)} from a road)`)}
for(const r of lines){for(const q of r.line){for(const p of PLACES)if(r.drive!==p[0]&&hit(bb(p),q,r.w/2)){problems.push(`${r.id} runs through ${p[0]} at ${pt(q)}`);break}
  if(solid.some(m=>inside(m,q))){problems.push(`${r.id} runs into a mountain at ${pt(q)}`);break}
  if(inside(lake.line,q)){problems.push(`${r.id} runs into the lake at ${pt(q)}`);break}}}
for(const p of PLACES){const b=bb(p);for(const o of PLACES)if(o[0]<p[0]){const c=bb(o);if(b[0]<c[2]&&c[0]<b[2]&&b[1]<c[3]&&c[1]<b[3])problems.push(`${p[0]} overlaps ${o[0]}`)}
  for(const[n,l]of[["railway",rail],["mill spur",millspur],["river",river],["lower river",lower],["stream",stream]])if(l.line.some(q=>hit(b,q,8))&&p[0]!=="northern")problems.push(`${n} runs through ${p[0]}`);
  if(solid.some(m=>[[b[0]+12,b[3]],[b[2]-12,b[3]],[p[3],b[1]+20]].some(q=>inside(m,q))))problems.push(`${p[0]} sits on a mountain`)}
for(let i=0;i<RL.length;i++)for(let j=0;j<i;j++){const A=RL[i],B=RL[j],X=[...cross(A.line,B.line).map(x=>x[0]),...[A.line[0],A.line.at(-1)].filter(e=>near(B.line,e)[0]<2),...[B.line[0],B.line.at(-1)].filter(e=>near(A.line,e)[0]<2)];
  for(const q of A.line){if(off(q))continue;const n=near(B.line,q);if(n[0]<(A.w+B.w)/2+8&&!X.some(x=>Math.hypot(x[0]-q[0],x[1]-q[1])<75)){problems.push(`${A.id} squeezes past ${B.id} at ${pt(q)}`);break}}}
for(const r of RL)for(const q of r.line){const n=near(rail.line,q);if(n[0]<r.w/2+12&&!cross(r.line,rail.line).some(x=>Math.hypot(x[0][0]-q[0],x[0][1]-q[1])<60)){problems.push(`${r.id} runs along the railway at ${pt(q)}`);break}}

/* ---------- things that must stay clear ---------- */
const TEXT=[[1235,150,300,90],[645,1160,190,46],[1562,1722,150,44],[2180,1092,360,58],[330,1726,190,44],[1075,1162,96,30],[830,226,160,44],[840,292,200,40],[2300,246,170,44],[2262,312,200,40],[236,632,190,46]];
const clear=(p,m)=>!off(p)&&!inside(lake.line,p)&&!solid.some(s=>inside(s,p)||inside(s,[p[0],p[1]-m*.8]))&&RL.every(r=>near(r.line,p)[0]>r.w/2+m)&&[rail,millspur,wreck].every(l=>near(l.line,p)[0]>11+m)&&!(p[0]>320&&p[0]<605&&p[1]>495&&p[1]<690)&&near(river.line,p)[0]>18+m&&near(lower.line,p)[0]>20+m&&near(stream.line,p)[0]>8+m&&pearls.every(l=>Math.hypot(l[0]-p[0],l[1]-p[1])>l[2]+m)&&PLACES.every(q=>{const b=bb(q);return!hit([b[0],b[1],b[2],b[3]+30],p,m*.7)})&&Object.values(drives).every(d=>near(d.line,p)[0]>5+m);
const SIGNS=[[795,1735,150,130],[2110,1560,10,10],[330,1690,150,80],[2215,1500,10,10],[180,1000,150,150],[1420,1790,10,10]],free=p=>SIGNS.every(s=>!(Math.abs(p[0]-s[0])<s[2]/2+14&&p[1]>s[1]-s[3]&&p[1]<s[1]+20))&&TEXT.every(s=>!(Math.abs(p[0]-s[0])<s[2]/2&&p[1]>s[1]-s[3]/2-8&&p[1]<s[1]+s[3]/2+42));

/* ---------- houses along the streets ---------- */
const homes=[];for(const r of RL){if(!/^(frost|frostE|church|tony|steeple|lakeside|pine|falls|moon|main|maple|mill|milford|josh|douglas|lenhoff|pinewood|low\d|tanner)$/.test(r.id))continue;
  let run=0;for(let i=1;i<r.line.length;i++){const[a,b]=[r.line[i-1],r.line[i]];run+=Math.hypot(b[0]-a[0],b[1]-a[1]);if(run<25)continue;run=0;const t=Math.atan2(b[1]-a[1],b[0]-a[0]);for(const s of[-1,1]){const o=r.w/2+(Math.abs(Math.cos(t))>.7?(s*Math.cos(t)>0?25:8):16),p=[b[0]-Math.sin(t)*o*s,b[1]+Math.cos(t)*o*s];if(p[0]<250||p[0]>1905||rnd()<.12)continue;
   if(clear([p[0],p[1]-7],13)&&free(p)&&homes.every(h=>Math.abs(h[0]-p[0])>21||Math.abs(h[1]-p[1])>22))homes.push(p)}}}
homes.sort((a,b)=>a[1]-b[1]);
const home=([x,y],i)=>{const w=[13,16,18][i%3],h=8;return[`M${f(x-w/2)} ${f(y)}v-${h}h${w}v${h}z`,`M${f(x-w/2-2.5)} ${f(y-h+.5)}l${w/2+2.5}-8l${w/2+2.5} 8z`,`M${f(x-w/2+3)} ${f(y-2.5)}v-3.500h3v3.500zM${f(x+w/2-6)} ${f(y)}v-5.500h3v5.500z`]};
const houses=homes.map((h,i)=>{const[a,b,c]=home(h,i);return`<g data-h="${f(h[0])} ${f(h[1])}">${path(a,PAPER,INK,1.6)}${path(b+c,INK)}</g>`}).join("");

/* ---------- trees ---------- */
const inTown=([x,y])=>(x>255&&x<1165&&y>870&&y<1330)||(x>1215&&x<1900&&y>850&&y<1330)||(x>1330&&x<1840&&y>1560&&y<1790);
const trees=[];const tryTree=(p,h,gap)=>{if(!clear(p,h*.2+5)||!free(p)||homes.some(q=>Math.abs(q[0]-p[0])<16&&p[1]>q[1]-22&&p[1]<q[1]+h*.9))return;if([rail,...RL].some(r=>near(r.line,[p[0],p[1]-h*.6])[0]<(r.w||10)/2+3))return;if(PLACES.some(q=>{const b=bb(q);return p[0]>b[0]-10&&p[0]<b[2]+10&&p[1]>b[1]&&p[1]-h<b[3]+32}))return;if(trees.every(t=>Math.hypot(t[0]-p[0],(t[1]-p[1])*1.5)>gap))trees.push([...p,h])};
for(let i=0;i<9000;i++){const p=[R(10,W-10),R(30,H)];if(inTown(p))continue;const east=p[0]>1900,edge=Math.min(p[0],W-p[0],p[1],H-p[1]);tryTree(p,R(30,50),east?21:edge<260?23:(p[1]>1330&&p[0]<1300?42:30))}
for(let i=0;i<700;i++){const p=[R(255,1900),R(870,1790)];if(inTown(p))tryTree(p,R(20,28),34)}
trees.sort((a,b)=>a[1]-b[1]);
const fir=([x,y,h])=>{const w=h*.44,a=[];const T=[[0,1],[.24,.36],[.3,.2],[.52,.66],[.56,.44],[.84,1]];
  const l=T.slice(1).map(([t,s])=>[x-w/2*s*R(.88,1.1),y-h+h*t*1.02]),r=T.slice(1).map(([t,s])=>[x+w/2*s*R(.88,1.1),y-h+h*t]).reverse();
  a[0]=poly([[x,y-h],...l,[x-h*.045,y-h*.15],[x-h*.045,y],[x+h*.045,y],[x+h*.045,y-h*.15],...r]);
  a[1]=[.3,.52,.74].map((t,i)=>wedge([x-w*(.06+i*.03),y-h+h*(t-.09)],[x-w*(.16+i*.09),y-h+h*(t+.07)],h*.05)).join("");return a};
const rows={};trees.forEach(t=>{const k=Math.floor(t[1]/26);(rows[k]??=[]).push(fir(t))});
const forest=Object.values(rows).map(r=>path(r.map(a=>a[0]).join(""),INK,LAND,3,'paint-order="stroke" stroke-linejoin="round"')+path(r.map(a=>a[1]).join(""),"#b9cdb8")).join("");

/* ---------- ground texture ---------- */
const nicks=[];for(let i=0;i<900;i++){const p=[R(20,W-20),R(20,H-20)];if(!clear(p,14)||!free(p)||trees.some(t=>Math.hypot(t[0]-p[0],t[1]-p[1])<24)||homes.some(t=>Math.hypot(t[0]-p[0],t[1]-p[1])<22))continue;const n=2+Math.floor(rnd()*3);for(let k=0;k<n;k++){const x=p[0]+k*5,y=p[1]+R(-3,3);nicks.push(wedge([x,y],[x+2,y-R(6,11)],1.8))}}
const waves=[];for(let y=20;y<410;y+=17)for(let x=1010;x<1700;x+=R(34,62)){const w=R(14,34),ok=[[x-10,y-9],[x+w+10,y-9],[x-10,y+9],[x+w+10,y+9]].every(q=>inside(lake.line,q));if(ok&&!(x+w>1090&&x<1385&&y>108&&y<172)&&rnd()<.8){const yy=y+R(-4,4);waves.push(`M${f(x)} ${f(yy)}q${f(w/4)} -7 ${f(w/2)} 0t${f(w/2)} 0q-${f(w/4)} -2.500 -${f(w/2)} 1.500t-${f(w/2)} -1.500z`)}}
const flow=(l,n,a)=>{const o=[];for(let i=3;i<l.line.length-5;i+=n){const s=R(-a,a),p=l.line[i],q=l.line[Math.min(l.line.length-1,i+3)];o.push(wedge([p[0],p[1]+s],[q[0],q[1]+s],2.6))}return o.join("")};
const patch=(P,c)=>path(curve(P,1).d,c);
const ground=`<rect width="${W}" height="${H}" fill="${LAND}"/>`+
 patch([[-60,300],[300,440],[700,430],[900,520],[840,700],[560,820],[250,880],[-60,960]],WOOD)+patch([[1860,-60],[2460,-60],[2460,1500],[2230,1480],[2080,1290],[1960,1180],[1930,960],[1900,760],[1760,620],[1740,440],[1790,200]],WOOD)+patch([[-60,1460],[260,1420],[500,1560],[560,1860],[-60,1860]],WOOD)+patch([[1880,1420],[2460,1520],[2460,1860],[2080,1860],[1960,1640]],WOOD)+
 patch([[1040,480],[1200,470],[1420,540],[1400,700],[1260,790],[1130,740],[1030,600]],MEAD)+patch([[560,1360],[880,1350],[1000,1400],[940,1700],[720,1800],[560,1620]],MEAD)+patch([[1880,1330],[2120,1300],[2380,1340],[2380,1440],[2120,1470],[1900,1420]],MEAD)+
 patch([[262,890],[700,860],[1130,872],[1172,1040],[1120,1240],[1040,1330],[700,1332],[270,1340],[245,1120]],TOWN)+patch([[1250,870],[1500,852],[1880,856],[1905,1080],[1890,1320],[1600,1330],[1270,1330],[1236,1100]],TOWN)+patch([[1320,1562],[1600,1552],[1822,1556],[1830,1690],[1690,1792],[1400,1800],[1310,1760]],TOWN);

/* ---------- roads, railway, bridges ---------- */
const byW=[...RL].sort((a,b)=>a.w-b.w),cap='stroke-linecap="round" stroke-linejoin="round"';
const streets=path(byW.map(r=>r.d).filter((_,i)=>byW[i].w<=13).join(""),"",INK,18,cap)+path(byW.filter(r=>r.w===16).map(r=>r.d).join(""),"",INK,21,cap)+path(byW.filter(r=>r.w===20).map(r=>r.d).join(""),"",INK,26,cap)+path(roads.hwy.d,"",INK,38,cap)+
 path(byW.filter(r=>r.w<=13).map(r=>r.d).join(""),"",PAPER,12,cap)+path(byW.filter(r=>r.w===16).map(r=>r.d).join(""),"",PAPER,15,cap)+path(byW.filter(r=>r.w===20).map(r=>r.d).join(""),"",PAPER,19,cap)+path(roads.hwy.d,"",PAPER,29,cap)+path(roads.hwy.d,"",RED,3.4,'stroke-dasharray="20 15"');
const RAILS=[rail,millspur,wreck],tracks=path(RAILS.map(r=>r.d).join(""),"",INK,17,'stroke-dasharray="4 8"')+path(RAILS.map(r=>r.d).join(""),"",INK,9)+path(RAILS.map(r=>r.d).join(""),"",MEAD,4.4)+path(RAILS.map(r=>r.d).join(""),"",INK,4.6,'stroke-dasharray="4 8"');
const bridge=([p,a],w,len)=>`<g transform="translate(${pt(p)}) rotate(${f(a*180/Math.PI)})">${[-1,1].map(s=>path(`M${-len/2-5} ${s*(w/2+9)}L${-len/2+5} ${s*(w/2+3)}H${len/2-5}L${len/2+5} ${s*(w/2+9)}`,"",INK,5,cap)+path(`M${-len/2+6} ${s*(w/2+3)}H${len/2-6}`,"",PAPER,1.6,'stroke-dasharray="3 5"')).join("")}</g>`;
let nb=0,nx=0;const bridges=RL.flatMap(r=>[[river,38],[lower,42],[stream,18]].flatMap(([l,w])=>cross(r.line,l.line).map(x=>{nb++;return bridge(x,r.w,w+18)}))).join("");
const gates=RL.flatMap(r=>RAILS.flatMap(l=>cross(r.line,l.line))).map(([p,a])=>{nx++;const n=[-Math.sin(a)*24+Math.cos(a)*16,Math.cos(a)*24+Math.sin(a)*16],q=n[1]>0?[-n[0],-n[1]]:n;return`<g transform="translate(${pt([p[0]+q[0],p[1]+q[1]+6])})">${path("M0 0v-20","",INK,3)+path("M-7-25l14 10M7-25l-14 10","",INK,6.5,cap)+path("M-7-25l14 10M7-25l-14 10","",PAPER,3,cap)}</g>`}).join("");

/* ---------- lettering ---------- */
const ids=[],say=(t,x,y,s,c,o={})=>`<text x="${x}" y="${y}" font-size="${s}" fill="${c}"${o.halo?` stroke="${o.halo}" stroke-width="${o.hw||6}" paint-order="stroke" stroke-linejoin="round"`:""}${o.ls?` letter-spacing="${o.ls}"`:""}${o.w?` font-weight="${o.w}"`:""}${o.rot?` transform="rotate(${o.rot} ${x} ${y})"`:""} text-anchor="middle">${t}</text>`;
const along=(t,P,s,c,o={})=>{const id="mp"+ids.length;ids.push(`<path id="${id}" d="${curve(P).d}"/>`);return`<text font-size="${s}" fill="${c}"${o.halo?` stroke="${o.halo}" stroke-width="${o.hw||6}" paint-order="stroke" stroke-linejoin="round"`:""} letter-spacing="${o.ls||0}" text-anchor="middle"><textPath href="#${id}" startOffset="50%">${t}</textPath></text>`};
const land=along("Black Lake",[[1080,150],[1240,134],[1400,150]],50,PAPER,{ls:3})+
 along("White Tail Mountain",[[215,432],[400,410],[590,428]],27,PAPER,{halo:INK,hw:9,ls:1})+along("Blue Pine Mountain",[[1400,738],[1528,724],[1672,740]],22,PAPER,{halo:INK,hw:9,ls:1})+say("Sparkwood Mountain",2000,592,19,PAPER,{halo:INK,hw:8})+
 say("White Tail Falls",236,640,23,INK,{halo:WOOD})+say("The Flats",645,1172,34,"#5c7566",{ls:3})+say("Low Town",1562,1722,20,"#5c7566",{ls:1})+along("Ghostwood National Forest",[[1990,1100],[2180,1088],[2366,1100]],24,INK,{halo:WOOD,ls:1})+
 say("Canada",830,238,24,INK,{ls:5,halo:LAND,rot:3})+say("United States",840,302,20,INK,{ls:3,halo:LAND,rot:3})+say("Canada",2300,262,24,INK,{ls:5,halo:WOOD,rot:-1})+say("United States",2262,318,20,INK,{ls:3,halo:WOOD,rot:-1})+say("Unguin’s Field",330,1735,20,INK,{halo:WOOD});
const border=path("M-10 236L150 246M560 252L1014 268M1700 292L2410 282","",INK,5,'stroke-dasharray="26 12 5 12"')+path("M1050 272L1580 288","",PAPER,4,'stroke-dasharray="26 12 5 12"');
const ST=[["Falls Avenue","falls",[540,1115],[740,1112]],["Falls Avenue","falls",[1640,1110],[1735,1110]],["Frost Avenue","frost",[330,922],[490,914]],["Church Lane","church",[530,1014],[740,1009]],["Tony Avenue","tony",[310,1219],[490,1213]],["Moon Valley Road","moon",[530,1304],[720,1300]],["Sparkwood Road","sparkS",[640,1780],[715,1450]],["Sparkwood Road","sparkN",[1130,600],[1400,485]],["Sparkwood Road","sparkS",[790,800],[1010,672]],["Great Northern Highway","inn",[625,620],[790,778]],["Steeplejack Road","steeple",[295,1210],[300,1030]],["Lakeside Drive","lakeside",[510,1290],[510,1130]],["Pine Terrace","pine",[902,1100],[892,920]],["Owl Street","owl",[380,1568],[500,1360]],["Snow Street","snow",[1330,1108],[1330,1002],12],["Milford Place","milford",[1520,880],[1620,880]],["Maple Avenue","maple",[1640,1000],[1735,1000]],["Old Mill Road","main",[1510,1300],[1620,1300]],["Josh Alley","josh",[1500,1108],[1500,1002],12],["Douglas Street","douglas",[1628,1108],[1628,1002],12],["Lenhoff Avenue","lenhoff",[1740,1108],[1740,1002],12],["Pinewood Court","pinewood",[1850,1108],[1850,1002],12],["Highway J","j",[1980,864],[2190,808]],["Deepwoods Avenue","deep",[1900,1308],[2130,1384]],["Lynch Road","lynch",[1320,1500],[1322,1350]],["Tanner Road","tanner",[1440,1515],[1610,1420]],["Main Street","main",[1066,1300],[1216,1300]]];
const names=ST.map(([t,id,a,b,z=13.5])=>{const L=roads[id].line,i=q=>{let k=0,m=1e9;L.forEach((p,j)=>{const d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(d<m){m=d;k=j}});return k};let[m,n]=[i(a),i(b)],s=m<n?L.slice(m,n+1):L.slice(n,m+1).reverse();s=s.filter((_,k)=>k%4===0||k===s.length-1);if(z===12)s=[a,b];return along(t,s.map(p=>[p[0]+0,p[1]]),z,INK,{halo:PAPER,hw:5,ls:.2}).replace("<textPath",'<textPath dominant-baseline="central"')}).join("");
const shield=(x,y)=>`<g data-keep="" transform="translate(${x} ${y})">${path("M-17-18q8 5 17 0q9 5 17 0q5 10 2 20q-4 13-19 19q-15-6-19-19q-3-10 2-20z",PAPER,INK,4)}<text y="8" font-size="20" font-weight="600" text-anchor="middle" fill="${INK}">21</text></g>`;

/* ---------- landmarks that are always there ---------- */
const cliff=()=>{const L=[[330,606],[352,572],[372,566],[388,538],[412,534],[430,510],[446,508]],Q=[[504,506],[522,520],[548,516],[566,540],[584,548],[592,590],[570,622],[530,640],[508,662]],top=[...L,[452,524],[498,524],...Q,[440,664],[408,646],[372,640]];
  const o=[],fall=[];for(const[x,y,l]of[[352,584,34],[368,576,44],[386,556,60],[400,548,40],[414,544,80],[428,526,60],[436,590,50],[520,532,60],[534,528,90],[548,532,50],[562,552,56],[574,560,40],[524,606,34],[584,566,24],[396,606,30],[552,592,30]])o.push(wedge([x,y],[x-R(3,8),y+l],R(4,6)));
  for(let i=0;i<9;i++)fall.push(wedge([455+i*5,518+R(-4,10)],[453+i*5.4,648+R(-10,8)],4.6));
  return path(poly(top),INK,WOOD,5,'paint-order="stroke" stroke-linejoin="round"')+path("M448 500Q474 512 502 500L504 660H444z",WATER)+path(o.join(""),"#b9cdb8")+path(fall.join(""),PAPER)+Array.from({length:10},(_,i)=>`<circle cx="${f(440+i*7.6)}" cy="${f(656+R(-5,5))}" r="${f(R(5,9))}" fill="${PAPER}"/>`).join("")};
const welcome=`<g data-keep="" transform="translate(795 1735)">${path("M-54 0v-60M54 0v-60","",INK,9)}<rect x="-74" y="-118" width="148" height="82" rx="3" fill="${RED}" stroke="${INK}" stroke-width="4"/>${path("M-66-66l26-40 17 24 12-13 15 13 18-28 20 27 10-9 14 26z",INK)+path("M-40-106l-9 14 8-3 5 5 6-4zM22-110l-8 13 7-2 5 5 6-5z",PAPER)}<text y="-52" font-size="12" textLength="130" lengthAdjust="spacingAndGlyphs" font-weight="600" fill="${PAPER}" text-anchor="middle">Welcome to Twin Peaks</text><text y="-41" font-size="8.500" fill="${PAPER}" text-anchor="middle">Population 51,201</text></g>`;
const compass=`<g transform="translate(175 1010)"><circle r="56" fill="${MEAD}" stroke="${INK}" stroke-width="3"/>${[45,135,225,315].map(a=>path("M0-46L8-8 0 0z",INK,"","",`transform="rotate(${a})"`)+path("M0-46L-8-8 0 0z",PAPER,INK,1.2,`transform="rotate(${a})"`)).join("")+[0,90,180,270].map(a=>path("M0-74L12-12 0 0z",INK,"","",`transform="rotate(${a})"`)+path("M0-74L-12-12 0 0z",a?PAPER:RED,INK,1.6,`transform="rotate(${a})"`)).join("")}<circle r="6" fill="${PAPER}" stroke="${INK}" stroke-width="2.500"/><text y="-82" font-size="24" font-weight="600" text-anchor="middle" fill="${INK}">N</text></g>`;
const field=`<g transform="translate(330 1690) rotate(-14)"><rect x="-78" y="-34" width="156" height="26" rx="3" fill="${PAPER}" stroke="${INK}" stroke-width="3.500"/>${path("M-64-21H64","",INK,2.5,'stroke-dasharray="13 9"')}${path("M-50-52l22-3 6-12h5l-1 11 17-2v5l-17 1 3 9h-5l-8-7-22 1z",RED,INK,1.8)}</g>`;
const park=path(curve([[1035,1128],[1092,1124],[1112,1136],[1098,1176],[1085,1192],[1035,1192],[1028,1160]],1).d,"#7f9f86",INK,2);

/* ---------- pictures of the places: base centre at 0,0 ---------- */
const S=INK,rc=(x,y,w,h,c=RED,s=2.4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"${s?` stroke="${INK}" stroke-width="${s}"`:""}/>`,P=(d,c=RED,s=2.4)=>path(d,c,s?INK:"",s,s?'stroke-linejoin="round"':""),win=(L,w=7,h=9)=>path(L.map(([x,y])=>`M${x} ${y}h${w}v${h}h-${w}z`).join(""),PAPER,INK,1.4),ln=(d,c=INK,w=2)=>path(d,"",c,w,cap),ci=(x,y,r,c,s=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"${s?` stroke="${INK}" stroke-width="${s}"`:""}/>`,tx=(t,x,y,s,c=PAPER)=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="600" text-anchor="middle" fill="${c}">${t}</text>`,smoke=(x,y)=>ln(`M${x} ${y}c-7-7 7-10 1-18s4-9 9-12`,INK,3.4)+ln(`M${x} ${y}c-7-7 7-10 1-18s4-9 9-12`,PAPER,1.2);
const logs=(x,y,w,h,n)=>rc(x,y,w,h)+ln(Array.from({length:n-1},(_,i)=>`M${x} ${f(y+h*(i+1)/n)}h${w}`).join(""),INK,1.3);
const PIC={
northern:P("M-72 0v-34h144v34z")+rc(-46,-102,10,50)+rc(26,-108,10,54)+P("M-80-32l22-26h116l22 26z",INK)+P("M-38 0v-52l24-34 24 34v52z")+P("M-46-48l32-46 32 46h-9l-23-32-23 32z",INK)+P("M30 0v-44l17-24 17 24v44z")+P("M24-40l23-34 23 34h-8l-15-21-15 21z",INK)+ln("M-68-42h20M20-42h8","#6f8f80",1.6)+win([[-64,-24],[-52,-24],[14,-24],[-28,-46],[-18,-46],[-8,-46],[38,-38],[50,-38]],7,11)+win([[-28,-26],[-8,-26],[38,-20],[50,-20]],7,11)+P("M-19 0v-19h10V0z",PAPER,1.6),
mill:rc(38,-92,11,60)+P("M36-96h15v8H36z",INK)+smoke(43,-98)+rc(-72,-36,104,36)+P("M-76-34l26-22v22l26-22v22l26-22v22l30-24v24z",INK)+rc(24,-46,46,46)+P("M18-44l29-20 29 20z",INK)+win([[-64,-24],[-50,-24],[-36,-24],[-22,-24],[-8,-24],[6,-24]],8,9)+ci(47,-22,13,PAPER)+ln("M47-35v26M34-22h26M38-31l18 18M56-31l-18 18",INK,1.6)+ci(47,-22,3.5,RED)+[[-66,-5],[-55,-5],[-44,-5],[-60,-14],[-49,-14]].map(a=>ci(a[0],a[1],5.5,PAPER,1.8)).join(""),
bluepine:rc(26,-76,13,50,PAPER)+ln("M26-64h13M26-52h13M32-76v12M32-52v12",INK,1.2)+logs(-48,-32,96,32,5)+P("M-56-30l20-28h72l20 28z",INK)+P("M-30 0v-34l18-22 18 22V0z")+P("M-37-32l25-32 25 32h-8l-17-21-17 21z",INK)+win([[-22,-36],[-10,-36],[16,-22],[30,-22],[-42,-22]],8,10)+P("M-17 0v-18h10V0z",PAPER,1.6),
station:rc(-46,-32,92,32)+rc(-49,-38,98,8,INK)+ln("M34-38v-24",INK,2.4)+P("M34-62l14 4-14 5z",RED,1.6)+rc(-15,-46,30,46)+rc(-18,-51,36,7,INK)+P("M0-41l2.900 6 6.600.8-4.900 4.500 1.300 6.500L0-26.500l-5.900 3.300 1.300-6.500-4.900-4.500 6.600-.8z",PAPER,1)+P("M-6 0v-17H6V0z",PAPER,1.6)+win([[-40,-24],[-28,-24],[20,-24],[32,-24]],8,10),
rr:rc(-43,-28,86,28)+rc(-46,-34,92,7,INK)+rc(-38,-22,54,13,PAPER,1.6)+ln("M-25-22v13M-11-22v13M3-22v13",INK,1.4)+rc(23,-22,12,22,PAPER,1.6)+ln("M-43-4h62",PAPER,1.6)+ln("M-8-34v-6M8-34v-6",INK,3)+`<rect x="-24" y="-62" width="48" height="24" rx="12" fill="${RED}" stroke="${INK}" stroke-width="2.400"/>`+tx("RR",0,-43.500,19),
hospital:rc(-44,-44,88,44)+rc(-47,-49,94,7,INK)+rc(-15,-62,30,62)+rc(-18,-67,36,7,INK)+P("M-4-55h8v7h7v8H4v7h-8v-7h-7v-8h7z",PAPER,1.2)+win([[-38,-37],[-27,-37],[20,-37],[31,-37],[-38,-20],[-27,-20],[20,-20],[31,-20]],7,10)+P("M-8 0v-16H8V0zM0 0v-16",PAPER,1.6),
school:rc(-60,-38,120,38)+rc(-63,-44,126,7,INK)+P("M-20 0v-50l20-15 20 15V0z")+P("M-27-48L0-70l27 22h-8L0-63l-19 15z",INK)+ln("M0-68v-14",INK,2.4)+P("M0-82l15 4L0-73z",RED,1.4)+ci(0,-44,8,PAPER)+ln("M0-49v5l4 2",INK,1.6)+win([[-55,-30],[-44,-30],[-33,-30],[26,-30],[37,-30],[48,-30],[-55,-15],[-44,-15],[-33,-15],[26,-15],[37,-15],[48,-15]],7,9)+P("M-9 0v-20H9V0zM0 0v-20",PAPER,1.6)+win([[-17,-30]],0,0),
palmer:rc(24,-78,9,26)+rc(-40,-36,80,36)+P("M-45-34l14-24h62l14 24z",INK)+P("M-30-34v-14l12-13 12 13v14zM6-34v-14l12-13 12 13v14z",PAPER,2)+P("M-35-47l17-19 17 19h-6l-11-12-11 12zM1-47l17-19 17 19h-6l-11-12-11 12z",INK,1)+win([[-22,-46],[14,-46]],8,9)+rc(-42,-20,84,4,PAPER,1.4)+ln("M-37-16v16M-14-16v16M14-16v16M37-16v16",INK,2)+P("M-6 0v-16H6V0z",PAPER,1.6)+win([[-30,-13],[22,-13]],8,9)+win([[-32,-31],[-4,-31],[24,-31]],8,7),
roadhouse:P("M-38 0v-32L0-66l38 34V0z")+P("M-46-26L0-72l46 46h-11L0-60l-35 34z",INK)+rc(-25,-37,50,13,INK,0)+tx("Roadhouse",0,-27,9.500)+ln("M-30 0v-24M-20 0v-20M20 0v-20M30 0v-24",INK,1.4)+P("M-13 0v-19h26V0zM0 0v-19",PAPER,1.6)+ci(0,-47,4.500,"#ffd98a",1.6)+ln("M0-55v2M-8-51l2 1.500M8-51l-2 1.500",PAPER,1.6),
gasfarm:rc(-50,-26,46,26)+rc(-53,-32,52,7,INK)+win([[-44,-20],[-32,-20]],9,9)+P("M-18 0v-20h9V0z",PAPER,1.6)+rc(0,-38,52,8,INK)+ln("M6-30V0M46-30V0",INK,3)+`<g transform="translate(18 0)">`+rc(-6,-20,12,20)+rc(-4,-17,8,6,PAPER,1.2)+"</g>"+`<g transform="translate(34 0)">`+rc(-6,-20,12,20)+rc(-4,-17,8,6,PAPER,1.2)+"</g>"+ln("M-26-32v-10",INK,3)+ci(-26,-54,14,PAPER)+tx("Ed",-26,-49,14,RED),
johnson:rc(-42,-26,54,26)+P("M-47-24l12-21h24v21z",INK)+ln("M-10-45l14 21M-4-45H-11M2-24l-12-21M-10-24v-21M-4-24v-13M4-24l8 0",INK,2.4)+win([[-35,-19]],9,9)+P("M-19 0v-17h9V0z",PAPER,1.6)+P("M-6-22h14v14H-6z",PAPER,1.4)+ln("M-6-22l14 14M8-22L-6-8",INK,1)+P("M18-6v-20h12v-6h9l6 11v15z")+rc(33,-28,7,7,PAPER,1.2)+ci(24,-4,4.5,INK,0)+ci(39,-4,4.5,INK,0),
traincarp:rc(-45,-42,90,32)+P("M-48-42q48-10 96 0v4h-96z",INK)+ln("M-33-38v28M-21-38v28M33-38v28M21-38v28",INK,1.2)+P("M-13-37h15v27h-15z",INK,1.4)+P("M2-37h13v27H2z",PAPER,1.6)+ln("M2-37l13 27M15-37L2-10",INK,1.4)+rc(-48,-11,96,4,INK,0)+[-34,-21,21,34].map(x=>ci(x,-5,5.5,INK,0)+ci(x,-5,2,PAPER,0)).join(""),
sparkwood:'<g transform="scale(-1 1)">'+ln("M18 0v-84M18-82h-34",INK,5)+rc(-24,-78,17,42,RED)+ci(-15.500,-70,5,"#ff8f73",1.6)+ci(-15.500,-57,5,INK,1.6)+ci(-15.500,-44,5,INK,1.6)+ln("M-15.500-82v4",INK,2.4)+'</g>',
store:rc(-44,-66,88,66)+rc(-47,-72,94,7,INK)+rc(-32,-84,64,15,PAPER)+tx("Horne’s",0,-72.500,12.500,RED)+win([[-38,-58],[-25,-58],[-12,-58],[4,-58],[17,-58],[30,-58],[-38,-41],[-25,-41],[-12,-41],[4,-41],[17,-41],[30,-41]],8,11)+rc(-38,-18,28,14,PAPER,1.6)+rc(10,-18,28,14,PAPER,1.6)+P("M-7 0v-18H7V0zM0 0v-18",PAPER,1.6)+P("M-42-26h84l4 7h-92z",INK,0)+ln("M-30-26l-2 7M-14-26l-1 7M14-26l1 7M30-26l2 7",PAPER,2),
jacks:logs(-40,-30,84,30,5)+P("M-47-28l16-26h66l16 26z",INK)+P("M-10 0v-32l14-17 14 17V0z")+P("M-17-30L4-55l21 25h-8L4-46-9-30z",INK)+P("M-2 0v-19H10V0z",PAPER,1.6)+win([[-33,-21],[-21,-21],[24,-21],[35,-21]],7,9)+ln("M-46 0v-50",INK,3.4)+`<g transform="translate(-42 -62) rotate(-8)"><rect x="-10" y="-14" width="20" height="28" rx="2" fill="${PAPER}" stroke="${INK}" stroke-width="2"/>${P("M0-8l6 8-6 8-6-8z",RED,0)}</g>`,
bookhouse:logs(-38,-28,76,28,5)+P("M-46-26L-24-48h48l22 22z",INK)+P("M-5 0v-18H5V0z",PAPER,1.6)+win([[-30,-20],[-18,-20],[12,-20],[24,-20]],8,9)+P("M0-46c-5-4-11-5-17-3v-13c6-2 12-1 17 3 5-4 11-5 17-3v13c-6-2-12-1-17 3zM0-46v-13",PAPER,2),
cemetery:ln("M30 0v-32",INK,5)+P("M30-62c-20 0-20 16-12 22 4 8 20 8 24 0 9-6 8-22-12-22z",INK,0)+path("M20-52l-4 8M30-54l-3 9M38-50l-1 8","","#b9cdb8",2,cap)+P("M-44 0v-24q9-15 18 0V0z")+P("M-20 0v-32q10-15 20 0V0z")+ln("M10 0v-27M3-19h14",INK,6)+ln("M10-1v-25M4-19h12",PAPER,2.4)+ln("M-39-18h8M-35-22v9M-15-26h10M-10-31v10",PAPER,2)+ln("M-48 0h96",INK,2.4),
motel:rc(-34,-24,90,24)+P("M-40-22l8-13h84l8 13z",INK)+[-28,-8,12,32].map(x=>P(`M${x} 0v-16h7V0z`,PAPER,1.4)+win([[x+9,-15]],7,7)).join("")+ln("M-48 0v-44",INK,4)+rc(-58,-70,36,28)+tx("Timber",-40,-59,8.500)+tx("Falls",-40,-49.500,8.500)+P("M-40-72l10-6v-2l-10 4-10-4v2z",INK,0),
loghouse:logs(-30,-26,58,26,4)+P("M-37-24L-16-44h30l21 20z",INK)+rc(8,-56,8,16)+smoke(12,-57)+P("M-6 0v-17H4V0z",PAPER,1.6)+win([[-24,-18],[11,-18]],8,8)+[[32,-4],[40,-4],[36,-11]].map(a=>ci(a[0],a[1],4.6,PAPER,1.8)).join(""),
cabinp:logs(-34,-28,68,28,4)+P("M-42-26l18-22h48l18 22z",INK)+rc(14,-60,9,17)+P("M-24-21h16v14h-16z",PAPER,1.6)+P("M-24-21h6q0 9-6 14zM-8-21h-6q0 9 6 14z",RED,1)+P("M2 0v-19h11V0z",PAPER,1.6)+win([[20,-20]],8,9),
park:P("M-32 0v-6h64v6z",PAPER)+ln("M-26-6v-28M-13-6v-28M13-6v-28M26-6v-28",INK,3)+ln("M-26-17h13M13-17h13M-26-11h13M13-11h13",INK,1.6)+P("M-34-32Q-14-40 0-58q14 18 34 26z")+ln("M0-58q-5 14-14 26M0-58q5 14 14 26",INK,1.4)+ci(0,-61,3.5,INK,0),
haroldhouse:rc(-44,-30,48,30)+P("M-50-28l30-24 30 24z",INK)+P("M-31 0v-18h10V0z",PAPER,1.6)+win([[-14,-21]],10,10)+P("M8 0v-24q18-18 36 0V0z",PAPER,2)+ln("M17 0v-30M26 0v-33M35 0v-30M8-12h36M8-23h36",INK,1.2)+ln("M13-2q3-8 6-3M29-2q3-8 6-3",RED,2.4),
lakehouse:P("M-28-6L0-60 28-6z")+P("M-34 0L0-64 34 0h-8L0-50-26 0z",INK)+rc(-30,-7,60,5,PAPER,1.6)+win([[-9,-34],[1,-34]],8,10)+P("M-5-7v-13H5v13z",PAPER,1.6)+ln("M-24 0v-3M24 0v-3",INK,3),
deaddog:rc(-54,-30,44,30)+P("M-59-28l27-20 27 20z",INK)+P("M-37 0v-17h10V0z",PAPER,1.6)+win([[-50,-21],[-23,-21]],8,9)+P("M4 0v-34l10-16h22l10 16V0z")+P("M-1-32l12-23h28l12 23h-7L35-49H15L6-32z",INK)+P("M14 0v-23h22V0zM14-23L36 0M36-23L14 0",PAPER,1.6)+ln("M56 0v-24",INK,3)+rc(50,-34,13,12,PAPER,1.6),
earlecabin:`<g transform="rotate(-3)">`+logs(-32,-25,64,25,4)+P("M-40-23l14-20 50 3 16 17z",INK)+P("M-7 0v-17H4V0z",PAPER,1.6)+win([[-25,-18],[13,-18]],9,8)+ln("M-26-19l11 10M12-10l11-9",INK,1.6)+"</g>"+rc(14,-52,8,13),
owlcave:P("M-48 0l6-24 10-8 6-18 16-10 16 4 14 0 10 16 10 6 10 34z",INK)+path([[-34,-24,-38,-8],[-22,-44,-28,-30],[-8,-54,-14,-44],[22,-46,28,-32],[34,-28,38,-12],[12,-56,18,-48]].map(a=>wedge([a[0],a[1]],[a[2],a[3]],4)).join(""),PAPER)+P("M-19 0q-3-34 19-36Q22-34 19 0z",RED,0)+P("M-13 0q-2-26 13-28Q15-26 13 0z",INK,0)+path("M0-23l6 6-6 6-6-6zM6-17l6-5M-6-17l-6-5","",PAPER,1.8,cap),
grove:Array.from({length:12},(_,i)=>{const a=(i+.5)/12*Math.PI*2-Math.PI/2;return[Math.cos(a)*56,-26+Math.sin(a)*24]}).sort((a,b)=>a[1]-b[1]).map(([x,y],i)=>{const d=`M${f(x)} ${f(y)}v-17l-7-13m7 13l7-14m-7 10l-1-17m-5 9l-6-2m18-1l5-5`;return(i===6?`<ellipse cx="0" cy="-26" rx="27" ry="10" fill="${INK}" stroke="${PAPER}" stroke-width="3.500"/><ellipse cx="0" cy="-26" rx="16" ry="4.500" fill="${RED}"/>`:"")+ln(d,INK,6)+ln(d,PAPER,2.4)}).join(""),
bank:rc(-40,-36,80,36)+P("M-46-34L0-60l46 26z")+P("M-49-34h98v6h-98z",INK)+[-34,-20,12,26].map(x=>rc(x,-28,8,25,PAPER,1.6)).join("")+P("M-7-3v-22H7v22zM0-3v-22",PAPER,1.6)+rc(-46,-4,92,4,INK,0)+tx("$",0,-39.500,15),
powerglory:rc(-42,-28,84,28)+P("M-48-26l6-13h84l6 13z",INK)+win([[-36,-19],[-22,-19],[18,-19],[31,-19]],8,8)+P("M-8 0v-19H6V0z",PAPER,1.6)+rc(-26,-62,52,20)+tx("Beer",6,-47.500,12.500)+P("M-21-46v-7l1.500-3v-3h3v3l1.500 3v7z",PAPER,1)+ln("M-16-42v4M16-42v4",INK,3),
deermeadow:`<rect x="-54" y="-36" width="74" height="28" rx="9" fill="${RED}" stroke="${INK}" stroke-width="2.400"/>`+ln("M-53-20h72",PAPER,2.4)+win([[-45,-31],[-32,-31],[4,-31]],9,8)+P("M-15-8v-22h11v22z",PAPER,1.6)+ci(-32,-5,5,INK,0)+ci(-18,-5,5,INK,0)+ln("M20-9h9M37 0v-50",INK,3.4)+P("M26-52h24l7 7-7 7H26z",PAPER,2)+tx("Deer Meadow",40,-43,4.600,INK)};
const parts={};for(const p of PLACES){const d=drives[p[0]];if(!PIC[p[0]])throw Error("no picture for "+p[0]);parts[p[0]]=[d?d.trail?path(d.d,"",INK,6,'stroke-dasharray="1 11" stroke-linecap="round"'):path(d.d,"",INK,14,cap)+path(d.d,"",PAPER,9,cap):"",`<g transform="translate(${p[3]} ${p[4]})">${PIC[p[0]]}</g>`]}

/* ---------- the cave drawing, over the same ground ---------- */
seed=40;const CH="#e9e4d6",wob=(P,k=5,z)=>curve(P.map(p=>[p[0]+R(-k,k),p[1]+R(-k,k)]),z).d,scr=(d,w=6)=>path(d,"",CH,w,cap),thin=L=>L.filter((_,i)=>i%5===0||i===L.length-1);
const spiral=(x,y,r,n)=>wob(Array.from({length:n*9},(_,i)=>{const a=i/9*Math.PI*2;return[x+Math.cos(a)*r*i/(n*9),y+Math.sin(a)*r*i/(n*9)]}),1.6),ring=(x,y,r,k=3,q=1)=>wob(Array.from({length:14},(_,i)=>[x+Math.cos(i/7*Math.PI)*r,y+Math.sin(i/7*Math.PI)*r*q]),k,1);
const glyph=(x,y,d)=>scr(ring(x,y,25,1.5),4.5)+`<g transform="translate(${x} ${y})">${scr(d,4)}</g>`;
const man=(x,y,s,arms)=>`<g transform="translate(${x} ${y}) scale(${s})">${scr(wob([[-22,-250],[22,-250],[26,-205],[-26,-205]],3,1),6)+scr(wob([[-24,-200],[-62,-180],[-56,-90],[-30,-40],[30,-40],[56,-90],[62,-180],[24,-200]],4,1),6)+scr([-165,-145,-125,-105,-85,-65].map((v,i)=>`M${-46+i*3} ${v}q46 ${i%2?8:-8} ${92-i*6} 0`).join(""),5)+scr("M-24-40L-30 40l-14 6M24-40L30 40l14 6",6)+scr(arms?"M-60-175L-110-130-128-150M60-175L110-130 128-150":"M-62-178L-84-90-78-20M62-178L84-90 78-20",6)}</g>`;
const twin=(x,y,xl,xr,by)=>scr(wob([[xl,by],[(xl*2+x)/3,(by*2+y)/3],[(xl+x*2)/3,(by+y*2)/3],[x,y],[(xr+x*2)/3,(by+y*2)/3],[(xr*2+x)/3,(by*2+y)/3],[xr,by]],8),7)+scr(`M${x-46} ${y+95}l16-15 15 15 16-15 15 15 16-15 14 15`,5)+scr(spiral(x,y+(by-y)*.62,(by-y)*.2,3),6);
const cave=`<rect width="${W}" height="${H}" fill="#0b0c0b"/>`+Array.from({length:70},()=>path(wob([[0,0],[R(40,160),R(-30,30)],[R(160,320),R(-60,60)]],10),"","#1b1d1a",R(2,9),`transform="translate(${f(R(0,W))} ${f(R(0,H))}) rotate(${f(R(0,180))})"`)).join("")+
 twin(400,85,150,650,440)+twin(1510,395,1335,1700,752)+scr(wob(thin(river.line),3),6)+scr(wob(thin(lower.line),5),6)+scr(Array.from({length:10},(_,i)=>`M${432+i*9} ${520+R(-6,6)}q${f(R(-5,5))} 60 ${f(R(-3,3))} ${f(130+R(-10,14))}`).join(""),5)+
 scr(wob(thin(lake.line).filter(p=>p[1]>-20),5),6)+scr(Array.from({length:7},(_,i)=>`M${1090+i*76} 210l26-54 26 54`).join(""),6)+scr("M1070 225q290 60 560 0",6)+Array.from({length:7},(_,i)=>`<circle cx="${1116+i*76}" cy="140" r="9" fill="${CH}"/>`).join("")+scr(Array.from({length:7},(_,i)=>`M${1116+i*76+(i-3)*5} 108l${(i-3)*6}-46m${(i-3)*2}-18l${(i-3)*4}-30`).join(""),6)+
 scr(wob([[1180,440],[1130,560],[1180,700],[1120,860],[1190,1010],[1110,1180],[1030,1330],[980,1500],[900,1640],[930,1840]],14),6)+scr(wob([[-20,1420],[180,1400],[420,1440],[700,1380],[960,1500],[1250,1420],[1600,1450],[1900,1380],[2150,1440],[2420,1390]],18),6)+scr(wob([[1700,752],[1800,860],[1770,980],[1900,1080],[1960,1230],[1900,1380]],14),6)+scr(wob([[1880,-20],[1850,130],[1960,260],[1900,420],[2020,560],[1960,700],[1800,860]],16),6)+
 scr("M90 1230"+"q36-46 72 0t72 0".repeat(5),6)+Array.from({length:10},(_,i)=>`<circle cx="${126+i*72}" cy="${1262+R(-5,5)}" r="6" fill="${CH}"/>`).join("")+
 man(250,1150,1.05)+man(470,1150,.52,1)+`<path d="${ring(110,900,46,.8)}" fill="${CH}"/>`+scr(ring(110,900,64,3),5)+
 scr(ring(2190,190,62,2),6)+scr(Array.from({length:10},(_,i)=>{const a=i/5*Math.PI;return`M${f(2190+Math.cos(a)*78)} ${f(190+Math.sin(a)*78)}L${f(2190+Math.cos(a)*122)} ${f(190+Math.sin(a)*122)}`}).join(""),6)+
 scr(ring(2262,930,96,3,.72),6)+scr(Array.from({length:12},(_,i)=>{const a=(i+.5)/6*Math.PI,x=f(2262+Math.cos(a)*112),y=f(925+Math.sin(a)*82);return`M${x} ${y}v-62m-15 26l15-13 15 13m-26-19l11-11 11 11`}).join(""),4.5)+
 scr(wob([[760,760],[720,690],[755,640],[750,590],[790,640],[800,560],[835,630],[862,600],[862,680],[840,760]],4),6)+scr(wob([[785,755],[775,710],[800,665],[825,715],[815,755]],3),5)+
 scr("M1700 1640L1560 1500 1420 1640 1560 1780zM1700 1640l170-120M1420 1640l-170-120M1870 1520l60 40M1250 1520l-60 40",9)+scr(ring(1560,1640,46,2),6)+scr("M1640 1700v70M1610 1730v50M1510 1730v50M1480 1700v70",5)+
 [[640,560,"M-10 8L0-10 10 8zM0-10v20"],[960,380,"M-9-9L9 9M9-9L-9 9"],[1010,1000,"M-10 0h20M0-10v20M-10-10h20"],[1560,900,"M0-11v22M-9 2l9 9 9-9"],[2020,1180,"M-10-8q10 20 20 0M0 2v10"],[640,1560,"M-9 9V-9L9 9V-9"],[2080,1620,"M0-11a6 6 0 1 0 .1 0M0 1v11"],[1760,300,"M-10 6h20M-6-2h12M-2-10h4"]].map(g=>glyph(...g)).join("")+scr("M1955 702q-4-58 30-60q34 2 30 60zM1974 702q-2-30 11-32q13 2 11 32",5)+scr("M200 640l60-14M260 626l-16 24M1980 940l40-26v30M560 1700l44-30v30M2180 1500h70M2180 1490v20",5);

/* ---------- report and write ---------- */
if(problems.length){console.log(problems.join("\n"));if(!process.argv.includes("--draft"))process.exit(1)}
const frame=`<path d="M0 0H${W}V${H}H0zM27 27V${H-27}H${W-27}V27z" fill="${PAPER}" fill-rule="evenodd"/><rect x="27" y="27" width="${W-54}" height="${H-54}" fill="none" stroke="${INK}" stroke-width="4"/>`;
const lower2=ground+path(nicks.join(""),"#6f8f7c")+path(river.d+lower.d,"",INK,44,cap)+path(river.d+lower.d,"",WATER,36,cap)+path(flow(river,4,10)+flow(lower,4,11),"#9fc0bd")+path(lake.d,WATER,INK,7)+path(waves.join(""),"#cfdccd")+path(stream.d,"",INK,15,cap)+path(stream.d,"",WATER,9,cap)+pearls.map(l=>`<ellipse cx="${l[0]}" cy="${l[1]}" rx="${l[2]}" ry="${l[3]}" fill="${WATER}" stroke="${INK}" stroke-width="5"/>${path(`M${l[0]-14} ${l[1]}q7-6 14 0t14 0`,"","#cfdccd",2.6,cap)}`).join("")+border+peaks+cliff()+hills+park+field;
const tidy=s=>s.replace(/(\.\d)00\b/g,"$1");
const layers={under:tidy(lower2),roads:tidy(streets+bridges+tracks+gates),over:tidy(`<g class="homes">${houses}</g>`+forest+welcome+compass),text:tidy(land+[[948,215],[1118,820],[1008,1410]].map(a=>shield(...a)).join("")+`<g class="names">${names}</g>`+frame),cave:tidy(cave),defs:ids.join(""),parts:Object.fromEntries(Object.entries(parts).map(([k,v])=>[k,v.map(tidy)]))};
fs.writeFileSync(new URL("map.js",root),"/* Written by tools/map.mjs. Change that file, not this one. */\nconst MAPART="+JSON.stringify(layers)+";\n");
console.log(`map.js ${Math.round(fs.statSync(new URL("map.js",root)).size/1024)} KB: ${RL.length} roads, ${nb} bridges, ${nx} level crossings, ${homes.length} houses, ${trees.length} trees, ${problems.length} problems`);
