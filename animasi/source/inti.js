// Core of the 16:9 engine: cameras, splines, poses, hero with rim light, weather, light, layers, finish.
const L=require('./pustaka.js'),D=require('./dunia.js');
const {W,H,CX,CY,TAU,cl,lerp,ease,sine,sm,mixc,rgb,ROSE,ICE,pr,poly,glow,at,st,disc,sR,gl,fin,me6,createCanvas,HEART,HK,fig,rrct,hex}=L;
const kan=(w=W,h=H)=>{const c=createCanvas(w,h),g=c.getContext('2d');return {c,g,w,h}};
const bersih=k=>{const g=k.g;g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.filter='none';g.clearRect(0,0,k.w,k.h);return g};
const _pool={};const kanvas=(n,w=W,h=H)=>{const k=_pool[n]||(_pool[n]=kan(w,h));bersih(k);return k};
// ---------- time ----------
const sj=(t,a,b)=>sm((t-a)/(b-a)),lin=(t,a,b)=>cl((t-a)/(b-a)),ej=(t,a,b)=>ease((t-a)/(b-a));
const ada=(t,a,b,f=.3,h=f)=>sm((t-a)/f)*(1-sm((t-b)/h)); // up at a, down after b
const lpv=(a,b,k)=>typeof a==='number'?lerp(a,b,k):Array.isArray(a)?a.map((v,i)=>lpv(v,b[i],k)):Object.fromEntries(Object.keys(a).map(n=>[n,b[n]===undefined?a[n]:(typeof a[n]==='number'||typeof a[n]==='object')?lpv(a[n],b[n],k):a[n]]));
const kf=(t,K,e=sm)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0]){const[a,v]=K[i-1],[b,w]=K[i];return lpv(v,w,e((t-a)/(b-a)))}return K[K.length-1][1]};
// smooth path through keys [t,[...]] (Catmull-Rom with real key times, no stops)
const jalur=(t,K)=>{const n=K.length;if(t<=K[0][0])return K[0][1].slice();if(t>=K[n-1][0])return K[n-1][1].slice();let i=1;while(t>=K[i][0])i++;const[t0,p0]=K[i-1],[t1,p1]=K[i],h=t1-t0,u=(t-t0)/h,m=(j,k)=>{if(j<=0||j>=n-1)return 0;const a=K[j-1],b=K[j+1];return (b[1][k]-a[1][k])/(b[0]-a[0])};
  return p0.map((v,k)=>{const u2=u*u,u3=u2*u;return (2*u3-3*u2+1)*v+(u3-2*u2+u)*h*m(i-1,k)+(-2*u3+3*u2)*p1[k]+(u3-u2)*h*m(i,k)})};
// a clock that slows down or speeds up: K=[[time,rate],...], rates are blended linearly and integrated
const waktu=(t,K)=>{let s=K[0][0]+Math.min(0,t-K[0][0])*K[0][1];for(let i=1;i<K.length;i++){const[a,r]=K[i-1],[b,q]=K[i];if(t<=a)return s;const x=Math.min(t,b)-a,e=r+(q-r)*x/(b-a);s+=x*(r+e)/2}const[z,r]=K[K.length-1];return t>z?s+(t-z)*r:s};
// point at distance s along a polyline (x,z) plus its direction
const susur=(P,s)=>{for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],d=Math.hypot(b[0]-a[0],b[1]-a[1]);if(s<=d||i===P.length-1){const u=cl(s/d);return [lerp(a[0],b[0],u),lerp(a[1],b[1],u),(b[0]-a[0])/d,(b[1]-a[1])/d]}s-=d}};
const panjang=P=>P.slice(1).reduce((a,b,i)=>a+Math.hypot(b[0]-P[i][0],b[1]-P[i][1]),0);
// step cycle seen from the front or the back: feet lift in turn, phase follows the distance walked
// o.tilt = camera height / distance (planted feet stay on their spot while the body moves on), o.maju +1 towards the camera, -1 away
const langkah=(ph,k=1,o={})=>{const N=L.anat(),Lk=o.Lk||.6,s=ph/Math.PI*Lk,tl=(o.tilt??.2)*(o.maju??1),J=[0,1].map(n=>{const j=N.jejak(s,Lk,n,{F:.15,geser:-N.MS,angkat:.075});return{z:(j.x-s)*k,y:j.y*k,k:cl(j.y*8+Math.max(0,j.th)*.9)*k}}),w=.020*Math.sin(ph)*k,y=.018*Math.cos(ph*2)*k,lg=(j,sd)=>{const x=sd*.060,Y=j.z*tl-j.y;return{f:{x,y:-Y,k:j.k*(o.maju<0?1:.5)},l:[[sd*.058+w*.6,lerp(-.8+y,Y,.5)-j.y*.9-.01],[x,Y-.045]]}},A_=lg(J[0],1),B_=lg(J[1],-1);
  return pose({hip:[w,-.8+y],neck:[w*.6,-1.45+y],head:[w*.4,-1.68+y],rl:A_.l,ll:B_.l,fr:A_.f,fl:B_.f,rh:[.205,-.805+y-.07*Math.max(0,Math.sin(ph))*k],lh:[-.205,-.805+y-.07*Math.max(0,-Math.sin(ph))*k],...o})};
// ---------- camera: eye, target, focal length ----------
function lihat(e,q,f=1300,o={}){const dx=q[0]-e[0],dz=q[2]-e[2],yw=Math.atan2(dx,dz),d=Math.hypot(dx,dz),p=Math.atan2(e[1]-q[1],d);const C={x:e[0],y:e[1],z:e[2],f,o:CX,yw,yc:Math.cos(yw),ys:Math.sin(yw),hy:CY-f*Math.tan(p),calm:0};fin(C);C.roll=o.roll||0;return C}
const goyang=(C,t,k=1)=>{const d={...C};d.x+=k*(.011*Math.sin(t*.83)+.005*Math.sin(t*2.1+1));d.y+=k*(.009*Math.sin(t*1.07+2)+.004*Math.sin(t*2.6));d.hy+=k*3*Math.sin(t*.9+1);d.yw+=k*.0016*Math.sin(t*.71+.4);d.yc=Math.cos(d.yw);d.ys=Math.sin(d.yw);return fin(d)};
const gulir=(g,r)=>{if(r){g.translate(CX,CY);g.rotate(r);const s=1+Math.abs(r)*1.9;g.scale(s,s);g.translate(-CX,-CY)}};
// ---------- body ----------
const siku=(n,h,side=1,a=.36,b=.33)=>{const dx=h[0]-n[0],dy=h[1]-n[1],d=Math.min(Math.hypot(dx,dy),a+b-.002),k=(a*a-b*b+d*d)/(2*d),q=Math.sqrt(Math.max(0,a*a-k*k)),L_=Math.hypot(dx,dy)||1,ux=dx/L_,uy=dy/L_;return [[n[0]+ux*k-uy*q*side,n[1]+uy*k+ux*q*side],[n[0]+ux*d,n[1]+uy*d]]};
const lutut=(h,f,side=1)=>siku(h,f,side,.396,.394);
// pose builder: hip, neck, head, feet and hands; elbows and knees are solved
const pose=o=>{const P={hip:o.hip||[0,-.8],neck:o.neck||[0,-1.455],head:o.head||[0,-1.685],ht:o.ht||0,ex:o.ex||0,fd:o.fd||0,lf:o.lf??true,af:o.af,fr:o.fr,fl:o.fl,tr:o.tr,tl:o.tl,th:o.th};
  P.ra=o.ra||siku(P.neck,o.rh||[.15,-.82],o.rs??-1);P.la=o.la||siku(P.neck,o.lh||[-.15,-.82],o.ls??1);
  P.rl=o.rl||lutut(P.hip,o.rf||[.05,-.02],o.rk??-1);P.ll=o.ll||lutut(P.hip,o.lf_||[-.05,-.02],o.lk??1);return P};
const hc=kan();
// posed main character with light from any side. rims: [dx,dy,colour,amount,radius] in metres from the feet
function tokoh(g,C,X,Y,Z,P,t,o={}){const p=pr(C,X,Y,Z);if(p.D<.35)return p;const S=p.s*(o.sc||1),K_=o.kotak||[1.15,2.25,1.15,.35],bx=Math.max(0,Math.floor(p.x-K_[0]*S)),by=Math.max(0,Math.floor(p.y-K_[1]*S)),ex=Math.min(W,Math.ceil(p.x+K_[2]*S)),ey=Math.min(H,Math.ceil(p.y+K_[3]*S)),w=ex-bx,h_=ey-by;if(w<2||h_<2)return p;
  const h=hc.g;h.setTransform(1,0,0,1,0,0);h.globalCompositeOperation='source-over';h.globalAlpha=1;h.clearRect(bx,by,w,h_);h.save();h.beginPath();h.rect(bx,by,w,h_);h.clip();h.save();h.translate(p.x,p.y);h.scale(S*(o.sx||1),S*(o.sy||1));if(o.rot)h.rotate(o.rot);me6(h,P,t,{dim:0,...o});if(o.lagi)o.lagi(h);h.restore();
  h.globalCompositeOperation='source-atop';if(o.shade){h.fillStyle=rgb(o.shade[0],o.shade[1]);h.fillRect(bx,by,w,h_)}
  for(const r of o.rims||[]){if(r[3]<=0)continue;const x=p.x+r[0]*S,y=p.y+r[1]*S,q=h.createRadialGradient(x,y,0,x,y,r[4]*S);q.addColorStop(0,rgb(r[2],r[3]));q.addColorStop(.45,rgb(r[2],r[3]*.45));q.addColorStop(1,rgb(r[2],0));h.fillStyle=q;h.fillRect(bx,by,w,h_)}h.restore();
  const a=g.globalAlpha,hx=p.x+P.neck[0]*S,hy=p.y+(P.neck[1]+.15)*S;if(o.bay!==0)glow(g,p.x+(P.hip[0]||0)*S,p.y,S*.5,[4,6,24],0);glow(g,hx,hy,S*1.05,o.auraC||[176,190,255],(o.aura??.3)*a);if(o.tepi){g.save();g.shadowColor=`rgba(8,5,26,${o.tepi})`;g.shadowBlur=Math.min(60,S*.075);g.drawImage(hc.c,bx,by,w,h_,bx,by,w,h_);g.restore()}g.drawImage(hc.c,bx,by,w,h_,bx,by,w,h_);
  const d=o.dim??0;if(!o.noheart)glow(g,hx,hy+.04*S,S*(.3+.05*Math.sin(t*2.4)),ROSE,(.42*(1-d)+(o.hati||0))*a*(o.hk??1));p.S=S;return p}
const bayang=(g,C,X,Z,r=.34,a=.45,Y=0)=>{const p=pr(C,X,Y,Z);if(p.D<.4)return;g.fillStyle=`rgba(4,6,24,${a})`;g.beginPath();g.ellipse(p.x,p.y,r*p.s,r*p.s*Math.max(.1,Math.abs((C.y-Y)/p.D)),0,0,TAU);g.fill()};
const kedip=(t,s=0)=>L.blinkK(t,s);
// a loved one as a warm silhouette (never a face): one shape that can be anybody
const sc=kan();
function siluet(g,x,y,s,draw,o={}){const h=sc.g,R=(o.r||1.3)*s,bx=Math.max(0,Math.floor(x-R)),by=Math.max(0,Math.floor(y-(o.h||2.1)*s)),ex=Math.min(W,Math.ceil(x+R)),ey=Math.min(H,Math.ceil(y+.25*s)),w=ex-bx,q=ey-by;if(w<2||q<2)return;
  h.setTransform(1,0,0,1,0,0);h.globalCompositeOperation='source-over';h.globalAlpha=1;h.clearRect(bx,by,w,q);h.save();h.beginPath();h.rect(bx,by,w,q);h.clip();h.save();h.translate(x,y);h.scale(s,s);h.lineCap=h.lineJoin='round';draw(h);h.restore();h.globalCompositeOperation='source-in';
  const G=h.createLinearGradient(x,by,x,ey);G.addColorStop(0,rgb(o.c1||[122,58,62]));G.addColorStop(1,rgb(o.c2||[74,34,56]));h.fillStyle=G;h.fillRect(bx,by,w,q);h.globalCompositeOperation='source-atop';
  for(const r of o.rims||[]){const X=x+r[0]*s,Y=y+r[1]*s,k=h.createRadialGradient(X,Y,0,X,Y,r[4]*s);k.addColorStop(0,rgb(r[2],r[3]));k.addColorStop(.5,rgb(r[2],r[3]*.35));k.addColorStop(1,rgb(r[2],0));h.fillStyle=k;h.fillRect(bx,by,w,q)}h.restore();g.drawImage(sc.c,bx,by,w,q,bx,by,w,q)}
// elbow from the old control point: on the real limb, never a curve
const siku2=(S,C,H_)=>[.22*S[0]+.56*C[0]+.22*H_[0],.22*S[1]+.56*C[1]+.22*H_[1]];
// the person who calls: rounded head, loose shirt, sarong. arms are [elbow,hand] pairs
function sosok(g,o={}){const br=o.br||0,hx=o.hx||0,lean=o.lean||0;g.save();g.lineCap=g.lineJoin='round';
  g.fillStyle='#fff';g.beginPath();g.moveTo(-.15,-.86);g.quadraticCurveTo(-.19,-.5,-.155+(o.kain||0),-.13);g.quadraticCurveTo(0,-.09,.155+(o.kain||0),-.13);g.quadraticCurveTo(.19,-.5,.15,-.86);g.fill();{const N=L.anat();g.fillStyle='#fff';for(const k of[-1,1]){N.kakiDepan(g,k*.075,.0,.20,k,{isi:'#fff',polos:1,px:9,buka:.10});g.beginPath();N.kapsul(g,[k*.07,-.24,0,.036],[k*.075,-.06,0,.027]);g.fill()}}
  g.translate(lean*.1,0);g.beginPath();g.moveTo(-.08,-1.38-br);g.quadraticCurveTo(-.21,-1.34-br,-.2,-1.18);g.lineTo(-.175,-.76);g.quadraticCurveTo(0,-.71,.175,-.76);g.lineTo(.2,-1.18);g.quadraticCurveTo(.21,-1.34-br,.08,-1.38-br);g.fill();
  for(const[a,s]of[[o.L||[[-.29,-1.0],[-.24,-.76]],-1],[o.R||[[.29,-1.0],[.24,-.76]],1]]){const N=L.anat(),S_=[s*.160,-1.27-br],h=a[1],e=siku2(S_,a[0],h),an=Math.atan2(h[1]-e[1],h[0]-e[0]),w=[h[0]-.03*Math.cos(an),h[1]-.03*Math.sin(an)],T0=g.getTransform(),O_=(s<0?o.tL:o.tR)||{},m=O_.m||s,A_=O_.ang??an;g.fillStyle='#fff';N.lenganDua(g,S_,e,w,.052,.043,.029);N.kecil(g,w[0],w[1],A_,.092*(O_.u||1),'#fff','#fff',O_.pose||'santai',{px:.092*Math.hypot(T0.a,T0.b),cermin:m<0,yaw:O_.yaw??N.putarT(A_,m,O_.jempol||[-s*.95,-.45]),telapak:O_.telapak})}
  g.lineWidth=.09;g.beginPath();g.moveTo(0,-1.36-br);g.lineTo(hx*.6,-1.46-br);g.stroke();g.save();g.translate(hx,-1.57-br);g.rotate(o.ht||0);disc(g,'#fff',0,0,.142,.158);g.beginPath();g.ellipse(0,-.045,.158,.13,0,0,TAU);g.fill();g.restore();g.restore()}
// ---------- weather ----------
const DR=Array.from({length:520},(_,i)=>({x:sR(i,901)*(W+300)-120,y:sR(i,902)*1400,l:i%4,v:.9+.25*sR(i,903)}));
// slow 1..0 : 0 freezes the drops; tt is the rain clock (integrated by the scene), slant in px/px
function hujan(g,tt,a=1,o={}){const s=o.sl??.07,ls=o.l||[0,1,2,3],k=o.k??1;g.save();g.lineCap='round';for(const l of ls){const Ln=[26,46,80,150][l]*k,V=[900,1350,2000,3000][l];g.strokeStyle=rgb(o.c||[176,200,255],[.16,.22,.22,.13][l]*a);g.lineWidth=[1.2,1.8,2.8,5][l];g.beginPath();for(const d of DR)if(d.l===l){const y=(((d.y+V*d.v*tt)%1400)+1400)%1400-190,x=d.x-y*s;g.moveTo(x,y);g.lineTo(x-Ln*s,y+Math.max(2,Ln))}g.stroke()}g.restore()}
const RP=Array.from({length:170},(_,i)=>({x:sR(i,911)*18-9,z:sR(i,912)*22-6,ph:sR(i,913),v:1.1+.7*sR(i,914)}));
function riakHujan(g,C,tt,a=1,Y=0,ox=0,oz=0){for(const r of RP){const u=((tt*r.v+r.ph)%1+1)%1,p=pr(C,r.x+ox,Y,r.z+oz);if(p.D<.8||p.x<-40||p.x>W+40||p.y>H+40)continue;const q=p.s*.16*u+1;g.strokeStyle=rgb([170,192,255],.42*(1-u)*a);g.lineWidth=Math.max(.8,p.s*.007);g.beginPath();g.ellipse(p.x,p.y,q,q*Math.max(.1,Math.abs((C.y-Y)/p.D)),0,0,TAU);g.stroke();if(u<.22&&p.s>60){g.strokeStyle=rgb([205,220,255],.5*a*(1-u*4.5));g.beginPath();for(const k of[-.05,0,.05]){g.moveTo(p.x+k*p.s*.4,p.y);g.lineTo(p.x+k*p.s*(1+3*u),p.y-p.s*(.03+.35*u))}g.stroke()}}}
function debu(g,t,n,c,a,sd=0,up=14,sz=1){L.debu(g,t,n,c,a,sd,up)}
// round out-of-focus lights drifting close to the lens
function bokeh(g,t,n,C_,a,sd=0,v=12,r0=26,r1=90){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const w=W+400,x=((sR(i,921+sd)*w+t*v*(.4+sR(i,922+sd)))%w+w)%w-200,y=sR(i,923+sd)*H*1.05+14*Math.sin(t*.5+i),r=lerp(r0,r1,sR(i,924+sd)**1.6),c=C_[i%C_.length],k=a*(.55+.45*Math.sin(t*(.5+sR(i,925+sd))+i*1.9)**2);g.fillStyle=rgb(c,.16*k);g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.strokeStyle=rgb(c,.2*k);g.lineWidth=2;g.stroke()}g.restore()}
// volumetric beam from (x,y) towards angle a
function sinar(g,x,y,a,len,w0,w1,c,al){if(al<=.003)return;g.save();g.globalCompositeOperation='lighter';g.translate(x,y);g.rotate(a);const q=g.createLinearGradient(0,0,len,0);q.addColorStop(0,rgb(c,al));q.addColorStop(.5,rgb(c,al*.4));q.addColorStop(1,rgb(c,0));g.fillStyle=q;g.beginPath();g.moveTo(0,-w0);g.lineTo(len,-w1);g.lineTo(len,w1);g.lineTo(0,w0);g.fill();g.restore()}
const bintang=(g,x,y,r,c,a,rot=0)=>{if(a<=.01)return;glow(g,x,y,r*2.2,c,.6*a);g.save();g.globalCompositeOperation='lighter';g.translate(x,y);g.rotate(rot);g.fillStyle=rgb(mixc(c,[255,255,255],.6),a);g.beginPath();for(let i=0;i<8;i++){const q=i*TAU/8,R=i%2?r*.16:r;g.lineTo(R*Math.cos(q),R*Math.sin(q))}g.fill();g.restore()};
// ---------- layers: draw at quarter size, blurred ----------
const qa=kan(W/4,H/4),qb=kan(W/4,H/4),ha=kan(W/2,H/2),hb=kan(W/2,H/2);
function kabur(g,r,draw,al=1){const A=bersih(ha);A.scale(.5,.5);draw(A);const B=hb.g;B.setTransform(1,0,0,1,0,0);B.globalCompositeOperation='copy';B.filter=`blur(${Math.max(.1,r/2)}px)`;B.drawImage(ha.c,0,0);B.filter='none';g.save();g.globalAlpha*=al;g.imageSmoothingQuality='high';g.drawImage(hb.c,0,0,W,H);g.restore()}
function kaburKan(g,src,r,al=1,op='source-over'){g.save();g.globalAlpha*=al;g.globalCompositeOperation=op;if(r<.5)g.drawImage(src,0,0,W,H);else if(r<9){const B=hb.g;B.setTransform(1,0,0,1,0,0);B.globalCompositeOperation='copy';B.filter=`blur(${r/2}px)`;B.drawImage(src,0,0,W/2,H/2);B.filter='none';g.imageSmoothingQuality='high';g.drawImage(hb.c,0,0,W,H)}else{const B=qb.g;B.setTransform(1,0,0,1,0,0);B.globalCompositeOperation='copy';B.filter=`blur(${r/4}px)`;B.drawImage(src,0,0,W/4,H/4);B.filter='none';g.imageSmoothingQuality='high';g.drawImage(qb.c,0,0,W,H)}g.restore()}
// quarter-size light layer added on top
const gl4=kan(W/4,H/4);function cahaya4(g,draw,a=1){const A=bersih(gl4);A.scale(.25,.25);draw(A);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a;g.imageSmoothingQuality='high';g.drawImage(gl4.c,0,0,W,H);g.restore()}
const b1=kan(W/4,H/4),b2=kan(W/4,H/4),b3=kan(W/4,H/4);
function mekar(g,k=.5,r=6){const a=b1.g,b=b2.g,c=b3.g;a.globalCompositeOperation='copy';a.imageSmoothingQuality='medium';a.drawImage(g.canvas,0,0,W/4,H/4);b.globalCompositeOperation='copy';b.drawImage(b1.c,0,0);b.globalCompositeOperation='multiply';b.drawImage(b1.c,0,0);c.globalCompositeOperation='copy';c.filter=`blur(${r}px)`;c.drawImage(b2.c,0,0);c.filter=`blur(${r*3.2}px)`;c.globalCompositeOperation='lighter';c.globalAlpha=.45;c.drawImage(b2.c,0,0);c.globalAlpha=1;c.filter='none';g.save();g.globalCompositeOperation='screen';g.globalAlpha=k;g.imageSmoothingQuality='high';g.drawImage(b3.c,0,0,W,H);g.restore()}
const VC0=[4,7,24],vk={};function vinyet(g,k=.5,c=VC0){const n=c.join();if(!vk[n]){const q=kan(W/4,H/4),V=q.g.createRadialGradient(CX/4,CY/4,120,CX/4,CY/4,292);V.addColorStop(0,rgb(c,0));V.addColorStop(.6,rgb(c,.38));V.addColorStop(1,rgb(c,1));q.g.fillStyle=V;q.g.fillRect(0,0,W/4,H/4);vk[n]=q}g.save();g.globalAlpha=k;g.imageSmoothingQuality='high';g.drawImage(vk[n].c,0,0,W,H);g.restore()}
const rias=(g,c,a,op='soft-light')=>{if(a<=0)return;g.save();g.globalCompositeOperation=op;g.fillStyle=rgb(c,a);g.fillRect(0,0,W,H);g.restore()};
// true darks and full contrast: the picture laid over itself
const kontras=(g,k=.4)=>{if(k<=0)return;g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='overlay';g.globalAlpha=k;g.drawImage(g.canvas,0,0);g.restore()};
const akhiri=(g,t,o={})=>{mekar(g,o.b??.5,o.r??6);vinyet(g,o.v??.5,o.vc)};
// ---------- small things ----------
// path of a 3D polygon clipped at the near plane; false when nothing is in front of the camera
const jalur3=(g,C,P,N=.25)=>{const q=P.map(p=>{let dx=p[0]-C.x,dz=p[2]-C.z;const dy=p[1]-C.y;if(C.yw){const a=dx*C.yc-dz*C.ys;dz=dx*C.ys+dz*C.yc;dx=a}return [dx,dy*C.c+dz*C.s,dz*C.c-dy*C.s]}),o=[];q.forEach((a,i)=>{const b=q[(i+1)%q.length];if(a[2]>=N)o.push(a);if((a[2]>=N)!==(b[2]>=N)){const u=(N-a[2])/(b[2]-a[2]);o.push(a.map((v,k)=>lerp(v,b[k],u)))}});g.beginPath();if(o.length<3)return false;o.forEach((a,i)=>g[i?'lineTo':'moveTo']((C.o??CX)+C.f*a[0]/a[2],CY-C.f*a[1]/a[2]));g.closePath();return true};
const quad=(C,P)=>P.map(q=>pr(C,...q));const jalurQ=(g,q)=>{g.beginPath();q.forEach((a,i)=>g[i?'lineTo':'moveTo'](a.x,a.y));g.closePath()};
const amber=[255,186,104],emas=[255,214,150],dingin=[150,170,255];
function gelas(g,x,y,w,h,lv,t,gel=0,warm=0){g.save();g.translate(x,y);const path=()=>{g.beginPath();g.moveTo(-w/2,-h);g.lineTo(w/2,-h);g.lineTo(w*.41,-h*.03);g.quadraticCurveTo(0,h*.05,-w*.41,-h*.03);g.closePath()};path();g.fillStyle=rgb(mixc([150,185,255],[255,205,150],warm),.15);g.fill();const wy=-h*.06-h*.78*lv;g.save();path();g.clip();const amp=h*(.004+.022*gel);
  const q=g.createLinearGradient(0,wy,0,0);q.addColorStop(0,rgb(mixc([140,186,255],[255,206,150],warm),.75));q.addColorStop(1,rgb(mixc([58,98,205],[214,112,92],warm),.8));g.fillStyle=q;g.beginPath();g.moveTo(-w,0);for(let i=0;i<=24;i++)g.lineTo(-w/2+w*i/24,wy+amp*Math.sin(i*1.25+t*34)*Math.cos(i*.4));g.lineTo(w,h*.1);g.lineTo(-w,h*.1);g.fill();
  sinar(g,-w*.2,-h*.8,Math.PI*.42,h*.8,w*.03,w*.16,[255,255,255],.25);g.restore();const ey=w*.075;g.strokeStyle='rgba(230,240,255,.8)';g.lineWidth=Math.max(1.4,w*.018);g.fillStyle='rgba(225,240,255,.32)';g.beginPath();g.ellipse(0,wy,w*.475,ey,0,0,TAU);g.fill();g.stroke();
  if(gel>.02)for(let k=0;k<4;k++){const u=((t*2.6+k/4)%1);g.strokeStyle=rgb(mixc([240,248,255],[255,230,180],warm),(1-u)*gel*.95);g.lineWidth=w*.014;g.beginPath();g.ellipse(0,wy,w*.46*u,ey*u,0,0,TAU);g.stroke()}
  path();g.strokeStyle='rgba(222,234,255,.75)';g.lineWidth=Math.max(1.6,w*.024);g.stroke();g.beginPath();g.ellipse(0,-h,w/2,ey*1.05,0,0,TAU);g.stroke();g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=w*.05;g.lineCap='round';g.beginPath();g.moveTo(-w*.35,-h*.86);g.lineTo(-w*.3,-h*.25);g.stroke();g.restore()}
// falling / hanging drop with a tiny upside-down picture of a colour pair inside
function tetes(g,x,y,r,o={}){const a=o.a??1;if(a<=0)return;g.save();g.globalAlpha*=a;g.translate(x,y);g.rotate(o.rot||0);const s=o.str||1;const path=()=>{g.beginPath();g.moveTo(0,-r*1.55*s);g.bezierCurveTo(r*.35,-r*.9*s,r,-r*.35,r,r*.18);g.bezierCurveTo(r,r*.8,r*.5,r*1.08,0,r*1.08);g.bezierCurveTo(-r*.5,r*1.08,-r,r*.8,-r,r*.18);g.bezierCurveTo(-r,-r*.35,-r*.35,-r*.9*s,0,-r*1.55*s);g.closePath()};
  g.save();path();g.clip();if(o.isi)o.isi(g,r);else{const q=g.createLinearGradient(0,-r*1.4,0,r);q.addColorStop(0,rgb(o.c1||[90,112,210],.35));q.addColorStop(.5,rgb(o.c2||[70,96,215],.55));q.addColorStop(1,rgb(o.c3||[206,224,255],.85));g.fillStyle=q;g.fillRect(-r*2,-r*3,r*4,r*5)}
  for(const[w,al]of[[.5,.1],[.28,.16],[.12,.34],[.04,.7]]){path();g.strokeStyle=rgb(o.tepi||[225,236,255],al);g.lineWidth=r*w;g.stroke()}g.restore();
  const kl=o.kilap??1;g.fillStyle=`rgba(255,255,255,${.9*kl})`;g.beginPath();g.ellipse(-r*.42,-r*.12,r*.13,r*.28,.35,0,TAU);g.fill();g.fillStyle=`rgba(255,255,255,${.55*kl})`;g.beginPath();g.arc(r*.4,r*.55,r*.09,0,TAU);g.fill();g.restore()}
module.exports={siku2,VC0,waktu,susur,panjang,langkah,jalur3,L,D,kan,kanvas,bersih,sj,lin,ej,ada,kf,lpv,jalur,lihat,goyang,gulir,siku,lutut,pose,tokoh,bayang,kedip,siluet,sosok,hujan,riakHujan,debu,bokeh,sinar,bintang,kabur,kaburKan,cahaya4,mekar,vinyet,rias,kontras,akhiri,quad,jalurQ,amber,emas,dingin,gelas,tetes};
