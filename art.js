/* Original drawings. Each emblem is a 48x48 SVG fragment: k = ink, r = red, c = cream, g = green, w = wood. */
const K="#16130f",R="#b53a2e",C="#e8dec7",G="#3d6552",W="#83603f",B="#6b8a99",Y="#cfa053";
const p=(d,f,s,w)=>`<path d="${d}" fill="${f||"none"}"${s?` stroke="${s}" stroke-width="${w||1.3}" stroke-linecap="round" stroke-linejoin="round"`:""}/>`,
 c=(x,y,r,f,s)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f||"none"}"${s?` stroke="${s}" stroke-width="1.3"`:""}/>`,
 b=(x,y,w,h,f,r,s)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r||0}" fill="${f||"none"}"${s?` stroke="${s}" stroke-width="1.3"`:""}/>`,
 t=(x,y,s,f,z)=>`<text x="${x}" y="${y}" font-family="Courier Prime,Courier New,monospace" font-weight="700" font-size="${z||14}" text-anchor="middle" fill="${f||K}">${s}</text>`;
const EM={
coffee:b(10,18,22,20,C,4)+p("M32 22h4a5 5 0 0 1 0 11h-4","none",C,3)+b(13,20,16,4,K,2)+p("M17 13c-3-4 3-5 0-9M25 13c-3-4 3-5 0-9","none",C),
star:p("M24 5l5.500 12.500 13.500 1.200-10.200 9 3 13.300L24 34l-11.800 7 3-13.300L5 18.700l13.500-1.200z",Y,K)+c(24,24,5,C,K),
feather:p("M38 6C20 8 12 20 13 34c14 0 24-10 25-28z",C,K)+p("M9 42L32 13M17 31l8-1M21 25l8-1","none",K),
tear:p("M24 6c8 12 12 17 12 23a12 12 0 0 1-24 0c0-6 4-11 12-23z",B,K)+p("M18 30a6 6 0 0 0 5 6","none",C),
phone:b(8,24,32,16,R,5,K)+c(24,32,5,C,K)+p("M6 20c0-12 36-12 36 0v3h-9v-4c-5-2-13-2-18 0v4H6z",R,K),
scope:p("M12 42h26M18 38h14","none",K,3)+p("M30 38c9-6 8-18-2-21","none",K,3)+p("M15 9l7-3 8 18-7 3z",C,K)+b(14,30,14,3,K),
steth:p("M12 6v10a9 9 0 0 0 18 0V6M21 25v7a8 8 0 0 0 16 0v-4","none",C,3)+c(37,24,5,R,K),
crown:p("M7 36l-2-21 11 9 8-15 8 15 11-9-2 21z",Y,K)+c(24,29,3,R)+c(14,31,2,C)+c(34,31,2,C),
record:c(24,24,19,K,C)+c(24,24,13,"none","#4a4238")+c(24,24,7,R)+c(24,24,2,C),
eye:p("M4 24c10-15 30-15 40 0-10 15-30 15-40 0z",C,K)+c(24,24,8,G,K)+c(24,24,3.5,K),
glasses:c(14,26,9,C,K)+c(34,26,9,C,K)+p("M23 25q1-2 2 0M5 24l-1-8M43 24l1-8","none",K,3),
rose:p("M24 24v20M24 36c-8 0-10-4-10-7 6 0 9 3 10 7z",G,G,3)+c(24,16,11,R,K)+p("M18 15c3-6 12-4 11 2-1 5-9 4-8 0 1-3 5-2 5 0","none",K),
bike:c(11,33,8,"none",C)+c(37,33,8,"none",C)+p("M11 33l9-13h11l6 13M20 20l5 13h-7","none",C,3)+p("M15 18h10M31 20l-2-8h7","none",R,4),
ball:p("M6 34C6 16 20 6 40 8c2 20-8 34-26 34-6 0-8-2-8-8z",W,K)+p("M17 32l15-16M19 25l5 5M24 20l5 5","none",C),
bridge:p("M3 32h42M3 38h42","none",C,3)+p("M5 32L13 14h22l8 18M13 14l8 18 8-18M21 32l14-18","none",R,2.500),
shoe:p("M5 14c5 0 8 2 11 7 5 8 13 11 24 12 3 1 4 5 2 6H25c-7-3-11-9-14-14v14H8z",R,K),
cigar:b(4,24,28,9,W,4,K)+b(26,24,6,9,Y)+b(32,24,7,9,"#c9c0b0",2)+p("M38 19c-4-5 5-6 1-13","none",C),
bread:p("M6 36C4 28 30 4 40 8c6 6-20 34-28 34-4 0-6-2-6-6z",Y,K)+p("M15 27l5 4M22 20l5 4M29 14l4 4","none",K),
arrow:p("M8 40L36 12","none",W,3)+p("M30 8l12-2-2 12z",R,K)+p("M8 40l-3-7M8 40l7 3M12 36l-3-7M12 36l7 3","none",C),
perfume:b(12,20,24,22,"#d99a9a",5,K)+b(19,10,10,9,Y,2,K)+p("M12 31h24v6a5 5 0 0 1-5 5H17a5 5 0 0 1-5-5z",R)+c(35,9,2,C)+c(41,6,2,C)+c(41,13,2,C),
mirror:c(24,17,13,B,Y)+p("M24 31v13M16 44h16","none",Y,4)+p("M17 19l9-9","none",C),
ledger:b(8,6,32,36,G,2,K)+b(12,12,24,9,C)+p("M14 27h20M14 32h20M14 37h12","none",C),
fish:p("M4 24c8-14 24-14 31-2l9-8v20l-9-8C28 38 12 38 4 24z",B,K)+c(13,22,2,K)+p("M22 17c4 4 4 10 0 14","none",K),
pie:p("M4 20h38L30 38H12z",R,K)+p("M3 20c0-7 40-7 40 0z",Y,K)+p("M14 17l3-3M22 16l3-3M30 17l3-3","none",K)+c(17,28,2.500,K)+c(27,30,2.500,K),
apron:p("M16 6h16v10l6 4v22H10V20l6-4z",B,K)+p("M10 27h28","none",C,3)+b(17,30,14,8,C,2)+p("M16 6c0-4 16-4 16 0","none",K),
truck:b(3,12,25,22,C,1,K)+p("M28 18h9l7 8v8H28z",R,K)+p("M32 21h4l4 5h-8z",B)+c(12,36,5,K,C)+c(36,36,5,K,C),
pump:b(10,8,20,34,R,3,K)+b(14,12,12,9,C,1)+p("M30 18h5v15a3 3 0 0 0 6 0V17l-5-5","none",K,3)+p("M6 42h28","none",K,3),
drape:p("M4 8h40","none",Y,4)+p("M7 10h15c0 14-4 20-15 32zM41 10H26c0 14 4 20 15 32z",G,K)+p("M12 12c0 10-1 16-3 24M36 12c0 10 1 16 3 24","none",K),
domino:`<g transform="rotate(18 24 24)">${b(14,4,20,40,C,3,K)}${p("M16 24h16","none",K)}${[[19,9],[24,14],[29,19],[19,29],[24,34],[29,39]].map(a=>c(a[0],a[1],2,K)).join("")}</g>`,
coconut:c(24,26,16,W,K)+c(18,23,2.200,K)+c(28,22,2.200,K)+c(24,29,2.200,K)+p("M14 14l3 4M24 9v5M34 14l-3 4","none",K),
log:p("M10 14h26a8 10 0 0 1 0 20H10z",W,K)+`<ellipse cx="11" cy="24" rx="7" ry="10" fill="${Y}" stroke="${K}" stroke-width="2"/><ellipse cx="11" cy="24" rx="3" ry="5" fill="none" stroke="${K}" stroke-width="1.500"/>`+p("M22 19h12M24 29h13","none",K),
medal:p("M14 4h8l4 16h-6zM34 4h-8l-4 16h6z",B,K)+c(24,31,11,Y,K)+p("M24 24l2 5h5l-4 3 1.500 5-4.500-3-4.500 3 1.500-5-4-3h5z",C),
sleeve:p("M10 8h20l8 10-3 24H14z","#6d7263",K)+p("M14 24c8 3 15 2 22-1","none",K)+c(27,34,2.500,C,K)+p("M27 31v-5","none",C),
sketch:b(6,4,36,40,C,1,K)+p("M15 14c-5 14 0 24 3 26M33 14c5 14 0 24-3 26M15 14c4-7 14-7 18 0","none",K)+p("M19 21h4M26 21h4M24 22v7M19 34c4-3 7-3 11 0","none",K),
chevron:[8,20,32].map((y,i)=>p(`M2 ${y+8}l11-8 11 8 11-8 11 8`,"none",i%2?C:R,5)).join(""),
letter:p("M10 8l26-2 3 32-28 3z",C,K)+t(24,33,"T",K,26),
cards:`<g transform="rotate(-12 18 26)">${b(8,10,20,29,C,3,K)}${t(18,31,"K",K,18)}</g><g transform="rotate(12 30 26)">${b(20,10,20,29,C,3,K)}${t(30,31,"J",R,18)}</g>`,
chip:c(24,24,19,R,K)+c(24,24,12,C,K)+[0,60,120,180,240,300].map(a=>`<rect x="22" y="5" width="4" height="7" fill="${C}" transform="rotate(${a} 24 24)"/>`).join("")+t(24,30,"J",K,17),
bird:p("M8 30C8 16 18 8 28 10c6 1 8 5 8 8l8 3-8 4c-2 10-12 14-20 12L6 44z",K,C)+p("M36 18l8 3-8 3z",Y)+c(30,17,2,C)+p("M14 28c5 5 10 5 15 2","none",Y),
diary:b(9,5,30,38,R,3,K)+b(13,10,18,12,C,1)+p("M15 14h13M15 18h9","none",K)+b(33,20,9,9,Y,2,K),
cash:b(4,14,36,20,G,2,K)+b(8,18,36,20,"#7da77f",2,K)+c(26,28,6,C,K)+t(26,33,"$",K,13),
magazine:b(9,5,30,38,Y,1,K)+b(13,16,22,22,K)+p("M13 38l8-11 5 6 4-4 5 9z",R)+p("M13 11h22","none",K,4),
heart:p("M22 41C8 30 4 23 6 15c2-8 12-9 16-2l-4 7 6 5-4 7z",Y,K)+p("M27 41c14-11 17-18 15-26-2-7-10-9-15-3l-3 8 6 5-4 7z","none",Y),
flame:p("M24 3c2 10 14 14 14 27a14 14 0 0 1-28 0c0-7 5-9 6-16 4 3 5 5 5 8 3-5 4-11 3-19z",R,K)+p("M24 24c1 6 6 7 6 12a6 6 0 0 1-12 0c0-5 5-6 6-12z",Y),
camera:b(4,16,28,20,K,3,C)+p("M32 23l11-6v18l-11-6z",C,K)+c(13,12,5,K,C)+c(24,12,5,K,C)+c(10,22,2,R),
train:b(4,12,40,22,"#7b3b2a",1,K)+b(18,15,12,19,K)+p("M4 18h14M30 18h14M4 27h14M30 27h14","none",K)+c(13,37,4,K,C)+c(35,37,4,K,C)+p("M2 43h44","none",C),
shirt:p("M16 6l8 5 8-5 12 9-6 8-4-3v22H14V20l-4 3-6-8z","#d8d2c4",K)+p("M20 24c4-3 9 0 8 5s-2 9-5 8-7-9-3-13z",R),
tape:b(4,11,40,27,K,3,C)+b(8,15,32,10,C,1)+c(16,30,4,C)+c(32,30,4,C)+p("M20 30h8","none",R,3),
note:p("M9 6h30v29l-8 8H9z",C,K)+p("M39 35h-8v8","none",K)+p("M14 15h20M14 21h20M14 27h12","none",K),
bottle:p("M20 4h8v11c0 5 6 6 6 13v16H14V28c0-7 6-8 6-13z","#6f9a86",K)+p("M34 26l-8 4 5 4-7 8","none",C)+c(42,20,4,"#8b867b",K),
twine:c(24,24,16,"#c9a066",K)+p("M11 18c8 2 18 10 22 18M10 26c7 1 13 6 16 13M18 10c8 3 16 10 21 19M28 9c5 3 9 7 11 12","none",W)+p("M38 32c5 3 2 8 7 10","none","#c9a066",3),
car:p("M3 30c0-6 6-7 12-8 5-6 10-8 17-7 5 1 7 5 8 8 4 1 5 3 5 7v3H3z",R,K)+p("M19 22c3-4 7-4 11-4l2 4z",C)+c(13,34,5,K,C)+c(36,34,5,K,C),
cabin:p("M8 22h32v20H8z",W,K)+p("M3 24L24 6l21 18z","#4b3a2b",K)+b(20,28,9,14,R)+p("M8 29h12M8 35h12M29 29h11M29 35h11","none",K),
book:b(9,5,30,38,K,3,C)+p("M24 31c-10-7-7-14-3-14 2 0 3 2 3 3 0-1 1-3 3-3 4 0 7 7-3 14z",R)+p("M14 5v38","none",C),
map:p("M4 10l13-4 14 4 13-4v32l-13 4-14-4-13 4z",C,K)+p("M17 6v32M31 10v32","none",K,1.500)+p("M8 30c6-10 12 2 18-8s8-2 14-6","none",G,3)+p("M33 27l6 6M39 27l-6 6","none",R,3),
policy:b(8,5,32,38,C,1,K)+t(24,16,"LIFE",K,11)+p("M13 22h22M13 27h22M13 32h12","none",K)+p("M26 38c3-5 5 2 9-3","none",R),
key:c(15,17,9,"none",Y)+p("M21 24l17 17M31 34l5-5M35 38l5-5","none",Y,4),
saw:c(24,24,17,"#c9c5bb",K)+Array.from({length:12},(_,i)=>`<path d="M21 8l5-6 2 6z" fill="${K}" transform="rotate(${i*30} 24 24)"/>`).join("")+c(24,24,5,K),
light:p("M24 2v6","none",C,3)+b(14,8,20,36,K,4,Y)+c(24,16,5,R)+c(24,26,4.500,"#5a4a20")+c(24,36,4.500,"#26402f")
};
EM.letterR=EM.letter.replace(">T<",">R<");EM.letterJ=EM.letter.replace(">T<",">J<");
const em=n=>`<svg viewBox="0 0 48 48" aria-hidden="true">${EM[n]||""}</svg>`;

/* firs: seeded so the forest is the same on every visit */
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const fir=(x,y,h)=>{const w=h*.19;let d=`M${x} ${y-h}`,n=6,L="",Rr="";for(let i=1;i<=n;i++){const q=y-h+h*.93*i/n,ww=w*i/n;L+=`L${(x+ww).toFixed(1)} ${q.toFixed(1)}L${(x+ww*.55).toFixed(1)} ${(q-h*.03).toFixed(1)}`;}
 for(let i=n;i>=1;i--){const q=y-h+h*.93*i/n,ww=w*i/n;Rr+=`L${(x-ww*.55).toFixed(1)} ${(q-h*.03).toFixed(1)}L${(x-ww).toFixed(1)} ${q.toFixed(1)}`;const u=y-h+h*.93*(i-1)/n;Rr+=`L${(x-ww*.3).toFixed(1)} ${(u+h*.02).toFixed(1)}`;}
 return d+L+`L${x+h*.02} ${y}L${x-h*.02} ${y}`+Rr+"z"};
const woods=(seed,x0,x1,y,h,gap,fill,dip)=>{const r=rnd(seed);let d="";for(let x=x0;x<x1;x+=gap*(.55+r()*.9))d+=fir(+x.toFixed(1),y+(dip?dip(x):0)+r()*10,h*(.62+r()*.62));return `<path d="${d}" fill="${fill}"/>`};

const HERO=()=>`<svg viewBox="0 0 1600 760" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Twin mountains above fir forest at dusk, with a waterfall and a lit hotel on the cliff">
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2c33"/><stop offset=".3" stop-color="#4b5a5e"/><stop offset=".52" stop-color="#a8775f"/><stop offset=".68" stop-color="#e2ae7c"/><stop offset="1" stop-color="#e9c193"/></linearGradient>
<linearGradient id="fall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6ead2"/><stop offset="1" stop-color="#b9c6bd"/></linearGradient>
<linearGradient id="mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dcb48d" stop-opacity="0"/><stop offset=".55" stop-color="#cfa683" stop-opacity=".6"/><stop offset="1" stop-color="#cfa683" stop-opacity="0"/></linearGradient><linearGradient id="rock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a666a"/><stop offset="1" stop-color="#9b8579"/></linearGradient><radialGradient id="sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd9a3" stop-opacity=".8"/><stop offset="1" stop-color="#ffd9a3" stop-opacity="0"/></radialGradient></defs>
<rect width="1600" height="760" fill="url(#sky)"/><ellipse cx="830" cy="440" rx="620" ry="210" fill="url(#sun)"/>
<path d="M300 520L560 235l40 28 34-60 60 44 46 70 58 36 74-74 64-94 44 30 40-42 84 92 60 26 236 229z" fill="url(#rock)"/>
<path d="M560 235l40 28 34-60 60 44 14 22-30-8-18 34-26-30-22 36-34-28-60 38zM936 185l44 30 40-42 84 92-40-10-22 26-34-44-26 34-30-28-50 44z" fill="#e6c9a9" opacity=".75"/>
<path d="M694 247l46 70 58 36-20 167H620l60-130zM1020 173l84 92 60 26 236 229h-300l-40-190z" fill="#3c4c52" opacity=".75"/>
<path d="M0 470C200 400 380 470 560 440s360-10 560 10 330-40 480-10v320H0z" fill="#4d625f"/>
${woods(11,-10,1620,505,95,17,"#40584f")}
<rect y="380" width="1600" height="230" fill="url(#mist)"/>
<path d="M1010 470l330-24 260 10v304H960l22-140z" fill="#2a3834"/><path d="M1010 470l330-24 40 14-300 34-40 190-60 30 22-140z" fill="#46554d"/>
<path d="M1066 482c18-6 40-6 58-4 10 60 0 130 14 214h-92c14-70 6-140 20-210z" fill="url(#fall)"/><path d="M1080 484c4 70-6 130-8 200M1100 482c6 80 0 130 8 200" stroke="#fff6e2" stroke-width="4" fill="none" opacity=".7"/>
<g><path d="M1180 470v-62h210v56z" fill="#4c2f22"/><path d="M1168 412l40-44h154l42 44z" fill="#2b1d17"/><path d="M1226 368v-30h22v30zM1318 368v-26h18v26z" fill="#6b4a38"/><path d="M1390 464v-40h90v36z" fill="#40271c"/><path d="M1382 426l24-26h62l24 26z" fill="#2b1d17"/>
${[1194,1220,1246,1272,1298,1324,1350].map((x,i)=>`<rect x="${x}" y="426" width="13" height="19" fill="${i%3==1?"#8a6238":"#ffd98a"}"/>`).join("")}<rect x="1408" y="434" width="12" height="15" fill="#ffd98a"/><rect x="1440" y="434" width="12" height="15" fill="#ffd98a"/></g>
${woods(29,1290,1640,560,150,32,"#1d332c")}
${woods(7,-20,1000,640,175,33,"#233d35",x=>-60*Math.cos(x/330))}
<rect y="560" width="1600" height="200" fill="url(#mist)" opacity=".55"/>
<path d="M1000 700c60-24 170-20 240 0s230 10 380 20v60H900z" fill="#8d8069"/><path d="M1030 712h120M1190 724h170M960 736h200" stroke="#d9c9a8" stroke-width="2"/>
${woods(43,-40,560,800,310,64,"#0c1311",x=>x/9)}${woods(61,1240,1660,800,260,70,"#0c1311",x=>(1600-x)/8)}
<path d="M0 742c300-26 500 10 800 4s500-18 800-2v20H0z" fill="#0c1311"/></svg>`;

const ROOM=open=>`<svg viewBox="0 0 1200 520" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${open?"A room of red curtains with a zigzag floor, armchairs, a lamp and a statue":"Closed red curtains"}">
<defs><linearGradient id="fold" x1="0" x2="1"><stop offset="0" stop-color="#5d0b0f"/><stop offset=".45" stop-color="#c0231f"/><stop offset="1" stop-color="#5d0b0f"/></linearGradient>
<linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a0204" stop-opacity=".7"/><stop offset=".5" stop-color="#1a0204" stop-opacity="0"/></linearGradient></defs>
${Array.from({length:21},(_,i)=>`<rect x="${i*58-6}" width="60" height="${open?372:520}" fill="url(#fold)"/>`).join("")}<rect width="1200" height="520" fill="url(#sh)"/>
${open?`<rect y="366" width="1200" height="154" fill="#efe2c4"/>${[0,1,2,3,4,5].map(i=>{const y=372+i*i*4.600+i*6,a=9+i*4.500,w=5+i*3.200,s=34+i*13;let d=`M${600-Math.ceil(640/s)*s} ${y+a}`;for(let k=0;k<Math.ceil(1280/s)+1;k++)d+=`l${s/2} ${-a}l${s/2} ${a}`;return `<path d="${d}" fill="none" stroke="#3b1d14" stroke-width="${w}"/>`}).join("")}
<g fill="#15100e"><path d="M250 420v-92c0-16 100-16 100 0v44h22v62H228v-62h22z"/><path d="M800 420v-92c0-16 100-16 100 0v44h22v62H778v-62h22z"/><path d="M930 420v-92c0-16 100-16 100 0v44h22v62H908v-62h22z"/></g>
<path d="M250 372h100v20H250zM800 372h100v20H800zM930 372h100v20H930z" fill="#2c211d"/>
<g><path d="M596 420V210" stroke="#d9a441" stroke-width="6"/><path d="M566 214l14-44h32l14 44z" fill="#ffe3a0"/><ellipse cx="596" cy="422" rx="26" ry="7" fill="#d9a441"/></g>
<g fill="#efe6d6"><ellipse cx="1120" cy="222" rx="13" ry="17"/><path d="M1112 238h16l10 14c10 24 4 40-2 58l8 66h-48l6-66c-10-20-10-38 0-58z"/><rect x="1086" y="376" width="68" height="44" fill="#cdbfa6"/></g>`:""}</svg>`;

/* season 2 emblems */
Object.assign(EM,{
ring:c(24,29,13,"none",Y).replace('stroke-width="1.3"','stroke-width="6"')+p("M17 13l4-7h6l4 7-7 7z",R,K),
milk:p("M12 8h24l-4 34H16z",B,K)+p("M14 17h20l-3 23H17z",C)+p("M19 5c-2-3 2-4 0-6","none",C),
knight:p("M14 42h22v-5H14zM16 36c0-9 8-11 8-17l-9 4-4-4 8-11 3-4 3 4c9 2 11 11 8 28z",K,C)+c(21,14,1.8,C),
pawn:p("M13 42h22v-5H13zM17 36c4-5 4-8 4-12h6c0 4 0 7 4 12z",C,K)+c(24,15,8,C,K),
queen:p("M10 42h28v-5H10zM13 36L7 15l9 9 3-15 5 13 5-13 3 15 9-9-6 21z",R,K)+c(24,7,3,Y,K),
orchid:p("M24 24c-14-16-18-2 0 2 18-4 14-18 0-2zM24 26c-12 2-12 14 0 4 12 10 12-2 0-4z","#e9b7c9",K)+p("M24 24c-5-8-4-18 0-18s5 10 0 18z","#e9b7c9",K)+c(24,26,4,R,K)+p("M24 36v10","none",G,4),
corn:b(6,24,36,16,"#c7cfd0",6,K)+p("M6 26c3-9 33-9 36 0-6 6-30 6-36 0z","#f0d77a",K)+c(17,24,2,Y)+c(25,22,2,Y)+c(31,26,2,Y),
shades:p("M4 18h17v6a8 8 0 0 1-16 0zM27 18h17l-1 6a8 8 0 0 1-16 0z",K,C)+p("M21 20h6","none",C,3),
bow:p("M24 24L6 13v22zM24 24l18-11v22z",R,K)+b(20,18,8,12,Y,2,K),
needle:p("M8 40l9-9M31 5l12 12M37 11l-6 6","none",C,3)+p("M15 25L29 11l8 8-14 14z",B,K)+p("M20 22l4 4M25 17l4 4","none",K),
gavel:`<g transform="rotate(-35 24 20)">${b(12,8,24,14,W,2,K)}${b(21,22,6,24,Y,2,K)}</g>`+b(6,39,18,5,W,1,K),
weasel:p("M4 34c4-12 14-14 22-12l6-9 4 3 7 5-4 5h-5c-2 6-4 9-4 13h-4l-1-6H16l-2 6h-4v-6c-3 2-6 3-6 1z",W,K)+c(37,19,1.8,K),
badge:p("M24 4l15 5v14c0 10-7 16-15 20C16 39 9 33 9 23V9z",Y,K)+p("M24 11l9 3v9c0 6-4 10-9 13-5-3-9-7-9-13v-9z",B,K)+t(24,28,"FED",C,9),
boat:p("M5 30h38l-6 11H12z",R,K)+p("M23 6v24M23 8l14 18H23z",C,K),
toy:c(24,18,11,W,K)+c(14,9,5,W,K)+c(34,9,5,W,K)+c(20,17,2,K)+c(28,17,2,K)+c(24,22,3,C,K)+p("M12 44c0-20 24-20 24 0z",W,K),
mask:p("M10 8c10-4 18-4 28 0 2 18-4 33-14 36C14 41 8 26 10 8z",C,K)+p("M15 20c3-2 6-2 7 0M26 20c3-2 6-2 7 0M24 21v8M19 35c3 2 7 2 10 0","none",K),
garrotte:p("M10 14c12 30 18-8 28 20","none",C)+b(5,7,9,12,W,2,K)+b(34,31,9,12,W,2,K),
plane:p("M4 27l15-3L16 9h5l9 14 10-1c6 0 6 5 0 5l-10 1-9 13h-5l3-13-9-1-4 4H3z",C,K),
mic:b(17,4,14,22,"#c7cfd0",7,K)+p("M17 12h14M17 18h14","none",K)+p("M11 20c0 16 26 16 26 0M24 32v9M15 42h18","none",C,3),
letters:b(5,16,30,22,C,1,K)+b(12,9,30,22,C,1,K)+p("M12 9l15 12L42 9","none",K)+b(8,33,14,3,R),
oil:b(13,12,22,31,"#c9d6d2",4,K)+p("M15 24h18v17H15z","#120d0a")+b(15,5,18,7,Y,1,K),
gun:p("M4 13h38v9H26c0 6-3 7-7 7l-3 13H7l4-20H4z",K,C),
fox:p("M6 8l12 8h12L42 8l-4 22-14 13L10 30z",C,K)+c(18,25,2,K)+c(30,25,2,K)+p("M21 36h6l-3 4z",K),
boot:p("M14 5h14v20c2 5 14 4 16 12v5H12z",W,K)+p("M12 38h32M17 11h8M17 17h8","none",K),
drop:b(19,4,10,34,C,4,K)+p("M20 20h8v14a4 4 0 0 1-8 0z",R)+b(16,3,16,5,B,2,K),
gum:`<g transform="rotate(-25 24 24)">${b(4,18,40,12,R,1,K)}${b(4,18,12,12,C,1,K)}${p("M22 24h16","none",C,3)}</g>`,
printout:b(7,4,34,40,C,1,K)+[10,17,24,31,38].map(y=>c(11,y,1.5,K)+c(37,y,1.5,K)).join("")+p("M16 12h16M16 18h16M16 24h9M16 36h16","none",K)+p("M16 30h16","none",R,3),
bag:p("M12 14h24l6 28H6z",C,K)+p("M14 14c4-8 16-8 20 0","none",R,4)+p("M14 30h20","none",K),
owl:p("M9 6l8 5h14l8-5c2 24 0 38-15 38S7 30 9 6z",W,K)+c(17,19,7,C,K)+c(31,19,7,C,K)+c(17,19,3,K)+c(31,19,3,K)+p("M21 25h6l-3 6z",Y,K)+p("M17 37l3 2 4-2 4 2 3-2","none",C),
marks:p("M16 20l-8 14h16zM32 20l-8 14h16zM24 6l-8 14h16z",R,K),
knob:b(4,8,40,32,W,2,K)+b(9,13,30,22,"none",1,K)+c(24,24,8,Y,K)+p("M21 23h1M26 23h1M22 28h4","none",K),
box:p("M24 5l18 9v20l-18 10L6 34V14z",W,K)+p("M6 14l18 9 18-9M24 23v21","none",K)+c(15,29,3,Y,K)+p("M30 31l7-4","none",Y,3),
bonsai:b(11,36,26,8,R,2,K)+p("M24 36c-2-8 6-8 2-16M24 28l-8-6","none",W,4)+p("M8 20c0-8 10-8 11-5 0-9 18-12 20-3 8 2 4 11-2 10H12c-3 0-4-1-4-2z",G,C),
cave:p("M3 43c0-24 8-37 21-37s21 13 21 37z","#7c7466",K)+p("M13 43c0-14 4-22 11-22s11 8 11 22z",K)+c(20,32,2,Y)+c(28,32,2,Y),
film:c(20,20,16,"#c7cfd0",K)+[0,72,144,216,288].map(a=>`<circle cx="20" cy="11" r="3.500" fill="${K}" transform="rotate(${a} 20 20)"/>`).join("")+c(20,20,2.5,K)+p("M30 33c4 6 8 7 14 7","none",C,5),
hand:p("M14 44V26l-6-8 4-3 6 7V7h5v13-16h5v16-14h5v15-9h4v20c0 7-4 9-5 12z",C,K)+p("M4 30l-2 5M44 14l2-5M44 32l2 4","none",R),
owlring:c(24,30,13,"none",Y).replace('stroke-width="1.3"','stroke-width="6"')+c(24,13,10,Y,K)+c(24,13,7.5,G,K)+p("M18.500 14.500l3-4 2.500 3 2.500-3 3 4M22 16l2-2 2 2-2 2z","none",Y,1.3),
bluerose:p("M24 27c-1 7 0 12 1 18M25 36c5-5 9-4 11-3-2 4-6 5-11 3z","none",G,3)+c(24,17,12,"#4f7fa8",K)+p("M24 17c-3-3 2-6 4-2s-4 8-8 4 0-12 7-10 8 11 1 14-15-1-14-8","none","#1d3448",1.6),
trailer:b(4,14,37,21,C,5,K)+b(4,25,37,3,"#4d7f86")+b(9,18,9,6,B,1,K)+b(27,18,8,17,W,1,K)+c(15,37,4,K,C)+p("M41 32h6","none",C,2.500),
lift:b(7,5,34,38,"#7c7f80",1,K)+b(11,11,12,32,"#c7cfd0",0,K)+b(25,11,12,32,"#c7cfd0",0,K)+b(21,13,6,30,"#120d0a")+c(24,8,1.8,R),
wig:p("M10 34C4 12 16 5 24 5s20 7 14 29l-5 2c2-10 1-17-2-20-5 3-11 3-15 0-3 4-3 11-1 20z",R,K)+p("M16 17c-1 13 3 19 8 19s9-6 8-19c-5 3-11 3-16 0z",C,K)+p("M20 31q4-3 8 0M19 24h3M26 24h3","none",K)+b(17,38,14,6,R,1,K),
rebar:p("M6 40C6 14 42 14 42 40","none",K,7)+p("M6 40C6 14 42 14 42 40","none","#a9b1b1",4.500)+p("M9 26l4 3M17 19l3 4M27 18l-1 5M36 22l-3 4","none",K,1.500),
beak:p("M12 14c4-10 20-10 24 0 2 12-4 24-12 24S10 26 12 14z",C,K)+p("M21 20h6l-3 26z","#f6f0e0",K)+c(18,17,2.500,K)+c(30,17,2.500,K),
plug:p("M27 3L12 26h10l-3 19 17-26H25z",Y,K),
angel:p("M22 20C14 6 4 8 4 14c0 10 9 14 17 14zM26 20C34 6 44 8 44 14c0 10-9 14-17 14z",C,K)+p("M24 18l10 26H14z","#f6f0e0",K)+c(24,14,5,C,K)+'<ellipse cx="24" cy="6" rx="6" ry="2" fill="none" stroke="#cfa053" stroke-width="1.600"/>',
windscreen:p("M9 12h30l7 25H2z","#8fa6ab",K)+p("M4 41h40","none",C,3)+t(24,24,"LET'S","#a3261c",8.500)+t(24,33,"ROCK","#a3261c",9.500),
stairs:b(7,20,34,23,"#5c4a38",0,K)+p("M4 20h40l-4-6H8z","#8d6547",K)+b(12,27,10,9,Y,0,K)+p("M27 43v-5h5v-5h5v-5h4","none",C,2)+b(16,6,16,8,"#120d0a",0,C),
pole:b(22,3,4,42,W,0,K)+b(9,9,30,4,W,0,K)+[11,18,30,37].map(x=>c(x,7.500,1.800,"#8fa6ab",K)).join("")+b(18,24,12,10,C,1,K)+t(24,32.500,"6",K,10),
door:b(5,4,38,40,W,1,K)+b(9,8,30,32,"#c2b189",0,K)+p("M21 40V16h12v24","#120d0a",K)+p("M21 40l-6 0V19l6-3z","#8d6547",K),
fan:b(22.500,3,3,14,"#a9b1b1",0,K)+p("M24 22C12 14 4 18 3 24c8 4 16 3 21-2zM24 22c12-8 20-4 21 2-8 4-16 3-21-2zM24 22c-7 8-6 16 0 21 6-5 7-13 0-21z",W,K)+c(24,21,4,Y,K),
planets:c(17,25,11,W,K)+p("M7 22h20M6 28h22","none",C)+c(35,17,7,Y,K)+p("M25 21c6 2 20-4 20-9","none",C,3)
});
/* drawings for The Return and the Explained pages */
Object.assign(EM,{
double:p("M8 46c0-12 7-16 16-16s16 4 16 16z",K,"#5b5146")+p("M12 14c0-14 24-14 24 0l2 18H10z",K,"#5b5146")+p("M15 15c2-6 16-6 18 0v7c0 8-5 12-9 12s-9-4-9-12z","#cdbfa6",K)+c(20,21,2.6,K)+c(28,21,2.6,K)+p("M20 29h8","none",K)+p("M18 38l6 8 6-8","none",R,2),
seven:b(7,5,34,38,G,4,K)+b(11,9,26,30,C,2)+p("M17 16h15c-7 6-9 12-9 19","none",R,5),
bowl:p("M5 23h38c0 11-7 18-19 18S5 34 5 23z",R,K)+`<ellipse cx="24" cy="23" rx="19" ry="5" fill="${Y}" stroke="${K}" stroke-width="1.3"/>`+p("M14 14c-2-3 2-4 0-8M24 14c-2-3 2-4 0-8M34 14c-2-3 2-4 0-8","none",C),
glovebox:p("M12 30c-6-4-6-20 6-22 14-3 22 3 22 13 0 6-3 9-7 10v3H15z",R,K)+b(14,33,20,10,C,2,K)+p("M20 20c4 4 10 4 14 1M16 38h16","none",K),
dice:`<g transform="rotate(-10 17 28)">${b(6,18,21,21,C,3,K)}${c(11.500,23.500,2,K)}${c(21.500,33.500,2,K)}${c(16.500,28.500,2,K)}</g><g transform="rotate(14 32 18)">${b(23,8,19,19,R,3,K)}${c(28,13,2,C)}${c(37,22,2,C)}${c(37,13,2,C)}${c(28,22,2,C)}</g>`,
spike:p("M8 42L34 12l3 3L12 43z","#c9c5bb",K)+p("M31 8l10 9-5 6-11-10z",W,K),
noeyes:p("M11 20c0-20 26-20 26 0v14c0 6-6 9-13 9s-13-3-13-9z",K)+p("M15 20c1-9 17-9 18 0v6c0 8-5 12-9 12s-9-4-9-12z","#e3cfb4",K)+p("M17 22c2 1.500 4 1.500 6 0M26 22c2 1.500 4 1.500 6 0M18 20l5 4M27 24l4-4M21 32h6","none","#9b6a5a"),
orb:c(24,24,19,"#7a5a1f")+c(24,24,15,Y)+c(24,24,11,"#f0d28c")+p("M18 22c0-9 12-9 12 0v4c0 5-3 7-6 7s-6-2-6-7z",C,"#8a6a34")+p("M17 26c-1-14 15-14 14 0l2 4c-3 0-4-4-4-8-4 0-7-1-8-2-1 4-1 7-6 10z",W)+p("M24 1v3M24 44v3M1 24h3M44 24h3","none",Y,2),
pale:p("M19 11C13 10 10 6 11 1M29 11c6-1 9-5 8-10","none","#d9d6cc",2.4)+p("M17 16c0-9 14-9 14 0 0 6-3 10-7 10s-7-4-7-10z","#d9d6cc",K)+p("M20 21c1-3 7-3 8 0-1 3-7 3-8 0z",K)+p("M20 25h8l1 5c6 0 8 3 9 9l3 7-4-1-4-8-2 9H17l-2-9-4 8-4 1 3-7c1-6 3-9 9-9z","#d9d6cc",K)+p("M24 31v10M19 34c3 1 7 1 10 0M20 38c3 1 5 1 8 0","none","#8d897d"),
moth:p("M24 20C14 8 4 10 4 17c0 7 9 9 19 7zM24 20C34 8 44 10 44 17c0 7-9 9-19 7z","#8f8064",K)+p("M17 28c0-10 14-10 14 0 0 9-3 14-7 14s-7-5-7-14z",G,K)+c(20,23,2.500,Y,K)+c(28,23,2.500,Y,K)+p("M17 34l-8 7M31 34l8 7M18 38l-4 7M30 38l4 7","none",C),
glove:p("M14 44V30L8 21c-1-3 3-4 5-1l4 5V9c0-4 5-4 5 0v10-13c0-4 5-4 5 0v13-11c0-4 5-4 5 0v13-7c0-3 5-3 5 0v18c0 5-3 7-3 12z","#4f8a4c",K)+p("M14 38h20","none",K)+p("M20 28h11","none","#2f5a2e"),
coin:c(24,24,18,Y,K)+c(24,24,14,"none",K)+p("M20 36c-3-6-1-8-3-13 0-9 14-10 14 0 0 3 2 4 2 5h-3c0 5-2 5-5 5v3z",W,K)+p("M18 15c3-5 9-5 12 0","none",R,3),
mortar:p("M3 18L24 9l21 9-21 9z",K,C)+p("M12 23v11c6 6 18 6 24 0V23l-12 5z",K,C)+p("M41 20v13","none",Y,2)+c(41,35,3,Y),
glassbox:p("M10 12l28-6v30l-28 8z","#6b8a9966",C)+p("M10 12l-5-3v30l5 5","none",C)+p("M10 12l28-6","none",C)+c(24,25,7,"none",C)+c(24,25,3,K)+p("M5 9l27-6 6 3","none",C),
rifle:p("M3 32l12-7 27-14 2 4-26 15-4 8-8 2z",W,K)+p("M15 25l27-14 2 4-23 13z","#565c5c",K)+p("M20 28c0 5 4 5 5 1","none",C),
horse:p("M14 44c0-11 3-14 2-22-1 1-5 5-9 4-2-3 2-9 7-14L17 5l5 5c10 1 15 9 14 20l3 14z",C,K)+p("M22 10c7 4 9 12 8 21","none","#9b9281",3)+c(18,16,1.500,K),
mark:c(24,26,10,K,"#6d675c")+p("M15 21C6 17 5 8 8 4c2 6 6 9 12 12zM33 21c9-4 10-13 7-17-2 6-6 9-12 12z",K,"#6d675c")+p("M24 36v8","none",K,3),
coords:b(5,9,38,30,C,1,K)+t(24,21,"48 55",K,10)+t(24,34,"117 16",K,8.5)+p("M8 25h32","none",R),
seed:p("M24 7c11 8 13 15 13 21a13 13 0 0 1-26 0c0-6 2-13 13-21z",Y,K)+p("M18 25c0-4 2-7 4-9","none",C,2.500)+c(24,30,4,"#8a6a34"),
capsule:`<g transform="rotate(38 24 24)">${b(16,3,16,42,"#a9aaa3",8,K)}${p("M16 14h16M16 34h16","none",K)}${b(20,18,3,12,C,1)}</g>`,
radio:b(5,16,38,25,W,3,K)+c(16,28,8,K,C)+c(16,28,3,Y)+b(28,20,11,6,C,1,K)+c(31,34,2.500,C,K)+c(38,34,2.500,C,K)+p("M12 16L34 4","none",C),
lamp:p("M14 22L18 6h12l4 16z",Y,K)+p("M24 22v16","none",W,4)+b(14,38,20,5,W,2,K)+p("M5 14c-3 4-3 8 0 12M43 14c3 4 3 8 0 12M9 17c-2 2-2 4 0 6M39 17c2 2 2 4 0 6","none",C),
tree:p("M24 46V22M24 38L10 26l-4-10M10 26L4 28M24 34l14-10 5-9M38 24l6 3M24 30l-7-9M24 28l8-10","none","#c9bfa9",2.600)+p("M18 14c-2-8 5-11 9-9 6-1 8 5 5 9-2 5-11 5-14 0z","#c98a7c",K)+p("M22 12c2 2 5 2 7 0","none",K)+p("M2 12l3 2-1 3M45 9l-3 3 2 2","none",Y),
treebad:p("M24 46V22M24 38L10 26l-4-10M10 26L4 28M24 34l14-10 5-9M38 24l6 3","none","#7b7566",2.600)+p("M16 13c-2-9 6-12 11-9 7 0 8 7 5 11-3 5-13 4-16-2z","#b9a13d",K)+p("M20 11l4 2M29 11l-3 2M20 16l3 2 3-2 3 2","none",K),
smallman:p("M15 46l2-15-6 4-2-3 10-9h10l10 9-2 3-6-4 2 15h-6l-3-11-3 11z",R,K)+c(24,15,7,"#dcc4a4",K)+p("M17 14c0-9 14-9 14 0-4-3-10-3-14 0z",K)+p("M22 23l2 6 2-6","none",C),
kettle:p("M12 42c-4-14 0-28 14-28 10 0 14 13 11 28z","#7e8680",K)+p("M14 22L4 12l5-3 10 8z","#7e8680",K)+c(25,29,4,C,K)+p("M20 14c0-5 11-5 11 0M14 37h23","none",K)+p("M5 8C2 5 7 4 4 1M11 7c-3-3 2-4 0-6","none",C),
socket:b(9,5,30,38,C,3,K)+b(16,11,16,11,"#cfc5b0",4,K)+b(16,26,16,11,"#cfc5b0",4,K)+p("M21 14v4M27 14v4M21 29v4M27 29v4","none",K,2.300)+p("M41 17l4-6-2 0 3-7M6 33l-4 5h3l-3 6","none",Y,2),
bomb:p("M8 21c-6-1-5-10 2-10C12 2 22 2 25 6c6-4 14 0 13 6 7 0 8 9 1 10-3 4-9 4-12 1-5 4-14 4-19-2z",Y,K)+p("M19 23c1 8 0 13-4 18h18c-4-5-5-10-4-18z","#d98a4e",K)+p("M5 43h38","none",C,3)+p("M13 30c6 3 16 3 22 0","none",C),
bobface:""
});delete EM.bobface;EM.bob=EM.sketch;
Object.assign(EM,{
woodsman:p("M9 46c0-10 6-14 15-14s15 4 15 14z","#2b2621","#5b5146")+p("M13 18c0 0-2 22 11 22s11-22 11-22z","#1c1814","#5b5146")+p("M15 17h18v7c0 6-4 9-9 9s-9-3-9-9z","#6f6355",K)+p("M12 18c0-14 24-14 24 0z","#3c342b","#5b5146")+p("M9 18h30","none","#5b5146",3)+c(20,22,1.8,C)+c(28,22,1.8,C)+p("M17 28c3-2 11-2 14 0l-2 7H19z","#1c1814")+p("M26 31l10 3","none",C,2.2)+c(37,34,1.8,"#e0483b"),
glow:c(24,22,18,"#f5e3ae33")+p("M13 40c-2-16-3-34 11-34s13 18 11 34c-3 1-5 0-6-3H19c-1 3-3 4-6 3z",W,K)+p("M16 20c1-10 15-10 16 0v5c0 7-4 10-8 10s-8-3-8-10z","#fff4cf",K)+p("M24 1v4M4 20h5M39 20h5M8 6l4 4M40 6l-4 4","none",Y,2),
asleep:p("M31 5a19 19 0 1 0 12 26A16 16 0 0 1 31 5z",Y,K)+p("M12 26c3 3 7 3 10 0M13 28l-2 3M17 29v3M21 28l2 3","none",K)+p("M33 13h7l-7 8h7M40 25h5l-5 6h5","none",C,2)
});
