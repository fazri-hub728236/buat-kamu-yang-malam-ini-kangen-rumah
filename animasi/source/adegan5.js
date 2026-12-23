// Scene 5 (44.3-60): the rain slows, a small warm light opens a door; we walk through it into the rented room, which builds itself from light.
const I=require('./inti.js'),K=require('./kota.js'),A4=require('./adegan4.js'),R=require('./kos.js'),{L,D,sj,ej,lin,ada,kf,jalur,lihat,goyang,pose,tokoh,bayang,kedip,hujan,riakHujan,bokeh,sinar,bintang,kabur,akhiri,kanvas,amber,emas,waktu,susur,panjang,langkah}=I;
const {W,H,CX,CY,TAU,cl,lerp,sm,ease,mixc,rgb,pr,poly,glow,at,st,disc,sR}=L;
const DX=1.15,DZ=-16.2,PX=DX,PZ=-20.6,PW=.5,PH=2.12; // street = room + (DX,DZ); the door stands at PX,PZ
const REL=[...A4.REL.slice(-3,-1),[47,[.75,1.4,-24.5,.25,1.33,-21,1330]],[49.4,[.5,1.42,-24.7,.6,1.28,-20.8,1320]],[51.7,[.8,1.42,-23.9,1.02,1.26,-19,1290]],[53.0,[1.12,1.45,-22.0,1.13,1.27,-16.5,1230]],[53.95,[1.15,1.48,-20.6,1.05,1.26,-15,1180]],[55.15,[1.12,1.52,-20.0,.75,1.24,-14.6,1160]],[56.8,[.8,1.45,-19.5,.35,1.25,-14.4,1170]],[58,[.62,1.5,-18.4,.35,1.5,-13.9,1200]],[59.2,[.73,1.86,-16.6,.72,2.05,-13.6,1240]],[60,[.74,1.98,-15.85,.73,2.12,-13.6,1240]]];
const kamera=t=>{const v=jalur(t,REL);return goyang(lihat(v.slice(0,3),v.slice(3,6),v[6]),t,1)};
const diKamar=C=>({...C,x:C.x-DX,z:C.z-DZ});
// walk: street side, through the door, round the table to the bed (street coordinates)
const JLN=[[0,-21],[.75,-21.12],[1.12,-20.7],[1.18,-19.6],[1.42,-16.2],[1.46,-15.2],[1.2,-14.88],[-.2,-14.86]],PJ=panjang(JLN);
const MULAI=50.95,LAMA=6.25; // the walk starts as the door opens
const jarak=t=>{const u=cl((t-MULAI)/LAMA),e=.08,k=1/(1-e);return PJ*(u<e?k*u*u/(2*e):u>1-e?1-k*(1-u)**2/(2*e):k*(u-e/2))};
const RK={dinding:[52.2,53.6],lampu:[53.3,54.3],kasur:[53.5,54.9],jendela:[54,55.2],meja:[54.5,55.7],kipas:[55,56.1],jemuran:[55.4,56.5],rak:[55.7,56.8],pintu:[56,57.1],foto:[56.3,57.3],jam:[56.5,57.4],kucing:[57,58.1],barang:[57.1,58.3]};
const rakit=t=>n=>{const q=RK[n];return q?lin(t,q[0],q[1]):1};
const jarum=t=>{const u=lin(t,56.6,60),h=-6*(1-u)**2.6;return [7+h,((h*60)%60+60)%60,R.JM0(t)[2]]}; // six hours wind forward and stop at 19.00
function jalan(t){const s=jarak(t),[x,z,dx,dz]=susur(JLN,s),v=jarak(t+.05)-jarak(t-.05),k=cl(v/.09);return {x,z,dx,dz,k,ph:s/.66*Math.PI,s}}
function orangnya(g,C,t){const q=jalan(t),duduk=ej(t,57.05,57.95),br=.008*Math.sin(t*1.8),hg=sj(t,47.95,49.5);let P,o={mouth:lerp(-.55,.3,sj(t,50.2,51.4)),sad:t<48.9,blink:kedip(t),dim:lerp(.55,.05,hg),aura:lerp(.45,.36,hg),auraC:mixc([176,190,255],[255,232,206],hg*(1-sj(t,57,59))),sc:1};
  const px=pr(C,q.x,0,q.z);if(px.D<.6)return;
  if(q.k<.02&&t<51.6){const nk=sj(t,48.15,48.9);P=pose({neck:[0,-1.45-br],head:[.012*Math.sin(t*.6)+.03*nk,-1.665-br],ht:.1*(1-nk)+.03*nk,ex:.05*nk,rh:[.205,-.8+br],lh:[-.205,-.8+br]})}
  else if(duduk<=0){const samping=Math.abs(q.dx)>Math.abs(q.dz)*1.1;if(samping){const d=Math.sign(q.dx);P=L.walkP(q.ph,d,{Lk:.66});P.fd=d;if(d<0)P.lf=true;const m=1-q.k;for(const n of['rl','ll'])P[n]=P[n].map((v,i)=>lpP(v,[(n==='rl'?1:-1)*(i?.05:.035),i?-.02:-.4],m))}else{P=langkah(q.ph,q.k,{Lk:.66});o.back=q.dz>0;if(o.back){o.noheart=1;o.belakang=1}}}
  else P=duduk_(t,duduk);
  bayang(g,C,q.x,q.z,.32,.42*(1-duduk));tokoh(g,C,q.x,0,q.z,P,t,{...o,rims:[[1.4*(t<52.05?1:0),-1.3,amber,(o.belakang?.16:.75)*hg*(1-sj(t,54,57)),1.7],[-1.2,-1.8,[150,176,255],.35,1.2]],shade:o.belakang?[mixc([255,186,140],[120,130,225],sj(t,52.8,54.4)),lerp(.14,.08,sj(t,52.8,54.4))]:[[100,116,225],.09*(1-hg)]})}
const lpP=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k)];
// sitting on the edge of the bed, seen from the front. o: hands, head, lean
function duduk_(t,k=1,o={}){const br=.008*Math.sin(t*1.8),P=pose({hip:[0,lerp(-.8,-.53,k)],neck:[o.nx||0,lerp(-1.45,-1.17,k)-br+(o.ny||0)],head:[(o.nx||0)*1.25+(o.hx||0),lerp(-1.68,-1.385,k)-br*1.3+(o.ny||0)+(o.hy||0)],ht:o.ht||0,ex:o.ex||0,rl:[[.1,lerp(-.4,-.5,k)],[.09,-.02]],ll:[[-.1,lerp(-.4,-.5,k)],[-.09,-.02]],rh:o.rh||[.2,lerp(-.8,-.52,k)],lh:o.lh||[-.2,lerp(-.8,-.52,k)],rs:o.rs,ls:o.ls,ra:o.ra,la:o.la});
  // a hand close to the chest or the ear: the elbow hangs down instead of sticking out
  for(const[n,s]of[['ra',1],['la',-1]]){if(o[n])continue;const h=P[n][1],q=sm((.52-Math.hypot(h[0]-P.neck[0],h[1]-P.neck[1]))/.24),up=sm((P.neck[1]-.05-h[1])/.2);P[n]=[lpP(P[n][0],[P.neck[0]+s*lerp(.19,.27,up),P.neck[1]+lerp(.31,.17,up)],q),h]}return P}
function kamarnya(g,C2,t,orang){const rk=rakit(t),o={rakit:rk,jarum:jarum(t)};R.belakang(g,C2,t,o);orang&&orang();if(rk('kipas')>0)R.susun(g,C2,rk('kipas'),[2,.8,.6],t,g=>R.kipas(g,C2,2,.6,t),21);R.mejaKos(g,C2,t,o)}
const RAIN=[[40,1],[45.5,1],[48.4,.22],[60,.22]];
function frame(t,o){const C=kamera(t),C2=diKamar(C),dalam=C.z>PZ-.36,luarK=1-sm((C.z-PZ+2.3)/1.85),redup=1-.72*sj(t,51.5,52.1),buka=ej(t,50.42,51.35),bara=sj(t,47.85,48.6),q=jalan(t),lewat=q.z>PZ;
  const masuk=(g)=>{ // what is behind the door
    kamarnya(g,C2,t,()=>{if(lewat)orangnya(g,C,t)});
    const k=.9*(1-sj(t,52.1,54.4));if(k>0){g.save();g.globalAlpha=k*(1-.0*buka);const G=g.createRadialGradient(CX,CY+60,40,CX,CY,1150);G.addColorStop(0,'#e2a062');G.addColorStop(.35,'#bd7058');G.addColorStop(1,'#653852');g.fillStyle=G;g.fillRect(0,0,W,H);g.restore();if(lewat&&k>.15){g.save();g.globalAlpha=cl(k*1.4);orangnya(g,C,t);g.restore()}}
    for(let i=0;i<46;i++){const u=((t*(.05+.09*sR(i,701))+sR(i,702))%1),x=(sR(i,703)-.5)*6.4,z=lerp(-3.5,2.2,sR(i,704)),p=pr(C2,x+.2*Math.sin(t+i),.1+2.5*u,z);if(p.D<.5)continue;glow(g,p.x,p.y,p.s*.05,[255,220,150],.8*Math.sin(Math.PI*u)*sj(t,51,52.5)*(1-.75*sj(t,58,60)))}};
  if(!dalam){const tR=waktu(t,RAIN),sepi=1-sj(t,44.3,47.5),tipis=.94*ej(t,42.6,45.2);
    K.kota(o,C,t+20,{cermin:1,kereta:0});riakHujan(o,C,tR,.9,0,0,-22);hujan(o,tR,.8*(1-.35*sepi),{l:[0,1]});
    A4.lapisOrang(o,C,t,z=>z>PZ,5,Math.max(.02,sepi),tipis);
    // reflection of the door on the wet ground
    if(buka>0){const w=PW*sj(t,50.5,51.35);poly(o,C,[[PX-w,.004,PZ],[PX+w,.004,PZ],[PX+w*2.6+.3,.004,PZ-2.9],[PX-w*2.6-.3,.004,PZ-2.9]],rgb(emas,.2*buka));poly(o,C,[[PX-w,.004,PZ],[PX+w,.004,PZ],[PX+w*1.5,.004,PZ-2.2],[PX-w*1.5,.004,PZ-2.2]],rgb([255,226,170],.24*buka))}
    // door: a line of light draws itself, then the leaf opens
    const garis=ej(t,49.7,50.5),a0=pr(C,PX-PW,0,PZ),a1=pr(C,PX+PW,0,PZ),a2=pr(C,PX+PW,PH,PZ),a3=pr(C,PX-PW,PH,PZ);
    if(garis>0){if(buka>0){const V=kanvas('pintuC');masuk(V.g);o.save();const m=lerp(0,1,sj(t,50.5,51.35)),xm=(a0.x+a1.x)/2,xa=lerp(xm,a0.x,m),xb=lerp(xm,a1.x,m);o.beginPath();o.moveTo(xa,a0.y);o.lineTo(xb,a1.y);o.lineTo(xb,a2.y);o.lineTo(xa,a3.y);o.clip();o.drawImage(V.c,0,0);o.restore()}
      const pt=[a0,a3,a2,a1],seg=[];let Lg=0;for(let i=0;i<3;i++){const d=Math.hypot(pt[i+1].x-pt[i].x,pt[i+1].y-pt[i].y);seg.push(d);Lg+=d}for(const s of[0,1]){let r=Lg*.5*garis;const A=s?pt.slice().reverse():pt,G=s?seg.slice().reverse():seg;const Q=[A[0]];for(let i=0;i<3&&r>0;i++){const u=Math.min(1,r/G[i]);Q.push({x:lerp(A[i].x,A[i+1].x,u),y:lerp(A[i].y,A[i+1].y,u)});r-=G[i]}for(const[w,a]of[[Math.min(a0.s,430)*.06,.2],[Math.min(a0.s,430)*.026,.5],[Math.min(a0.s,430)*.011,1]]){o.save();o.globalCompositeOperation='lighter';o.strokeStyle=rgb([255,224,160],a);o.lineWidth=w;o.lineCap=o.lineJoin='round';o.beginPath();Q.forEach((v,i)=>o[i?'lineTo':'moveTo'](v.x,v.y));o.stroke();o.restore()}const e=Q[Q.length-1];bintang(o,e.x,e.y,a0.s*.13,[255,232,180],garis<1?1:0,t)}
      const mx=(a0.x+a1.x)/2,my=(a0.y+a2.y)/2;glow(o,mx,my,a0.s*2.6,[255,180,104],.3*buka*luarK*redup);for(let i=0;i<9;i++)sinar(o,mx,my,-Math.PI/2+(i-4)*.36+.05*Math.sin(t*.7+i),a0.s*3.4,a0.s*.1,a0.s*.34,[255,206,140],.1*buka*luarK*redup*(.7+.3*Math.sin(t*1.3+i*2)))}
    // the ember that starts it all
    if(bara>0&&garis<1){const y=1.0+.05*Math.sin(t*2.2)-.95*ej(t,49.15,49.75),x=lerp(.62,PX-PW*0,ej(t,49.05,49.7)),p=pr(C,x+.04*Math.sin(t*1.7),y,PZ-.1),pu=1+.25*Math.sin(t*5)*ada(t,49.05,49.65,.1,.2),a=bara*(1-sj(t,49.8,50.05));glow(o,p.x,p.y,p.s*.95*pu,amber,.6*a);glow(o,p.x,p.y,p.s*.26*pu,[255,236,190],a);disc(o,rgb([255,250,230],a),p.x,p.y,p.s*.03*pu);for(let i=0;i<14;i++){const u=(t*.6+i/14)%1,an=i*2.4+t*1.5;glow(o,p.x+p.s*.3*u*Math.cos(an),p.y+p.s*.3*u*Math.sin(an)-p.s*.2*u,p.s*.035,[255,214,140],.9*(1-u)*a)}}
    if(!lewat){const p=pr(C,q.x,0,q.z);if(p.D>1&&t<51.6){o.save();o.globalAlpha=.32;o.translate(0,2*p.y);o.scale(1,-1);o.beginPath();o.rect(0,0,W,p.y);o.clip();orangnya(o,C,t);o.restore();glow(o,p.x,p.y,p.s*2.1,[170,186,255],.34*(1-sj(t,49.2,51.2)),p.s*.5)}orangnya(o,C,t)}
    // sparks, leaves of light drifting out of the door over the street
    if(buka>0)for(let i=0;i<60;i++){const u=((t*(.16+.2*sR(i,711))+sR(i,712))%1),x=PX+(sR(i,713)-.5)*(1+5*u),z=PZ-3.6*u*sR(i,714),y=.1+2.4*sR(i,715)+.6*u,p=pr(C,x,y,z);if(p.D<.6)continue;glow(o,p.x,p.y,p.s*(.025+.03*sR(i,716)),[255,216,140],Math.sin(Math.PI*u)*.95*buka*luarK)}
    A4.lapisOrang(o,C,t,z=>z<=PZ-.4&&z>C.z+1.2,9,Math.max(.02,sepi),tipis);
    hujan(o,tR,.8*(1-.3*sepi)*luarK,{l:[2]});hujan(o,tR,.8*luarK,{l:[3]});
    bokeh(o,t,14,[[255,110,180],[130,170,255],amber],.7*luarK,5,14)}
  else{masuk(o);const a=sj(t,53.65,54.2)*(1-sj(t,54.2,55.4));if(a>0)glow(o,CX,CY,1500,[255,190,130],.14*a)}
  I.debu(o,t,40,mixc([170,190,255],[255,220,160],sj(t,50.4,52)*(1-.6*sj(t,57,60))),.5);
  I.rias(o,[255,170,90],.12*sj(t,50.6,52.6)*(1-sj(t,55,59)));akhiri(o,t,{b:lerp(.5,.42,sj(t,53,56)),v:.55})}
module.exports={frame,kamera,duduk_,DX,DZ,lpP};
