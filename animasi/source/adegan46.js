// Scene 46 (656-670): for those whose lamp is no longer lit. A dark porch, starlight, and a small light that sits down and stays.
const I=require('./inti.js'),JD=require('./jalandepan.js'),SR=require('./serangga.js'),A45=require('./adegan45.js'),T=require('./tiga.js'),{L,D,sj,ej,lin,ada,kf,jalur,lihat,goyang,pose,tokoh,kedip,kanvas,bokeh,sinar,bintang,amber}=I;
const {W,H,CX,CY,TAU,cl,lerp,sm,ease,mixc,rgb,pr,poly,wall,floorY,glow,at,st,disc,sR,rrct}=L;
const GLP={w:'#2b2f64',w2:'#1f2352',r:'#241f4c',r2:'#19173c',t:'#13143a',f:'#262a58'},DUDUK=663.35;
// ---------- sky full of stars ----------
const BT=Array.from({length:620},(_,i)=>{const b=i<330,u=sR(i,5301),v=(sR(i,5302)+sR(i,5303)+sR(i,5304))/3-.5;return b?{x:u*2400-240,y:760-u*900+v*560,r:.7+1.7*sR(i,5305)**3,f:sR(i,5306)*6}:{x:sR(i,5307)*2400-240,y:sR(i,5308)*1080-120,r:.8+2.2*sR(i,5309)**4,f:sR(i,5306)*6}});
function langitB(g,t,o={}){const hz=o.hz??760,fj=o.fajar||0,G=g.createLinearGradient(0,hz-900,0,hz+10);G.addColorStop(0,'#04061c');G.addColorStop(.55,'#0d1240');G.addColorStop(.86,rgb(mixc([30,32,92],[46,66,140],fj)));G.addColorStop(1,rgb(mixc([52,48,116],[112,156,220],fj)));g.fillStyle=G;g.fillRect(-60,-60,W+120,H+120);const dx=o.dx||0,dy=o.dy||0,k=o.k??1;
  g.save();g.globalCompositeOperation='lighter';for(let i=0;i<16;i++){const u=i/15,x=u*2400-240+dx,y=760-u*900+dy+30*Math.sin(i*1.9);glow(g,x,y,300,[[96,104,210],[150,116,200],[100,130,220]][i%3],.10*k,190);if(i%2)glow(g,x+60,y-20,150,[206,196,255],.09*k,90)}g.restore();
  for(const s of BT){const x=s.x+dx,y=s.y+dy;if(x<-20||x>W+20||y<-20||y>hz)continue;const a=k*(.4+.6*Math.sin(t*1.2+s.f)**2)*(1-fj*.55*cl(y/hz));disc(g,rgb([236,240,255],a),x,y,s.r);if(s.r>2.3){glow(g,x,y,s.r*7,[190,206,255],.5*a);bintang(g,x,y,s.r*5,[226,232,255],.4*a,0)}}}
// the ember of the opening scene: same light, same little sparks
function bara(g,x,y,s,t,a=1,o={}){if(a<=0)return;const pu=1+.06*Math.sin(t*2.6)+.03*Math.sin(t*6.1),q=o.tekan||0;glow(g,x,y,s*.95*pu,amber,.55*a);glow(g,x,y,s*.26*pu,[255,236,190],a);disc(g,rgb([255,250,230],a),x,y+s*.01*q,s*.034*pu*(1+.25*q),s*.034*pu*(1-.25*q));for(let i=0;i<14;i++){const u=(t*.42+i/14)%1,an=i*2.4+t*.9;glow(g,x+s*.26*u*Math.cos(an),y+s*.26*u*Math.sin(an)-s*.22*u,s*.032,[255,214,140],.85*(1-u)*a)}}
// ---------- A: the dark porch ----------
function halaman(o,C,t,q={}){const hz=pr(C,C.x+4000*C.ys,0,C.z+4000*C.yc).y;langitB(o,t,{hz,dx:-C.yw*C.f*.9+(q.dx||0),dy:hz-820});D.bukit(o,hz+6,300-C.yw*C.f*.4,'#161848',170,3,.8);D.bukit(o,hz+10,80-C.yw*C.f*.8,'#10123a',90,7,1.4);const G=o.createLinearGradient(0,hz,0,H);G.addColorStop(0,'#14173f');G.addColorStop(1,'#080a24');o.fillStyle=G;o.fillRect(-60,hz-1,W+120,H-hz+80);
  const S=require('./desa.js');for(const[x,z,h]of[[-9,22,6],[7.5,20,5.4],[-13,28,7],[14,26,6.6]])S.kelapa(o,C,x,z,h,t,'#0e1034','#141b48');
  // a path that nobody has swept for a while
  if(I.jalur3(o,C,[[-.75,.0,11],[.75,0,11],[1.0,0,1.0],[-1.0,0,1.0]],.4)){o.fillStyle='#1d2150';o.fill()}for(let i=0;i<9;i++)poly(o,C,[[-.42+.1*sR(i,5321),.01,1.6+i*.95],[.42+.1*sR(i,5322),.01,1.55+i*.95],[.46,.01,2.15+i*.95],[-.44,.01,2.2+i*.95]],'#262b62');
  D.rumah(o,C,0,11,t*.4,{pal:GLP,lit:0,lampu:0,door:0});wall(o,C,-2.75,2.75,0,2.62,9.97,'rgba(9,11,42,.60)');
  // starlight on the ridge of the roof
  const a=pr(C,-2.3,4.5,12.5),b=pr(C,2.3,4.5,12.5),c=pr(C,-3.2,2.64,9.99),d=pr(C,3.2,2.64,9.99);st(o,2.4,'rgba(170,186,255,.55)',[[a.x,a.y],[b.x,b.y]]);st(o,2,'rgba(140,156,240,.38)',[[c.x,c.y],[d.x,d.y]]);
  // fallen leaves on the terrace, tall grass
  for(let i=0;i<34;i++){const x=(sR(i,5323)-.5)*6,z=5+5.5*sR(i,5324),p=pr(C,x,.02,z);if(p.D<.5)continue;o.save();o.translate(p.x,p.y);o.scale(1,.42);o.rotate(sR(i,5325)*6);const s=p.s*.05;o.fillStyle=i%3?'#2f2f5e':'#3b3766';o.beginPath();o.moveTo(-s,0);o.quadraticCurveTo(0,-s*.7,s,0);o.quadraticCurveTo(0,s*.7,-s,0);o.fill();o.restore()}
  o.lineCap='round';for(let i=0;i<230;i++){const sd=i%2?1:-1,x=sd*(1.15+5.5*sR(i,5326)**1.3),z=2.2+8*sR(i,5327),p=pr(C,x,0,z);if(p.D<.5||p.x<-30||p.x>W+30)continue;const h=p.s*(.16+.28*sR(i,5328)),b=h*(.16*Math.sin(t*.8+x*1.7)+.25*(sR(i,5329)-.5));o.strokeStyle=i%5?'#141944':'#27306e';o.lineWidth=Math.max(1.3,p.s*.012);o.beginPath();o.moveTo(p.x,p.y+3);o.quadraticCurveTo(p.x+b*.3,p.y-h*.6,p.x+b,p.y-h);o.stroke()}}
function sendiri(o,t){const u=lin(t,656.6,661.4),e=ease(u),C=goyang(lihat([lerp(.95,.62,e),lerp(.74,1.02,e),lerp(-2.6,-1.35,e)],[lerp(-.18,-.10,e),lerp(2.05,1.86,e),9],lerp(980,1060,e)),t,.3);halaman(o,C,t);
  const kp=sj(t,659.6,660.8),br=.008*Math.sin(t*1.4),P=pose({hip:[0,-.8],neck:[0,-1.45-br],head:[.0,-1.68-br],ht:lerp(.05,-.05,kp),ex:0,rh:[.17,-.80],lh:[-.17,-.80],ra:[[.22,-1.10],[.17,-.80]],la:[[-.22,-1.10],[-.17,-.80]],rl:[[.05,-.4],[.07,-.02]],ll:[[-.05,-.4],[-.07,-.02]]});
  {const p=pr(C,-.55,0,3.1);disc(o,'rgba(4,5,24,.6)',p.x+p.s*.05,p.y+2,p.s*.30,p.s*.05)}
  tokoh(o,C,-.55,0,3.1,P,t,{back:1,noheart:1,aura:.10,dim:.34,tepi:.7,rims:[[-.4,-1.9,[170,186,255],.75,.9],[.4,-1.6,[150,166,250],.45,.8]],shade:[[60,66,150],.42]});return{x:CX,y:CY}}
// ---------- B: the lamp itself, dusty, holding only a star ----------
function kaca(o,t){const u=lin(t,659.8,662.6),e=ease(u);langitB(o,t,{hz:1500,dx:-120*u,dy:120,k:.9});const x=lerp(1010,960,e),y=lerp(330,372,e),s=lerp(1500,1720,e);
  // eave
  o.fillStyle='#0c0d2e';o.fillRect(0,-20,W,70);for(let i=0;i<14;i++){const X=i*150-30-60*u;o.fillStyle='#14163e';o.beginPath();o.moveTo(X,48);o.quadraticCurveTo(X+75,84,X+150,48);o.fill();o.strokeStyle='rgba(150,166,250,.32)';o.lineWidth=2;o.beginPath();o.moveTo(X,48);o.quadraticCurveTo(X+75,84,X+150,48);o.stroke()}
  o.save();o.translate(x,y);o.rotate(.018*Math.sin(t*.9));o.scale(s,s);o.lineCap='round';
  st(o,.012,'#0a0b2a',[[0,-.30],[0,-.18]]);o.fillStyle='#15183f';o.beginPath();o.moveTo(-.034,-.2);o.lineTo(.034,-.2);o.lineTo(.05,-.15);o.lineTo(-.05,-.15);o.fill();const G=o.createLinearGradient(-.21,0,.21,0);G.addColorStop(0,'#4a4f8c');G.addColorStop(.3,'#2c3068');G.addColorStop(1,'#12143a');o.fillStyle=G;o.beginPath();o.moveTo(-.05,-.155);o.lineTo(.05,-.155);o.quadraticCurveTo(.15,-.12,.21,-.015);o.lineTo(-.21,-.015);o.quadraticCurveTo(-.15,-.12,-.05,-.155);o.fill();disc(o,'#0c0e30',0,-.015,.21,.034);o.strokeStyle='rgba(170,186,255,.7)';o.lineWidth=.004;o.beginPath();o.ellipse(0,-.015,.21,.034,0,Math.PI*.05,Math.PI*.72);o.stroke();o.beginPath();o.moveTo(-.2,-.025);o.quadraticCurveTo(-.14,-.115,-.052,-.15);o.stroke();
  // dust lying on the shade
  for(let i=0;i<60;i++){const a=lerp(-1,1,sR(i,5331)),yy=-.15+.125*Math.abs(a)**1.4+.012*sR(i,5332);disc(o,`rgba(176,186,236,${.2+.4*sR(i,5333)})`,a*.185,yy,.0016+.0018*sR(i,5334))}
  // the glass: clear, cold, a filament that has let go; stars and a small visitor mirrored in it
  o.save();o.beginPath();o.ellipse(0,.055,.088,.105,0,0,TAU);const B=o.createRadialGradient(-.03,.01,.01,0,.055,.11);B.addColorStop(0,'rgba(96,108,190,.62)');B.addColorStop(.6,'rgba(34,40,104,.70)');B.addColorStop(1,'rgba(120,136,226,.55)');o.fillStyle=B;o.fill();o.clip();for(let i=0;i<26;i++)disc(o,`rgba(236,240,255,${.4+.6*Math.sin(t*1.3+i)**2})`,-.08+.16*sR(i,5335)-.012*u,-.03+.10*sR(i,5336),.0011+.0013*sR(i,5337));o.fillStyle='#0c0f36';o.beginPath();o.moveTo(-.1,.125);o.quadraticCurveTo(-.03,.108,0,.112);o.quadraticCurveTo(.05,.106,.1,.127);o.lineTo(.1,.2);o.lineTo(-.1,.2);o.fill();
  {const k=.030;o.save();o.translate(.014,.126);o.scale(k,k);disc(o,'#fff',0,-1.68,.24,.25);st(o,.13,'#f2f0ff',[[0,-1.45],[0,-.78]]);for(const z of[-1,1]){st(o,.085,'#e6e4fa',[[0,-1.36],[z*.24,-1.08],[z*.2,-.8]]);st(o,.09,'#e6e4fa',[[0,-.8],[z*.07,-.4],[z*.09,0]])}const hd=.5+.5*Math.sin(t*3.2);glow(o,0,-1.16,.7,[255,130,170],.5+.3*hd);o.restore()}o.restore();
  o.strokeStyle='rgba(206,216,255,.85)';o.lineWidth=.0035;o.beginPath();o.ellipse(0,.055,.088,.105,0,0,TAU);o.stroke();o.lineWidth=.007;o.strokeStyle='rgba(236,240,255,.85)';o.beginPath();o.ellipse(0,.055,.072,.088,0,Math.PI*1.08,Math.PI*1.42);o.stroke();st(o,.0022,'rgba(150,156,206,.9)',[[-.018,-.01],[-.02,.034],[-.026,.05]]);st(o,.0022,'rgba(150,156,206,.9)',[[.018,-.01],[.02,.032],[.012,.044],[.017,.058],[.004,.064]]);
  o.restore();
  // a small web between shade and beam: nobody has touched it for months
  o.save();o.translate(x+s*.155,60);o.scale(-s*.62*-1,s*.62);SR.jaringPojok(o,t*.4,{a:.55,c:[190,202,255],sk:1.3});o.restore();
  // one dry leaf falls past
  {const v=lin(t,660.0,662.8),X=1530-260*v+60*Math.sin(v*9),Y=-40+1050*v;o.save();o.translate(X,Y);o.rotate(1.2*Math.sin(v*8));o.scale(1,.5+.5*Math.abs(Math.cos(v*6)));o.fillStyle='#4a4678';o.beginPath();o.moveTo(-34,0);o.quadraticCurveTo(0,-26,34,0);o.quadraticCurveTo(0,26,-34,0);o.fill();st(o,2,'#2c2a56',[[-32,0],[30,0]]);o.restore()}
  return{x:x,y:y+s*.06}}
// ---------- C: it sits down beside us ----------
const XT=-.40,XB=.36,YS=.46,ZS=8.75;
const undakan=(o,C,hg)=>{const w=(a)=>rgb(mixc(a,[214,132,84],hg));poly(o,C,[[-1.5,0,ZS-.62],[1.5,0,ZS-.62],[1.5,.22,ZS-.62],[-1.5,.22,ZS-.62]],w([30,34,84]));floorY(o,C,-1.5,1.5,.22,ZS-.62,ZS-.25,w([48,54,116]));poly(o,C,[[-1.5,.22,ZS-.25],[1.5,.22,ZS-.25],[1.5,YS,ZS-.25],[-1.5,YS,ZS-.25]],w([34,38,92]));floorY(o,C,-1.5,1.5,YS,ZS-.25,ZS+.9,w([54,60,124]))};
const jatuh=t=>{const u=lin(t,661.7,DUDUK),e=ease(u)**.8,v=t-DUDUK,b=v>0?.05*Math.exp(-v*5)*Math.abs(Math.sin(v*11)):0,g=sj(t,664.15,664.75);return{x:lerp(2.5,XB,e)+.22*Math.sin(u*7)*(1-u)-.17*g,y:lerp(4.2,YS+.085,e)+.25*Math.sin(u*5)*(1-u)+b+.03*Math.sin(Math.PI*g),z:lerp(7.2,ZS-.02,e),u,tk:v>0?Math.exp(-v*6)*Math.cos(v*16):0}};
function duduk(o,t){const u=lin(t,662,666.6),e=ease(u),C=goyang(lihat([lerp(.72,.36,e),lerp(1.22,1.10,e),lerp(4.35,4.95,e)],[lerp(.10,.0,e),lerp(.98,.93,e),ZS],lerp(1180,1290,e)),t,.3),q=jatuh(t),ht=sm(cl((q.u-.35)/.65));
  halaman(o,C,t);const p=pr(C,q.x,q.y,q.z);glow(o,p.x,p.y,p.s*2.3,[255,170,92],.30*ht);undakan(o,C,.42*ht);{const f=pr(C,q.x,YS+.003,ZS+.05);glow(o,f.x,f.y,f.s*.85,[255,196,116],.62*ht*sm(cl(1.2-(q.y-YS)*1.2)),f.s*.22)}
  // the door behind them takes a little of the warmth
  {const d=pr(C,0,1.1,11);glow(o,d.x,d.y,d.s*1.5,[255,160,96],.18*ht)}
  const tol=sj(t,662.5,663.3),se=sj(t,663.7,664.6),br=.009*Math.sin(t*1.5),hg=sj(t,665.0,666.2),P=pose({hip:[0,-YS-.02],neck:[.02+.03*se,-1.09-br],head:[.045+.05*se,-1.315-br],ht:.05+.10*se,ex:lerp(.0,.05,tol),rh:[.16,-.50],lh:[-.15,-.50],ra:[[.225,-.78],[.16,-.50]],la:[[-.215,-.78],[-.15,-.50]],rl:[[.13,-.50],[.125,-.235]],ll:[[-.12,-.50],[-.13,-.235]]});
  {const s=pr(C,XT,YS,ZS-.05);disc(o,'rgba(6,6,28,.5)',s.x-s.s*.12*ht,s.y,s.s*.30,s.s*.05)}
  tokoh(o,C,XT,0,ZS-.22,P,t,{...T.TK,aura:.12,dim:lerp(.30,.05,ht),mouth:lerp(.1,.62,se),sad:lerp(.55,.0,se),blink:Math.max(kedip(t),hg*.0),rims:[[.55,-.95,[255,206,130],.95*ht,1.0],[.5,-.3,[255,180,104],.6*ht,.7],[-.45,-1.3,[160,176,255],.5,.6]],shade:[[70,76,160],.34*(1-ht)]});
  // trail of the fall, then the ember itself, sitting
  for(let i=1;i<16;i++){const a=jatuh(t-i*.045),r=pr(C,a.x,a.y,a.z),k=(1-i/16)*cl((DUDUK+.5-t)/.5+.0)*(q.u>0?1:0);if(k>0)glow(o,r.x,r.y,r.s*.10*(1-i/20),[255,206,130],.55*k)}
  bara(o,p.x,p.y,p.s*.62,t,sj(t,661.75,662.2),{tekan:q.tk});I.debu(o,t,26,[255,220,160],.45*ht);return{x:p.x,y:p.y}}
// ---------- D: together, towards the horizon ----------
function cakrawala(o,t){const u=lin(t,665.8,670.6),e=ease(u),fj=sj(t,667.6,671.5),gr=ej(t,667.55,669.9),zz=lerp(1.0,1.06,e),hz=lerp(640,664,e);langitB(o,t,{hz,fajar:fj*.55,dx:-70*u,dy:-60+18*u});
  // the thin blue line
  {o.save();o.globalCompositeOperation='lighter';const wv=1400*gr+30,x0=CX+70;for(const[h,a,c]of[[150,.22,[70,110,220]],[60,.36,[96,146,240]],[16,.8,[150,196,255]],[4,1,[214,234,255]]]){const G=o.createRadialGradient(0,0,0,0,0,1);G.addColorStop(0,rgb(c,a*gr));G.addColorStop(.55,rgb(c,a*.55*gr));G.addColorStop(1,rgb(c,0));o.save();o.translate(x0,hz);o.scale(wv,h);o.fillStyle=G;o.beginPath();o.arc(0,0,1,Math.PI,TAU);o.fill();o.restore()}o.restore()}
  // far hills, nearer hills, palms
  D.bukit(o,hz+4,120+30*u,rgb(mixc([26,28,82],[44,60,128],fj)),62,2,1.0);D.bukit(o,hz+12,420+60*u,rgb(mixc([18,20,64],[28,38,96],fj)),34,5,1.8);
  const G=o.createLinearGradient(0,hz,0,H);G.addColorStop(0,rgb(mixc([22,24,72],[34,48,108],fj)));G.addColorStop(1,'#070920');o.fillStyle=G;o.fillRect(-20,hz+6,W+40,H);
  // rice terraces: strips of water that hold the sky
  for(let k=0;k<11;k++){const v=(k/11)**1.7,y=hz+14+v*330,h=5+30*v,cx=CX+200*Math.sin(k*2.1)-40*u*(1+3*v),w=lerp(420,1500,v)*(.7+.4*sR(k,5341));o.beginPath();for(let i=0;i<=24;i++){const a=i/24;o[i?'lineTo':'moveTo'](cx+w*(a-.5),y+h*.30*Math.sin(a*7+k*1.3))}for(let i=24;i>=0;i--){const a=i/24;o.lineTo(cx+w*(a-.5),y+h*(.55+.35*Math.sin(a*Math.PI))+h*.25*Math.sin(a*6+k))}o.closePath();const c=mixc([58,64,148],[132,176,240],fj*(1-v*.55)*Math.exp(-(((cx-CX)/700)**2)));o.fillStyle=rgb(c,.62+.2*fj);o.fill();o.strokeStyle=rgb([12,14,48],.8);o.lineWidth=2+4*v;o.stroke();for(let i=0;i<7;i++){const x=cx+w*(sR(i+k*9,5342)-.5)*.8;disc(o,`rgba(226,236,255,${.5*Math.abs(Math.sin(t*1.1+i*2+k))})`,x,y+h*.5,1+2*v,.8+.6*v)}}
  for(const[x,y,s]of[[250,hz+60,1.0],[390,hz+38,.7],[1650,hz+70,1.15],[1770,hz+42,.8],[1500,hz+26,.5]]){o.save();o.translate(x-30*u*s,y);o.scale(s*74,s*74);const sw=.05*Math.sin(t*.9+x);o.strokeStyle='#0b0d30';o.lineCap='round';o.lineWidth=.10;o.beginPath();o.moveTo(0,0);o.quadraticCurveTo(.05,-1.6,.25+sw,-3);o.stroke();for(let i=0;i<9;i++){const a=-Math.PI*(-.10+i*.150)+.05*Math.sin(t*1.2+i),l=1.25+.25*(i%2),X=.25+sw,cx=X+l*.55*Math.cos(a),cy=-3+l*.62*Math.sin(a)-.22,ex=X+l*1.05*Math.cos(a),ey=-3+l*.40*Math.sin(a)+.50;o.strokeStyle=i%2?'#0b0d30':'#12163f';o.lineWidth=.045;o.beginPath();o.moveTo(X,-3);o.quadraticCurveTo(cx,cy,ex,ey);o.stroke();o.lineWidth=.030;o.beginPath();for(let k=1;k<=12;k++){const v=k/12.5,x=(1-v)**2*X+2*v*(1-v)*cx+v*v*ex,y_=(1-v)**2*-3+2*v*(1-v)*cy+v*v*ey,n=.30*Math.sin(Math.PI*(.18+.8*v));o.moveTo(x,y_);o.lineTo(x+.10*Math.cos(a)*n*3,y_+n);o.moveTo(x,y_);o.lineTo(x+.16*Math.cos(a)*n*3+.04,y_-n*.28+.03)}o.stroke()}o.restore()}
  // mist
  for(let i=0;i<9;i++)glow(o,(i*260+t*7)%2300-190,hz+40+34*Math.sin(i*2.2),330,mixc([96,104,190],[140,180,240],fj),.11,34);
  // the two of them on the step, small, from behind
  const X0=lerp(905,896,e),YB=lerp(846,852,e),s=lerp(232,246,e),C=L.fin({x:0,y:1.0,z:-1000/s,f:1000,yw:0,yc:1,ys:0,hy:YB-1.0*0-s*1.0+0});
  const gx=x=>X0+(x)*s;const bs=mixc([18,20,58],[92,56,60],.55);
  glow(o,gx(.42),YB-s*.55,s*2.0,[255,170,92],.34);
  const br=.009*Math.sin(t*1.5),sd=sj(t,666.4,667.6),P=pose({hip:[0,-.02],neck:[.03+.03*sd,-.64-br],head:[.06+.05*sd,-.87-br],ht:.05+.10*sd,ex:0,rh:[.17,-.06],lh:[-.17,-.06],ra:[[.21,-.33],[.17,-.05]],la:[[-.20,-.33],[-.17,-.05]],rl:[[.08,-.02],[.09,.0]],ll:[[-.08,-.02],[-.09,.0]]});
  const C2=L.fin({x:(CX-gx(0))/s,y:(YB-CY)/s,z:-1000/s,f:1000,yw:0,yc:1,ys:0,hy:CY});
  // porch floor in front of the lens
  o.fillStyle='#0a0b28';o.fillRect(-20,YB,W+40,H-YB+20);{const G=o.createRadialGradient(gx(.42),YB+6,8,gx(.42),YB+6,s*2.6);G.addColorStop(0,'rgba(255,186,110,.60)');G.addColorStop(.35,'rgba(214,120,84,.26)');G.addColorStop(1,'rgba(120,70,90,0)');o.fillStyle=G;o.fillRect(-20,YB,W+40,H-YB+20)}for(let i=0;i<8;i++){const x=(i-3.5)*300;st(o,2.2,'rgba(4,5,20,.8)',[[CX+x,YB],[CX+x*1.9,H+10]])}o.fillStyle='rgba(150,176,250,.30)';o.fillRect(-20,YB-2,W+40,2.5);
  o.save();o.beginPath();o.rect(0,0,W,YB+1);o.clip();tokoh(o,C2,0,0,0,P,t,{back:1,noheart:1,aura:.10,dim:.12,tepi:.7,rims:[[.55,-.45,[255,206,130],.95,.9],[-.35,-.95,rgbA(fj),.7,.6]],shade:[[70,76,160],.22]});o.restore();
  {const x=gx(.42)-s*.05*sd,y=YB-s*.075+s*.008*Math.sin(t*2);bara(o,x,y,s*.60,t,1)}
  // long soft shadow towards us
  {const x=gx(-.12);const G=o.createLinearGradient(0,YB,0,H);G.addColorStop(0,'rgba(4,4,20,.62)');G.addColorStop(1,'rgba(4,4,20,0)');o.fillStyle=G;o.beginPath();o.moveTo(x-s*.12,YB);o.lineTo(x+s*.20,YB);o.lineTo(x-s*.30,H);o.lineTo(x-s*1.2,H);o.fill()}
  // posts of the porch keep the sides quiet
  for(const[x,w]of[[-10-24*u,120],[1812+24*u,120]]){const G=o.createLinearGradient(x,0,x+w,0);G.addColorStop(0,'#060720');G.addColorStop(1,'#0d0f34');o.fillStyle=G;o.fillRect(x,-10,w,H+20)}o.fillStyle='#070822';o.fillRect(-20,-20,W+40,56);
  return{x:gx(.42),y:YB,hz}}
const rgbA=k=>mixc([160,176,255],[190,220,255],k).map(Math.round);
const S=[{a:0,f:A45.terang},{a:658.2,d:.95,f:sendiri},{a:660.55,d:.6,f:kaca},{a:662.35,d:.6,f:duduk,p:T.iris(q=>q.x,q=>q.y),c:[190,206,255]},{a:666.55,d:.8,f:cakrawala}];
function gambar(o,t){return T.urut(o,t,S,'tr46')}
function frame(t,o){o.save();gambar(o,t);o.restore();T.selesai(o,t,{b:.16,k:.28})}
module.exports={frame,gambar,cakrawala,bara,langitB};
