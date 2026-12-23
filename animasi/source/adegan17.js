// Scene 17 (240.4-257.2): the spoon turns and shows the old dining table. One piece left; a warm hand moves it to the child's plate and leaves a trail of gold.
const I=require('./inti.js'),A=require('./alat2.js'),M=require('./makan.js'),N=require('./kenangan.js'),Mm=require('./makanmalam.js'),A16=require('./adegan16.js'),{L,D,sj,ej,lin,ada,kf,jalur,lihat,goyang,bokeh,sinar,bintang,kabur,kaburKan,akhiri,kanvas,amber,emas}=I;
const {W,H,CX,CY,TAU,cl,lerp,sm,ease,mixc,rgb,pr,glow,at,st,disc,sR}=L,{AN,SAJI,Y}=N;
const MASUK=240.4,PINDAH=249.38,SX=1.62,SZ=-.34;
const SA=[251.35,253.2,255.0,256.55]; // spoonfuls of the child; the last one continues in scene 18
const REL=[[239.8,[2.0,1.6,-3.1,1.4,1.2,1.3,980]],[242.2,[1.2,1.56,-2.75,1.2,1.16,1.3,1010]],[244.2,[.3,1.5,-2.0,1.05,1.1,1.3,1070]],[246.0,[.3,1.36,-.95,1.05,.98,1.2,1120]],[247.4,[.98,1.13,-.3,1.02,.86,.9,1080]],[249.4,[.8,1.17,-.36,.8,.9,.95,1090]],[250.8,[.42,1.26,-.62,.64,1.07,1.3,1200]],[253.2,[.86,1.3,-.95,.64,1.08,1.35,1290]],[255.4,[.72,1.32,-1.35,.62,1.06,1.35,1230]],[258.6,[.60,1.33,-1.62,.61,1.06,1.35,1190]]];
const kamera=t=>{const v=jalur(t,REL);return goyang(lihat(v.slice(0,3),v.slice(3,6),v[6]),t,.8)};
// where the last egg is: on the serving plate, held by the fingers, then on the child's plate
const angkat=t=>ej(t,247.55,248.3),turun=t=>lin(t,248.3,PINDAH);
const TUJU=[M.KURSI+.06,.44];
function posTelur(t){const u=turun(t),e=u*u*(3-2*u),k=angkat(t);return [lerp(SAJI[0],TUJU[0],e),Y+.03+.13*k*(1-e*e)+.07*Math.sin(Math.PI*e),lerp(SAJI[1],TUJU[1],e)]}
function poseAnak(t){const q=Mm.poseMakan(t,SA),lihat_=ada(t,246.4,250.4,.4,.4),lon=ada(t,PINDAH+.05,250.9,.1,.4)+ada(t,241,245.4,.3,.6)*.6;return {rh:lerpP([.21,-.86],q.rh,cl((t-251.1)/.3)),ra:t>251.1?q.ra:undefined,lh:[-.2,-.86],lagi:h=>{if(t>251)Mm.sendok(h,q.rh[0],q.rh[1],q.sr,q.isi)},lon,mouth:kf(t,[[240,.8],[245.5,.8],[246.6,.1],[247.4,.0],[249.3,.15],[249.7,.95],[251.4,.8],[252,.7],[257,.75],[257.6,.6]]),talk:.45*ada(t,241.4,245,.2,.2)*(.5+.5*Math.sin(t*13))+(t>251.8?.35*ada(t%1.85,.75,1.5,.1,.15)*(.5+.5*Math.sin(t*12)):0),ht:kf(t,[[240,-.05],[243,.06],[246.6,.12],[248.5,.02],[249.5,-.1],[250.8,-.14],[251.6,.02],[254,.06],[257.2,.03]]),hx:kf(t,[[246,0],[246.8,.03],[248.6,.0],[250,.02],[251,0]]),ex:kf(t,[[246,.0],[246.8,.06],[249.4,.0],[250.2,.05],[251.4,0]]),hy:.012*q.v,nx:.012*Math.sin(t*3.1)*ada(t,251,257,.3,.3),blink:ada(t,251.9,252.7,.15,.2)+ada(t,253.8,254.5,.15,.2),hati:lerp(.12,.4,sj(t,PINDAH,250))}}
const lerpP=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k)];
function meja(g,C,t){const lepas=t>=PINDAH-.02,sisa=1-lin(t,251.4,256.9);N.sisaMakan(g,C,t,{saji:t<247.75?1:0,gl:.6+.5*ada(t,246.2,247.8,.4,.2),uap:t,piring:{nasi:lerp(.8,.06,1-sisa),telur:lepas?Math.max(.0,sisa):0}})}
// what the hand carries, with its trail of gold
// the warm hand holds the egg: fingers behind it, thumb in front
const RIMT=[[-1.1,-.9,[255,226,150],.7,1.9],[1.2,-1.4,[255,176,110],.4,2.2]],AM=A.AN,WT=AM.hangat([214,128,92],[120,58,70]);
function pegangTelur(g,p,t,bg){const r=p.s*.075,u=r*1.75,X=p.x+r*1.30,Y=p.y+r*.30,rot=-1.12+.12*Math.sin(Math.PI*turun(t)),M={x:X,y:Y,u,rot,m:1,telapak:1};AM.tangan(g,X,Y,u,rot,AM.jempolKe(M,'telur',p.x+r*.34,p.y-r*.10),{telapak:1,atop:1,bagian:bg,warna:WT,rims:RIMT,lengan:bg==='depan'?0:{ke:[X+r*9,Y+r*6.2],w1:.42},bay:bg==='depan'?{a:.3,r:.05,x:.02,y:.05}:0})}
function bawa(g,C,t){if(t<247.75||t>=PINDAH-.02)return;const q=posTelur(t),p=pr(C,...q);glow(g,p.x,p.y,p.s*.3,[255,206,120],.8);pegangTelur(g,p,t,'belakang');at(g,C,...q,g=>{g.rotate(-.25*Math.sin(Math.PI*turun(t)));N.telurBumbu(g,.075,t,1,0)});pegangTelur(g,p,t,'depan')}
function jejak(g,C,t){if(t<247.7||t>253)return;const pd=1-sj(t,250.6,252.6);for(let i=0;i<120;i++){const s=247.75+(PINDAH-247.75)*i/120;if(s>t)break;const q=posTelur(s),u=t-s,p=pr(C,q[0]+.03*Math.sin(i*2.1)+.02*Math.sin(t*1.4+i),q[1]+.03-.05*u*sR(i,2471)-.02,q[2]);if(p.D<.4)continue;const a=pd*(.35+.65*Math.abs(Math.sin(t*2.2+i*1.3)))*Math.exp(-u*.35);glow(g,p.x,p.y,p.s*.05,[255,200,100],.42*a);disc(g,rgb([255,240,190],a*.9),p.x,p.y,1+p.s*.005*sR(i,2472))}
  const m=t-PINDAH;if(m>0&&m<1.4){const p=pr(C,TUJU[0],Y+.06,TUJU[1]);bintang(g,p.x,p.y,p.s*.15*(1-m/1.4),emas,.9*(1-m/1.4),m);for(let i=0;i<30;i++){const a=i*2.4,r=p.s*.42*sm(m*1.3)*sR(i,2473);glow(g,p.x+r*Math.cos(a),p.y-r*.7*Math.abs(Math.sin(a))+p.s*.12*m*m,p.s*.03,[255,220,140],1-m/1.4)}}}
// the silhouette on the near side; its right hand (screen left) reaches for the egg
function sosokK(g,C,t,o={}){const pd=pr(C,SX,.9,SZ).D,al=cl((pd-.55)/.45);if(al<=0)return;g.save();g.globalAlpha*=al;const q=posTelur(cl(t,247.5,PINDAH)),j=0,h=Mm.keBadan(C,q[0]+.02,q[1]+.1,q[2],SX,SZ),L_=[lerp(-.25,h[0],j),lerp(-.92,h[1]-.34,j)],e=[lerp(-.31,(L_[0]-.165)/2-.03,j),lerp(-1.02,(L_[1]-1.26)/2+.13,j)],tw=ada(t,241,245.6,.3,.5);const p=N.siluetDuduk(g,C,SX,SZ,t,{hx:lerp(.0,-.05,sj(t,246.6,247.4)),ht:lerp(.05*Math.sin(t*2)*tw,-.12,sj(t,246.4,247.2)),lean:-.6*j,L:[e,L_],R:[[.3,-1.0],[.23,-.93-.12*tw*(.5+.5*Math.sin(t*2.3))]],rims:[[-.35,-1.75,[255,214,140],.95,.9],[.45,-1.35,[255,160,110],.55,.8],[-.6,-1.0,[255,190,120],.5*(.4+j),.9]]});if(pr(C,SX,.5,SZ-.16).D>.4)N.kursiDepan(g,C,SX,SZ-.16);
  if(o.hati){const c=pr(C,SX,1.05-.2,SZ);glow(g,c.x,c.y,c.s*.6,[255,190,120],.5*o.hati)}g.restore();return p}
// close to the lens only the arm and the hand: fingers close, carry, open, linger, leave
function lengan(g,C,t){if(t<246.75||t>250.7||(t>=247.75&&t<PINDAH-.02))return;const m=ej(t,246.8,247.6),k=ej(t,249.62,250.65),q=posTelur(cl(t,247.5,PINDAH)),p=pr(C,q[0]+.03,q[1]+.03,q[2]-.03),s=p.s*.098,tahan=t>247.75&&t<PINDAH,x=p.x+lerp(1250,0,m)+1300*k*k,y=p.y+lerp(420,0,m)+380*k*k+s*.1;A.tanganSil(g,x+s*.86,y+s*.02,s,-1.12+.12*Math.sin(Math.PI*turun(t)),{lipat:lerp(lerp(.25,.6,sj(t,247.5,247.75)),.2,sj(t,PINDAH-.05,249.7)),buka:lerp(.5,.8,sj(t,PINDAH,249.7)),ly:9,lx:-1.6,lengan:.74,c:[[214,128,92],[120,58,70]],rims:[[-1.1,-.9,[255,226,150],.95,1.9],[1.2,-1.4,[255,176,110],.5,2.2]]})}
function gambar(o,t,C){M.ruangMakan(o,C,t,{});N.sayapKiri(o,C,t);const d=ada(t,246.3,249.3,.5,.4),tt=t;
  for(const x of[1.55,2.5,3.45])D.kursi(o,C,x,1.6,'#5a2a3c','#7a3f50');const n=x=>.02*Math.sin(t*1.6+x);
  M.DUDUKI(o,C,1.55,1.42,L.ADIK,t,{h:.86,laugh:1,ph:1,d:lerp(.3,-.45,d),R:[.24+n(1),-1.02+.1*Math.sin(t*3.1)*(1-d)],L:[-.22,-.92],tilt:.05*Math.sin(t*1.9)},.16);
  M.DUDUKI(o,C,2.5,1.42,L.BAPAK,t,{h:1,laugh:1,ph:2,d:lerp(-.2,-.5,d),R:[.24,-1.0+.05*Math.sin(t*2.2)],L:[-.24,-.95],tilt:.03*Math.sin(t*1.3)});
  M.DUDUKI(o,C,3.45,1.42,L.IBU,t,{h:.95,laugh:1,ph:3,d:lerp(-.3,-.5,d),L:[-.26,-1.05+.07*Math.sin(t*2.7+1)],R:[.22,-.93],tilt:.04*Math.sin(t*1.6)},.3);
  const P=poseAnak(t);N.anak(o,C,t,{...P,rims:[[.5,-.95,[255,210,130],.8*ada(t,248.4,252,.6,1.5),.9]]});M.mejaPanjang(o,C,t,{x0:M.XB,x1:4.35});meja(o,C,t);jejak(o,C,t);
  bawa(o,C,t);lengan(o,C,t);sosokK(o,C,t);
  // laughter as small lights over the table
  for(let i=0;i<34;i++){const u=(t*(.16+.1*sR(i,2481))+sR(i,2482))%1,p=pr(C,.4+3.4*sR(i,2483)+.08*Math.sin(t+i),Y+.15+1.1*u,.3+.9*sR(i,2484));if(p.D>.5)glow(o,p.x,p.y,p.s*.035,i%3?[255,220,150]:[255,170,150],.75*Math.sin(Math.PI*u))}}
// the memory with depth of field: a soft pass around the subject while the egg is moved
function kenangan(o,t){const C=kamera(t);gambar(o,t,C);I.debu(o,t,46,[255,220,160],.6);return C}
function frame(t,o){const s=sj(t,240.42,240.75),z=lin(t,240.95,242.0);
  if(z>=1)kenangan(o,t);
  else{const V=kanvas('mem17');kenangan(V.g,t);const Ck=goyang(lihat([-1.0,1.35,-.5],[-1.32,1.24,1.34],1400),t,1),K1=kanvas('lt16');A16.kamar(K1.g,Ck,t,{su:[239.9],m:{mouth:-.5,dim:.6}});kaburKan(o,K1.c,12,1);I.rias(o,[120,60,50],.3*s,'source-over');
    const e=z*z*(3-2*z),q=A16.posC(t,1),R=lerp(q.R,2900,e*e),pos={x:lerp(q.x,CX,e),y:lerp(q.y,CY,e),R};
    // sparks as it turns
    for(let i=0;i<30;i++){const u=lin(t,240.4+.01*i,241.3);if(u<=0||u>=1)break;const a=i*2.4;glow(o,q.x+(300+420*u)*Math.cos(a)*.8,q.y+(300+420*u)*Math.sin(a),16,[255,220,150],.8*(1-u))}
    if(e<.75)Mm.cermin(o,t,{...pos,src:V.c,putar:Math.max(.04,s),w:1,pot:{sx:120*(1-e),sw:W-240*(1-e),sy:0,sh:H}});
    if(e>.35){const a=sj(e,.35,.72);o.save();o.beginPath();o.ellipse(pos.x,pos.y,R*.74*.965,R*.965,0,0,TAU);o.clip();o.globalAlpha=a;const k=lerp(1.25,1,sm((e-.35)/.65));o.translate(CX,CY);o.scale(k,k);o.translate(-CX,-CY);o.drawImage(V.c,0,0);o.restore()}}
  bokeh(o,t,9,[[255,190,110],[255,160,120],[255,220,160]],.5,61,12,22,80);akhiri(o,t,{b:.46,v:.52,vc:[40,12,24]})}
module.exports={frame,gambar,kenangan,kamera,sosokK,poseAnak,SA,SX,SZ,PINDAH,posTelur,jejak,meja,REL};
