// Scene 54 (766-778): three sentences, three rings. From the dinner table, from the phone, from the sick bed. They were always the same word; together they are the front door of childhood.
const I=require('./inti.js'),R=require('./kos.js'),M=require('./makan.js'),J=require('./ranjang.js'),AN=require('./anatomi.js'),T=require('./tiga.js'),S_=require('./desa.js'),A2=require('./adegan2.js'),A7=require('./adegan7.js'),Q=require('./cincin.js'),{L,D,sj,ej,lin,ada,kf,lihat,goyang,pose,tokoh,kedip,kanvas,bokeh,sinar,bintang}=I;
const {W,H,CX,CY,TAU,cl,lerp,sm,ease,mixc,rgb,pr,wall,glow,at,st,disc,sR,rrct}=L;
const T1=766.10,T2=768.00,T3=770.20,T4=775.03,RX=S_.RX,RZ=S_.RZ;
// ---------- "Sudah makan?" ----------
const KM=[[765.4,[1.0,1.75,-2.9,1.9,1.12,1.4,1010]],[767,[1.35,1.62,-2.55,2.0,1.10,1.4,1040]],[768.4,[1.6,1.52,-2.2,2.05,1.08,1.4,1070]]];
function meja(o,t){const C=T.kam(t,KM,.6),k=sj(t,T1,T1+.5);M.ruangMakan(o,C,t,{});M.keluarga(o,C,t,{});
  // the small one on its own chair, spoon in hand
  {const x=M.KURSI,z=1.22,s=.80,sv=.5+.5*Math.sin((t-765.4)*2.6),h=[.15-.07*sv,lerp(-1.13,-1.47,sv)];const P=pose({hip:[0,-.8],neck:[0,-1.455],head:[.01,-1.685],ht:.05*Math.sin(t*1.4),ex:.03,ra:[[.27,-1.08],h],la:[[-.25,-1.06],[-.15,-.99]]});at(o,C,x,0,z+.10,g=>{rrct(g,'#7a3444',-.24,-1.18,.48,.12,.04);for(const q of[-.17,-.06,.06,.17])st(g,.03,'#7a3444',[[q,-1.08],[q,-.55]])});tokoh(o,C,x,0,z,P,t,{...T.TK,sc:s,hz:1.2,mouth:.95,blink:kedip(t),aura:.12,auraC:[255,220,160],dim:0,rims:[[.5,-1.9,[255,206,130],.8,1.1]],lagi:g=>{g.save();g.translate(h[0]+.02,h[1]-.02);g.rotate(lerp(.5,-.75,sv));st(g,.022,'#fff4e0',[[0,.04],[.0,-.15]]);disc(g,'#ffe9c4',0,-.18,.040,.054);g.restore()}})}
  M.mejaPanjang(o,C,t,{x0:M.XB,x1:4.35});M.hidangan(o,C,t,{kosong:.4*k,uap:t});M.pemanggil(o,C,t,{ht:-.05});
  const c=pr(C,1.95,M.Y+.12,.55);glow(o,c.x,c.y,c.s*1.1,[255,206,120],.34*k);for(let i=0;i<4;i++){const u=lin(t,T1+i*.34,T1+1.9+i*.34);if(u>0&&u<1)Q.datar(o,C,1.95,M.Y+.04,.55,.12+3.4*ease(u),t,(1-u)**1.2*(i?.55:1))}
  const u=ej(t,T1+.1,T1+1.7);Q.cincin(o,c.x,lerp(c.y,430,u),lerp(20,250,u),t,.95*sj(t,T1+.05,T1+.4),{ry:lerp(.32,1,u),n:40});
  I.debu(o,t,50,[255,226,170],.7);bokeh(o,t,8,[[255,206,140],[255,170,130]],.5,211,12,24,90);return{x:c.x,y:lerp(c.y,430,u),r:lerp(20,250,u)}}
// ---------- "Jangan tidur malam-malam" ----------
const KT=[[767.3,[-.35,1.42,-1.5,-1.18,1.38,1.3,1010]],[769,[-.48,1.44,-1.2,-1.14,1.40,1.3,1060]],[770.6,[-.62,1.46,-.98,-1.12,1.42,1.3,1090]]];
function telepon(o,t){const C=T.kam(t,KT,.6),k=sj(t,T2,T2+.5),ng=ada(t,768.6,769.7,.35,.4);R.belakang(o,C,t,{jarum:[23,12,Math.floor(t)%60],kaca:.12,warm:.42+.2*k,wp:[-1.1,1.4,1.0]});
  A7.penelepon(o,C,t,{ht:.03*Math.sin(t*1.1)+.05*ng,hy:.02*ng});const p=pr(C,R.TK.x+.22,1.36,R.TK.z-.1);glow(o,p.x+30,p.y,p.s*.7,[255,200,130],.16*k);
  // light pours out of the phone, around the face
  for(let i=0;i<30;i++){const q=((t*.55+sR(i,8201))%1),a=i*2.4;glow(o,p.x+p.s*(.22+.55*q)*Math.cos(a+q),p.y+p.s*(.22+.5*q)*Math.sin(a+q),5,[255,222,150],.7*k*Math.sin(Math.PI*q))}
  for(let i=0;i<4;i++){const u=lin(t,T2+i*.36,T2+2+i*.36);if(u>0&&u<1)Q.cincin(o,p.x,p.y,20+980*ease(u),t,.7*(1-u)**1.3*(i?.5:1),{w:.7,n:0,isi:0})}
  const u=ej(t,T2+.1,T2+1.8);Q.cincin(o,p.x-20*u,p.y+10*u,lerp(16,330,u),t,.95*sj(t,T2+.05,T2+.4),{n:40});I.debu(o,t,46,[255,220,180],.6);bokeh(o,t,8,[[170,170,255],[255,190,150]],.5,221,12,24,90);return{x:p.x-20*u,y:p.y+10*u,r:lerp(16,330,u)}}
// ---------- "Kalau sakit, bilang, ya" ----------
function sakit(o,t){const u=lin(t,769.6,772.8),k=lin(t,769.75,T3),b=.006*Math.sin(t*1.5),w=sj(t,T3,T3+.7),K=J.atas(o,t,{cam:[lerp(.09,.03,u),lerp(.12,.02,u),lerp(1060,1330,ease(u))*(1+b),lerp(-.05,.04,u)],hem:.3,dahi:k,dahiP:{warna:[[250,190,140],[196,104,96]],garis:'rgb(150,76,84)',isi:'#f4b48a',rims:[[0,-.1,[255,226,160],.6*w,1.5]]},gigil:0,demam:lerp(.5,.18,w),dim:.12,w:.22+.22*w,cahaya:.5,air:0,tetes:0,bayangan:0,pegang:0,muka:{sad:0,mouth:kf(t,[[769.6,.05],[770.4,.3],[771.4,.6]]),ht:.03*Math.sin(t*.6)}}),q=K.S(-.02,-.12);
  glow(o,q[0],q[1]-40,620,[255,186,110],.12*w);for(let i=0;i<4;i++){const v=lin(t,T3+i*.36,T3+2+i*.36);if(v>0&&v<1)Q.cincin(o,q[0],q[1],120+940*ease(v),t,.7*(1-v)**1.3*(i?.5:1),{w:.7,n:0,isi:0})}
  const e=ej(t,T3+.05,T3+1.5);Q.cincin(o,q[0],q[1]+30*e,lerp(110,390,e),t,.95*sj(t,T3,T3+.35),{n:46});I.debu(o,t,46,[255,226,180],.7);bokeh(o,t,8,[[255,190,130],[255,160,150]],.5,231,12,24,90);return{x:q[0],y:q[1]+30*e,r:lerp(110,300,e)}}
// ---------- three rings become the front door ----------
const HARI=()=>{const s=D.HARI.senja;return s};
const KP=[[771.8,[-2.6,5.6,-13.5,2.9,3.4,10,960]],[773.4,[.2,3.6,-6.4,4.0,2.4,11,980]],[774.6,[2.2,1.95,1.6,4.5,1.55,11,1000]],[775.4,[2.5,1.75,2.5,4.55,1.5,11,1010]]];
function pintu(o,t){const C=T.kam(t,KP,.8),bk=sj(t,774.05,774.6),d=pr(C,RX,1.10,RZ-.62),g0=ej(t,772.3,773.9),jd=ej(t,773.55,774.35);A2_desa(o,C,t,{mlm:.26,pintu:bk,orang:bk>.02?1:0,panggil:sj(t,774.45,774.95),lit:.9});
  const rD=d.s*1.16,U=[[CX-560,300,210,0],[CX+20,190,190,2.1],[CX+600,330,220,4.2]],a=1-sj(t,774.45,775.0)*.75;
  // they circle each other, tighter and tighter, and close around the door
  U.forEach((q,i)=>{const e=g0,sp=q[3]+(t-772)*2.0*e+e*3.4,rr=(1-e)*1.0,ox=lerp(q[0]+30*Math.sin(t*1.6+i),d.x+Math.cos(sp)*420*Math.sin(Math.PI*e),e),oy=lerp(q[1]+22*Math.cos(t*1.4+i*2),d.y+Math.sin(sp)*230*Math.sin(Math.PI*e),e),r=lerp(q[2],rD*(1+.05*i*(1-jd)),e);for(let j=1;j<5;j++)glow(o,ox-60*j*Math.cos(sp+1.4)*Math.sin(Math.PI*e),oy-34*j*Math.sin(sp+1.4)*Math.sin(Math.PI*e),r*.5,[255,206,120],.10*Math.sin(Math.PI*e));Q.cincin(o,ox,oy,r,t+i,a*(jd>.9&&i?.35:1),{pintu:jd,ry:lerp(1,1,jd),rot:.22*Math.sin(sp)*(1-e),n:26,w:lerp(1,.8,jd),c:[[255,206,120],[255,190,150],[255,220,140]][i]})});
  const fl=ada(t,774.15,774.4,.35,.7);glow(o,d.x,d.y,d.s*2.6,[255,214,130],.5*fl);sinar(o,d.x,d.y+d.s*.9,Math.PI/2+.12,d.s*5,d.s*.5,d.s*1.8,[255,214,140],.22*bk);I.debu(o,t,60,[255,226,160],.8);bokeh(o,t,9,[[255,206,130],[255,170,130]],.5,241,12,24,90);return{x:d.x,y:d.y}}
const A2_desa=(o,C,t,q)=>S_.desa(o,C,t,q);
// ---------- "Pulang. Sudah malam." ----------
const V=9.2,gel=t=>{const u=t-T4;return{x:RX,z:RZ-.6,r:u>0?V*u*(.35+.65*sm(u/1.2)):0,a:u>0?1.15*sm(u/.12)*(1-sm((u-2.0)/1.0)):0,t0:T4,v:V}};
const KB=[[774.4,[2.05,1.12,-2.9,2.75,1.22,9,980]],[776.2,[2.0,1.30,-3.5,2.8,1.38,9,990]],[778.6,[1.95,1.42,-4.0,2.85,1.52,9,995]]],XA=1.42,XK=2.30,ZA=.9;
function berdampingan(o,t){const C=T.kam(t,KB,.35*(1-.6*sj(t,776.4,777.2))),lw=ada(t,775.9,776.25,.2,1.0),m=.30+.22*sj(t,774.6,778),yk=sj(t,776.5,777.4),gd=[1.905,.60];
  S_.desa(o,C,t,{mlm:m,gel:gel(t),panggil:ada(t,774.95,776.1,.25,.5),lambai:sj(t,776.5,777.0)*.0,lit:.95,nyala:1,aktor:[[ZA,g=>{
    for(const[x,r]of[[XA,.36],[XK,.24]]){const p=pr(C,x,0,ZA);disc(g,'rgba(40,14,50,.42)',p.x,p.y+3,p.s*r,p.s*r*.22);sinar(g,p.x,p.y+4,Math.PI/2,p.s*.9,p.s*r*.5,p.s*r*.9,[40,14,60],.35)}
    const hd=lw*.03,Pa=pose({hip:[.01,-.8],neck:[0,-1.455],head:[.012+.02*yk,-1.688-.006*Math.sin(t*1.7)],ht:.10*yk,rl:[[.085,-.40],[.09,-.02]],ll:[[-.085,-.40],[-.09,-.02]],ra:[[.27,-1.02],[gd[0]-XA,-gd[1]]],lh:[-.20,-.72]}),s=A2.KECIL.sc,Pk=pose({hip:[0,-.8],neck:[0,-1.455],head:[-.02*yk,-1.685-.006*Math.sin(t*2.1)],ht:-.16*yk,rl:[[.085,-.40],[.09,-.02]],ll:[[-.085,-.40],[-.09,-.02]],la:[[-.30,-1.12],[(gd[0]-XK)/s,-gd[1]/s]],rh:[.22,-.74]});
    const bs={...T.TK,noheart:1,back:1,belakang:1,aura:.14+.2*lw,auraC:[255,214,140],dim:.04,rims:[[.55,-1.75,[255,206,130],.85,1.2],[.0,-2.2,[255,226,170],.5+.4*lw,1.2]]};tokoh(g,C,XA,0,ZA,Pa,t,bs);tokoh(g,C,XK,0,ZA,Pk,t,{...bs,...A2.KECIL})}]]});
  const dp=pr(C,RX,1.2,RZ-.6);if(t>T4)for(let i=0;i<3;i++){const u=lin(t,T4+i*.3,T4+1.7+i*.3);if(u>0&&u<1)Q.cincin(o,dp.x,dp.y,10+1500*ease(u)*u,t,.6*(1-u)**1.2,{w:.8,n:0,isi:0,ry:.72})}
  const p=pr(C,(XA+XK)/2,.9,ZA);glow(o,p.x,p.y,p.s*1.5,[255,214,140],.30*lw);for(let i=0;i<26;i++){const q=((t*.22+sR(i,8301))%1);glow(o,p.x+(sR(i,8302)-.5)*p.s*2.6,p.y+p.s*.7-p.s*1.9*q,6,[255,226,150],.8*Math.sin(Math.PI*q)*sj(t,775.9,776.6))}
  I.debu(o,t,46,[255,226,170],.6);return{x:pr(C,RX,2.33,RZ-.6).x,y:pr(C,RX,2.33,RZ-.6).y}}
const S=[{a:0,f:meja},{a:768.0,d:.42,f:telepon,p:T.iris(q=>q.x,q=>q.y),c:[255,214,140]},{a:770.15,d:.42,f:sakit,p:T.iris(q=>q.x,q=>q.y),c:[255,214,140]},{a:772.45,d:.5,f:pintu,p:T.iris(q=>q.x,q=>q.y),c:[255,214,140]},{a:775.0,d:.42,f:berdampingan}];
function gambar(o,t){return T.urut(o,t,S,'tr54')}
function frame(t,o){o.save();gambar(o,t);o.restore();T.selesai(o,t,{b:.16,k:.24})}
module.exports={frame,gambar,meja,telepon,sakit,berdampingan};
