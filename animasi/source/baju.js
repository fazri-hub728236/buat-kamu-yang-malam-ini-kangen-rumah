// One continuous sleeve: a single soft shape from the shoulder, around the elbow, to the cuff. The arm is three real joints in the room
// with two bones of the same length, so it keeps its shape while the camera moves around it.
const L=require('./pustaka.js'),AN=require('./anatomi.js');const {TAU,cl,lerp,mixc,rgb,pr}=L;const {hypot,sqrt,min,max,atan2}=Math;
// elbow for two equal bones. S shoulder, H wrist, l bone length, pole = where the elbow points
function siku(S,H,l,pole){const d=H.map((v,i)=>v-S[i]),n=hypot(...d),a=d.map(v=>v/n),q=pole[0]*a[0]+pole[1]*a[1]+pole[2]*a[2],p=pole.map((v,i)=>v-q*a[i]),m=hypot(...p),h=sqrt(max(0,l*l-n*n/4));return S.map((v,i)=>(v+H[i])/2+p[i]/m*h)}
const cmp=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k));
// centre line of the sleeve with a round elbow; r = radius at shoulder, elbow, cuff (in metres)
function garisLengan(S,E,H,r,o={}){const b=o.bulat??.36,m=o.manset??.90,A=cmp(E,S,b),B=cmp(E,H,b),M=cmp(E,H,m),P=[];const tb=(p,u)=>P.push([p[0],p[1],p[2],u<.5?lerp(r[0],r[1],L.sm(u*2)):lerp(r[1],r[2],L.sm(u*2-1))]);
  for(let i=0;i<14;i++)tb(cmp(S,A,i/14),.5*(1-b)*i/14);for(let i=0;i<=16;i++){const u=i/16;tb(cmp(cmp(A,E,u),cmp(E,B,u),u),lerp(.5*(1-b),.5+.5*b/m,u))}for(let i=1;i<=14;i++)tb(cmp(B,M,i/14),lerp(.5+.5*b/m,1,i/14));return P}
// draws the sleeve. Returns the opening of the cuff on the screen: {x,y,r,a} so that the wrist can come out of it
function lengan(g,C,S,E,H,r,c,o={}){const P=garisLengan(S,E,H,r,o).map(q=>{const p=pr(C,q[0],q[1],q[2]);return{x:p.x,y:p.y,D:p.D,r:p.s*q[3],s:p.s}});if(P.some(p=>p.D<.14))return null;const n=P.length,sk=P[n>>1].s;
  const bentuk=(k=1,dx=0,dy=0)=>{g.beginPath();for(let i=0;i+1<n;i++){const a=P[i],b=P[i+1];AN.kapsul(g,[a.x+dx,a.y+dy,0,a.r*k],[b.x+dx,b.y+dy,0,b.r*k])}},alur=(f,lx,ly)=>{g.beginPath();P.forEach((p,i)=>g[i?'lineTo':'moveTo'](p.x+lx*p.r*f,p.y+ly*p.r*f))};
  const gl=mixc(c[1],[14,20,34],.55),lx=.34,ly=.94,w=hypot(P[0].r,0);g.save();g.lineCap=g.lineJoin='round';
  // soft shadow on the shirt below, thin dark edge, the cloth
  {g.save();if(o.bayang)o.bayang(g);for(let i=4;i>0;i--){bentuk(1+.05*i,sk*.004,sk*(.008+.005*i));g.fillStyle=rgb(gl,.075);g.fill()}g.restore()}
  const a=P[0],z=P[n-1],TP=g.createLinearGradient(a.x,a.y,P[9].x,P[9].y);TP.addColorStop(0,rgb(gl,0));TP.addColorStop(1,rgb(gl,.70));bentuk(1);g.strokeStyle=TP;g.lineWidth=max(1,sk*.0055);g.stroke();const G=g.createLinearGradient(a.x,a.y,z.x,z.y);G.addColorStop(0,rgb(o.bahu||mixc(c[0],c[1],.40)));G.addColorStop(.40,rgb(mixc(c[0],c[1],.40)));G.addColorStop(1,rgb(mixc(c[0],c[1],.14)));g.fillStyle=G;g.fill();
  g.save();bentuk(1);g.clip();
  for(let q=0;q<12;q++){const v=q/11,f=lerp(.80,1.04,v),k=lerp(1.75,.16,v),al=lerp(.030,.055,v);g.strokeStyle=rgb(gl,al);g.lineWidth=P[n>>1].r*k;alur(f,lx,ly);g.stroke()}
  for(let q=0;q<9;q++){const v=q/8,f=lerp(.58,.88,v),k=lerp(1.25,.14,v),al=lerp(.018,.036,v);g.strokeStyle=rgb([255,236,206],al);g.lineWidth=P[n>>1].r*k;alur(-f,lx,ly);g.stroke()}
  // folds: the cloth gathers on the inside of the elbow and fans out over it
  const at=u=>{const i=cl(u)*(n-1),j=min(n-2,Math.floor(i)),k=i-j,A=P[j],B=P[j+1],t=atan2(B.y-A.y,B.x-A.x);return{x:lerp(A.x,B.x,k),y:lerp(A.y,B.y,k),r:lerp(A.r,B.r,k),nx:-Math.sin(t),ny:Math.cos(t),tx:Math.cos(t),ty:Math.sin(t)}},e=at(.49),d0=at(.2),d1=at(.8),ix=(d0.x+d1.x)/2-e.x,iy=(d0.y+d1.y)/2-e.y,sg=e.nx*ix+e.ny*iy>0?1:-1;
  // one fold = a soft crescent: thin at both ends, a wide faint one under a narrow darker one
  const lipat=(u,v,p0,p1,bk,al,lw)=>{const A=at(u),B=at(v),X=A.x+A.nx*sg*A.r*p0,Y=A.y+A.ny*sg*A.r*p0,x=B.x+B.nx*sg*B.r*p1,y=B.y+B.ny*sg*B.r*p1,l=hypot(x-X,y-Y)||1,px=-(y-Y)/l,py=(x-X)/l,mx=(X+x)/2+px*bk*A.r,my=(Y+y)/2+py*bk*A.r;for(const[c_,al_,q,d]of[[gl,al*.30,3.0,.5],[gl,al*.35,1.9,.2],[gl,al*.55,1,0],[[255,240,214],al*.12,1.6,-2.2]]){const w=sk*lw*q,ox=px*d*sk*lw,oy=py*d*sk*lw;g.fillStyle=rgb(c_,al_);g.beginPath();g.moveTo(X+ox,Y+oy);g.quadraticCurveTo(mx+px*w+ox,my+py*w+oy,x+ox,y+oy);g.quadraticCurveTo(mx-px*w+ox,my-py*w+oy,X+ox,Y+oy);g.fill()}};
  if(!o.polos){lipat(.46,.31,1.02,.10,.42,.50,.0085);lipat(.49,.42,1.05,-.42,.30,.62,.0095);lipat(.505,.53,1.05,-.50,-.05,.55,.0090);lipat(.53,.66,1.02,-.05,-.36,.50,.0085);lipat(.77,.70,-1.0,.15,-.22,.42,.0070);lipat(.90,.80,1.0,.0,.26,.40,.0070)}
  g.restore();
  // cuff
  const q=at(1),v=at(.93),an=atan2(q.ty,q.tx);g.fillStyle=rgb(mixc(c[0],[255,240,214],.16));g.strokeStyle=rgb(gl,.55);g.lineWidth=max(.8,sk*.0045);g.beginPath();g.moveTo(v.x+v.nx*v.r*1.05,v.y+v.ny*v.r*1.05);g.lineTo(q.x+q.nx*q.r*1.08,q.y+q.ny*q.r*1.08);g.ellipse(q.x,q.y,q.r*.34,q.r*1.08,an,Math.PI/2,-Math.PI/2,true);g.lineTo(v.x-v.nx*v.r*1.05,v.y-v.ny*v.r*1.05);g.ellipse(v.x,v.y,v.r*.34,v.r*1.05,an,-Math.PI/2,Math.PI/2);g.closePath();g.fill();g.stroke();
  g.fillStyle=rgb(mixc(c[1],[10,8,22],.62));g.beginPath();g.ellipse(q.x+q.tx*q.r*.05,q.y+q.ty*q.r*.05,q.r*.28,q.r*.95,an,0,TAU);g.fill();g.restore();return{x:q.x,y:q.y,r:q.r,a:an}}
// the wrist is only seen through the opening of the cuff and beyond it
function klipManset(g,q){const c=Math.cos(q.a),s=Math.sin(q.a),R=6000,x=q.x+c*q.r*.05,y=q.y+s*q.r*.05;g.beginPath();g.ellipse(x,y,q.r*.28,q.r*.95,q.a,-Math.PI/2,Math.PI/2,true);g.lineTo(x-s*R,y+c*R);g.lineTo(x-s*R+c*R,y+c*R+s*R);g.lineTo(x+s*R+c*R,y-c*R+s*R);g.lineTo(x+s*R,y-c*R);g.closePath();g.clip()}
module.exports={klipManset,siku,garisLengan,lengan};
