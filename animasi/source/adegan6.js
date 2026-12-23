// Scene 6 (60-79.3): 19.00. The phone calls, the water trembles; a face is wiped, a voice is practised in a dark window.
const I=require('./inti.js'),R=require('./kos.js'),{L,D,sj,ej,lin,ada,kf,jalur,lihat,goyang,pose,siku,tokoh,bayang,kedip,bokeh,sinar,bintang,kabur,kaburKan,akhiri,kanvas,amber,emas}=I,{duduk_,lpP}=require('./adegan5.js');
const {W,H,CX,CY,TAU,cl,lerp,sm,ease,mixc,rgb,pr,poly,glow,at,st,disc,sR,rrct,wall}=L,{TK,MJ,ZB}=R;
const NYALA=61.38,GETAR=61.4,JEDA=1.3,ANGKAT=78.7,AMBIL=76.75;
const REL=[[60,[-.41,1.98,.35,-.42,2.12,2.6,1240]],[60.55,[-1.75,1.42,-.5,-1.9,1.0,1.0,1240]],[60.95,[-2.0,1.02,-.32,-2.05,.87,.72,1380]],[61.5,[-1.75,.98,-.4,-1.66,.89,.6,1380]],[63.6,[-1.62,.97,-.3,-1.6,.9,.6,1360]],[64.8,[-1.2,1.1,-.62,-1.42,1.02,1.0,1290]],[66.4,[-1.0,1.24,-.42,-1.33,1.15,1.34,1290]],[68.2,[-1.18,1.3,-.12,-1.34,1.22,1.34,1300]],[69.5,[-1.32,1.36,-.3,-1.42,1.3,1.6,1260]],[71.2,[-1.3,1.44,.02,-1.62,1.46,2.3,1230]],[73.4,[-1.4,1.47,.22,-1.62,1.48,2.3,1260]],[75,[-1.28,1.42,-.18,-1.48,1.32,1.9,1230]],[76.6,[-1.22,1.3,-.5,-1.34,1.12,1.34,1250]],[78.4,[-1.33,1.28,-.12,-1.35,1.14,1.34,1300]],[79.3,[-1.35,1.2,.22,-1.35,1.06,1.34,1320]]];
const kamera=t=>{const v=jalur(t,REL);return goyang(lihat(v.slice(0,3),v.slice(3,6),v[6]),t,.8)};
// three buzzes (61.4, 62.7, 64.0), .75 s each; after that the screen keeps glowing without a sound
const getar=t=>{if(t<GETAR||t>GETAR+3*JEDA)return 0;const u=(t-GETAR)%JEDA;return sm(u/.06)*(1-sm((u-.66)/.14))};
const nyala=t=>t<NYALA?0:sj(t,NYALA,NYALA+.3)*(.78+.22*Math.cos((t-NYALA)*TAU/JEDA));
const HALO=[[71.7,72.12],[73.22,73.72]],bicara=t=>HALO.reduce((a,[p,q])=>Math.max(a,ada(t,p,q-.08,.07,.12)*(.62+.38*Math.sin((t-p)*19))),0);
const keJendela=t=>ej(t,69.55,70.55)*(1-ej(t,74.75,75.75));
const hpMeja=C=>{const p=pr(C,-1.42,R.MJ.y,.5),w=p.s*.125;return {x:p.x,y:p.y-w*.985,w}};
function aktor(t,C=kamera(t)){const w=keJendela(t),x=lerp(TK.x,-1.04,w),z=lerp(TK.z,1.78,w),gem=.0035*Math.sin(t*41)*ada(t,65.4,67.2,.3,.2);
  const raih=ada(t,65.55,66.75,.65,.5)*(1-.45*ada(t,66.0,66.35,.18,.18)),usap=ada(t,67.55,68.55,.22,.35),us=Math.sin((t-67.6)*7.5),ambil=ej(t,76.35,76.8),naik=ej(t,AMBIL,77.7),geser=sj(t,78.42,78.7),nafas=ada(t,77.9,78.6,.35,.4)+ada(t,70.7,71.4,.35,.3)*.8;
  let rh=[.2,-.52],lh=[-.2,-.52];rh=lpP(rh,[.02+gem,-.86+gem],raih);rh=lpP(rh,[.02+.085*us*usap,-1.37+.02*Math.cos((t-67.6)*7.5)],usap);
  if(ambil>0){const h=hpMeja(C),b=pr(C,x,0,z);rh=lpP(rh,[(h.x-b.x)/b.s+.035,(h.y+h.w*.25-b.y)/b.s],ambil)}rh=lpP(rh,[.035,-.98],naik);lh=lpP(lh,[-.03+.07*geser,-.95-.02*geser],ej(t,77.3,78)*1);
  if(w>.02)lh=lpP(lh,[-.05,-.97],w);
  const P=duduk_(t,1,{rh,lh,rs:-1,ls:1,ny:-.03*nafas-.05*w,nx:-.03*w,hx:-.02*w-.0*usap,hy:.012*usap,ht:-.06*w+.05*usap*us+.05*raih-.03*sj(t,76,77.6),ex:-.05*w+(1-w)*(-.012*sj(t,62.2,63)*(1-sj(t,67.2,67.6)))});
  return {P,x,z,w,usap,naik,raih}}
function frame(t,o){const C=kamera(t),A=aktor(t),ny=nyala(t),gt=getar(t),diTangan=t>=AMBIL?1:0,pind=ej(t,AMBIL,AMBIL+.6),wm=ny*(.36+.1*gt),px=lerp(-1.42,A.x,pind);
  const halo=bicara(t),senyumK=sj(t,70.9,71.6)*(1-sj(t,74.6,75.1)),muka=t<69.3?-.55:t<75?-.72:lerp(-.72,.42,sj(t,75.4,77.4));
  // reflection in the dark window: the same person, but smiling
  const bayangan=(g,C)=>{const a=A.w*.92;if(a<=.02)return;g.save();g.globalAlpha=a;const Q=duduk_(t,1,{rh:[.05,-.97],lh:[-.2,-.52],rs:-1,ls:1,ny:-.05*A.w,ex:.03,ht:.04});tokoh(g,C,-1.64,.0,ZB+.12,Q,t,{sc:1.16,mouth:lerp(-.3,1,senyumK),talk:halo,blink:0,dim:.45,aura:.2,shade:[[84,108,228],.22],rims:[[-1,-1.8,[160,190,255],.4,1.2]]});g.restore();
    const f=Math.max(ada(t,71.85,72.6,.25,1.6),ada(t,73.4,74.2,.25,1.2));if(f>0){const p=pr(C,-1.5,1.46,ZB);kabur(g,7,g=>{g.fillStyle=`rgba(206,220,255,${.42*f})`;g.beginPath();g.ellipse(p.x,p.y,p.s*.13*(.6+.4*f),p.s*.09*(.6+.4*f),0,0,TAU);g.fill()})}};
  const op={warm:wm,wp:[px,lerp(.92,.98,pind),lerp(.6,1.1,pind)],bayangan,tt:t};
  R.belakang(o,C,t,op);
  // light rings of the ringing phone travel over walls and ceiling
  const pp=pr(C,px,lerp(.9,1,pind),lerp(.5,1.2,pind));if(ny>0)for(let k=0;k<4;k++){const u=((t-GETAR)/(2*JEDA)+k/4)%1;if(t<GETAR)break;const r=pp.s*(.2+2.4*u);o.save();o.globalCompositeOperation='lighter';o.strokeStyle=rgb([255,196,130],.2*(1-u)*ny*(1-sj(t,ANGKAT-.2,ANGKAT)));o.lineWidth=pp.s*.03*(1-u)+2;o.beginPath();o.ellipse(pp.x,pp.y,r,r*.8,0,0,TAU);o.stroke();o.restore()}
  // main character
  tokoh(o,C,A.x,0,A.z,A.P,t,{mouth:halo>.05?muka*.4:muka,talk:halo,sad:t<78.3,blink:Math.max(kedip(t),A.usap*.95,ada(t,65.0,65.25,.1,.12)),dim:lerp(.5,.3,ny)+.12*A.w,aura:.3,auraC:mixc([176,190,255],[255,206,160],ny*.8),tears:ada(t,66.4,68.3,.8,.35)*.7,rims:[[.0,-.7,[255,176,110],.75*ny*(1-.75*A.w),1.15],[-1.0,-1.7,[140,168,255],.34,1.2]],shade:[[100,116,225],.12],hati:.1*ny*(1-sj(t,78.5,78.9)),lagi:A.usap>.05?h=>{const q=A.P.ra;for(const[w,c]of[[.082,'rgba(150,146,208,.55)'],[.052,'#fbfbff']]){st(h,w,c,[q[0],q[1]]);disc(h,c,...q[1],w*.86)}}:null});
  if(A.usap>.3){const p=pr(C,A.x+.05,1.38,A.z);for(let i=0;i<6;i++){const u=lin(t,67.8+i*.06,68.4+i*.06);if(u>0&&u<1)disc(o,rgb([200,222,255],.9*(1-u)),p.x+p.s*(.08+.2*u)*(i%2?1:-.6),p.y+p.s*(-.02+.35*u*u-.05*i*u),p.s*.008,p.s*.012)}}
  // rack focus: first the phone, then the face
  const fokus=ada(t,61.2,63.7,.4,.8);if(fokus>.02)kaburKan(o,o.canvas,7.5*fokus,1);
  R.kipas(o,C,2,.6,t);
  const meja=g=>{R.mejaKos(g,C,t,{warm:wm,nyala:ny,getar:gt,hp:diTangan>.5?0:1,kunci:sj(t,60,60.6)})},bl=6*ada(t,64.4,76.05,.7,.6)*(1-.0*A.w);if(bl>.4){const V=kanvas('mejaB');meja(V.g);kaburKan(o,V.c,bl,1)}else meja(o);
  // phone held in the hand: we see its back, its light falls on the face
  const lengan=()=>{if(t>AMBIL-.4&&pind<1)at(o,C,A.x,0,A.z,h=>{h.globalAlpha*=sj(t,AMBIL-.4,AMBIL-.2)*(1-sj(pind,.55,1));st(h,.052,'#fdf1e2',[A.P.ra[0],A.P.ra[1]]);disc(h,'#fdf4ea',...A.P.ra[1],.036)})};if(diTangan<.5)lengan();
  if(diTangan>.5){const h=A.P.ra[1],p0=pr(C,A.x+h[0]-.03,-h[1],A.z-.12),m0=hpMeja(kamera(AMBIL)),fl=Math.cos(Math.PI*ej(t,AMBIL+.1,AMBIL+.62)),p={x:lerp(m0.x,p0.x,pind),s:lerp(m0.w/.125,p0.s,pind)},w=p.s*.125,ry=lerp(m0.y,p0.y-p0.s*.07,pind),g=o;if(fl<=0)lengan();glow(g,p.x,ry-w*.6,p.s*.62,[255,180,116],.34*ny*(1-.5*sj(t,ANGKAT,79.3)));g.save();g.translate(p.x+gt*.003*p.s*Math.sin(t*95),ry);g.rotate(-.07*pind);g.scale(Math.max(.07,Math.abs(fl)),1);if(fl>0)L.ponsel(g,0,0,w,-.03*(1-pind),1,(g,w,h)=>R.layarPanggil(g,w,h,t));else{rrct(g,'#1b2054',-w/2,-w*.98,w,w*1.96,w*.14);rrct(g,'#2b3278',-w*.46,-w*.94,w*.92,w*1.88,w*.12);rrct(g,'#1b2054',-w*.38,-w*.84,w*.34,w*.5,w*.1);for(const y of[-.7,-.5])disc(g,'#6f7cc8',-w*.21,w*y,w*.075);g.strokeStyle=rgb([255,206,150],.9*ny);g.lineWidth=w*.035;g.beginPath();g.roundRect(-w/2,-w*.98,w,w*1.96,w*.14);g.stroke()}g.restore();if(fl>0)lengan();if(fl<0){g.save();g.globalAlpha*=sm(-fl*1.6);const f=A.P.ra[1],q=pr(C,A.x+f[0],-f[1],A.z-.14);disc(g,'#f4f5ff',q.x+p.s*.03,q.y,p.s*.034);for(const k of[0,1,2]){g.strokeStyle='#eef0ff';g.lineWidth=p.s*.024;g.lineCap='round';g.beginPath();g.moveTo(q.x-p.s*.078,q.y-p.s*(.012+k*.034));g.lineTo(q.x-p.s*.045,q.y-p.s*(.008+k*.034));g.stroke()}g.restore()}
    const L_=ej(t,ANGKAT,79.3);if(L_>0){glow(g,p.x,ry,p.s*(.3+.7*L_),[255,170,90],.34*L_);for(let i=0;i<10;i++)sinar(g,p.x,ry,i*TAU/10+.3*Math.sin(t+i),p.s*1.3*L_,p.s*.01,p.s*.1,[255,190,120],.16*L_)}}
  // close to the lens: a shirt sleeve on the line, leaves of the plant, dust in the phone light
  kabur(o,10,g=>{for(const[x,z,c]of[[-.75,-.15,'#3b4a94'],[-2.35,-.05,'#5a3f86']]){const p=pr(C,x,1.98,z);if(p.D<.25||p.D>2.5)continue;g.save();g.translate(p.x,p.y);g.rotate(.04*Math.sin(t*1.1+x));rrct(g,c,-p.s*.13,-p.s*.6,p.s*.26,p.s*.68,p.s*.03);g.restore()}},.85*(1-ada(t,69.6,75,.6,.6)*.7));
  I.debu(o,t,46,mixc([170,190,255],[255,214,150],ny),.5);bokeh(o,t,8,[[255,150,110],[130,150,255],amber],.45*sj(t,61,63),7,9,20,64);
  I.rias(o,[255,160,96],.1*ny);akhiri(o,t,{b:.46,v:.58})}
module.exports={frame,kamera,aktor};
