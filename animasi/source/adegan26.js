// Scene 26 (377.8-397.0): the house is cut open. Nobody is alone here. Three knocks, one message, and the light comes in with soup, a warm drink and a blanket.
const I=require('./inti.js'),A=require('./alat2.js'),T=require('./tetangga.js'),J=require('./ranjang.js'),O=require('./orang.js'),A21=require('./adegan21.js'),{L,D,sj,ej,lin,ada,kf,jalur,lihat,goyang,bokeh,sinar,kabur,kaburKan,akhiri,kanvas,tokoh,emas,amber}=I;
const {W,H,CX,CY,TAU,cl,lerp,sm,ease,mixc,rgb,pr,poly,wall,glow,at,st,disc,sR,rrct,fig}=L,{LT,TG,TM}=T;
const KT=[384.90,385.17,385.46],BUKA=386.50,PS='Aku sakit. Temani aku, ya.',KP=A.kunci(PS,389.0,391.34,11),KIRIM=391.5;
const kamera=(t,P,k=.8)=>{const v=jalur(t,P);return goyang(lihat(v.slice(0,3),v.slice(3,6),v[6]),t,k)};
// ---------- A: every window was awake all along ----------
const PA=[[377.2,[-1.95,4.35,-2.7,-1.95,4.2,2,1000]],[378.3,[-1.9,4.4,-3.3,-1.85,4.2,2,1000]],[379.6,[-.6,4.7,-8,-.4,4.3,2,1080]],[381.2,[1,4.95,-13.2,1,4.45,2,1130]],[382.4,[1.25,4.8,-12.2,1.2,4.4,2,1160]]];
const NY={tetangga:378.35,radio:378.7,jahit:379.05,adonan:379.3,gitar:379.55,tangga2:379.7,belajar:379.85,motor:380.1,telepon:380.35,tangga0:380.45,setrika:380.6,bayi:380.9,tanaman:381.2};
const nyA=t=>n=>.1+.9*ej(t,NY[n]??378,(NY[n]??378)+.3);
function rumahA(o,t){const C=kamera(t,PA,.9);T.kosan(o,C,t,{nyala:nyA(t),tet:{a:nyA(t)('tetangga')},ku:{muka:{sad:1,mouth:lerp(-.3,.1,sj(t,380,381.4))}}});
  // each lamp that goes on sends a small ring of light
  for(const n in NY){const u=lin(t,NY[n],NY[n]+.9);if(u<=0||u>=1)continue;const q=T.PETA.find(p=>p[0]===n),x=q?(T.KOL[q[1]][0]+T.KOL[q[1]][1])/2:n==='tetangga'?3.9:.95,y=q?q[2]*LT:n==='tangga2'?2*LT:n==='tangga0'?0:LT,p=pr(C,x,y+1.9,1.1);o.strokeStyle=rgb([255,224,160],.55*(1-u));o.lineWidth=5*(1-u)+1;o.beginPath();o.arc(p.x,p.y,p.s*(.3+1.5*u),0,TAU);o.stroke();glow(o,p.x,p.y,p.s*1.7,[255,206,130],.5*(1-u))}
  I.hujan(o,t,.5,{k:1,sl:.06,l:[0,1]});I.debu(o,t,34,[255,220,180],.5);return C}
// ---------- B: ten steps to the next door ----------
const PB=[[381.6,[.75,4.3,-2.75,.8,4.05,2,1130]],[383.2,[1.0,4.25,-2.5,1.0,4.05,2,1160]],[384.8,[1.4,4.3,-1.75,1.5,4.2,2,1200]]],LK=.36;
const jalanX=t=>lerp(-.3,1.36,sm(lin(t,382.05,384.35))*.45+.55*lin(t,382.05,384.35));
function lorongB(o,t){const C=kamera(t,PB,.7),x=jalanX(t),s=x+.3,henti=sj(t,384.15,384.5),p=T.langkahS(s,LK,1,{ex:.045,ra:undefined,la:undefined}),b=.006*Math.sin(t*2.1);
  // near the end the feet come together
  if(henti>0){const lt=(f,sd)=>I.lutut(p.hip,f,sd);p.rl=[p.rl[0].map((v,i)=>lerp(v,[.03,-.4][i],henti)),p.rl[1].map((v,i)=>lerp(v,[.05,-.02][i],henti))];p.ll=[p.ll[0].map((v,i)=>lerp(v,[-.03,-.4][i],henti)),p.ll[1].map((v,i)=>lerp(v,[-.03,-.02][i],henti))]}
  p.ra=[[.03,-1.12],[.1,-1.2+b]];p.la=[[-.05,-1.12],[.06,-1.16+b]];p.lf=false;const ang=ej(t,384.0,384.45);if(ang>0)p.ra=I.siku(p.neck,[lerp(.1,.42,ang),lerp(-1.2,-1.36,ang)],1);
  T.kosan(o,C,t,{nyala:()=>1,ku:{tidur:0},tet:{isi:(b,g)=>b(3.4,1.2,h=>fig(h,TG,{d:-1,plain:1,L:[-.2,-.98],R:[.05,-.98]},t))},kor:{pintuku:ej(t,381.7,382.3)*(1-.55*ej(t,383.2,383.9)),pintu:0,isi:(b,g)=>{const cx=pr(C,0,LT+1,.55).x;g.save();g.beginPath();g.rect(cx,-10,W,H+20);g.clip();const q=pr(C,x,LT,.9);disc(g,'rgba(8,8,40,.5)',q.x,q.y,q.s*.27,q.s*.05);tokoh(g,C,x,LT,.9,p,t,{sad:1,mouth:-.25,blink:ada(t,383.3,383.42,.06,.08),aura:.45,hati:.25,lagi:h=>{T.jubah(h,t,{});h.save();h.strokeStyle='#f1f3ff';h.lineCap='round';h.lineWidth=.045;if(ang>0){h.beginPath();h.moveTo(.12,-1.24);h.quadraticCurveTo((p.ra[0][0]+.12)/2,p.ra[0][1]+.02,...p.ra[1]);h.stroke();disc(h,'#ffffff',p.ra[1][0],p.ra[1][1],.045)}else for(const k of[0,1])disc(h,'#ffffff',.06+.05*k,-1.2+.045*k+b,.036);h.restore()},rims:[[.4,-1.3,[255,206,140],.35*sj(t,383,384.4),.8]]});g.restore();
    J.napas(g,q.x+q.s*.16,q.y-q.s*1.62,q.s*.2,t,.8,{ph:1,dx:.8,dy:.2});
    // warm line under the neighbour's door
    const u=pr(C,1.86,LT+.02,1.0);glow(g,u.x,u.y,u.s*.8,[255,196,110],.45+.1*Math.sin(t*2))}}});
  I.debu(o,t,44,[210,210,255],.6);return{C,x}}
// ---------- C: three knocks, very close ----------
function ketukC(o,t){const u=lin(t,384.4,386.5),z=1.03+.05*u,geser=[10*Math.sin(t*.7),6*Math.cos(t*.6)];o.save();o.translate(CX,CY);o.scale(z,z);o.rotate(-.02+.02*u);o.translate(-CX+geser[0],-CY+geser[1]);
  const G=o.createLinearGradient(0,0,W,H);G.addColorStop(0,'#5a3a62');G.addColorStop(.5,'#8a5260');G.addColorStop(1,'#5c3558');o.fillStyle=G;o.fillRect(-100,-100,W+200,H+200);
  o.lineCap='round';for(let i=0;i<46;i++){const y=-60+i*27+10*sR(i,3601);o.strokeStyle=rgb(i%3?[60,28,60]:[190,120,110],.13);o.lineWidth=3+5*sR(i,3602);o.beginPath();for(let x=-60;x<=W+60;x+=60){const d=Math.hypot(x-560,(y-760)*1.6),q=y+26*Math.exp(-((d/210)**2))*Math.sign(y-760)+5*Math.sin(x*.004+i);o[x>-60?'lineTo':'moveTo'](x,q)}o.stroke()}
  // frosted window: somebody inside puts down a cup and turns the head
  const kx=1060,ky=80,kw=640,kh=560,V=kanvas('kc26'),v=V.g,dt=sj(t,385.1,386.4);v.save();v.beginPath();v.roundRect(kx,ky,kw,kh,46);v.clip();const Q=v.createLinearGradient(0,ky,0,ky+kh);Q.addColorStop(0,'#ffcf8c');Q.addColorStop(1,'#e88f6a');v.fillStyle=Q;v.fillRect(kx,ky,kw,kh);disc(v,'#fff2cc',kx+440,ky+80,60);rrct(v,'#b8645a',kx+430,ky+330,240,40,10);rrct(v,'#9a5058',kx+20,ky+120,120,430,10);v.save();v.translate(lerp(kx+470,kx+290,dt),ky+kh+lerp(300,250,dt));const sc=lerp(330,470,dt);v.scale(sc,sc);fig(v,TG,{d:-1,v:0,plain:1,hy:-.01*Math.abs(Math.sin(t*6))*dt},t);v.restore();v.restore();rrct(o,'#4a2a50',kx-26,ky-26,kw+52,kh+52,64);kaburKan(o,V.c,9,1);o.save();o.beginPath();o.roundRect(kx,ky,kw,kh,46);o.clip();o.fillStyle='rgba(255,236,214,.16)';o.fillRect(kx,ky,kw,kh);for(let i=0;i<60;i++)disc(o,'rgba(255,250,236,.12)',kx+kw*sR(i,3611),ky+kh*sR(i,3612),6+16*sR(i,3613));for(const k of[0,1]){o.fillStyle='rgba(255,255,255,.10)';o.beginPath();o.moveTo(kx+120+k*150,ky);o.lineTo(kx+190+k*150,ky);o.lineTo(kx-20+k*150,ky+kh);o.lineTo(kx-90+k*150,ky+kh);o.fill()}o.restore();o.strokeStyle='#a8646a';o.lineWidth=9;o.beginPath();o.roundRect(kx-4,ky-4,kw+8,kh+8,50);o.stroke();o.strokeStyle='#4a2a50';o.lineWidth=20;o.beginPath();o.moveTo(kx+kw/2,ky);o.lineTo(kx+kw/2,ky+kh);o.moveTo(kx,ky+kh*.5);o.lineTo(kx+kw,ky+kh*.5);o.stroke();
  glow(o,kx+kw/2,ky+kh/2,620,[255,186,110],.34);
  // panel edges and the bell of dried leaves
  for(const[a,b]of[['rgba(255,190,170,.22)',0],['rgba(40,16,48,.5)',7]]){o.strokeStyle=a;o.lineWidth=6;o.beginPath();o.moveTo(120+b,-60);o.lineTo(120+b,H+60);o.moveTo(1880+b,-60);o.lineTo(1880+b,H+60);o.moveTo(120,820+b);o.lineTo(1880,820+b);o.stroke()}
  // knuckles
  const X=700,Y=560,k=KT.reduce((a,h)=>{const d=t-h;return a+(d<0?Math.exp(-((d/.055)**2)):Math.exp(-((d/.075)**2)))},0),up=sj(t,384.5,384.8)*(1-sj(t,385.9,386.3)),off=(1-cl(k))*up+ (1-up)*2.6,hx=X-120*off,hy=Y+70*off,s=205*(1+.08*off);
  for(const h of KT){const d=t-h;if(d<0||d>1.1)continue;for(const w of[0,.12,.24]){const v_=cl((d-w)/.85);if(v_<=0||v_>=1)continue;o.strokeStyle=rgb([255,224,170],.6*(1-v_)**1.3);o.lineWidth=11*(1-v_)+1;o.beginPath();o.ellipse(X+16,Y-40,90+620*ease(v_),80+520*ease(v_),0,0,TAU);o.stroke()}glow(o,X,Y-40,520,[255,214,150],.6*Math.exp(-d*6));for(let i=0;i<16;i++){const a=i*2.4+h*7,v_=d/1.1;glow(o,X+(110+330*ease(v_))*Math.cos(a),Y-40+(90+240*ease(v_))*Math.sin(a)+120*v_*v_,9,[255,232,180],.8*(1-v_))}}
  o.save();o.globalAlpha=.42;o.filter='blur(16px)';J.tanganP(o,hx+34+60*off,hy+44+60*off,s,.62,{kepal:1,ly:0,warna:[[24,8,36],[24,8,36]]});o.filter='none';o.restore();
  // sleeve of the blanket, then the hand
  const ar=[hx-160,hy+150],br=[hx-900,hy+660];o.save();o.lineCap='round';for(const[w,c]of[[196,'rgb(146,148,220)'],[178,'#f1f3ff']]){o.strokeStyle=c;o.lineWidth=w;o.beginPath();o.moveTo(hx-40,hy+44);o.quadraticCurveTo(ar[0],ar[1]+10,...br);o.stroke()}const SG=o.createLinearGradient(hx-700,hy+100,hx-300,hy+700);SG.addColorStop(0,'#b79ae0');SG.addColorStop(1,'#6a5cb0');o.fillStyle=SG;o.beginPath();o.moveTo(hx-420,hy+70);o.quadraticCurveTo(hx-330,hy+300,hx-250,hy+470);o.quadraticCurveTo(hx-340,hy+560,hx-420,hy+900);o.lineTo(hx-1300,hy+900);o.lineTo(hx-1100,hy+250);o.quadraticCurveTo(hx-700,hy+190,hx-420,hy+70);o.fill();o.setLineDash([22,16]);o.strokeStyle='rgba(240,230,255,.6)';o.lineWidth=5;o.beginPath();o.moveTo(hx-446,hy+104);o.quadraticCurveTo(hx-364,hy+310,hx-286,hy+462);o.stroke();o.restore();
  J.tanganP(o,hx,hy,s,.62,{kepal:1,ly:0,warna:[[255,255,255],[216,212,244]],rims:[[1.0,-1.0,[255,214,150],.75,1.7]]});o.restore();
  I.debu(o,t,46,[255,220,170],.7);return{X:kx+kw/2,Y:ky+kh/2}}
// ---------- D: the door opens ----------
const PD=[[386.0,[.3,1.56,-1.5,.1,1.36,2,1090]],[387.2,[.32,1.54,-1.3,.14,1.36,2,1110]],[389,[.4,1.5,-.95,.3,1.36,2,1150]]];
function bukaD(o,t){const C=kamera(t,PD,.7),b=ej(t,BUKA-.02,BUKA+.75),a=b*1.55,x0=0,x1=1.0,z=2;o.fillStyle='#14153f';o.fillRect(0,0,W,H);
  const w=sm(b),dd=c=>rgb(mixc(c,mixc(c,[236,140,110],.5),w*.45));wall(o,C,-9,x0,0,4.2,z,dd([66,60,142]));wall(o,C,x1,9,0,4.2,z,dd([66,60,142]));wall(o,C,x0,x1,2.1,4.2,z,dd([66,60,142]));wall(o,C,-9,x0,0,.95,z-.004,dd([54,48,120]));wall(o,C,x1,9,0,.95,z-.004,dd([54,48,120]));wall(o,C,-9,x0,.93,.98,z-.006,dd([96,86,170]));wall(o,C,x1,9,.93,.98,z-.006,dd([96,86,170]));
  if(I.jalur3(o,C,[[-9,0,-4],[9,0,-4],[9,0,z],[-9,0,z]],.3)){const y=pr(C,0,0,z).y,G=o.createLinearGradient(0,y,0,H);G.addColorStop(0,dd([58,54,126]));G.addColorStop(1,dd([30,28,82]));o.fillStyle=G;o.fill()}for(let i=0;i<9;i++)poly(o,C,[[-9,.002,z-.5*i],[9,.002,z-.5*i],[9,.002,z-.5*i-.02],[-9,.002,z-.5*i-.02]],'rgba(150,150,230,.12)');
  // things on the wall: extinguisher, plant, shoes, note board
  at(o,C,-1.0,0,z-.2,g=>{rrct(g,'#c97a5a',-.16,-.34,.32,.34,.04);for(let i=0;i<9;i++){const q=-Math.PI/2+(i-4)*.27+.03*Math.sin(t+i);st(g,.04,i%2?'#6fa07e':'#5f9a88',[[0,-.32],[.4*Math.cos(q),-.36+.7*Math.sin(q)]])}});at(o,C,1.75,1.65,z-.03,g=>{rrct(g,'#a8746a',-.34,-.26,.68,.52,.02);rrct(g,'#c99a80',-.3,-.22,.6,.44,.01);for(let i=0;i<5;i++)rrct(g,['#ffe0a0','#ffb0c8','#9fd0ff','#b0e0c0','#fff0dc'][i],-.26+(i%3)*.18,-.18+Math.floor(i/3)*.2,.14,.15,.005)});at(o,C,1.5,0,z-.25,g=>{for(const[x,c]of[[-.16,'#c0564c'],[.05,'#d98a6a']]){g.fillStyle=c;g.beginPath();g.ellipse(x,-.05,.09,.05,0,0,TAU);g.fill()}});
  // the room behind
  o.save();{const q=[[x0,0],[x1,0],[x1,2.1],[x0,2.1]].map(([x,y])=>pr(C,x,y,z));I.jalurQ(o,q);o.clip()}
  wall(o,C,-3,4,-.5,3,5.4,'#e8a066');{const p=pr(C,.6,1.8,5.3);glow(o,p.x,p.y,p.s*2.4,[255,226,160],.4)}if(I.jalur3(o,C,[[-3,0,z],[4,0,z],[4,0,5.4],[-3,0,5.4]],.3)){o.fillStyle='#b06a58';o.fill()}wall(o,C,-3,4,0,.12,5.38,'#9a5450');at(o,C,1.2,0,5.0,g=>T.rak((x,z,f)=>f(g),0,0,'#8a4a50'));at(o,C,-.35,1.0,5.36,g=>{rrct(g,'#8a5060',-.6,-1.0,1.2,1.05,.03);rrct(g,'#28265e',-.53,-.94,1.06,.92,.01);for(let i=0;i<8;i++)rrct(g,'rgba(255,200,140,.8)',-.48+sR(i,3621)*.9,-.85+sR(i,3622)*.7,.05,.06,.0)});at(o,C,1.0,0,3.9,g=>{T.meja(g,1.1,.74,'#9a5a54');rrct(g,'#8fa0d8',-.35,-.98,.36,.24,.04);disc(g,'#c9d4f8',-.17,-.98,.18,.035);rrct(g,'#fff0dc',.18,-.86,.14,.12,.02)});{const p=pr(C,.85,1.05,3.9);A.uapPita(o,p.x,p.y,p.s*.8,p.s*.4,t,7,[255,246,230],.6)}
  at(o,C,.62,2.75,3.7,g=>{st(g,.012,'#6a3448',[[0,-.6],[0,.42]]);g.fillStyle='#c4625a';g.beginPath();g.moveTo(-.06,.4);g.lineTo(.06,.4);g.lineTo(.24,.6);g.lineTo(-.24,.6);g.fill();disc(g,'#fff6d8',0,.61,.09,.05)});
  // the neighbour: surprised, then worried, then a smile and a hand that says come in
  {const ny=ej(t,386.55,387.2),r=ej(t,387.35,387.8),sn=sj(t,387.3,387.7);at(o,C,lerp(1.05,.56,ny),0,2.75,g=>fig(g,{...TG},{d:-.7,plain:sn<.5,tilt:-.09*sn,hy:.0+.012*Math.sin(t*1.9),L:[lerp(-.2,-.46,r),lerp(-.8,-1.02,r)+.02*Math.sin(t*3)],R:[lerp(.2,.16,ny),lerp(-.8,-1.0,ny)]},t))}
  const fg=pr(C,.5,1.1,2.4);glow(o,fg.x,fg.y,fg.s*1.5,[255,210,140],.1);o.restore();
  // frame and leaf
  for(const[a,c,y0,y1]of[[-.09,0,0,2.19],[1.0,1.09,0,2.19]])wall(o,C,a,c,y0,y1,z-.012,dd([120,76,96]));wall(o,C,-.09,1.09,2.1,2.19,z-.012,dd([134,84,100]));
  if(b<1||true){const zz=z+Math.sin(a)*1.0,xx=x1-Math.cos(a)*1.0;o.save();const q=[[x0,0],[x1,0],[x1,2.1],[x0,2.1]].map(([x,y])=>pr(C,x,y,z));I.jalurQ(o,q);o.clip();poly(o,C,[[x1,0,z],[xx,0,zz],[xx,2.1,zz],[x1,2.1,z]],rgb(mixc([140,82,92],[196,120,100],w)));if(b<.9){const f=(u,y)=>[lerp(x1,xx,u),y,lerp(z,zz,u)-.004];poly(o,C,[f(.18,1.15),f(.82,1.15),f(.82,1.9),f(.18,1.9)],'#ffcf90');poly(o,C,[f(.14,.2),f(.86,.2),f(.86,.95),f(.14,.95)],'rgba(60,24,56,.35)');const k=pr(C,...f(.9,1.02));disc(o,'#ffd88a',k.x,k.y,k.s*.035)}o.restore()}
  // light falls out into the corridor
  if(w>0){const sp=1-cl(a/1.55),L0=x0+sp*1.0;if(I.jalur3(o,C,[[L0,.008,z],[x1,.008,z],[x1+.9,.008,-2.4],[L0-2.4*(1-sp),.008,-2.4]],.3)){const y=pr(C,0,0,z).y,G=o.createLinearGradient(0,y,0,H);G.addColorStop(0,`rgba(255,206,128,${.75*w})`);G.addColorStop(1,`rgba(255,180,110,${.2*w})`);o.fillStyle=G;o.fill()}const p=pr(C,.5,1.15,z);for(let i=0;i<7;i++)sinar(o,p.x,p.y+p.s*(i-3)*.2,Math.PI*.5+1.15-(i*.24),p.s*2.6,p.s*.12,p.s*.5,[255,216,150],.07*w);glow(o,p.x,p.y,p.s*2.3,[255,190,120],.26*w)}
  // the character from behind, wrapped in the blanket
  const P=I.pose({neck:[0,-1.45],head:[.02*w,-1.68],hip:[0,-.8]});P.la=[[-.1,-1.15],[-.04,-1.1]];P.ra=[[.1,-1.15],[.04,-1.1]];const X=-.52,Z=.6;{const s=pr(C,X,0,Z);disc(o,'rgba(8,6,40,.5)',s.x,s.y,s.s*.34,s.s*.07)}
  tokoh(o,C,X,0,Z,P,t,{back:1,noheart:1,aura:.35,kotak:[1.15,2.25,1.15,.35],lagi:h=>{T.jubah(h,t);h.fillStyle='#ffffff'},rims:[[.55,-1.5,[255,214,150],.85*w,.95],[.5,-.8,[255,180,120],.6*w,.9]]});{const s=pr(C,X,1.15,Z);glow(o,s.x+s.s*.1,s.y,s.s*.7,[255,130,170],.3*w)}
  for(let i=0;i<26;i++){const u=((t*.3+sR(i,3631))%1),q=pr(C,.5-1.6*u+.5*(sR(i,3632)-.5),.3+1.7*sR(i,3633)+.2*Math.sin(t+i),lerp(2,-.4,u));if(q.D>.4)glow(o,q.x,q.y,9,[255,230,170],.8*w*Math.sin(Math.PI*u))}I.debu(o,t,40,mixc([190,200,255],[255,220,170],w),.6);return C}
// ---------- E: the same words, but this time they are sent ----------
function pesanE(o,t){const n=A.tik(t,KP),u=lin(t,388.4,392),C=A21.kamera(t,[[388,[-1.7,1.3,-1.2,-1.9,.95,2,1050]],[392,[-1.85,1.28,-.9,-2.0,.95,2,1060]]],.5),V=kanvas('bl26');J.kamar3(V.g,C,t,{warm:lerp(.35,.8,u),wp:[-.4,1.4,1.4],air:.3,gigil:.2,demam:.4,muka:{sad:0,mouth:.1}});kaburKan(o,V.c,10,1);I.rias(o,[30,16,56],.34,'source-over');
  const w=lerp(560,600,u),x=CX+40*Math.sin(t*.4),y=lerp(640,585,ease(u)),kr=sj(t,KIRIM,KIRIM+.2);glow(o,x,y,900,[255,190,130],.3+.3*kr);A.hpDekat(o,x,y,w,.03*Math.sin(t*.6)+.02,t,(g,w,h)=>A.chat(g,w,h,t,{jam:'23.00',hangat:.45,teman:TM,P:[{s:PS,saya:1,t:KIRIM,gl:1}],ketik:t<KIRIM?PS.slice(0,n):'',pap:1,tekan:t<KIRIM&&n?n+90:-1,diKetik:t<KIRIM,titik:0,geser:-.42}),{jempol:1,gemetar:.35,cahaya:[255,206,150]});
  // letters glow as they are said, this time they do not go dark
  for(let i=0;i<n;i++){const d=t-KP[i];if(d>1.2||PS[i]===' ')continue;const v=d/1.2,a=sR(i,3641)-.5;o.save();o.globalAlpha=.9*(1-v);o.translate(x+w*.62*a+260*Math.sign(a)*ease(v)+240*a,y+w*.3-520*ease(v));o.rotate(a*.8*v);o.font=`${64+20*v}px QB`;o.textAlign='center';o.fillStyle='#ffe2b0';o.fillText(PS[i],0,0);o.restore();glow(o,x+w*.62*a+260*Math.sign(a)*ease(v)+240*a,y+w*.3-520*ease(v)-20,60,[255,210,140],.5*(1-v))}
  if(kr>0){const v=lin(t,KIRIM,KIRIM+.7);for(const k of[0,.2]){const q=cl(v-k)/(1-k);if(q>0&&q<1){o.strokeStyle=rgb([255,226,170],.6*(1-q));o.lineWidth=9*(1-q)+1;o.beginPath();o.arc(x,y-60,200+900*ease(q),0,TAU);o.stroke()}}}
  I.debu(o,t,46,[255,216,170],.65);return{x,y,w}}
// ---------- F: somebody runs through the rain ----------
const PF=[[391.4,[-10.9,1.3,-7.4,-9.4,2.0,2,1000]],[393.6,[-7.0,1.4,-7.0,-5.4,2.35,2,1040]]];
function hujanF(o,t){const C=kamera(t,PF,1.1);T.kosan(o,C,t,{nyala:()=>1,ku:{warm:.5}});
  const x=-11.2+3.0*(t-391.4),z=-3.2,p=pr(C,x,0,z);
  // wet street mirrors the windows
  o.save();const y0=pr(C,0,0,-.6).y;I.riakHujan(o,C,t,.9,0,-3,2);for(let i=0;i<10;i++){const q=pr(C,-7+i*1.8,0,-.8);o.fillStyle=`rgba(255,190,120,${.07+.02*Math.sin(t*3+i)})`;o.beginPath();o.ellipse(q.x+6*Math.sin(t*2+i),q.y+90,q.s*.5,130,0,0,TAU);o.fill()}o.restore();
  at(o,C,x,0,z,g=>{g.save();g.scale(1,-.5);g.globalAlpha=.2;teman(g,t);g.restore();teman(g,t)});glow(o,p.x,p.y-p.s*1.1,p.s*1.3,[255,206,150],.4);
  // splashes under the feet
  for(let i=0;i<6;i++){const h=391.4+i*.2335,d=t-h;if(d<0||d>.4)continue;const q=pr(C,-11.2+3.0*(h-391.4)+.1,0,z-.05);for(let k=0;k<7;k++){const r=sR(k+i*9,3661),a=-Math.PI*(.1+.8*sR(k+i*9,3662)),v=d/.4,l=.25+.5*r;disc(o,`rgba(214,226,255,${.75*(1-v)})`,q.x+q.s*l*v*Math.cos(a),q.y+q.s*(l*v*Math.sin(a)+.4*v*v),q.s*.011*(1+r),q.s*.018*(1+r))}}
  // the thread that shows the way
  I.cahaya4(o,g=>{g.lineCap='round';for(const[w,a]of[[.22,.1],[.06,.5]]){g.beginPath();for(let k=0;k<=30;k++){const u=k/30,q=pr(C,lerp(x+.3,-2.6,u),lerp(1.2,LT+1.0,u)+1.1*Math.sin(Math.PI*u)+.08*Math.sin(u*14-t*4),lerp(z,-.2,u));g[k?'lineTo':'moveTo'](q.x,q.y);g.lineWidth=q.s*w}g.strokeStyle=rgb([255,214,130],a);g.stroke()}},1);
  I.hujan(o,t,1,{k:1.2,sl:.12});return{C}}
function teman(g,t){const d=1;g.save();g.rotate(.07);O.payung(g,.22,-1.95,.66,'#4a86b0',t,.12+.03*Math.sin(t*12));fig(g,TM,{d,v:3.0,plain:0,R:[.2,-1.2],L:[-.05,-.98]},t);g.save();g.translate(-.14,-.92+.015*Math.sin(t*13));rrct(g,'#d98a6a',-.17,-.2,.34,.3,.09);rrct(g,'#f0b48a',-.17,-.13,.34,.07,.02);rrct(g,'#f0b48a',-.17,.0,.34,.05,.02);g.restore();g.restore()}
// ---------- G: soup, warm drink, one more blanket ----------
const PG=[[392.6,[.55,1.4,-2.2,-.7,1.05,2,1000]],[394,[-.35,1.4,-1.95,-1.15,1.02,2,1010]],[395.8,[-.85,1.42,-1.75,-1.45,1.0,2,1010]]];
function kamarG(o,t,Cx){const C=Cx||kamera(t,PG,.8),dt=ej(t,393.1,394.5),sl=ej(t,393.3,394.3);
  const r=J.kamar3(o,C,t,{pintu:1,warm:lerp(.55,1,sj(t,392.8,394.2)),wp:[-.6,1.3,1.2],air:.15,gigil:.15*(1-sj(t,393.4,394.4)),demam:.35,muka:{sad:0,mouth:lerp(.1,.7,sj(t,393.4,394.4)),blink:ada(t,394.6,394.74,.07,.09)},rim:[[.4,-.3,[255,210,150],.5,.9]]});
  // the new blanket floats down
  J.kain(o,C,(u,v)=>{const x=lerp(r.hem+.04,-.6,u),z=lerp(2.4,1.41,v),f=1-sl,y=v>.9?.4:r.wy(x,Math.max(1.42,z))+.05,up=f*(1.0+.12*Math.sin(u*6+t*5)+.1*Math.sin(v*5+t*4));return[x+.35*f,y+up,z-.35*f]},16,10,{l:[-.4,.85,-.3],warna:(i,j,k,a)=>{const c=(Math.floor(i/2)+Math.floor(j/2))%2?[240,170,120]:[226,128,116],s=i===0||j===0?[255,226,190]:c;return mixc(s,k>.6?[255,236,206]:[110,50,80],Math.abs(k-.6)*.7)}});
  // friend sits on the edge of the bed and smooths the blanket
  const fx=-1.42,fz=1.12;at(o,C,fx,0,fz,g=>{disc(g,'rgba(50,16,44,.35)',0,0,.34,.06);rrct(g,'#8a5068',-.22,-.44,.44,.07,.02);for(const k of[-.18,.14])rrct(g,'#7a4460',k,-.4,.04,.4,.01);g.save();g.beginPath();g.rect(-2,-3,4,3.02);g.clip();g.translate(0,.3);fig(g,TM,{d:-1,sit:1,L:[-.44-.05*Math.sin(t*2.2)*dt,-.93-.12*(1-sl)],R:[-.3-.04*Math.sin(t*2.2+.4)*dt,-.9-.2*(1-sl)],tilt:-.1,plain:0},t);g.restore()});
  // the neighbour comes through the door with a tray
  const nx=lerp(1.35,.1,dt),jl=sj(t,392.9,393.15)*(1-sj(t,394.35,394.6)),nz=lerp(2.2,1.0,dt);at(o,C,nx,0,nz,g=>{fig(g,TG,{d:-1,plain:0,tilt:-.05,v:0,ft:T.kakiS(1.35-nx,.417,-1,jl).map((f,i)=>[lerp(i?.08:-.08,f[0],jl),f[1]]),frontArms:1,L:[-.34,-1.0],R:[-.16,-.98]},t);g.save();g.translate(-.3,-1.02+.006*Math.sin(t*4));rrct(g,'#b06a50',-.27,-.02,.54,.045,.015);g.fillStyle='#fff0dc';g.beginPath();g.moveTo(-.22,-.13);g.quadraticCurveTo(-.2,-.02,-.1,-.02);g.quadraticCurveTo(.0,-.02,.02,-.13);g.fill();disc(g,'#e8a04c',-.1,-.13,.12,.022);disc(g,'#7fae6e',-.12,-.135,.02,.008);disc(g,'#c0564c',-.06,-.13,.018,.008);rrct(g,'#9fd0c8',.09,-.14,.1,.12,.02);disc(g,'#c0705c',.14,-.14,.045,.012);g.restore()});
  for(const[k,w]of[[-.4,.24],[-.16,.12]]){const p=pr(C,nx+k,1.17,nz-.02);A.uapPita(o,p.x,p.y,p.s*.8,p.s*w,t,7,[255,240,220],.75)}{const p=pr(C,nx-.4,1.1,nz);glow(o,p.x,p.y,p.s*.7,[255,196,120],.4)}
  const q=pr(C,-1.7,1.1,1.4);glow(o,q.x,q.y,q.s*2.3,[255,186,120],.24);I.debu(o,t,50,[255,220,170],.65);return{C,r}}
// ---------- H: threads ----------
const PH=[[394.9,[-1.95,4.3,-3.2,-1.95,4.1,2,1080]],[396.1,[.6,4.7,-11.5,.7,4.4,2,1130]],[397.4,[1,4.85,-13.4,1,4.45,2,1130]]];
function benangH(o,t){const C=kamera(t,PH,.8),k=lin(t,395.15,396.9);T.kosan(o,C,t,{nyala:()=>1,benang:k,ku:{warm:1,mug:1,kucing:1,muka:{sad:0,mouth:.5},isi:(b,g)=>{b(-1.55,.75,g=>T.duduk(g,TM,t,{d:-1,L:[-.36,-.9],R:[-.2,-.88]}));b(-.75,1.5,g=>fig(g,TG,{d:-1,L:[-.3,-1.0],R:[-.1,-1.0]},t))}}});I.hujan(o,t,.4,{k:1,sl:.05,l:[0,1]});for(let i=0;i<40;i++){const u=((t*.12+sR(i,3651))%1),q=pr(C,lerp(-8,10,sR(i,3652))+.5*Math.sin(t+i),12*u,-1-2*sR(i,3653));if(q.D>.5)glow(o,q.x,q.y,10,[255,226,150],.7*k*Math.sin(Math.PI*u))}return{C}}
function dasar(o,t){if(t<382.15)return rumahA(o,t);if(t<384.82)return lorongB(o,t);if(t<386.42)return ketukC(o,t);if(t<388.85)return bukaD(o,t);if(t<391.95)return pesanE(o,t);if(t<393.2)return hujanF(o,t);if(t<395.15)return kamarG(o,t);return benangH(o,t)}
function gambar(o,t){dasar(o,t)}
function frame(t,o){const lap=(f,a,b,path,c=emas)=>{const u=lin(t,a,b);if(u>0&&u<1){const V=kanvas('lp26');f(V.g,t);A.lubang(o,V.c,path(u),1-u*.5,c)}};const q=dasar(o,t),kotak=(x,y,w,h,u,r=.3)=>{const e=ease(u)**1.6,ww=lerp(w,1300,e),hh=lerp(h,800,e),X=lerp(x,CX,e),Y=lerp(y,CY,e);return g=>g.roundRect(X-ww,Y-hh,ww*2,hh*2,Math.min(ww,hh)*r*(1-e*.7))};
  if(t<382.15)lap(lorongB,381.75,382.15,u=>{const p=pr(q,.95,LT+1.35,1);return kotak(p.x,p.y,p.s*.8,p.s*1.2,u,.02)});
  else if(t<384.82)lap(ketukC,384.5,384.82,u=>{const p=pr(q.C,1.87,LT+1.35,1);return A.bulat(lerp(p.x,CX,u),lerp(p.y,CY,u),2100*ease(u)**1.7)});
  else if(t<386.42)lap(bukaD,386.05,386.42,u=>kotak(q.X,q.Y,320,280,u,.16));
  else if(t<388.85)lap(pesanE,388.45,388.85,u=>kotak(CX+80,CY+60,60,120,u,.4));
  else if(t<391.95)lap(hujanF,391.62,391.95,u=>A.bulat(lerp(q.x,CX,u),lerp(q.y-80,CY,u),2100*ease(u)**1.7));
  else if(t<393.2)lap(kamarG,392.8,393.2,u=>{const p=pr(q.C,-2,LT+1.3,1);return kotak(p.x,p.y,p.s*1.7,p.s*1.3,u,.04)});
  else if(t<395.15){const u=lin(t,394.9,395.15);if(u>0){const V=kanvas('lp26');benangH(V.g,t);o.save();o.globalAlpha=sm(u);o.drawImage(V.c,0,0);o.restore()}}
  else if(t>=396.5)lap(g=>require('./adegan27.js').gambar(g,t),396.5,397.0,u=>{const p=pr(q.C,-3.3,LT+.75,1.4);return A.bulat(lerp(p.x,CX,u),lerp(p.y,CY,u),lerp(20,2200,ease(u)**2))});
  bokeh(o,t,9,[[255,190,130],[180,170,255],[255,150,140]],.42,91,12,22,80);akhiri(o,t,{b:.44,v:.54,vc:[12,8,34]})}
module.exports={frame,gambar,rumahA,lorongB,ketukC,bukaD,pesanE,hujanF,kamarG,benangH,KT};
