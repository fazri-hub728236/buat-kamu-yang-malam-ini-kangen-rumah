// Scene 3 (27-36.7): "Sebentar lagi!", the ball leaves the ground, the sun sets, the child grows up while the village folds away like paper.
const I=require('./inti.js'),S=require('./desa.js'),K=require('./kota.js'),A2=require('./adegan2.js'),{L,D,sj,ej,lin,ada,kf,jalur,lihat,goyang,gulir,pose,siku,tokoh,bayang,kedip,bokeh,kabur,akhiri,kanvas,amber}=I;
const {W,H,CX,CY,TAU,cl,lerp,sm,ease,mixc,rgb,pr,glow,at,st,disc,sR,fig,FK}=L;const {RX,RZ}=S;
const AX=-.87,AZ=.49,TENDANG=31.53; // the child stands here
// the clock of this scene runs half a second ahead after the kick, so the village folds at 34 s and the ball lands at 36.5 s
const geser=t=>t+.5*sj(t,32.6,34.0);
const terbang=t=>{const u=t-TENDANG;return u<0?u:1.9*(1-Math.exp(-u/1.15))};
const bolaY=t=>{const u=terbang(t);return u<0?.02:.02+13.2*u-3.6*u*u}; // up, slowing near the moon
const REL=[[26.4,[-1.35,3.6,-11,1.5,2.0,9,1160]],[27,[-1.5,3.4,-11.4,1.4,2.0,9,1160]],[28.0,[-1.9,1.2,-3.1,-.25,1.12,.6,1300]],[29.6,[-1.35,1.1,-2.7,-.2,1.08,.6,1330]],[30.7,[-.75,1.02,-2.3,-.45,1.0,.6,1350]],[31.6,[-.55,.95,-2.45,-.5,1.05,.6,1300]],[32.6,[-.62,.86,-2.85,-.5,1.55,.9,1190]],[33.6,[-.75,.8,-3.1,-.47,7.0,2.9,1150]],[34.3,[-.85,.8,-3.2,-.35,8.3,3.4,1140]],[35.0,[-.95,1.05,-3.5,-.6,1.55,.6,1180]],[36.7,[-.87,1.25,-4.3,-.87,1.35,.6,1180]]];
const kamera=t=>{const v=jalur(t,REL);return goyang(lihat(v.slice(0,3),v.slice(3,6),v[6]),t,1)};
const LIP={layang:[34.4,34.95],ayam:[34.5,34.8],kunang:[35.5,36.3],pagar:[34.7,35.2],q1:[34.8,35.3],q2:[34.9,35.4],p1:[34.95,35.5],p2:[35.05,35.6],p3:[35.15,35.7],a:[35.0,35.55],b:[35.1,35.6],c:[35.05,35.6],d:[35.15,35.65],sawah:[35.35,35.95],rumput:[35.3,35.95],jalan:[35.5,36],bukit:[35.55,36.15],rumah:[35.95,36.42]};
const lipAt=t=>n=>{const q=LIP[n];return q?lin(t,q[0],q[1]):0};
function poseAnak(t){const br=.01*Math.sin(t*2.3),ent=k=>ada(t,k,k+.16,.12,.14),kaki=ent(28.15)+ent(29.55),teriak=ada(t,31.3,33.0,.25,.35),T=TENDANG,aw=sj(t,T-.37,T-.12)*(1-sj(t,T-.12,T)),kick=sj(t,T-.12,T+.04)*(1-sj(t,T+.23,T+.63)),lk=sj(t,T+.7,T+1.3);
  const sedekap=sj(t,27.3,27.8)*(1-sj(t,30.65,31.05)); // arms folded, sulking
  let rh=[.17,-.84],lh=[-.17,-.84];let P=pose({hip:[0,-.8],neck:[.0,-1.44-br],head:[.02-.03*sedekap,-1.67-br+.02*sedekap],ht:-.1*sedekap+.05*Math.sin(t*1.1)-.1*lk+.1*teriak,ex:-.055*sedekap+.05*teriak,rh:lpP(rh,[-.1,-1.13],sedekap),lh:lpP(lh,[.1,-1.07],sedekap),rs:-1,ls:1,rf:[.07+.0*kaki+aw*-.05+kick*.42,-.02-.17*kaki-.1*aw-.42*kick],lf_:[-.07,-.02],rk:-1,lk:1});
  if(teriak>0&&sedekap<.5){P.la=siku(P.neck,lpP(P.la[1],[-.1,-1.62],teriak),1);P.ra=siku(P.neck,lpP(P.ra[1],[.52,-1.2-.3*kick],teriak),1)}if(lk>0){P.ra=siku(P.neck,lpP(P.ra[1],[.2,-.88],lk),-1);P.la=siku(P.neck,lpP(P.la[1],[-.14,-1.72],lk*(1-sj(t,34.5,34.9))),1)}return P}
const lpP=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k)];
const temanY=t=>[[3.1,(g,C)=>{const x=lerp(1.35,2.6,sj(t,31.8,33)),h=.68;bayang(g,C,x,3.1,.2,.3);at(g,C,x,0,3.1,g=>{g.translate(0,-.12*Math.abs(Math.sin(t*5))*(1-sj(t,32.6,33)));fig(g,FK[4],{h,d:-.5,laugh:1,R:[.32,-1.62+.08*Math.sin(t*10)],L:[-.24,-.9]},t)})}],[2.3,(g,C)=>{bayang(g,C,-2.6,2.3,.2,.3);at(g,C,-2.6,0,2.3,g=>{fig(g,L.IBU,{h:.64,d:.6,laugh:t<31||t>33,R:[.36,-1.15+.05*Math.sin(t*6)],L:[-.24,-.86],tilt:.08*Math.sin(t*2)},t)})}],[4.2,(g,C)=>{const x=-1.6;bayang(g,C,x,4.2,.2,.3);at(g,C,x,0,4.2,g=>fig(g,FK[1],{h:.7,d:.3,laugh:1,L:[-.34,-1.5+.1*Math.sin(t*8)]},t))}]];
function frame(tn,o){const t=geser(tn),C=kamera(t),mlm=ej(t,31.95,34.5),naik=t-35.75;
  const putar=lin(t,34.75,35.75),th=ease(putar)*TAU*3,gede=ej(t,34.95,35.75),sq=putar>0&&putar<1?Math.cos(th):1;
  const sm_=1-sj(t,27,27.6),g2=A2.gel2(t),aktor=[...(sm_>0?S.aktorAnak(t,[0,1,8]).map(([z,f])=>[z,(g,C)=>{g.save();g.globalAlpha*=sm_;f(g,C);g.restore()}]):[]),...(t<34.6?S.aktorAnak(t,[2,3,4,5,6,7,9]).map(([z,f])=>[z,(g,C)=>{g.save();g.globalAlpha*=1-sj(t,34.1,34.6);f(g,C);g.restore()}]):[]),...(t<34.7?temanY(t).map(([z,f])=>[z,(g,C)=>{g.save();g.globalAlpha*=(1-sj(t,34.2,34.65))*sj(t,27,27.5);f(g,C);g.restore()}]):[]),
    [6.8,(g,C)=>{if(t>34.4)return;const x=((t-12)*2.6)%26-13;at(g,C,x,0,6.8,g=>S.sepeda(g,t,2,2.6))}],
    [AZ,(g,C)=>{const P=t<34.75?poseAnak(t):pose({hip:[0,-.8],neck:[0,-1.45],head:[0,-1.68],rh:[lerp(.2,.62,Math.sin(Math.PI*putar)),lerp(-.85,-1.1,Math.sin(Math.PI*putar))],lh:[lerp(-.2,-.62,Math.sin(Math.PI*putar)),lerp(-.85,-1.1,Math.sin(Math.PI*putar))],rs:-1,ls:1});
      const sc=lerp(.62,1,gede),blk=putar>0&&putar<1&&sq<0;bayang(g,C,AX,AZ,.34*sc,.35);
      if(putar>0&&putar<1)pusaran(g,C,t,putar,-1);
      const talk=ada(t,31.55,32.5,.08,.1)*(.55+.45*Math.sin(t*17))+ada(t,32.68,33.1,.08,.14)*(.7+.3*Math.sin(t*19));
      tokoh(g,C,AX,0,AZ,P,t,{sc,hz:lerp(1.2,1,gede),sx:Math.sign(sq||1)*Math.max(.14,Math.abs(sq)),back:blk,talk,sad:t<31.3||t>36.1,mouth:t<31.3?-.75:t<33.2?.4:t<35.9?.2:lerp(.2,-.4,sj(t,35.9,36.4)),blink:kedip(t),aura:.34,auraC:mixc([255,226,180],[176,190,255],mlm),dim:.3*sj(t,36.1,36.6),rims:[[1.5,-1.9,[255,206,140],.5*(1-mlm)+.25*(1-sj(t,36,36.5)),1.8],[-1,-2,[140,160,255],.35*mlm,1.5]],shade:[[90,104,220],.1*mlm]});
      if(putar>0&&putar<1)pusaran(g,C,t,putar,1);
      if(t<TENDANG)A2.BOLA(g,C,AX+.3+.02*Math.sin(t*3),0,AZ-.16,31,.15)}]];
  const kota=sj(t,35.95,36.55);
  if(kota<1)S.desa(o,C,t,{mlm,gel:null,aktor,lip:lipAt(t),panggil:.25*ada(t,28.6,30,.3,.3),jejak:ada(t,32.4,34.8,.6,.5),cepat:1+0*t,nyala:1-sj(t,36.35,36.55),orang:t<35.6?1:0});
  if(g2.a>.02&&t<27.6)S.gelang(o,C,g2,t);
  if(kota>0){const V=kanvas('kotaNaik'),C2={...C,x:C.x-AX,z:C.z-21.49};K.KN.f=b=>ease(cl((t-35.95-Math.max(0,b.cz+30)*.0022)/.55));K.kota(V.g,C2,t+20,{cermin:.8*kota});K.KN.f=null;o.save();o.globalAlpha=kota;o.drawImage(V.c,0,0);o.restore();aktor.find(a=>a[0]===AZ)[1](o,C);
    if(t<36.5){const p=pr(C,RX,2.33,RZ-.6);glow(o,p.x,p.y,130,[255,196,116],.7*(1-sj(t,36.3,36.5)));I.bintang(o,p.x,p.y,26,[255,224,160],1-sj(t,36.3,36.5))}I.hujan(o,t,.8*sj(t,36.2,36.7))}
  // the ball climbs into the sky and meets the moon
  if(t>=TENDANG&&t<34.75){const y=bolaY(t),u=terbang(t),x=AX+.35+.35*u,z=AZ+.6+1.1*u,p=A2.BOLA(o,C,x,y,z,t,.15+.02*u);if(p.D>.4){for(let i=1;i<9;i++){const v=t-i*.028,q=pr(C,AX+.35+.35*terbang(v),bolaY(v)+.15,AZ+.6+1.1*terbang(v));if(v>TENDANG)glow(o,q.x,q.y,q.s*.3*(1-i/10),[255,222,160],.3*(1-i/9))}glow(o,p.x,p.y,p.s*1.1,mixc([255,226,160],[200,214,255],mlm),.5)}
    const q=lin(t,TENDANG,TENDANG+.4);if(q<1)for(let i=0;i<16;i++){const p=pr(C,AX+.3+(sR(i,591)-.5)*1.4*q,.05+1.1*q*sR(i,592)-.7*q*q,AZ-.1);S.daun(o,p.x,p.y,p.s*.035,t*9+i,i)}}
  // ball falls past the lens at the very end
  if(t>36.2){const u=lin(t,36.2,36.67),R=lerp(46,1300,u**3.2);require('./adegan4.js').bolaDekat(o,CX+30*(1-u),lerp(-120,CY,sm(u*1.25)),R,t,sm((u-.55)/.4))}
  A2.depan(o,Math.max(t,17.7),C,mlm,sj(t,35.2,35.9));
  if(putar>0)for(let i=0;i<50;i++){const u=lin(t,34.8+.9*sR(i,601),35.9+.6*sR(i,602));if(u<=0||u>=1)continue;const a=i*2.4+t*5,R=(120+620*sR(i,603))*(.3+u),x=CX+R*Math.cos(a),y=CY+80-u*300+R*.34*Math.sin(a);D.kertas(o,x,y,18+34*sR(i,604),a,Math.cos(t*7+i),i%3?i%8:-1,Math.sin(Math.PI*u)*.9,.12)}
  I.debu(o,t,46,mixc([255,220,150],[190,205,255],mlm),.5);
  if(sm_>0)glow(o,CX,CY,1700,[255,206,130],.5*sm_);
  I.rias(o,mixc([255,170,90],[70,80,220],mlm),.12);akhiri(o,t,{b:lerp(.3,.5,mlm),v:.52,vc:mixc([50,14,34],[4,7,24],mlm)})}
// ribbons of light around the turning child; s=-1 behind, 1 in front
function pusaran(g,C,t,u,s){const p=pr(C,AX,0,AZ),a=Math.sin(Math.PI*u);g.save();g.globalCompositeOperation='lighter';g.lineCap='round';for(let k=0;k<4;k++){for(let i=0;i<22;i++){const f=i/22,q=t*13-f*3.4+k*1.6,y=(.25+k*.45+.25*f)*p.s,R=p.s*(.5+.12*k)*(.8+.4*u);if(Math.sign(Math.sin(q))!==s)continue;const q2=q-.16;g.strokeStyle=rgb(k%2?[255,226,160]:[255,170,200],a*(1-f)*.7);g.lineWidth=p.s*.035*(1-f);g.beginPath();g.moveTo(p.x+R*Math.cos(q),p.y-y+R*.24*Math.sin(q));g.lineTo(p.x+R*Math.cos(q2),p.y-y+R*.24*Math.sin(q2));g.stroke()}}g.restore()}
module.exports={frame,kamera};
