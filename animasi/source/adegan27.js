// Scene 27 (397.0-407.4): the hand goes back to the forehead and stays. The room stops bending. Something made of lamps and fireflies sits down beside the bed.
const I=require('./inti.js'),A=require('./alat2.js'),J=require('./ranjang.js'),A21=require('./adegan21.js'),{L,D,sj,ej,lin,ada,kf,jalur,lihat,goyang,bokeh,sinar,kabur,kaburKan,akhiri,kanvas,kan,emas}=I;
const {W,H,CX,CY,TAU,cl,lerp,sm,ease,mixc,rgb,pr,glow,at,st,disc,sR,rrct}=L;
const DAHI=398.32,JAGA=404.60,DTK=405.60;
const nafasTenang=t=>sj(t,398.6,403.5);
// ---------- A: the hand rests ----------
function dahiA(o,t){const u=lin(t,396.4,400.6),k=lin(t,DAHI-.5,DAHI),n=nafasTenang(t),b=.006*Math.sin(t*1.5),K=J.atas(o,t,{cam:[lerp(.08,.02,u),lerp(.1,.02,u),lerp(1120,1400,ease(u))*(1+b),lerp(.05,-.03,u)],hem:.3,dahi:k,dahiP:{warna:[[232,236,255],[176,186,238]],garis:'rgb(136,140,216)',isi:'#dfe4fb',rims:[[0,-.1,[255,196,130],.42*sj(t,DAHI,399.4),1.5]]},gigil:.35*(1-sj(t,398.3,399.6)),demam:lerp(.8,.4,n),dim:.3,w:.3*sj(t,DAHI,400.2),cahaya:.7,pegang:0,muka:{sad:t<398.7,mouth:kf(t,[[396,-.2],[398.3,-.15],[399.6,.2],[401,.3]]),ht:.03*Math.sin(t*.6)}}),q=K.S(-.02,-.12);
  J.napas(o,K.muka[0]-K.r*.35,K.muka[1]+K.r*.62,K.r*.95,t,1-.5*n,{ph:1,dx:-.5,dy:.7});
  const p=ada(t,DAHI,DAHI+.5,.04,1.2);glow(o,q[0],q[1],540,[255,190,120],.16*p+.05*n);for(const w of[0,.45,.9]){const v=lin(t,DAHI+w,DAHI+w+1.7);if(v>0&&v<1){o.strokeStyle=rgb([255,224,170],.4*(1-v)**1.4);o.lineWidth=8*(1-v)+1;o.beginPath();o.arc(q[0],q[1],150+760*ease(v),0,TAU);o.stroke()}}
  for(let i=0;i<26;i++){const v=((t*.2+i/26)%1),a=i*2.4+t*.15;glow(o,q[0]+(160+300*v)*Math.cos(a),q[1]+(120+230*v)*Math.sin(a)-60*v,11,[255,228,160],.75*sj(t,DAHI,399.6)*Math.sin(Math.PI*v))}
  I.debu(o,t,44,mixc([190,204,255],[255,220,180],n),.55);return K}
// ---------- the guardian ----------
// outline in metres, on the plane behind the bed: big round head bent down, wide shoulders, both arms around the bed
function bentuk(q){q.lineCap=q.lineJoin='round';q.beginPath();q.moveTo(-3.02,.35);q.bezierCurveTo(-3.12,1.0,-3.06,1.55,-2.72,1.8);q.bezierCurveTo(-2.5,1.96,-2.1,2.04,-1.78,1.92);q.bezierCurveTo(-1.2,1.7,-.75,1.3,-.5,.85);q.quadraticCurveTo(-.36,.6,-.3,.35);q.closePath();q.fill();q.lineWidth=.27;q.beginPath();q.moveTo(-2.3,1.85);q.lineTo(-2.55,2.12);q.stroke();q.save();q.translate(-2.62,2.24);q.rotate(.42);q.beginPath();q.ellipse(0,0,.27,.31,0,0,TAU);q.fill();q.restore()}
const PZ=2.44,TT=(()=>{const c=kan(340,300),g=c.g;g.setTransform(100,0,0,-100,320,290);g.fillStyle=g.strokeStyle='#fff';bentuk(g);const d=g.getImageData(0,0,340,300).data,on=(x,y)=>x>=0&&y>=0&&x<340&&y<300&&d[(y*340+x)*4+3]>120,E=[],F=[];for(let i=0;i<9000&&(E.length<200||F.length<190);i++){const x=Math.floor(sR(i,3701)*340),y=Math.floor(sR(i,3702)*300);if(!on(x,y))continue;const tp=!on(x-7,y)||!on(x+7,y)||!on(x,y-7);const L_=tp?E:F,mx=tp?200:190;if(L_.length>=mx||L_.some(p=>Math.hypot(p[0]-x,p[1]-y)<(tp?4.5:8)))continue;L_.push([x,y])}return[...E.map(p=>[(p[0]-320)/100,(290-p[1])/100,1]),...F.map(p=>[(p[0]-320)/100,(290-p[1])/100,0])]})();
const LMP=(g,s,on)=>{st(g,s*.09,'#7a4048',[[0,-s*1.1],[0,-s*.7]]);g.fillStyle='#c4625a';g.beginPath();g.moveTo(-s*.18,-s*.72);g.lineTo(s*.18,-s*.72);g.lineTo(s*.62,0);g.lineTo(-s*.62,0);g.fill();disc(g,'#fff4d0',0,s*.04,s*.3,s*.2)};
function penjaga(g,C,t,k,o={}){// k 0..1 gathered
  if(k<=0)return;const br=1+.012*Math.sin(t*1.35),hb=o.detak||0;
  // soft body of light
  const a=sj(k,.55,1);if(a>0){const V=kanvas('pj27'),v=V.g,p0=pr(C,0,0,PZ),s=p0.s;v.save();v.setTransform(s,0,0,-s*br,p0.x,p0.y);v.fillStyle=v.strokeStyle='#fff';bentuk(v);v.restore();v.globalCompositeOperation='source-atop';const t_=pr(C,-1.8,2.5,PZ),b_=pr(C,-1.6,.4,PZ),G=v.createLinearGradient(0,t_.y,0,b_.y);G.addColorStop(0,'rgba(255,206,130,.74)');G.addColorStop(.5,'rgba(250,152,104,.58)');G.addColorStop(1,'rgba(230,110,120,.26)');v.globalCompositeOperation='source-in';v.fillStyle=G;v.fillRect(0,0,W,H);v.globalCompositeOperation='source-over';g.save();g.globalAlpha=a*.95;kaburKan(g,V.c,7,1);g.restore();const c=pr(C,-1.75,1.5,PZ);glow(g,c.x,c.y,c.s*2.4,[255,176,96],.22*a);
    const h=pr(C,-1.95,1.42,PZ-.02);glow(g,h.x,h.y,h.s*(.34+.3*hb),[255,120,140],(.42+.45*hb)*a);g.save();g.translate(h.x,h.y);g.scale(h.s*(1+.12*hb),h.s*(1+.12*hb));g.globalAlpha=a*.9;g.fillStyle='#ffd9c0';L.HEART(g,.12);g.restore()}
  TT.forEach((q,i)=>{const r=sR(i,3711),u=ease(cl(k*1.55-r*.55)),A_=i*2.399,R_=1.4+2.6*sR(i,3712),x0=-1.8+R_*Math.cos(A_)*1.25,y0=1.5+R_*.6*Math.sin(A_),z0=lerp(PZ-.1,-.6,sR(i,3713)),w=1-u,x=lerp(x0+.3*Math.sin(t*.7+i),q[0]+.012*Math.sin(t*1.1+i*1.3),u)+.5*Math.sin(Math.PI*u)*Math.cos(A_+2),y=lerp(y0+.2*Math.cos(t*.8+i*2),q[1]*br+.012*Math.cos(t*.9+i),u)+.25*Math.sin(Math.PI*u),p=pr(C,x,y,lerp(z0,PZ-.03,u));if(p.D<.35)return;const tw=.62+.38*Math.sin(t*(1.6+sR(i,3714))+i*1.9),al=sm(cl(k*4-r))*tw;
    if(q[2]&&i%9===0){g.save();g.globalAlpha*=sm(cl(k*4-r));g.translate(p.x,p.y+p.s*.03);g.rotate(.12*Math.sin(t*1.1+i));LMP(g,p.s*.075,1);g.restore();glow(g,p.x,p.y+p.s*.03,p.s*.24,[255,206,120],.75*al)}
    else{const rr=p.s*(q[2]?.042:.03)*(1+.4*w);glow(g,p.x,p.y,Math.max(4,rr),i%4===3?[255,244,206]:[255,218,130],al*(q[2]?1:.85));if(q[2])disc(g,`rgba(255,250,226,${.8*al})`,p.x,p.y,p.s*.007)}})}
// the arm that comes over the blanket: only light
function lengan(g,C,t,k,r){if(k<=0)return;const P=[[-2.9,1.5,2.3],[-3.12,1.28,1.95],[-2.95,1.04,1.5],[-2.45,.92,1.4]],Q=[[-1.35,1.45,2.35],[-1.02,1.2,1.9],[-1.12,.98,1.5],[-1.6,.92,1.4]];I.cahaya4(g,q=>{q.lineCap='round';for(const R_ of[P,Q])for(const[w,a]of[[.26,.08],[.15,.12]]){q.strokeStyle=rgb([255,196,112],a*k);const b=R_.map(v=>pr(C,...v));q.lineWidth=b[2].s*w;q.beginPath();q.moveTo(b[0].x,b[0].y);q.bezierCurveTo(b[1].x,b[1].y,b[2].x,b[2].y,b[3].x,b[3].y);q.stroke()}},1);for(const[R_,sd]of[[P,0],[Q,1]]){for(let i=0;i<34;i++){const u=i/33,w=1-u,b=[0,1,2].map(j=>w*w*w*R_[0][j]+3*w*w*u*R_[1][j]+3*w*u*u*R_[2][j]+u*u*u*R_[3][j]),p=pr(C,b[0]+.07*Math.sin(i*2.1+t*.6),b[1]+.07*Math.cos(i*1.7+t*.8),b[2]);glow(g,p.x,p.y,p.s*.04,[255,226,150],k*(.5+.4*Math.sin(t*2+i+sd*3)))}const e=pr(C,...R_[3]);glow(g,e.x,e.y,e.s*.26,[255,206,130],.26*k)}}
// ---------- B: quiet, the first fireflies ----------
const PB=[[399.8,[-2.0,1.35,-.75,-2.35,1.0,2,1090]],[402.4,[-1.85,1.42,-1.25,-2.05,1.12,2,1040]],[404.4,[-1.5,1.55,-2.1,-1.6,1.32,2,1000]],[407.8,[-1.6,1.5,-1.75,-1.72,1.32,2,1010]]];
const detak=t=>{const f=d=>d<0?0:Math.exp(-d*5.5)*Math.sin(Math.min(1,d*14)*Math.PI/2);return f(t-DTK)+.7*f(t-DTK-.3)+.55*f(t-DTK-1.1)+.4*f(t-DTK-1.4)};
function jagaB(o,t,op={}){const C=op.C||A21.kamera(t,PB,.7*(1-.6*sj(t,404.6,405.6))),k=lin(t,402.0,JAGA+.35),w=op.w??lerp(.18,.62,sj(t,402.6,405)),hb=detak(t);
  const r=J.kamar3(o,C,t,{warm:w,wp:[-1.8,1.6,2.2],air:1-sj(t,401,404.6),gigil:0,demam:lerp(.45,.22,sj(t,401,406)),tangan:1,muka:{sad:0,mouth:lerp(.25,.55,sj(t,404.6,405.6))},rim:[[.3,-.5,[255,214,150],.75*sj(t,403.6,404.8),.9]],sela:g=>penjaga(g,C,t,op.k??k,{detak:hb})});
  J.napas(o,r.hx+r.r*.4,r.hy+r.r*.4,r.r*1.2,t,.5*(1-sj(t,402,404)),{ph:1,dx:.3});lengan(o,C,t,op.l??sj(t,404.5,405.3),r);
  // heartbeat travels through the room as one warm ring
  for(const h of[DTK,DTK+1.1]){const v=(t-h)/1.5;if(v>0&&v<1){const p=pr(C,-1.95,1.42,PZ);o.strokeStyle=rgb([255,206,160],.42*(1-v)**1.5);o.lineWidth=12*(1-v)+1;o.beginPath();o.arc(p.x,p.y,p.s*(.3+2.4*ease(v)),0,TAU);o.stroke()}}
  const b=pr(C,r.hem+.5,.8,1.8);glow(o,b.x,b.y,b.s*1.5,[255,190,120],.2*sj(t,404.6,405.6)+.14*hb);
  I.debu(o,t,46,mixc([200,210,255],[255,224,170],sj(t,402,405)),.6);return{C,r}}
function dasar(o,t){return t<400.35?dahiA(o,t):jagaB(o,t)}
function gambar(o,t){dasar(o,t)}
function frame(t,o){const q=dasar(o,t),lk=5*(1-sj(t,399.5,404.8));if(lk>.05)A.liuk(o,t,lk,lk*.8);
  if(t<400.35){const u=lin(t,399.95,400.35);if(u>0){const V=kanvas('lp27');jagaB(V.g,t);A.lubang(o,V.c,A.bulat(lerp(q.muka[0],CX,u),lerp(q.muka[1],CY,u),2100*ease(u)**1.8),1-u*.5,[255,214,150])}}
  bokeh(o,t,9,[[150,170,255],[255,200,130],[255,160,140]],.42,93,12,22,80);akhiri(o,t,{b:.44,v:.56,vc:[8,8,30]})}
module.exports={frame,gambar,dahiA,jagaB,penjaga,lengan,detak};
