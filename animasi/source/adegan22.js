// Scene 22 (318.2-333.1): the blanket becomes hills, the hills lead to the childhood bedroom. A whole night in one breath: everyone sleeps, one light does not.
const I=require('./inti.js'),A=require('./alat2.js'),AN=require('./anatomi.js'),R=require('./kos.js'),J=require('./ranjang.js'),S=require('./desa.js'),{L,D,sj,ej,lin,ada,kf,jalur,lihat,goyang,bokeh,sinar,bintang,kaburKan,akhiri,kanvas,siluet,waktu,emas,amber}=I;
const {W,H,CX,CY,TAU,cl,lerp,sm,ease,mixc,rgb,pr,poly,wall,glow,at,st,disc,sR,rrct}=L;
const LK=[321.5,322.5,323.5,324.5,325.5,326.5],DAHI=323.72;
const kamera=(t,P,k=.8)=>{const v=jalur(t,P);return goyang(lihat(v.slice(0,3),v.slice(3,6),v[6]),t,k)};
// ---------- A: hills of quilt ----------
const PH=[[317,[-6,7.2,-14,-2,3.6,20,900]],[318.4,[-3,8.2,-4,0,4.2,34,880]],[319.8,[1.5,7.0,17,3.4,3.8,52,940]],[320.6,[3.2,4.2,33,4.6,3.6,52,1100]],[321.2,[4.2,3.9,41,4.9,3.7,52,1500]]];
const RH=[5,2.0,52]; // the house on the far hill
const tb=(x,z)=>{const a=2.6*Math.sin(x*.16+z*.05+.6)*Math.cos(z*.13)+1.5*Math.sin(x*.07-z*.19)+.8*Math.sin(x*.35+z*.21),d=Math.hypot(x-RH[0],(z-RH[2])*.8),lembah=Math.exp(-(((x-.8-z*.06)/5)**2))*2.6*sm((44-z)/10);return a*1.55*sm(d/14)+1.9*Math.exp(-((d/9)**2))-lembah*.55+.10*Math.sin((z*2+x))};
function bukit(o,t){const C=kamera(t,PH,1.4),k=sj(t,317.9,319.6),G=o.createLinearGradient(0,0,0,H*.75);G.addColorStop(0,'#14164a');G.addColorStop(.55,'#3c3588');G.addColorStop(1,'#a0659c');o.fillStyle=G;o.fillRect(0,0,W,H);for(let i=0;i<150;i++){const x=(sR(i,3111)*W*1.2-C.x*8+W*3)%(W*1.1)-40,y=sR(i,3112)*H*.62;disc(o,`rgba(238,240,255,${.35+.5*Math.sin(t*1.5+i)**2})`,x,y,1+2*sR(i,3113))}
  const m=pr(C,-34,40,140);glow(o,m.x,m.y,m.s*22,[206,216,255],.55);disc(o,'#f2f4ff',m.x,m.y,m.s*5);disc(o,'rgba(190,200,240,.5)',m.x+m.s*1.4,m.y-m.s,m.s*1.1);
  // far soft ranges sewn with thread
  for(const[z,h,c]of[[130,11,[92,72,150]],[105,8,[112,84,160]],[84,6,[130,94,166]]]){o.fillStyle=rgb(c);o.beginPath();let f=1;const Y=x=>h*(.55+.3*Math.sin(x*.05+z)+.2*Math.sin(x*.11+z*2)),q=pr(C,-120,-30,z);o.moveTo(q.x,H+20);for(let x=-120;x<=120;x+=5){const p=pr(C,x,Y(x),z);o.lineTo(p.x,p.y);f=0}o.lineTo(W+400,H+20);o.fill();o.setLineDash([16,12]);o.strokeStyle='rgba(236,220,255,.35)';o.lineWidth=2.4;o.beginPath();for(let x=-120;x<=120;x+=5){const p=pr(C,x,Y(x)-.8,z);o[x>-120?'lineTo':'moveTo'](p.x,p.y)}o.stroke();o.setLineDash([])}
  const z0=Math.max(-14,Math.floor((C.z+1.2)/2)*2),nz=Math.round((74-z0)/2),nx=46;J.kain(o,C,(u,v)=>{const x=lerp(-50,58,u),z=74-2*nz*v;return[x,tb(x,z),z]},nx,nz,{l:[-.55,.7,.35],warna:(i,j,q,a)=>{const n=Math.round((74-a[2])/2),c0=J.petak(Math.floor(i/2)+3,Math.floor((n+80)/2),0),hj=[[74,120,132],[92,140,120],[122,112,176],[70,98,150],[150,132,140]][Math.floor(sR(Math.floor(i/2)*7+Math.floor((n+80)/2)*13+3,3001)*5)],c=mixc(c0,hj,.62*k),j_=cl((a[2]-C.z)/70),d=Math.hypot(a[0]-RH[0],a[2]-RH[2]+5),w=Math.exp(-((d/9)**2))*sj(t,318.4,319.6),r=q>.6?mixc(c,[224,220,255],(q-.6)*1.1):mixc(c,[24,20,78],(.6-q)*1.15);return mixc(mixc(r,[120,88,160],j_*.5),[255,176,104],.62*w)}});
  // seams: dashed threads that lie on the hills like paths
  o.lineCap='round';o.setLineDash([13,10]);for(let n=0;n<14;n++){const x0=-34+n*4.7;o.beginPath();let on=0;for(let z=72;z>C.z+2;z-=2){const p=pr(C,x0,tb(x0,z)+.04,z),b=pr(C,x0,tb(x0,z-2),z-2);if(p.D<1.5)break;if(p.y>b.y+14&&p.D>8){on=0;continue}o[on?'lineTo':'moveTo'](p.x,p.y);on=1}o.strokeStyle='rgba(240,230,255,.3)';o.lineWidth=3;o.stroke()}o.setLineDash([]);
  // small trees grow, fireflies wake
  for(let i=0;i<34;i++){const x=-26+58*sR(i,3121),z=6+58*sR(i,3122);if(Math.hypot(x-RH[0],z-RH[2])<7||z<C.z+5)continue;const p=pr(C,x,tb(x,z),z),g_=ej(t,318.3+1.0*sR(i,3123),319.4+1.0*sR(i,3123));if(p.D<3||g_<=0)continue;o.save();o.translate(p.x,p.y);o.scale(p.s*g_,p.s*g_);o.rotate(.03*Math.sin(t*1.2+i));st(o,.12,'#4a3364',[[0,0],[0,-.9]]);disc(o,'#4f6c8c',0,-1.5,.62,.72);disc(o,'#6d8aa6',-.16,-1.7,.36,.4);o.restore()}
  // home, with the lamp that is always on
  {const p=pr(C,RH[0],tb(RH[0],RH[2])+.0,RH[2]),s=p.s*1.15;glow(o,p.x,p.y-s*1.6,s*7,[255,170,96],.55);o.save();o.translate(p.x,p.y);o.scale(s,s);rrct(o,'#c98a86',-2.2,-2.2,4.4,2.3,.05);o.fillStyle='#8a4a5e';o.beginPath();o.moveTo(-2.9,-2.1);o.lineTo(-1.5,-3.6);o.lineTo(1.7,-3.6);o.lineTo(3.0,-2.1);o.fill();rrct(o,'#ffd78a',-1.5,-1.75,.95,.9,.03);st(o,.05,'#8a4a5e',[[-1.03,-1.75],[-1.03,-.85]]);rrct(o,'#7a3f4e',.95,-1.8,.75,1.8,.03);rrct(o,'#6a3448',2.35,-2.1,.12,2.1,.02);st(o,.03,'#4a2438',[[2.05,-2.1],[2.05,-1.85]]);o.fillStyle='#c4625a';o.beginPath();o.moveTo(1.98,-1.85);o.lineTo(2.12,-1.85);o.lineTo(2.26,-1.66);o.lineTo(1.84,-1.66);o.fill();disc(o,'#fff4d0',2.05,-1.63,.1);o.restore();glow(o,p.x+2.05*s,p.y-1.63*s,s*1.9,[255,196,110],.9)}
  for(let i=0;i<70;i++){const x=-20+44*sR(i,3131),z=C.z+4+((i*3.7)%50),p=pr(C,x+.6*Math.sin(t+i),tb(x,z)+.5+1.8*sR(i,3132)+.4*Math.sin(t*1.7+i),z);if(p.D<2)continue;glow(o,p.x,p.y,Math.min(34,6+p.s*.3),[255,230,150],k*.8*(.3+.7*Math.sin(t*2.4+i*1.7)**2))}
  I.debu(o,t,40,[255,226,190],.5);A12awan(o,t);return{C,w:pr(C,RH[0]-1.03*1.15,tb(RH[0],RH[2])+1.3*1.15,RH[2])}}
const A12awan=(o,t)=>require('./adegan12.js').awanLewat(o,t,318.2,319.9,3141,[92,78,150]);
// ---------- the walking light ----------
const LP=.56,XB_=-2.35,ZJ=1.12; // step length, bedside, walking line
const fase=t=>t-LK[0]+.88; // the foot lands exactly on the sound
const RIM=[[.5,-1.6,[255,206,130],.75,.9],[.2,-.9,[255,170,110],.4,.9],[-.5,-1.2,[255,150,110],.3,.8]];
function jalan(g,C,x,d,ph,o={}){const p_=pr(C,x,1.05,o.z??ZJ);if(p_.D>.4)glow(g,p_.x,p_.y,p_.s*1.15,[255,170,96],.34);return A.hangat(g,C,x,o.z??ZJ,q=>A.sosokJalan(q,ph*LP,LP,d,{br:.004*Math.sin(ph*3),ht:.06,...o}),{rims:RIM,sc:o.sc||1,c1:[176,90,74],c2:[104,48,64]})}
// bending over the bed: hand towards the forehead
function duduk(g,C,x,t,k,o={}){const p=pr(C,x,0,o.z??1.16);disc(g,'rgba(40,14,30,.35)',p.x,p.y,p.s*.42,p.s*.09);glow(g,p.x,p.y-p.s*.8,p.s*1.1,[255,170,96],.34);siluet(g,p.x,p.y,p.s,q=>{const b=.012*Math.sin(t*1.5),L_=lerp(.03,.2,k);q.lineCap=q.lineJoin='round';q.fillStyle=q.strokeStyle='#fff';q.beginPath();q.moveTo(-.26,-.5);q.quadraticCurveTo(-.34,-.2,-.3,-.02);q.lineTo(.26,-.02);q.quadraticCurveTo(.3,-.25,.2,-.52);q.fill();q.beginPath();q.moveTo(-.2,-.46);q.quadraticCurveTo(-.24-L_*.4,-.85,-.16-L_,-1.12-b);q.quadraticCurveTo(-.05-L_,-1.22-b,.09-L_,-1.12-b);q.quadraticCurveTo(.2-L_*.2,-.8,.2,-.46);q.fill();q.lineWidth=.092;q.beginPath();q.moveTo(-.08-L_,-1.06-b);const H_=o.tangan||[-.55,-.66];q.quadraticCurveTo(-.3-L_,-.86,H_[0],H_[1]);q.stroke();disc(q,'#fff',H_[0],H_[1],.052);q.lineWidth=.08;q.beginPath();q.moveTo(.06-L_,-1.04-b);q.quadraticCurveTo(.16,-.75,-.02,-.56);q.stroke();q.lineWidth=.115;q.beginPath();q.moveTo(-.04-L_,-1.1-b);q.lineTo(-.07-L_*1.15,-1.24-b);q.stroke();q.translate(-.085-L_*1.2,-1.335-b);q.rotate(-.12-.3*k);disc(q,'#fff',0,0,.138,.156);q.beginPath();q.ellipse(.03,-.045,.15,.132,0,0,TAU);q.fill()},{c1:[170,86,74],c2:[98,46,64],rims:[[.45,-1.1,[255,206,130],.8,.9],[.3,-.5,[255,170,110],.45,.8],[-.5,-1.2,[255,150,110],.3,.7],...(o.rims||[])]});return p}
// ---------- B: footsteps come close ----------
const PB=[[320.4,[-1.2,1.35,-2.2,-1.35,1.1,2,1000]],[322,[-1.55,1.3,-1.75,-1.6,1.05,2,1040]],[323.4,[-2.1,1.25,-1.0,-2.3,.95,2,1080]],[324,[-2.35,1.2,-.5,-2.6,.85,2,1120]]];
const malam=t=>waktu(t,[[318,.02],[325,.02],[325.9,.17],[329.2,.17],[330.6,.06],[331.6,.0],[335,.0]])-0; // 0..1 of the night
function malamO(t){const n=cl(malam(t)-318+0);return n}
function langkahB(o,t){const C=kamera(t,PB,.7),ph=Math.min(3,Math.max(0,fase(t))),x=XB_+LP*(3-ph),m=ej(t,323.3,323.75);const r=J.kecil(o,C,t,{bulan:.16,lilin:1,jam:[11.3,18,t%60],tidur:{gigil:.5,tarik:1}});
  // its long soft shadow goes ahead over the blanket
  const p0=pr(C,x-.35,.62,1.7);glow(o,p0.x,p0.y,p0.s*.55,[40,12,40],0);
  if(m<=0)jalan(o,C,x,-1,ph);else duduk(o,C,XB_+.42*0+.32,t,m,{tangan:[lerp(-.1,-.72,m),lerp(-.7,-.72,m)]});
  for(let i=0;i<LK.length;i++){const u=lin(t,LK[i],LK[i]+.9);if(u<=0||u>=1||i>2)continue;const q=pr(C,XB_+LP*(3-i-.88)-.28,.01,ZJ);o.strokeStyle=rgb([255,206,140],.5*(1-u));o.lineWidth=3;o.beginPath();o.ellipse(q.x,q.y,q.s*(.08+.4*u),q.s*(.02+.1*u),0,0,TAU);o.stroke()}
  I.debu(o,t,46,[255,214,160],.6);return{C,r}}
// ---------- C: the hand ----------
function dahiC(o,t,op={}){const u=lin(t,323.4,325.2),k=ej(t,DAHI-.34,DAHI),p=ada(t,DAHI,324.75,.02,.5),K=J.atas(o,t,{cam:[.02,.06,lerp(1230,1420,u),lerp(-.05,.02,u)],hem:.27,w:1,anak:1,cahaya:.25,kucing:0,meja:0,gigil:lerp(.6,0,sj(t,DAHI,324.5)),demam:lerp(.8,.5,sj(t,DAHI,325)),dim:.2,pegang:1,muka:{sad:t<324.2,mouth:kf(t,[[323.6,-.35],[324.4,.15],[325,.3]]),ht:.04*Math.sin(t)}});
  o.save();const G=o.createRadialGradient(CX-500,-100,100,CX-500,-100,1500);G.addColorStop(0,'rgba(255,170,90,.2)');G.addColorStop(1,'rgba(255,150,90,0)');o.globalCompositeOperation='lighter';o.fillStyle=G;o.fillRect(0,0,W,H);o.restore();
  const q=K.S(.012,-.115),X=lerp(q[0]+430,q[0],k),Y=lerp(q[1]-460,q[1],k),el=1+.012*Math.sin(t*2.2);A.tanganSil(o,X+16,Y+26,186*el,-2.25,{ly:4,lengan:.52,a:.0});o.save();o.globalAlpha=.34*k;o.filter='blur(14px) brightness(.2)';A.tanganSil(o,X+20,Y+34,186*el,-2.25,{ly:4,lengan:.52});o.filter='none';o.restore();A.tanganSil(o,X,Y,186*el,-2.25,{ly:4,lengan:.60,pose:AN.campur('usap','datar',.35),bay:{a:.35,r:.12,x:.05,y:.10},c:[[206,112,82],[116,54,62]],rims:[[-1.2,-1.4,[255,224,150],.9,1.9]]});
  glow(o,q[0],q[1],520,[255,176,96],.2*p);for(let i=0;i<30;i++){const v=lin(t,DAHI+.02*i,DAHI+1.2+.02*i);if(v<=0||v>=1)continue;const a=i*2.4,R_=60+330*ease(v);glow(o,q[0]+R_*Math.cos(a),q[1]+R_*.8*Math.sin(a)-60*v,14,[255,226,160],.8*Math.sin(Math.PI*v))}
  for(const w of[0,.28]){const v=lin(t,DAHI+w,DAHI+w+1);if(v>0&&v<1){o.strokeStyle=rgb([255,220,160],.45*(1-v));o.lineWidth=7*(1-v)+1;o.beginPath();o.arc(q[0],q[1],120+560*ease(v),0,TAU);o.stroke()}}
  I.debu(o,t,46,[255,214,160],.6);return K}
// ---------- D: one night, one long look ----------
const PD=[[324.6,[-1.0,1.5,-2.5,-1.25,1.12,2,1010]],[326.6,[-.75,1.55,-2.7,-.95,1.12,2,1000]],[327.35,[1.3,1.75,-2.5,1.5,1.05,2,990]],[328.0,[3.35,2.0,-2.1,3.55,.9,2,1000]],[329.0,[3.6,2.05,-1.95,3.75,.85,2,1010]],[329.8,[1.4,1.75,-2.4,1.2,1.0,2,1000]],[330.7,[-1.35,1.4,-1.85,-1.55,1.02,2,1060]],[332.2,[-1.75,1.3,-1.2,-1.95,.95,2,1080]],[333.4,[-1.9,1.25,-.9,-2.1,.9,2,1090]]];
const jamN=n=>{const h=23.3+n*6;return [h%12,(h%1)*60,(n*2400)%60]};
function malamD(o,t){const C=kamera(t,PD,.8),n=malamO(t),b=lerp(.14,.96,n),lj=ada(t,325.7,330.2,.6,1.4);
  const r=J.kecil(o,C,t,{bulan:b,lilin:lerp(1,.12,n),jam:jamN(n),putar:n,jejak:lj,fajar:.5*sj(n,.75,1),tidur:{gigil:0,muka:{sad:0,mouth:.1},demam:lerp(.5,.12,n)}});
  if(C.x>.1){J.kamarTidur(o,C,t);J.dindingBelah(o,C)}
  if(t<330.4){// ribbons of its path stay in the air, and it comes back again and again
    const X0=XB_+.35,X1=1.7;I.cahaya4(o,g=>{g.lineCap='round';for(let i=0;i<9;i++){const a=lj*sm((n*10-i*.8)/1.2);if(a<=0)continue;for(const[lw,al]of[[.16,.07],[.05,.2]]){let on=0;g.beginPath();for(let k=0;k<=24;k++){const x=lerp(X1,X0,k/24),p=pr(C,x,.7+.09*i+.07*Math.sin(k*.6+i*1.3+t*.8),ZJ-.05*i);if(p.D<.3)continue;g[on?'lineTo':'moveTo'](p.x,p.y);on=1;g.lineWidth=p.s*lw}g.strokeStyle=rgb(i%2?[255,196,110]:[255,160,96],al*a);g.stroke()}}},1);
    for(let i=0;i<7;i++){const T0=325.0+i*.62,dr=2.6,u=(t-T0)/dr;if(u<=0||u>=1)continue;const ph0=u<.5?u*2:2-u*2,x=lerp(X1,X0,sm(ph0*1.15)),d=u<.5?-1:1,A_=Math.sin(Math.PI*u)*.52;o.save();const V=kanvas('by22');jalan(V.g,C,x,d,(X1-x)/LP*(d<0?1:-1)+20,{z:ZJ-.03*i});o.globalAlpha=A_;o.globalCompositeOperation='lighter';o.drawImage(V.c,0,0);o.globalCompositeOperation='source-over';o.globalAlpha=A_*.6;o.drawImage(V.c,0,0);o.restore()}
    // the steps we hear: 325.5 and 326.5, the clearest one
    if(t<327.6){const ph=t-LK[4]+.88,x=X0+.35+LP*Math.max(0,ph);if(ph>-.4)jalan(o,C,x,1,Math.max(0,ph))}}
  if(t>329.4){const a=sj(t,329.5,330.3);o.save();o.globalAlpha=a;const V=kanvas('by22');duduk(V.g,C,XB_+.32,t,1,{tangan:[-.72,-.72+.01*Math.sin(t*1.1)]});o.drawImage(V.c,0,0);o.restore();
    // the lamp beside it: the only light of the house
    const q=pr(C,XB_+.3,1.15,1.1);glow(o,q.x,q.y,q.s*1.6,[255,190,110],.42*a*(.94+.06*Math.sin(t*1.7)));for(let i=0;i<14;i++){const u=((t*.16+i/14)%1),X=q.x+q.s*(.7*Math.sin(i*2.4+t*.4)),Y=q.y+q.s*(.6-1.3*u);glow(o,X,Y,11,[255,226,150],.8*a*Math.sin(Math.PI*u))}}
  I.debu(o,t,50,[255,214,160],.6);return{C,r}}
function dasar(o,t){if(t<321.0)return bukit(o,t);if(t<323.62)return langkahB(o,t);if(t<325.15)return dahiC(o,t);return malamD(o,t)}
function gambar(o,t){dasar(o,t)}
function frame(t,o){const lap=(f,a,b,path,c=emas)=>{const u=lin(t,a,b);if(u>0&&u<1){const V=kanvas('lp22');f(V.g,t);A.lubang(o,V.c,path(u),1-u*.5,c)}};const q=dasar(o,t);
  if(t<321.0)lap(langkahB,320.45,321.0,u=>{const e=ease(u)**1.6,w=lerp(q.w.s*.55,1500,e),h=lerp(q.w.s*.52,1000,e),x=lerp(q.w.x,CX,e),y=lerp(q.w.y,CY,e);return g=>g.rect(x-w,y-h,w*2,h*2)});
  else if(t<323.62)lap(dahiC,323.36,323.62,u=>A.bulat(lerp(q.r.hx,CX,u),lerp(q.r.hy,CY,u),lerp(q.r.r,2100,ease(u)**2)));
  else if(t<325.15)lap(malamD,324.75,325.15,u=>A.bulat(CX,430,2000*ease(u)**1.7));
  if(t>=332.6){// match: the child's forehead and the grown one
    const V=kanvas('lp22b');require('./adegan23.js').gambar(V.g,t);lap((g)=>g.drawImage(V.c,0,0),332.6,333.1,u=>A.bulat(lerp(q.r.hx,CX,u),lerp(q.r.hy,CY,u),lerp(q.r.r*.9,2200,ease(u)**2)),[190,204,255])}
  bokeh(o,t,10,[[255,190,110],[255,160,120],[190,170,255]],.42,83,12,22,80);akhiri(o,t,{b:t<321?.5:.44,v:.55,vc:[20,8,34]})}
module.exports={frame,gambar,bukit,kamera,duduk,jalan,dahiC,malamD,XB_};
