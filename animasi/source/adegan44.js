// Scene 44 (636.5-651): quiet steps to the front; the door opens on the night; the neighbour asks why the lamp is still on.
const I=require('./inti.js'),A=require('./alat2.js'),JD=require('./jalandepan.js'),S12=require('./adegan12.js'),SR=require('./serangga.js'),A43=require('./adegan43.js'),T=require('./tiga.js'),{L,D,sj,ej,lin,ada,kf,jalur,lihat,goyang,kanvas,bokeh,sinar,siluet,sosok}=I;
const {W,H,CX,CY,TAU,cl,lerp,sm,ease,mixc,rgb,pr,poly,wall,floor,floorY,glow,at,st,disc,sR,rrct,curtain}=L;
const AN=require('./anatomi.js'),LK=[637.40,637.75,637.95,638.18,639.35,639.58,639.81,640.03,640.26],PJ=.43,BUKA=640.8;
// ---------- A: the hallway ----------
const ZD=7.2,XL=1.25,CE=2.7;
const kakiZ=(t,n)=>{let z=n*PJ*.5;for(let i=0;i<LK.length;i++)if(i%2===n)z=lerp(z,2.15+(i+1)*PJ,sm(cl((t-LK[i]+.30)/.30)));else if(i===0&&n===1);return z};
const kaki=n=>t=>{let z=2.15,up=0;for(let i=n;i<LK.length;i+=2){const u=cl((t-LK[i]+.29)/.29),e=i===LK.length-1?i:i+1;z=lerp(z,2.15+e*PJ*.98,sm(u));if(u>0&&u<1)up=Math.sin(Math.PI*u)}return[z,up]};
const KA=kaki(0),KB=kaki(1),badan=t=>(KA(t)[0]+KB(t)[0])/2+sj(t,640.3,640.7)*.0;
// clothes on the pegs of the right wall: real garments hanging from their loop, drawn flat once, then laid on the wall
const PK=800,_baju={};
function helai(j){if(_baju[j])return _baju[j];const c=L.createCanvas(560,860),g=c.getContext('2d');g.lineCap=g.lineJoin='round';
  const[k1,k2,k3,lis]=[['#7f9fe0','#4a62ac','#2c3a78','#cfdcff'],['#b9805a','#7c4c3c','#4c2a30','#ffd9a4'],['#a478b8','#6a4684','#402a5c','#f0d2ff']][j],panj=[.80,.76,.86][j];
  const tepi=(n,x0,x1,y,a)=>{for(let i=1;i<=n;i++){const u=i/n,x=lerp(x0,x1,u);g.quadraticCurveTo(lerp(x0,x1,u-.5/n),y+(i%2?a:-a*.4),x,y+.006*Math.sin(i*2.3))}};
  const G=(x0,x1)=>{const q=g.createLinearGradient(x0,0,x1,0);q.addColorStop(0,k1);q.addColorStop(.22,k2);q.addColorStop(.42,k1);q.addColorStop(.62,k2);q.addColorStop(1,k3);return q};
  g.translate(280,24);g.scale(PK,PK);
  // sleeves hang straight down from the dropped shoulders
  for(const s of[-1,1]){g.fillStyle=G(s*.10,s*.26);g.beginPath();g.moveTo(s*.055,.085);g.bezierCurveTo(s*.15,.12,s*.215,.20,s*.235,.34);g.lineTo(s*.262,.655);g.quadraticCurveTo(s*.215,.685,s*.165,.662);g.lineTo(s*.135,.30);g.closePath();g.fill();
    g.strokeStyle='rgba(20,8,34,.42)';g.lineWidth=.007;for(const[x,y,d]of[[.205,.27,.12],[.225,.43,.14],[.185,.50,.10]]){g.beginPath();g.moveTo(s*x,y);g.quadraticCurveTo(s*(x-.018),y+d*.5,s*(x+.004),y+d);g.stroke()}
    g.strokeStyle=k3;g.lineWidth=.010;g.beginPath();g.moveTo(s*.258,.615);g.quadraticCurveTo(s*.212,.640,s*.164,.622);g.stroke()}
  // body
  g.fillStyle=G(-.19,.19);g.beginPath();g.moveTo(-.052,.060);g.bezierCurveTo(-.105,.095,-.150,.150,-.158,.27);g.bezierCurveTo(-.150,.45,-.176,.62,-.182,panj);tepi(5,-.182,.182,panj,.007);g.bezierCurveTo(.176,.62,.150,.45,.158,.27);g.bezierCurveTo(.150,.150,.105,.095,.052,.060);g.closePath();g.fill();
  g.save();g.clip();
  if(j===1){g.globalAlpha=.55;for(let r=0;r<13;r++)for(let q=0;q<7;q++){const x=-.18+q*.06+(r%2)*.03,y=.12+r*.055;g.fillStyle=(r+q)%2?'#ffdca2':'#3e2030';g.beginPath();for(let k=0;k<4;k++){const a=k*Math.PI/2+.78;g.ellipse(x+.010*Math.cos(a),y+.010*Math.sin(a),.011,.005,a,0,TAU)}g.fill()}g.globalAlpha=1}
  if(j===2){g.strokeStyle='rgba(255,226,255,.16)';g.lineWidth=.006;for(let x=-.18;x<.19;x+=.018){g.beginPath();g.moveTo(x*.7,.08);g.quadraticCurveTo(x*.95,.4,x*1.05,.9);g.stroke()}}
  // folds fall from the loop
  for(const[x0,x1,w,a]of[[-.03,-.13,.030,.30],[-.012,-.062,.022,.26],[.02,.072,.026,.28],[.04,.140,.030,.34]]){g.strokeStyle=`rgba(18,6,34,${a})`;g.lineWidth=w;g.beginPath();g.moveTo(x0,.10);g.bezierCurveTo(lerp(x0,x1,.8),.26,x1*.92,.52,x1,.9);g.stroke()}
  g.strokeStyle='rgba(255,236,214,.20)';g.lineWidth=.010;for(const x of[-.098,.108]){g.beginPath();g.moveTo(x*.3,.12);g.bezierCurveTo(x*.8,.28,x*.94,.5,x,.88);g.stroke()}
  g.restore();
  // opening, collar, pockets, buttons
  g.strokeStyle='rgba(18,6,34,.6)';g.lineWidth=.009;g.beginPath();g.moveTo(0,.10);g.bezierCurveTo(.012,.3,-.006,.55,.004,panj);g.stroke();
  g.fillStyle=k3;g.beginPath();g.ellipse(0,.070,.050,.030,0,0,TAU);g.fill();
  if(j===2){g.fillStyle=k2;g.beginPath();g.moveTo(-.085,.095);g.bezierCurveTo(-.10,.20,-.05,.245,0,.25);g.bezierCurveTo(.05,.245,.10,.20,.085,.095);g.bezierCurveTo(.05,.15,-.05,.15,-.085,.095);g.fill();for(const s of[-1,1]){g.strokeStyle=lis;g.lineWidth=.006;g.beginPath();g.moveTo(s*.025,.235);g.quadraticCurveTo(s*.034,.30,s*.026,.37);g.stroke();g.fillStyle=lis;g.beginPath();g.arc(s*.026,.375,.007,0,TAU);g.fill()}}
  else for(const s of[-1,1]){g.fillStyle=s<0?k1:k2;g.beginPath();g.moveTo(s*.050,.052);g.quadraticCurveTo(s*.022,.085,s*.004,.112);g.lineTo(s*.040,.165);g.quadraticCurveTo(s*.085,.130,s*.090,.092);g.closePath();g.fill();g.strokeStyle='rgba(18,6,34,.5)';g.lineWidth=.005;g.stroke()}
  for(const s of(j===1?[-1]:[-1,1])){const y=j===1?.30:.56;g.strokeStyle='rgba(18,6,34,.55)';g.lineWidth=.006;g.fillStyle='rgba(18,6,34,.14)';g.beginPath();g.roundRect(s*.088-.040,y,.080,.095,.012);g.fill();g.stroke();g.beginPath();g.moveTo(s*.088-.040,y+.024);g.lineTo(s*.088+.040,y+.024);g.stroke()}
  if(j!==2)for(let y=.18;y<panj-.05;y+=.115){g.fillStyle=lis;g.beginPath();g.arc(.012,y,.0085,0,TAU);g.fill();g.fillStyle='rgba(18,6,34,.5)';g.beginPath();g.arc(.013,y+.001,.0025,0,TAU);g.fill()}
  // warm edge on the side of the door, loop around the peg
  g.globalCompositeOperation='source-atop';const R=g.createLinearGradient(-.27,0,.0,0);R.addColorStop(0,'rgba(255,190,116,.62)');R.addColorStop(.35,'rgba(255,170,100,.12)');R.addColorStop(1,'rgba(255,170,100,0)');g.fillStyle=R;g.fillRect(-.4,-.1,.8,1.1);const D2=g.createLinearGradient(0,.1,0,.9);D2.addColorStop(0,'rgba(20,6,30,.10)');D2.addColorStop(1,'rgba(20,6,30,.48)');g.fillStyle=D2;g.fillRect(-.4,-.1,.8,1.1);g.globalCompositeOperation='source-over';
  g.strokeStyle=lis;g.lineWidth=.008;g.beginPath();g.moveTo(-.018,.056);g.quadraticCurveTo(0,-.012,.018,.056);g.stroke();
  const b=L.createCanvas(560,860),h=b.getContext('2d');h.drawImage(c,0,0);h.globalCompositeOperation='source-in';h.fillStyle='#25101f';h.fillRect(0,0,560,860);return _baju[j]={c,b}}
function gantungan(o,C){const W2=.35,N=16,q=(x,y,z)=>pr(C,x,y,z),dekat=C.z+.42;
  // rail
  {const z0=Math.max(2.55,dekat),z1=4.75;if(z0<z1){poly(o,C,[[XL-.03,1.70,z0],[XL-.03,1.70,z1],[XL-.03,1.80,z1],[XL-.03,1.80,z0]],'#7a4a3c');poly(o,C,[[XL-.035,1.79,z0],[XL-.035,1.79,z1],[XL-.035,1.80,z1],[XL-.035,1.80,z0]],'#c08a5c')}}
  // small mesh, so the perspective stays smooth down to the hem
  const M=8,lem=(im,z,x,y0)=>{const Y=y0+.03,cw=560/N,ch=860/M;for(let i=0;i<N;i++){const zf=z+W2-(i/N)*2*W2,zn=z+W2-((i+1)/N)*2*W2;if(zn<dekat)break;for(let m=0;m<M;m++){const y1=Y-1.075*m/M,y2=Y-1.075*(m+1)/M,a=q(x,y1,zf),b=q(x,y1,zn),c=q(x,y2,zn),d=q(x,y2,zf),sx=Math.max(0,cw*i-9),sy=Math.max(0,ch*m-9),w=Math.min(cw*(i+1)+9,560)-sx,h=Math.min(ch*(m+1)+9,860)-sy;o.save();o.beginPath();o.moveTo(a.x-.5,a.y-.5);o.lineTo(b.x+.5,b.y-.5);o.lineTo(c.x+.5,c.y+.5);o.lineTo(d.x-.5,d.y+.5);o.closePath();o.clip();o.transform((b.x-a.x)/cw,(b.y-a.y)/cw,(d.x-a.x)/ch,(d.y-a.y)/ch,a.x,a.y);o.drawImage(im,sx,sy,w,h,sx-cw*i,sy-ch*m,w,h);o.restore()}}};
  for(const[z,j]of[[4.30,2],[3.62,1],[2.94,0]]){const h=helai(j);lem(h.b,z-.05,XL-.012,1.72);lem(h.c,z,XL-.07,1.745);const p=q(XL-.09,1.75,z);if(z>dekat){disc(o,'#5c3428',p.x,p.y+p.s*.004,p.s*.024);disc(o,'#e0a870',p.x-p.s*.004,p.y-p.s*.003,p.s*.018);disc(o,'#ffe2b0',p.x-p.s*.009,p.y-p.s*.008,p.s*.006)}}}
function lorong(o,t){const zb=badan(t),bk=ej(t,BUKA,BUKA+1.0),maju=ej(t,640.7,642.0),C=goyang(lihat([lerp(.52,.10,maju),lerp(lerp(1.62,1.30,sj(t,636.4,639.5)),1.72,maju),zb-lerp(2.75,1.75,sj(t,638,640.6))+maju*1.25],[lerp(-.10,.0,maju),lerp(1.10,1.55,maju),ZD+1],lerp(1010,1130,maju)),t,.5);
  o.fillStyle='#120818';o.fillRect(0,0,W,H);const G=(a,b)=>{const p=pr(C,0,CE,ZD),q=pr(C,0,0,ZD),g=o.createLinearGradient(0,p.y,0,q.y);g.addColorStop(0,a);g.addColorStop(1,b);return g};
  poly(o,C,[[-XL,0,-1],[-XL,0,ZD],[-XL,CE,ZD],[-XL,CE,-1]],'#4a2838');poly(o,C,[[XL,0,-1],[XL,0,ZD],[XL,CE,ZD],[XL,CE,-1]],'#432434');floorY(o,C,-XL,XL,CE,-1,ZD,'#22101e');floor(o,C,-XL,XL,-1,ZD,'#4a2630');for(let x=-XL+.17;x<XL;x+=.21)floor(o,C,x,x+.012,-1,ZD,'rgba(20,8,20,.55)');for(let z=-1;z<ZD;z+=.9)for(let k=0;k<6;k++)floor(o,C,-XL+k*.42+(z*10%2)*.1,-XL+k*.42+.2+(z*10%2)*.1,z+k*.13,z+k*.13+.02,'rgba(20,8,20,.4)');
  for(const s of[-1,1]){poly(o,C,[[s*XL,.0,-1],[s*XL,0,ZD],[s*XL,.12,ZD],[s*XL,.12,-1]],'#2e1626');poly(o,C,[[s*XL,.96,-1],[s*XL,.96,ZD],[s*XL,1.02,ZD],[s*XL,1.02,-1]],'#5e3444')}
  // framed photos on the left, a height chart; coats and an umbrella on the right
  for(const[z,y,w,k]of[[1.4,1.62,.62,0],[2.5,1.72,.5,3],[3.45,1.55,.6,5],[4.55,1.7,.5,4],[5.5,1.6,.56,1]]){const q=[[z-w/2,y+w*.4],[z+w/2,y+w*.4],[z+w/2,y-w*.4],[z-w/2,y-w*.4]].map(([a,b])=>pr(C,-XL+.03,b,a));if(q.some(p=>p.D<.3))continue;const fr=[[z-w/2-.04,y+w*.4+.04],[z+w/2+.04,y+w*.4+.04],[z+w/2+.04,y-w*.4-.04],[z-w/2-.04,y-w*.4-.04]].map(([a,b])=>[-XL+.025,b,a]);poly(o,C,fr,'#9a6a54');{const f=D.FOTO[k],[a,b,,d]=q;o.save();I.jalurQ(o,q);o.clip();o.transform((b.x-a.x)/f.width,(b.y-a.y)/f.width,(d.x-a.x)/f.height,(d.y-a.y)/f.height,a.x,a.y);o.drawImage(f,0,-f.height*.1,f.width,f.height*1.25);o.restore()}poly(o,C,[[-XL+.035,y-w*.4,z-w/2],[-XL+.035,y-w*.4,z+w/2],[-XL+.035,y+w*.4,z+w/2],[-XL+.035,y+w*.4,z-w/2]],'rgba(24,8,28,.42)')}
  gantungan(o,C);
  // the front wall: door, two windows with the light of the porch lamp behind the curtains
  wall(o,C,-XL,XL,0,CE,ZD,'#4c2a3a');wall(o,C,-XL,XL,0,.12,ZD-.01,'#2e1626');const pd=pr(C,0,1.2,ZD);
  for(const s of[-1,1]){const x=s*.90;wall(o,C,x-.27,x+.27,1.02,2.04,ZD-.01,'#2e1626');const a=pr(C,x,2.0,ZD),b=pr(C,x,1.05,ZD),g=o.createLinearGradient(0,a.y,0,b.y);g.addColorStop(0,'#ffd890');g.addColorStop(1,'#d9824e');wall(o,C,x-.23,x+.23,1.06,2.0,ZD-.02,g);wall(o,C,x-.012,x+.012,1.06,2.0,ZD-.03,'#4a2432');wall(o,C,x-.23,x+.23,1.5,1.525,ZD-.03,'#4a2432');curtain(o,C,x-.27,x-.10,1.02,2.06,ZD-.05,t*.7,[176,92,84],.02);curtain(o,C,x+.27,x+.10,1.02,2.06,ZD-.05,t*.7+1,[176,92,84],.02);glow(o,(a.x+b.x)/2,(a.y+b.y)/2,a.s*.8,[255,190,110],.30)}
  // what is behind the door
  wall(o,C,-.56,.56,0,2.16,ZD-.012,'#2a1422');o.save();{const a=pr(C,-.5,2.1,ZD-.02),b=pr(C,.5,0,ZD-.02);o.beginPath();o.rect(a.x,a.y,b.x-a.x,b.y-a.y);o.clip();if(bk>.01){const V=kanvas('luar44',1);V.g.save();malam(V.g,C,t);V.g.restore();o.drawImage(V.c,0,0)}}o.restore();
  // the door itself, hinge on the left, swings towards us
  {const an=bk*1.72,x1=-.5+Math.cos(an),z1=ZD-.03-Math.sin(an),P=(u,y,dz=0)=>[lerp(-.5,x1,u),y,lerp(ZD-.03,z1,u)-dz];poly(o,C,[P(0,0),P(1,0),P(1,2.1),P(0,2.1)],bk>.4?'#3a1c2a':'#7a4440');for(const[y0,y1]of[[.16,.86],[.98,1.44]])poly(o,C,[P(.13,y0,.002),P(.87,y0,.002),P(.87,y1,.002),P(.13,y1,.002)],bk>.4?'#4a2634':'#8f5448');for(const u of[.14,.4,.66])poly(o,C,[P(u,1.56,.002),P(u+.2,1.56,.002),P(u+.2,1.98,.002),P(u,1.98,.002)],rgb(mixc([255,206,130],[120,80,90],bk)));const k=pr(C,...P(.92,1.02,.03));disc(o,'#ffcf86',k.x,k.y,k.s*.028);if(bk>.02){const e=[P(1,0),P(1,2.1)].map(v=>pr(C,...v));st(o,Math.max(2,e[0].s*.02),'rgba(255,206,130,.8)',e.map(v=>[v.x,v.y]))}}
  // sandals by the door: four pairs, one of them never worn out
  [[-1.02,.0,'#6a4a5c'],[-.80,.0,'#7a5a3c'],[.74,0,'#5a4a6c'],[1.0,1,'#e8806a']].forEach(([x,bs,c],i)=>{for(const s of[-1,1]){const p=pr(C,x+s*.055,.02,ZD-.42-.05*(i%2));if(p.D<.4)return;o.save();o.translate(p.x,p.y);disc(o,'rgba(10,2,14,.5)',0,p.s*.01,p.s*.05,p.s*.034);disc(o,c,0,0,p.s*.045,p.s*.030);st(o,p.s*.012,bs?'#fff0d8':'#2c1826',[[-p.s*.03,p.s*.004],[0,-p.s*.022],[p.s*.03,p.s*.004]]);o.restore()}if(bs){const p=pr(C,x,.05,ZD-.45);glow(o,p.x,p.y,p.s*.26,[255,214,150],.35)}});
  // light on the floor: stripes from the glass, then the whole doorway
  o.save();o.globalCompositeOperation='lighter';const ber=(x0,x1,zf,a)=>{const p=[[x0,ZD-.1],[x1,ZD-.1],[x1*1.55,zf],[x0*1.55,zf]].map(([x,z])=>pr(C,x,.004,Math.max(z,C.z+.5))),g=o.createLinearGradient(0,p[0].y,0,p[3].y);g.addColorStop(0,`rgba(255,186,104,${a})`);g.addColorStop(1,'rgba(255,150,80,0)');o.fillStyle=g;I.jalurQ(o,p);o.fill()};ber(-1.13,-.68,3.6,.30);ber(.68,1.13,3.6,.30);if(bk>0)ber(-.5+.1*(1-bk),.5,lerp(5.2,1.6,bk),.42*bk);else ber(-.42,.42,6.5,.22);o.restore();
  for(const s of[-1,1]){const p=pr(C,s*.9,1.55,ZD-.05);sinar(o,p.x,p.y,Math.PI/2-s*.32,p.s*2.2,p.s*.36,p.s*.62,[255,196,120],.13)}
  // feet, body from behind
  const[za,ua]=KA(t),[zc,uc]=KB(t),br=.008*Math.sin(t*1.7),sw=.018*Math.sin((zb-2.15)/PJ*Math.PI),p=pr(C,sw+.0,0,zb),dim=1-maju*.0;
  o.save();o.globalAlpha=.13;for(let i=0;i<6;i++){const m=.05+.028*i,z1=zb+.16-.05*i,sh=[[-m,z1],[m,z1],[m*2.3,zb-2.0],[-m*2.3,zb-2.0]].map(([x,z])=>pr(C,x,.004,Math.max(z,C.z+.45))),Gs=o.createLinearGradient(0,sh[0].y,0,sh[2].y);Gs.addColorStop(0,'rgba(12,2,16,0)');Gs.addColorStop(.14,'rgba(12,2,16,1)');Gs.addColorStop(1,'rgba(12,2,16,0)');o.fillStyle=Gs;I.jalurQ(o,sh);o.fill()}o.restore();
  // bare feet from behind: heel down, sole seen while the heel lifts; the shadow stays on the floor under them
  for(const[z,u,s]of[[za,ua,-1],[zc,uc,1]].sort((a,b)=>b[0]-a[0])){const q=pr(C,s*.085,.05*u,z),q0=pr(C,s*.085,0,z);if(q.D<.4)continue;const F=q.s*.27;AN.bayangKaki(o,q0.x,q0.y,F*.8,.5,.05*u,.6);o.fillStyle='#6e363a';o.beginPath();AN.kapsul(o,[q.x,q.y-q.s*.46,0,q.s*.044],[q.x,q.y-F*(.34+.62*.7*u),0,q.s*.030]);o.fill();AN.kakiDepan(o,q.x,q.y,F,s,{bel:1,k:.7*u,isi:'#9a5648',garis:'#5e2a34',telapak:'#d99474',px:F})}
  if(p.D>.4){const tg=sj(t,640.42,640.8)*(1-sj(t,641.2,641.7));siluet(o,p.x,p.y-p.s*.02*Math.abs(Math.sin((zb-2.15)/PJ*Math.PI)),p.s*1.0,h=>{h.save();h.beginPath();h.rect(-2,-3,4,2.9);h.clip();sosok(h,{br,hx:sw*.6,ht:.03*Math.sin(t*1.3),kain:.012*Math.sin((zb)/PJ*Math.PI),L:[[-.28,-1.02],[-.24+.02*Math.sin(zb*7),-.78]],R:[[lerp(.29,.34,tg),-1.02],[lerp(.24,.40,tg),lerp(-.78,-1.06,tg)]]});h.restore()},{c1:[84,42,50],c2:[46,20,38],rims:[[0,-2.05,[255,206,130],.75,.5],[.34,-1.2,[255,190,110],lerp(.55,.85,bk),.34],[-.34,-1.2,[255,190,110],.55,.34],[.3,-.4,[255,180,104],.4,.3],[-.3,-.4,[255,180,104],.4,.3]]})}
  // a moth inside, dust in the light
  {const p=pr(C,.55+.2*Math.sin(t*1.1),1.72+.12*Math.sin(t*1.9),ZD-.5);o.save();o.translate(p.x,p.y);SR.ngengat(o,p.s*.045,t,{rot:.6*Math.sin(t*1.3),sd:2});o.restore()}
  for(let i=0;i<46;i++){const u=(t*(.03+.03*sR(i,5141))+sR(i,5142))%1,q=pr(C,(sR(i,5143)-.5)*2.2+.1*Math.sin(t*.6+i),2.3*(1-u),lerp(C.z+1,ZD,sR(i,5144)));if(q.D>.4)glow(o,q.x,q.y,Math.max(2,q.s*.012),[255,220,160],.7*Math.sin(Math.PI*u))}
  const q=[[-.5,2.1],[.5,0]].map(([x,y])=>pr(C,x,y,ZD));return{x:(q[0].x+q[1].x)/2,y:(q[0].y+q[1].y)/2,w:(q[1].x-q[0].x)/2,h:(q[1].y-q[0].y)/2}}
// the night seen through the open door
function malam(g,C,t){const Q={...C};JD.langit(g,Q,t,{bulan:1180});const G=pr(C,0,0,40);g.fillStyle='#171a4c';g.fillRect(0,G.y,W,H);D.bukit(g,G.y+4,200,'#20225a',60,5,2);const j=[[-30,17],[30,17],[30,12.6],[-30,12.6]].map(([x,z])=>pr(C,x,0,z));g.fillStyle='#34387e';I.jalurQ(g,j);g.fill();const r=pr(C,.1,0,14);glow(g,r.x,r.y,r.s*1.5,[255,196,120],.6,r.s*.45);D.pagar(g,C,-5,5,11.2,'#5a4a7c',.72,[-.8,.8]);const y=pr(C,0,0,9);glow(g,y.x,y.y,y.s*1.5,[255,180,100],.55,y.s*.6);const l=pr(C,.0,2.18,ZD+.75);glow(g,l.x,l.y,l.s*1.4,[255,186,104],.6);at(g,C,0,2.18,ZD+.75,g=>{st(g,.014,'#2a1a3a',[[0,-.4],[0,-.12]]);g.fillStyle='#7a4048';g.beginPath();g.moveTo(-.05,-.13);g.lineTo(.05,-.13);g.quadraticCurveTo(.15,-.09,.19,0);g.lineTo(-.19,0);g.quadraticCurveTo(-.15,-.09,-.05,-.13);g.fill();disc(g,'#fff4cc',0,.045,.07,.085)});JD.kunang2(g,C,t,12,[-3,3,ZD+2,ZD+7])}
// ---------- B: close under the lamp, looking up ----------
function lampu(o,t){const u=lin(t,641.2,644.6),z=lerp(1.62,1.28,ease(u)),C=L.fin({x:S12.LX+lerp(.34,.20,ease(u)),y:S12.LY-lerp(.22,.08,ease(u)),z:S12.LZ-z,f:1180,yw:0,yc:1,ys:0,hy:CY});
  const G=o.createLinearGradient(0,0,0,H);G.addColorStop(0,'#080a28');G.addColorStop(.6,'#1a1c58');G.addColorStop(1,'#3a2f6e');o.fillStyle=G;o.fillRect(0,0,W,H);const px=u*70;for(let i=0;i<200;i++)disc(o,`rgba(236,240,255,${.3+.65*Math.sin(t*1.4+i*2.1)**2})`,(sR(i,5151)*2100-px*.4+2100)%2100-60,sR(i,5152)**1.2*800,.9+2.2*sR(i,5153)**3);
  D.bukit(o,905,px*2,'#262766',190,4,1);I.kabur(o,9,g=>{for(let i=0;i<11;i++){const x=80+i*190-px*1.6+30*sR(i,5154),y=905-26*sR(i,5155);rrct(g,'#1c1d50',x-52,y-34,104,70,3);g.fillStyle='#2c2358';g.beginPath();g.moveTo(x-66,y-32);g.lineTo(x,y-74);g.lineTo(x+66,y-32);g.fill();disc(g,'rgba(255,206,130,.95)',x-22,y-6,8);disc(g,'rgba(255,206,130,.95)',x+24,y-6,8);disc(g,'rgba(255,230,170,1)',x+44,y-24,6)}},1);
  o.fillStyle='#10123c';o.fillRect(0,945,W,H-945);
  // the wet road below keeps the light
  glow(o,900-px,1010,620,[255,186,104],.30,70);
  // roof beam and tiles above
  const by=pr(C,0,S12.LY+.42,S12.LZ).y;o.fillStyle='#2a1630';o.fillRect(0,-20,W,by+20);for(let i=0;i<26;i++){const x=i*86-40-px*.9;st(o,5,'#1c0d24',[[x,-10],[x+26,by-26]])}o.fillStyle='#4a2838';o.fillRect(0,by-34,W,34);o.fillStyle='rgba(255,196,120,.5)';o.fillRect(0,by-4,W,4);for(let i=0;i<14;i++){const x=i*150-20-px;o.fillStyle='#6a3a44';o.beginPath();o.moveTo(x,by);o.quadraticCurveTo(x+75,by+34,x+150,by);o.fill();o.strokeStyle='rgba(255,196,120,.45)';o.lineWidth=2.5;o.beginPath();o.moveTo(x,by);o.quadraticCurveTo(x+75,by+34,x+150,by);o.stroke()}
  // drops still falling from the eave
  for(let i=0;i<7;i++){const v=(t*.5+sR(i,5156))%1,x=130+i*290-px,y=v<.55?by+20:by+20+(v-.55)**2*3900;disc(o,'rgba(214,226,255,.85)',x,y,v<.55?3+3*v:3.4,v<.55?3.5+5*v:8);disc(o,'#fff',x-1,y-2,1.4)}
  // who came to look: seen from behind, low in the frame
  const p=pr(C,S12.LX,S12.LY,S12.LZ),kn=sj(t,641.3,642.4),s=900,X=1470-60*u,Y=1890+40*(1-kn);siluet(o,X,Y,s,h=>sosok(h,{br:.006*Math.sin(t*1.6),ht:lerp(.04,-.10,kn),hx:lerp(0,-.02,kn),L:[[-.29,-1.0],[-.24,-.76]],R:[[.29,-1.0],[.24,-.76]]}),{c1:[96,48,52],c2:[52,24,44],rims:[[-.34,-1.72,[255,214,140],1,.42],[-.4,-1.32,[255,196,116],.95,.40],[0,-1.86,[255,206,130],.6,.34]],r:1.2});
  const hum=1+.05*Math.sin(t*7.1)*Math.sin(t*2.3)*sj(t,641.4,641.7);S12.lampuDekat(o,C,t,1,.10*hum,0);glow(o,p.x,p.y+p.s*.05,p.s*.62*hum,[255,206,130],.22);
  // moths near the lens, wings and dust of the wings
  for(let i=0;i<10;i++)SR.ngengatLampu(o,p.x,p.y+p.s*.08,p.s*(.22+.09*(i%4)),13+7*(i%4),t*.7,i+3,[255,206,140]);
  JD.kunang2(o,L.fin({x:0,y:1.2,z:-3,f:1100,yw:0,yc:1,ys:0,hy:CY}),t,9,[-3,3,-1.4,3]);I.debu(o,t,40,[255,226,170],.6);return{x:p.x,y:p.y+p.s*.05}}
// ---------- C: the whole row from across the wet road ----------
const TS=646.35,NS=2.9;// where and when the neighbour stops
const jalanT=t=>{const a=641.6,v=.98;return t<TS-.6?(t-a)*v:(TS-.6-a)*v+.6*v*(1-(1-cl((t-TS+.6)/1.2))**2)*1.0};
function deret(o,t){const u=lin(t,643.6,648.4),C=goyang(lihat([lerp(-2.7,-.55,ease(u)),lerp(.62,1.02,u),lerp(.35,-.25,u)],[lerp(-1.0,.0,ease(u)),lerp(1.55,1.66,u),11],lerp(1080,1190,u)),t,.35),V=kanvas('jd44');V.g.save();JD.deret(V.g,C,t,{pintu:.9,isi:g=>{}});
  // the silhouette on our porch
  {const p=pr(C,.55,.16,JD.ZR-.62);siluet(V.g,p.x,p.y,p.s,h=>sosok(h,{br:.008*Math.sin(t*1.6),ht:-.05*sj(t,645.6,646.6),L:[[-.28,-1.05],[-.08,-.98]],R:[[.28,-1.05],[.08,-.96]]}),{c1:[128,62,60],c2:[74,34,54],rims:[[-.5,-2.0,[255,214,140],.95,.75],[.1,-2.1,[255,206,130],.7,.5],[-.3,-1.0,[255,186,110],.5,.5]]})}
  V.g.restore();o.drawImage(V.c,0,0);{const q=pr(C,0,0,9.4);glow(o,q.x,q.y,q.s*2.7,[255,176,92],.42,q.s*.66)}JD.jalan(o,C,t,V.c);
  const s=jalanT(t),x=-NS-jalanT(TS+.7)+s+1.2,jl=1-sj(t,TS-.25,TS+.3);JD.tetangga(o,C,t,{x,z:5.0,s,d:1,jalan:jl,hadap:.75,bicara:ada(t,646.9,650.25,.1,.2),lt:sj(t,646.7,647.2),senter:1});
  // reflection of the walker in the wet road
  {const p=pr(C,x,0,5.0);o.save();o.globalAlpha=.20;o.beginPath();o.rect(0,p.y,W,H-p.y);o.clip();o.translate(0,2*p.y);o.scale(1,-1);JD.tetangga(o,C,t,{x,z:5.0,s,d:1,jalan:jl,hadap:.75,senter:0});o.restore()}
  JD.kunang2(o,C,t,16,[-7,7,2.4,10]);JD.rumput(o,C,t,.5,1.9);const p=pr(C,.1,1.6,JD.ZR-.6);return{x:p.x,y:p.y}}
// ---------- D: from our porch, over the shoulder; behind the neighbour the last windows go dark ----------
function bahu(o,t){const u=lin(t,648,651.6),C=goyang(lihat([lerp(-.10,.10,ease(u)),lerp(1.70,1.64,u),lerp(-1.85,-1.62,u)],[lerp(.50,.62,u),lerp(1.24,1.28,u),6],lerp(1240,1320,u)),t,.35),V=kanvas('jd44');V.g.save();
  JD.deret(V.g,{...C},t+0,{kita:0,bulan:1260});V.g.restore();o.drawImage(V.c,0,0);JD.jalan(o,C,t,V.c,{pantul:.5});D.pagar(o,C,-5,6.4,2.35,'#5c4674',.78,[.0,1.6]);{const q=pr(C,.6,0,2.0);glow(o,q.x,q.y,q.s*1.6,[255,176,92],.40,q.s*.34);}
  JD.tetangga(o,C,t,{x:1.02,z:3.25,s:0,d:-1,jalan:0,hadap:-.25,bicara:ada(t,646.9,650.2,.1,.2),lt:.75+.25*Math.sin(t*1.9),miring:.05,senter:1,sx:.5,sz:.7});
  JD.kunang2(o,C,t,12,[-4,5,1.2,7]);
  // post, eave and lamp of our porch frame the picture
  const e=pr(C,0,2.42,.1);o.fillStyle='#24122c';o.fillRect(0,-20,W,Math.max(0,e.y+20));o.fillStyle='rgba(255,196,120,.55)';o.fillRect(0,e.y-4,W,4);{const l=pr(C,.42,2.14,.45);JD.lampuBesar(o,l.x,l.y,l.s*1.05,t,.05,7)}
  const p=pr(C,-.62,0,-.30);siluet(o,p.x,p.y,p.s,h=>sosok(h,{br:.007*Math.sin(t*1.6),ht:.05+.02*Math.sin(t*.9),hx:.012,L:[[-.29,-1.02],[-.24,-.78]],R:[[.29,-1.02],[.24,-.78]]}),{c1:[84,42,50],c2:[44,20,38],rims:[[.40,-1.95,[255,214,140],1,.55],[.42,-1.3,[255,190,112],.95,.42],[0,-1.95,[255,206,130],.55,.4]],r:1.4,h:2.3});return{x:p.x,y:p.y}}
const S=[{a:0,f:A43.terakhir},{a:637.05,d:.5,f:lorong},{a:642.0,d:.55,f:lampu,p:T.kotak(q=>[q.x,q.y,q.w,q.h],.02),c:[255,206,140]},{a:644.45,d:.6,f:deret,p:T.iris(q=>q.x,q=>q.y),c:[255,214,150]},{a:648.4,d:.45,f:bahu}];
function gambar(o,t){return T.urut(o,t,S,'tr44')}
function frame(t,o){o.save();gambar(o,t);o.restore();bokeh(o,t,6,[[255,190,120],[170,170,255],[255,150,150]],.3,440,10,24,80);T.selesai(o,t,{b:.18,k:.3})}
module.exports={frame,gambar,bahu,deret,lampu};
