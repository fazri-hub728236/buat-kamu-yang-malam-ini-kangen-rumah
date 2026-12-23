// Scene 30 (438.7-453): the old video opens around the character like a cinema of light. Played, rewound, played again, each time slower and closer.
const I=require('./inti.js'),A=require('./alat2.js'),V12=require('./video12.js'),T=require('./tiga.js'),{L,D,sj,ej,lin,ada,kf,jalur,pose,tokoh,kedip,kanvas,kaburKan,bokeh,sinar,emas,waktu}=I;
const {W,H,CX,CY,TAU,cl,lerp,sm,ease,mixc,rgb,pr,glow,at,st,disc,sR,rrct}=L;
const P1=438.7,P2=443.6,P3=445.9,BEKU=453.03,TVB=3.6; // plays, freeze, frozen moment
const M1=443.28,M2=445.56; // rewinds start
const tvDi=t=>{if(t<M1)return Math.max(0,t-P1);if(t<P2)return lerp(M1-P1,0,sm((t-M1)/(P2-M1)));if(t<M2)return (t-P2)*.85;const e=(M2-P2)*.85;if(t<P3)return lerp(e,.9,sm((t-M2)/(P3-M2)));if(t>=BEKU)return TVB;const u=(t-P3)/(BEKU-P3);return .9+(TVB-.9)*(1-Math.pow(1-u,1.55))};
const mundur=t=>ada(t,M1+.05,P2-.06,.08)+ada(t,M2+.05,P3-.06,.08);
// ---------- first play: hand-held, then the frame opens and the character is inside ----------
const PA=[[438.7,[2.2,1.52,-2.25,2.05,1.1,1.2,1230,.012]],[440.2,[1.95,1.55,-2.4,1.8,1.12,1.2,1230,-.014]],[441.4,[1.2,1.66,-3.1,1.75,1.12,1.2,1180,.01]],[443.6,[.35,1.75,-3.75,1.75,1.08,1.2,1200,0]]];
function pengunjung(g,C,t,x,z,o={}){const a=o.a??1;if(a<=0)return;const V=kanvas('pgj'),br=.008*Math.sin(t*1.7),P=pose({hip:[0,-.8],neck:[.01,-1.45-br],head:[.03,-1.68-br],ht:.06+.02*Math.sin(t*.9),rh:o.rh||[.2,-.86],lh:[-.19,-.84]});tokoh(V.g,C,x,0,z,P,t,{back:1,dim:.1,hk:.5,aura:.4,tepi:.5,noheart:1,rims:[[.5,-1.9,[255,226,170],.95,1.0],[.6,-1.0,[255,200,130],.6,1.0],[-.5,-1.3,[190,206,255],.5,.7]],shade:[[150,160,250],.3]});const p=pr(C,x,1.2,z);g.save();g.globalAlpha=.8*a;g.drawImage(V.c,0,0);g.restore();glow(g,p.x,p.y+.1*p.s,p.s*.5,[255,130,170],.3*a);
  I.cahaya4(g,q=>{for(let i=0;i<30;i++){const u=((t*(.12+.1*sR(i,4321))+sR(i,4322))%1),X=p.x+(sR(i,4323)-.5)*p.s*.6,Y=p.y+p.s*(1.0-1.9*u);glow(q,X,Y,p.s*.035,[200,216,255],.8*a*Math.sin(Math.PI*u))}},1)}
function putarA(o,t){const C=T.kam(t,PA,1.5*(1-sj(t,440.4,441.4))+.5),tv=tvDi(t);I.gulir(o,C.roll);V12.ruang(o,C,tv,t,{kiri:1});const a=sj(t,440.3,441.3);pengunjung(o,C,t,.28,-1.35,{a});
  // beams of the projector behind us
  if(a>0)for(let i=0;i<5;i++)sinar(o,CX+60*Math.sin(t*.3+i),-160,Math.PI*(.3+.1*i)+.02*Math.sin(t*.7+i*2),1500,10,150,[255,214,160],.07*a);
  bingkaiVideo(o,t,sj(t,440.4,441.8),tv)}
// the edge of the video: sits inside the frame, then flies outwards past the lens
function bingkaiVideo(o,t,k,tv){if(k>=1)return;const s=1+.34*ease(k),w=W*s,h=H*s,m=26*s;o.save();o.translate(CX,CY);o.scale(s,s);o.translate(-CX,-CY);o.fillStyle=`rgba(8,5,24,${.96*(1-k*.5)})`;o.beginPath();o.rect(-900,-600,W+1800,H+1200);o.roundRect(m,m*.75,W-2*m,H-1.5*m,46);o.fill('evenodd');o.strokeStyle=`rgba(255,226,170,${.7*(1-k)})`;o.lineWidth=3;o.beginPath();o.roundRect(m,m*.75,W-2*m,H-1.5*m,46);o.stroke();o.globalAlpha=1-k;const x0=110,x1=W-110,y=96,u=cl(tv/12);rrct(o,'rgba(20,10,40,.45)',x0-24,y-34,x1-x0+48,62,30);rrct(o,'rgba(255,240,220,.35)',x0+90,y-4,x1-x0-190,7,3.5);rrct(o,'#ffd08a',x0+90,y-4,(x1-x0-190)*u,7,3.5);disc(o,'#fff4e0',x0+90+(x1-x0-190)*u,y,11);o.fillStyle='#fff4e0';o.font='30px QB';o.textBaseline='middle';o.textAlign='left';o.fillText('0:'+String(Math.floor(tv)).padStart(2,'0'),x0,y);o.textAlign='right';o.fillText('0:12',x1,y);o.restore()}
// ---------- second play: low over the plates ----------
const PB=[[443.4,[.62,.98,-.62,1.9,1.02,1.4,1120,.03]],[445.9,[1.12,.93,-.38,2.2,1.05,1.4,1180,-.02]]];
function putarB(o,t){const C=T.kam(t,PB,.6),tv=tvDi(t);I.gulir(o,C.roll);V12.ruang(o,C,tv,t,{});
  // a hand of light: the visitor touches the steam
  I.debu(o,t,40,[255,220,170],.6);bingkaiVideo(o,t,sj(t,443.6,444.5),tv)}
// ---------- third play: very slow and very close ----------
const PC=[[445.6,[1.62,.97,-.3,2.1,.88,.6,1450,.03]],[447.4,[2.1,1.0,-.34,2.6,.94,.6,1450,-.02]],[449.4,[2.72,1.03,-.2,2.98,.99,.62,1500,.02]],[451.3,[2.74,1.1,-.42,2.9,1.05,.9,1350,-.015]],[453.03,[2.6,1.15,-.66,2.84,1.07,1.2,1240,0]]];
function putarC(o,t){const C=T.kam(t,PC,.35*(1-sj(t,452.4,453.0))),tv=tvDi(t);I.gulir(o,C.roll);const k=sj(t,449.2,450.8);V12.ruang(o,C,tv,t,{kepala:1,putih:0,tua:.45});I.debu(o,tv*1.3,40,[255,226,180],.6)}
const S=[{a:0,f:putarA},{a:P2-.1,d:.12,f:putarB},{a:P3-.1,d:.12,f:putarC}];
function gambar(o,t){o.save();T.urut(o,t,S,'tr30');o.restore();
  // rewinding: the picture smears sideways into threads of light
  const m=mundur(t);if(m>.01){const Q=kanvas('mdr30');Q.g.drawImage(o.canvas,0,0);o.save();o.setTransform(1,0,0,1,0,0);for(let i=0;i<54;i++){const y=i*20,dx=m*(70*Math.sin(i*1.7+t*31)+46*Math.sin(i*.31-t*17));o.globalAlpha=.86;o.drawImage(Q.c,0,y,W,20,dx,y,W,20.5)}o.globalAlpha=1;o.globalCompositeOperation='lighter';for(let i=0;i<34;i++){const y=sR(i,4331)*H,x=((sR(i,4332)*W-t*5200*(1+sR(i,4333)))%(W+900)+W+900)%(W+900)-450,l=260+420*sR(i,4334),G=o.createLinearGradient(x,0,x+l,0);G.addColorStop(0,`rgba(255,232,180,${.5*m})`);G.addColorStop(1,'rgba(255,170,110,0)');o.fillStyle=G;o.fillRect(x,y,l,2+4*sR(i,4335))}o.restore();const w=62;o.save();o.globalAlpha=.8*m;o.fillStyle='#fff4e0';for(const k of[0,1]){o.beginPath();o.moveTo(CX+10-k*w,CY-160-46);o.lineTo(CX+10-k*w,CY-160+46);o.lineTo(CX+10-k*w-w,CY-160);o.fill()}o.restore()}
  V12.bintik(o,t,.7*(1-sj(t,452.6,453.03)))}
function frame(t,o){gambar(o,t);bokeh(o,t,8,[[255,196,120],[255,150,110],[190,170,255]],.45*sj(t,440,441)*(1-sj(t,452.6,453)),430,8,26,90);I.rias(o,[150,74,70],.3,'multiply');T.selesai(o,t,{b:.18,k:.4,v:.66,vc:[24,8,28]})}
module.exports={frame,gambar,tvDi,TVB,BEKU,PC};
