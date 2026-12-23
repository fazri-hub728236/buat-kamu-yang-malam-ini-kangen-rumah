// Scene 2 (12.7-27): a raindrop opens into the childhood dusk; the call home becomes a ring of light over the field.
const I=require('./inti.js'),S=require('./desa.js'),{L,D,sj,ej,lin,ada,kf,jalur,lihat,goyang,gulir,pose,tokoh,bayang,kedip,hujan,bokeh,kabur,kaburKan,akhiri,tetes,kanvas,amber,emas}=I;
const {W,H,CX,CY,TAU,cl,lerp,sm,ease,mixc,rgb,ROSE,pr,glow,at,st,disc,sR}=L;const {RX,RZ}=S;
const T0=22.62; // the voice starts
const REL=[[12,[-11,12.5,-23,0,3.4,10,1120]],[14.4,[-9,9.4,-19,.4,2.9,11,1140]],[16.6,[-3.2,3.3,-11.5,2.6,2.1,11,1200]],[18.6,[1.7,1.8,-1.4,4.2,1.75,11,1300]],[20.4,[3.4,1.62,3.6,4.5,1.62,11,1420]],[22.3,[4.0,1.5,4.9,4.62,1.66,11,1480]],[23.2,[3.6,1.7,3.4,4.5,1.8,11,1360]],[24.9,[-.4,4.1,-8.8,2.6,2.2,10,1150]],[27,[-1.5,3.4,-11.4,1.4,2.0,9,1160]]];
const kamera=t=>{const v=jalur(t,REL);return goyang(lihat(v.slice(0,3),v.slice(3,6),v[6]),t,1.2)};
const V=9.2;const gel=t=>{const mk=(t0,a)=>{const u=t-t0;return {x:RX,z:RZ-.6,r:u>0?V*u*(.35+.65*sm(u/1.2)):0,a:u>0?a*sm(u/.15)*(1-sm((u-2.6)/1.2)):0,t0,v:V}};return mk(T0,1)};
const gel2=t=>{const u=t-24.05;return {x:RX,z:RZ-.6,r:u>0?V*u*(.35+.65*sm(u/1.2)):0,a:u>0?.8*sm(u/.15)*(1-sm((u-2.5)/1)):0,t0:24.05,v:V}};
const BOLA=(g,C,x,y,z,t,r=.15)=>{const p=pr(C,x,y+r,z);if(p.D<.4)return p;const s=p.s*r;const q=g.createRadialGradient(p.x-s*.4,p.y-s*.4,s*.1,p.x,p.y,s*1.1);q.addColorStop(0,'#fffaf0');q.addColorStop(.7,'#f4dcc0');q.addColorStop(1,'#c9917a');g.fillStyle=q;g.beginPath();g.arc(p.x,p.y,s,0,TAU);g.fill();g.save();g.beginPath();g.arc(p.x,p.y,s,0,TAU);g.clip();g.fillStyle='#8a4a5c';for(let i=0;i<6;i++){const a=t*5+i*1.05,X=p.x+s*.95*Math.cos(a)*(i%2?1:.35),Y=p.y+s*.8*Math.sin(a*.8+i);g.beginPath();g.arc(X,Y,s*.24,0,TAU);g.fill()}g.restore();return p};
// the small main character; same head, same heart, 62% size, bigger head
const KECIL={sc:.62,hz:1.2};
const lari=(t,d=1,k=1)=>D.lari(t*8.4,d,k);
function anakUtama(t){const s=t<22.6?t:22.6+.7*(1-Math.exp(-(t-22.6)/.7)),u=(s-13)*.75,x=-1.2+2.6*Math.cos(u),z=-.6+1.1*Math.sin(u),vx=-2.6*.75*Math.sin(u)*(t<22.6?1:Math.exp(-(t-22.6)/.7));return {x,z,d:vx>=0?1:-1,vx}}
function desa2(g,t,C=kamera(t),opt={}){const G=gel(t),pg=Math.max(ada(t,22.42,25.05,.22,.35),.65*ada(t,18.95,21.3,.3,.4)),a=anakUtama(t),stop=sj(t,22.9,23.9);
  const ak=[...S.aktorAnak(t),[a.z,(g,C)=>{bayang(g,C,a.x,a.z,.24,.3);const P=stop>.5?pose({hip:[0,-.8],ex:.05,ht:.06}):lari(t,a.d,cl(Math.abs(a.vx)/1.6,.35,1));tokoh(g,C,a.x,0,a.z,P,t,{...KECIL,mouth:.9,aura:.32,auraC:[255,226,180],rims:[[-1,-1.8,[255,206,140],.5,1.6]]});BOLA(g,C,a.x+.45*a.d,.12*Math.abs(Math.sin(t*6)),a.z-.12,t)}],
    [6.8,(g,C)=>{const x=((t-12)*2.6)%26-13;at(g,C,x,0,6.8,g=>S.sepeda(g,t,2,2.6))}],...(t>14.6&&t<17.6?[0,1,2].map(i=>[C.z+4.2+i*.5,(g,C)=>{const x=C.x+lerp(-6,6.5,lin(t,14.7+i*.34,16.7+i*.34)),q=C.z+4.2+i*.5;at(g,C,x,0,q,g=>L.fig(g,[...L.FK,L.IBU][[4,10,1][i]],{h:.66,d:1,v:9,ph:i*2,laugh:1,R:[.3,-1.55+.1*Math.sin(t*9+i)]},t))}]):[])];
  const r=S.desa(g,C,t,{gel:G.r>0?G:null,aktor:ak,panggil:pg,...opt});const G2=gel2(t);if(G2.a>0)S.gelang(g,C,G2,t);return r}
// inside the raindrop: the village upside down, turning upright while the drop opens
const isiTetes=(g,r,t,k=1)=>{const V_=kanvas('desaTetes');desa2(V_.g,Math.max(12.2,t));const s=Math.min(1,r*3.6/H),up=ej(t,12.72,13.42);g.save();g.rotate(Math.PI*(1-up));g.drawImage(V_.c,-W*s/2,-H*s/2,W*s,H*s);g.fillStyle=`rgba(255,206,140,${.25*(1-up)})`;g.fillRect(-W*s/2,-H*s/2,W*s,H*s);g.restore()};
function depan(o,t,C,mlm=0,hl=0){const gy=Math.max(-30,(C.hy-520)*.9+hl*320); // close to the lens: grass, palm leaf, dragonflies
  const a=sj(t,13.9,14.6);if(gy<330)kabur(o,8,g=>{for(let i=0;i<64;i++){const u=sR(i,560),side=i%2?1:-1,x=CX+side*(430+u*620)+10*Math.sin(t*.6+i),h=(90+230*sR(i,561)*(.45+.55*u))*lerp(1.2,.85,cl(C.y/5)),b=side*(20+60*sR(i,562))+24*Math.sin(t*1.4+i*.7)+(ada(t,24.6,26.2,.3,.8)*150*Math.sin(t*19+i)),w=9+12*sR(i,563),G=H+gy+20;g.fillStyle=rgb(mixc([[122,112,52],[96,104,58],[150,126,62],[84,82,56]][i%4],[34,36,96],mlm));g.beginPath();g.moveTo(x-w,G);g.quadraticCurveTo(x-w*.5+b*.25,G-h*.6,x+b,G-h);g.quadraticCurveTo(x+w*.7+b*.25,G-h*.55,x+w,G);g.fill()}},a*.95);
  // a real palm frond: bent stem, leaflets on both sides that get shorter to the tip
  if(t<17.6)kabur(o,6,g=>{const sw=.035*Math.sin(t*1.1);g.save();g.translate(-90,-70);g.rotate(.2+sw);const P=u=>[u*900,40*u+250*u*u],n=26;for(const sd of[-1,1])for(let i=0;i<n;i++){const u=.05+.95*i/n,[x,y]=P(u),an=Math.atan2(40+500*u,900)+sd*(.95-.5*u)+.05*Math.sin(t*1.8+i*.5),l=(300*Math.sin(Math.PI*(.16+.8*u))+34)*(sd<0?.85:1),w=15-7*u,c=Math.cos(an),s=Math.sin(an);g.fillStyle=(i+(sd>0))%2?'#6f6a34':'#8d7f3c';g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+c*l*.45-s*w,y+s*l*.45+c*w,x+c*l,y+s*l+l*.14);g.quadraticCurveTo(x+c*l*.45+s*w,y+s*l*.45-c*w,x,y);g.fill()}g.strokeStyle='#54502c';g.lineCap='round';g.lineWidth=11;g.beginPath();for(let i=0;i<=20;i++){const q=P(i/20);g[i?'lineTo':'moveTo'](...q)}g.stroke();g.restore()},a*(1-sj(t,16.6,17.6)));
  o.save();o.globalAlpha*=sj(t,13.3,14.2);for(let i=0;i<14*(1-mlm);i++){const u=((t*.14+sR(i,571))%1),x=lerp(W+80,-80,u)+60*Math.sin(t+i),y=sR(i,572)*H*.8+90*Math.sin(t*.8+i);S.daun(o,x,y,9+12*sR(i,573),t*2+i,i)}o.restore()}
function frame(t,o){const C=kamera(t);
  if(t<14.25){const A1=require('./adegan1.js'),B=kanvas('kotaLalu');A1.latar(B.g,12.7+.25*(1-Math.exp(-(t-12.7)*4)));kaburKan(o,B.c,16);const lb=1-sj(t,12.7,13.15);
    const u=ej(t,13.05,14.2),r=lerp(116,1500,u**1.25),y=450+90*(1-Math.exp(-(t-12.7)/.051));glow(o,CX,y,r*2.6,amber,.5*(1-lb));tetes(o,CX,y,r,{str:lerp(1.05,.8,u),kilap:1-sm(u*3),isi:(g,r)=>isiTetes(g,r,t)});glow(o,CX,y,r*3.2,amber,.5*lb);
    
    // ring of small golden droplets flying outward
    for(let i=0;i<40;i++){const a=i*2.4,q=lin(t,13.1,14.2),R=r*(.9+.5*sR(i,581))+q*260;disc(o,rgb([255,226,170],.8*(1-q)*sm(q*6)),CX+R*Math.cos(a),y+R*Math.sin(a),3+7*sR(i,582))}glow(o,CX,CY,1500,amber,.35*Math.sin(Math.PI*u))}
  else desa2(o,t,C);
  depan(o,t,C);I.debu(o,t,46,[255,220,150],.5*sj(t,13.8,14.6));bokeh(o,t,9,[[255,200,130],[255,150,120],[255,230,170]],.6*sj(t,13.9,15),7,10);
  // the ring runs through the lens: warm bloom, no hard flash
  const ps=ada(t,24.95,25.6,.35,.9);glow(o,CX,H*.9,1700,[255,214,140],.26*ps,800);const p2=ada(t,26.45,27,.5,.1);glow(o,CX,CY,1700,[255,206,130],.5*p2);
  I.rias(o,[255,170,90],.12*sj(t,13.8,14.4));const kl=sj(t,12.7,13.6);akhiri(o,t,{b:lerp(.55,.3,kl),v:lerp(.55,.5,kl),vc:mixc(I.VC0,[50,14,34],kl)})}
module.exports={frame,desa2,isiTetes,kamera,gel,gel2,BOLA,KECIL,depan};
