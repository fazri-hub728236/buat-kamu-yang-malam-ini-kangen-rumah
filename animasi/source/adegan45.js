// Scene 45 (651-656): the reveal. A shoulder softens, the world holds its breath, and the porch lamp finds the way to one small window.
const I=require('./inti.js'),JD=require('./jalandepan.js'),S12=require('./adegan12.js'),SR=require('./serangga.js'),A44=require('./adegan44.js'),U=require('./jauh.js'),T=require('./tiga.js'),{L,D,sj,ej,lin,ada,kf,jalur,lihat,goyang,kanvas,bokeh,sinar,bintang,siluet}=I;
const {W,H,CX,CY,TAU,cl,lerp,sm,ease,mixc,rgb,pr,poly,wall,glow,at,st,disc,sR,rrct}=L;
const DIAM=653.55,NYALA=654.6,JTG=655.0;
// time that comes to rest before "Belum semua" and only moves again when the lamp answers
const henti=t=>{const a=653.0;if(t<a)return t;if(t<NYALA){const u=cl((t-a)/(DIAM-a));return a+(DIAM-a)*(u-.5*u*u)}return a+(DIAM-a)*.5+(t-NYALA)};
const detak=t=>{const f=d=>d<0?0:Math.exp(-d*6.5)*sm(cl(d/.05));return f(t-JTG)+.62*f(t-JTG-.30)};
// ---------- the back of somebody who smiles ----------
function punggung(g,X,Y,s,o){const r=o.r,sh=lerp(-.030,.018,r),br=o.br||0,hx=o.hx||0;siluet(g,X,Y+.95*s,s,h=>{h.translate(0,-.95);h.fillStyle='#fff';h.beginPath();h.moveTo(-.052,-.13);for(const k of[-1,1]){if(k<0){h.bezierCurveTo(-.056,lerp(-.045,-.02,r),-.15,lerp(-.052,-.012,r)-br,-.225,.045+sh-br);h.bezierCurveTo(-.292,.085+sh,-.318,.40,-.312,1.05);h.lineTo(.312,1.05)}else{h.bezierCurveTo(.318,.40,.292,.085+sh,.225,.045+sh-br);h.bezierCurveTo(.15,lerp(-.052,-.012,r)-br,.056,lerp(-.045,-.02,r),.052,-.13)}}h.closePath();h.fill();h.lineWidth=.105;h.strokeStyle='#fff';h.beginPath();h.moveTo(0,.02);h.lineTo(hx*.7,-.17+sh*.4);h.stroke();h.save();h.translate(hx,-.245+sh*.45);h.rotate(o.ht||0);disc(h,'#fff',0,0,.142,.158);disc(h,'#fff',0,-.045,.158,.13);disc(h,'#fff',-.146,.012,.022,.036);disc(h,'#fff',.146,.012,.022,.036);h.restore()},{c1:o.c1||[66,32,46],c2:o.c2||[30,14,34],r:.62,h:1.42,rims:o.rims||[]});
  // soft folds of the shirt; the ones between the shoulders let go
  g.save();g.translate(X,Y);g.scale(s,s);g.lineCap='round';const ln=(P,w,a)=>{g.strokeStyle=`rgba(255,196,124,${a})`;g.lineWidth=w;g.beginPath();g.moveTo(P[0],P[1]);g.bezierCurveTo(...P.slice(2));g.stroke()};ln([-.07,-.052+sh*.5,-.04,-.022+sh*.5,.04,-.022+sh*.5,.07,-.052+sh*.5],.006,.30);const q=1-r;ln([-.17,.13+sh,-.10,.19,-.06,.24,-.045,.33],.005,.10+.24*q);ln([.17,.13+sh,.10,.19,.06,.24,.045,.33],.005,.06+.14*q);ln([-.235,.17+sh,-.215,.36,-.22,.6,-.235,.95],.006,.22);ln([.235,.17+sh,.215,.36,.22,.6,.235,.95],.006,.10);g.restore()}
function senyum(o,t){const q=henti(t),u=cl((q-650.8)/3.0),e=ease(u),C=goyang(lihat([lerp(-.55,-.30,e),1.66,lerp(-1.2,-1.0,e)],[lerp(.45,.40,e),1.62,6],1320),q,.3),V=kanvas('jd44'),B=kanvas('jd45');
  V.g.save();JD.deret(V.g,C,q,{kita:0,bulan:760});V.g.restore();B.g.drawImage(V.c,0,0);JD.jalan(B.g,C,q,V.c,{pantul:.5});
  // the neighbour walks on with the torch, not quite understanding
  const s=Math.max(0,q-650.7)*.8;JD.tetangga(B.g,C,q,{x:1.35+s,z:4.2,s,d:1,jalan:1,hadap:.7,senter:1});D.pagar(B.g,C,-5,6.4,2.35,'#4c3a66',.78,[.0,1.6]);I.kaburKan(o,B.c,lerp(5,13,sj(t,651.0,652.2)),1);JD.kunang2(o,C,q,14,[-3,4,1.6,6]);
  const k=t>NYALA-.02?ej(t,NYALA,NYALA+.35):0,n=k*(1+.5*detak(t)),lx=lerp(560,600,e),ly=lerp(230,248,e),s2=lerp(560,600,e);
  // light in the air, before the person
  sinar(o,lx,ly,Math.PI/2-.10,1100,60,620,[255,196,116],.13+.22*n);glow(o,lx,ly,520+700*n,[255,176,92],.34+.4*n);
  // the lamp, near enough to see the filament
  JD.lampuBesar(o,lx,ly,s2,q,.10+.9*n,8);
  const r=sj(t,651.75,652.75),sm_=sj(t,651.5,652.5);punggung(o,lerp(1180,1150,e),lerp(760,742,e),lerp(1230,1290,e),{r,ht:lerp(.0,-.085,sm_),hx:lerp(.0,-.012,sm_),br:.006*Math.sin(q*1.5)-.010*ada(t,651.55,652.7,.4,.5),rims:[[-.34,-1.27,[255,206,130],1,.34+.14*n],[-.40,-.86,[255,184,106],1,.34+.16*n],[-.10,-1.50,[255,206,130],.8+.2*n,.24+.1*n],[.38,-.90,[110,124,226],.5,.24],[.24,-1.20,[110,124,226],.45,.16]]});
  I.debu(o,q,44,[255,226,170],.7);if(n>0){glow(o,lx,ly,1500*n,[255,190,110],.40*n)}return{x:lx,y:ly+s2*.05}}
// ---------- the light goes out to look ----------
const JK=[[654.3,[1.6,4.4,574,0,2.4,520,1120]],[655.0,[2.2,11,583,0,3,470,1090]],[655.6,[2.4,34,560,0,3,400,1100]],[656.1,[0,48,420,4,8,150,1220]],[656.6,[3,34,190,8.4,11,10,1420]],[657.15,[8.3,14.6,36,9,12.5,4,1700]],[658.4,[9,12.95,21,9,12.5,4,1700]]];
const zf_=t=>kf(t,[[654.55,559],[655.0,506],[655.45,372],[655.95,160],[656.45,2]]);
function terang(o,t){const v=jalur(t,JK),C=goyang(lihat(v.slice(0,3),v.slice(3,6),v[6]),t,.5),d=detak(t),z=zf_(t),smp=sj(t,656.40,656.9),d2=smp*(.5+.5*Math.sin((t-656.5)*4.2));
  U.dunia(o,C,t,{zf:z,halus:1,bulan:-1.15,nyala:()=>0,kereta:-120+(t-654)*26,jendela:{w:smp,detak:d+.8*d2},rumah:(g,C)=>{const a=pr(C,0,1.4,558.4),n=1+.7*d;if(a.D>1){glow(g,a.x,a.y,Math.min(1500,a.s*(7+4*d)),[255,176,92],.62*n);glow(g,a.x,a.y,Math.min(700,a.s*2.6),[255,226,160],.8);sinar(g,a.x,a.y,-Math.PI/2,Math.min(1200,a.s*14),a.s*1.6,a.s*7,[255,196,116],.20*n)}U.rumahKecil(g,C,{x:0,z:562.4},t,.95,{w:2.9,d:4.4,h:2.7,lampu:0,atap:[118,70,120]});}});
  // deeper night around the light
  I.rias(o,[108,98,138],lerp(.55,.30,sj(t,656.2,656.9)),'multiply');U.cahayaJalan(o,C,z,.55,132);
  const h=pr(C,U.jx(z),1,z);if(h.D>1&&z>4){glow(o,h.x,h.y,Math.max(150,Math.min(620,h.s*34)),[255,186,104],.42);glow(o,h.x,h.y,60,[255,240,206],.7);sinar(o,h.x,h.y,-Math.PI/2,420,10,150,[255,206,130],.16)}
  // the one small window, answering from the other end of the world
  const w=pr(C,...U.KU);if(w.D>1){const j=1-sm(cl((w.s-4)/12)),n=.55+.9*d+.4*smp;glow(o,w.x,w.y,lerp(90,40,1-j)*(1+.6*d),[255,190,206],.55*n*(j*.8+.2));if(j>0)bintang(o,w.x,w.y,lerp(16,44,cl(d)),[255,214,226],.85*j*(.6+.5*d),.2);if(w.s>8&&smp>0)glow(o,w.x,w.y,w.s*(3.4+1.4*d2),[255,180,110],.40*smp)}
  // the last few metres: up the wall, to the window
  {const v=lin(t,656.42,656.86);if(v>0&&v<1&&w.D>1){const g0=pr(C,U.jx(6),1,6);if(g0.D>1)for(let i=0;i<16;i++){const q=cl(ease(v)-i*.028),x=lerp(g0.x,w.x,q)+(g0.x-w.x)*.25*Math.sin(Math.PI*q),y=lerp(g0.y,w.y,q**1.3);glow(o,x,y,(34-1.7*i)*(1-.4*v),[255,216,146],.8*(1-i/16)*Math.sin(Math.PI*Math.min(1,v*1.15+.05)))}}}
  // sparks travelling with us
  for(let i=0;i<34;i++){const u=((t*(.35+.3*sR(i,5211))+sR(i,5212))%1),an=sR(i,5213)*TAU,r=lerp(60,1250,u*u),a=ada(t,654.9,656.7,.4,.5);glow(o,CX+r*Math.cos(an),620+r*.6*Math.sin(an),3+13*u,[255,214,140],.75*a*Math.sin(Math.PI*u))}
  return{x:w.x,y:w.y,w:w.s*1.02,h:w.s*.72}}
const S=[{a:0,f:A44.bahu},{a:651.5,d:.45,f:senyum,p:T.iris(q=>q.x,q=>430,2300),c:[255,206,140]},{a:655.0,d:.42,f:terang,p:T.iris(q=>q.x,q=>q.y,2300),c:[255,226,166]}];
function gambar(o,t){return T.urut(o,t,S,'tr45')}
function frame(t,o){o.save();gambar(o,t);o.restore();bokeh(o,henti(t),6,[[255,190,120],[170,170,255],[255,150,150]],.3,440,10,24,80);T.selesai(o,t,{b:.18,k:.3})}
module.exports={frame,gambar,terang,detak,punggung};
