// Scene 53 (753.3-766): the very first flight of the film again, but at dawn. The golden ring from the childhood field crosses the whole city; nobody here ever stopped being called.
const I=require('./inti.js'),K=require('./kota.js'),O=require('./orang.js'),P=require('./pagi.js'),T=require('./tiga.js'),A1=require('./adegan1.js'),A52=require('./adegan52.js'),A54=require('./adegan54.js'),Q=require('./cincin.js'),{L,D,sj,ej,lin,ada,kf,lihat,goyang,kanvas,kabur,bokeh,sinar,bintang}=I;
const {W,H,CX,CY,TAU,cl,lerp,sm,ease,mixc,rgb,pr,wall,glow,at,st,disc,sR,rrct,fig}=L;
const PULANG=757.91,KH=[0,330]; // the ring comes from behind the last houses
const hzOf=C=>pr(C,C.x+4000*C.ys,0,C.z+4000*C.yc).y;
// the city of scene 1, woken up: same houses, morning colours, the dawn sky behind them
function kotaPagi(o,C,t,u,q={}){const tl=t-753.05,V=P.tanpaLangit('kota53',g=>{I.gulir(g,C.roll||0);K.kota(g,C,tl,{amb:q.amb||(()=>0),A:q.A||0,kereta:q.kereta??1,t0:q.t0??3.5,cermin:q.cermin||0,toko:q.toko});if(q.isi)q.isi(g)});P.warnai(V,P.campurR(P.RAMP.fajar,P.RAMP.pagi,cl(u*1.5-.2)),q.ke??.36);{const g=V.g,w=hzOf(C);g.save();g.globalCompositeOperation='source-atop';I.gulir(g,C.roll||0);const G=g.createRadialGradient(q.sx??1180,w,60,q.sx??1180,w,1500);G.addColorStop(0,'rgba(255,196,110,.62)');G.addColorStop(.4,'rgba(255,164,96,.30)');G.addColorStop(1,'rgba(255,140,110,0)');g.fillStyle=G;g.fillRect(-300,-300,W+600,H+600);g.restore()};
  o.save();I.gulir(o,C.roll||0);const hz=hzOf(C),sk=P.langit(o,hz,t,u,{sx:q.sx??1180,dx:-C.yw*C.f*.9,bintang:.6});D.bukit(o,hz+4,300-C.yw*C.f*.5,rgb(mixc([70,66,140],[210,146,160],u)),120,3,1);if(q.diSkai)q.diSkai(o,sk,hz);o.restore();o.drawImage(V.c,0,0);
  o.save();I.gulir(o,C.roll||0);glow(o,sk.sx,hz-10,900,[255,196,130],.30,240);
  // mist between the walls of the street
  for(let i=0;i<9;i++){const p=pr(C,(sR(i,8401)-.5)*60+5*Math.sin(t*.2+i),2+3*sR(i,8402),-70+i*22);if(p.D>9)glow(o,p.x,p.y,Math.min(900,p.s*20),[255,206,186],.10*cl((p.D-9)/20),Math.min(200,p.s*4))}o.restore();return{hz,sk}}
// things on the roofs that pass close to the lens
function atapDekat(g,C,t){const it=[[-30,38,-160,0],[-6,30.5,-128,1],[3.2,27,-112,2],[-13,24,-92,3],[8.5,21,-86,0]];for(const[x,y,z,k]of it){const p=pr(C,x,y,z);if(p.D<1.2||p.D>42||p.x<-900||p.x>W+900)continue;const a=cl((p.D-1.2)/2);kabur(g,cl(15-p.D*.8,0,11)+.2,g=>at(g,C,x,y,z,g=>{if(k===0){for(const q of[-1,1])st(g,.16,'#4a2a56',[[q*.9,9],[q*.7,0]]);const G=g.createLinearGradient(-1.3,0,1.3,0);G.addColorStop(0,'#7a4468');G.addColorStop(1,'#f0a486');rrct(g,G,-1.3,-2.6,2.6,2.7,.3);st(g,.07,'rgba(255,226,190,.6)',[[-1.25,-1.7],[1.25,-1.7]])}
    else if(k===1){st(g,.12,'#54305e',[[0,7],[0,-3]]);for(let i=0;i<5;i++)st(g,.08,'#54305e',[[-1.1+i*.12,-2.8+i*.6],[1.1-i*.12,-2.8+i*.6]]);for(const q of[-.7,.1,.6])at_burung(g,q,-2.85,t+q*7)}
    else if(k===2){rrct(g,'#5c3560',-6,0,5.4,.5,.05);rrct(g,'#47284f',-6,.4,5.2,9,.05);g.save();g.translate(-2.2,0);g.scale(1.55,1.55);P.kucing(g,t,{buka:1});g.restore()}
    else{st(g,.07,'#54305e',[[-2.6,8],[-2.6,-1.8]]);st(g,.07,'#54305e',[[2.6,8],[2.6,-1.8]]);st(g,.03,'#8a5a86',[[-2.6,-1.7],[0,-1.35],[2.6,-1.7]]);['#e8918a','#f2c078','#8fa8c8','#d97a90'].forEach((c,i)=>{g.fillStyle=c;g.beginPath();const X=-2.1+i*1.1,b=.12*Math.sin(t*3+i);g.moveTo(X,-1.45);g.lineTo(X+.8,-1.42);g.lineTo(X+.75+b,.1);g.lineTo(X+.05+b,.12);g.fill()})}}),a)}}
// a sparrow on an antenna
const at_burung=(g,x,y,t)=>{const h=Math.max(0,Math.sin(t*2.1))**8*.06;g.save();g.translate(x,y-h);g.fillStyle='#6a3a50';g.beginPath();g.ellipse(0,-.15,.17,.115,-.25,0,TAU);g.fill();disc(g,'#7d4658',.14,-.27,.085);g.beginPath();g.moveTo(-.12,-.12);g.lineTo(-.36,-.03);g.lineTo(-.12,-.05);g.fill();g.fillStyle='#f2b45a';g.beginPath();g.moveTo(.21,-.29);g.lineTo(.29,-.26);g.lineTo(.21,-.24);g.fill();g.restore()};
const KF=[[752.9,[-25,53.5,-201,8,14,-70,1050,-.02]],[753.3,[-24,52,-196,8,14,-70,1050,-.02]],[755.5,[-13,37,-146,6,12,-52,1080,.05]],[757.4,[-3,24.5,-104,3,8,-30,1100,-.035]],[758.4,[.8,21.0,-90,0,7,-10,1110,.0]]];
function terbang(o,t){const C=T.kam(t,KF,1.6),u=lerp(.48,.62,lin(t,753,758));kotaPagi(o,C,t,u,{diSkai:(g,sk,hz)=>{P.kawan(g,t,CX-300+(t-753)*95,hz-250,9,15,'rgba(70,40,90,.9)',1,1);P.kawan(g,t,CX+640-(t-753)*60,hz-370,6,10,'rgba(90,54,104,.8)',-1,2)}});
  o.save();I.gulir(o,C.roll||0);atapDekat(o,C,t);for(let i=0;i<9;i++){const x=(sR(i,8411)-.5)*70,z=-150+i*17,p=pr(C,x,18+10*sR(i,8412),z);if(p.D<6)continue;P.uap(o,p.x,p.y,p.s*4,p.s*9,t+i,.16*cl((p.D-6)/10),[255,220,200],i*3,5)}o.restore();
  // the light that was held in the hands flies ahead
  {const p=pr(C,C.x*.4+2.4*Math.sin(t*1.3),lerp(30,13,lin(t,753.3,757.8))+1.3*Math.sin(t*1.9),C.z+27+8*Math.sin(t*.7));for(let i=0;i<20;i++){const s=t-i*.045,q=pr(C,C.x*.4+2.4*Math.sin(s*1.3)-i*.02,lerp(30,13,lin(s,753.3,757.8))+1.3*Math.sin(s*1.9)+i*.10,C.z+27+8*Math.sin(s*.7)-i*.42);if(q.D>1)glow(o,q.x,q.y,30*(1-i/20)+4,[255,214,130],.42*(1-i/20))}bintang(o,p.x,p.y,34,[255,240,196],.95,t*.3);glow(o,p.x,p.y,110,[255,206,120],.5)}
  P.kawan(o,t*1.2,lerp(-500,2300,lin(t,754.2,757.2)),330,7,44,'#5a3358',1,5);I.debu(o,t,50,[255,230,200],.7);bokeh(o,t,9,[[255,196,150],[220,180,255],[255,226,170]],.5,251,14,30,100);return{x:CX,y:hzOf(C)-40}}
// ---------- the ring over the whole city ----------
const R_=t=>{const u=(t-PULANG)/2.7;return u<=0?0:680*(.30*u+.70*u*u*(3-2*Math.min(1,u))*.9)};
const KG=[[757.3,[2,58,-176,0,6,40,900]],[759,[0,66,-172,0,4,40,890]],[761,[-3,70,-160,0,2,20,900]]];
function kotaGelang(o,t){const C=T.kam(t,KG,1.2),r=R_(t),a=sj(t,PULANG,PULANG+.15),am=b=>sm((r-Math.hypot(b.cx-KH[0],b.cz-KH[1]))/26);kotaPagi(o,C,t,.64,{kereta:1,t0:4,amb:am,A:.25*sj(t,758.4,760.4),ke:.42,diSkai:(g,sk,hz)=>P.kawan(g,t,CX+200+(t-757)*60,hz-190,8,11,'rgba(80,46,96,.85)',1,3)});
  const h=pr(C,KH[0],2,KH[1]),f=ada(t,PULANG,PULANG+.35,.10,1.3);glow(o,h.x,h.y,760,[255,214,130],.62*f,230);sinar(o,h.x,h.y,-Math.PI/2,520,60,420,[255,220,150],.26*f);if(a>0)Q.kota(o,C,{x:KH[0],z:KH[1],r,a},t,7);
  // second, softer wave
  const r2=R_(t-.55);if(r2>4)Q.kota(o,C,{x:KH[0],z:KH[1],r:r2,a:.45},t+3,5);
  // windows answer with a spark when the light goes by
  for(const b of K.KB){const d=Math.hypot(b.cx-KH[0],b.cz-KH[1]),q=(r-d)/70;if(q<=0||q>=1)continue;const p=pr(C,b.cx,b.h+1,b.cz);if(p.D<4||p.x<-60||p.x>W+60)continue;glow(o,p.x,p.y-34*q,Math.min(90,p.s*3)+10,[255,220,140],.5*Math.sin(Math.PI*q));bintang(o,p.x,p.y-60*q,10+p.s*.6,[255,238,190],.9*Math.sin(Math.PI*q),q*2)}
  I.debu(o,t,60,[255,230,180],.8);bokeh(o,t,9,[[255,206,140],[255,180,160]],.45,257,14,30,100);return{x:h.x,y:h.y}}
// ---------- down in the street everybody lifts the head ----------
const T0=760.95,ORG=[[-3.3,-5.2,0,.4],[3.7,-3.8,3,-.4],[-1.9,-.6,7,.5],[1.9,.8,2,-.3],[-5.7,3.8,11,.3],[5.5,5.0,6,-.5],[-1.5,6.0,4,.2],[1.4,8.2,9,-.2]];
const KJ=[[759.8,[.5,.72,-11.6,-.3,1.75,4,1040]],[761.4,[.2,1.05,-10.6,0,1.8,6,1080]],[763.6,[-.5,1.7,-9.4,.2,2.0,8,1100]]];
function jalan(o,t){const C=T.kam(t,KJ,.7),v=26,rr=t>T0-.9?(t-T0+.9)*v*1.0:0,Z0=30,amb=b=>sm((rr-(Z0-b.cz)+8)/16);
  const isi=g=>{};kotaPagi(o,C,t,.60,{kereta:0,cermin:.9,toko:1,amb,A:.35*sj(t,760.4,761.6),sx:960,ke:.40,isi});
  const wv=(x,z)=>sm((rr-(Z0-z)+.6)/1.6),Qs=ORG.map(q=>[q[1],q]).sort((a,b)=>b[0]-a[0]);let dr=0;const ring=()=>{if(rr>0&&rr<46)Q.kota(o,C,{x:0,z:Z0,r:rr,a:1-sm((rr-36)/8)},t,1.5)};
  for(const[z,[x,,i,d]]of Qs){const k=wv(x,z),n=ada(t,T0-.9+(Z0-z)/v,T0-.6+(Z0-z)/v,.15,1.6);const p=pr(C,x,0,z);if(p.D<1)continue;at(o,C,x,0,z,g=>{disc(g,'rgba(50,20,60,.35)',0,.01,.34,.06);fig(g,O.GAYA[i%O.GAYA.length],{h:1,d:d*(1-.7*k),v:0,plain:0,laugh:0,tilt:-.10*k*Math.sign(d),L:[-.13-.04*(1-k),lerp(-.78,-1.13,k)],long:i%3===0},t+i);L.gl(g,0,-1.12,.55,[255,206,120],.55*k);disc(g,rgb([255,244,206],k),.0,-1.12,.035*k)});if(n>0){const c=pr(C,x,1.1,z);bintang(o,c.x,c.y,c.s*.34*n,[255,236,180],.8*n,t)}}
  ring();
  // a cat on the steps, sparrows that fly up in front of the light
  at(o,C,-2.4,.72,8.0,g=>{g.scale(.42,.42);P.kucing(g,t,{buka:1})});for(let i=0;i<12;i++){const u=(t-T0-.25-.4*sR(i,8421))/2;if(u<=0||u>=1)continue;const p=pr(C,(sR(i,8422)-.5)*5+4*u*(i%2?1:-1),.1+5.2*u,2+4*sR(i,8423)-6*u);if(p.D>1)D.burung(o,p.x,p.y,p.s*.17,t*1.6+i,'#5a3358',i%2?1:-1,0)}
  I.debu(o,t,60,[255,230,190],.8);bokeh(o,t,10,[[255,206,140],[255,180,160],[220,190,255]],.5,263,14,30,110);return{x:CX,y:430}}
// ---------- one ring opens into three; every one of them holds a memory ----------
const KA=[[762.9,[0,11.5,-17,0,9.4,40,900]],[766.4,[0,14.5,-13,0,10.6,40,930]]],PS=[[430,400,250],[962,300,262],[1492,410,250]];
function tigaCincin(o,t){const C=T.kam(t,KA,.9),b=ej(t,763.75,764.75),u=.66,al=[A54.meja,A54.telepon,A54.sakit],tt=[767.0,768.9,770.9];P.atap(o,C,t,u,{kereta:-60+(t-763)*17,zk:74});P.kawan(o,t,lerp(200,1400,lin(t,763,766)),170,9,14,'rgba(90,50,90,.85)',1,4);
  const zm=lin(t,765.35,766),br=8*Math.sin(t*1.3);
  for(const i of[0,2,1]){const q=PS[i],x=lerp(CX,q[0],b),y=lerp(330,q[1],b)+br*(i-1),r=lerp(300,q[2],b)*(1+.02*Math.sin(t*2+i))*(.55+.45*ej(t,763.1,763.7)),k=sj(t,764.05+i*.16,764.7+i*.16);glow(o,x,y,r*1.7,[255,206,120],.30);
    if(k>0){const V=kanvas('ck53');al[i](V.g,tt[i]+(t-764.6)*.45);o.save();o.globalAlpha=k;o.beginPath();o.arc(x,y,r*.965,0,TAU);o.clip();const s=r*2/900;const cx=[CX+60,CX-60,CX][i],cy=[520,470,430][i];o.drawImage(V.c,x-cx*s,y-cy*s,W*s,H*s);const G=o.createRadialGradient(x,y,r*.6,x,y,r);G.addColorStop(0,'rgba(120,40,40,0)');G.addColorStop(1,'rgba(120,50,40,.55)');o.fillStyle=G;o.fillRect(x-r,y-r,r*2,r*2);o.fillStyle='rgba(255,240,210,.16)';o.beginPath();o.ellipse(x-r*.38,y-r*.50,r*.34,r*.14,-.7,0,TAU);o.fill();o.restore()}
    Q.cincin(o,x,y,r,t+i*2,1,{n:26,c:[[255,206,120],[255,214,150],[255,190,130]][i]})}
  if(b>0&&b<1)for(let i=0;i<40;i++){const q=PS[i%3],w=cl(b*1.3-.3*sR(i,8431));glow(o,lerp(CX,q[0],w)+90*(sR(i,8432)-.5),lerp(330,q[1],w)+160*(sR(i,8433)-.5),10,[255,226,150],.8*Math.sin(Math.PI*w))}
  I.debu(o,t,50,[255,230,190],.7);bokeh(o,t,9,[[255,206,140],[255,180,160]],.45,269,14,30,100);return{x:PS[0][0],y:PS[0][1]}}
const S=[{a:0,f:A52.dekap},{a:753.85,d:.5,f:terbang,p:T.iris(q=>q.x,q=>q.y),c:[255,232,180]},{a:757.8,d:.45,f:kotaGelang},{a:760.35,d:.45,f:jalan},{a:763.3,d:.5,f:tigaCincin,p:T.iris(q=>q.x,q=>q.y),c:[255,220,150]},{a:765.98,d:.48,f:A54.meja,p:T.iris(q=>q.x,q=>q.y),c:[255,214,140]}];
function gambar(o,t){return T.urut(o,t,S,'tr53')}
function frame(t,o){o.save();gambar(o,t);o.restore();T.selesai(o,t,{b:.16,k:.24})}
module.exports={frame,gambar,kotaPagi};
