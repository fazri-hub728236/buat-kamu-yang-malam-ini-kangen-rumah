// Scene 57 (803-815): "hug yourself". The character folds its own arms around itself, the child in its heart hugs back, and everything that helped through this night circles slowly around the two of them.
const I=require('./inti.js'),P=require('./pagi.js'),AN=require('./anatomi.js'),T=require('./tiga.js'),Z=require('./surat.js'),A5=require('./adegan5.js'),A48=require('./adegan48.js'),A55=require('./adegan55.js'),A56=require('./adegan56.js'),PL=require('./peluk.js'),N=require('./lentera.js'),{L,D,sj,ej,lin,ada,kf,lihat,goyang,bokeh,sinar,bintang,tokoh,kedip,pose}=I;
const {W,H,CX,CY,TAU,cl,lerp,sm,ease,mixc,rgb,pr,glow,at,st,disc,sR,fig,BAPAK,IBU,ADIK,HEART}=L;
const PELUK=804.30,DETAK=805.60,lp=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k)],detak=t=>ada(t,DETAK,DETAK+.10,.05,.22)+.75*ada(t,DETAK+.30,DETAK+.40,.05,.35);
// the hug rocks very slowly from side to side; g = how much
const goyangP=(t,g)=>g*(.022+.030*Math.sin((t-804.6)*TAU/3.6));
// ---------- the hug, still on the roof ----------
const KA=[[802.4,[.55,1.36,-.35,.06,1.10,3,1040]],[804.4,[.26,1.22,.72,.02,1.04,3,1100]],[807,[-.10,1.12,1.40,-.01,.99,3,1130]]];
function peluk(o,t){const C=T.kam(t,KA,.4),k=lerp(0,.5,sj(t,803.15,803.75))+lerp(0,.5,ej(t,803.7,PELUK+.12)),d=detak(t),h=sj(t,PELUK-.1,PELUK+.8);A56.dak(o,C,t,.31,{hangat:.80,sx:330});for(const q of A56.URUT)A56.orangB(o,C,t,q);I.kaburKan(o,o.canvas,lerp(1.5,5,sj(t,803,804)),1);const c=pr(C,0,1.02,2.72);
  glow(o,c.x,c.y,c.s*1.5,[255,190,130],.30*h+.25*d);
  // the page it was reading opens its wings and flies on
  {const e=lin(t,803.05,804.9),p=pr(C,0,.92,2.5);if(e<1)Z.lipatan?P.burung(o,p.x+e*760,p.y-e*680+60*Math.sin(e*6),p.s*lerp(.05,.20,sm(e*3)),t,{d:1,r:-.3,v:1.4,a:sm(e*8)*(1-sm((e-.8)/.2))}):0}
  // both arms wrap around the body, each hand on the opposite upper arm; the shoulders rise a little, the head leans to one side
  const ck=sm(cl(k*2-1)),fi=goyangP(t,ck),HP=[0,-.53],tb=(x,y)=>[HP[0]+x*Math.cos(fi)-y*Math.sin(fi),HP[1]+x*Math.sin(fi)+y*Math.cos(fi)],nap=.006*Math.sin(t*1.75),NK=tb(0,-.640-nap),KP=tb(.030*ck,-.852+.014*ck-nap*1.4),Q=pose({hip:HP,neck:NK,head:KP,ht:fi+.15*ck+.012*Math.sin(t*.9),ex:-.006*ck,rl:[[.1,-.5],[.09,-.02]],ll:[[-.1,-.5],[-.09,-.02]]});Q.tanpaLengan=1;const g0=pr(C,0,0,2.3);disc(o,'rgba(40,14,60,.35)',g0.x,g0.y,g0.s*.26,g0.s*.06);
  for(const[a,m]of[[DETAK,1],[DETAK+.30,.6]]){const u=lin(t,a,a+1.0);if(u<=0||u>=1)continue;o.save();o.translate(c.x,c.y);o.strokeStyle=rgb([255,190,200],.75*m*(1-u));o.lineWidth=c.s*.030*(1-u)+1;const s=c.s*(.25+1.5*ease(u));o.beginPath();for(let i=0;i<=50;i++){const w=i/50*TAU,x=.0625*16*Math.sin(w)**3*s,y=-.0625*(13*Math.cos(w)-5*Math.cos(2*w)-2*Math.cos(3*w)-Math.cos(4*w))*s;o[i?'lineTo':'moveTo'](x,y)}o.stroke();o.restore()}
  tokoh(o,C,0,0,2.72,Q,t,{...T.TK,mouth:kf(t,[[803,.7],[804.2,.3],[805.2,.9]]),blink:Math.max(kedip(t),sj(t,803.9,804.35)),tears:.35,aura:.22+.2*h,auraC:[255,206,160],dim:0,hati:.10*h+.42*d,hs:1+.12*d,rims:[[-.7,-1.3,[255,206,150],.6,1.0],[0,-1.0,[255,190,170],.12*h+.3*d,.5]],shade:[[190,110,140],.07],lagi:q=>PL.pelukDiri(q,NK,fi,k,t)});
  for(let i=0;i<34;i++){const a=PELUK+.9*sR(i,8701),q=lin(t,a,a+1.6);if(q<=0||q>=1)continue;const w=sR(i,8702)*TAU,r=c.s*lerp(.25,1.1,ease(q));P.titik(o,c.x+r*Math.cos(w),c.y+r*.8*Math.sin(w)-c.s*.25*q,2.6,[255,226,180],Math.sin(Math.PI*q))}
  I.debu(o,t,50,[255,226,190],.7);bokeh(o,t,10,[[255,206,140],[255,170,170],[210,180,255]],.55,321,14,30,110);return{x:c.x,y:c.y-c.s*.02,s:c.s}}
// ---------- inside the heart: the child holds on to the arms ----------
const NAIK=807.35,GK={j:[[.52,.86,.44],[.56,.92,.48],[.62,.96,.50],[.70,.98,.50]],s:.26,t:[.60,.28,.24,.28,.35]};
function dalam(o,t){const u=lin(t,806.0,810.4),d=.5+.5*Math.sin((t-DETAK)*TAU/1.1-1),k=ej(t,806.75,NAIK+.35),tp=ej(t,805.60,806.95),s=lerp(478,522,ease(u)),x=CX+lerp(16,-14,u),y=lerp(492,474,u)+4*Math.sin(t*.9);A48.RONGGA(o,t,1,3-6*u);for(let i=0;i<5;i++)sinar(o,x+(i-2)*340,-160,Math.PI/2+(2-i)*.16+.03*Math.sin(t*.5+i),1500,30,170,[255,200,150],.13);bokeh(o,t,9,[[255,190,140],[255,150,190]],.5,57,8,30,120);
  A48.hatiIkat(o,x,y,s,t,{anak:0});glow(o,x,y-s*.05,s*1.05,[255,214,190],.34);const hg=ada(t,NAIK,NAIK+.4,.3,1.6);glow(o,x,y,s*1.7,[255,190,130],.24*hg+.07*d);
  // both of them on their own layer: they rock together, slowly, around the place where they sit
  const V=I.kanvas('dekap57'),g=V.g,fi=goyangP(t,1)*.9,nf=.5+.5*Math.sin(t*1.75),Z=lerp(1.0,1.07,ease(u)),B=620*Z,K_=352*Z,bx=x,by=y+s*.80,R_=(a,b)=>[bx+a*Math.cos(fi)-b*Math.sin(fi),by+a*Math.sin(fi)+b*Math.cos(fi)];
  // the big one behind: it is the character itself, the same arms as before; its cheek rests on the child's head
  const N0=R_(-6*Z,-404*Z-3*nf),NB=[N0[0],N0[1]],tunduk=ej(t,806.5,807.7),Pb=pose({hip:[0,0],neck:[0,-.655],head:[-.030-.020*tunduk,-.868+.022*tunduk],ht:-.10-.10*tunduk,ex:.006,rl:[[.03,.3],[.03,.6]],ll:[[-.03,.3],[-.03,.6]]});Pb.tanpaLengan=1;g.save();g.translate(N0[0],N0[1]);g.rotate(fi);g.scale(B,B);g.translate(0,.655);L.me6(g,Pb,t,{dim:0,mouth:.9,blink:1,noheart:1});g.restore();
  // it stands behind: a little rosier and darker than the child
  const teduh=(c,al)=>{g.save();g.globalCompositeOperation='source-atop';g.fillStyle=rgb(c,al);g.fillRect(0,0,W,H);g.restore()};teduh([236,170,206],.20);
  // arms: k 0 open, 1 closed around the child
  const pb=(a,b)=>{const q=[a*B,b*B];return[NB[0]+q[0]*Math.cos(fi)-q[1]*Math.sin(fi),NB[1]+q[0]*Math.sin(fi)+q[1]*Math.cos(fi)]},bk=(a,b)=>PL.q3(a,PL.lp(a,b,.5).map((v,i)=>v+[0,.16][i]),b,tp),kn={S:[.072,.060],E:bk([.395,.215],[.252,.352]),W:bk([.560,.040],[.018,.366-.004*nf])},kr={S:[-.072,.060],E:bk([-.395,.205],[-.250,.384]),W:bk([-.560,.030],[-.014,.450-.004*nf])},rr=[.045*B,.044*B,.034*B],uB=.128*B,WB={c0:[253,241,247],c1:[230,220,243]},HB_={c0:[253,242,248],c1:[240,231,247],c2:[247,237,247]};PL.bahu(g,(a,b)=>Array.isArray(a)?pb(...a):pb(a,b),{kn,kr},.045,'#fbeef5');
  const lk=(a,m,tahap)=>{const S1=pb(...a.S),E1=pb(...a.E),W1=pb(...a.W),J=PL.alur(S1,E1,W1,rr,.34),an=Math.atan2(W1[1]-E1[1],W1[0]-E1[0]);if(tahap===1){PL.tabung(g,J,{bay:.8,w:WB});return}PL.tabung(g,J.slice(16),{ys:J.map(p=>p.y),bay:1,lipat:0,mulus:1,w:WB});PL.tanganP(g,W1[0]-Math.cos(an)*uB*.05,W1[1]-Math.sin(an)*uB*.05,an+m*lerp(0,.10,tp),uB,AN.campur(PL.LEPAS,GK,tp),m,{bay:tp,warna:HB_})};
  lk(kr,-1,1);lk(kn,1,1);
  // the child sits in front, leans back and lets its head sink against the arm
  const reb=k,Nc=R_(2*Z,-262*Z-2*nf),Pc=pose({hip:[0,-.80],neck:[0,-1.40],head:[.052*reb,-1.655+.022*reb],ht:.05+.20*reb+.012*Math.sin(t*1.1),rl:[[.08,-.4],[.075,-.02]],ll:[[-.08,-.4],[-.075,-.02]]});Pc.tanpaLengan=1;const T0=[Nc[0],Nc[1]];
  {const c=Nc,rx=K_*.24;g.save();g.globalCompositeOperation='source-atop';g.filter=`blur(${22*Z}px)`;g.fillStyle='rgba(120,110,190,.36)';g.beginPath();g.arc(c[0]+K_*.05*reb,c[1]-K_*.235,K_*.205,0,TAU);g.fill();g.restore()}
  g.save();g.translate(T0[0],T0[1]);g.rotate(fi);g.scale(K_,K_);g.translate(0,1.40);L.me6(g,Pc,t,{dim:0,mouth:lerp(.5,1,k),blink:Math.max(kedip(t),sj(t,NAIK-.35,NAIK+.05))});g.restore();
  const pc=(a,b)=>{const q=[a*K_,b*K_];return[T0[0]+q[0]*Math.cos(fi)-q[1]*Math.sin(fi),T0[1]+q[0]*Math.sin(fi)+q[1]*Math.cos(fi)]},rc=[.036*K_,.031*K_,.027*K_];
  // small arms, then the big ones over them, then the small hands on top: the child holds on
  const ak=(m,tahap)=>{const S1=pc(m*.062,.062),E1=pc(m*lerp(.165,.150,k),lerp(.335,.355,k)),W1=pc(m*lerp(.080,.075,k),lerp(.215,.250,k)),J=PL.alur(S1,E1,W1,rc,.34),an=Math.atan2(W1[1]-E1[1],W1[0]-E1[0]);if(tahap===1)PL.tabung(g,J,{bay:.8});return{J,W1,an}};
  ak(-1,1);ak(1,1);lk(kr,-1,2);lk(kn,1,2);
  for(const m of[-1,1]){const w=pc(m*lerp(.080,.100,k),lerp(.215,.205,k)),uu=.098*K_,a0=-.95,a1=-.62;PL.tanganP(g,w[0],w[1],m>0?Math.PI-lerp(a0,a1,k)+fi:lerp(a0,a1,k)+fi,uu,AN.campur(PL.LEPAS,PL.RANGKUL,k),m,{bay:k})}
  // light of the heart on both; the lower edge melts into the glow
  g.save();g.globalCompositeOperation='source-atop';for(const[a,b,r_,c,al]of[[x-s*.55,y-s*.75,s*1.0,[255,206,176],.26],[x+s*.7,y+s*.1,s*.8,[255,170,190],.26]]){const G=g.createRadialGradient(a,b,0,a,b,r_);G.addColorStop(0,rgb(c,al));G.addColorStop(1,rgb(c,0));g.fillStyle=G;g.fillRect(0,0,W,H)}g.globalCompositeOperation='destination-in';const M_=g.createLinearGradient(0,by-78*Z,0,by+46*Z);M_.addColorStop(0,'rgba(0,0,0,1)');M_.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=M_;g.fillRect(0,0,W,H);g.restore();
  I.kaburKan(o,V.c,20,.16,'lighter');o.drawImage(V.c,0,0);
  for(let i=0;i<46;i++){const a=NAIK+1.6*sR(i,8711),q=lin(t,a,a+1.5);if(q<=0||q>=1)continue;const w=sR(i,8712)*TAU;P.titik(o,x+s*lerp(.8,2.0,ease(q))*Math.cos(w),y+s*lerp(.7,1.3,ease(q))*Math.sin(w)-60*q,3,[255,230,180],Math.sin(Math.PI*q))}
  I.debu(o,t,50,[255,226,200],.8);return{x,y}}
// ---------- never really alone ----------
const HADIR=[]; // who stands behind: x, z, kind
{const B=[[-.78,1.15,'s'],[.80,1.20,1,'b'],[-1.62,1.45,2],[1.66,1.42,3],[-.35,2.1,4],[-2.55,1.55,5],[2.55,1.6,6],[-.95,2.35,7],[1.0,2.4,8],[-3.35,2.0,9],[3.4,2.1,10],[-2.05,2.75,11],[2.1,2.8,12],[-.1,3.1,13],[-3.1,3.3,14],[3.2,3.4,15],[-1.2,3.7,16],[1.3,3.8,17],[-4.4,2.8,18],[4.5,2.9,19],[-4.2,4.2,20],[4.3,4.3,21],[-2.3,4.6,22],[2.4,4.7,23],[0,4.6,24]];B.sort((a,b)=>b[1]-a[1]).forEach(q=>HADIR.push(q))}
const RUPA=[{...BAPAK},{...ADIK},{...IBU},...A55.F,...A56.ORG.map(q=>q.f)];
function langitH(o,C,t){const G=o.createLinearGradient(0,0,0,H);const hz=pr(C,C.x+Math.sin(C.yw)*80,0,C.z+Math.cos(C.yw)*80).y,h=cl(hz/H,.1,.95);G.addColorStop(0,'#0c0d36');G.addColorStop(h*.55,'#3a2470');G.addColorStop(h*.86,'#a2507c');G.addColorStop(h,'#f0996c');G.addColorStop(Math.min(1,h+.012),'#7a3a66');G.addColorStop(1,'#1c1140');o.fillStyle=G;o.fillRect(0,0,W,H);
  for(let i=0;i<220;i++){const a=C.yw+(sR(i,8721)-.5)*2.6,e=.03+1.0*sR(i,8722),p=pr(C,C.x+90*Math.sin(a),2+90*Math.tan(e*.75),C.z+90*Math.cos(a));if(p.D<1||p.y>hz)continue;disc(o,rgb([255,240,220],(.25+.6*Math.abs(Math.sin(t*.9+i*1.7)))*cl((hz-p.y)/260)),p.x,p.y,.8+1.9*sR(i,8723)**2);if(i%27===0)bintang(o,p.x,p.y,16+6*Math.sin(t*2+i),[255,234,200],.8*cl((hz-p.y)/260),t*.1+i)}
  // bands of light across the still water
  for(let i=0;i<30;i++){const z=1+sR(i,8724)*26,x=(sR(i,8725)-.5)*26,p=pr(C,x,0,z);if(p.D<.6||p.y>H+20)continue;const w=p.s*(.7+1.6*sR(i,8726)),k=.5+.5*Math.sin(t*1.1+i*2);o.fillStyle=rgb([255,190,140],.16*k);o.beginPath();o.ellipse(p.x+14*Math.sin(t*.6+i),p.y,w,Math.max(1,p.s*.012),0,0,TAU);o.fill()}return hz}
// everything that circles: 50 lanterns, letters, stars, birds
const PUTAR=[];for(let n=0;n<104;n++){const k=n<50?'l':n<74?'s':n<88?'b':n<96?'p':'c';PUTAR.push({n,k,a:n*2.39996,r:1.9+2.5*Math.sqrt(((n*.754877)+.2)%1),y:.35+3.5*(((n*.56984)+.37)%1),v:(.15+.07*sR(n,8731))})}
function putaran(o,C,t,muka,al){const Q=[],tx=pr(C,0,1,0).x;for(const q of PUTAR){const a=q.a-(t-809)*q.v,x=q.r*Math.sin(a),z=q.r*Math.cos(a)*.9,fr=sm(cl((muka-pr(C,x,1,z).D)/1.6)),y=q.y+.10*Math.sin(t*.9+q.n)+fr*(q.y>1.5?1.0:-.15),p=pr(C,x,y,z);if(p.D<.9)continue;if((p.D<muka)!==(al==='depan'))continue;const tg=al==='depan'?cl((Math.abs(p.x-tx)-p.s*.55)/(p.s*.5)):1;Q.push([p.D,q,p,a,tg])}Q.sort((a,b)=>b[0]-a[0]);for(const[D_,q,p,a,tg]of Q){const f=cl((D_-1.5)/.9)*sm(tg),m=sj(t,809.4+.012*q.n,810.2+.012*q.n)*f;if(m<=0)continue;if(q.k==='l')N.lentera(o,p.x,p.y,p.s*.40,t,{nyala:1,a:m,sd:q.n,rot:.07*Math.sin(t*.9+q.n),gl:.30});else if(q.k==='s')Z.lembar(o,p.x,p.y,p.s*.22,.35*Math.sin(t*.8+q.n),.35+.65*Math.abs(Math.cos(t*.7+q.n)),{sd:q.n,k:-1,t,a:m,gl:.7});else if(q.k==='b')bintang(o,p.x,p.y,p.s*(.10+.02*Math.sin(t*3+q.n)),[255,236,180],m,t*.3+q.n);else if(q.k==='p')P.burung(o,p.x,p.y,p.s*.17,t+q.n,{d:Math.cos(a)>0?-1:1,r:-.1,v:1.1,a:m});else Z.bangau(o,p.x,p.y,p.s*.24,.1*Math.sin(t+q.n),t+q.n,m)}}
const KC=[809.4,815.6];
function semua(o,t){const u=lin(t,...KC),e=sm(u),an=lerp(.62,-.50,e),r=lerp(3.3,4.9,sm(cl(u*1.15))),C=goyang(lihat([r*Math.sin(an),lerp(1.15,1.75,e),-r*Math.cos(an)],[.1*Math.sin(an),lerp(1.22,1.42,e),.4],lerp(1060,960,e),{roll:-.025+.05*u}),t,.5);langitH(o,C,t);const c0=pr(C,0,1.0,0);
  // light that rises behind them all
  const bk=sj(t,811.7,813.7),b0=pr(C,0,1.2,5);glow(o,b0.x,b0.y,b0.s*7.5,[255,180,110],.13*bk+.08,b0.s*2.6);for(let i=-3;i<=3;i++)sinar(o,b0.x+i*b0.s*1.6,H*.98,-Math.PI/2+i*.13+.02*Math.sin(t*.6+i),1500,40,230,[255,200,140],.06*bk);
  putaran(o,C,t,c0.D,'belakang');
  // they are drawn as one crowd, then only their light is left: bright shoulders, feet that melt into the water
  const V=I.kanvas('hadir57'),h_=V.g,titikB=[];let y0=H,y1=0;HADIR.forEach(q=>{const nr=q[2]==='s'?0:q[2],a=811.75+.075*((nr*7)%25),k=sj(t,a,a+.8);if(k<=0)return;const p=pr(C,q[0],0,q[1]);if(p.D<1)return;const s=p.s,dk=cl((q[1]-1)/4);y0=Math.min(y0,p.y);y1=Math.max(y1,p.y);
    const warna={c1:mixc([255,236,190],[250,196,160],dk),c2:mixc([255,168,112],[206,110,130],dk),rims:[[-Math.sign(q[0]||1)*.35,-1.35,[255,252,232],.85,.62]],r:1.0,h:2.2},gb=h=>{h.rotate(.008*Math.sin(t*.8+nr));if(q[2]==='s')I.sosok(h,{br:.006*Math.sin(t*1.5),L:[[-.27,-1.02],[-.20,-.76]],R:[[.30,-1.10],[.46,-1.24]],ht:.08});else{const f=RUPA[(nr-1)%RUPA.length];fig(h,f,{h:f===RUPA[1]?.9:1,d:.1*Math.sign(-q[0]||1),v:0,plain:1},t+nr)}};
    h_.save();h_.globalAlpha=k;I.siluet(h_,p.x,p.y,s,gb,warna);h_.restore();const hp=Math.sin(Math.PI*cl((t-a)/.9));if(hp>0&&k<1)for(let j=0;j<8;j++)titikB.push([p.x+s*.4*(sR(nr*9+j,8741)-.5),p.y-s*(.1+1.6*sR(nr*9+j,8742))-30*k,hp])});
  if(y1>0){const sG=pr(C,0,0,2.4).s;h_.save();h_.globalCompositeOperation='destination-in';const G=h_.createLinearGradient(0,y0-sG*.62,0,y1+2);G.addColorStop(0,'rgba(0,0,0,1)');G.addColorStop(1,'rgba(0,0,0,.10)');h_.fillStyle=G;h_.fillRect(0,0,W,H);h_.restore();I.kaburKan(o,V.c,14,.55,'lighter');o.save();o.globalAlpha=.90;o.drawImage(V.c,0,0);o.restore();for(const q of titikB)P.titik(o,q[0],q[1],2.6,[255,240,200],q[2])}
  // ring of light on the water, the character, its reflection
  const g0=pr(C,0,0,0),el=Math.max(.1,Math.abs(C.y/g0.D)),d=.5+.5*Math.sin((t-DETAK)*TAU/1.1-1);for(let i=0;i<3;i++){const q=((t*.35+i/3)%1);o.strokeStyle=rgb([255,216,160],.45*(1-q));o.lineWidth=g0.s*.02*(1-q)+1;o.beginPath();o.ellipse(g0.x,g0.y,g0.s*(.3+2.4*q),g0.s*(.3+2.4*q)*el,0,0,TAU);o.stroke()}glow(o,g0.x,g0.y,g0.s*1.2,[255,206,150],.5,g0.s*.34);
  const fi=goyangP(t,1),nap=.006*Math.sin(t*1.75),HP=[0,-.80],tb=(x,y)=>[HP[0]+x*Math.cos(fi)-y*Math.sin(fi),HP[1]+x*Math.sin(fi)+y*Math.cos(fi)],NK=tb(0,-.650-nap),KP=tb(.030,-.858-nap*1.4),Q=pose({hip:HP,neck:NK,head:KP,ht:fi+.14+.012*Math.sin(t*.9),ex:-.05*Math.sin(an),rl:[[.062,-.41],[.085,-.02]],ll:[[-.062,-.41],[-.085,-.02]]});Q.tanpaLengan=1;
  const kw={...T.TK,mouth:.9,blink:lerp(1,Math.max(kedip(t),0),sj(t,813.2,813.7)),tears:.2,aura:.30,auraC:[255,214,170],dim:0,hati:.10+.18*d,rims:[[0,-2,[255,226,180],.5,.8],[Math.sign(an)*-.6,-1.0,[255,190,140],.55,.9]],shade:[[190,110,150],.06],lagi:q=>PL.pelukDiri(q,NK,fi,1,t)};
  o.save();o.globalAlpha=.30;o.translate(0,2*g0.y);o.scale(1,-1);tokoh(o,C,0,0,0,Q,t,{...kw,aura:0,hati:0});o.restore();tokoh(o,C,0,0,0,Q,t,kw);
  // the child waves from inside: a tiny light next to the heart
  const hp=pr(C,.02,1.14,0);glow(o,hp.x,hp.y,hp.s*.34,[255,226,190],.16+.14*d);
  putaran(o,C,t,c0.D,'depan');I.debu(o,t,60,[255,230,190],.9);bokeh(o,t,9,[[255,206,140],[255,170,170],[210,180,255]],.5,327,14,30,110);return{x:c0.x,y:c0.y-c0.s*.15}}
const S=[{a:0,f:A56.baca},{a:803.42,d:.42,f:peluk},{a:806.45,d:.5,f:dalam,p:T.iris(q=>q.x,q=>q.y),c:[255,190,200]},{a:810.15,d:.6,f:semua}];
function gambar(o,t){return T.urut(o,t,S,'tr57')}
function frame(t,o){o.save();gambar(o,t);o.restore();T.selesai(o,t,{b:.16,k:.24})}
// the same self-hug, sitting, for the window in the city (scene 58)
function pelukDuduk(t,HP=[0,-.53]){const fi=goyangP(t,1),nap=.006*Math.sin(t*1.75),tb=(x,y)=>[HP[0]+x*Math.cos(fi)-y*Math.sin(fi),HP[1]+x*Math.sin(fi)+y*Math.cos(fi)],NK=tb(0,-.640-nap),KP=tb(.030,-.838-nap*1.4),Q=pose({hip:HP,neck:NK,head:KP,ht:fi+.15+.012*Math.sin(t*.9),ex:.03,rl:[[.1,-.5],[.09,-.02]],ll:[[-.1,-.5],[-.09,-.02]]});Q.tanpaLengan=1;return{Q,lagi:q=>PL.pelukDiri(q,NK,fi,1,t)}}
module.exports={frame,gambar,semua,pelukDuduk};
