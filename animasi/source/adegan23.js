// Scene 23 (333.1-343.3): the own hand on the own forehead. For a moment a hand of light lies over it. Both are equally hot.
const I=require('./inti.js'),A=require('./alat2.js'),J=require('./ranjang.js'),A21=require('./adegan21.js'),{L,D,sj,ej,lin,ada,kf,jalur,lihat,goyang,bokeh,sinar,bintang,kaburKan,akhiri,kanvas,emas}=I;
const {W,H,CX,CY,TAU,cl,lerp,sm,ease,mixc,rgb,pr,glow,at,st,disc,sR,rrct}=L;
const DAHI=337.42,EMAS=[338.75,340.6];
// ---------- A, C: from above, the same frame as the childhood bed ----------
const mukaK=t=>({sad:1,mouth:kf(t,[[333,.05],[334,-.25],[337.4,-.3],[338.8,-.15],[339.6,.12],[340.8,-.3],[343,-.4]]),ht:.035*Math.sin(t*.8)+.03*sj(t,337.2,337.6),blink:ada(t,336.1,336.25,.07,.09)+ada(t,340.9,341.05,.07,.1),tears:.75*sj(t,341.2,342.2),ex:.0});
function atasK(o,t,p={}){const k=p.k??lin(t,DAHI-.5,DAHI)*(1-lin(t,342.7,343.25)),u=lin(t,336.6,343.4),kc=kf(t,[[332.5,1360],[335.4,1240],[336.7,1130],[343.4,1420]]),pn=sj(t,340.3,341.6)*(.92+.08*Math.sin(t*2.4)),cam=p.cam||[lerp(.05,.02,u),lerp(.09,.03,u),kc,lerp(-.03,.035,lin(t,332.6,343.4))+.006*Math.sin(t*.7)];
  const K=J.atas(o,t,{cam,hem:.3,dahi:k,dahiP:{warna:[[232,236,255],[176,186,238]],garis:'rgb(136,140,216)',isi:'#dfe4fb',rims:pn>0?[[0,-.1,[255,84,92],.62*pn,1.5]]:[]},gigil:.45*(1-ada(t,338.2,340.2,.3,.6)),demam:lerp(.5,1,pn)*lerp(1,.5,sj(t,336.6,337.2)*(1-pn)),dim:.35,cahaya:lerp(.55,1,sj(t,333.2,334.6)),muka:mukaK(t),pegang:p.pegang??0,ra:k>.02?[[.12,-1.32],[.1,-1.3]]:undefined});
  J.napas(o,K.muka[0]-K.r*.35,K.muka[1]+K.r*.62,K.r*.95,t,1,{ph:1,dx:-.5,dy:.7});
  return{...K,k,pn}}
// the hand of light, gold and see-through
function emasT(o,x,y,a,t){if(a<=0)return;glow(o,x,y-40,430,[255,170,84],.34*a);A.tanganSil(o,x,y,196,-2.25,{ly:4.6,lengan:.52,buka:.35,a:.66*a,c:[[255,196,104],[226,120,70]],rims:[[-.5,-.6,[255,232,160],.9,1.3]]});for(let i=0;i<26;i++){const u=(t*.5+sR(i,1941))%1;glow(o,x+196*(sR(i,1942)-.5)*1.7,y+196*(sR(i,1943)*1.8-1.2)-100*u,13,[255,232,170],.8*a*Math.sin(Math.PI*u))}}
function dahiC(o,t){const K=atasK(o,t),q=K.S(-.02,-.12),e=ada(t,EMAS[0],EMAS[1],.7,.9);
  if(e>0){const nx=40*sj(t,340.4,341.5),ny=-120*sj(t,340.5,341.5);I.rias(o,[70,20,50],.09*e,'source-over');emasT(o,q[0]+nx,q[1]+ny+10*Math.sin(t*1.4),e,t);for(let i=0;i<34;i++){const v=((t*.3+i/34)%1);glow(o,q[0]+420*(sR(i,3201)-.42)+300*v,q[1]-60-420*v+40*Math.sin(t+i),12,[255,226,150],.8*e*Math.sin(Math.PI*v))}}
  if(K.pn>0){// the same red in the hand and in the forehead, one pulse
    const g=K.pn*(.75+.25*Math.sin(t*3.1)**2);glow(o,q[0],q[1],560,[255,66,84],.36*g);A.uapPita(o,q[0]+20,q[1]-60,420,420,t,8,[255,120,120],.4*K.pn);for(const w of[0,.9,1.8]){const v=((t-340.4+w)/2.7)%1;if(t>340.5){o.strokeStyle=rgb([255,120,130],.32*(1-v)*K.pn);o.lineWidth=5;o.beginPath();o.arc(q[0],q[1],150+430*v,0,TAU);o.stroke()}}}
  A21.guruh(o,t,.8);I.debu(o,t,40,mixc([190,204,255],[255,190,190],K.pn),.55);return K}
function lamaA(o,t){const K=atasK(o,t,{k:0,pegang:1}),q=K.S(-.02,-.12),s=1-sj(t,333.0,335.2);// warmth that is still there for a second
  if(s>0){emasT(o,q[0]+60*(1-s),q[1]-90*(1-s),.75*s,t);for(let i=0;i<30;i++){const v=lin(t,333+.05*i,334.3+.05*i);if(v>0&&v<1)glow(o,q[0]+(sR(i,3211)-.4)*500+160*v,q[1]+(sR(i,3212)-.6)*260-300*v,12,[255,226,160],.8*Math.sin(Math.PI*v))}}
  I.debu(o,t,40,[190,204,255],.5);return K}
// ---------- B: the empty place beside the bed ----------
const PB=[[334.6,[-1.05,1.5,-1.75,-1.4,1.0,2,1020]],[336.2,[-1.5,1.32,-1.2,-1.75,.92,2,1040]],[337.6,[-1.75,1.25,-.9,-1.95,.88,2,1050]]];
function samping(o,t){const C=A21.kamera(t,PB,.9),k=sj(t,336.2,337.3),r=J.kamar3(o,C,t,{gigil:.5,demam:.6,tangan:1,muka:{sad:1,mouth:-.35}});J.napas(o,r.hx+r.r*.5,r.hy+r.r*.1,r.r*1.6,t,1.2,{ph:1});
  // where someone used to stand, only a colder patch of light and the outline that rain draws
  const p=pr(C,-2.0,0,1.16),a=ada(t,334.9,336.4,.5,.6),V=kanvas('hn23');A.hangat(V.g,C,-2.0,1.16,q=>I.sosok(q,{L:[[-.4,-.95],[-.62,-.72]],R:[[.26,-1.0],[.2,-.78]],hx:-.05,lean:-.4}),{bayang:0,c1:[150,176,255],c2:[80,100,200],rims:[]});A.larut(V,.25+.75*sj(t,335.2,336.9),t);o.save();o.globalCompositeOperation='lighter';o.globalAlpha=.34*a;o.drawImage(V.c,0,0);o.restore();glow(o,p.x,p.y,p.s*.8,[150,176,255],.2,p.s*.2);
  for(let i=0;i<20;i++){const u=((t*.22+sR(i,3221))%1);glow(o,p.x+p.s*(sR(i,3222)-.5)*.7,p.y-p.s*1.6*u,8,[190,210,255],.6*a*Math.sin(Math.PI*u))}A21.guruh(o,t);I.debu(o,t,40,[190,204,255],.55);return{C,r}}
function dasar(o,t){if(t<335.1)return lamaA(o,t);if(t<336.95)return samping(o,t);return dahiC(o,t)}
function gambar(o,t){dasar(o,t)}
function frame(t,o){const lap=(f,a,b,path,c=[190,206,255])=>{const u=lin(t,a,b);if(u>0&&u<1){const V=kanvas('lp23');f(V.g,t);A.lubang(o,V.c,path(u),1-u*.5,c)}};const q=dasar(o,t),lk=6*(1-ada(t,338.4,340.4,.6,.8))*sj(t,333.1,334);
  A.liuk(o,t,lk,lk*.8);
  if(t<335.1)lap(samping,334.6,335.1,u=>{const x=lerp(q.muka[0],CX,u),y=lerp(q.muka[1],CY,u),r=2000*ease(u)**1.8;return g=>g.ellipse(x,y,r,r*.8,.3*(1-u),0,TAU)});
  else if(t<336.95)lap(dahiC,336.6,336.95,u=>A.bulat(lerp(q.r.hx,CX,u),lerp(q.r.hy,CY,u),lerp(q.r.r,2100,ease(u)**2)));
  if(t>=342.9){const V=kanvas('lp23');require('./adegan24.js').gambar(V.g,t);o.save();o.globalAlpha=sj(t,342.9,343.3);o.drawImage(V.c,0,0);o.restore()}
  bokeh(o,t,9,[[150,170,255],[180,150,255],[255,120,150]],.45,85,12,22,80);akhiri(o,t,{b:.42,v:.58,vc:[4,7,26]})}
module.exports={frame,gambar,atasK,dahiC,samping,mukaK};
