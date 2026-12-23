// One continuous world between the rented room (z 0) and home (z 560): city, rails, river, misty rice fields, village, family house.
// It can be flown through in both directions. o.zf = how far the light of the porch lamp has already run (560 -> 0).
const I=require('./inti.js'),J=require('./ranjang.js'),{L,D,sj,ada,sinar,bintang}=I;
const {W,H,CX,CY,TAU,cl,lerp,sm,ease,mixc,rgb,pr,poly,wall,glow,at,st,disc,sR,rrct}=L;
const ZH=560,ZK=150,KU=[9,12.5,4.02]; // house front, rails, my window
const jx=z=>{const u=cl(z/ZH);return Math.sin(Math.PI*u)**.7*(30*Math.sin(z/62+.5)+12*Math.sin(z/27+1))};
const sungai=x=>198+15*Math.sin(x/60+.5)+6*Math.sin(x/23),LS=12;
const KAB=[86,78,150],MALAM=[14,18,62];
const kabutD=(c,d,k=1)=>mixc(c,KAB,cl(d/520)**.8*.72*k);
// ---------- things ----------
const GD=[];{let n=0;for(let z=-44;z<128;z+=15)for(let x=-176;x<=176;x+=14){const c=x+4*(sR(n,4001)-.5),w=9+3*sR(n,4002),d=9+3*sR(n,4003);n++;if(Math.abs(c-jx(z+5))<w/2+6||(Math.abs(c-KU[0])<13&&z>-14&&z<34))continue;const k=Math.exp(-(((x+10)/64)**2)-(((z-50)/52)**2)),h=7+9*sR(n,4004)+42*k*(.35+.65*sR(n,4005));GD.push({x0:c-w/2,x1:c+w/2,z0:z,z1:z+d,h,n,c:mixc([24,30,88],[58,46,118],sR(n,4006))})}
  GD.push({x0:4,x1:14,z0:-6,z1:4,h:19,n:9001,c:[44,42,112],ku:1})}
for(const b of GD){const nx=Math.max(2,Math.round((b.x1-b.x0)/2)),ny=Math.floor((b.h-2)/2.6);b.J=[];for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const r=sR(b.n*31+i*7+j,4007);if(r<.42&&!b.ku)b.J.push([(i+.5)/nx,1.8+j*2.6,Math.floor(r*37)%5])}}
const WJ=[[255,196,126],[160,180,255],[255,206,150],[196,170,255],[140,200,255]];
const SW=[];for(let z=222;z<556;z+=11)for(let x=-250;x<250;x+=15){const n=SW.length,X=x+5*sR(n,4011);if(Math.abs(X+7-jx(z+5))<11)continue;if(z>500&&Math.abs(X)<64)continue;SW.push({x:X,z,a:sR(n,4012),b:sR(n,4013)})}
const bk=(x,z)=>[x+4*Math.sin(z/17+x/50)+2*Math.sin(z/7),.02,z+3.4*Math.sin(x/19)+1.4*Math.sin(x/7+z/21)];
const PH=[];for(let i=0;i<150;i++){const z=218+sR(i,4021)*345,x=(sR(i,4022)-.5)*330;if(Math.abs(x-jx(z))<7||(z>536&&Math.abs(x)<17)||(z>505&&Math.abs(x)<9))continue;PH.push({x,z,h:3.4+3.2*sR(i,4023),k:sR(i,4024)<.42?1:0,n:i})}
const RM=[];[[-21,548,0],[22,545,1],[-40,532,2],[41,528,3],[-25,520,4],[25,515,5],[-58,512,6],[58,540,7],[-17,494,8],[19,489,9],[-46,480,10],[44,484,11]].forEach(([x,z,n])=>RM.push({x,z,n}));
// ---------- small house seen from any side ----------
function rumahKecil(g,C,q,t,on,o={}){const{x,z}=q,w=o.w||3,d=o.d||4.4,h=o.h||2.7,p=pr(C,x,1.5,z);if(p.D<1.5)return;const f=x=>rgb(kabutD(x,p.D,.8)),zf=C.z<z?z-d/2:z+d/2,xs=C.x<x?x-w:x+w;
  poly(g,C,[[xs,0,z-d/2],[xs,0,z+d/2],[xs,h,z+d/2],[xs,h+1.7,z],[xs,h,z-d/2]],f([62,54,116]));wall(g,C,x-w,x+w,0,h,zf,f([86,76,142]));
  if(p.s>1.6){const m=mixc([44,42,104],[255,204,124],on);for(const k of[-.55,.55]){wall(g,C,x+k*w-.55,x+k*w+.55,.95,1.95,zf+(C.z<z?-.03:.03),rgb(m));if(on>.05){const r=pr(C,x+k*w,1.45,zf);glow(g,r.x,r.y,Math.max(3,r.s*1.7),[255,190,110],.4*on)}}wall(g,C,x-.4,x+.4,0,1.9,zf+(C.z<z?-.03:.03),f([50,40,92]))}
  const a=[[x-w-.4,h-.1,z-d/2-.6],[x+w+.4,h-.1,z-d/2-.6],[x+w+.2,h+1.8,z],[x-w-.2,h+1.8,z]],b=[[x-w-.4,h-.1,z+d/2+.6],[x+w+.4,h-.1,z+d/2+.6],[x+w+.2,h+1.8,z],[x-w-.2,h+1.8,z]],R1=o.atap||[92,60,122],R2=mixc(R1,[20,16,60],.3);
  const S=C.z<z?[[b,R2],[a,R1]]:[[a,R2],[b,R1]];for(const[P,c]of S){poly(g,C,P,f(c));if(p.s>5)for(let i=1;i<7;i++){const u=i/7,L_=[lerp(P[0][0],P[3][0],u),lerp(P[0][1],P[3][1],u)+.03,lerp(P[0][2],P[3][2],u)],Q=[lerp(P[1][0],P[2][0],u),lerp(P[1][1],P[2][1],u)+.03,lerp(P[1][2],P[2][2],u)],e=pr(C,...L_),k=pr(C,...Q);if(e.D>1&&k.D>1)st(g,Math.max(.8,p.s*.03),'rgba(20,14,50,.35)',[[e.x,e.y],[k.x,k.y]])}}
  // a lamp under the eave
  if(o.lampu!==undefined?o.lampu>0:on>0){const l=o.lampu??on,r=pr(C,x+.9,2.2,zf+(C.z<z?-.5:.5));glow(g,r.x,r.y,Math.max(4,r.s*3),[255,186,100],.5*l);disc(g,rgb([255,238,190],l),r.x,r.y,Math.max(1.1,r.s*.1))}}
function pohonK(g,C,q,t,f){const p=pr(C,q.x,0,q.z);if(p.D<2.5||p.x<-150||p.x>W+150)return;const s=p.s,h=q.h,c=rgb(kabutD([22,32,74],p.D,1)),c2=rgb(kabutD(mixc([52,66,122],[255,170,90],f||0),p.D,1));if(s*h<2)return;g.save();g.translate(p.x,p.y);g.scale(s,s);g.lineCap='round';if(q.k){const b=.4*Math.sin(q.n);g.strokeStyle=c;g.lineWidth=.16;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(b*.3,-h*.6,b,-h*1.3);g.stroke();g.lineWidth=.13;for(let i=0;i<8;i++){const a=-Math.PI*(-.1+i*.172)+.06*Math.sin(t*1.1+i+q.n);g.strokeStyle=i%2?c:c2;g.beginPath();g.moveTo(b,-h*1.3);g.quadraticCurveTo(b+.9*Math.cos(a),-h*1.3-.95*Math.max(.1,-Math.sin(a))-.2,b+1.9*Math.cos(a),-h*1.3-.55*-Math.sin(a)+.55);g.stroke()}}
  else{g.strokeStyle=c;g.lineWidth=.2;g.beginPath();g.moveTo(0,0);g.lineTo(0,-h*.5);g.stroke();for(const[x,y,r]of[[-.7,.62,.72],[.72,.66,.66],[0,.95,.95],[-.25,.7,.7]])disc(g,c,x,-h*y*.95,r*h*.27);disc(g,c2,-.35,-h*.98,h*.13,h*.1)}g.restore()}
// ---------- my window, close enough to look inside ----------
function jendelaKu(g,C,t,o={}){const p=pr(C,...KU);if(p.D<.35)return p;const w=o.w??0,dt=o.detak||0;glow(g,p.x,p.y,Math.max(9,p.s*3.2),mixc([190,190,255],[255,190,110],w),.32+.4*w+.4*dt);if(p.s<4){disc(g,rgb(mixc([226,230,255],[255,232,180],w)),p.x,p.y,Math.max(1.6,p.s*.7));return p}
  g.save();g.translate(p.x,p.y);g.scale(p.s,p.s);rrct(g,'#6c78c4',-1.12,-.82,2.24,1.64,.04);rrct(g,'#141a50',-1.02,-.72,2.04,1.44,.02);g.save();g.beginPath();g.rect(-1.02,-.72,2.04,1.44);g.clip();const G=g.createLinearGradient(0,-.72,0,.72);G.addColorStop(0,rgb(mixc([26,32,92],[126,70,96],w)));G.addColorStop(1,rgb(mixc([58,62,146],[232,150,104],w)));g.fillStyle=G;g.fillRect(-1.1,-.8,2.2,1.6);
  if(p.s>18){rrct(g,rgb(mixc([70,78,160],[214,130,96],w)),-.2,-.52,.36,.27,.02);disc(g,rgb(mixc([200,206,250],[255,236,200],w)),.55,-.42,.12);st(g,.018,'#4a4a90',[[.55,-.42],[.55,-.5]]);st(g,.018,'#4a4a90',[[.55,-.42],[.61,-.38]]);
    disc(g,rgb(mixc([176,184,240],[255,224,196],w)),-.5,.4,.36,.13);g.save();g.translate(-.46,.22);g.rotate(-.5);g.scale(.98,.98);J.kepala(g,t,{mouth:.2,sad:0});g.restore();g.fillStyle=rgb(mixc([122,104,190],[214,120,104],w));g.beginPath();g.moveTo(-.26,.72);g.bezierCurveTo(-.3,.2,.0,.16,.3,.2);g.bezierCurveTo(.7,.22,1.0,.3,1.1,.72);g.fill();for(let i=0;i<5;i++)st(g,.016,'rgba(255,236,220,.3)',[[-.14+i*.24,.72],[-.05+i*.23,.24]]);L.gl(g,-.02,.36,.42*(1+.5*dt),[255,120,160],.4+.6*dt)}
  g.restore();for(const k of[-1,1]){g.fillStyle=rgb(mixc([110,96,178],[206,110,112],w));g.beginPath();g.moveTo(k*1.04,-.74);g.lineTo(k*.66,-.74);g.quadraticCurveTo(k*(.78+.02*Math.sin(t)),.1,k*(.9+.02*Math.sin(t*1.2)),.74);g.lineTo(k*1.04,.74);g.fill()}rrct(g,'#6c78c4',-.022,-.72,.044,1.44,0);rrct(g,'#7f8bd6',-1.2,.8,2.4,.1,.02);g.restore();return p}
// the light on the road as soft nested ribbons
const LB=Array.from({length:18},(_,i)=>{const u=i/17,w=16*Math.pow(.034,u);return[w,.020+.075*u*u]});
const cahayaJalan=(g,C,zf,kt=1,zm=-34)=>I.cahaya4(g,q=>{const zn=Math.min(ZH-1,C.yc<0?C.z-.5:ZH-1),z0=Math.max(zf,zm);if(zn-z0<1)return;const a=pr(C,jx(z0),.1,z0),b={y:H+40};for(const[w,al]of LB){const P=[],R=[];for(let k=0;k<=60;k++){const z=lerp(z0,zn,(k/60)**1.6),e=sm(cl((z-z0)/14));P.push([jx(z)-w*e,.1,z]);R.push([jx(z)+w*e,.1,z])}if(!I.jalur3(q,C,[...P,...R.reverse()],.7))continue;const G=q.createLinearGradient(0,Math.min(a.y,H-60),0,b.y);G.addColorStop(0,rgb([255,208,128],Math.min(1,al*1.7*kt)));G.addColorStop(.45,rgb([255,178,92],al*kt));G.addColorStop(1,rgb([255,160,80],al*.85*kt));q.fillStyle=G;q.fill()}},1);
// ---------- the whole world ----------
function dunia(g,C,t,o={}){const zf=o.zf??999,lit=z=>zf>900?0:sm((z-zf)/9),fr=(x,z)=>lit(z)*Math.exp(-(((x-jx(z))/19)**2));
  const hz=pr(C,C.x+4000*C.ys,0,C.z+4000*C.yc).y,G=g.createLinearGradient(0,hz-1100,0,hz+20),fj=o.fajar||0;G.addColorStop(0,'#070a2c');G.addColorStop(.55,'#1c1f62');G.addColorStop(.86,rgb(mixc([72,60,138],[90,110,190],fj)));G.addColorStop(1,rgb(mixc([140,92,152],[170,190,235],fj)));g.fillStyle=G;g.fillRect(-60,-60,W+120,H+120);
  // stars turn with the camera; a pale band of the milky way
  const az=C.yw*C.f*1.0,rn=(o.bintang??1);for(let i=0;i<8;i++){const X=((i*330-az*.98)%2640+2640)%2640-300,Y=hz-560-150*Math.sin(i*1.1);glow(g,X,Y,330,[150,150,240],.09*rn,150)}
  for(let i=0;i<420;i++){const X=((sR(i,4031)*2640-az*.98)%2640+2640)%2640-300,Y=hz-20-sR(i,4032)**.8*1150;if(Y<-10)continue;disc(g,rgb([236,240,255],rn*(.35+.6*Math.sin(t*1.7+i*2.3)**2)),X,Y,.9+2*sR(i,4033)**3)}
  if(o.bulan!==0){const m=pr(C,(o.bulan??1)*330,300,C.z+(C.yc>0?1:-1)*900);if(m.D>10){glow(g,m.x,m.y,360,[200,212,255],.42);disc(g,'#f0f3ff',m.x,m.y,46);disc(g,'rgba(200,208,244,.7)',m.x-13,m.y+7,10);disc(g,'rgba(200,208,244,.6)',m.x+15,m.y-11,7)}}
  // rings of hills around everything
  for(const[R,hh,sd,c]of[[1500,150,1,[104,84,158]],[1000,74,4,[74,64,140]],[640,26,9,[48,48,116]]]){g.fillStyle=rgb(c);let on=0;const a0=C.yw-.95,a1=C.yw+.95;g.beginPath();for(let i=0;i<=70;i++){const a=lerp(a0,a1,i/70),y=hh*(.45+.3*Math.sin(a*5+sd)+.22*Math.sin(a*11+sd*2)+.1*Math.sin(a*27+sd)),p=pr(C,C.x*.9+R*Math.sin(a),y,280+(C.z-280)*.9+R*Math.cos(a));if(p.D<5)continue;g[on?'lineTo':'moveTo'](p.x,p.y);on=1}g.lineTo(W+900,H+50);g.lineTo(-900,H+50);g.fill()}
  // ground
  {const q=g.createLinearGradient(0,hz,0,H);q.addColorStop(0,'#4c4488');q.addColorStop(.25,'#242a6a');q.addColorStop(1,'#10143c');g.fillStyle=q;g.fillRect(-60,hz-1,W+120,H-hz+80)}
  // rice terraces: water mirrors the sky, dark green rice between
  const dz=C.yc>0?1:-1;for(const s of SW){const dd=(s.z-C.z)*dz;if(dd<-16||dd>440)continue;const w=13.4,d=10,P=[[0,0],[.5,0],[1,0],[1,1],[.5,1],[0,1]].map(([a,b])=>bk(s.x+a*w,s.z+b*d));if(!I.jalur3(g,C,P,.8))continue;const di=Math.hypot(s.x-C.x,s.z-C.z),air=s.a>.66,c=air?mixc([78,86,170],[176,128,176],s.b*.6):mixc([26,52,84],[40,66,104],s.b),L_=fr(s.x+7,s.z);g.fillStyle=rgb(mixc(kabutD(c,di),[255,176,92],L_*(air?.62:.4)));g.fill();
    if(di<150&&!air){g.strokeStyle=rgb(kabutD(mixc([74,112,124],[255,196,110],L_),di),.5);g.lineWidth=1;g.beginPath();for(let k=1;k<5;k++){const a=pr(C,...bk(s.x+w*k/5,s.z+.6)),b=pr(C,...bk(s.x+w*k/5,s.z+d-.6));if(a.D>1&&b.D>1){g.moveTo(a.x,a.y);g.lineTo(b.x,b.y)}}g.stroke()}}
  // yards, paths and grass of the village
  for(const q of RM){const p=pr(C,q.x,0,q.z);if(p.D<-8||p.D>330)continue;const P=[];for(let i=0;i<14;i++){const a=i/14*TAU;P.push([q.x+(8+1.6*Math.sin(i*2.3+q.n))*Math.cos(a),.03,q.z+(6.4+1.2*Math.cos(i*1.7+q.n))*Math.sin(a)])}if(I.jalur3(g,C,P,.8)){g.fillStyle=rgb(kabutD([40,46,96],Math.max(0,p.D)));g.fill()}const Z=q.z-6,w=.9,a=[];for(let k=0;k<=6;k++){const u=k/6;a.push([lerp(q.x,jx(Z)+Math.sign(q.x)*2,u),.04,lerp(q.z-2.4,Z,sm(u))])}if(I.jalur3(g,C,[...a,...a.map(v=>[v[0],v[1],v[2]-w*2]).reverse()],.8)){g.fillStyle=rgb(kabutD([62,62,134],Math.max(0,p.D)));g.fill()}}
  g.lineCap='round';for(let i=0;i<620;i++){const z=488+sR(i,4081)*74,x=(sR(i,4082)-.5)*96;if(Math.abs(x-jx(z))<3.2)continue;const p=pr(C,x,0,z);if(p.D<1.4||p.s<5||p.x<-40||p.x>W+40)continue;const h=p.s*(.25+.4*sR(i,4083)),b=h*.3*Math.sin(t*1.2+x);g.strokeStyle=rgb(kabutD(mixc([44,78,104],[255,186,96],fr(x,z)*.8),p.D));g.lineWidth=Math.max(1,p.s*.035);g.beginPath();for(const k of[-.3,0,.32]){g.moveTo(p.x+k*h*.3,p.y);g.quadraticCurveTo(p.x+k*h*.4,p.y-h*.6,p.x+k*h+b,p.y-h*(1-.2*Math.abs(k)))}g.stroke()}
  // river
  for(const[k,c,a]of[[1.22,[52,60,140],.9],[1,[96,112,214],.95],[.62,[150,164,246],.45]]){const A=[],B=[];for(let x=-420;x<=420;x+=14){A.push([x,.05,sungai(x)-LS*k]);B.push([x,.05,sungai(x)+LS*k])}if(I.jalur3(g,C,[...A,...B.reverse()],.8)){g.fillStyle=rgb(c,a);g.fill()}}
  for(let i=0;i<90;i++){const x=((sR(i,4041)*400+t*3)%400)-200,p=pr(C,x,.1,sungai(x)+(sR(i,4042)-.5)*18);if(p.D<4)continue;const L_=lit(200)*Math.exp(-(((x-jx(200))/30)**2));disc(g,rgb(mixc([226,232,255],[255,220,140],L_),(.4+.5*Math.sin(t*4+i*3))*.9),p.x,p.y,Math.min(34,p.s*1.5*sR(i,4043)+.6),Math.max(.6,Math.min(4,p.s*.07)))}
  // the road home: one strip from door to door
  const ruas=(z0,z1,w)=>{const P=[],Q=[];for(let k=0;k<=4;k++){const z=lerp(z0,z1,k/4);P.push([jx(z)-w,.07,z]);Q.push([jx(z)+w,.07,z])}return[...P,...Q.reverse()]};
  for(let z=-40;z<ZH;z+=10){const dd=(z-C.z)*dz;if(dd<-12||dd>620)continue;const di=Math.hypot(jx(z)-C.x,z-C.z);if(I.jalur3(g,C,ruas(z,z+10.2,2.7),.6)){g.fillStyle=rgb(mixc(kabutD([66,66,140],di),o.halus?[134,84,62]:[226,140,78],lit(z+5)*(o.halus?.6:.86)));g.fill()}}
  // bridge over the river
  {const z0=sungai(jx(198))-LS-3,z1=z0+LS*2+6;for(const s of[-1,1])for(let z=z0;z<z1;z+=3){const p=pr(C,jx(z)+s*2.9,0,z),q=pr(C,jx(z)+s*2.9,1.3,z);if(p.D>5)st(g,Math.max(1,p.s*.12),rgb(mixc([130,130,210],[255,210,140],lit(z))),[[p.x,p.y],[q.x,q.y]])}for(const s of[-1,1]){const a=[];for(let z=z0;z<=z1;z+=3){const q=pr(C,jx(z)+s*2.9,1.3,z);if(q.D>5)a.push([q.x,q.y])}if(a.length>1)st(g,Math.max(1.2,pr(C,jx(z0),1,z0).s*.1),rgb(mixc([150,150,226],[255,216,150],lit(z0))),a)}}
  // light on the road: soft, wide, additive
  if(zf<900&&o.halus)cahayaJalan(g,C,zf);
  else if(zf<900)I.cahaya4(g,q=>{q.lineCap='butt';for(const[w,al]of[[8,.07],[3.4,.12],[.8,.42]]){let a=null;for(let z=ZH-1;z>=Math.max(zf,-40);z-=5){const p=pr(C,jx(z),.2,z);if(p.D<1.2){a=null;continue}if(a){q.strokeStyle=rgb([255,190,100],al*(.55+.45*Math.exp(-(z-zf)/40)));q.lineWidth=Math.min(200*w**.35,Math.max(1.8*w**.5,p.s*w));q.beginPath();q.moveTo(a.x,a.y);q.lineTo(p.x,p.y);q.stroke()}a=p}}},1);
  // everything that stands
  const Q=[],add=(x,z,f)=>{const p=pr(C,x,0,z);if(p.D<-14||p.D>760)return;Q.push([p.D,f])};
  for(const b of GD)add(b.cx=(b.x0+b.x1)/2,(b.z0+b.z1)/2,()=>gedung(g,C,b,t,o,lit));
  for(const q of PH)add(q.x,q.z,()=>pohonK(g,C,q,t,fr(q.x,q.z)*.6));
  RM.forEach(q=>add(q.x,q.z,()=>rumahKecil(g,C,q,t,o.nyala?o.nyala(q.n):.0)));
  for(let z=480;z>20;z-=17)add(jx(z)+3.6,z,()=>{const p=pr(C,jx(z)+3.6,0,z),q=pr(C,jx(z)+3.6,4.2,z);if(p.D<1||p.s<.5)return;st(g,Math.max(.8,p.s*.1),rgb(kabutD([30,30,84],p.D)),[[p.x,p.y],[q.x,q.y],[q.x-p.s*.8,q.y-p.s*.1]]);const l=lit(z);if(l>0){glow(g,q.x-p.s*.8,q.y,Math.max(5,p.s*3.4),[255,196,110],.6*l);disc(g,rgb([255,240,196],l),q.x-p.s*.8,q.y,Math.max(1.2,p.s*.2))}});
  // rails on their viaduct, with a night train
  add(0,ZK,()=>{const c=rgb(kabutD([44,48,124],Math.abs(ZK-C.z)));const zz=C.z<ZK?ZK-1.8:ZK+1.8;for(let x=-240;x<=240;x+=16)if(Math.abs(x-jx(ZK))>5)wall(g,C,x-1,x+1,0,6,zz,c);wall(g,C,-330,330,5.6,7,zz,rgb(kabutD([62,66,148],Math.abs(ZK-C.z))));const X0=o.kereta??-60;for(let i=0;i<9;i++){const x=X0-i*13,p=pr(C,x+6,8.4,zz);if(p.D<1)continue;wall(g,C,x,x+12.4,7,10,zz,rgb(kabutD([96,86,176],p.D*.7)));wall(g,C,x,x+12.4,7.3,7.6,zz,'rgba(255,180,120,.7)');for(let k=0;k<5;k++)wall(g,C,x+.9+k*2.3,x+2.5+k*2.3,8,9.3,zz+(C.z<ZK?-.05:.05),'#ffd890');glow(g,p.x,p.y,p.s*9,[255,196,120],.2)}{const p=pr(C,X0+12.6,8,zz);if(p.D>1)glow(g,p.x,p.y,Math.max(6,p.s*4),[255,240,200],.7)}});
  if(o.rumah)add(0,ZH+.2,()=>o.rumah(g,C));
  Q.sort((a,b)=>b[0]-a[0]);let kb=0;for(const[d,f]of Q){f();}
  // mist lies in the fields
  if(o.kabut!==0)for(let i=0;i<34;i++){const x=(sR(i,4051)-.5)*420+8*Math.sin(t*.2+i),z=205+sR(i,4052)*330,p=pr(C,x,1.4,z);if(p.D<14)continue;glow(g,p.x,p.y,Math.min(1500,p.s*(34+30*sR(i,4053))),mixc([160,160,226],[255,190,130],fr(x,z)*.8),.13*cl((p.D-14)/40)*(o.kabut??1),Math.min(150,p.s*(2.4+2*sR(i,4054))))}
  // fireflies over the last fields
  for(let i=0;i<70;i++){const z=430+sR(i,4061)*128,x=(sR(i,4062)-.5)*70,p=pr(C,x+Math.sin(t*.8+i),.5+2.2*sR(i,4063)+.4*Math.sin(t*1.3+i*2),z);if(p.D<1.5)continue;glow(g,p.x,p.y,Math.min(40,3+p.s*.2),[230,255,150],.8*Math.max(0,Math.sin(t*(1.1+sR(i,4064))+i*2.1))**2)}
  // the head of the light
  if(zf<ZH&&zf>-30){const p=pr(C,jx(zf),1,zf);if(p.D>1){glow(g,p.x,p.y,Math.max(40,Math.min(500,p.s*16)),[255,206,120],.8);bintang(g,p.x,p.y,Math.max(16,Math.min(70,p.s*3)),[255,232,170],.95,t*.6);for(let i=0;i<22;i++){const z=zf+3+30*sR(i,4071),q=pr(C,jx(z)+(sR(i,4072)-.5)*9,.5+4*sR(i,4073)+.6*Math.sin(t*6+i),z);if(q.D>1)glow(g,q.x,q.y,Math.min(30,3+q.s*.5),[255,226,150],.85)}}}
  return{hz}}
function gedung(g,C,b,t,o,lit){const zf=C.z<b.z0?b.z0:C.z>b.z1?b.z1:null,xs=C.x<b.x0?b.x0:C.x>b.x1?b.x1:null,p=pr(C,(b.x0+b.x1)/2,b.h/2,(b.z0+b.z1)/2);if(p.D<1.2)return;const d=p.D,c=kabutD(b.c,d,.85);if(p.x<-p.s*30||p.x>W+p.s*30)return;
  if(xs!==null){poly(g,C,[[xs,0,b.z0],[xs,0,b.z1],[xs,b.h,b.z1],[xs,b.h,b.z0]],rgb(mixc(c,[8,10,44],.34)));if(p.s>4)for(let i=0;i<b.J.length;i+=2){const[u,y,k]=b.J[i],z=lerp(b.z0+.6,b.z1-1.6,u);poly(g,C,[[xs,y,z],[xs,y,z+1],[xs,y+1.3,z+1],[xs,y+1.3,z]],rgb(WJ[k],.45))}}
  if(C.y>b.h)poly(g,C,[[b.x0,b.h,b.z0],[b.x1,b.h,b.z0],[b.x1,b.h,b.z1],[b.x0,b.h,b.z1]],rgb(mixc(c,[8,10,40],.45)));
  if(zf===null)return;const G=g.createLinearGradient(0,pr(C,b.x0,b.h,zf).y,0,pr(C,b.x0,0,zf).y);G.addColorStop(0,rgb(mixc(c,[150,150,240],.14)));G.addColorStop(1,rgb(mixc(c,[90,70,150],.2)));wall(g,C,b.x0,b.x1,0,b.h,zf,G);
  const w=b.x1-b.x0,e=zf+(C.z<b.z0?-.03:.03);for(const[u,y,k]of b.J){const x=b.x0+u*w,q=pr(C,x,y+.7,e);if(q.D<1||q.x<-20||q.x>W+20)continue;const a=.55+.35*Math.sin(b.n+u*9+y);if(q.s<2.2){g.fillStyle=rgb(WJ[k],a*.9);g.fillRect(q.x-.8,q.y-.9,Math.max(1.3,q.s*.9),Math.max(1.5,q.s*1.2));continue}wall(g,C,x-.5,x+.5,y,y+1.4,e,rgb(mixc(WJ[k],[60,60,130],1-a)));if(q.s>9)wall(g,C,x-.04,x+.04,y,y+1.4,e,'rgba(30,30,90,.7)')}
  if(b.n%5===0&&b.h>24){const q=pr(C,(b.x0+b.x1)/2,b.h+4,(b.z0+b.z1)/2),r=pr(C,(b.x0+b.x1)/2,b.h,(b.z0+b.z1)/2);st(g,Math.max(.8,q.s*.12),'#3a3f94',[[r.x,r.y],[q.x,q.y]]);glow(g,q.x,q.y,Math.max(4,q.s*1.6),[255,90,120],.5+.4*Math.sin(t*2+b.n))}
  if(b.ku){// my building: dark rooms, one window
    for(let i=0;i<3;i++)for(let j=0;j<6;j++){const x=b.x0+1.8+i*3.2,y=1.6+j*3;if(Math.abs(x-KU[0])<2.2&&Math.abs(y+.7-KU[1])<1.8)continue;wall(g,C,x-.8,x+.8,y,y+1.4,b.z1+.02,'#1b2060');if((i+j*2)%5===0)wall(g,C,x-.8,x+.8,y,y+1.4,b.z1+.03,'rgba(150,140,230,.35)')}if(C.z>b.z1)jendelaKu(g,C,t,o.jendela||{})}}
module.exports={cahayaJalan,dunia,jx,ZH,ZK,KU,rumahKecil,jendelaKu,sungai};
