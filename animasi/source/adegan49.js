// Scene 49 (692.3-705.3): the answer comes at once. The bird crosses city, river and rice fields and lands on the porch, where several hands hold one phone. The porch lamp is still lit in the pale morning.
const I=require('./inti.js'),A=require('./alat2.js'),AN=require('./anatomi.js'),R=require('./kos.js'),J=require('./ranjang.js'),P=require('./pagi.js'),T=require('./tiga.js'),U=require('./jauh.js'),S_=require('./desa.js'),A5=require('./adegan5.js'),A12=require('./adegan12.js'),A47=require('./adegan47.js'),A48=require('./adegan48.js'),K=require('./dapur.js'),{L,D,sj,ej,lin,ada,kf,lihat,goyang,tokoh,kedip,kanvas,bokeh,sinar,bintang}=I;
const {W,H,CX,CY,TAU,cl,lerp,sm,ease,mixc,rgb,hex,pr,poly,wall,floorY,glow,at,st,disc,sR,rrct,HEART,fig,FK,BAPAK,IBU,ADIK}=L;
const IBUS={...IBU,st:'selendang'},B12='Aku semalam belum makan. Aku sakit. Aku bohong.',J1='Iya. Kami tahu.',J2='Kalau capek, pulang aja. Lampunya masih nyala.',TJ=692.4,TK2=697.8;
// the village before sunrise-pale: same place, morning palette
const PG={sky:['#6f86c4','#b4a4cc','#ffc4a8','#ffe6b4'],sun:[255,240,196],hill:['#c4a4b4','#a894a4','#86907e'],gr:['#c9b27c','#8a8a58'],cl:[255,226,208],lf:'#6a8e62'};
function desaP(g,C,t,o={}){const a=D.HARI.senja,b=D.PAL.senja;D.HARI.senja=o.hari||D.HARI.fajar;D.PAL.senja=D.PAL.fajar;try{return S_.desa(g,C,t,{layang:0,lip:n=>n==='layang'?1:0,...o})}finally{D.HARI.senja=a;D.PAL.senja=b}}
// a feather of light that rocks down
function bulu(g,x,y,s,r,a=1){if(a<=0)return;g.save();g.translate(x,y);g.rotate(r);g.globalAlpha*=a;glow(g,0,0,s*1.2,[255,206,130],.5);const G=g.createLinearGradient(0,-s*.5,0,s*.5);G.addColorStop(0,'#fff8e0');G.addColorStop(1,'#ffc980');g.fillStyle=G;g.beginPath();g.moveTo(0,-s*.55);g.bezierCurveTo(s*.24,-s*.3,s*.2,s*.2,0,s*.38);g.bezierCurveTo(-s*.17,s*.2,-s*.2,-s*.3,0,-s*.55);g.fill();g.strokeStyle='#e89a58';g.lineWidth=s*.022;g.lineCap='round';g.beginPath();g.moveTo(0,-s*.45);g.quadraticCurveTo(s*.03,0,0,s*.56);g.stroke();g.lineWidth=s*.012;for(let i=0;i<5;i++){const y0=-s*.28+i*s*.13;g.beginPath();g.moveTo(0,y0);g.lineTo(s*.13,y0-s*.09);g.moveTo(0,y0);g.lineTo(-s*.12,y0-s*.08);g.stroke()}g.restore()}
// ---------- A: at once ----------
function balas(o,t){const u=lin(t,692.0,695.2),e=ease(u),C=goyang(lihat([-1.9,1.45,.1],[-1.0,1.4,2.6],840),t,.5),V=kanvas('bg49');P.kamar(V.g,C,t,.74,{nama:'bg49k',tanpa:['kucing'],kaca:.2,sinar:.8,lo:{kereta:-60+11*(t-683)}});I.kaburKan(o,V.c,14);const wm=sj(t,TJ,TJ+1.2);o.fillStyle=rgb(mixc([34,16,56],[92,40,50],wm),.28);o.fillRect(0,0,W,H);bokeh(o,t,14,[[255,206,150],[255,180,170],[255,190,120]],.6+.3*wm,81,10,30,120);
  const w=lerp(640,690,e),x=lerp(CX-70,CX-40,u),y=lerp(585,555,e),rot=lerp(-.075,-.045,u)+.006*Math.sin(t*.8),gt=ada(t,TJ,TJ+.28,.02,.2);glow(o,x,y+80,900,[255,184,110],.36*wm,620);
  A.hpDekat(o,x,y,w,rot,t,(g,w,h)=>A.chat(g,w,h,t,{jam:'05.00',hangat:.30+.35*wm,pap:0,geser:-.29,P:[{s:B12,saya:1,t:0},{s:A48.B4,saya:1,t:0,gl:.35},{s:J1,t:TJ,gl:.9}]}),{cahaya:[255,206,160],gemetar:2.2*gt,ujung:s=>[s*.425,.335+.006*Math.sin(t*1.4+s),0],pegang:{py:.47}});
  const bx=x-w*.18,by=y+w*.29;for(let i=0;i<3;i++){const q=lin(t,TJ+.02+i*.22,TJ+1.2+i*.22);if(q<=0||q>=1)continue;o.save();o.globalCompositeOperation='lighter';o.strokeStyle=rgb([255,214,146],.5*(1-q));o.lineWidth=5*(1-q)+1;o.beginPath();o.roundRect(bx-w*(.30+.75*ease(q)),by-w*(.10+.62*ease(q)),w*(.60+1.5*ease(q)),w*(.20+1.24*ease(q)),w*(.1+.5*ease(q)));o.stroke();o.restore()}
  for(let i=0;i<40;i++){const a=TJ+1.4*sR(i,6401),q=lin(t,a,a+1.5);if(q<=0||q>=1)continue;const an=i*2.4;P.titik(o,bx+(120+420*q)*Math.cos(an),by+(60+300*q)*Math.sin(an)-90*q,2.8,[255,222,150],Math.sin(Math.PI*q))}
  for(let i=0;i<3;i++){const q=(t-691.4-i*.7)/3.6;if(q>0&&q<1)bulu(o,[1500,330,1330][i]+90*Math.sin(q*9+i*2),lerp(-60,1140,q),[78,60,46][i],.7*Math.cos(q*9+i*2),.95)}
  I.debu(o,t,50,[255,224,180],.7);return{x:bx,y:by,w:w*.3,h:w*.09}}
// ---------- B: over city, river, fields ----------
const zB=t=>kf(t,[[694.2,112],[695.0,176],[696.4,396],[697.4,520]]);
function terbang(o,t){const z=zB(t),x=U.jx(z),u=lin(t,694.3,696.7),y=kf(t,[[694.2,30],[695.2,17],[696.0,11.5],[697.2,8]]),C=goyang(lihat([x+20-4*u,y+5.5-2*u,z-26+4*u],[x-15,y-1.5+2.2*u,z+34],980,{roll:.05*Math.sin(t*2)}),t,.8),hz=pr(C,C.x+4000*C.ys,0,C.z+4000*C.yc).y;
  const q=P.langit(o,hz,t,lerp(.50,.72,u),{sx:lerp(420,760,u)});const V=P.tanpaLangit('d49',h=>U.dunia(h,C,t,{bintang:0,bulan:0,kabut:.6,kereta:-120+26*(t-693.5),nyala:()=>.65}));P.warnai(V,P.RAMP.fajar,.34);o.drawImage(V.c,0,0);glow(o,q.sx,hz,760,[255,200,140],.42,200);
  const bx=x+4+.6*Math.sin(t*1.3),by=y+.5+.5*Math.sin(t*2.1),p=pr(C,bx,by,z+2),rv=pr(C,x,0,198);
  // its light touches water and fields below
  const pb=pr(C,bx,.1,z+2);glow(o,pb.x,pb.y,p.s*7,[255,206,120],.5,p.s*1.5);for(let i=18;i>0;i--){const tt=t-i*.03,zz=zB(tt),e=pr(C,U.jx(zz)+4+.6*Math.sin(tt*1.3),y+.5+.5*Math.sin(tt*2.1),zz+2);if(e.D<1.5)continue;glow(o,e.x,e.y,Math.min(90,e.s*1.1)*(1-i/20),[255,206,120],.4*(1-i/19))}
  P.kawan(o,t,1500-160*u,hz-210,8,11,'#5a3f6e',1,4);P.burung(o,p.x,p.y,p.s*5.0,t,{d:.94,r:-.03+.05*Math.sin(t*2),v:11,f:sm(Math.sin((t-694.6)*2.6)*1.6),n:40});
  A12.garis(o,t,.30);for(let i=0;i<12;i++){const f=(t*1.2+sR(i,6411))%1,X=lerp(W+300,-300,f),Y=H*(.72+.4*sR(i,6412));glow(o,X,Y,150+160*sR(i,6413),[255,226,214],.13)}return{x:p.x,y:p.y}}
// ---------- C: the porch, three people around one phone ----------
const KC=[[695.9,[-3.2,4.6,-1.5,3.6,1.9,11,1080]],[696.9,[1.4,2.1,4.4,4.2,1.35,11,1180]],[697.9,[3.0,1.62,7.3,4.5,1.28,11,1260]]];
function keluarga(g,C,t){const z=S_.RZ-1.25,X=S_.RX+.1,b=(x,s)=>{const p=pr(C,x,0,z);disc(g,'rgba(90,40,50,.32)',p.x,p.y,p.s*.30*s,p.s*.07*s)};b(X-.42,1);b(X+.40,1);b(X+.02,.9);const hp=[X-.02,1.04,z-.18];
  at(g,C,X+.02,0,z+.20,h=>fig(h,IBUS,{h:.95,d:-.2,L:[-.10,-1.0],R:[.10,-1.02],tilt:.12,laugh:0},t));at(g,C,X-.46,0,z,h=>fig(h,BAPAK,{h:1,d:.85,L:[.30,-.98],R:[.38,-1.0],tilt:.16},t+1));at(g,C,X+.46,0,z-.02,h=>fig(h,ADIK,{h:.90,d:-.85,L:[-.36,-1.10],R:[-.42,-1.14],tilt:.10,laugh:1},t+2));const p=pr(C,...hp);g.save();g.translate(p.x,p.y);g.scale(p.s,p.s);rrct(g,'#241c4c',-.055,-.10,.11,.2,.02);rrct(g,'#ffe2b0',-.047,-.09,.094,.18,.014);g.restore();glow(g,p.x,p.y,p.s*.55,[255,220,160],.6)}
function terasP(o,t){const v=I.jalur(t,KC),C=goyang(lihat(v.slice(0,3),v.slice(3,6),v[6]),t,.6);desaP(o,C,t,{orang:0,sx:1500,nyala:.9,lit:.75,aktor:[[S_.RZ-1.2,g=>keluarga(g,C,t)]]});A12.lampuDekat(o,C,t,sj(t,696.2,696.8),.06,3);
  const J_=[[695.9,[-3,5.4,3]],[696.5,[1.6,3.0,7]],[697.05,[2.55,1.75,8.6]],[697.5,[2.95,1.30,9.3]],[698.5,[3.0,1.25,9.3]]],q=I.jalur(t,J_),q2=I.jalur(t+.04,J_),p=pr(C,...q),p2=pr(C,...q2),dr=sj(t,697.0,697.45);for(let i=14;i>0;i--){const e=pr(C,...I.jalur(t-i*.03,J_));if(e.D>.5)glow(o,e.x,e.y,Math.min(70,e.s*.22)*(1-i/16),[255,206,120],.42*(1-i/15))}P.burung(o,p.x,p.y,p.s*lerp(.80,.34,dr),t,{d:lerp(.95,.8,dr),r:cl((p2.y-p.y)/400,-.3,.35),v:12,f:.4*(1-dr),n:26});I.debu(o,t,40,[255,236,200],.6);return{x:p.x,y:p.y}}
// ---------- D: several hands, one phone ----------
function tangan(o,t){const u=lin(t,697.1,700.4),e=ease(u),C=goyang(lihat([4.9,1.7,10.4],[1.5+1.2*u,1.35,-10],900),t,.6),V=kanvas('bg49t');desaP(V.g,C,t,{orang:0,sx:760,nyala:0,lit:.6});I.kaburKan(o,V.c,10);
  // porch post and the light of the lamp from above
  {const p=lerp(210,170,u);const G=o.createLinearGradient(p,0,p+120,0);G.addColorStop(0,'#8a4a54');G.addColorStop(.35,'#d08a78');G.addColorStop(1,'#6a3448');o.save();o.filter='none';o.fillStyle=G;o.fillRect(p,-10,112,H+20);o.fillStyle='rgba(255,220,170,.35)';o.fillRect(p+18,-10,8,H+20);o.restore()}
  o.fillStyle='rgba(74,30,58,.20)';o.fillRect(0,0,W,H);glow(o,1120,-60,900,[255,196,120],.55);for(let i=0;i<5;i++)sinar(o,1120,-80,1.15+i*.22,1300,30,170,[255,214,150],.05);bokeh(o,t,12,[[255,226,180],[255,196,150],[255,240,210]],.6,91,12,30,110);
  const w=lerp(515,555,e),x=lerp(CX+40,CX+15,u),y=lerp(535,520,e),h=w*1.95,rot=.03+.008*Math.sin(t*.7),c=Math.cos(rot),n=Math.sin(rot),T_=(a,b)=>[x+a*w*c-b*h*n,y+a*w*n+b*h*c],gl=ada(t,TK2,TK2+.5,.05,.8);
  const rims=[[-.2,-1.0,[255,226,170],.55,1.3]],cp=o.getTransform();
  const hp=()=>{glow(o,x,y,w*1.4,[255,206,150],.42+.3*gl);L.ponsel(o,x,y,w,rot,1,(g,w,h)=>A.chat(g,w,h,t,{jam:'05.00',hangat:1,rumah:1,pap:0,geser:-.13,ketik:undefined,P:[{s:B12,t:0},{s:A48.B4,t:0,gl:.3},{s:J1,saya:1,t:0},{s:J2,saya:1,t:TK2,gl:1}]}))};
  // two hands hold it: one of the older woman (left), one of the older man (right)
  const wk=[AN.kulit(IBU.skin),AN.kulit(BAPAK.skin)],bj=[{c:[[214,120,132],[128,58,86]],u:.5,lis:[255,206,170]},{c:[[126,150,148],[66,84,96]],u:.5,lis:[206,222,206]}];
  const kn={sisi:1,warna:wk[1],baju:bj[1],rims:()=>rims,py:.47,ujung:s=>{const k=ada(t,TK2-.35,TK2,.3,.35);return[lerp(.44,.30,k),lerp(.37,.40,k),lerp(.1,0,k)]}},kr={sisi:-1,warna:wk[0],baju:bj[0],rims:()=>rims,py:.41,ujung:s=>[-.44,.34+.004*Math.sin(t*1.6),0]},no=()=>{};
  A.pegangDua(o,x,y,w,h,rot,t,no,{...kr,hanya:'belakang'});A.pegangDua(o,x,y,w,h,rot,t,no,{...kn,hanya:'belakang'});hp();A.pegangDua(o,x,y,w,h,rot,t,no,{...kr,hanya:'depan'});A.pegangDua(o,x,y,w,h,rot,t,no,{...kn,hanya:'depan'});
  // the younger one's fingertip comes over the upper right edge
  {const m=T_(1.10,-.10),br=Math.sin(t*1.5)*3,M={x:m[0],y:m[1]+br,u:w*.60,rot:rot-1.12,m:-1};AN.tangan(o,M.x,M.y,M.u,M.rot,'usap',{cermin:0,warna:AN.kulit(ADIK.skin),rims,lengan:{ke:[x+w*2.5,y+h*.34],w1:.34,baju:{c:[[255,196,120],[196,110,80]],u:.7,k:1.5,k1:2.0,lis:[255,240,206]}},bay:{a:.34,r:.05,x:-.03,y:.07}})}
  // the bird has landed on the upper edge of the phone, small now, and looks at the words
  {const b=T_(-.26,-.5),dr=sj(t,697.0,697.5);P.burung(o,b[0]-6,b[1]-w*.085-40*(1-dr),w*.20,t,{d:.92,r:.10+.12*Math.max(0,Math.sin(t*2.2)),f:1,v:2,n:14,istirahat:1})}
  for(let i=0;i<30;i++){const a=TK2+.8*sR(i,6421),q=lin(t,a,a+1.6);if(q<=0||q>=1)continue;const s=T_(.10+.5*(sR(i,6422)-.5),.18);P.titik(o,s[0]+120*q*Math.sin(i),s[1]-520*q,2.8,[255,220,140],Math.sin(Math.PI*q))}
  I.debu(o,t,50,[255,236,196],.7);const s=T_(.05,.22);return{x:s[0],y:s[1]}}
// ---------- E: reading ----------
function baca(o,t){const u=lin(t,699.8,702.5),e=ease(u),{TK}=R,C=goyang(lihat([lerp(-2.30,-2.12,e),lerp(1.12,1.18,e),lerp(-.02,.16,e)],[TK.x+.04,1.20,TK.z],lerp(1180,1260,e)),t,.5);P.kamar(o,C,t,.84,{tanpa:['kucing'],kaca:.2,sinar:1,lo:{kereta:-60+11*(t-683)}});I.kaburKan(o,o.canvas,5,1);
  const pl=ej(t,700.9,701.9),px=lerp(0,.0,pl),py=lerp(-.90,-.83,pl),Q=A5.duduk_(t,1,{rh:[px+.072,py+.055],lh:[px-.072,py+.055],rs:-1,ls:1,ht:.05*Math.sin(t*.7)+.04*pl,hy:.014+.012*pl,hx:0});Q.tl={tanpa:1};Q.tr={tanpa:1};const gm=.004*Math.sin(t*31)*sj(t,701.0,701.8);Q.neck[0]+=gm*.4;
  tokoh(o,C,TK.x,0,TK.z,Q,t,{...T.TK,mouth:kf(t,[[699.8,.2],[700.7,.35],[701.4,-.1],[702.2,-.45]]),sad:t>701.05,blink:Math.max(kedip(t),ada(t,701.0,701.2,.12,.16)),tears:lerp(.35,.8,pl),aura:.18,auraC:[255,206,150],dim:.05,rims:[[.55,-1.45,[255,206,150],.6,1.0],[.0,-.72,[255,210,150],.65,.6]],shade:[[170,104,140],.10],lagi:h=>K.hpPunggung(h,px,py-.015,0,1,1,[1,1])});A47.P5b(C,TK,1)(o);
  const p=pr(C,TK.x,1.0,TK.z);glow(o,p.x,p.y,p.s*.42,[255,204,130],.34);for(let i=0;i<2;i++){const q=(t-698.6-i*1.1)/4.2;if(q>0&&q<1)bulu(o,[1420,520][i]+80*Math.sin(q*8+i*2),lerp(-60,1140,q),[64,50][i],.7*Math.cos(q*8+i*2),.9)}
  I.debu(o,t,70,[255,226,180],.8);bokeh(o,t,9,[[255,206,150],[255,180,170]],.5,97,12,20,80);return{x:p.x,y:p.y,h:p}}
// ---------- F: the lamp, still on ----------
const KF=[[701.4,[1.0,1.75,2.2,4.3,2.0,11,1150]],[703.0,[3.2,1.95,6.6,4.5,2.22,10.9,1240]],[705.3,[4.05,2.10,8.55,4.58,2.30,10.9,1330]],[706.5,[4.2,2.14,8.85,4.6,2.30,10.9,1340]]];
function lampuPagi(o,t){const v=I.jalur(t,KF),C=goyang(lihat(v.slice(0,3),v.slice(3,6),v[6]),t,.6);desaP(o,C,t,{hari:PG,orang:0,sx:1540,lit:.7,nyala:.0});
  // thin morning mist over the yard and dew on the eaves
  for(let i=0;i<7;i++){const p=pr(C,-6+i*3.4+.4*(t-702),.5+.2*Math.sin(i*2),12.5+i%3);if(p.D>1)glow(o,p.x,p.y,p.s*3.0,[255,238,226],.15,p.s*.55)}
  {const X=S_.RX,z=S_.RZ-.06,a=pr(C,X,2.75,z),b=pr(C,X,0,z),G=o.createLinearGradient(0,a.y,0,b.y);G.addColorStop(0,'rgba(92,70,140,.62)');G.addColorStop(.35,'rgba(112,84,150,.46)');G.addColorStop(1,'rgba(130,96,150,.16)');for(const[x0,x1]of[[X-2.7,X-.58],[X+.58,X+2.7]])wall(o,C,x0,x1,0,2.75,z,G);wall(o,C,X-.58,X+.58,2.14,2.75,z,G);const p=pr(C,A12.LX,A12.LY,A12.LZ);glow(o,p.x,p.y,p.s*1.35,[255,196,110],.62);glow(o,p.x,p.y,p.s*.6,[255,220,150],.5)}
  A12.lampuDekat(o,C,t,1,.05+.05*Math.sin(t*1.8),5);const p=pr(C,A12.LX,A12.LY,A12.LZ);for(let i=0;i<7;i++){const q=pr(C,A12.LX-2.1+i*.7,2.50,S_.RZ-1.02),f=((t*.55+sR(i,6431))%1),y=q.y+q.s*.03+(f>.75?((f-.75)/.25)**2*q.s*2.2:0),r=q.s*.018*(f>.75?1:sm(f/.6));if(r>.6){disc(o,'rgba(255,246,226,.95)',q.x,y,r,r*1.35);glow(o,q.x,y,r*4,[255,230,170],.5)}}
  // the small bird sleeps beside the lamp now: its light stays in the bulb
  const g2=ada(t,701.7,703.2,.5,.8);if(g2>0){for(let k=0;k<3;k++){const q=lin(t,702.0+k*.35,704.4+k*.35);if(q<=0||q>=1)continue;o.save();o.globalCompositeOperation='lighter';o.strokeStyle=rgb([255,220,150],.42*(1-q));o.lineWidth=3;o.beginPath();o.arc(p.x,p.y+p.s*.05,p.s*(.15+1.5*ease(q)),0,TAU);o.stroke();o.restore()}}
  P.kawan(o,t,560+70*(t-702),260,6,10,'#7a5a7e',1,8);I.debu(o,t,60,[255,240,206],.7);return{x:p.x,y:p.y}}
const S=[{a:0,f:A48.burungB},{a:692.62,d:.32,f:balas,p:T.kotak(q=>[q.x,q.y,q.w,q.h]),c:[255,220,160]},{a:694.95,d:.5,f:terbang,p:T.iris(q=>q.x,q=>q.y),c:[255,214,150]},{a:696.35,d:.4,f:terasP},{a:697.55,d:.35,f:tangan,p:T.iris(q=>q.x,q=>q.y),c:[255,222,160]},{a:700.2,d:.5,f:baca},{a:702.05,d:.55,f:lampuPagi,p:T.iris(q=>q.x,q=>q.y),c:[255,216,150]},{a:705.35,d:.55,f:(o,t)=>require('./adegan50.js').tangis(o,t)}]; // the last change starts before the scene border
function gambar(o,t){return T.urut(o,t,S,'tr49')}
function frame(t,o){o.save();gambar(o,t);o.restore();T.selesai(o,t,{b:.16,k:.24})}
module.exports={frame,gambar,desaP,PG,bulu,lampuPagi,balas,keluarga,IBUS,B12};
