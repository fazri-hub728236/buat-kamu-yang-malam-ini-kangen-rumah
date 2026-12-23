// Scene 24 (343.3-358.4): "Aku sakit." The letters stand like small houses, lit from inside. Ten key presses put them out, one by one. "Lagi apa?" is easier to say.
const I=require('./inti.js'),A=require('./alat2.js'),J=require('./ranjang.js'),K=require('./dapur.js'),HR=require('./hurufrumah.js'),A14=require('./adegan14.js'),A20=require('./adegan20.js'),A21=require('./adegan21.js'),{L,D,sj,ej,lin,ada,kf,jalur,lihat,goyang,bokeh,sinar,bintang,kaburKan,akhiri,kanvas,emas}=I;
const {W,H,CX,CY,TAU,cl,lerp,sm,ease,mixc,rgb,pr,poly,wall,glow,at,st,disc,sR,rrct}=L;
const T1='Aku sakit.',T2='Lagi apa?',K1=[346.12,346.37,346.57,346.77,346.99,347.22,347.39,347.52,347.62,347.72],HP=[352.26,352.5,352.74,352.98,353.22,353.46,353.7,353.94,354.18,354.42],K2=A.kunci(T2,356.2,357.95,7);
const LAMA=[{s:A14.S4,t:0},{s:A20.S5,t:0},{s:A20.S6,saya:1,t:0}];
// ---------- A: the phone comes up from the table side ----------
// left hand finds the phone beside the pillow and brings it to the chest
const hpP=t=>{const n=ej(t,343.95,344.8);return[lerp(-.44,0,n),lerp(.5,.42,n)-.06*Math.sin(Math.PI*n),lerp(-.45,0,n)]},lengA=t=>{const n=ej(t,343.95,344.8),a=ej(t,343.35,343.9),h=hpP(t),L_=[lerp(-.12,h[0]-.02-.06*n,a),lerp(.5,h[1],a)-1.685],r=ej(t,344.35,344.8),R=[lerp(.12,h[0]+.08,r),lerp(.56,h[1],r)-1.685];const sk=(h,s)=>[[h[0]*.5+s*lerp(.17,.2,r),(-1.455+h[1])/2+lerp(.03,.13,r)],h];return{la:sk(L_,-1),ra:sk(R,1)}};
function ambilA(o,t){const u=lin(t,342.8,346.2),n=ej(t,343.9,344.8),on=sj(t,344.75,345.05),K_=J.atas(o,t,{cam:[lerp(-.12,.02,ease(u)),lerp(.2,.16,ease(u)),lerp(820,1080,ease(u)),lerp(.04,-.03,u)],hem:.54,gigil:.4,demam:.6,dim:.3,cahaya:1-.4*on,meja:{hp:0},pegang:0,...lengA(t),tl:n>.02?{tanpa:1}:0,tr:t>344.72?{tanpa:1}:0,muka:{sad:1,mouth:kf(t,[[343,-.4],[345,-.25],[346,-.35]]),ht:kf(t,[[343,.03],[343.8,.16],[344.8,.04]]),ex:kf(t,[[343.2,0],[343.8,-.03],[344.8,0]]),hy:.025*n,blink:ada(t,345.1,345.22,.06,.08)},
    badan:g=>{const h=hpP(t);g.save();g.translate(h[0],h[1]);g.rotate(h[2]);g.scale(1.22,1.22);if(n<=0){disc(g,'rgba(10,10,50,.4)',.01,.015,.075,.12);rrct(g,'#1b2054',-.062,-.115,.124,.23,.02);rrct(g,'#2b3278',-.056,-.109,.112,.218,.017);rrct(g,'#1b2054',-.046,-.1,.05,.066,.012);for(const v of[-.084,-.054])disc(g,'#6f7cc8',-.022,v,.011)}else K.hpPunggung(g,0,0,0,on,1,[1,sj(t,344.66,344.78)]);g.restore()}});
  // face lit from the screen
  const q=K_.muka;o.save();o.beginPath();o.arc(q[0],q[1],K_.r,0,TAU);o.clip();const G=o.createLinearGradient(0,q[1]+K_.r,0,q[1]-K_.r);G.addColorStop(0,`rgba(210,226,255,${.0*on})`);G.addColorStop(1,`rgba(40,44,130,${.42*on})`);o.fillStyle=G;o.fillRect(q[0]-K_.r,q[1]-K_.r,K_.r*2,K_.r*2);o.restore();
  if(n>0){const h=hpP(t),p=K_.S(h[0],h[1]);glow(o,p[0],p[1]-60,K_.z*.4,[200,218,255],.34*on);sinar(o,p[0],p[1]-K_.z*.12,-Math.PI/2,K_.z*.62,K_.z*.05,K_.z*.32,[205,222,255],.22*on)}
  J.napas(o,q[0]+K_.r*.2,q[1]+K_.r*.5,K_.r,t,1,{ph:1});I.debu(o,t,40,[196,210,255],.5);return K_}
// ---------- B, D: the phone near the lens; behind it, the bed ----------
function belakangHP(o,t,r=11,k=0){const V=kanvas('bl24');J.atas(V.g,t,{cam:[.0,.05,1150,.02],hem:.42,demam:.6,gigil:.3,dim:.3,meja:0,cahaya:.7,muka:{sad:1,mouth:-.3}});kaburKan(o,V.c,r,1);I.rias(o,[14,14,58],.42,'source-over')}
function hpB(o,t){belakangHP(o,t);const n=A.tik(t,K1),u=lin(t,345.6,348.4),w=lerp(560,640,u),x=CX+60*Math.sin(t*.4),y=lerp(700,610,ease(u)),r=.03*Math.sin(t*.5)-.02;A.hpDekat(o,x,y,w,r,t,(g,w,h)=>A.chat(g,w,h,t,{jam:'23.00',P:LAMA,ketik:T1.slice(0,n),pap:1,tekan:n?n+20:-1,diKetik:t<347.9}),{jempol:1-sj(t,347.8,348.3),gemetar:.8,cahaya:[190,206,255]});I.debu(o,t,36,[196,210,255],.5);const h=w*1.95;return{x:x-w*.22,y:y+h*(.5-.29)-w*.115,w}}
// ---------- C: a street of letters ----------
const PJ=[[347.6,[2.6,1.7,-6.2,3.4,.7,0,1200]],[348.5,[.2,1.05,-3.9,1.1,.72,0,1130]],[350.3,[4.3,.62,-3.5,4.9,.74,0,1130]],[351.9,[4.7,.8,-5.5,4.15,.78,0,1160]],[353.3,[3.5,.72,-4.8,3.1,.74,0,1180]],[354.4,[1.7,.7,-3.7,1.3,.7,0,1180]],[355.6,[.7,1.0,-3.6,.5,.7,0,1160]]];
const FH=1.7,POS=(()=>{let x=0;const P=[];for(const c of T1){const w=HR.tekstur(c===' '?'.':c,0).w*(c===' '?1.35:1)*FH;P.push(x+w/2);x+=w+.035}return P})();
const kursorX=n=>n<=0?-.12:POS[n-1]+HR.tekstur(T1[n-1]===' '?'.':T1[n-1],0).w*FH/2+.1;
function jalanHuruf(o,t){const v=jalur(t,PJ),C=goyang(lihat(v.slice(0,3),v.slice(3,6),v[6]),t,.7),G=o.createLinearGradient(0,0,0,H*.62);G.addColorStop(0,'#0c0f36');G.addColorStop(1,'#343a86');o.fillStyle=G;o.fillRect(0,0,W,H);const nh=HP.filter(h=>t>=h).length,sisa=10-nh;
  // the sleeping keyboard far behind, like a city out of focus; the glass above; rain
  const hz=pr(C,0,0,60).y;I.kabur(o,16,g=>{for(let r=0;r<4;r++)for(let i=0;i<22;i++){const p=pr(C,-34+i*4.2+(r%2)*2,.6+r*2.7,34+r*2),s=p.s*1.5,on=sR(i*3+r*17,3301),a=.35+.3*Math.sin(t*.7+i*1.3+r)*on;rrct(g,rgb(mixc([58,66,158],[130,120,220],on),a),p.x-s,p.y-s*.7,s*2,s*1.4,s*.3)}},1);
  const L1=o.createLinearGradient(0,hz-6,0,H);L1.addColorStop(0,'#2a3076');L1.addColorStop(.5,'#1a1e58');L1.addColorStop(1,'#10133e');o.fillStyle=L1;o.fillRect(0,hz-2,W,H-hz+4);glow(o,CX,hz,1300,[120,140,255],.3,150);
  // the last messages hang in the sky like blurred lanterns
  I.kabur(o,18,g=>{for(const[x,y,w,c]of[[-1.5,4.9,3.6,[255,170,120]],[-.6,3.3,2.7,[255,170,120]],[7.6,4.1,4.2,[140,124,246]]]){const p=pr(C,x,y+.1*Math.sin(t*.6+x),15),s=p.s;rrct(g,rgb(c,.5),p.x-w*s,p.y-.75*s,w*2*s,1.5*s,.7*s)}},1);
  // rounded edge of the input line: a kerb of light
  A.garis3(o,C,[[-8,.0,-1.05],[14,.0,-1.05]],.03,'rgba(150,170,255,.55)');A.garis3(o,C,[[-8,.0,1.5],[14,.0,1.5]],.03,'rgba(150,170,255,.35)');
  I.riakHujan(o,C,t,.55,0,2,2);
  // the thumb that waits above: a slow soft shadow
  const jb=sj(t,349.4,351.6)*(1-sj(t,354.5,355.2)),tk=HP.reduce((a,h)=>Math.max(a,ada(t,h-.05,h+.03,.05,.12)),0);if(jb>0){const sx=CX+430+20*Math.sin(t*.9),sy=-70+90*jb+70*tk;I.kabur(o,20,g=>{g.fillStyle=`rgba(8,9,38,${.62*jb})`;g.beginPath();g.ellipse(sx,sy,330,250+30*tk,.3,0,TAU);g.fill();g.lineWidth=480;g.strokeStyle=`rgba(8,9,38,${.62*jb})`;g.beginPath();g.moveTo(sx+100,sy-120);g.lineTo(sx+700,sy-700);g.stroke()},1)}
  // houses, last to first
  for(let i=0;i<10;i++){const c=T1[i],hi=HP[9-i],d=t-hi,x=POS[i];if(c===' '){const q=pr(C,x,0,.1);if(d<.7){const a=1-sj(d,.15,.7);o.save();o.globalAlpha=a;o.translate(q.x,q.y+q.s*.3*ease(cl(d/.7)));o.rotate(-.5*ease(cl(d/.6))+.02*Math.sin(t*1.4));o.scale(q.s,q.s);st(o,.04,'#4a3a7a',[[0,0],[0,-.36]]);disc(o,'#4f7c96',0,-.55,.2,.24);disc(o,'#74a2b4',-.05,-.62,.11,.12);o.restore()}continue}
    const mk=ej(t,347.75+.07*i,348.3+.07*i),pd=d<0?0:cl(d/.16),j=cl((d-.1)/.72),j2=j*j,on=(1-pd)*(.9+.1*Math.sin(t*1.3+i*2));if(j>=1)continue;HR.rumah(o,C,c,x+.25*j2,0,FH*lerp(.6,1,mk),{on,rot:.9*j2*(i%2?1:-1)+(d<0&&jb>.5?.004*Math.sin(t*9+i)*sj(t,351,352.2):0),turun:.9*j2,a:mk*(1-sm((j-.55)/.45)),cermin:j<.4?1:0});
    if(d<0&&i%3===0){const q=pr(C,x+.1,FH*.76,.1);for(let k=0;k<4;k++){const u=((t*.3+k/4+i*.13)%1);glow(o,q.x+q.s*(.1*Math.sin(u*5+i)+.15*u),q.y-q.s*.55*u,q.s*(.05+.09*u),[210,214,255],.16*Math.sin(Math.PI*u)*mk)}}
    if(d>0&&d<1.2){const q=pr(C,x,0,-.1),u=d/1.2;o.strokeStyle=rgb([170,190,255],.6*(1-u));o.lineWidth=4*(1-u)+1;for(const w of[1,.6]){o.beginPath();o.ellipse(q.x,q.y,q.s*(.15+1.0*u)*w,q.s*(.04+.24*u)*w,0,0,TAU);o.stroke()}for(let k=0;k<12;k++){const a=k*2.4+i,v=cl(d/.7);if(v<1)disc(o,rgb([255,214,140],1-v),q.x+q.s*(.2+.9*v)*Math.cos(a)*(.4+sR(k+i*9,3311)),q.y-q.s*(1.3*v-1.9*v*v)*(.5+.7*sR(k+i*9,3312)),q.s*.018*(1-v*.5))}}}
  // the cursor: a street lamp that breathes at the end of the street
  const xT=HP.reduce((x,h,i)=>lerp(x,kursorX(9-i),ease(lin(t,h,h+.16))),kursorX(10)),cp=pr(C,xT,0,-.05),br=.55+.45*Math.sin(t*3.2)**2;glow(o,cp.x,cp.y-cp.s*.75,cp.s*1.0,[200,218,255],.5*br);o.lineCap='round';o.strokeStyle=rgb([226,234,255],.55+.45*br);o.lineWidth=cp.s*.055;o.beginPath();o.moveTo(cp.x,cp.y-cp.s*.05);o.lineTo(cp.x,cp.y-cp.s*1.42);o.stroke();const G2=o.createLinearGradient(0,cp.y,0,cp.y+cp.s*1.1);G2.addColorStop(0,rgb([200,218,255],.3*br));G2.addColorStop(1,rgb([200,218,255],0));o.strokeStyle=G2;o.beginPath();o.moveTo(cp.x,cp.y+cp.s*.05);o.lineTo(cp.x,cp.y+cp.s*1.1);o.stroke();
  I.hujan(o,t*(1-.55*ada(t,349,352,.8,.3)),.42,{k:.8,sl:.05,l:[0,1,2]});I.debu(o,t,44,mixc([255,214,160],[180,196,255],nh/10),.6);return C}
// ---------- D: what is easier to say ----------
function tanyaD(o,t){const u=lin(t,354.7,358.6),n=A.tik(t,K2),kr=358.22,K_=J.atas(o,t,{cam:[lerp(.40,.34,u),lerp(.12,.09,u),lerp(1000,1080,u),.03+.008*Math.sin(t*.8)],hem:.36,demam:.6,gigil:.35,dim:.4,meja:0,cahaya:.75,pegang:0,muka:{sad:1,mouth:kf(t,[[355,-.45],[356.4,-.3],[357.8,.18],[358.2,.12]]),blink:ada(t,355.4,355.55,.08,.1),ht:.03*Math.sin(t*.7)+.05,ex:.035,tears:.85}});
  const q=K_.muka;glow(o,q[0]+K_.r*1.3,q[1]+K_.r*.6,K_.r*1.2,[200,218,255],.12);J.napas(o,q[0]-K_.r*.3,q[1]+K_.r*.55,K_.r*.9,t,1,{ph:1,dx:-.4});
  const w=lerp(520,560,u),x=CX+400,y=lerp(690,640,ease(u))+6*Math.sin(t*1.1),r=.06+.01*Math.sin(t*.9);A.hpDekat(o,x,y,w,r,t,(g,w,h)=>A.chat(g,w,h,t,{jam:'23.00',P:[...LAMA,{s:T2,saya:1,t:kr,gl:.6}],ketik:t<kr?T2.slice(0,n):'',pap:1,tekan:t<kr&&n?n+40:-1,diKetik:t<kr,titik:sj(t,358.38,358.5)}),{jempol:1-sj(t,358.1,358.35),gemetar:.7,cahaya:[190,206,255]});I.debu(o,t,38,[196,210,255],.5);return K_}
function dasar(o,t){if(t<345.8)return ambilA(o,t);if(t<348.35)return hpB(o,t);if(t<355.5)return jalanHuruf(o,t);return tanyaD(o,t)}
function gambar(o,t){dasar(o,t)}
function frame(t,o){const lap=(f,a,b,path,c=[190,206,255])=>{const u=lin(t,a,b);if(u>0&&u<1){const V=kanvas('lp24');f(V.g,t);A.lubang(o,V.c,path(u),1-u*.5,c)}};const q=dasar(o,t);
  if(t<345.8){A.liuk(o,t,5,4);lap(hpB,345.4,345.8,u=>{const e=ease(u)**1.7,p=q.S(0,.44),w=lerp(q.z*.08,1500,e),h=w*1.95,x=lerp(p[0],CX,e),y=lerp(p[1],CY,e);return g=>g.roundRect(x-w,y-h,w*2,h*2,w*.2)})}
  else if(t<348.35)lap(jalanHuruf,347.85,348.35,u=>{const e=ease(u)**1.5,w=lerp(q.w*.38,1400,e),h=lerp(q.w*.067,900,e),x=lerp(q.x,CX,e),y=lerp(q.y,CY,e);return g=>g.roundRect(x-w,y-h,w*2,h*2,Math.min(w,h)*.98)});
  else if(t<355.5){lap(tanyaD,355.0,355.5,u=>A.bulat(CX-200,CY+60,2100*ease(u)**1.7))}
  bokeh(o,t,9,[[150,170,255],[180,150,255],[255,190,130]],.42,87,12,22,80);akhiri(o,t,{b:t>348.3&&t<355.3?.5:.42,v:.56,vc:[4,7,26]})}
module.exports={frame,gambar,LAMA,T1,T2,belakangHP,tanyaD};
