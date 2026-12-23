// Scene 18 (257.2-277): the same angle, the same gesture, alone. Then the dinner once more from the other side of the table: the silhouette's own plate was empty.
const I=require('./inti.js'),A=require('./alat2.js'),R=require('./kos.js'),K=require('./dapur.js'),M=require('./makan.js'),N=require('./kenangan.js'),Mm=require('./makanmalam.js'),A17=require('./adegan17.js'),{L,D,sj,ej,lin,ada,kf,jalur,lihat,goyang,waktu,tokoh,kedip,bokeh,sinar,bintang,kabur,kaburKan,akhiri,kanvas,amber,emas,pose}=I;
const {W,H,CX,CY,TAU,cl,lerp,sm,ease,mixc,rgb,pr,glow,at,st,disc,sR}=L,{TK}=R,{SX,SZ,SA}=A17,Y=N.Y;
const DX=TK.x-M.KURSI,DZ=TK.z-1.42,KEMBALI=257.2;
const BEAT=[264.16,264.43,265.06,265.30,266.06,266.37];
const detak=t=>BEAT.reduce((a,b,i)=>a+(t>b?Math.exp(-(t-b)*6)*(i%2?.7:1):0),0);
const tu=t=>waktu(t,[[263.6,1],[264.2,.05],[267.2,.05],[268.8,.7],[277,.8]]);
const REL=[...A17.REL.slice(-3).map(([t,v])=>[t,[v[0]+DX,v[1],v[2]+DZ,v[3]+DX,v[4],v[5]+DZ,v[6]]]),[260.4,[-1.05,1.3,-1.3,-1.2,1.05,1.0,1200]],[262.2,[-1.02,1.2,-.72,-1.18,.98,.9,1200]],[264.4,[-1.22,1.34,-.32,-1.28,.8,.62,1210]],[266,[-1.26,1.4,-.26,-1.3,.76,.5,1210]]];
const kamera=t=>{const v=jalur(t,REL);return goyang(lihat(v.slice(0,3),v.slice(3,6),v[6]),tu(t),.8)};
// the character tonight. The piece of egg is offered to the empty side of the table, exactly as it was once offered
function kamar(o,t){const C=kamera(t),tt=tu(t),q=Mm.poseMakan(t,SA),tw=ej(t,260.7,261.7),jatuh=ej(t,262.9,263.7),k=tw*(1-.55*jatuh),tj=[.52,-1.0],rh=[lerp(q.rh[0],tj[0],k),lerp(q.rh[1],tj[1]+.006*Math.sin(t*13)*tw,k)],isi=t>257.2&&t<258?q.isi:(t>260.3?1:q.isi);
  R.belakang(o,C,tt,{jarum:K.jarum(t),jam:'21.00',tt});R.kipas(o,C,2,.6,tt);
  const m={rh,ra:[[lerp(q.ra[0][0],.36,k),lerp(q.ra[0][1],-1.16,k)],rh],mouth:kf(t,[[257.2,.6],[258.2,-.1],[259.4,-.35],[261,-.2],[262.4,-.45],[263.6,-.6]]),dim:kf(t,[[257.2,.0],[258.4,.45],[264,.6]]),ht:kf(t,[[257.2,.03],[259,.09],[260.6,.06],[261.6,-.06],[262.8,-.02],[263.8,.12]]),ex:kf(t,[[257.2,0],[259.2,-.02],[261.4,.06],[263,.06],[263.8,.02]]),hy:kf(t,[[257.2,.0],[259,.02],[261.4,0],[263.8,.025]]),hx:.02*tw,blink:ada(t,259.6,259.8,.1,.12)+ada(t,262.9,263.1,.1,.15),tears:.5*sj(t,262.8,264),sad:t>257.6,sendok:0,lagi:h=>Mm.sendok(h,rh[0],rh[1],lerp(q.sr,1.15,k),isi),rims:[[.5,-1.0,[255,206,130],.5*tw*(1-jatuh),.8]]};
  Mm.dewasa(o,C,t,SA,m);Mm.mejaMalam(o,C,tt,{nasi:.72,telur:lerp(.95,.8,sj(t,259,260.6)),asin:26,uap:.7});
  // the empty side of the table remembers: a line of gold, and nobody at the end of it
  const a=ada(t,261.3,263.4,.6,.5);if(a>0){const p0=pr(C,TK.x+rh[0],-rh[1]-.02,TK.z-.1);for(let i=0;i<44;i++){const u=i/44,x=lerp(TK.x+.55,-.35,u),y=1.02+.22*Math.sin(Math.PI*u)-.08*u,p=pr(C,x+.02*Math.sin(t*1.7+i),y,lerp(1.2,.45,u));glow(o,p.x,p.y,p.s*.05,[255,206,120],1.1*a*(1-u)*(.6+.4*Math.sin(t*3+i*.8)))}}
  I.debu(o,tt,36,[190,205,255],.45);return C}
// ---- the other side ----
const RB=[[263.2,[.66,1.42,1.06,.66,.76,.44,1120]],[264.3,[.82,1.4,1.1,.8,.77,.42,1130]],[265.5,[1.6,1.24,1.14,1.68,.86,.1,1080]],[267.3,[1.68,1.18,1.02,1.7,.87,.02,1120]],[268.5,[1.2,1.38,1.66,1.72,1.0,-.2,1090]],[269.8,[1.06,1.48,2.24,1.72,1.06,-.3,1100]],[272,[1.02,1.46,2.36,1.72,1.06,-.3,1100]],[274.4,[1.02,1.42,2.2,1.45,1.03,-.3,1130]],[277,[1.1,1.38,1.86,1.58,1.0,-.34,1230]],[278,[1.12,1.37,1.8,1.6,1.0,-.34,1240]]];
const kamB=t=>{const v=jalur(t,RB);return goyang(lihat(v.slice(0,3),v.slice(3,6),v[6]),tu(t),.7)};
const SB=[268.7,270.7,272.8,274.9];
function balik(o,t){const C=kamB(t),tt=tu(t),dt=detak(t),nyala=sj(t,270.6,276.4),maaf=ada(t,268.0,274.2,.9,1.4),sent=ej(t,268.6,269.7),lega=sj(t,270.7,272.6);
  N.ruangBalik(o,C,tt,{redup:.25});I.rias(o,[40,12,40],.34*(1-nyala*.7),'source-over');
  N.kursiDepan(o,C,SX,SZ-.16,'#3d1a30','#5a2a3c');
  // the grown-up who wants to say sorry: only light, still blue; then it is allowed to be warm
  if(maaf>0){o.save();o.globalAlpha=.82*maaf;const x=SX+.86,c=mixc([120,150,255],[255,196,130],lega),P=pose({neck:[.02*sent,-1.45],head:[.05*sent,-1.67+.012*Math.sin(t*2.1)],ht:lerp(.16,-.03,lega),ex:.06,rh:[lerp(.2,.56,sent),lerp(-.82,-1.12+.008*Math.sin(t*15)*(1-lega),sent)],rs:-1,lh:[-.14,-.98]});tokoh(o,C,x,0,SZ-.24,P,t,{sc:.93,mouth:lerp(-.75,.5,lega),talk:.5*ada(t,268.7,270.3,.1,.2)*(.5+.5*Math.sin(t*12)),sad:lega<.5,tears:.75*(1-.4*lega),dim:.5*(1-lega),aura:.5,auraC:c,shade:[c,.34],rims:[[.5,-1.1,[255,206,140],.9*lega,1.0]]});o.restore();const p=pr(C,x,.9,SZ-.24);for(let i=0;i<26;i++){const u=(tt*.35+sR(i,2491))%1;glow(o,p.x+p.s*(sR(i,2492)-.5)*.7,p.y-p.s*(1.0*u-.4),p.s*.03,c,.8*maaf*Math.sin(Math.PI*u))}}
  // the silhouette: no face, only how it holds its head
  const elus=ej(t,270.7,271.7)*(1-ej(t,273.8,274.8)),dagu=ej(t,274.6,275.6);
  N.siluetDuduk(o,C,SX,SZ,t,{ht:kf(t,[[264,.0],[267.4,.04],[268.8,.13],[271,-.06],[272.4,.1],[277,.16]]),hx:kf(t,[[264,.0],[268.8,.03],[277,.04]]),lean:kf(t,[[264,0],[269,.3],[277,.45]]),L:[[lerp(-.33,-.4,elus),lerp(-1.02,-1.06,elus)],[lerp(-.24,-.48,elus),lerp(-1.15,-1.2,elus)]],R:[[.33,-1.02],[lerp(.25,.05,dagu),lerp(-1.15,-1.16,dagu)]],rims:[[.3,-1.75,[255,214,140],1,.75],[-.45,-1.5,[255,176,110],.8,.6],[0,-.85,[255,190,110],.25*dt+.75*nyala,.75]],c1:[92,38,50],c2:[56,24,46]});
  {const c=pr(C,SX,.84,SZ);glow(o,c.x,c.y,c.s*(.22+.1*dt),[255,150,110],.38*dt);if(nyala>0){const a=nyala*(.85+.15*Math.sin(t*2.2));glow(o,c.x,c.y,c.s*1.1,[255,186,100],.5*a);glow(o,c.x,c.y,c.s*.32,[255,232,170],.85*a);for(let i=0;i<12;i++)sinar(o,c.x,c.y,i*TAU/12+t*.05,c.s*(.9+.25*Math.sin(t*1.3+i*2)),c.s*.02,c.s*.16,[255,206,130],.13*a)}}
  N.mejaBalik(o,C,tt);const sisa=1-lin(t,269.4,276.5);N.sisaMakan(o,C,tt,{balik:1,saji:0,uap:tt,kosong:ada(t,264.7,268.4,.8,1.2)*(.7+.3*dt),piring:{nasi:lerp(.12,.7,sisa),telur:Math.max(.12,sisa)}});
  // light that travels from the chest to the child, over the table
  if(nyala>0)for(let i=0;i<46;i++){const u=(t*.24+sR(i,2501))%1,x=lerp(SX,M.KURSI,u)+.12*Math.sin(u*5+i),y=.88+.42*Math.sin(Math.PI*u)+.06*Math.sin(t*2+i),z=lerp(SZ,1.25,u),p=pr(C,x,y,z);if(p.D>.4)glow(o,p.x,p.y,p.s*.035,[255,220,140],.9*nyala*Math.sin(Math.PI*u))}
  // family from behind, soft, close to the lens
  const V=kanvas('fg18'),g=V.g;D.kursi(g,C,1.55,1.6,'#4a2034','#6a3444');D.kursi(g,C,2.5,1.6,'#4a2034','#6a3444');N.figBelakang(g,C,1.62,1.42,L.ADIK,tt,{h:.86,turun:.16,tilt:.05*Math.sin(tt*1.9),R:[.24,-1.0],L:[-.22,-.92]});N.figBelakang(g,C,2.5,1.42,L.BAPAK,tt,{h:1,tilt:.03*Math.sin(tt*1.3),R:[.24,-1],L:[-.24,-.95]});
  const q=Mm.poseMakan(t,SB);N.anak(g,C,t,{rh:q.rh,ra:q.ra,lh:[-.2,-.86],back:1,lon:ada(t,268.4,276.8,.5,.5)*.45,nx:.014*Math.sin(t*3.2)*ada(t,268.4,277,.4,.4),ht:.05*Math.sin(t*2.6)*ada(t,268.4,277,.4,.4),mouth:.6,rims:[[-.6,-1.3,[255,206,130],.35+.5*nyala,1.3]]});
  g.save();g.globalCompositeOperation='source-atop';g.fillStyle='rgba(60,20,44,.34)';g.fillRect(0,0,W,H);g.restore();{const dk=sm(cl((C.z-1.62)/.5));if(dk>0)kaburKan(o,V.c,lerp(16,2,dk),dk)}
  I.debu(o,tt,60,[255,220,160],.7);return C}
// heart-shaped opening
const hatiP=(x,y,r)=>g=>{g.moveTo(x,y+r*1.0);g.bezierCurveTo(x-r*1.7,y-r*.1,x-r*1.0,y-r*1.25,x,y-r*.45);g.bezierCurveTo(x+r*1.0,y-r*1.25,x+r*1.7,y-r*.1,x,y+r*1.0)};
function frame(t,o){
  if(t<264.3){const C=kamar(o,t),u=lin(t,KEMBALI,258.35);if(u<1){const V=kanvas('mem17');A17.kenangan(V.g,t);A.larut(V,u,t);I.rias(o,[255,170,110],.16*(1-u),'source-over');o.drawImage(V.c,0,0);for(let i=0;i<60;i++){const v=cl(u*1.5-.5*sR(i,2511));if(v<=0||v>=1)continue;glow(o,W*sR(i,2512)+40*Math.sin(t+i),H*sR(i,2513)-260*v,50+70*v,[255,206,150],.3*Math.sin(Math.PI*v))}}
    const v=lin(t,263.62,264.3);if(v>0){const p=pr(C,Mm.PX,R.MJ.y,Mm.PZ),V=kanvas('lp18');balik(V.g,t);const e=v*v*(3-2*v),r=lerp(p.s*.2,1700,e*e);A.lubang(o,V.c,g=>g.ellipse(lerp(p.x,CX,e),lerp(p.y,CY,e),r,r*lerp(.45,1,e),0,0,TAU),1-v,emas)}}
  else balik(o,t);
  const tn=ada(t,264.2,267.6,.3,1);if(tn>0){I.rias(o,[60,24,60],.16*tn,'source-over')}
  const h=lin(t,276.3,277);if(h>0){const C=kamB(t),c=pr(C,SX,.84,SZ),V=kanvas('lp18');require('./adegan19.js').gambar(V.g,t);const e=h*h;A.lubang(o,V.c,hatiP(lerp(c.x,CX,sm(h)),lerp(c.y,CY,sm(h)),2300*e*e+c.s*.05),1-h*.6,emas)}
  const wm=t<264?1-sj(t,257.2,258.6):1;bokeh(o,tu(t),9,wm>.5?[[255,190,110],[255,160,120],[255,220,160]]:[[150,170,255],[255,190,120],[180,150,255]],.45,61,12,22,80);akhiri(o,t,{b:.46,v:lerp(.6,.54,wm),vc:mixc([4,7,24],[40,12,24],wm)})}
module.exports={frame,balik,kamar,detak,hatiP};
