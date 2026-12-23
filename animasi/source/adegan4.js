// Scene 4 (36.2-44.3): the ball lands as the moon in a puddle; a river of umbrellas; nobody calls.
const I=require('./inti.js'),K=require('./kota.js'),O=require('./orang.js'),{L,D,sj,ej,lin,ada,kf,jalur,lihat,goyang,gulir,pose,tokoh,bayang,kedip,hujan,riakHujan,bokeh,kabur,kaburKan,akhiri,kanvas,bersih,amber}=I;
const {W,H,CX,CY,TAU,cl,lerp,sm,ease,mixc,rgb,pr,poly,glow,at,st,disc,sR}=L;
const PZ=-21,GEN=[.15,-24.35]; // character z, puddle centre
const REL=[[36.17,[.1,.42,-25.75,.16,.05,-24.1,1150]],[37.5,[.05,.5,-26.0,.1,.45,-22,1150]],[39.3,[-.1,1.15,-26.6,0,1.3,-21,1240]],[41.0,[-.55,1.42,-25.4,0,1.36,-21,1300]],[42.6,[-.2,1.42,-24.6,0,1.36,-21,1340]],[44.3,[.25,1.4,-24.3,0,1.33,-21,1350]],[47,[.75,1.4,-24.5,.25,1.33,-21,1330]]];
const kamera=t=>{const v=jalur(t,REL);return goyang(lihat(v.slice(0,3),v.slice(3,6),v[6]),t,1)};
// river of people: lanes along the street in both directions, plus some crossing behind
const LAUT=Array.from({length:104},(_,i)=>{const s=i%2?1:-1,lx=.95+4.9*sR(i,611)**.8;return {i,x:s*lx,d:sR(i,612)<.5?1:-1,v:1.15+.55*sR(i,613),z0:sR(i,614)*34}});
const NY=Array.from({length:16},(_,i)=>({i:i+200,z:-16.5+5*sR(i,615),d:i%2?1:-1,v:1.3+.4*sR(i,616),x0:sR(i,617)*15}));
function arusOrang(g,C,t,sel,tipis=0){const Q=[];for(const p of LAUT){if(sR(p.i,618)<tipis)continue;const z=-32+(((p.z0+p.d*p.v*t)%34)+34)%34;if(!sel(z))continue;const x=p.x+.12*Math.sin(t*.8+p.i);Q.push([z,x,p,0,Math.min(1,(z+32)/2,(2-z)/2)])}for(const p of NY){if(sR(p.i,618)<tipis)continue;const x=-7.4+(((p.x0+p.d*p.v*t)%14.8)+14.8)%14.8;if(sel(p.z))Q.push([p.z,x,p,1,Math.min(1,(7.4-Math.abs(x))/1.2)])}
  Q.sort((a,b)=>b[0]-a[0]);for(const[z,x,p,k,al]of Q){const q=pr(C,x,0,z);if(q.D<1.25||q.x<-q.s*1.2||q.x>W+q.s*1.2||al<=0)continue;const a=al*cl((q.D-1.25)/.8);g.save();g.globalAlpha*=a;bayang(g,C,x,z,.3,.4);L.setNight(cl(.5+(q.D-3)/26,0,.86));at(g,C,x,0,z,g=>O.orang(g,p.i,t,{d:k?p.d:.35*(x<0?1:-1)*(p.d>0?-1:1),v:p.v,...(k?{}:{})}));L.setNight(0);g.restore()}}
const genangan=(g,C,t,cx,cz,a,b)=>{const P=[];for(let i=0;i<60;i++){const q=i/60*TAU,r=1+.09*Math.sin(q*3+1)+.05*Math.sin(q*5+cx);P.push([cx+a*r*Math.cos(q),.004,cz+b*r*Math.sin(q)])}I.jalur3(g,C,P)};
// the crowd, smeared more and more by a longer exposure while the character stands still
function lapisOrang(o,C,t,sel,bl,sepi,tipis){const B=kanvas('org'+bl),n=1+Math.round(4*sepi),A=B.g;if(n===1)arusOrang(A,C,t+60,sel,tipis);else{const S=kanvas('orgS');for(let i=0;i<n;i++){bersih(S);arusOrang(S.g,C,t+60+((i+.5)/n-.5)*(.1+.42*sepi),sel,tipis);A.globalCompositeOperation='lighter';A.globalAlpha=1/n;A.drawImage(S.c,0,0)}A.globalAlpha=1;A.globalCompositeOperation='source-over'}kaburKan(o,B.c,bl*sepi+.3,1-.25*sepi)}
const JATUH=36.5;
// the ball right in front of the lens: a dark blue moon, so filling the frame never flashes
function bolaDekat(o,x,y,R,t,k){const c=mixc([232,236,255],[72,78,166],sm(k*1.6)),q=o.createRadialGradient(x-R*.3,y-R*.35,R*.1,x,y,R);q.addColorStop(0,rgb(mixc(c,[255,255,255],.25)));q.addColorStop(1,rgb(mixc(c,[40,44,120],.35)));glow(o,x,y,R*1.5,[150,166,255],.3*(1-k));o.fillStyle=q;o.beginPath();o.arc(x,y,R,0,TAU);o.fill();o.save();o.clip();o.fillStyle=rgb(mixc(c,[70,58,140],.55));for(let i=0;i<6;i++){const a=i*1.257+t*5,d=i?R*.66:0;o.beginPath();o.arc(x+d*Math.cos(a),y+d*Math.sin(a),R*.2,0,TAU);o.fill()}o.restore()}
function frame(t,o){let depanBola=null;const C=kamera(t),sepi=sj(t,39.9,41.2),tipis=.0+.94*ej(t,42.6,45.2);
  K.kota(o,C,t+20,{cermin:1,kereta:0,noKabel:0});
  // puddle with the moon inside
  const p0=pr(C,GEN[0],0,GEN[1]);if(p0.D>.3){o.save();genangan(o,C,t,GEN[0],GEN[1],1.9,1.0);const q=o.createLinearGradient(0,p0.y-p0.s*.5,0,p0.y+p0.s*.5);q.addColorStop(0,'#5a4fa8');q.addColorStop(.5,'#2c2f86');q.addColorStop(1,'#151a56');o.fillStyle=q;o.fill();o.clip();
    const u=t-JATUH,g_=u>0?Math.exp(-u*1.3):0,mx=p0.x-p0.s*.12,my=p0.y+p0.s*.02,r=p0.s*.2,sq=Math.max(.3,Math.min(1,(C.y)/p0.D*1.25)),muncul=sj(t,JATUH+.03,JATUH+.5);
    for(let i=0;i<22;i++)glow(o,p0.x+(sR(i,621)-.5)*p0.s*3.4,p0.y+(sR(i,622)-.5)*p0.s*.8,p0.s*.3,[[255,110,180],[120,180,255],amber][i%3],.16,p0.s*.05);
    glow(o,mx,my,r*3.4,[200,212,255],.75*muncul,r*3.4*sq);const N=22;for(let i=0;i<N;i++){const v=(i+.5)/N*2-1,w=Math.sqrt(1-v*v)*r,dx=(3+46*g_)*Math.sin(v*9-t*7)*.5+2.5*Math.sin(t*1.7+i),h=r*sq*2/N;o.fillStyle=rgb([242,245,255],muncul*(1-.12*Math.abs(v)));o.fillRect(mx-w+dx,my+v*r*sq,w*2,h+1.2)}
    if(u>0)for(let k=0;k<6;k++){const R=p0.s*(u*1.5-k*.17);if(R<=0)continue;o.strokeStyle=rgb([222,230,255],cl(.8-u*.42)*(1-k*.13));o.lineWidth=Math.max(1.5,p0.s*.018*(1-k*.1));o.beginPath();o.ellipse(mx,my,R,R*sq,0,0,TAU);o.stroke()}o.restore();
    genangan(o,C,t,GEN[0],GEN[1],1.9,1.0);o.strokeStyle='rgba(170,190,255,.4)';o.lineWidth=2;o.stroke();
    if(u<0)depanBola=()=>{const w=lin(t,36.17,JATUH),e=1-(1-w)**3,R=lerp(1300,r*.9,e),x=lerp(CX,mx,e),y=lerp(CY,my-r*.6,w*w);bolaDekat(o,x,y,R,t,1-e)};
    else if(u<1.1){for(let i=0;i<54;i++){const a=-Math.PI*(.08+.84*sR(i,623)),v=p0.s*(1.6+3.2*sR(i,624)),x=mx+Math.cos(a)*v*u*.62,y=my+Math.sin(a)*v*u+p0.s*4.6*u*u;if(y>my+p0.s*.4)continue;const s=(3+9*sR(i,625))*(1-u*.7);disc(o,rgb([224,234,255],.95*(1-u*.8)),x,y,s*.8,s*1.25,a);glow(o,x,y,s*3,[170,196,255],.3*(1-u))}
      const cr=sm(u/.12)*(1-sm((u-.12)/.34));if(cr>0)for(let i=0;i<13;i++){const f=(i-6)/6,x=mx+f*r*1.5,h=r*cr*(2.3-1.1*Math.abs(f))*(.7+.5*sR(i,626)),q=o.createLinearGradient(0,my,0,my-h);q.addColorStop(0,'rgba(150,176,255,.05)');q.addColorStop(1,'rgba(232,240,255,.85)');o.fillStyle=q;o.beginPath();o.moveTo(x-r*.13,my);o.quadraticCurveTo(x+f*r*.3-r*.05,my-h*.6,x+f*r*.75,my-h);o.quadraticCurveTo(x+f*r*.35+r*.07,my-h*.5,x+r*.13,my);o.fill();disc(o,rgb([240,246,255],.95*sm((cr-.12)/.4)),x+f*r*.78,my-h-r*.06,r*.07,r*.09)}}}
  riakHujan(o,C,t,.9,0,0,-22);hujan(o,t,.8*(1-.35*sepi),{l:[0,1]});
  // behind the character: umbrellas, blurred more and more while the character stands still
  const lapis=(sel,bl)=>lapisOrang(o,C,t,sel,bl,sepi,tipis);
  lapis(z=>z>PZ,5);
  // a last faint ring of the voice comes from far away, thins out and never arrives
  const rg=lin(t,40.35,42.2);if(rg>0&&rg<1){const r=11*(1-Math.exp(-rg*2.1)),a=.75*(1-sm((rg-.12)/.7));S_gel(o,C,{x:0,z:-6,r,a:a*sm(rg/.08)},t)}
  // the character
  {const br=.009*Math.sin(t*1.7),lihatAtas=ada(t,40.5,42.1,.7,.8),nengok=sj(t,46,47),P=pose({hip:[0,-.8],neck:[0,-1.45-br],head:[.012*Math.sin(t*.6)-.02*lihatAtas,-1.665-br-.02*lihatAtas],ht:.1-.12*lihatAtas,ex:.02*Math.sin(t*.5),rh:[.16,-.83+br],lh:[-.16,-.83+br]});
    bayang(o,C,0,PZ,.36,.5);const p=pr(C,0,0,PZ);o.save();o.globalAlpha=.32;o.translate(0,2*p.y);o.scale(1,-1);o.beginPath();o.rect(0,0,W,p.y);o.clip();tokoh(o,C,0,0,PZ,P,t,{aura:0,noheart:0,dim:.4,mouth:-.4});o.restore();
    glow(o,p.x,p.y,p.s*2.1,[170,186,255],.34,p.s*.5);tokoh(o,C,0,0,PZ,P,t,{mouth:lerp(-.3,-.7,sepi),sad:1,blink:kedip(t),dim:lerp(.3,.55,sepi),aura:.45,rims:[[1.3,-1.6,[255,120,190],.3,1.1],[-1.3,-1.8,[140,200,255],.4,1.2]],shade:[[100,116,225],.08]})}
  // in front of the character
  hujan(o,t,.8*(1-.3*sepi),{l:[2]});lapis(z=>z<=PZ&&z>C.z+1.2,9);
  // umbrellas sweep right past the lens
  for(const[t0,d,y,c]of[[38.05,1.15,1010,'#3c3f8e'],[39.5,1.25,1120,'#7a3f7c'],[41.2,1.5,1090,'#33508a'],[42.5,1.7,1160,'#4a3f86']]){const u=lin(t,t0,t0+d);if(u<=0||u>=1)continue;const dr=c==='#7a3f7c'||c==='#4a3f86'?-1:1,x=dr>0?lerp(-620,W+620,u):lerp(W+620,-620,u);kabur(o,13,g=>{g.save();g.translate(x,y+14*Math.sin(t*9));g.scale(620,620);O.payung(g,0,-.08,.8,c,t,.06*dr);g.restore()},.94)}
  hujan(o,t,.8,{l:[3]});if(depanBola)depanBola();bokeh(o,t,14,[[255,110,180],[130,170,255],amber],.7,5,14);
  akhiri(o,t,{b:.5,v:.55+.12*sepi})}
const S_gel=(g,C,G,t)=>require('./desa.js').gelang(g,C,G,t);
module.exports={frame,kamera,arusOrang,lapisOrang,PZ,bolaDekat,REL};
