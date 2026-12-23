// Scene 14 (198.8-214.2): asking for the recipe. Letters lift off the glass and fly home; the reply circles the cook as drawings of light; one word fills the room.
const I=require('./inti.js'),A=require('./alat2.js'),K=require('./dapur.js'),M=require('./makan.js'),KT=require('./kota.js'),A13=require('./adegan13.js'),{L,D,sj,ej,lin,ada,kf,jalur,lihat,goyang,bokeh,sinar,bintang,kabur,kaburKan,akhiri,kanvas,cahaya4,amber,emas}=I;
const {W,H,CX,CY,TAU,cl,lerp,sm,ease,mixc,rgb,pr,poly,glow,at,st,disc,sR,rrct}=L;
const S1='Telur yang biasa itu, bumbunya apa aja? Buat besok.',S2='Bawang, cabai, sama kecap. Garamnya jangan lupa.',S3='Garamnya seberapa?',S4='Secukupnya.';
const K1=A.kunci(S1,200,204.76,1),K3=A.kunci(S3,210.6,211.94,3),B2=205.0,B4=212.2;
const huruf=(g,c,x,y,fs,a,w=.0,rot=0)=>{if(a<=.01||c===' ')return;glow(g,x,y,fs*.95,mixc([200,214,255],[255,200,130],w),.5*a);g.save();g.translate(x,y);g.rotate(rot);g.globalAlpha*=a;g.font=`${fs}px QB`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=rgb(mixc([244,247,255],[255,240,205],w));g.fillText(c,0,0);g.restore()};
const REL=[[198.6,[.1,1.5,-2.3,-.3,1.4,1.2,1100]],[204.9,[-1.3,1.5,-1.55,-.36,1.42,1.2,1180]],[206.5,[-1.15,1.52,-1.75,-.3,1.44,1.25,1160]],[208.4,[.05,1.45,-1.95,-.28,1.46,1.25,1170]],[210.5,[.95,1.55,-1.5,-.2,1.42,1.25,1220]],[212.3,[-.1,1.35,-1.1,-.3,1.5,1.3,1080]],[213,[-.12,1.32,-2.1,-.06,1.64,1.3,1030]],[214.6,[-.02,1.36,-1.45,-.02,1.68,1.3,1040]]];
const kamera=t=>{const v=jalur(t,REL);return goyang(lihat(v.slice(0,3),v.slice(3,6),v[6]),t,.7)};
const HX=(x,s=1)=>({rh:[.075,-1.03],lh:[-.075,-1.03]});
// the cook reading the phone; m = mood
function bacaHP(g,C,t,m={}){const P=K.berdiri(t,{rh:m.rh||[.085,-1.02],lh:[-.085,-1.02],rs:m.rs,ex:m.ex??0,ht:m.ht??.07,hy:m.hy??.015,nx:m.nx||0,...(m.p||{})});if(!m.rh)P.tr={tanpa:1};P.tl={tanpa:1};return K.koki(g,C,t,P,{warm:m.warm??.6,mouth:m.mouth??.3,sad:m.sad??0,talk:m.talk||0,blink:m.blink||0,dim:m.dim??.15,hati:m.hati||0,rims:[[0,-.95,[190,205,255],.55,.8],...(m.rims||[])],lagi:h=>K.hpPunggung(h,0,-1.09,0,1,1,[1,m.rh?0:1])})}
// ---- A, E: the phone near the lens, kitchen behind ----
const latar=(g,t,C)=>{const V=kanvas('lt14');K.belakang(V.g,C,t,{warm:.6,jarum:K.jarum(t)});K.bohlam(V.g,C,t,.6,1);kaburKan(g,V.c,13,1)};
function hpA(o,t){const C=goyang(lihat([-.2+.1*(t-199),1.62,-1.9+.12*(t-199)],[.1,1.55,2.4],1050),t,1);latar(o,t,C);K.depan(o,t,C,.9,9);const n=A.tik(t,K1),u=sj(t,198.6,202.6),w=lerp(560,640,u),x=CX-70+70*u,y=690-40*u,rot=lerp(-.05,.03,u);
  A.hpDekat(o,x,y,w,rot,t,(g,w,h)=>A.chat(g,w,h,t,{jam:'21.00',P:[],ketik:S1.slice(0,n),pap:1,tekan:n?n-1:-1,diKetik:1}),{jempol:1});
  // letters rise from the input line, still in reading order, and stream towards the window
  const h=w*1.95,yi=y+h*(.5-.29)-w*.1;[...S1].forEach((c,i)=>{const q=(t-K1[i]-.12)/1.55;if(q<=0||q>=1)return;const e=q*q*(3-2*q),x0=x+w*(.1+.2*Math.sin(i*1.9)),X=lerp(x0,CX+760+120*Math.sin(i*.8),e)-150*Math.sin(Math.PI*e)*(i%2?1:.4),Y=lerp(yi,170+50*Math.sin(i),e)-90*Math.sin(Math.PI*q);huruf(o,c,X+7*Math.sin(t*3+i),Y,lerp(44,74,Math.sin(Math.PI*cl(q*.8)))*(1-.45*e),cl(q*7)*(1-sm((q-.82)/.18)),0,.25*Math.sin(t*2+i))})}
// ---- B: through the rain ----
const FL=[[202.0,[1.5,4.2,-74,0,5,-30,1000]],[202.7,[-1.2,5.6,-52,1,7,-8,980]],[203.3,[.6,12,-30,-1,13.5,14,980]],[203.9,[1.5,25,-6,0,30,50,980]]];
function hujanB(o,t){const v=jalur(t,FL),C=goyang(lihat(v.slice(0,3),v.slice(3,6),v[6],{roll:.06*Math.sin((t-202)*3)}),t,1.5);o.save();I.gulir(o,C.roll);KT.kota(o,C,t+30,{cermin:.6,kereta:0});
  const P=[...S1].map((c,i)=>{const f=(i-9)*.5+1.5,a=i*.3+t*2.2,R=1.1+.035*Math.max(0,i),q=pr(C,C.x+C.ys*f*3.2+R*Math.cos(a)*1.5,C.y-C.s*f*3.2+R*Math.sin(a)*.8,C.z+C.yc*f*3.2);return {c,q,i}}).filter(p=>p.q.D>1.2).sort((a,b)=>b.q.D-a.q.D);
  o.save();o.globalCompositeOperation='lighter';o.lineCap='round';for(let k=1;k<P.length;k++){const a=P[k-1].q,b=P[k].q;o.strokeStyle='rgba(255,214,150,.16)';o.lineWidth=Math.min(30,b.s*.12);o.beginPath();o.moveTo(a.x,a.y);o.lineTo(b.x,b.y);o.stroke()}o.restore();for(const p of P)huruf(o,p.c,p.q.x,p.q.y,Math.max(34,Math.min(150,p.q.s*.55)),cl((p.q.D-1.2)/.8)*.92,.55,.2*Math.sin(p.i+t));
  I.hujan(o,t,.85,{k:1.4,sl:.12});o.restore();bokeh(o,t,12,[[255,110,180],[130,170,255],amber],.7,31,60)}
// ---- C: a warm phone at home, only hands ----
function rumahC(o,t){const u=t-203.4,C=goyang(lihat([.5+.1*u,1.52,-2.0+.1*u],[1.35,1.42,2.4],1080),t,.9),V=kanvas('rm14');M.ruangMakan(V.g,C,t,{});M.keluarga(V.g,C,t,{});M.mejaPanjang(V.g,C,t,{x0:M.XB,x1:4.35});M.hidangan(V.g,C,t,{uap:t});kaburKan(o,V.c,7,1);
  const w=430+14*u,x=CX+230,y=520,h=w*1.95,masuk=lin(t,203.45,204.4),kirim=204.93;A.tanganRumah(o,x,y,w,t,(g,w,h)=>A.chat(g,w,h,t,{jam:'21.00',hangat:1,rumah:1,P:[{s:S1,t:204.2},{s:S2,saya:1,t:kirim}],pap:1,ketik:t<kirim?S2.slice(0,Math.round(S2.length*lin(t,204.4,kirim-.04))):'',diKetik:1}),{jempol:sj(t,204.35,204.5)});
  [...S1].forEach((c,i)=>{const q=(t-203.38-i*.011)/.72;if(q<=0||q>=1)return;const e=q*q*(3-2*q),X=lerp(-120-60*sR(i,2061),x-w*.3+(i%13)*w*.05,e)+0,Y=lerp(200+260*Math.sin(i*.7),y-h*.02+Math.floor(i/13)*w*.09,e)-150*Math.sin(Math.PI*e);huruf(o,c,X,Y,lerp(84,28,e),cl(q*6)*(1-sm((q-.86)/.14)),.4+.6*e)});I.debu(o,t,30,[255,220,150],.6)}
// ---- D: drawings of light around the cook ----
const BUMBU=[['bawang',205.06,[255,196,150]],['cabai',207.06,[255,140,120]],['kecap',207.92,[255,190,110]],['garam',209.18,[240,240,255]]];
function bumbuD(o,t){const C=kamera(t),P0=[K.TK.x,1.42,K.TK.z];K.belakang(o,C,t,{warm:.62,jarum:K.jarum(t),lihat:.8*Math.sin(t*1.1)});
  const its=BUMBU.map(([n,ta,c],i)=>{const m=ej(t,ta-.1,ta+.7),a=1.0+(t-ta)*.92,r=lerp(.12,1.12,m),x=P0[0]+r*Math.sin(a),z=P0[2]-r*.6*Math.cos(a),y=lerp(1.12,1.56-.46*Math.cos(a)+.05*Math.sin(t*1.3+i*1.7),m);return {n,c,m,x,y,z,i,a,ta}}).filter(q=>q.m>0);
  const gb=q=>{const p=pr(C,q.x,q.y,q.z);if(p.D<.4)return;const pop=1+.5*Math.exp(-Math.max(0,t-q.ta-.1)*4)*Math.sin(cl((t-q.ta)*4)*Math.PI),s=p.s*.42*q.m*pop;for(let k=1;k<12;k++){const b=q.a-k*.07,x=P0[0]+1.12*q.m*Math.sin(b),z=P0[2]-.67*q.m*Math.cos(b),w=pr(C,x,q.y+.46*(Math.cos(q.a)-Math.cos(b)),z);if(w.D>.4&&(z>P0[2])===(q.z>P0[2]))glow(o,w.x,w.y+8*Math.sin(k+t*4),w.s*.06*(1-k/12),q.c,.6*q.m*(1-k/12))}o.save();o.translate(p.x,p.y);o.rotate(.16*Math.sin(t*1.6+q.i));o.scale(Math.cos(q.a*.5)*.25+.8,1);K.lukis(o,q.n,s,q.m,q.c);o.restore();if(q.n==='garam')for(let k=0;k<10;k++){const u=(t*1.1+k/10)%1;disc(o,`rgba(255,255,255,${.9*(1-u)})`,p.x+s*(sR(k,2071)-.5)*.5,p.y+s*(.5+1.0*u),s*.02)}};
  its.filter(q=>q.z>P0[2]).forEach(gb);
  const mo=kf(t,[[205,.2],[206,.5],[208.5,.45],[209.4,.65],[210.4,.3]]);bacaHP(o,C,t,{mouth:mo,ht:kf(t,[[205,.07],[206.4,-.08],[208,.08],[209.6,.0]]),ex:kf(t,[[205,.0],[206.4,-.05],[208,.05],[209.4,.0]]),hy:kf(t,[[205,.015],[205.9,-.01],[209.8,-.01],[210.4,.02]]),blink:ada(t,207.5,207.62,.08,.08),hati:.35*ada(t,205,205.6,.1,.6),rims:its.map(q=>[(q.x-K.TK.x)*.9,-q.y,q.c,.4*q.m*(q.z<P0[2]?1:.4),.75])});
  K.meja(o,C,t,{warm:.62,bahan:{nasi:1,telur:1}});K.bohlam(o,C,t,.6,1);its.filter(q=>q.z<=P0[2]).sort((a,b)=>b.z-a.z).forEach(gb);
  // the message itself, popping out of the phone
  const p=pr(C,K.TK.x+.42,2.12,K.TK.z-.1),a=lin(t,B2,B2+.24),fs=Math.min(50,p.s*.095);if(t<210.2){o.save();o.globalAlpha=1-sj(t,209.8,210.2);const bx=cl(p.x,120,1120)+10*Math.sin(t),by=cl(p.y-fs*3.6,40,250)+8*Math.sin(t*1.3);A.balon(o,bx,by,S2,fs,fs*11.4,false,{a:Math.max(.02,a),gl:.5+.8*(1-sj(t,205,206.2))});o.restore()}
  K.depan(o,t,C,.8)}
// ---- E ----
function hpE(o,t){const u=t-210.4,C=goyang(lihat([.7-.12*u,1.5,-1.7],[.0,1.5,2.4],1080),t,1);latar(o,t,C);const n=A.tik(t,K3),w=590+20*u,x=CX+130-20*u,y=700-14*u,kr=212.05;
  const s=250*ej(t,210.4,211)+0;o.save();o.translate(430,400+14*Math.sin(t*2));o.rotate(.5*sj(t,210.8,211.2)+.16*Math.sin(t*9)*ada(t,211.1,212,.2,.2));K.lukis(o,'garam',s,1,[240,240,255]);o.restore();for(let k=0;k<26;k++){const v=(t*.8+k/26)%1;disc(o,`rgba(255,255,255,${.95*(1-v)})`,430+150*(.5+.5*sR(k,2072))+60*v,330+430*v*v,2+3*sR(k,2073))}
  A.hpDekat(o,x,y,w,.055-.02*u,t,(g,w,h)=>A.chat(g,w,h,t,{jam:'21.00',P:[{s:S1,saya:1,t:0},{s:S2,t:0},{s:S3,saya:1,t:kr},{s:S4,t:B4,gl:1}],ketik:t<kr?S3.slice(0,n):'',pap:1,tekan:t<kr&&n?n+60:-1,diKetik:t<kr}),{jempol:1-sj(t,212.0,212.2),cahaya:mixc([150,166,255],[255,200,130],sj(t,212.2,212.4))})}
// ---- F: one word, one room ----
function kataF(o,t){const C=kamera(t),k=ej(t,212.42,213.0),jt=lin(t,213.72,214.2),r=1+.012*Math.sin(t*3);K.belakang(o,C,t,{warm:lerp(.62,1,k),jarum:K.jarum(t),lihat:0});I.rias(o,[30,10,50],.42*k,'source-over');
  const p=pr(C,-.02,2.12,2.2),fs=p.s*.92*lerp(.25,1,k)*r,x=lerp(pr(C,K.TK.x,1.2,1.2).x,p.x,k),y=lerp(pr(C,K.TK.x,1.2,1.2).y,p.y,k),kata=S4.slice(0,-1),tw=A.lebarT(S4,fs),x0=x-tw/2;
  o.save();o.font=`${fs}px QB`;cahaya4(o,g=>{g.font=`${fs}px QB`;g.textAlign='center';g.textBaseline='middle';for(let i=18;i>=1;i--){const s=1+i*.045;g.save();g.translate(CX,y+fs*.2);g.scale(s,s);g.translate(-CX,-y-fs*.2);g.fillStyle=rgb([255,190,110],.085*(1-i/20));g.fillText(jt>0?kata:S4,x-(jt>0?A.lebarT('.',fs)/2:0),y);g.restore()}},k);o.restore();
  glow(o,x,y,tw*.7,[255,170,84],.42*k,fs*1.9);o.save();o.font=`${fs}px QB`;o.textAlign='left';o.textBaseline='middle';o.lineJoin='round';for(let i=7;i>0;i--){o.fillStyle=rgb(mixc([196,92,70],[255,190,110],1-i/7));o.fillText(kata,x0+i*fs*.008,y+i*fs*.012)}o.strokeStyle='rgba(255,214,140,.9)';o.lineWidth=fs*.03;o.strokeText(kata,x0,y);const G=o.createLinearGradient(0,y-fs*.5,0,y+fs*.5);G.addColorStop(0,'#fffdf0');G.addColorStop(1,'#ffe0a0');o.fillStyle=G;o.fillText(kata,x0,y);o.restore();
  for(let i=0;i<11;i++)sinar(o,x0+tw*(i+.5)/11,y,Math.PI/2+(i-5)*.09+.03*Math.sin(t+i),H*.75,fs*.1,fs*.42,[255,206,130],.075*k*(.7+.3*Math.sin(t*1.7+i*2)));
  const gr=ej(t,213.0,213.4),P={rh:[lerp(.085,.17,gr),lerp(-1.02,-1.76+.012*Math.sin(t*14)*gr,gr)],rs:gr>.5?1:-1};
  bacaHP(o,C,t,{...P,p:gr>0?{ra:[[lerp(.24,.36,gr),lerp(-1.2,-1.5,gr)],P.rh]}:{},mouth:kf(t,[[212.4,.1],[213,.75],[214.2,.6]]),ht:kf(t,[[212.4,.05],[213.2,-.13],[214,-.1]]),ex:kf(t,[[212.4,0],[213,-.02],[213.8,.03]]),hy:-.012,dim:0,hati:.4*k,warm:1,rims:[[0,-2.6,[255,206,130],.9*k,1.5]]});
  K.meja(o,C,t,{warm:lerp(.62,1,k),bahan:{nasi:1,telur:1}});K.bohlam(o,C,t,.6*(1-.6*k),1);
  // its full stop drops to the stove and becomes the spark
  const dw=fs*.115,dx=x0+A.lebarT(kata,fs)+dw*1.15,dy=y+fs*.3,q=pr(C,K.WJ[0],K.MJ.y+.09,K.WJ[1]),v=jt*jt,X=lerp(dx,q.x,jt),Y=lerp(dy,q.y,v)-fs*.5*Math.sin(Math.PI*jt)*(1-jt);if(k>.3){glow(o,X,Y,dw*(4+3*jt),[255,206,130],.9);disc(o,'#fffdf0',X,Y,dw*(1-.35*jt));for(let i=1;i<9&&jt>0;i++){const j=Math.max(0,jt-i*.035);glow(o,lerp(dx,q.x,j),lerp(dy,q.y,j*j)-fs*.5*Math.sin(Math.PI*j)*(1-j),dw*2*(1-i/9),[255,190,110],.6)}}
  I.debu(o,t,70,[255,226,160],.9*k);for(let i=0;i<26;i++){const u=(t*(.2+.2*sR(i,2081))+sR(i,2082))%1;bintang(o,x+(sR(i,2083)-.5)*tw*1.2,y+fs*(.2+1.8*u),fs*.06*(1-u)+2,emas,.8*k*Math.sin(Math.PI*u),t+i)}return C}
function frame(t,o){const lap=(f,a,b,path,c)=>{const u=lin(t,a,b);if(u>0&&u<1){const V=kanvas('lp14');f(V.g,t);A.lubang(o,V.c,path(u),1,c)}};
  if(t<199.75){A13.telurBesar(o,t);const V=kanvas('lp14');hpA(V.g,t);const u=lin(t,198.8,199.75),e=u*u*(3-2*u);A.lubang(o,V.c,A.telurP(CX+20,520,lerp(415,2400,e*e)),1-u,emas);o.save();o.globalAlpha=1-sm(u*3.2);A13.telurBesar(o,t);o.restore()}
  else if(t<202.4){hpA(o,t);lap(hujanB,202.0,202.4,u=>A.bulat(CX+700,200,2100*u*u),[190,210,255])}
  else if(t<203.75){hujanB(o,t);lap(rumahC,203.4,203.75,u=>A.bulat(CX+230,520,1500*u*u),[255,206,140])}
  else if(t<205.0){rumahC(o,t)}
  else if(t<210.62){bumbuD(o,t);{const p=pr(kamera(t),K.TK.x+.42,2.12,K.TK.z-.1),e=ease(lin(t,204.97,205.42));lap(rumahC,204.97,205.42,()=>A.bulat(lerp(CX+230,cl(p.x,120,1120)+230,e),lerp(520,cl(p.y-150,40,250)+90,e),lerp(1420,8,e)),[255,206,140])} // home closes into the new message
    const v=ej(t,210.35,210.62);if(v>0){const V=kanvas('lp14');hpE(V.g,t);const x=W*(1-v);o.drawImage(V.c,x,0);const G=o.createLinearGradient(x-90,0,x+30,0);G.addColorStop(0,'rgba(255,214,150,0)');G.addColorStop(1,'rgba(255,240,210,.8)');o.fillStyle=G;o.fillRect(x-90,0,120,H)}}
  else if(t<212.42){hpE(o,t)}
  else{kataF(o,t);const u=lin(t,212.42,212.8);if(u<1){const V=kanvas('lp14');hpE(V.g,t);o.save();o.globalAlpha=1-sm(u);const s=1+1.6*u*u;o.translate(CX-70,560);o.scale(s,s);o.translate(-CX+70,-560);o.drawImage(V.c,0,0);o.restore();glow(o,CX-70,560,1500,[255,206,130],.6*Math.sin(Math.PI*u))}}
  I.debu(o,t,34,[255,214,160],.45);akhiri(o,t,{b:.18,v:.55,vc:[7,5,24]});I.kontras(o,.3)}
module.exports={frame,huruf,bacaHP,kamera,S1,S2,S3,S4,latar};
