/* The big drawings: the hero, episode banners and the red room. The small scenes are in plates.js. */
const K="#16130f",R="#b53a2e",C="#e8dec7",G="#3d6552",W="#83603f",B="#6b8a99",Y="#cfa053";
const p=(d,f,s,w)=>`<path d="${d}" fill="${f||"none"}"${s?` stroke="${s}" stroke-width="${w||1.3}" stroke-linecap="round" stroke-linejoin="round"`:""}/>`,
 c=(x,y,r,f,s)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f||"none"}"${s?` stroke="${s}" stroke-width="1.3"`:""}/>`,
 b=(x,y,w,h,f,r,s)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r||0}" fill="${f||"none"}"${s?` stroke="${s}" stroke-width="1.3"`:""}/>`,
 t=(x,y,s,f,z)=>`<text x="${x}" y="${y}" font-family="Courier Prime,Courier New,monospace" font-weight="700" font-size="${z||14}" text-anchor="middle" fill="${f||K}">${s}</text>`;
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
