// Scene 48 (683-692.3): one true sentence after another. Each one breaks a thread of light around the heart; then the message flies away as a bird.
const I=require('./inti.js'),A=require('./alat2.js'),R=require('./kos.js'),J=require('./ranjang.js'),P=require('./pagi.js'),T=require('./tiga.js'),A5=require('./adegan5.js'),A47=require('./adegan47.js'),K=require('./dapur.js'),{L,D,sj,ej,lin,ada,kf,lihat,goyang,tokoh,kedip,kanvas,bokeh,sinar,bintang}=I;
const {W,H,CX,CY,TAU,cl,lerp,sm,ease,mixc,rgb,pr,glow,at,st,disc,sR,rrct,HEART}=L;
const B1='Aku semalam belum makan.',B2='Aku sakit.',B3='Aku bohong.',B4='Aku kangen.';
const K1=A.kunci(B1,683.0,684.75,3),K2=A.kunci(B2,685.7,686.5,4),K3=A.kunci(B3,687.6,688.45,5),K4=A.kunci(B4,689.75,690.55,6),PUTUS=[685.1,686.95,688.95],TB=691.2;
const nk=t=>A.tik(t,K1)+A.tik(t,K2)+A.tik(t,K3)+A.tik(t,K4),KS=[...K1,...K2,...K3,...K4];
// the unsent message as it stands at time t
function draf(t){const s=[B1.slice(0,A.tik(t,K1)),B2.slice(0,A.tik(t,K2)),B3.slice(0,A.tik(t,K3)),'',B4.slice(0,A.tik(t,K4))],n=t<K2[0]-.25?1:t<K3[0]-.25?2:t<K4[0]-.3?3:5;const b=s.slice(0,n),tg=t<K2[0]-.5?1:kf(t,[[K2[0]-.3,1],[K2[0]-.02,2],[K3[0]-.3,2],[K3[0]-.02,3],[K4[0]-.45,3],[K4[0]-.05,5]]);return{baris:b,tinggi:Math.max(1.4,tg)}}
const isi=(t,o={})=>(g,w,h)=>{const d=draf(t),n=nk(t);P.layar(g,w,h,t,{hangat:.30,hapus:1,nyalaH:.35,tekan:n&&t-KS[n-1]<.16?n+60:-1,...d,geser:-.0,...o})};
const latar=(o,t,C,n,u,q={})=>{const V=kanvas(n);P.kamar(V.g,C,t,u,{nama:n+'k',tanpa:['kucing'],kaca:.2,sinar:.7,lo:{kereta:-60+11*(t-683)},...q});return V};
// ---------- A: the first sentence ----------
function satu(o,t){const u=lin(t,682.4,685.2),e=ease(u),C=goyang(lihat([-1.7+.25*u,1.5,.0],[-1.2,1.35,2.6],880),t,.5),V=latar(o,t,C,'bg48',.62);I.kaburKan(o,V.c,13);o.fillStyle='rgba(28,14,54,.26)';o.fillRect(0,0,W,H);bokeh(o,t,12,[[255,206,150],[196,180,255],[255,170,150]],.6,51,10,30,110);
  const w=lerp(760,830,e),x=lerp(880,900,u),y=lerp(560,470,e);A.hpDekat(o,x,y,w,.045-.02*u+.006*Math.sin(t*.8),t,isi(t),{jempol:1,K:KS,cahaya:[255,214,180]});I.debu(o,t+47,40,[255,224,180],.6);return{x:x-.05*w,y:y+w*.1}}
// ---------- the heart, tied ----------
const TALI=[{a:-.42,rx:1.13,ry:.33,y:.06,c:[190,206,255]},{a:.46,rx:1.10,ry:.31,y:.10,c:[206,190,255]},{a:.04,rx:1.06,ry:.27,y:.30,c:[178,216,255]}];
function tali(g,s,q,t,k,depan,kencang=0){const c=q.c,L_=(th)=>{const ec=1-.05*kencang,X=q.rx*ec*Math.cos(th),Y=q.ry*Math.sin(th);return[(X*Math.cos(q.a)-Y*Math.sin(q.a)),(X*Math.sin(q.a)+Y*Math.cos(q.a))+q.y]},t0=depan?0:Math.PI,m=Math.PI*.5+.35*q.a,N=26,P0=[];
  const gar=(pts,al)=>{if(pts.length<2)return;for(const[w,a,cc]of[[.12,.14,c],[.045,.45,c],[.016,1,[255,255,255]]]){g.strokeStyle=rgb(cc,a*al);g.lineWidth=w;g.beginPath();pts.forEach((p,i)=>g[i?'lineTo':'moveTo'](...p));g.stroke()}};
  g.save();g.globalCompositeOperation='lighter';g.lineCap=g.lineJoin='round';
  if(k<=0||!depan){const pts=[];for(let i=0;i<=N;i++)pts.push(L_(t0+Math.PI*i/N));gar(pts,(depan?1:.45)*(1-sm(k*1.3)))}
  else for(const sd of[-1,1]){const pts=[],e=1-(1-k)**2.4;for(let i=0;i<=N;i++){const u=i/N,th=sd<0?lerp(0,m,u):lerp(Math.PI,m,u),p=L_(th),v=u**1.5,dx=(sd<0?1:-1)*(.85*e*v)+.10*Math.sin(u*9+k*13)*v*(1-k)*e*4*.4,dy=-.32*Math.sin(Math.PI*cl(k*1.2))*v+1.15*k*k*v+.12*Math.sin(u*11-k*15)*v*(1-k)*1.2;pts.push([p[0]+dx*.9,p[1]+dy])}gar(pts,1-sm((k-.35)/.65))}
  g.restore();
  if(k>0&&k<1&&depan){const p=L_(m);for(let i=0;i<26;i++){const u=cl(k*1.4-.2*sR(i,6301)),a=i*2.4;if(u<=0||u>=1)continue;const R_=1.5*u*(.4+sR(i,6302));glow(g,p[0]+R_*Math.cos(a),p[1]+R_*Math.sin(a)*.8+.5*u*u,.05,[255,236,190],1-u);disc(g,rgb([255,250,226],1-u),p[0]+R_*Math.cos(a),p[1]+R_*Math.sin(a)*.8+.5*u*u,.011)}glow(g,p[0],p[1],.9,[255,240,206],.8*Math.max(0,1-k*4))}}
function hatiIkat(g,x,y,s,t,o={}){const k=PUTUS.map(p=>lin(t,p,p+.95)),lepas=k.reduce((a,b)=>a+sj(b,0,.4),0)/3,dg=.5+.5*Math.sin(t*5.2),sc=1+.022*dg+.05*lepas+PUTUS.reduce((a,p)=>a+.09*ada(t,p,p+.08,.05,.35),0);g.save();g.translate(x,y);g.scale(s,s);glow(g,0,.1,2.7,mixc([190,80,160],[255,150,120],lepas),.42+.3*lepas);g.save();TALI.forEach((q,i)=>tali(g,1,q,t,k[i],0));g.restore();
  // the heart itself: round, lit from inside
  g.save();g.scale(sc,sc);const G=g.createRadialGradient(-.28,-.30,.05,0,.05,1.15);G.addColorStop(0,rgb(mixc([255,190,214],[255,232,206],lepas)));G.addColorStop(.45,rgb(mixc([240,96,150],[255,130,140],lepas)));G.addColorStop(1,rgb(mixc([128,34,104],[214,62,100],lepas)));g.fillStyle=G;g.save();g.translate(0,-.02);HEART(g,.98);g.restore();g.save();g.beginPath();jalurHati(g,.98);g.clip();glow(g,-.38,-.42,.42,[255,240,246],.55);glow(g,.2,.65,.9,[255,120,120],.25+.3*lepas);
  // the child in the heart, small, sitting, looks up when a thread breaks
  if(o.anak!==0){const a=.5+.5*lepas;g.save();g.translate(0,.56);g.scale(.42,.42);g.globalAlpha=.55+.45*a;L.me6(g,I.pose({hip:[0,-.14],neck:[0,-.66],head:[0,-.90],ht:.05*Math.sin(t*.8),ex:0,rh:[.13,-.30],lh:[-.13,-.30],ra:[[.2,-.42],[.13,-.30]],la:[[-.2,-.42],[-.13,-.30]],rl:[[.27,-.17],[-.03,-.03]],ll:[[-.27,-.17],[.03,-.03]]}),t,{dim:.05,noheart:1,mouth:lerp(-.2,.8,lepas),blink:kedip(t)});g.restore()}g.restore();g.restore();
  TALI.forEach((q,i)=>tali(g,1,q,t,k[i],1,ada(t,PUTUS[i]-.4,PUTUS[i],.35,.02)));g.restore();return{lepas}}
const jalurHati=(g,s)=>{for(let i=0;i<=60;i++){const a=i/60*TAU,x=.0625*16*Math.sin(a)**3*s,y=-.0625*(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*s;g[i?'lineTo':'moveTo'](x,y)}g.closePath()};
// words of light fly in and pull at the thread
function kataMasuk(o,s,t,ks,tp,x0,y0,x1,y1,fs){[...s].forEach((c,i)=>{if(c===' ')return;const a=ks[i],w=A.lebarT(s,fs),X=x0-w/2+A.lebarT(s.slice(0,i),fs)+A.lebarT(c,fs)/2;if(t<a)return;const e=lin(t,a,a+.22),g=lin(t,tp-.55+.012*i,tp+.02);if(g>=1)return;const v=g*g*(3-2*g),x=lerp(X,x1,v)+60*Math.sin(Math.PI*v)*(i%2?1:-1),y=lerp(y0+4*Math.sin(t*1.6+i),y1,v)-70*Math.sin(Math.PI*v);A.teksCahaya(o,c,x,y,fs*(1-.55*v)*(.7+.3*e),e,[255,244,214],{halo:0});glow(o,x,y,fs*.8,[255,206,130],.4*e)})}
const RONGGA=(o,t,lp,pan)=>{const G=o.createLinearGradient(0,0,0,H);G.addColorStop(0,rgb(mixc([18,12,52],[70,24,62],lp)));G.addColorStop(.55,rgb(mixc([44,20,84],[142,52,86],lp)));G.addColorStop(1,rgb(mixc([12,8,36],[44,14,44],lp)));o.fillStyle=G;o.fillRect(0,0,W,H);
  // soft ribs of light, three depths, moving against each other
  for(let d=0;d<3;d++)for(let i=0;i<7;i++){const x=CX+(i-3)*(330+90*d)+pan*(18+26*d)+20*Math.sin(t*.4+i+d),c=mixc([[96,60,170],[140,70,170],[190,90,150]][d],[[206,90,110],[240,130,110],[255,176,120]][d],lp);o.save();o.globalCompositeOperation='lighter';o.strokeStyle=rgb(c,.10-.02*d);o.lineWidth=70-14*d;o.lineCap='round';o.beginPath();o.moveTo(x*.98+(CX-x)*.10,-60);o.quadraticCurveTo(x+(x-CX)*(.55+.1*d),H*.5,x+(CX-x)*.35,H+60);o.stroke();o.restore()}
  for(let i=0;i<70;i++){const w=((t*(.05+.08*sR(i,6311))+sR(i,6312))%1),x=sR(i,6313)*W+pan*30*sR(i,6314)+40*Math.sin(t*.7+i),y=H*(1.08-1.2*w);disc(o,rgb(mixc([190,170,255],[255,220,160],lp),.7*Math.sin(Math.PI*w)),x,y,1.2+2.4*sR(i,6315))}};
function ikat(o,t){const u=lin(t,684.6,687.4),lp=(sj(t,685.1,685.7)+sj(t,686.95,687.5))/3;RONGGA(o,t,lp,-3+6*u);bokeh(o,t,9,[[190,140,255],[255,150,190]],.5,57,8,30,120);const s=lerp(248,282,ease(u)),x=CX+lerp(26,-16,u),y=lerp(600,585,u);hatiIkat(o,x,y,s,t);kataMasuk(o,B2,t,K2,PUTUS[1],CX,170,x+s*.1,y+s*.1,104);return{x,y,s}}
// ---------- the face, close: the third one is the hardest ----------
function wajah(o,t){const u=lin(t,687.0,689.6),e=ease(u),{TK}=R,C=goyang(lihat([lerp(-.88,-1.06,e),lerp(1.42,1.38,e),lerp(-.05,.20,e)],[TK.x+.02,1.22,TK.z],1240),t,.5);P.kamar(o,C,t,.66,{tanpa:['kucing'],kaca:.2,sinar:1,ox:1.6,oz:-1.4,lo:{kereta:-60+11*(t-683)}});I.kaburKan(o,o.canvas,5,1);
  const k3=lin(t,PUTUS[2],PUTUS[2]+.95),px=0,py=-.90,Q=A5.duduk_(t,1,{rh:[px+.072,py+.055],lh:[px-.072,py+.055],rs:-1,ls:1,ht:.03+.03*Math.sin(t*.7),ex:-.0,hy:.012,ny:-.02*ada(t,688.4,688.95,.35,.1)});Q.tl={tanpa:1};Q.tr={tanpa:1};
  tokoh(o,C,TK.x,0,TK.z,Q,t,{...T.TK,mouth:kf(t,[[687,-.05],[688.2,-.35],[689,.0],[689.5,.35]]),sad:t<689,blink:Math.max(kedip(t),ada(t,688.7,688.95,.12,.14)),tears:.55*sj(t,688.2,688.9),aura:.14,auraC:[255,214,180],dim:.06,hati:.5*ada(t,PUTUS[2],PUTUS[2]+.3,.05,.5),rims:[[-.75,-1.5,[255,206,150],.6,1.0],[.0,-.75,[255,214,170],.35,.5]],shade:[[150,110,170],.10],lagi:h=>K.hpPunggung(h,px,py-.015,0,1,1,[1,1])});
  // the last thread around the little heart in the chest
  const n=pr(C,TK.x+Q.neck[0],-(Q.neck[1]+.17),TK.z-.05),s=n.s*.115;o.save();o.translate(n.x,n.y+s*.0);o.scale(s,s);tali(o,1,{...TALI[2],y:.06},t,k3,1,ada(t,PUTUS[2]-.4,PUTUS[2],.35,.02));o.restore();
  A47.P5b(C,TK,1)(o);const p=pr(C,TK.x,.95,TK.z),kx=CX+lerp(540,560,u),ky=lerp(300,288,u);{const a=ada(t,687.55,688.6,.3,.35);o.save();o.translate(kx,ky);o.scale(1,.36);glow(o,0,0,470,[34,12,62],.95*a);glow(o,0,0,380,[34,12,62],.75*a);o.restore()}kataMasuk(o,B3,t,K3,PUTUS[2],kx,ky,n.x,n.y,88);
  if(k3>0){for(let i=0;i<34;i++){const v=cl(k3*1.15-.3*sR(i,6321)),a=i*2.4;if(v<=0||v>=1)continue;P.titik(o,n.x+n.s*.75*v*Math.cos(a),n.y+n.s*(.5*v*Math.sin(a)-.25*v+.35*v*v),2.6,[255,226,170],1-v)}}
  I.debu(o,t,60,[255,224,170],.75);bokeh(o,t,8,[[255,196,140],[255,160,170]],.45,63,12,18,80);return{x:p.x,y:p.y,w:p.s*.062,h:p.s*.115}}
// ---------- "Aku kangen." stands alone ----------
function kangen(o,t){const u=lin(t,688.9,691.3),e=ease(u),C=goyang(lihat([-1.2,1.45,.1],[-1.9,1.5,2.6],820),t,.5),V=latar(o,t,C,'bg48',.70),gl=sj(t,690.2,690.75),pc=sj(t,690.85,691.3);I.kaburKan(o,V.c,15);o.fillStyle='rgba(34,14,50,.30)';o.fillRect(0,0,W,H);bokeh(o,t,14,[[255,206,150],[255,180,190],[255,170,150]],.65,71,10,30,120);
  const w=lerp(1010,1090,e),x=lerp(1010,985,u),y=lerp(330,275,e),d=draf(t);glow(o,CX,500,900,[255,190,120],.35*gl,420);A.hpDekat(o,x,y,w,-.028+.006*Math.sin(t*.8),t,isi(t,{k:[0,0,0,0,gl],a:[1-.55*gl,1-.55*gl,1-.55*gl,0,1],kursor:pc>0?0:1}),{jempol:1-.0*pc,K:KS,cahaya:[255,220,170]});
  // rings of quiet around the one sentence
  for(let i=0;i<3;i++){const q=lin(t,690.55+i*.2,691.5+i*.2);if(q<=0||q>=1)continue;o.save();o.globalCompositeOperation='lighter';o.strokeStyle=rgb([255,222,160],.42*(1-q));o.lineWidth=3;o.beginPath();o.ellipse(x-.12*w,560,260+620*ease(q),90+240*ease(q),0,0,TAU);o.stroke();o.restore()}
  for(let i=0;i<60;i++){const v=lin(t,690.5+.6*sR(i,6331),691.35);if(v<=0||v>=1)continue;const a=i*2.4,R_=lerp(520*sR(i,6332)+200,20,v*v);P.titik(o,x-.12*w+R_*Math.cos(a+v*2),500+R_*.6*Math.sin(a+v*2),2.6,[255,230,170],Math.sin(Math.PI*v))}
  I.debu(o,t,40,[255,224,180],.6);return{x:x-.12*w,y:500}}
// ---------- WOW: the bird ----------
const KB=[[690.8,[-1.10,1.02,-1.10,-1.36,1.34,1.4,980]],[691.5,[-.80,.98,-1.45,-1.05,1.70,1.4,940]],[692.15,[-.62,1.05,-1.55,-1.70,1.74,1.8,930]],[693.1,[-.85,1.25,-1.5,-2.05,1.78,2.4,1000]]];
// one round through the room, then the window. s = time since take-off
const JB=[[0,[-1.35,1.05,1.05]],[.16,[-1.28,1.65,.75]],[.36,[-.35,2.10,.35]],[.56,[.55,2.05,1.15]],[.74,[-.35,2.12,2.02]],[.90,[-1.75,2.0,1.25]],[1.02,[-2.50,1.75,1.35]],[1.20,[-2.15,1.72,2.45]],[1.42,[-1.2,2.5,5.5]],[1.8,[1.6,4.6,16]]];
const posB=t=>I.jalur(t-TB,JB);
function burungB(o,t){const v=I.jalur(t,KB),C=goyang(lihat(v.slice(0,3),v.slice(3,6),v[6]),t,.4),{TK}=R,s=t-TB,q=posB(t),q2=posB(t+.03),p=pr(C,...q),p2=pr(C,...q2),keluar=s>1.12,px=0,py=-.90,sc=ej(t,TB-.05,TB+.22),lampu=.5+.5*sj(t,691.1,691.5);
  const bird=()=>{if(s<-.02)return;const dx=(p2.x-p.x)/.03,dy=(p2.y-p.y)/.03,d=cl(dx/(p.s*2.2),-1,1),sz=p.s*lerp(.05,.92,sc)*(keluar?lerp(1,.8,sj(s,1.1,1.6)):1);for(let i=16;i>0;i--){const a=posB(t-i*.022);if(t-i*.022<TB)continue;const e=pr(C,...a);if(e.D<.4)continue;glow(o,e.x,e.y,e.s*.20*(1-i/18),[255,206,120],.42*(1-i/17))}P.burung(o,p.x,p.y,sz,t,{d:Math.abs(d)<.12?.12*Math.sign(d||1):d,r:cl(dy/(Math.abs(dx)+p.s*.9),-1,1)*.55,v:19,a:1,n:30})};
  P.kamar(o,C,t,.72,{tanpa:['kucing'],kaca:.2,sinar:1,ox:1.6,oz:-1.4,lo:{kereta:-60+11*(t-683)}});if(keluar){const Q=[[R.JX0,R.JY0],[R.JX1,R.JY0],[R.JX1,R.JY1],[R.JX0,R.JY1]].map(([x,y])=>pr(C,x,y,R.ZB));o.save();I.jalurQ(o,Q);o.clip();bird();o.restore()}
  else if(q[2]>TK.z+.2)bird();
  at(o,C,-2.55,.48,1.80,g=>{g.scale(1.0,1.0);L.kucing(g,t,'#c49aa8','#8f6a86')});
  // light of the bird runs over the walls
  if(s>0)glow(o,p.x,p.y,p.s*2.4,[255,196,110],.20*(1-.7*sj(s,1.1,1.5)));
  const hd=cl((p.x-pr(C,TK.x,1.3,TK.z).x)/900,-1,1),Q=A5.duduk_(t,1,{rh:[px+.072,py+.055],lh:[px-.072,py+.055],rs:-1,ls:1,ex:.06*hd*sj(s,.1,.4),ht:.10*hd,hy:-.03*sj(s,.05,.3)});Q.tl={tanpa:1};Q.tr={tanpa:1};
  tokoh(o,C,TK.x,0,TK.z,Q,t,{...T.TK,mouth:lerp(.2,.95,sj(s,.1,.6)),blink:0,tears:.5,aura:.14,auraC:[255,214,180],dim:.06,rims:[[cl((p.x-pr(C,TK.x,1.3,TK.z).x)/300,-1.2,1.2),-1.7,[255,214,140],.95*lampu,1.2],[-.75,-1.3,[255,206,150],.4,1.0]],shade:[[150,110,170],.08],lagi:h=>K.hpPunggung(h,px,py-.015,0,1,1,[1,1])});
  const sel=A47.P5b(C,TK,1);sel(o);const b=pr(C,TK.x,.98,TK.z-.1);glow(o,b.x,b.y,b.s*.55,[255,214,130],.42*(1-sj(s,.1,.7))*sj(t,690.9,691.2));if(s>-.1&&s<.6)for(let i=0;i<10;i++)sinar(o,b.x,b.y,-Math.PI/2+(i-4.5)*.22,b.s*1.8,b.s*.02,b.s*.16,[255,214,130],.13*(1-sj(s,.15,.6)));
  A47.meja(o,C,t,.72,{piring:0});if(!keluar&&q[2]<=TK.z+.2)bird();
  for(let i=0;i<40;i++){const a=TB+1.1*sR(i,6341),w=lin(t,a,a+1.3);if(w<=0||w>=1)continue;const g0=posB(a),e=pr(C,g0[0]+.2*(sR(i,6342)-.5),g0[1]-.55*w*w+.1*sR(i,6343),g0[2]);if(e.D<.4)continue;P.titik(o,e.x,e.y,Math.max(1.4,e.s*.007),[255,226,150],1-w)}
  I.debu(o,t,50,[255,224,170],.7);return{x:b.x,y:b.y,w:b.s*.09,h:b.s*.17}} // the phone in the hands: scene 49 opens from it
const S=[{a:0,f:A47.hapus},{a:683.15,d:.6,f:satu},{a:685.0,d:.45,f:ikat,p:T.iris(q=>q.x,q=>q.y),c:[255,190,214]},{a:687.4,d:.4,f:wajah,p:T.iris(q=>q.x,q=>q.y),c:[255,190,214]},{a:689.55,d:.5,f:kangen,p:T.kotak(q=>[q.x,q.y,q.w,q.h]),c:[255,226,190]},{a:691.2,d:.32,f:burungB}];
function gambar(o,t){return T.urut(o,t,S,'tr48')}
function frame(t,o){o.save();gambar(o,t);o.restore();T.selesai(o,t,{b:.16,k:.24})}
module.exports={frame,gambar,satu,burungB,hatiIkat,draf,layarnya:isi,RONGGA,B1,B2,B3,B4,jalurHati};
