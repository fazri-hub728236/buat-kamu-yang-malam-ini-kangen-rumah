// A real hug: soft white arms that wrap around a body. The hands lie on the opposite upper arm, the fingers bend around it.
const L=require('./pustaka.js'),AN=require('./anatomi.js');const {TAU,cl,lerp,sm,mixc,rgb}=L;const {hypot,atan2,cos,sin,max,PI}=Math;
const lp=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k)),q3=(a,b,c,k)=>{const u=1-k;return a.map((v,i)=>u*u*v+2*u*k*b[i]+k*k*c[i])};
// relaxed fingers around a round arm; thumb rests on top of it
const RANGKUL={j:[[.56,.98,.50],[.60,1.04,.54],[.66,1.08,.56],[.74,1.08,.56]],s:.30,t:[.62,.30,.26,.30,.35]},LEPAS={j:[[.16,.30,.18],[.20,.36,.20],[.26,.42,.24],[.34,.46,.26]],s:.8,t:[.74,.26,.12,.14,.2]};
const EDGE=[150,156,214],TED=[104,108,186];
// centre line with a round elbow, radius shoulder / elbow / wrist
function alur(S,E,W,r,b=.34){const A=lp(E,S,b),B=lp(E,W,b),P=[],tb=(p,u)=>P.push({x:p[0],y:p[1],r:u<.5?lerp(r[0],r[1],sm(u*2)):lerp(r[1],r[2],sm(u*2-1))});for(let i=0;i<12;i++)tb(lp(S,A,i/12),.5*(1-b)*i/12);for(let i=0;i<=16;i++)tb(q3(A,E,B,i/16),lerp(.5-.5*b,.5+.5*b,i/16));for(let i=1;i<=12;i++)tb(lp(B,W,i/12),lerp(.5+.5*b,1,i/12));return P}
// o: a0 where the edge line starts to show (so that the shoulder melts into the body), bay strength of the shadow, w {c0,c1}
function tabung(g,P,o={}){const n=P.length,R=P[n>>1].r,w=o.w||{c0:[255,255,255],c1:[232,236,254]},bentuk=(k=1,dx=0,dy=0)=>{g.beginPath();for(let i=0;i+1<n;i++)AN.kapsul(g,[P[i].x+dx,P[i].y+dy,0,P[i].r*k],[P[i+1].x+dx,P[i+1].y+dy,0,P[i+1].r*k])},garis=f=>{g.beginPath();P.forEach((p,i)=>g[i?'lineTo':'moveTo'](p.x+.34*p.r*f,p.y+.94*p.r*f))};
  const pudar=(c,al)=>{const Q=g.createLinearGradient(P[0].x,P[0].y,P[Math.round(n*.34)].x,P[Math.round(n*.34)].y);Q.addColorStop(.12,rgb(c,0));Q.addColorStop(1,rgb(c,al));return Q};
  g.save();g.lineCap=g.lineJoin='round';const by=o.bay??1,a=P[0],m=P[Math.round(n*.30)];if(by>0){g.save();g.globalCompositeOperation='source-atop';for(const[k,d,al]of[[.62,.62,.30],[.22,.26,.26]]){const Q=g.createLinearGradient(a.x,a.y,m.x,m.y);Q.addColorStop(.1,rgb(TED,0));Q.addColorStop(1,rgb(TED,al*by));g.filter=`blur(${max(.6,R*k)}px)`;bentuk(1.0,R*d*.2,R*d);g.fillStyle=Q;g.fill()}g.restore()}
  const T=g.createLinearGradient(a.x,a.y,m.x,m.y);T.addColorStop(0,rgb(EDGE,0));T.addColorStop(1,rgb(EDGE,.92));bentuk();g.strokeStyle=o.a0===0?rgb(EDGE,.92):T;g.lineWidth=max(1.2,R*.13);g.stroke();
  const ys=o.ys||P.map(p=>p.y),y0=Math.min(...ys)-R,y1=max(...ys)+R,G=g.createLinearGradient(0,y0,0,y1);G.addColorStop(0,rgb(w.c0));G.addColorStop(1,rgb(w.c1));g.fillStyle=G;if(o.mulus){const c=mixc(w.c0,w.c1,cl((m.y-y0)/(y1-y0))),Q=g.createLinearGradient(a.x,a.y,m.x,m.y);Q.addColorStop(.1,rgb(c,0));Q.addColorStop(1,rgb(c));g.fillStyle=Q}g.fill();
  g.save();bentuk();g.clip();g.filter=`blur(${max(.5,R*.20)}px)`;for(let q=0;q<4;q++){const v=q/3;g.strokeStyle=pudar(TED,lerp(.050,.095,v));g.lineWidth=R*lerp(1.35,.30,v);garis(lerp(.76,1.05,v));g.stroke()}for(let q=0;q<2;q++){g.strokeStyle=pudar([255,255,255],.34);g.lineWidth=R*lerp(.9,.35,q);garis(-lerp(.48,.66,q));g.stroke()}g.filter='none';
  // two small soft creases inside the elbow
  if(o.lipat!==0){const e=P[Math.round(n*.5)],p0=P[Math.round(n*.3)],p1=P[Math.round(n*.7)],ix=(p0.x+p1.x)/2-e.x,iy=(p0.y+p1.y)/2-e.y,d=hypot(ix,iy)||1,X=e.x+ix/d*e.r,Y=e.y+iy/d*e.r;g.strokeStyle=rgb(TED,.34);g.lineWidth=max(1,R*.07);for(const s of[-.5,.38]){const c=cos(s),z=sin(s),dx=-ix/d,dy=-iy/d;g.beginPath();g.moveTo(X,Y);g.quadraticCurveTo(X+(dx*c-dy*z)*e.r*.45+dy*s*e.r*.3,Y+(dx*z+dy*c)*e.r*.45,X+(dx*c-dy*z)*e.r*.85,Y+(dx*z+dy*c)*e.r*.85);g.stroke()}}
  g.restore();g.restore()}
// hand that grows out of the tube without a seam. (x,y) wrist, ang direction of the fingers, m = +1 / -1, u palm length in px
function tanganP(g,x,y,ang,u,pose,m,o={}){const M={x,y,u,rot:ang+PI/2,m,telapak:0,yaw:o.yaw||0,pitch:o.pitch||0,asal:0,persp:.06},W={...AN.PUTIH,...(o.warna||{}),garis:rgb(EDGE,.95),garisW:max(1,u*.020)},c=cos(ang),s=sin(ang),q=(a,b)=>[x+c*a*u-s*b*u,y+s*a*u+c*b*u],kotak=()=>{g.beginPath();[[.08,-3],[4,-3],[4,3],[.08,3]].forEach((v,i)=>g[i?'lineTo':'moveTo'](...q(...v)));g.clip()};
  // shadow of the hand on what it holds
  if(o.bay!==0){g.save();g.globalCompositeOperation='source-atop';kotak();const a=q(.25,0),b=q(1.12,0);for(const[k,d,al]of[[.20,.20,.34],[.07,.08,.30]]){g.filter=`blur(${max(.6,u*k)}px)`;g.fillStyle=rgb(TED,al*(o.bay??1));g.beginPath();AN.kapsul(g,[a[0]+u*d*.2,a[1]+u*d,0,u*.34],[b[0]+u*d*.2,b[1]+u*d,0,u*.40]);g.fill()}g.restore()}
  g.save();kotak();AN.gambar(g,M,pose,{warna:W,lengan:0,tanpaLengan:1,detail:u>26?1:0});g.restore();
  const tc=o.warna?o.warna.c2.join():'247,248,255',A=q(-.45,0),B=q(.34,0),G=g.createLinearGradient(...A,...q(.66,0));for(const[f,al]of[[0,0],[.34,.75],[.46,1],[.70,1],[1,0]])G.addColorStop(f,`rgba(${tc},${al})`);g.fillStyle=G;g.beginPath();AN.kapsul(g,[...A,0,u*.24],[...q(.02,0),0,u*.255]);AN.kapsul(g,[...q(.02,0),0,u*.255],[...B,0,u*.27]);g.fill()}
// ---------- hugging oneself, seen from the front ----------
// chest frame: origin at the neck, y down, turned by phi. k 0 hands together in the lap, .5 arms wide open, 1 wrapped around the body
const KUNCI={S:[.064,.066],E:[[.235,.350],[.315,.225],[.172,.338]],W:[[.100,.300],[.425,.020],[-.046,.270]],E2:[[.235,.350],[.315,.215],[.168,.350]],W2:[[.100,.300],[.425,.010],[-.044,.238]]};
function lenganDiri(k,t){const b=sm(cl(k*2)),c=sm(cl(k*2-1)),nf=.5+.5*sin(t*1.75),f=K=>k<=.5?lp(K[0],K[1],b):q3(K[1],lp(K[1],K[2],.5).map((v,i)=>v+[.05,.05][i]),K[2],c),w=.006*nf*c,ang=.010*c*nf;return{c,kn:{S:[KUNCI.S[0]+.004*nf*c,KUNCI.S[1]-.016*c-.005*nf*c],E:[f(KUNCI.E)[0]+w,f(KUNCI.E)[1]-ang],W:f(KUNCI.W)},kr:{S:[-KUNCI.S[0]-.004*nf*c,KUNCI.S[1]-.016*c-.005*nf*c],E:[-f(KUNCI.E2)[0]-w,f(KUNCI.E2)[1]-ang],W:lp(f(KUNCI.W2),f(KUNCI.W2),0).map((v,i)=>i?v:-v)}}}
// soft slope from the neck to the round shoulders
function bahu(g,px,A,r=.036,c='#fdfdff'){const n=[[-.034,-.030],[.034,-.030]].map(px),R=px([A.kn.S[0]+.006,A.kn.S[1]-r+.0002]),L_=px([A.kr.S[0]-.006,A.kr.S[1]-r+.0002]),kR=px([.042,A.kn.S[1]-r-.004]),kL=px([-.042,A.kr.S[1]-r-.004]),b=[[.066,.100],[-.066,.100]].map(px);g.fillStyle=c;g.beginPath();g.moveTo(...n[0]);g.lineTo(...n[1]);g.quadraticCurveTo(...kR,...R);g.lineTo(...b[0]);g.lineTo(...b[1]);g.lineTo(...L_);g.quadraticCurveTo(...kL,...n[0]);g.fill()}
// q: context of the figure (its own transform), N neck point, phi lean of the chest
function pelukDiri(q,N,phi,k,t){const T=q.getTransform(),z=hypot(T.a,T.b),c0=cos(phi),s0=sin(phi),px=p=>{const x=N[0]+p[0]*c0-p[1]*s0,y=N[1]+p[0]*s0+p[1]*c0;return[T.a*x+T.c*y+T.e,T.b*x+T.d*y+T.f]},A=lenganDiri(k,t),r=[.036*z,.029*z,.0245*z],u=.092*z,c=A.c;q.save();q.setTransform(1,0,0,1,0,0);bahu(q,px,A);
  const satu=(a,m,tahap)=>{const S=px(a.S),E=px(a.E),W=px(a.W),P=alur(S,E,W,r,.32),an=atan2(W[1]-E[1],W[0]-E[0]);if(tahap!==2)tabung(q,P,{bay:.9*c+.1});if(tahap!==1){const mk=lerp(0,m*.05,c);if(tahap===2){// the arm in front: everything below the hand of the other arm
        const ys=P.map(p=>p.y);tabung(q,P.slice(17),{ys,bay:1,lipat:0,mulus:1})}
      const W2=[W[0]-cos(an)*u*.05,W[1]-sin(an)*u*.05];tanganP(q,W2[0],W2[1],an+mk,u,AN.campur(LEPAS,RANGKUL,c),m,{yaw:lerp(m*-.5,0,c),bay:c})}};
  if(c<=.02){satu(A.kr,-1);satu(A.kn,1)}else{satu(A.kn,1,1);satu(A.kr,-1);satu(A.kn,1,2)}q.restore();return A}
module.exports={bahu,RANGKUL,LEPAS,alur,tabung,tanganP,lenganDiri,pelukDiri,lp,q3};
