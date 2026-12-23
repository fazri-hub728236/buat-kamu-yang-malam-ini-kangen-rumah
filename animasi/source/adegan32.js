// Scene 32 (457.9-477): the photo of last week. Zoomed in, laid over the old one, one empty chair in a beam of light; and behind the paper, two hands that hold each other tightly.
const I=require('./inti.js'),A=require('./alat2.js'),R=require('./kos.js'),FT=require('./foto32.js'),T=require('./tiga.js'),{L,D,sj,ej,lin,ada,kf,jalur,lihat,goyang,kanvas,kaburKan,sinar,bokeh}=I;
const {W,H,CX,CY,TAU,cl,lerp,sm,ease,mixc,rgb,pr,wall,floorY,glow,at,st,disc,sR,rrct,HEART}=L;
const BUKA=458.2,KURSI=469.17;
const _f={};const kartu=v=>{if(_f[v])return _f[v];const Q=L.createCanvas(W,H);FT.foto(Q.getContext('2d'),lihat([.06,1.12,-2.45],[.06,.98,1.1],1560),3,v,{});return _f[v]=Q};
// ---------- A: the phone; the photo opens and two fingers pull it larger ----------
// Thumb and index finger touch two points of the photo and carry them along: scale = distance of the tips / distance at the touch.
const AN=A.AN,BC=[459.62,461.82],UC=[.515,.94],U_=330;
const bukaCubit=t=>{const q=lin(t,BC[0],BC[1]);return .05+.62*ease(q)};
const RT=t=>lerp(-.62,-1.02,sj(t,458.5,459.4))+.10*sj(t,459.6,461.8)+.012*Math.sin(t*1.3);
// the held point of the photo wanders to the middle of the glass while the hand opens (in phone widths)
const TG=t=>{const k=bukaCubit(t);return[.56*(k-.05),.06*(k-.05)]};
const poseT=t=>{const k=sj(t,458.42,459.1);return AN.campur(AN.POSE.tunjuk,AN.cubit(bukaCubit(t)),k)};
const Mt=(t,x=0,y=0)=>({x,y,u:U_,rot:RT(t),m:-1,yaw:.10});
const ujungT=(t,M=Mt(t))=>{const p=poseT(t);return[AN.ujung(M,p,0),AN.ujung(M,p,4)]};
const jarakT=t=>{const[a,b]=ujungT(t);return Math.hypot(a[0]-b[0],a[1]-b[1])};
const J0=jarakT(BC[0]),skala=t=>jarakT(cl(t,BC[0],BC[1]))/J0;
function hp(o,t){const u=lin(t,457.7,462.6),C=lihat([-1.2,1.25,-1.4],[-.9,1.4,3],1000);R.belakang(o,C,t,{jam:'01.00',jarum:[1,14,30]});const V=kanvas('b32');V.g.drawImage(o.canvas,0,0);kaburKan(o,V.c,14,1);I.rias(o,[4,6,30],.45,'source-over');
  const op=ej(t,BUKA,BUKA+.55),sk=skala(t),w=lerp(470,560,ease(u)),x=CX+lerp(60,0,u)+6*Math.sin(t*1.1),y=lerp(560,520,ease(u))+6*Math.sin(t*.9),K=kartu(1);A.hpDekat(o,x,y,w,.05*(1-op)+.015*Math.sin(t),t,(g,w,h)=>{A.chat(g,w,h,t,{jam:'01.00',P:[]});
    // the photo as a message, then full screen, then larger
    const a0=[w*.06,h*.3,w*.72,w*.72*.62],e=op,X=lerp(a0[0],0,e),Y=lerp(a0[1],h*.5-w*.36,e),ww=lerp(a0[2],w,e),hh=lerp(a0[3],w*.72,e);if(e>0){g.fillStyle=`rgba(8,6,28,${.94*e})`;g.fillRect(0,0,w,h)}else{rrct(g,'rgba(120,96,170,.9)',X-w*.02,Y-w*.02,ww+w*.04,hh+w*.04,w*.03)}
    g.save();g.beginPath();const zh=lerp(hh,Math.min(h,w*.72*sk),e),zy=lerp(Y,h*.5-zh/2,e);g.roundRect(X,zy,ww,zh,lerp(w*.03,0,e));g.clip();const iw0=ww>w*.99?0:0,q=Math.max(ww/W,hh/H)*(1+iw0)*sk,iw=W*q,ih=H*q,c0=[X+ww*.5+(UC[0]-.5)*W*Math.max(ww/W,hh/H),Y+hh*.5+(UC[1]-.5)*H*Math.max(ww/W,hh/H)],c=[c0[0]+w*TG(t)[0],c0[1]+w*TG(t)[1]];g.drawImage(K,c[0]-iw*UC[0],c[1]-ih*UC[1],iw,ih);g.restore();
    if(e<1){g.globalAlpha=1-e;g.fillStyle='rgba(236,238,255,.8)';g.font=`${w*.045}px QM`;g.fillText('00.40',X+ww-w*.13,Y+hh-w*.03);g.globalAlpha=1}},{cahaya:[255,196,140],sisi:-1});
  // one hand from the lower right: the index finger opens the photo, then thumb and finger pull it larger
  {const rot=.05*(1-op)+.015*Math.sin(t),cr=Math.cos(rot),sr=Math.sin(rot),L_=(a,b)=>[x+a*w*cr-b*w*sr,y+a*w*sr+b*w*cr],hb=1.95/2,kt=[L_(.10,-hb+.3*1.95+.36),[0,0]],pg=TG(t),mid=L_((UC[0]-.5)*Math.max(1,.72*W/H)+pg[0],(UC[1]-.5)*.72+pg[1]),po=poseT(t),M0=Mt(t),[ti,tj]=ujungT(t,M0),m0=[(ti[0]+tj[0])/2,(ti[1]+tj[1])/2];
    // position: tap on the message, a small breath away, then the middle of the two tips lies on the held point
    const kp=ease(lin(t,458.45,459.5)),A_=[kt[0][0]-ti[0],kt[0][1]-ti[1]],B_=[mid[0]-m0[0],mid[1]-m0[1]],msk=1-ej(t,457.7,458.12),tap=t<458.6?Math.exp(-(((t-BUKA)/.10)**2)):0,ang=Math.sin(Math.PI*kp),kel=ej(t,461.95,462.7),X_=lerp(A_[0],B_[0],kp)+520*msk+90*ang+30*kel*4,Y_=lerp(A_[1],B_[1],kp)+430*msk-0+190*ang-18*(1-tap)*(1-kp)+70*kel*3,tk=Math.max(tap,sj(t,459.42,459.62)*(1-sj(t,461.86,462.02)));
    if(tk>0){const E_=t<458.7?[ti]:[ti,tj];for(const q of E_)glow(o,q[0]+X_,q[1]+Y_,96,[255,220,168],.55*tk)}
    AN.tangan(o,X_,Y_,U_,M0.rot+.05*msk,po,{cermin:1,yaw:.10,lengan:{ke:[W+150+.35*(X_-CX),H+210+.3*(Y_-CY)],w1:.33},bay:{a:.40*(1-.35*(1-tk)),r:.05+.05*(1-tk),x:-.03-.05*(1-tk),y:.05+.09*(1-tk)},rims:[[-1.1,-.6,[206,218,255],.45,1.5]]})}
  I.debu(o,t,40,[210,216,255],.6);return{x,y,w:w*.46,h:w*.46*.72}}
// ---------- B: old and new slide over each other; the camera drifts from cheeks to backs to the third chair ----------
const PB=[[461.9,[-.60,1.24,-.62,-.78,1.15,1.1,1500]],[463.4,[-.66,1.2,-.48,-.74,1.12,1.1,1500]],[464.9,[-.1,1.18,-.5,-.02,1.1,1.1,1500]],[466.6,[-.42,1.1,-1.35,-.36,.95,1.1,1500]],[467.6,[-.2,1.08,-1.5,-.1,.92,1.1,1500]],[469.3,[.62,1.02,-1.1,.72,.9,1.1,1500]]];
function geser(o,t){const C=T.kam(t,PB,.35),b=jalur(t,[[461.9,[1]],[462.4,[.92]],[463.3,[.36]],[464.2,[.62]],[465.0,[.3]],[466.2,[.66]],[467.2,[.36]],[468.3,[.12]],[469.3,[-.1]]])[0]*W;
  const Vb=kanvas('br32');if(b<W)FT.foto(Vb.g,C,t,1,{kosong:0});if(b>0){FT.foto(o,C,t,0);I.rias(o,[150,96,70],.16,'source-over');I.rias(o,[255,196,120],.12)}
  o.save();o.beginPath();o.moveTo(b+40,0);o.lineTo(W+5,0);o.lineTo(W+5,H);o.lineTo(b-40,H);o.clip();o.drawImage(Vb.c,0,0);o.restore();
  // edge of the newer print: white border, shadow on the old one, a line of light
  const q=(d,c)=>{o.fillStyle=c;o.beginPath();o.moveTo(b+40+d[0],-5);o.lineTo(b+40+d[1],-5);o.lineTo(b-40+d[1],H+5);o.lineTo(b-40+d[0],H+5);o.fill()};for(let i=0;i<10;i++)q([-10-i*7,-3-i*7],`rgba(30,8,30,${.24*(1-i/10)})`);q([-22,2],'#f7ebe0');q([1,5],'rgba(120,60,70,.5)');for(let i=0;i<14;i++){const y=((sR(i,4441)+t*.05)%1)*H;glow(o,b+40-80*y/H-10,y,26,[255,232,180],.5)}I.debu(o,t,36,[255,226,180],.6)}
// ---------- C: one empty chair ----------
function kursi(o,t){const u=lin(t,468.9,472.2),a=lerp(.62,.18,ease(u)),r=lerp(2.5,2.05,u),C=goyang(lihat([.92+r*Math.sin(a),lerp(.42,.62,u),1.1-r*Math.cos(a)],[.96,.72,1.12],1350),t,.6),X=FT.XK,Z=FT.ZD;const G=o.createLinearGradient(0,0,0,H);G.addColorStop(0,'#0a0820');G.addColorStop(1,'#1c1030');o.fillStyle=G;o.fillRect(0,0,W,H);floorY(o,C,-7,9,0,-3,7,'#1a0f2c');for(let i=-14;i<20;i++){const p=pr(C,i*.46,0,-2),q=pr(C,i*.46,0,7);if(p.D>.3)st(o,1.6,'rgba(255,190,140,.07)',[[p.x,p.y],[q.x,q.y]])}for(let j=0;j<16;j++){const p=pr(C,-7,0,-1+j*.5),q=pr(C,9,0,-1+j*.5);if(p.D>.3&&q.D>.3)st(o,1.6,'rgba(255,190,140,.06)',[[p.x,p.y],[q.x,q.y]])}
  // the beam: cone of light, pool on the floor, dust inside it
  const p0=pr(C,X,0,Z),s=p0.s,on=.35+.65*sj(t,468.95,KURSI+.1);I.cahaya4(o,g=>{for(const[w,al]of[[1.35,.15],[.95,.2],[.55,.2]]){const q=g.createLinearGradient(0,0,0,p0.y);q.addColorStop(0,rgb([255,226,170],al*on*1.3));q.addColorStop(1,rgb([255,180,110],al*on*.6));g.fillStyle=q;g.beginPath();g.moveTo(p0.x-s*(.75+.1*w),-20);g.lineTo(p0.x-s*(.75-.2*w),-20);g.lineTo(p0.x+s*w*.8,p0.y+s*.02);g.lineTo(p0.x-s*w*.8,p0.y+s*.02);g.fill()}},1);for(const[k,al]of[[1.15,.35],[.8,.35],[.5,.3]])disc(o,rgb([255,176,104],al*on*.7),p0.x,p0.y,s*k*.9,s*k*.24);
  // long shadow, the chair, the shirt
  o.save();o.globalAlpha=.5;o.fillStyle='#0c0618';o.beginPath();const q1=pr(C,X-.27,0,Z+.2),q2=pr(C,X+.27,0,Z+.2),q3=pr(C,X+.75,0,Z+1.3),q4=pr(C,X+.1,0,Z+1.35);o.moveTo(q1.x,q1.y);o.lineTo(q2.x,q2.y);o.lineTo(q3.x,q3.y);o.lineTo(q4.x,q4.y);o.fill();o.restore();FT.kursiKayu(o,C,X,Z,{baju:(g,z)=>FT.bajuGantung(g,C,X,z,t)});
  // for a breath, someone of light still sits there, then becomes dust
  const gh=.5*(1-sj(t,469.6,470.9));if(gh>.01){const V=kanvas('hn32'),P=I.pose({hip:[0,-.53],neck:[0,-1.17],head:[0,-1.385],ht:-.08,rl:[[.1,-.5],[.09,-.02]],ll:[[-.1,-.5],[-.09,-.02]],rh:[.12,-.56],lh:[-.13,-.56]});I.tokoh(V.g,C,X,0,Z-.05,P,t,{mouth:.8,aura:.2});o.save();o.globalCompositeOperation='lighter';o.globalAlpha=gh;o.drawImage(V.c,0,0);o.restore()}
  for(let i=0;i<120;i++){const v=t-469.7-.9*sR(i,4442),a_=sR(i,4443)*TAU;if(v>0&&v<2.4){const p=pr(C,X+.28*(sR(i,4444)-.5)*1.3+.12*v*Math.cos(a_),.5+1.0*sR(i,4445)+.28*v,Z-.05+.1*v*Math.sin(a_));glow(o,p.x,p.y,s*.018,[255,236,200],.8*sm(v*4)*(1-sm((v-1.2)/1.2)))}const y=((sR(i,4446)-t*.03)%1+1)%1,d=pr(C,X+(sR(i,4447)-.6)*.9*(1.1-y*.4),y*2.4,Z+(sR(i,4448)-.5)*.9);disc(o,rgb([255,236,196],.55*on*(.4+.6*Math.sin(t*1.3+i)**2)),d.x,d.y,1.2+1.6*sR(i,4449))}
  return{x:p0.x,y:p0.y-s*.7}}
// ---------- D: the smiling photo turns; behind the paper ----------
// two hands that hold each other, seen close: his (darker, sleeve teal) in front, hers comes from the right; her fingers close over the back of his hand
function jemari(g,X,Y,s,t){const u=s*1.12*(1+.008*Math.sin(t*2.2)),AN=require('./anatomi.js'),k=.5+.5*Math.sin(t*2.1),r=2.30,A_={x:X-.33*u,y:Y-.30*u},B_={x:X+.33*u,y:Y-.34*u},c1=AN.kulit('#c98f70'),c2=AN.kulit('#ecb794'),pB={j:[[.62,1.42,.62],[.66,1.46,.64],[.70,1.46,.64],[.74,1.40,.62]],s:.12,t:[.62,.52,.30,.30+.10*k,.4]},pA={j:[[.34,.62,.42],[.38,.66,.44],[.42,.68,.44],[.48,.66,.42]],s:.16,t:[.50,.40,.26,.24-.08*k,.3]},l=(d,c)=>({ke:[X+d*3.75*u,Y-3.35*u],w1:.36,baju:{c,u:.46,k:1.5,k1:1.75}}),rim=[[0,1.0,[255,206,140],.42,1.5]];
  for(const[d,c]of[[-1,'rgb(96,146,140)'],[1,'rgb(132,102,178)']])disc(g,c,X+d*3.7*u,Y-3.3*u,.62*u);
  AN.tangan(g,B_.x,B_.y,u,-r,pB,{telapak:1,warna:c2,lengan:l(1,[[166,132,208],[84,62,132]]),bay:0,rims:rim});
  AN.tangan(g,A_.x,A_.y,u,r,pA,{cermin:1,warna:c1,lengan:l(-1,[[126,178,170],[52,92,92]]),bay:{a:.34,r:.05,x:.03,y:.05},rims:rim});
  AN.tangan(g,B_.x,B_.y,u,-r,pB,{telapak:1,warna:c2,bagian:'jari',mulai:.45,lengan:0,bay:{a:.34,r:.04,x:.02,y:.04},rims:rim})}
function belakangFoto(g,x,y,w,h,t,z){ // back of the print; light from the front shines through, two people from behind
  g.save();g.beginPath();g.rect(x-w/2,y-h/2,w,h);g.clip();const G=g.createLinearGradient(0,y-h/2,0,y+h/2);G.addColorStop(0,'#3a2242');G.addColorStop(.6,'#5c3248');G.addColorStop(1,'#2a1836');g.fillStyle=G;g.fillRect(x-w/2,y-h/2,w,h);glow(g,x,y-h*.1,w*.5,[255,170,110],.4);for(let i=0;i<5;i++)I.sinar(g,x+w*(-.3+.15*i),y-h*.6,Math.PI*.5+(i-2)*.12,h*1.3,6,h*.18,[255,206,150],.06);
  const s=h*.17*z,Y=y+h*.03;g.translate(x,Y);g.scale(s,s);g.lineCap=g.lineJoin='round';
  // two backs, close together
  const pg=(k,c,hc)=>{const G=g.createLinearGradient(k*4.2,-6,k*1.2,-1);G.addColorStop(0,c[0]);G.addColorStop(.7,c[1]);G.addColorStop(1,c[2]);g.fillStyle=G;g.beginPath();g.moveTo(k*2.1,9);g.bezierCurveTo(k*1.95,2,k*2.3,-2.2,k*2.75,-3.7);g.bezierCurveTo(k*3.2,-4.7,k*5.0,-4.8,k*5.6,-4.0);g.lineTo(k*6.9,9);g.fill();g.save();g.clip();g.fillStyle=k<0?'#2c3560':'#43306e';g.beginPath();g.moveTo(k*1.5,3.0);g.quadraticCurveTo(k*4,3.5,k*7,3.0);g.lineTo(k*7,9.2);g.lineTo(k*1.5,9.2);g.fill();g.strokeStyle='rgba(20,8,30,.35)';g.lineWidth=.12;g.beginPath();g.moveTo(k*1.5,3.0);g.quadraticCurveTo(k*4,3.5,k*7,3.0);g.stroke();g.restore();g.strokeStyle='rgba(20,8,30,.3)';g.lineWidth=.07;for(let i=0;i<4;i++){g.beginPath();g.moveTo(k*(3.1+i*.6),-3.6+.3*i);g.quadraticCurveTo(k*(3.0+i*.62),1,k*(2.9+i*.85),9);g.stroke()}g.strokeStyle='rgba(255,206,150,.4)';g.lineWidth=.08;g.beginPath();g.moveTo(k*2.12,9);g.bezierCurveTo(k*1.97,2,k*2.32,-2.2,k*2.77,-3.7);g.stroke();hc()};
  pg(-1,['#244648','#46716e','#5f8f8a'],()=>{disc(g,'#c98f70',-4.15,-5.5,.62,.7);disc(g,'#f1edf6',-4.15,-6.0,1.12,1.05);g.fillStyle='#3a2c4a';g.beginPath();g.moveTo(-5.3,-6.4);g.lineTo(-5.05,-7.6);g.quadraticCurveTo(-4.15,-7.85,-3.25,-7.6);g.lineTo(-3.0,-6.4);g.quadraticCurveTo(-4.15,-6.1,-5.3,-6.4);g.fill()});
  pg(1,['#3a2c66','#6a4f9c','#8a68b8'],()=>{const G=g.createLinearGradient(2.8,-7.6,5.4,-3);G.addColorStop(0,'#d95a92');G.addColorStop(1,'#8a2c62');g.fillStyle=G;g.beginPath();g.moveTo(2.95,-6.0);g.bezierCurveTo(2.9,-7.9,5.4,-7.9,5.35,-6.0);g.bezierCurveTo(5.5,-4.9,6.1,-4.2,5.9,-2.9);g.quadraticCurveTo(4.2,-1.9,2.45,-2.8);g.bezierCurveTo(2.35,-4.2,2.9,-4.9,2.95,-6.0);g.fill();g.strokeStyle='rgba(255,190,214,.35)';g.lineWidth=.07;for(let i=0;i<4;i++){g.beginPath();g.moveTo(3.3+i*.5,-5.6+.1*i);g.quadraticCurveTo(3.0+i*.6,-4.2,2.9+i*.75,-2.7);g.stroke()}});
  glow(g,0,0,2.6,[255,190,130],.4);g.restore();g.save();g.beginPath();g.rect(x-w/2,y-h/2,w,h);g.clip();jemari(g,x,Y,s,t);g.restore()}
function kertasFoto(o,t){const u=lin(t,471.6,477.3),th=Math.PI*ease(cl((t-473.15)/1.35)),cs=Math.cos(th),z=t<473.8?lerp(.86,.94,lin(t,471.4,473.2)):lerp(1.0,1.42,ej(t,474.0,476.6)),w=1500*z,h=w*9/16,X=CX,Y=CY-10,G=o.createRadialGradient(CX,CY,60,CX,CY,1150);G.addColorStop(0,'#3c2140');G.addColorStop(.5,'#1a0f34');G.addColorStop(1,'#070618');o.fillStyle=G;o.fillRect(0,0,W,H);
  // a string of tiny lights and other prints far behind
  for(let i=0;i<10;i++){const d=i%2?1:-1,x=CX+d*(500+90*i)+(-300*Math.sin(th)*(.5+.1*i)),y=150+((i*197)%800)+12*Math.sin(t*.8+i);D.kertas(o,x,y,150+8*i,.2*Math.sin(i*3+t*.3),1,i%8,.34,.2)}for(let i=0;i<30;i++){const x=(i+.5)*W/30-120*Math.sin(th),y=60+34*Math.sin(i*.75)+5*Math.sin(t+i);glow(o,x,y,16,[255,206,140],.55+.25*Math.sin(t*1.6+i*2))}
  // the print in perspective: vertical strips of a card that turns around its middle
  const V=kanvas('kf32');const muka=cs>0;if(muka)V.g.drawImage(kartuSenyum(),0,0);else belakangFoto(V.g,CX,CY,W,H,t,lerp(.44,1.7,ej(t,474.0,476.5)));const g=V.g;g.strokeStyle='#f7ebe0';g.lineWidth=52;g.strokeRect(0,0,W,H);
  const F=2600,sn=Math.sin(th),n=Math.abs(sn)<.02?1:64;o.save();for(let i=0;i<n;i++){const j=sn>0?(cs>0?i:n-1-i):i,u0=(j/n-.5)*w,u1=((j+1)/n-.5)*w,pj=v=>{const zz=F+v*sn;return[X+v*cs*F/zz,F/zz]},a=pj(u0),b=pj(u1),sx=muka?j/n*W:(1-(j+1)/n)*W;let xa=a[0],xb=b[0],ha=a[1]*h,hb=b[1]*h,sxx=sx;if(xb<xa){[xa,xb]=[xb,xa];[ha,hb]=[hb,ha]}if(xb-xa<.3)continue;const hm=(ha+hb)/2;o.drawImage(V.c,sxx,0,W/n,H,xa,Y-hm/2,xb-xa+.8,hm)}o.restore();
  const cv=lerp(0,.4,Math.abs(sn));if(Math.abs(cs)>.05&&sn>.02){}I.debu(o,t,60,[255,224,176],.7);glow(o,CX+500*Math.sin(th),Y-100,520,[255,190,130],.16*Math.abs(sn))}
let _s;const kartuSenyum=()=>{if(_s)return _s;const Q=L.createCanvas(W,H);FT.foto(Q.getContext('2d'),lihat([-.3,1.06,-1.15],[-.3,.98,1.1],1500),3,1,{senyum:1});return _s=Q};
const S=[{a:0,f:hp},{a:462.35,d:.5,f:geser,p:T.kotak(q=>[q.x,q.y,q.w,q.h],.02),c:[255,206,150]},{a:KURSI-.02,d:.35,f:kursi},{a:471.75,d:.45,f:kertasFoto}];
function gambar(o,t){return T.urut(o,t,S,'tr32')}
function frame(t,o){o.save();gambar(o,t);o.restore();const w=1-sj(t,457.9,458.12);if(w>0){const V=kanvas('dr31');const A31=require('./adegan31.js');A31.gambar(V.g,457.9);A31.warna(V.g,457.9);o.save();o.globalAlpha=w;o.drawImage(V.c,0,0);o.restore()}bokeh(o,t,7,[[255,190,120],[190,160,255],[255,150,150]],.4*(1-w),440,10,24,80);T.selesai(o,t,{b:.17+.01*w,k:.3+.1*w,...(w>0?{v:lerp(.55,.66,w),vc:mixc([5,6,24],[24,8,28],w)}:{})})}
module.exports={frame,gambar,jemari};
