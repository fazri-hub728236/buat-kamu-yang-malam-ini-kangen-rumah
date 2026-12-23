// Scene 21 (310-318.2): 23.00. Fever. The room bends and breathes, rain shadows crawl like water, the blanket is pulled up to the neck.
const I=require('./inti.js'),A=require('./alat2.js'),R=require('./kos.js'),K=require('./dapur.js'),J=require('./ranjang.js'),{L,D,sj,ej,lin,ada,kf,jalur,lihat,goyang,bokeh,sinar,bintang,kaburKan,akhiri,kanvas,emas}=I;
const {W,H,CX,CY,TAU,cl,lerp,sm,ease,mixc,rgb,pr,glow,at,st,disc,sR,rrct}=L;
const TARIK=314.44;
const kamera=(t,P,k=.8)=>{const v=jalur(t,P);return goyang(lihat(v.slice(0,3),v.slice(3,6),v[6]),t,k)};
// distant thunder: slow light deep in the clouds, never a flash
const guruh=(o,t,x=.3)=>{const a=Math.max(.0,Math.sin((t-307)*.72))**2*.5+.5*Math.max(0,Math.sin((t-308.4)*1.1))**4;glow(o,W*x,-60,1000,[132,142,255],.13*a*ada(t,307,317,1,2),620)};
// ---------- A: the clock, then the bed behind it ----------
const PA=[[309,[-2.12,.95,-.42,-2.34,.79,2,2300]],[310.4,[-2.1,.955,-.42,-2.34,.8,2,2250]],[311.4,[-1.95,1.02,-.4,-2.5,.8,2,1900]],[312.6,[-1.88,1.1,-.35,-2.62,.8,2,1800]]];
const mukaA={sad:1,mouth:-.35};
function jamA(o,t){const C=kamera(t,PA,.6),f=sj(t,310.5,311.4),V=kanvas('bl21');const r=J.kamar3(V.g,C,t,{tarik:.15,gigil:.4,demam:.5,muka:{...mukaA,blink:ada(t,311.5,311.65,.08,.1)}});J.napas(V.g,r.hx+r.r*.55,r.hy+r.r*.15,r.r*1.3,t,1,{ph:1});guruh(V.g,t);kaburKan(o,V.c,lerp(15,0,f),1);
  const U=kanvas('dp21');R.mejaKos(U.g,C,t,{jam:'23.00',piring:0,hx:-1.5,hz:.6});kaburKan(o,U.c,lerp(0,7,f),1);const p=pr(C,-2.22,R.MJ.y,.72);glow(o,p.x,p.y-.09*p.s,p.s*.5,[255,80,112],.26*(1-.5*f),p.s*.24);
  // red light of the numbers on the table edge, tiny drops of cold air
  I.debu(o,t,36,[190,204,255],.5);return{C,r}}
const posJam=t=>{const C=kamera(t,PA,.6),p=pr(C,-2.22,R.MJ.y,.72);return{x:p.x,y:p.y-.088*p.s,h:.078*p.s}};
// ---------- B: from above ----------
const hemB=t=>lerp(.56,.2,ease(lin(t,TARIK-.16,TARIK+.42)))+.02*Math.sin(Math.PI*lin(t,TARIK+.35,TARIK+.8));
function atasB(o,t){const u=lin(t,311.6,315.8),hem=hemB(t),tarik=ada(t,TARIK-.1,TARIK+.4,.12,.3),gm=kf(t,[[311.5,.35],[314.2,.55],[314.8,.4],[315.4,1]]),c=[lerp(-.32,.03,ease(u)),lerp(.44,.2,ease(u)),lerp(650,1010,ease(u)),lerp(-.09,.045,u)+.01*Math.sin(t*.8)];
  const kt=J.atas(o,t,{cam:c,hem,pegang:1,gigil:gm,demam:.45+.2*Math.sin(t*1.3)**2*.6,muka:{sad:1,mouth:kf(t,[[312,-.3],[314.3,-.5],[314.7,-.15],[315.3,-.45]]),blink:ada(t,313.0,313.14,.07,.09)+.0,ht:.05*Math.sin(t*.9)-.06*tarik,ex:.012*Math.sin(t*.7),hy:.02*tarik},la:[[-.24,-1.22],[-.17*1,-1.685+hem]],ra:[[.24,-1.22],[.17,-1.685+hem]]});
  J.napas(o,kt.muka[0]+kt.r*.1,kt.muka[1]+kt.r*.5,kt.r*1.15,t,1.1,{ph:1,dy:1.3,dx:.7});
  // heat that wavers above the forehead
  A.uapPita(o,kt.muka[0],kt.muka[1]-kt.r*.6,kt.r*2.0,kt.r*1.4,t,6,[255,120,120],.42);guruh(o,t,.75);I.debu(o,t,40,[190,204,255],.5);return kt}
// ---------- C: the whole room breathes ----------
const PC=[[315,[-1.1,1.95,-1.9,-1.35,1.12,2,1000]],[316.4,[-1.15,1.75,-1.2,-1.55,1.0,2,840]],[317.4,[-1.35,1.5,-.35,-1.7,.82,2,820]],[318.3,[-1.35,1.12,.55,-1.65,.7,2.2,860]]];
function kamarC(o,t){const C=kamera(t,PC,1.6),r=J.kamar3(o,C,t,{gigil:1,demam:.6,muka:{sad:1,mouth:-.4,blink:ada(t,316.6,316.74,.07,.09)},air:2.2,bayangan:null});J.napas(o,r.hx+r.r*.5,r.hy+r.r*.1,r.r*1.6,t,1.3,{ph:1});
  // things forget their weight for a while
  const apung=(x,y,z,f,i)=>{at(o,C,x+.08*Math.sin(t*.5+i),y+.1*Math.sin(t*.7+i*2)+.16*sj(t,315,317.5),z,g=>{g.rotate(.3*Math.sin(t*.4+i));f(g)})};
  apung(-.35,1.35,1.3,g=>{rrct(g,'#d6829f',-.13,-.05,.26,.09,.045);rrct(g,'#f6bece',-.1,-.05,.17,.045,.02)},1);apung(.05,1.62,1.5,g=>{rrct(g,'#d6829f',-.13,-.05,.26,.09,.045);rrct(g,'#f6bece',-.1,-.05,.17,.045,.02)},2.6);apung(.85,1.35,1.2,g=>{rrct(g,'#5a70b8',-.17,-.11,.34,.22,.01);rrct(g,'#dfe4ff',-.15,-.09,.15,.18,.005);rrct(g,'#dfe4ff',.0,-.09,.15,.18,.005)},4);apung(-.6,1.95,1.2,g=>{rrct(g,'#5a6cc0',-.09,-.11,.18,.21,.01)},5.2);apung(.55,2.0,1.0,g=>{disc(g,'rgba(190,212,255,.4)',0,0,.07,.075);disc(g,'rgba(255,255,255,.7)',-.02,-.025,.014)},6.1);
  for(let i=0;i<14;i++){const x=-2.6+4*sR(i,3101),y=.9+1.5*((sR(i,3102)+t*.05)%1),p=pr(C,x+.1*Math.sin(t*.6+i),y,.6+1.4*sR(i,3103));if(p.D>.5)I.tetes(o,p.x,p.y,p.s*(.012+.02*sR(i,3104)),{a:.6})}
  guruh(o,t);I.debu(o,t,44,[190,204,255],.55);A.liuk(o,t,30*sj(t,315,316.2),22*sj(t,315,316.2));return{C,r}}
function dasar(o,t){if(t<312.0)return jamA(o,t);if(t<315.5)return atasB(o,t);return kamarC(o,t)}
const gambar=(o,t)=>{dasar(o,t)};
function frame(t,o){const lap=(f,a,b,path,c)=>{const u=lin(t,a,b);if(u>0&&u<1){const V=kanvas('lp21');f(V.g,t);A.lubang(o,V.c,path(u),1-u*.6,c)}};
  const q=dasar(o,t);if(t<312.0){A.liuk(o,t,9*sj(t,310.6,311.8),7*sj(t,310.6,311.8));lap(atasB,311.5,312.0,u=>A.bulat(lerp(q.r.hx,CX,u),lerp(q.r.hy,CY,u),lerp(q.r.r*.9,2100,ease(u)**2)),[200,212,255])}
  else if(t<315.5){A.liuk(o,t,lerp(9,16,lin(t,312,315))*sj(t,312,312.9),7*sj(t,312,312.9));
    // a ring of water spreads from the shivering chest and opens the whole room
    lap(kamarC,315.0,315.5,u=>{const r=1500*u**1.6,g0=[];return g=>{for(let i=0;i<=60;i++){const a=i/60*TAU,k=r*(1+.05*Math.sin(a*6+t*5)+.03*Math.sin(a*11-t*7));g[i?'lineTo':'moveTo'](CX+k*Math.cos(a),CY+150+k*.8*Math.sin(a))}g.closePath()}},[170,190,255])}
  else if(t>=317.55){const V=kanvas('lp21');require('./adegan22.js').bukit(V.g,t);const u=ease(lin(t,317.55,318.2)),y0=H*1.12-H*1.5*u;const pt=g=>{g.moveTo(-60,H+60);for(let i=0;i<=40;i++){const x=-60+i*(W+120)/40;g.lineTo(x,y0+150*Math.sin(x*.0031+1.2+u*2)*(1-u*.3)+50*Math.sin(x*.0075-u*3))}g.lineTo(W+60,H+60);g.closePath()};A.lubang(o,V.c,pt,1,[230,206,255])}
  bokeh(o,t,9,[[150,170,255],[180,150,255],[255,120,150]],.45,81,12,22,80);akhiri(o,t,{b:.42,v:.58,vc:[4,7,26]})}
module.exports={frame,gambar,posJam,kamera,guruh,atasB,kamarC};
