// Scene 47 (670-683): the line of dawn slips under the curtain. 05.00. The fever leaves as red sparks that turn into morning dust, and the backspace key is left alone.
const I=require('./inti.js'),A=require('./alat2.js'),R=require('./kos.js'),J=require('./ranjang.js'),P=require('./pagi.js'),T=require('./tiga.js'),A5=require('./adegan5.js'),A46=require('./adegan46.js'),K=require('./dapur.js'),{L,D,sj,ej,lin,ada,kf,lihat,goyang,pose,tokoh,kedip,kanvas,bokeh,sinar,bintang}=I;
const {W,H,CX,CY,TAU,cl,lerp,sm,ease,mixc,rgb,pr,poly,wall,glow,at,st,disc,sR,rrct}=L;
const lp=A5.lpP;
// ---------- A: the curtain, then the whole waking city ----------
const RJ=P.ATP.filter(b=>b.z<8&&b.x>-3&&b.x<4)[0],PJ=[RJ.x-.6,RJ.h+1.5,RJ.z+RJ.d*.5];
const KT=[[670.5,[-3.2,7.6,-15,-1.5,7.45,40,1080]],[672.3,[-3.0,7.6,-14.2,-1.4,7.4,40,1080]],[673.55,[-3.1,6.9,-3.6,-.9,6.7,40,1130]],[674.6,[-2.7,6.8,-2.5,.1,6.75,40,1190]]];
// a cart with an umbrella and a small lamp; the seller pushes it through the wet lane
function gerobak(g,t,c=['#c4646a','#ffd9a8']){st(g,.05,'#3a2250',[[-.95,-.92],[-1.35,-1.0]]);rrct(g,'#7a3a52',-.95,-1.0,1.9,.62,.05);rrct(g,'#a45060',-.95,-1.06,1.9,.12,.04);for(let i=0;i<5;i++)rrct(g,i%2?'#f0c090':'#d9788a',-.86+i*.36,-.88,.28,.36,.03);rrct(g,'rgba(255,226,170,.92)',-.7,-1.62,1.3,.54,.03);for(let i=0;i<4;i++)disc(g,['#e8955a','#d9605a','#f0b45e','#c97a4a'][i],-.5+i*.3,-1.16,.12,.08);st(g,.035,'#4a2a4a',[[-.7,-1.06],[-.7,-1.66]]);st(g,.035,'#4a2a4a',[[.6,-1.06],[.6,-1.66]]);st(g,.045,'#4a2a4a',[[0,-1.0],[0,-2.35]]);for(let i=0;i<6;i++){const a=-Math.PI+i*Math.PI/6,b=a+Math.PI/6;g.fillStyle=c[i%2];g.beginPath();g.moveTo(0,-2.72);g.lineTo(1.35*Math.cos(a),-2.2+.42*Math.sin(a));g.quadraticCurveTo(1.35*Math.cos((a+b)/2),-2.06+.42*Math.sin((a+b)/2),1.35*Math.cos(b),-2.2+.42*Math.sin(b));g.fill()}for(const x of[-.55,.55]){disc(g,'#2a1838',x,-.27,.27);disc(g,'#5a3a56',x,-.27,.19);for(let k=0;k<4;k++){const a=t*2.2+k*Math.PI/4;st(g,.02,'#2a1838',[[x-.18*Math.cos(a),-.27-.18*Math.sin(a)],[x+.18*Math.cos(a),-.27+.18*Math.sin(a)]])}}L.gl(g,.0,-1.5,1.2,[255,206,130],.6);disc(g,'#fff4d0',0,-1.58,.06)}
function tirai(o,t){const v=I.jalur(t,KT),C=goyang(lihat(v.slice(0,3),v.slice(3,6),v[6]),t,.5),u=lerp(.10,.40,sj(t,671.4,674.6)),kk=ada(t,673.56,674.35,.13,.22),bk=ej(t,672.0,673.15);
  const jual=[[1.6,(g,C)=>{const x=3.4-.42*(t-672);at(g,C,x,0,1.6,h=>{h.scale(-1,1);gerobak(h,t)});at(g,C,x+1.75,0,1.6,h=>L.fig(h,L.FK[2],{h:.92,d:-1,v:.62,ph:1,L:[-.34,-1.0],R:[-.36,-1.04]},t))}],[2.9,(g,C)=>{const x=-8.6+.75*(t-672);at(g,C,x,0,2.9,h=>{h.save();h.translate(-.05,-.42);h.restore();require('./desa.js').sepeda(h,t,2,.75)})}]];
  const q=P.atap(o,C,t,u,{kereta:-34+11*(t-671),zk:74,nyala:1-.5*sj(t,672,675),isi:[...jual,[PJ[2]-.05,(g,C)=>at(g,C,...PJ,h=>{h.scale(.92,.92);disc(h,'rgba(14,10,46,.35)',.02,.02,.34,.05);h.save();h.translate(0,-.01);P.jago(h,t,kk,{le:'#e8934e',ba:'#8f3f52'});h.restore()})]]});
  const pj=pr(C,PJ[0]+.38,PJ[1]+1.35,PJ[2]);if(t>673.55)for(let i=0;i<4;i++){const w=lin(t,673.6+i*.17,674.5+i*.17);if(w<=0||w>=1)continue;o.save();o.globalCompositeOperation='lighter';o.strokeStyle=rgb([255,226,170],.55*(1-w));o.lineWidth=3.5*(1-w)+1;o.beginPath();o.arc(pj.x,pj.y,pj.s*(.2+1.5*w),-1.25,.25);o.stroke();o.restore()}
  P.kawan(o,t,lerp(1500,980,lin(t,672,675)),q.hz-250,9,13,'#1d2560',-1,3);P.kawan(o,t,lerp(300,720,lin(t,672.4,675)),q.hz-330,6,9,'#27306e',1,9);
  // --- the window seen from inside, opening
  const z=1+5.2*ease(lin(t,672.35,673.7))**1.5,al=1-sj(t,673.35,673.7);if(al>0){const V=kanvas('tirai47'),g=V.g,ox=CX+40,oy=560;g.translate(ox,oy);g.scale(z,z);g.translate(-ox,-oy);
    // glass: the last drops hold the light
    for(let i=0;i<46;i++){const x=120+sR(i,6101)*1680,y=60+sR(i,6102)*600+6*Math.max(0,t-671)*sR(i,6103),r=2.5+6*sR(i,6104);disc(g,'rgba(120,150,240,.28)',x,y,r,r*1.2);disc(g,'rgba(236,244,255,.85)',x-r*.3,y-r*.4,r*.28);g.strokeStyle='rgba(255,214,180,.55)';g.lineWidth=1.2;g.beginPath();g.arc(x,y,r*.8,.4,2);g.stroke()}
    rrct(g,'#2c3478',CX+28,-60,24,760,0);rrct(g,'rgba(150,176,255,.5)',CX+28,-60,3,760,0);for(const x of[-140,1850])rrct(g,'#252c6c',x,-60,190,820,0);
    // sill with its things
    const G=g.createLinearGradient(0,690,0,800);G.addColorStop(0,'#5a68b8');G.addColorStop(.2,'#39438e');G.addColorStop(1,'#1a2060');g.fillStyle=G;g.fillRect(-400,692,2800,108);const lt=.55+.45*bk;g.fillStyle=rgb([176,206,255],.55*lt);g.fillRect(-400,690,2800,5);const Q=g.createLinearGradient(0,695,0,760);Q.addColorStop(0,rgb([190,214,255],.42*lt));Q.addColorStop(1,'rgba(120,150,255,0)');g.fillStyle=Q;g.fillRect(-400,695,2800,66);const G2=g.createLinearGradient(0,800,0,1100);G2.addColorStop(0,'#10143f');G2.addColorStop(1,'#080a28');g.fillStyle=G2;g.fillRect(-400,800,2800,700);
    // two curtains, folds that carry the light upwards from the hem
    for(const s of[-1,1]){const Xo=s<0?-260:2180,Xi=lerp(CX+40-s*26,s<0?210:1730,bk),n=11,ag=.5+.5*Math.sin(t*1.3+s),lf=26*Math.sin(Math.PI*bk)+70*bk*sm(Math.sin(t*1.8+s)*.5+.5)*(1-.4*bk),X=i=>{const v=i/n;return lerp(Xo,Xi,v)+(14+26*bk)*Math.sin(v*17+t*1.1+s)*v*(1-.3*v)},Y=i=>{const v=i/n;return 662+7*Math.sin(v*21+t*1.4)+5*Math.sin(v*8-t*.9)-lf*v**2.2};
      for(let i=0;i<n;i++){const a=X(i),b=X(i+1),ya=Y(i),yb=Y(i+1),c0=i%2?[34,34,104]:[46,46,126],c1=i%2?[86,92,190]:[112,116,214],G=g.createLinearGradient(0,-40,0,664);G.addColorStop(0,rgb(mixc(c0,[14,14,54],.45)));G.addColorStop(.62,rgb(c0));G.addColorStop(.93,rgb(c1));G.addColorStop(1,rgb(mixc(c1,[196,220,255],.55)));g.fillStyle=G;g.beginPath();g.moveTo(a-1,-60);g.lineTo(b+1,-60);g.lineTo(b+1,yb);g.quadraticCurveTo((a+b)/2,(ya+yb)/2+13,a-1,ya);g.fill();g.fillStyle=rgb([12,12,52],.30);g.beginPath();g.moveTo(a,-60);g.lineTo(a+(b-a)*.22,-60);g.lineTo(a+(b-a)*.16,ya);g.lineTo(a,ya);g.fill();g.strokeStyle=rgb([210,226,255],.75);g.lineWidth=2.4;g.beginPath();g.moveTo(a,ya);g.quadraticCurveTo((a+b)/2,(ya+yb)/2+13,b,yb);g.stroke()}
      if(bk>.02){const c=s<0?Xi:Xi;glow(g,c,380,420,[150,180,255],.10*bk,520)}}
    // light leaks out below the hem and over the sill
    g.save();g.globalCompositeOperation='lighter';for(const[h,a]of[[70,.16],[26,.30],[7,.75]]){const G=g.createRadialGradient(0,0,0,0,0,1);G.addColorStop(0,rgb([176,210,255],a));G.addColorStop(.6,rgb([140,176,255],a*.5));G.addColorStop(1,'rgba(120,160,255,0)');g.save();g.translate(CX+60,678);g.scale(1250,h);g.fillStyle=G;g.beginPath();g.arc(0,0,1,0,TAU);g.fill();g.restore()}g.restore();
    g.save();g.translate(330,742);g.scale(330,330);disc(g,'rgba(6,8,34,.5)',.02,.01,.2,.03);require('./cahaya.js').tanaman(g,t,.8,'#8a5a86');g.restore();
    // the clock: 05.00
    {const x=1330,y=640,w=330,h=118;disc(g,'rgba(5,7,30,.55)',x+w/2,y+h+4,w*.56,12);rrct(g,'#2b3078',x-10,y-8,w+20,h+14,26);rrct(g,'#3e4698',x-10,y-8,w+20,16,8);rrct(g,'#090c2a',x+10,y+12,w-20,h-28,14);const s_='05.00',hh=66,ww=R.lebarDigital(s_,hh);R.digital(g,s_,x+w/2-ww/2+5,y+24,hh,[255,150,176],.98);glow(g,x+w/2,y+h/2,220,[255,110,150],.42)}
    for(let i=0;i<40;i++){const w=((t*.10+sR(i,6111))%1),x=sR(i,6112)*W,y=690-260*w;disc(g,rgb([206,222,255],.7*Math.sin(Math.PI*w)*sj(t,671.2,672.2)),x+20*Math.sin(t+i),y,1.6+1.6*sR(i,6113))}
    o.save();o.globalAlpha=al;o.drawImage(V.c,0,0);o.restore()}
  return{x:pj.x,y:pj.y}}
// ---------- B: the fever goes ----------
const KD=[[674,[-2.05,1.24,-.35,-2.28,.94,2,1040]],[675.3,[-2.0,1.26,-.15,-2.30,.98,2,1060]],[676.4,[-1.86,1.34,-.35,-2.0,1.42,2,1030]]];
const JAMP=t=>[5,(t-668)/60,Math.floor(t)%60+sm((t%1)*7)];
function demam(o,t){const v=I.jalur(t,KD),C=goyang(lihat(v.slice(0,3),v.slice(3,6),v[6]),t,.6),u=lerp(.30,.46,lin(t,674,676.4)),dm=.62*(1-sj(t,674.35,675.75));P.kamar(o,C,t,u,{tanpa:['kucing'],kaca:.35,sinar:.9,lo:{kereta:120+11*(t-674)}});
  const bk=sj(t,675.45,676.0),r=J.tidur(o,C,t,{w:.42,demam:dm,gigil:0,aura:0,muka:{sad:t<674.9,mouth:lerp(-.15,.45,sj(t,674.9,675.9)),blink:1-bk*(1-L.blinkK(t,0)),sweat:0},rim:[[.1,-.35,[255,186,130],.18+.22*sj(t,674.6,676),.7]],tarik:lerp(.8,.55,sj(t,675,676))});at(o,C,-.86,.49,1.62,g=>{g.scale(1.05,1.05);L.kucing(g,t,'#c49aa8','#8f6a86')});
  // red sparks out of the forehead, turning to dust of light on their way up
  const fx=r.hx+r.r*.10,fy=r.hy-r.r*.45;for(let i=0;i<120;i++){const t0=674.0+1.75*sR(i,6121),w=(t-t0)/(1.5+.8*sR(i,6122));if(w<=0||w>=1)continue;const an=-1.25+1.5*(sR(i,6123)-.5),R_=r.r*(1.0+5.2*sR(i,6124))*Math.pow(w,.72),x=fx+r.r*.7*(sR(i,6125)-.5)+R_*Math.cos(an)*.75+r.r*.18*Math.sin(w*8+i),y=fy-R_*Math.abs(Math.sin(an))+r.r*.1*Math.cos(w*7+i*2),c=mixc([255,70,84],[255,222,150],sm((w-.18)/.4)),k=Math.sin(Math.PI*Math.min(1,w*1.15))**.7;P.titik(o,x,y,r.r*(.030-.014*w)*(1+.5*sR(i,6126)),c,.8*k)}
  if(dm>.02)glow(o,fx,fy,r.r*1.5,[255,80,90],.16*dm);I.debu(o,t,60,[255,224,170],.7*sj(t,674.8,676));bokeh(o,t,7,[[255,190,140],[160,170,255]],.35,41,10,16,60);return{x:fx,y:fy-r.r*2.6}}
// ---------- C: up, and the phone ----------
const KA=[[675.6,[-.62,1.62,-1.75,-1.38,1.30,1.5,1090]],[677.1,[-.80,1.50,-1.42,-1.42,1.18,1.5,1120]],[679.1,[-1.05,1.42,-1.12,-1.40,1.14,1.5,1200]]],AMB=676.6;
function meja(o,C,t,u,q){const V=kanvas('meja47');V.g.save();R.mejaKos(V.g,C,t,{jam:'05.00',...q,hp:0});V.g.restore();P.warnai(V,P.campurR(P.RAMP.kamarB,P.RAMP.kamarF,cl(u*1.6)),.36);o.drawImage(V.c,0,0);
  if(q.hp){const p=pr(C,-1.42,R.MJ.y,.5),w=p.s*.125,y=p.y-w*.985;disc(o,'rgba(30,10,50,.4)',p.x,p.y,p.s*.09,p.s*.02);rrct(o,'#5a4a90',p.x-p.s*.04,p.y-p.s*.13,p.s*.08,p.s*.13,p.s*.01);L.ponsel(o,p.x,y,w,-.03,1,(g,w,h)=>{const G=g.createLinearGradient(0,0,0,h);G.addColorStop(0,'#2a2a72');G.addColorStop(1,'#c87a88');g.fillStyle=G;g.fillRect(0,0,w,h);g.textAlign='center';g.fillStyle='#fff';g.font=`${w*.25}px QB`;g.fillText('05.00',w/2,h*.3)});glow(o,p.x,y,p.s*.3,[226,206,255],.3)}}
function ambil(o,t){const v=I.jalur(t,KA),C=goyang(lihat(v.slice(0,3),v.slice(3,6),v[6]),t,.6),u=lerp(.42,.56,lin(t,675.6,679)),{TK}=R,bg=ej(t,675.55,676.35),rh_=ej(t,676.22,AMB),nk=ej(t,AMB+.03,677.35),hp=nk>0?0:1;
  P.kamar(o,C,t,u,{tanpa:['kucing'],kaca:.3,sinar:1,ox:1.6,oz:-1.4,lo:{kereta:150+11*(t-676)}});at(o,C,-2.45,.48,1.80,g=>{g.scale(1.0,1.0);L.kucing(g,t,'#c49aa8','#8f6a86')});
  const pH=pr(C,-1.42,R.MJ.y,.5),b=pr(C,TK.x,0,TK.z),hw=pH.s*.125,ambilT=[(pH.x+hw*.42-b.x)/b.s,(pH.y-hw*.75-b.y)/b.s],px=lerp(ambilT[0]-.05,.0,nk),py=lerp(ambilT[1]-.03,-1.0,nk);let rh=lp([.2,-.52],ambilT,rh_),lh=[-.2,-.52];if(nk>0)rh=[px+.072,py+.055];const k2=ej(t,677.0,677.7);lh=lp(lh,[px-.072,py+.055],k2);
  const Q=A5.duduk_(t,lerp(.62,1,bg),{rh,lh,rs:-1,ls:1,nx:.02*rh_*(1-nk),hx:.02*rh_*(1-nk),ny:lerp(.05,0,bg)-.012*ada(t,677.4,678.2,.4,.5),ht:lerp(.16,.0,bg)+.05*rh_-.02*nk,ex:.02*rh_-.01*nk,hy:.012*nk});if(k2>0)Q.tl={tanpa:1};if(nk>0)Q.tr={tanpa:1};
  // the blanket slides down from the shoulders into the lap
  const sl=ej(t,675.6,676.5);
  tokoh(o,C,TK.x,0,TK.z,Q,t,{...T.TK,mouth:kf(t,[[675.6,.15],[677,.3],[678.6,.5]]),blink:Math.max(kedip(t),ada(t,675.6,675.9,.1,.2)),aura:.16,auraC:[255,214,180],dim:.1,rims:[[-.75,-1.5,[255,206,150],.6,1.0],[.5,-1.6,[160,170,255],.3,.8]],shade:[[150,110,170],.10],lagi:nk>0?h=>{K.hpPunggung(h,px,py-.015,-.03*(1-nk),1,1,[1,k2])}:null});
  const sel=P5b(C,TK,sl);o.save();sel(o);o.restore();
  if(hp){const h=[ambilT[0],ambilT[1]];}
  meja(o,C,t,u,{hp,piring:0});if(hp&&rh_>.02)at(o,C,TK.x,0,TK.z,h=>L.lenganMuka(h,Q.ra,1,{isi:'#fbf6ff',garis:'#c8a8c4',pose:'pegang',dari:.35}));
  const p=pr(C,TK.x+px,-py,TK.z);if(nk>0){glow(o,p.x,p.y,p.s*.62,[214,222,255],.34*nk);for(let i=0;i<14;i++){const w=lin(t,AMB+.02*i,AMB+.9+.03*i),a=i*2.4;if(w>0&&w<1)P.titik(o,p.x+p.s*.4*w*Math.cos(a),p.y+p.s*.4*w*Math.sin(a),2.4,[255,226,170],.8*Math.sin(Math.PI*w))}}
  I.debu(o,t,70,[255,224,170],.75);bokeh(o,t,8,[[255,196,140],[255,160,150]],.4,17,12,18,70);return{x:p.x,y:p.y,w:p.s*.062,h:p.s*.115}}
// plaid blanket around the hips and knees, a real cloth mesh
function P5b(C,TK,k){return g=>{const x0=TK.x,z0=TK.z,F=(a,b)=>{const s=(a-.5)*2,x=x0+s*(.52+.18*b),d=1-s*s;const y=b<.42?lerp(.60,.55,b/.42)+.05*d:lerp(.55,.10,(b-.42)/.58)-.02*Math.sin(a*19),z=z0+lerp(.10,-.34,cl(b/.42))-.03*Math.sin(a*14+b*3)*b;return[x,y+.012*Math.sin(a*23+b*5),z]};J.kain(g,C,F,26,12,{l:[-.45,.7,-.35],warna:(i,j,q)=>{const c=J.petak(Math.floor(i/3),Math.floor(j/3)+20,.5);return q>.55?mixc(c,[255,222,180],(q-.55)*1.1):mixc(c,[44,20,72],(.55-q)*1.25)}})}}
// ---------- D: a key that is not needed any more ----------
function hapus(o,t){const u=lin(t,678.4,683),zm=ej(t,680.4,682.3),V=kanvas('bg47');{const C=goyang(lihat([-1.0+.1*u,1.5,.2],[-2.4,1.45,2.6],900),t,.5);P.kamar(V.g,C,t,.55,{nama:'kamarBg',tanpa:['kucing'],kaca:.2,sinar:.6,lo:{kereta:110+11*(t-678)}})}
  const w=lerp(lerp(590,610,u),930,zm),h=w*1.95,x=lerp(CX+lerp(60,30,u),1075-P.HAPUS[0]*930,zm),y=lerp(lerp(620,600,ease(u)),640-P.HAPUS[1]*930*1.95,zm),rot=lerp(-.035,-.02,zm)+.008*Math.sin(t*.8),tk=ej(t,680.75,681.35),pd=sj(t,681.35,682.2),ny=ada(t,679.4,690,.5,.3),dn=.03*Math.sin(Math.PI*lin(t,681.3,681.9)),ax=x+P.HAPUS[0]*w*Math.cos(rot)-P.HAPUS[1]*h*Math.sin(rot),ay=y+P.HAPUS[1]*h*Math.cos(rot)+P.HAPUS[0]*w*Math.sin(rot);
  o.save();o.translate(CX,CY);o.scale(1.02+.16*zm,1.02+.16*zm);o.translate(-CX,-CY);I.kaburKan(o,V.c,14);o.restore();o.save();o.fillStyle='rgba(26,14,54,.30)';o.fillRect(-200,-200,W+400,H+400);bokeh(o,t,12,[[255,200,150],[190,180,255],[255,170,150]],.6,23,10,30,110);
  A.hpDekat(o,x,y,w,rot,t,(g,w,h)=>P.layar(g,w,h,t,{hangat:.12+.25*pd,nyalaH:ny,hapus:pd}),{cahaya:[226,214,255],gemetar:0,ujung:s=>s>0?[lerp(.30,P.HAPUS[0]-.012,tk),lerp(.30,P.HAPUS[1]+.012,tk),lerp(.45*(1-tk)*sj(t,680.6,680.9),.0,tk)-dn]:[-.415+.02*Math.sin(t),.262,0]});
  // warmth spreads from the thumb instead of a deletion
  if(pd>0)for(let i=0;i<3;i++){const q=lin(t,681.4+i*.28,682.7+i*.28);if(q<=0||q>=1)continue;o.save();o.globalCompositeOperation='lighter';o.strokeStyle=rgb([255,212,140],.5*(1-q));o.lineWidth=4*(1-q)+1;o.beginPath();o.arc(ax,ay,30+230*ease(q),0,TAU);o.stroke();o.restore()}glow(o,ax,ay,190,[255,206,140],.36*pd);
  for(let i=0;i<26;i++){const q=(t*.35+sR(i,6131))%1,a=i*2.4;P.titik(o,ax+150*q*Math.cos(a),ay-190*q*Math.abs(Math.sin(a))-20,2.6,[255,222,150],.8*pd*Math.sin(Math.PI*q))}
  I.debu(o,t,40,[255,224,180],.6);o.restore();return{x,y,w,h}}
const S=[{a:0,f:A46.cakrawala},{a:671.95,d:.95,f:tirai},{a:674.55,d:.5,f:demam},{a:676.2,d:.55,f:ambil},{a:678.95,d:.55,f:hapus,p:T.kotak(q=>[q.x,q.y,q.w,q.h]),c:[214,222,255]},
  // the change into scene 48 starts here, before the scene border
  {a:683.15,d:.6,f:(o,t)=>require('./adegan48.js').satu(o,t)}];
function gambar(o,t){return T.urut(o,t,S,'tr47')}
function frame(t,o){o.save();gambar(o,t);o.restore();T.selesai(o,t,{b:.16,k:lerp(.28,.24,sj(t,671,672))})}
module.exports={frame,gambar,hapus,gerobak,meja,P5b,JAMP};
