// Large portraits of the older man and the older woman: same design as the small figures, but with real strands of hair that can turn white, and cheeks and backs that change with the years.
const I=require('./inti.js'),{L}=I;const {TAU,cl,lerp,sm,ease,mixc,rgb,glow,st,disc,sR,rrct,lids}=L;
const HITAM=[58,40,58],PUTIH=[246,242,250];
const helai=(g,P,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(P[0],P[1]);g.quadraticCurveTo(P[2],P[3],P[4],P[5]);g.stroke()};
// one strand turns white from root to tip; u 0..1 of the whole change, i its number
const warnaH=(u,i,k0=.16)=>{const a=sR(i,4101);return cl((u*1.5-a*.95)/.4)*1+(a<k0?(1-cl((u*1.5-a*.95)/.4))*.85:0)};
function rambut(g,H,u,o={}){const S=[];for(const q of H){const p=warnaH(u,q.i),c=mixc(mixc(HITAM,[92,66,84],sR(q.i,4102)*.7),PUTIH,p);S.push([q,c,p])}for(const[q,c,p]of S){helai(g,q.P,q.w,rgb(c));if(p>.02&&p<.98&&o.kilau!==0){const k=p,x=(1-k)**2*q.P[0]+2*k*(1-k)*q.P[2]+k*k*q.P[4],y=(1-k)**2*q.P[1]+2*k*(1-k)*q.P[3]+k*k*q.P[5];(o.K||(o.K=[])).push([x,y,q.i])}}
  g.strokeStyle=rgb([255,250,240],.16);for(const[q]of S)if(q.i%5===0)helai(g,q.P.map((v,i)=>v+(i%2?-.004:.003)),q.w*.45,rgb([255,248,236],.3))}
// strands are generated once in head units (head radius .15)
const mk=(n,f)=>Array.from({length:n},(_,i)=>({i,...f(i)}));
// man: short hair on both temples and a full nape under the cap, a little fringe, eyebrows, moustache
const HB=[...mk(260,i=>{const s=i%2?1:-1,v=sR(i,4111)**1.15,x=s*lerp(.153,lerp(.112,.142,v),sR(i,4112)),y=lerp(-.092,.034,v);return{w:.0032,P:[x*.985,y-.022,x*1.035,y-.004,x*(1.0+.022*sR(i,4113)),y+.02+.012*sR(i,4118)]}}),...mk(120,i=>{const v=sR(i,4114),x=lerp(-.128,.128,v);return{w:.0034,P:[x,-.116,x+.008,-.1,x+.016*(x>0?1:-1)*sR(i,4115)+.004,-.09+.014*sR(i,4116)]}}).map((q,k)=>({...q,i:q.i+500}))];
const KM=mk(46,i=>{const s=i%2?1:-1,v=sR(i,4117);return{w:.0055,P:[s*lerp(.004,.05,v),.056,s*lerp(.012,.064,v),.06,s*lerp(.016,.07,v),.071+.006*sR(i,4118)]}}).map(q=>({...q,i:q.i+800}));
const AL=mk(40,i=>{const s=i%2?1:-1,v=sR(i,4119),x=s*lerp(.028,.088,v);return{w:.0045,P:[x,-.022-.014*Math.sin(v*Math.PI),x+s*.008,-.03-.014*Math.sin(v*Math.PI),x+s*.017,-.026-.012*Math.sin(v*Math.PI)]}}).map(q=>({...q,i:q.i+900}));
// woman: hair combed back from the forehead under a loose scarf, two locks at the temples
const HI=[...mk(330,i=>{const v=sR(i,4121),a=lerp(-1.12,1.12,v),r0=.142,x=r0*Math.sin(a)*.92,y=-.012-.096*Math.cos(a)*1.0;return{w:.0031,P:[x*.82,y+.026+.012*Math.abs(Math.sin(a)),x*.95+.012*Math.sin(a*2),y-.012,x*1.05,y-.056]}}),...mk(84,i=>{const s=i%2?1:-1,v=sR(i,4122);return{w:.0032,P:[s*(.112+.012*v),-.05,s*(.134+.014*v),-.0+.02*v,s*(.112+.018*v),.062+.03*sR(i,4123)]}}).map(q=>({...q,i:q.i+600}))];
// head and shoulders; origin = middle of the head, unit = metres (radius .15). tua 0..1: thinner cheeks, deeper lines, bent; putih 0..1; who 'B' or 'I'
function wajah(g,who,t,o={}){const tua=o.tua||0,u=o.putih||0,B=who==='B',kulit=B?[201,143,108]:[240,184,144],top=B?[95,143,138]:[138,100,172],dk=mixc(top,[30,16,50],.45),K={K:[]};g.save();g.lineCap=g.lineJoin='round';
  const kb=o.kedip||0,sn=o.senyum??1;
  // shoulders and shirt sink a little with age
  const by=.02*tua,sw=lerp(.34,.3,tua);if(o.badan!==0){const G=g.createLinearGradient(0,.2,0,.95);G.addColorStop(0,rgb(top));G.addColorStop(1,rgb(dk));g.fillStyle=G;g.beginPath();g.moveTo(-.07,.17+by);g.bezierCurveTo(-sw*.6,.2+by,-sw,.24+by*2,-sw-.02,.44+by);g.lineTo(-sw-.05,1.1);g.lineTo(sw+.05,1.1);g.lineTo(sw+.02,.44+by);g.bezierCurveTo(sw,.24+by*2,sw*.6,.2+by,.07,.17+by);g.fill();if(B){st(g,.012,rgb(mixc(top,[255,240,210],.35)),[[-.07,.18+by],[0,.27+by],[.07,.18+by]]);st(g,.007,rgb(dk),[[0,.27+by],[0,1]]);for(const y of[.36,.5,.64])disc(g,rgb(mixc(top,[255,240,210],.5)),0,y,.011)}
    else for(let i=0;i<9;i++)disc(g,rgb([246,214,170],.5),(sR(i,4125)-.5)*.5,.5+.4*sR(i,4126),.012);}
  if(!B){g.fillStyle=rgb([112,34,70]);g.beginPath();g.ellipse(0,.07,.17,.2,0,0,TAU);g.fill()}st(g,.09,rgb(mixc(kulit,[90,40,60],.22)),[[0,.08],[0,.2+by]]);
  // face: cheeks get thinner
  const ck=lerp(.152,.133,tua),jw=lerp(.104,.086,tua),muka=()=>{g.beginPath();g.moveTo(0,-.152);g.bezierCurveTo(.1,-.152,.152,-.09,.15,-.015);g.bezierCurveTo(ck,.05,jw+.012,.1,jw*.62,.132);g.bezierCurveTo(jw*.3,.154,-jw*.3,.154,-jw*.62,.132);g.bezierCurveTo(-jw-.012,.1,-ck,.05,-.15,-.015);g.bezierCurveTo(-.152,-.09,-.1,-.152,0,-.152);g.closePath()};
  if(B)for(const k of[-1,1])disc(g,rgb(mixc(kulit,[120,50,60],.12)),k*.15,.02,.024,.034);
  muka();let G=g.createRadialGradient(-.05,-.05,.02,0,.0,.2);G.addColorStop(0,rgb(mixc(kulit,[255,240,214],.28)));G.addColorStop(.7,rgb(kulit));G.addColorStop(1,rgb(mixc(kulit,[150,70,70],.28)));g.fillStyle=G;g.fill();
  g.save();muka();g.clip();for(const k of[-1,1]){G=g.createRadialGradient(k*lerp(.105,.098,tua),.075,.0,k*.1,.075,lerp(.05,.066,tua));G.addColorStop(0,rgb([126,54,64],.0+.34*tua));G.addColorStop(1,'rgba(126,54,64,0)');g.fillStyle=G;g.fillRect(-.2,-.1,.4,.3);disc(g,`rgba(240,110,120,${.26-.1*tua})`,k*.09,.055,.028,.022)}g.restore();
  const ink=rgb(mixc([90,47,69],[60,30,50],.3));
  // eyes: smiling lids, lines at the corners
  g.strokeStyle=ink;g.lineWidth=.0125;for(const k of[-1,1]){g.beginPath();if(kb||sn>.5)g.arc(k*.054,.02,.027,Math.PI*(sn>.5?1.12:.15),Math.PI*(sn>.5?1.88:.85));else g.ellipse(k*.054,.01,.027,.02,0,Math.PI*.12,Math.PI*.88);g.stroke();g.lineWidth=.004;for(let i=0;i<3;i++){g.globalAlpha=.25+.55*tua;g.beginPath();g.moveTo(k*.09,.008+i*.009-.008);g.quadraticCurveTo(k*.1,.004+i*.013-.01,k*(.107+.006*tua),-.004+i*.018-.012);g.stroke();g.globalAlpha=1}g.beginPath();g.globalAlpha=.6*tua;g.arc(k*.054,.028,.03,Math.PI*.2,Math.PI*.8);g.stroke();g.globalAlpha=1;g.lineWidth=.0125}
  g.lineWidth=.0045;g.globalAlpha=.16+.4*tua;for(const y of[-.075,-.06]){g.beginPath();g.moveTo(-.05,y);g.quadraticCurveTo(0,y-.01,.05,y);g.stroke()}for(const k of[-1,1]){g.beginPath();g.moveTo(k*.032,.05);g.quadraticCurveTo(k*.056,.072,k*.054,.098);g.stroke()}g.globalAlpha=1;
  g.strokeStyle=rgb(mixc(kulit,[120,50,60],.5));g.lineWidth=.007;g.beginPath();g.moveTo(-.002,.02);g.quadraticCurveTo(-.017,.047,.007,.05);g.stroke();
  g.strokeStyle=ink;g.lineWidth=.0105;g.beginPath();if(sn>.5)g.arc(0,.068,.036,.42,Math.PI-.42);else{g.moveTo(-.022,.092);g.lineTo(.022,.092)}g.stroke();
  if(B){rambut(g,HB,u,K);// cap
    G=g.createLinearGradient(-.16,0,.16,0);G.addColorStop(0,'#2a1e3a');G.addColorStop(.4,'#54406a');G.addColorStop(1,'#241932');g.fillStyle=G;g.beginPath();g.moveTo(-.156,-.092);g.lineTo(-.132,-.205);g.quadraticCurveTo(0,-.238,.132,-.205);g.lineTo(.156,-.092);g.quadraticCurveTo(0,-.132,-.156,-.092);g.fill();g.strokeStyle='rgba(255,220,170,.35)';g.lineWidth=.004;g.beginPath();g.moveTo(-.15,-.104);g.quadraticCurveTo(0,-.144,.15,-.104);g.stroke();rambut(g,AL,u,K);rambut(g,KM,u,K);
    g.strokeStyle='#4a2f45';g.lineWidth=.009;for(const k of[-1,1]){g.beginPath();g.arc(k*.056,.022,.043,0,TAU);g.stroke();st(g,.007,'#4a2f45',[[k*.099,.016],[k*.148,.004]]);g.strokeStyle='#4a2f45';g.lineWidth=.009;g.save();g.beginPath();g.arc(k*.056,.022,.04,0,TAU);g.clip();g.fillStyle='rgba(255,244,220,.16)';g.beginPath();g.moveTo(k*.056-.04,.05);g.lineTo(k*.056-.005,-.03);g.lineTo(k*.056+.018,-.03);g.lineTo(k*.056-.02,.066);g.fill();g.restore()}st(g,.009,'#4a2f45',[[-.014,.018],[.014,.018]])}
  else{// eyebrows, hair, then the loose scarf that leaves the hairline free
    for(const q of AL)if(q.i%3)helai(g,q.P,.0036,rgb(mixc(HITAM,PUTIH,warnaH(u,q.i)*.8)));rambut(g,HI,u,K);
    const s1=[201,72,111],sc=c=>rgb(c);G=g.createLinearGradient(0,-.2,0,.6);G.addColorStop(0,sc(mixc(s1,[255,200,190],.18)));G.addColorStop(1,sc(mixc(s1,[70,20,60],.35)));g.fillStyle=G;g.beginPath();g.moveTo(-.105,-.115);g.quadraticCurveTo(0,-.182,.105,-.115);g.bezierCurveTo(.158,-.06,.152,.04,.134,.1);g.bezierCurveTo(.11,.17,.05,.2,.0,.2);g.bezierCurveTo(-.05,.2,-.11,.17,-.134,.1);g.bezierCurveTo(-.152,.04,-.158,-.06,-.105,-.115);g.closePath();
    g.moveTo(-.12,-.135);g.bezierCurveTo(-.2,-.06,-.19,.08,-.24,.22);g.bezierCurveTo(-.3,.34,-.3,.44,-.24,.52);g.quadraticCurveTo(0,.62,.24,.52);g.bezierCurveTo(.3,.44,.3,.34,.24,.22);g.bezierCurveTo(.19,.08,.2,-.06,.12,-.135);g.quadraticCurveTo(0,-.235,-.12,-.135);g.closePath();g.fill('evenodd');
    g.strokeStyle='rgba(255,226,214,.34)';g.lineWidth=.006;for(const P of[[-.13,-.1,-.19,.06,-.21,.24],[.135,-.1,.19,.06,.2,.26],[-.12,.16,.02,.3,.2,.34],[-.14,.22,0,.38,.17,.44]]){g.beginPath();g.moveTo(P[0],P[1]);g.quadraticCurveTo(P[2],P[3],P[4],P[5]);g.stroke()}g.strokeStyle='rgba(80,16,50,.4)';g.lineWidth=.008;for(const P of[[-.115,.13,-.02,.25,.16,.25],[-.16,.02,-.2,.16,-.17,.34]]){g.beginPath();g.moveTo(P[0],P[1]);g.quadraticCurveTo(P[2],P[3],P[4],P[5]);g.stroke()}
    g.strokeStyle='rgba(255,214,200,.55)';g.lineWidth=.005;g.beginPath();g.moveTo(-.105,-.117);g.quadraticCurveTo(0,-.184,.105,-.117);g.stroke()}
  g.restore();return K.K}
module.exports={wajah,HITAM,PUTIH};
