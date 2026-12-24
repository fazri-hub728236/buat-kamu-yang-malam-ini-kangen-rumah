// Twelve seconds of an old video: the dinner table at home, filmed by hand. tv = the video's own clock, so it can play, rewind, slow down and stop.
// People at the table, one warm silhouette who waves "Sini, makan.", tea being poured, a spoon that slips from the table.
const I=require('./inti.js'),A=require('./alat2.js'),M=require('./makan.js'),N=require('./kenangan.js'),F=require('./wajah.js'),{L,D,sj,ej,lin,ada,kf,siluet,sosok,tetes,sinar,kanvas}=I;
const {W,H,CX,CY,TAU,cl,lerp,sm,ease,mixc,rgb,pr,glow,at,st,disc,sR,rrct,BAPAK,IBU,ADIK,fig}=L;
const AN=require('./anatomi.js'),IBUS={...IBU,st:'selendang'},Y=M.Y,GL=[3.092,.885],HB=[2.5,1.15,1.42],HI=[3.45,1.0965,1.42],JATUH=2.95; // glass, heads, spoon slips
// tea: pot, arm, stream, splashes. All of it is a function of tv only
const BJ=require('./baju.js'),G9=9.8,KT=.80,TG=.105,P0=[2.715,.905,.96],P1=[2.875,.905,.90],MIR=.36;
// a point of the pot (own units, y down) in the room; k 0 held upright in front of the chest, 1 pouring
const teko=(k,x,y)=>{const a=MIR*k,c=Math.cos(a),s=Math.sin(a),P=P0.map((v,i)=>lerp(v,P1[i],k));return[P[0]+KT*(x*c-y*s),P[1]-KT*(x*s+y*c),P[2]]};
const SP=teko(1,.212,-.088),PEG=[-.236,-.008]; // tip of the spout, middle of the handle
function teko3(g,C,tv,kp=0){const k=ada(tv,.98,5.6,.72,.6),c0=teko(k,0,0),p=pr(C,...c0);if(p.D<.16)return;const s=p.s*KT;
  // the older man pours with his right arm: shoulder, elbow and wrist are joints in the room, both bones are equally long
  const Gp=teko(k,...PEG),f=pr(C,...Gp),w3=[Gp[0]-.090,Gp[1]-.022,Gp[2]+.035],S3=kp?[2.242,.822,1.35]:[2.355,.885,1.38],E3=BJ.siku(S3,w3,kp?.335:.310,[-.75,-.95,-.10]),c=pr(C,...w3);
  const mu=BJ.lengan(g,C,S3,E3,w3,kp?[.074,.060,.048]:[.046,.047,.042],[[112,160,154],[66,108,105]]),u=.098*f.s,an=Math.atan2(f.y-c.y,f.x-c.x)+Math.PI/2,M0=AN.letak({x:f.x,y:f.y,u,rot:an,m:-1},GP,1,f.x+u*.16,f.y),tanganT=l=>f.D>.14&&AN.tangan(g,M0.x,M0.y,u,an,GP,{cermin:1,warna:AN.kulit('#c98f6c'),lengan:l&&mu?{ke:[mu.x-Math.cos(mu.a)*mu.r*1.2,mu.y-Math.sin(mu.a)*mu.r*1.2],w0:.27,w1:.29}:0,bay:l?0:{a:.28,r:.05,x:.02,y:.05}});
  g.save();if(mu)BJ.klipManset(g,mu);tanganT(1);g.restore();
  g.save();g.translate(p.x,p.y);g.scale(s,s);g.rotate(MIR*k);g.lineCap=g.lineJoin='round';
  const Q=g.createRadialGradient(-.05,-.05,.01,0,0,.17);Q.addColorStop(0,'#ffe0b8');Q.addColorStop(.3,'#e08a62');Q.addColorStop(.8,'#a84a4c');Q.addColorStop(1,'#6a2c40');
  // handle: a tall loop, the fist closes around its straight side
  for(const[w,c]of[[.034,'#7c3444'],[.024,'#c9685a'],[.008,'#f0a884']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(-.095,-.072);g.bezierCurveTo(-.165,-.125,-.236,-.110,-.236,-.055);g.lineTo(-.236,.035);g.bezierCurveTo(-.236,.085,-.165,.085,-.105,.060);g.stroke()}
  // spout
  g.fillStyle='#a84a4c';g.beginPath();g.moveTo(.085,.065);g.bezierCurveTo(.165,.055,.150,-.045,.196,-.098);g.lineTo(.226,-.080);g.bezierCurveTo(.205,-.020,.190,.030,.115,-.040);g.lineTo(.085,-.050);g.closePath();g.fill();g.strokeStyle='#e08a62';g.lineWidth=.012;g.beginPath();g.moveTo(.194,-.099);g.lineTo(.228,-.079);g.stroke();
  g.fillStyle='#7c3444';g.beginPath();g.ellipse(0,.104,.070,.020,0,0,TAU);g.fill();g.fillStyle=Q;g.beginPath();g.ellipse(0,0,.135,.115,0,0,TAU);g.fill();g.fillStyle='#c9685a';g.beginPath();g.ellipse(0,-.1,.075,.03,0,0,TAU);g.fill();disc(g,'#ffd9a0',0,-.135,.02);disc(g,'rgba(255,246,226,.85)',-.055,-.05,.026,.016,-.6);for(let i=0;i<5;i++){const a=i*TAU/5;disc(g,'rgba(255,226,170,.75)',.035*Math.cos(a)+.01,.03+.035*Math.sin(a),.014)}disc(g,'#ffcf7a',.01,.03,.014);g.restore();
  tanganT(0)}
// four fingers around the handle, the thumb closes over them from above
const GP={j:[[1.02,1.18,.60],[1.08,1.26,.64],[1.14,1.30,.66],[1.20,1.30,.66]],s:.12,t:[.50,.80,.42,.40,.5]};
// the other glasses stand clear of the pouring arm
const GELAS=[[M.KURSI+.34,.6],[1.85,.8],[2.06,.84],[3.75,.62]];
const isiGelas=tv=>.18+.62*sj(tv,1.7,5.4);
function teh(g,C,tv,o={}){const on=ada(tv,1.62,5.5,.18,.15),lv=isiGelas(tv),q=pr(C,GL[0],Y,GL[1]);if(q.D<.25)return;const w=q.s*.098,h=q.s*TG;A.kepul(g,C,GL[0],Y+.17,GL[1],tv*1.2,6,.1,[255,236,214],.3,.5);I.gelas(g,q.x,q.y,w,h,lv,tv,.55*on,1);
  const top=Y+TG*(.06+.78*lv);if(on>.02){const P=[];for(let i=0;i<=16;i++){const u=i/16,ty=lerp(SP[1]+.006,top,Math.pow(u,1.35));P.push([lerp(SP[0]+.004,GL[0],1-Math.pow(1-u,2.1)),ty,lerp(SP[2],GL[1],u),lerp(.015,.0075,u)*(1+.18*Math.sin(u*17-tv*26))])}for(const[k,c]of[[2.0,'rgba(120,40,30,.35)'],[1.25,'#b8582e'],[.75,'#f0a04a'],[.28,'rgba(255,244,206,.95)']]){g.strokeStyle=c;g.lineCap=g.lineJoin='round';for(let i=0;i<16;i++){const a=pr(C,...P[i].slice(0,3)),b=pr(C,...P[i+1].slice(0,3));if(a.D<.2||b.D<.2)continue;g.lineWidth=Math.max(.6,a.s*P[i][3]*k);g.beginPath();g.moveTo(a.x-(k<.5?a.s*.003:0),a.y);g.lineTo(b.x-(k<.5?b.s*.003:0),b.y);g.stroke()}}}
  // drops: thrown out of the glass, each one on its own arc
  return top}
const TT=Array.from({length:44},(_,i)=>{const a=i*2.4,v=.25+.5*sR(i,4301);return{t0:1.6+3.4*sR(i,4302),vx:v*Math.cos(a),vz:v*Math.sin(a)*.8,vy:1.05+.95*sR(i,4303),r:.0045+.0085*sR(i,4304)**2,i}});
// extra drops that hang around the frozen moment, so that the camera has something to fly through
const BEKU=Array.from({length:26},(_,i)=>{const a=i*2.4+.4,r=.12+.5*sR(i,4305),dt=.06+.2*sR(i,4306);return{x:GL[0]+r*Math.cos(a)*1.1,y:1.0+.42*sR(i,4307),z:GL[1]-.1+r*Math.sin(a)*.75,r:.006+.011*sR(i,4308)**2,dt,i}});
const butir=(g,C,x,y,z,r,rot,str)=>{const p=pr(C,x,y,z);if(p.D<.12||p.x<-200||p.x>W+200)return;const R=p.s*r;if(R<.7){disc(g,'rgba(255,214,140,.9)',p.x,p.y,1.1);return}glow(g,p.x,p.y,R*3.2,[255,190,100],.35);tetes(g,p.x,p.y,R,{str,rot,c1:[190,86,48],c2:[240,150,70],c3:[255,232,170],tepi:[255,236,190]})};
function percik(g,C,tv){for(const d of TT){const u=tv-d.t0;if(u<0||u>.62)continue;const y=Y+.15+d.vy*u-G9*.5*u*u;if(y<Y)continue;butir(g,C,GL[0]+d.vx*u,y,GL[1]+d.vz*u,d.r,Math.atan2(d.vx,-(d.vy-G9*u))*.6,1.15)}
  const k=ej(tv,3.25,3.6);if(k>0&&tv<4.4)for(const b of BEKU){const u=tv-3.6,s=k;butir(g,C,lerp(GL[0],b.x,s)+u*.3*(b.x-GL[0]),lerp(Y+.16,b.y,Math.sin(s*Math.PI/2))-(u>0?u*u*4:0),lerp(GL[1],b.z,s),b.r*s,.5*Math.sin(b.i),1.0+.25*sR(b.i,4309))}}
// the spoon: real bowl, neck and handle, turning in the air
function sendok(g,C,tv){const u=Math.max(0,tv-JATUH),x=2.36-.04*u,y=Math.max(.05,Y+.03+1.32*u-1.62*u*u),z=.3-.3*u,p=pr(C,x,y,z);if(p.D<.15)return;g.save();g.translate(p.x,p.y);g.scale(p.s,p.s);g.rotate(-.35+u*2.6);const f=Math.cos(u*3.4+.3);g.scale(1,.35+.65*Math.abs(f));const G=g.createLinearGradient(-.1,-.03,.1,.04);G.addColorStop(0,'#fff6e2');G.addColorStop(.35,'#d9b48c');G.addColorStop(.6,'#fff0d0');G.addColorStop(1,'#9a6a5a');g.strokeStyle=G;g.lineCap='round';g.lineWidth=.012;g.beginPath();g.moveTo(.035,0);g.quadraticCurveTo(.1,-.006,.18,.004);g.stroke();g.lineWidth=.02;g.beginPath();g.moveTo(.15,.002);g.lineTo(.185,.004);g.stroke();g.fillStyle=G;g.beginPath();g.ellipse(-.005,0,.047,.03,0,0,TAU);g.fill();const q=g.createRadialGradient(-.018,-.008,.002,-.005,0,.04);q.addColorStop(0,f>0?'#fffdf2':'#f0cfa8');q.addColorStop(.5,'#c08a6c');q.addColorStop(1,'#7a4a4c');g.fillStyle=q;g.beginPath();g.ellipse(-.006,.001,.037,.022,0,0,TAU);g.fill();disc(g,'rgba(255,255,255,.95)',-.02,-.009,.007,.0035,-.4);g.restore();glow(g,p.x,p.y,p.s*.13,[255,226,160],.4)}
// warm silhouette on the far left: calls and waves; no face, lit from behind
function melambai(g,C,tv){const k=ada(tv,.25,3.9,.45,.6),p=pr(C,.2,0,1.75);if(p.D<.5)return;const w=Math.sin(tv*6.4)*.09*k;siluet(g,p.x,p.y,p.s*1.02,h=>sosok(h,{br:.01*Math.sin(tv*1.8),lean:.35*k,ht:.05*k,L:[[-.3,-1.0],[-.23,-.78]],R:[[lerp(.3,.42,k),lerp(-1.0,-1.3,k)],[lerp(.24,.4,k)+w,lerp(-.78,-1.68,k)]]}),{c1:[128,58,60],c2:[80,36,56],rims:[[.5,-1.9,[255,214,140],.95,.95],[-.35,-1.5,[255,170,110],.6,.7],[0,-.5,[255,160,110],.3,.8]]})}
// everything in the room. o: kepala 0..1 (large detailed heads), putih, tua, visitor(g) drawn at depth o.zv
function ruang(g,C,tv,t,o={}){M.ruangMakan(g,C,tv,{});if(C.x<1.6||o.kiri)N.sayapKiri(g,C,tv);melambai(g,C,tv);M.keluarga(g,C,tv,{lambai:0,ibu:IBUS,tuang:1});
  const kp=o.kepala||0,K=[];if(kp>0)for(const[w,q]of[['B',HB],['I',HI]]){const p=pr(C,...q);if(p.D<.18)continue;g.save();g.globalAlpha*=kp;g.translate(p.x,p.y);g.scale(p.s,p.s);g.rotate((w==='B'?-.05:.06)+(o.miring||0)*(w==='B'?1:-1));const k=F.wajah(g,w,tv,{putih:(w==='I'?o.putihI??o.putih:o.putih)||0,tua:o.tua??.45,senyum:1});g.restore();const c=Math.cos(w==='B'?-.05:.06),s=Math.sin(w==='B'?-.05:.06);for(const v of k)K.push([p.x+(v[0]*c-v[1]*s)*p.s,p.y+(v[0]*s+v[1]*c)*p.s,p.s,v[2]])}
  teko3(g,C,tv,kp);if(C.z<.9){M.mejaPanjang(g,C,tv,{x0:M.XB,x1:4.35});teh(g,C,tv);M.hidangan(g,C,tv,{kosong:0,uap:tv,gelas:GELAS})}
  percik(g,C,tv);sendok(g,C,tv);return K}
// grain, soft vignette and light leaks of an old phone video
function bintik(g,t,a){if(a<=0)return;const n=Math.floor(t*24);g.save();g.globalAlpha=a;for(let i=0;i<420;i++){const x=sR(i+n*13%997,4311)*W,y=sR(i+n*29%991,4312)*H,l=sR(i,4313);g.fillStyle=l>.5?'rgba(255,240,214,.16)':'rgba(40,10,30,.2)';g.fillRect(x,y,3,3)}for(let i=0;i<3;i++){const x=sR(i+(n>>3),4314)*W;g.fillStyle='rgba(255,236,206,.05)';g.fillRect(x,0,2,H)}g.restore()}
module.exports={ruang,bintik,HB,HI,GL,SP,Y,isiGelas,JATUH};
