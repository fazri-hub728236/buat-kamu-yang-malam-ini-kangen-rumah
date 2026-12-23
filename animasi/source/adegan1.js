// Scene 1 (0-12.7): over the roofs, past the train, down the canyon to someone alone on wet steps; "pulang" turns every window amber.
const I=require('./inti.js'),K=require('./kota.js'),O=require('./orang.js'),{L,D,sj,ej,lin,ada,kf,jalur,lihat,goyang,gulir,pose,tokoh,bayang,kedip,hujan,riakHujan,bokeh,sinar,kabur,kaburKan,akhiri,tetes,amber}=I;
const {W,H,CX,CY,TAU,cl,lerp,sm,ease,mixc,rgb,ROSE,pr,glow,at,st,disc,sR,rrct,wall,floorY}=L;
const PULANG=9.73,CXY=[0,.36,7.32]; // where the character sits (feet)
// [t,[ex,ey,ez, tx,ty,tz, f, roll]]
const REL=[[0,[-24,52,-196,8,14,-70,1050,-.02]],[2.2,[-13,37,-146,6,12,-52,1080,.05]],[4.1,[-3,22.5,-101,3,8,-30,1100,-.035]],[5.6,[1.7,17.3,-70,0,5,-14,1120,-.09]],[6.9,[-1.6,8.6,-43,.4,3,0,1150,.05]],[7.9,[.9,3.1,-14,0,1.7,7,1200,.02]],[8.9,[.35,1.62,1.6,0,1.62,7.5,1260,0]],[9.7,[.12,1.5,2.35,0,1.5,7.5,1260,0]],[10.75,[-.5,4.3,-13.5,0,6.6,8,1040,-.012]],[11.3,[-.35,4.0,-13.2,0,6.0,8,1050,0]],[12.7,[0,1.5,2.2,0,1.75,7.5,1260,0]]];
const kamera=t=>{const v=jalur(t,REL);return goyang(lihat(v.slice(0,3),v.slice(3,6),v[6],{roll:v[7]}),t,1+2*(1-sj(t,6,9)))};
const DUDUK=(t,o={})=>{const br=.007*Math.sin(t*1.8),h=o.kepala||0; // sitting on the steps, arms around the knees
  return pose({hip:[0,-.4],neck:[.01,-1.0-br],head:[.02+.02*h,-1.215-br*1.3+.05*(1-h)],ht:.09*(1-h)+.02*Math.sin(t*.8),ex:.02*h,rl:[[.2,-.5],[.13,-.02]],ll:[[-.2,-.5],[-.13,-.02]],rh:[.12,-.56-br],lh:[-.1,-.55-br],ra:[[.27,-.76],[.07,-.52-br]],la:[[-.27,-.76],[-.06,-.5-br]]})};
function depanAtap(g,C,t){ // things on roofs that rush past the lens
  const it=[[-30,38,-160,0],[-6,30.5,-128,1],[3.2,27,-112,2],[-13,24,-92,3],[8.5,21,-86,0]];
  for(const[x,y,z,k]of it){const p=pr(C,x,y,z);if(p.D<1.2||p.D>42||p.x<-900||p.x>W+900)continue;const a=cl((p.D-1.2)/2);kabur(g,cl(16-p.D*.8,0,12)+.2,g=>at(g,C,x,y,z,g=>{if(k===0){for(const q of[-1,1])st(g,.16,'#1c225e',[[q*.9,9],[q*.7,0]]);rrct(g,'#2f387f',-1.3,-2.6,2.6,2.7,.3);st(g,.07,'rgba(170,190,255,.4)',[[-1.25,-1.7],[1.25,-1.7]])}
    else if(k===1){st(g,.12,'#232a6c',[[0,7],[0,-3]]);for(let i=0;i<5;i++)st(g,.08,'#232a6c',[[-1.1+i*.12,-2.8+i*.6],[1.1-i*.12,-2.8+i*.6]]);L.gl(g,0,-3.1,1.4,[255,80,110],.9*(.5+.5*Math.sin(t*4)))}
    else if(k===2){rrct(g,'#1a2058',-6,0,5.4,.5,.05);rrct(g,'#141a4a',-6,.4,5.2,9,.05);g.save();g.translate(-2.2,0);g.scale(2.1,2.1);O.kucingDuduk(g,t,'#0f1440','#0f1440',1);g.restore();L.gl(g,-2.05,-.85,.5,[230,240,160],.5)}
    else{st(g,.07,'#232a6c',[[-2.6,8],[-2.6,-1.8]]);st(g,.07,'#232a6c',[[2.6,8],[2.6,-1.8]]);st(g,.03,'#5a68ae',[[-2.6,-1.7],[0,-1.35],[2.6,-1.7]]);['#4a3f86','#33508a','#6a3f76','#3c4a96'].forEach((c,i)=>{g.fillStyle=c;g.beginPath();const X=-2.1+i*1.1,b=.12*Math.sin(t*3+i);g.moveTo(X,-1.45);g.lineTo(X+.8,-1.42);g.lineTo(X+.75+b,.1);g.lineTo(X+.05+b,.12);g.fill()})}}),a)}}
function awan(g,t){const u=t/3.2;if(u>1)return;kabur(g,16,g=>{for(let i=0;i<7;i++){const x=(i*340-150)+(i%2?1:-1)*u*u*900+60*Math.sin(i),y=(i%3)*330+140+u*u*420,r=(210+80*sR(i,7))*(1+u*1.6);g.fillStyle=rgb([116,104,190],.34*(1-u));for(let k=0;k<4;k++){g.beginPath();g.ellipse(x+(k-1.5)*r*.6,y,r*.62,r*.3,0,0,TAU);g.fill()}}},1)}
const ambAt=t=>K.gelAmber(t,PULANG+.12);
function dunia1(o,t,C,opt={}){const am=ambAt(t),A=ada(t,PULANG+.15,10.95,.6,1.1)*.9;gulir(o,C.roll);
  const hz=K.kota(o,C,t,{amb:am,A,kereta:1,t0:3.5,cermin:.95});
  riakHujan(o,C,t,.9*sj(t,6,8),0,0,-1);
  // people with umbrellas hurry past, far from the steps; a scooter turns
  const PP=[[-5.7,-26,1,1.3,2],[5.8,-30,-1,1.25,7],[-5.5,-12,1,1.15,11],[5.6,-9,-1,1.3,4],[5.9,-19,1,1.2,13],[-6,-38,-1,1.35,9]];for(const[x,z0,d,v,i]of PP.sort((a,b)=>b[1]-a[1])){const z=z0+d*v*(t-7)*.9,p=pr(C,x,0,z);if(p.D<1.4||p.D>50)continue;bayang(o,C,x,z);at(o,C,x,0,z,g=>{L.setNight(.62);O.orang(g,i,t,{d:-Math.sign(x)*.5,v});L.setNight(0)})}
  {const x=lerp(5.6,-6.4,lin(t,9.9,11.9)),z=-1.5;const p=pr(C,x,0,z);if(p.D>1&&t<11.9&&t>9.9)at(o,C,x,0,z,g=>{L.setNight(.5);O.motor(g,t,{d:-1,kotak:1});L.setNight(0)})}
  return {am,A}}
// everything except the lens drop; scene 2 keeps showing it behind the drop
function latar(o,t){const C=kamera(Math.min(t,12.7));o.save();const {A}=dunia1(o,Math.min(t,12.75),C);
  // character on the steps
  if(t>5.8){const lk=sj(t,8.6,9.6)-.55*sj(t,11,12.2),P=DUDUK(t,{kepala:lk}),am=ada(t,PULANG+.1,10.9,.4,1);
    bayang(o,C,0,CXY[2]+.1,.5,.34,CXY[1]);tokoh(o,C,...CXY,P,t,{mouth:lerp(-.35,.25,am),blink:Math.max(kedip(t),1-sj(t,8.5,9)*1),dim:lerp(.42,0,am),aura:.42,sad:am<.3,rims:[[1.4,-1.7,[190,206,255],.35,1.3],[-1.6,-1.2,[255,110,190],.22,1.2],[0,-2.4,amber,.6*am,2.4]],shade:[[104,120,226],.1*(1-am)],hati:.35*am});
    for(let i=0;i<8;i++){const u=((t*2.6+sR(i,55))%1),p=pr(C,CXY[0]-.18+.4*sR(i,56),CXY[1]+1.42-.05*sR(i,57),CXY[2]);if(p.D>9||t<8)continue;o.strokeStyle=rgb([220,232,255],.7*(1-u));o.lineWidth=1.6;o.beginPath();o.moveTo(p.x,p.y);o.lineTo(p.x+(sR(i,58)-.5)*p.s*.22*u,p.y-p.s*.1*Math.sin(Math.PI*u*.9));o.stroke()}
    // drip line from the awning
    for(let i=0;i<13;i++){const u=((t*.9+sR(i,61))%1),x=-3.4+i*.56,p=pr(C,x,lerp(3.2,.72,u*u),7.9);disc(o,rgb([200,216,255],.8),p.x,p.y,Math.max(1,p.s*.013),Math.max(1.5,p.s*.03*(1+2*u)))}}
  depanAtap(o,C,t);awan(o,t);
  // rain at depth, streaks grow with speed
  hujan(o,t,.95,{sl:lerp(.2,.07,sj(t,3,8)),k:1+1.3*sj(t,2,5)*(1-sj(t,7,9))});
  bokeh(o,t,12,[[255,110,180],[130,170,255],amber],.75*sj(t,8.4,9.8),3,16);
  // umbrella passes the lens
  const ux=lerp(-700,2650,lin(t,7.75,8.6));if(t>7.7&&t<8.65)kabur(o,14,g=>{g.save();g.translate(ux,1130);g.scale(760,760);O.payung(g,0,-.1,.85,'#3c3f8e',t,-.08);g.restore()},.92);
  o.restore()}
function frame(t,o){latar(o,t);
  // the lens drop that carries us home: forms at the awning edge, swells, lets go
  const q=lin(t,11.5,12.36),f=lin(t,12.36,12.7);if(q>0){kaburKan(o,o.canvas,16*sj(t,11.7,12.5),1);const r=lerp(8,78,ease(q))+lerp(0,38,f),y=lerp(-30,150,ease(q))+lerp(0,300,f*f);const isi=require('./adegan2.js').isiTetes;tetes(o,CX,y,r,{str:lerp(1.7,1.05,sj(t,12.3,12.55)),isi:(g,r)=>isi(g,r,t,sj(t,11.9,12.7))});glow(o,CX,y,r*3.2,amber,.5*sj(t,12,12.7))}
  akhiri(o,t,{b:.55,v:.55})}
module.exports={frame,latar,dunia1,kamera,DUDUK,CXY};
