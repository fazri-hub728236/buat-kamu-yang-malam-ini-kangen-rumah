// Scene 13 (180-198.8): the porch lamp shrinks into the bulb of the shared kitchen. 21.00. A stomach growls, a cupboard opens, an egg remembers home.
const I=require('./inti.js'),A=require('./alat2.js'),K=require('./dapur.js'),R=require('./kos.js'),M=require('./makan.js'),B=require('./serangga.js'),{L,D,sj,ej,lin,ada,kf,jalur,lihat,goyang,bokeh,sinar,bintang,kabur,kaburKan,akhiri,kanvas,amber,emas}=I;
const {W,H,CX,CY,TAU,cl,lerp,sm,ease,mixc,rgb,pr,poly,wall,floorY,glow,at,st,disc,sR,rrct}=L;
const BUNYI=182.9,BUKA=186.98,PT=186.3,TL=193.2;
const REL=[[180,[-.1,2.12,-1.25,-.18,2.16,1.5,1300]],[181.4,[-.12,2.08,-1.45,-.24,2.08,1.6,1280]],[182.5,[-.05,1.66,-1.75,-.28,1.42,1.3,1270]],[184,[.1,1.42,-1.15,-.2,1.3,1.28,1290]],[185.4,[.45,1.5,-1.5,.12,1.32,1.3,1260]],[187,[.75,1.55,-1.7,.2,1.32,1.3,1250]]];
const kamera=t=>{const v=jalur(t,REL);return goyang(lihat(v.slice(0,3),v.slice(3,6),v[6]),t,.8)};
const WM=t=>.55+.45*(1-sj(t,180,183));
function awal(o,t){const C=kamera(t),wm=WM(t),u=t-BUNYI,g1=ada(t,BUNYI,184.2,.05,.7),gl=Math.sin(u*21)*g1,ingat=sj(t,183.35,184.2)*(1-sj(t,186.2,187));
  K.belakang(o,C,t,{warm:wm,jarum:K.jarum(t),lihat:sj(t,183.05,183.35)});
  const tg=sj(t,183.3,183.9),P=K.berdiri(t,{lh:[lerp(-.2,-.07,tg),lerp(-.82,-1.0+.012*Math.sin(t*9)*tg,tg)],rh:[.2,-.82],ex:kf(t,[[182,0],[183.2,-.0],[183.8,.035],[185,.045],[186,.0]]),ht:.09*sj(t,183.8,184.6)*(1-sj(t,185.6,186.3)),ny:.012*gl});
  const p=K.koki(o,C,t,P,{warm:wm,sx:1+.055*gl,sy:1-.03*gl,mouth:kf(t,[[182.8,-.1],[183,-.55],[184,-.35],[185,.25],[186.3,.1]]),sad:t<184.6,dim:.35});
  // the growl: soft rings run out of the belly and shake the mugs
  const q=pr(C,K.TK.x,1.0,K.TK.z-.1);for(let i=0;i<5;i++){const v=(u-i*.17)/.95;if(v<=0||v>=1)continue;const r=q.s*(.08+.62*v);o.save();o.globalCompositeOperation='lighter';o.strokeStyle=rgb([255,200,150],.65*(1-v));o.lineWidth=q.s*.018*(1-v)+1;o.beginPath();for(let k=0;k<=60;k++){const a=k/60*TAU,rr=r*(1+.07*Math.sin(a*7+t*16));o[k?'lineTo':'moveTo'](q.x+rr*Math.cos(a),q.y+rr*.8*Math.sin(a))}o.stroke();o.restore()}
  K.meja(o,C,t,{warm:wm});K.bohlam(o,C,t,wm*1.1,1.2);if(t>181.4)K.depan(o,t,C)}
// from inside the dark cupboard. Depth: shelf front z=-.2 (doors), camera z=-1.7
const LW=.98,LY=1.12,LH=.98,LZ=-.25;
const RL=[[186.3,[.06,1.62,-2.02,.0,1.5,0,1130]],[187.9,[-.26,1.7,-1.78,-.2,1.61,0,1150]],[189.4,[-.27,1.66,-1.68,-.16,1.52,0,1170]],[190.8,[-.1,1.53,-1.58,-.0,1.37,0,1230]],[192,[.12,1.42,-1.34,.2,1.27,-.5,1330]],[193.4,[.24,1.36,-1.2,.3,1.24,-.6,1450]],[195,[.27,1.34,-1.14,.31,1.235,-.62,1700]]];
const LAB=[-.71,.3,-.62],PJ=[[187.5,-.6],[188.35,.55],[188.95,.55],[189.8,1.75],[190.6,1.75],[191.4,2.6]]; // spider: x, length of its thread, z; when it climbs
const NS=[-.42,-.62],TR=[.32,-.62]; // bowl, egg on the shelf
function lemari(o,t,tanpaTelur){const v=jalur(t,RL),C=goyang(lihat(v.slice(0,3),v.slice(3,6),v[6]),t,.55),b=ej(t,BUKA-.02,BUKA+1.05),wm=.75;
  K.belakang(o,C,t,{warm:wm,jarum:K.jarum(t),lemari:0});K.bohlam(o,C,t,wm);
  const cari=sj(t,187.3,188.2),lt=sj(t,190.4,191.1),jl=sj(t,192.6,193.6),P=K.berdiri(t,{ra:[[.27,-1.13],[lerp(.5,lerp(.42,.36,lt),cari),lerp(-1.3,lerp(-1.2,-1.12,lt),cari)]],la:[[-.27,-1.13],[lerp(-.5,-.4,cari),lerp(-1.3,-1.18,cari)]],nx:.03*Math.sin(t*.8),hy:.03,ex:kf(t,[[187.2,0],[188.4,-.05],[190,-.05],[190.8,.05],[193,.05]]),ht:kf(t,[[187.2,0],[188.6,-.07],[190.2,-.06],[191,.08],[193,.05]])});
  K.koki(o,C,t,P,{x:0,z:.42,warm:.25,mouth:kf(t,[[186.8,-.1],[188.6,.1],[190.2,.15],[191.2,.75],[193,.8]]),blink:ada(t,188.0,188.15,.08,.08),dim:kf(t,[[187,.45],[191,.1],[193,.05]]),rims:[[0,-1.0,[255,206,140],.5*b,1.0]]});
  // the doors swing away from us
  for(const s of[-1,1]){const a=b*1.95,hx=s*LW,ex=hx-s*LW*Math.cos(a),ez=LZ+LW*Math.sin(a);poly(o,C,[[hx,LY,LZ],[ex,LY,ez],[ex,LY+LH,ez],[hx,LY+LH,LZ]],rgb(mixc([26,20,52],[120,84,130],b)));for(const y of[LY+.12]){const f=k=>[lerp(hx,ex,k),0,lerp(LZ,ez,k)],p=f(.14),q=f(.86);poly(o,C,[[p[0],y,p[2]-.004],[q[0],y,q[2]-.004],[q[0],y+LH-.24,q[2]-.004],[p[0],y+LH-.24,p[2]-.004]],rgb(mixc([32,25,60],[140,100,146],b)))}}
  // cupboard walls, shelf and roof around the lens
  const dk=c=>rgb(mixc([12,9,30],c,.25+.75*b)),fl=C.z-.1;const zz=Math.max(C.z+.28,-1.9);poly(o,C,[[-LW,LY,zz],[LW,LY,zz],[LW,LY,LZ],[-LW,LY,LZ]],dk([112,72,104]));for(let i=0;i<7;i++)poly(o,C,[[-LW+i*.28+.1,LY+.002,zz],[-LW+i*.28+.112,LY+.002,zz],[-LW+i*.28+.112,LY+.002,LZ],[-LW+i*.28+.1,LY+.002,LZ]],'rgba(255,200,170,.12)');for(const s of[-1,1])poly(o,C,[[s*LW,LY-.3,zz],[s*LW,LY-.3,LZ],[s*LW,LY+LH+.6,LZ],[s*LW,LY+LH+.6,zz]],dk([70,46,84]));poly(o,C,[[-LW,LY+LH,zz],[LW,LY+LH,zz],[LW,LY+LH,LZ],[-LW,LY+LH,LZ]],dk([52,34,70]));wall(o,C,-LW,LW,LY-.05,LY,LZ,dk([150,96,120]));
  // seam of light before and while opening
  const s0=pr(C,0,LY,LZ),s1=pr(C,0,LY+LH,LZ);if(b<.5){const k=sj(t,186.35,186.9)*(1-b*2);o.save();o.globalCompositeOperation='lighter';for(const[w,a]of[[26,.16],[8,.4],[2.5,.9]]){o.strokeStyle=rgb([255,206,140],a*k);o.lineWidth=w;o.beginPath();o.moveTo(s0.x,s0.y);o.lineTo(s1.x,s1.y);o.stroke()}o.restore()}
  // shafts of light into the dark, with dust
  if(b>0)for(let i=0;i<7;i++)sinar(o,s1.x+(i-3)*130*b,s1.y-60,Math.PI/2+(i-3)*.11+.03*Math.sin(t*.6+i),900,30*b,150*b,[255,206,146],.024*b*(.7+.3*Math.sin(t*1.1+i*2)));
  // almost empty: three jars, a cobweb, an ant with one grain of rice
  for(const[x,z,c,h]of[[-.84,-.5,'#7a6ab0',.24],[.9,-.42,'#8a5a90',.3],[-.78,-.36,'#5a6ab8',.18]])at(o,C,x,LY,z,g=>{disc(g,'rgba(5,4,20,.5)',0,0,.1,.02);rrct(g,`rgba(170,176,240,${.12+.2*b})`,-.08,-h,.16,h,.03);rrct(g,rgb(mixc([20,14,40],L.hex(c),.3+.6*b)),-.085,-h-.045,.17,.05,.015)});
  // the corner web trembles when the door opens; its owner climbs a little, stops, sways
  const gt=ada(t,BUKA,188.1,.06,1.1);at(o,C,-LW+.012,LY+LH-.012,LAB[2],g=>{g.scale(1.12,1.12);B.jaringPojok(g,t,{a:.3+.7*b,getar:gt,sk:1.05})});
  at(o,C,LAB[0],LY+LH-.012,LAB[2],g=>{const P=B.panjat(t,PJ),s=.0265,y=LAB[1]-P.naik*s;g.rotate(.05*Math.sin(t*1.25)*Math.exp(-.12*(t-187))+.02*Math.sin(t*2.1)+.05*gt*Math.sin(t*17));disc(g,'rgba(6,4,20,.0)',0,0,.01);g.translate(0,y);B.labaLaba(g,s,t,{ph:P.ph,jalan:1,tali:y/s,gelap:.75*(1-b)})});
  // three ants in a line; the first one carries a grain of rice in its jaws
  for(const[i,s]of[[2,.039],[1,.041],[0,.048]]){const d=.0265*Math.max(0,t-186.5)+(i?.004*Math.sin(t*.9+i*2):0),x=-.075+d-i*.078,z=-.555+.012*Math.sin(x*22)+.006*i;at(o,C,x,LY,z,g=>B.semut(g,s,t+i*1.7,d/s+i*.37,{beras:i===0,angguk:Math.sin(t*2+i)}))}
  // treasures
  const tn=sj(t,188.5,189.3)*(1-.55*sj(t,190.5,191.3)),tt=sj(t,190.6,191.2);for(const[q,k,r]of[[NS,tn,.34],[TR,tt,.24]]){const p=pr(C,q[0],LY+.12,q[1]);if(p.D<.35)continue;sinar(o,p.x,p.y-p.s*1.1,Math.PI/2,p.s*1.25,p.s*.05,p.s*r,[255,222,150],.17*k*b);glow(o,p.x,p.y,p.s*r*1.3,[255,196,110],.17*k*b);for(let i=0;i<9;i++){const u=(t*.4+i/9)%1,a=i*2.4+t*.6;bintang(o,p.x+p.s*r*1.1*Math.cos(a),p.y-p.s*.3*u-p.s*.02,p.s*.022*(1-u)+2,emas,.9*k*Math.sin(Math.PI*u),t+i)}}
  at(o,C,NS[0],LY,NS[1],g=>K.mangkukNasi(g,.2,t));const gol=.18*Math.sin((t-190.7)*7)*Math.exp(-Math.max(0,t-190.7)*1.6)*(t>190.7?1:0);
  if(!tanpaTelur)at(o,C,TR[0]+gol*.1,LY,TR[1],g=>{disc(g,'rgba(5,4,20,.45)',0,0,.09,.02);g.rotate(gol);g.scale(.083,.083);K.telur(g,1,t)});
  if(b<1){const d=1-sj(t,186.95,187.6);if(d>0){o.fillStyle=`rgba(7,5,20,${.0*d})`;o.fillRect(0,0,W,H)}}
  I.debu(o,t,44,[255,214,150],.6*b);return C}
// the family kitchen that lives on the shell
const DK=t=>goyang(lihat([2.0+.12*Math.sin(t*.4),1.55,-3.3+.12*(t-193)],[1.86,1.3,1.5],820),t,.5);
function rumahDiTelur(g,t){const C=DK(t);M.ruangMakan(g,C,t,{});M.keluarga(g,C,t,{});M.mejaPanjang(g,C,t,{x0:M.XB,x1:4.35});M.hidangan(g,C,t,{uap:t});M.pemanggil(g,C,t,{x:3.55,z:-.5,L:[[-.3,-1.05],[-.42,-.9+.04*Math.sin(t*2.4)]],R:[[.32,-1.02],[.36,-.86]],ht:.06})}
function telurBesar(o,t){const k=ej(t,194.6,196.2),z=lerp(1,1.12,sj(t,196,198.8)),bg=kanvas('lem13'),LC=lemari(bg.g,t,1),q0=pr(LC,TR[0],LY,TR[1]),r0=q0.s*.083;kaburKan(o,bg.c,lerp(.2,15,k),1);const r=lerp(r0,372*z,k),x=lerp(q0.x,CX+20+8*Math.sin(t*.7),k),y=lerp(q0.y-1.02*r0,520+6*Math.sin(t*.9),k);
  glow(o,x,y,r*2.0,[255,180,104],lerp(.2,.5,k));if(k<1){o.fillStyle=`rgba(5,4,20,${.45*(1-k)})`;o.beginPath();o.ellipse(x,y+r*1.02,r*1.08,r*.24,0,0,TAU);o.fill()}
  const hd=ej(t,194.75,195.75); // two white hands hold it like something precious
  for(const s of[-1,1]){o.lineCap='round';const up=hd;if(up<=0)continue;const q=(1-up)*900;o.strokeStyle='#cdd4f6';o.lineWidth=r*.5;o.beginPath();o.moveTo(x+s*(r*2.3+q*.5),H+200+q);o.quadraticCurveTo(x+s*(r*1.7+q*.4),y+r*1.5+q,x+s*(r*1.02+q*.3),y+r*.75+q);o.stroke();disc(o,'#dfe5fb',x+s*(r*1.06+q*.3),y+r*.47+q,r*.3,r*.52,s*-.12)}
  const V=kanvas('rmh13');rumahDiTelur(V.g,t);const w=sj(t,195.2,197.2);o.save();o.translate(x,y+r*1.02);o.scale(r,r);K.telur(o,1,t,0,g=>{g.save();g.globalAlpha*=.94*w;g.scale(1/r,1/r);A.gembung(g,V.c,0,-r*1.08,r*1.03,r*1.24,{sx:260,sw:1400,sy:60,sh:1000});g.restore();const G=g.createRadialGradient(-.25,-1.35,.3,0,-1,1.35);G.addColorStop(0,'rgba(255,226,170,0)');G.addColorStop(.62,`rgba(255,190,130,${.1+.1*w})`);G.addColorStop(1,'rgba(110,40,70,.72)');g.fillStyle=G;g.fillRect(-2,-3,4,4)});o.restore();
  if(hd>0)for(const s of[-1,1])for(let i=0;i<4;i++){const q=(1-hd)*900,yy=y+r*(.1+i*.235)+q,gx=x+s*(r*(1.02-.05*i)+q*.3);o.strokeStyle=i%2?'#eef1ff':'#f7f8ff';o.lineWidth=r*.205;o.lineCap='round';o.beginPath();o.moveTo(gx+s*r*.16,yy+r*.03);o.quadraticCurveTo(gx+s*r*.02,yy-r*.05,gx-s*r*[.2,.27,.25,.17][i],yy+r*.02);o.stroke()}
  sinar(o,x,y,-Math.PI/2+.12*Math.sin(t*.5),1000,r*.5,r*1.5,[255,206,140],.12*w);for(let i=0;i<46;i++){const u=(t*(.14+.12*sR(i,2041))+sR(i,2042))%1,a=i*2.4;glow(o,x+r*(1.05+1.5*u)*Math.cos(a+t*.12),y+r*(1.2+1.0*u)*Math.sin(a+t*.12)-90*u,7+16*sR(i,2043),[255,222,150],.8*w*Math.sin(Math.PI*u))}return{x,y,r}}
function frame(t,o){
  if(t<PT+.05){awal(o,t);const u=lin(t,180,181.25);if(u<1){const C=kamera(t),p=pr(C,...K.BOH),e=1-Math.pow(1-u,2.6),r=lerp(1240,p.s*.07,e),V=kanvas('lampu12');require('./adegan12.js').frame(t,V.g);A.lubang(o,V.c,A.bulat(lerp(CX,p.x,e),lerp(CY,p.y,e),r),sm(u*6)*(1-sm((u-.75)/.25)),[255,220,150]);glow(o,lerp(CX,p.x,e),lerp(CY,p.y,e),r*1.6,[255,196,112],.55*(1-sm((u-.6)/.4))*sj(t,180,180.7))}
    // the cupboard doors close the view: we slide behind them
    const s=ej(t,185.75,PT);if(s>0){o.fillStyle='#0c091e';const w=CX*s;o.fillRect(0,0,w,H);o.fillRect(W-w,0,w+1,H);for(const x of[w,W-w]){const G=o.createLinearGradient(x-60,0,x+60,0);G.addColorStop(0,'rgba(12,9,30,.0)');G.addColorStop(.5,'rgba(255,196,130,.5)');G.addColorStop(1,'rgba(12,9,30,0)');o.fillStyle=G;o.fillRect(x-60,0,120,H)}}}
  else if(t<194.6){lemari(o,t);const a=1-sm(lin(t,186.33,186.95));if(a>0){o.save();o.globalAlpha=a;o.fillStyle='#0c091e';o.fillRect(0,0,W,H);const G=o.createLinearGradient(CX-60,0,CX+60,0);G.addColorStop(0,'rgba(255,196,130,0)');G.addColorStop(.5,'rgba(255,196,130,.75)');G.addColorStop(1,'rgba(255,196,130,0)');o.fillStyle=G;o.fillRect(CX-60,0,120,H);o.restore()}}else telurBesar(o,t);
  const q=sj(t,180,180.7);if(q>0){I.debu(o,t,40,[255,214,160],.4*q);bokeh(o,t,7,[[255,190,120],[130,150,255],[255,130,180]],.2*q,17,10,22,74);akhiri(o,t,{b:.17*q,v:.55*q,vc:[7,5,24]});I.kontras(o,.34*q)}}
module.exports={frame,telurBesar,kamera};
