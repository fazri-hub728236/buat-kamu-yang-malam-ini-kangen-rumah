// Scene 16 (235.5-240.4): a plate comes down. One cold room among hundreds of warm windows, every one with a family at dinner.
const I=require('./inti.js'),A=require('./alat2.js'),R=require('./kos.js'),K=require('./dapur.js'),Mm=require('./makanmalam.js'),{L,D,sj,ej,lin,ada,kf,jalur,lihat,goyang,bokeh,sinar,kaburKan,akhiri,kanvas,hujan}=I;
const {W,H,CX,CY,TAU,cl,lerp,sm,ease,mixc,rgb,pr,glow,at,st,disc,sR}=L,{TK}=R;
const MEND=235.9,SU=[237.42,238.6];
const REL=[[234.8,[-1.02,1.34,-.62,-1.3,.92,.6,1240]],[235.9,[-1.06,1.2,-.62,-1.3,.95,.7,1230]],[236.7,[-1.2,1.3,-1.25,-1.25,1.0,.9,1180]],[237.3,[-.95,1.45,-3.5,-.75,1.15,1,1090]],[237.9,[-.3,1.7,-8.5,-.2,1.3,1,1040]],[238.6,[.6,3.6,-21,.2,2.1,1,1020]],[239.3,[1.4,5.6,-33,.5,2.6,0,1010]],[240.2,[1.8,6.6,-38,.6,2.7,0,1010]]];
const kamera=t=>{const v=jalur(t,REL);return goyang(lihat(v.slice(0,3),v.slice(3,6),v[6]),t,.8)};
function kamar(g,C,t,o={}){R.belakang(g,C,t,{jarum:K.jarum(t),jam:'21.00'});R.kipas(g,C,2,.6,t);Mm.dewasa(g,C,t,o.su||SU,o.m||{});Mm.mejaMalam(g,C,t,o.meja||{})}
function gambar(o,t){const C=kamera(t);
  if(C.z<-5){const q=o.createLinearGradient(0,0,0,H);q.addColorStop(0,'#0a0e34');q.addColorStop(1,'#4a3a80');o.fillStyle=q;o.fillRect(0,0,W,H)}
  const u=lin(t,235.0,MEND),jatuh=(1-u*u),pant=t>MEND?.028*Math.exp(-(t-MEND)*9)*Math.abs(Math.sin((t-MEND)*24)):0,naik=.42*jatuh+pant,px=Mm.PX,h1=Mm.keBadan(C,px+.2,R.MJ.y+naik+.0,Mm.PZ),h0=Mm.keBadan(C,px-.2,R.MJ.y+naik+.0,Mm.PZ),lp=ej(t,MEND+.12,MEND+.6),mix=(a,b)=>a.map((v,i)=>lerp(v,b[i],lp));
  const q=Mm.poseMakan(t,SU),pegang=lp<1;
  kamar(o,C,t,{m:{...(pegang?{rh:mix(h1,[.2,-.86]),ra:[mix([.3,-.98],[.27,-1.02]),mix(h1,[.2,-.86])],la:[mix([-.3,-.98],[-.29,-.98]),mix(h0,[-.2,-.84])],sendok:0}:{}),mouth:kf(t,[[235.5,-.5],[237,-.35],[240,-.5]]),talk:.3*ada(t,238.3,239.5,.1,.2)*(.5+.5*Math.sin(t*10)),hy:.02,ht:.06,dim:.6,ex:.0},meja:{naik,nasi:lerp(.95,.85,lin(t,237.4,239)),telur:1}});
  if(t>MEND&&t<MEND+.6){const p=pr(C,px,R.MJ.y,Mm.PZ),k=(t-MEND)/.6;for(let i=0;i<14;i++){const a=i/14*TAU;disc(o,`rgba(214,224,255,${.6*(1-k)})`,p.x+p.s*(.22+.2*k)*Math.cos(a),p.y+p.s*(.07+.06*k)*Math.sin(a)-p.s*.05*Math.sin(Math.PI*k),2.4)}}
  if(C.z<Mm.ZM-.4){Mm.fasad(o,C,t);const k=cl((-C.z-6)/10);hujan(o,t,.9*k,{sl:.09,k:1.2});I.rias(o,[60,60,170],.08*cl((-C.z-4.8)/4),'source-over')}
  I.debu(o,t,30,[190,205,255],.4);
  // the spoon slides up in front of everything
  const s=ej(t,239.25,239.85);if(s>0){const V=kanvas('lt16'),Ck=goyang(lihat([-1.0,1.35,-.5],[-1.32,1.24,1.34],1400),t,1);if(s>.35){kamar(V.g,Ck,t,{su:[239.9],m:{mouth:-.5,dim:.6}});kaburKan(o,V.c,12,sm((s-.35)/.6))}const Vc=kanvas('pt16'),Cc=goyang(lihat([-1.1,1.5,-2.7],[-1.0,1.25,1.3],900),t,.4);kamar(Vc.g,Cc,t,{su:[],m:{mouth:-.5,dim:.5,sendok:0}});const pt=1-1*ej(t,240.18,240.42);cerminK(o,t,s,Vc.c,Math.max(.04,pt),0)}
  const V0=kanvas('lt16b');return C}
const posC=(t,s)=>({x:CX+60*Math.sin(t*.9)-20,y:lerp(1500,500,s)+10*Math.sin(t*1.3),R:400});
function cerminK(o,t,s,src,putar,w){Mm.cermin(o,t,{...posC(t,s),src,putar,w,pot:{sx:160,sw:1600,sy:0,sh:1080}})}
function frame(t,o){gambar(o,t);akhiri(o,t,{b:.5,v:.6});bokeh(o,t,10,[[255,190,120],[130,160,255],[180,140,255]],.4,53,12,20,70)}
module.exports={frame,gambar,kamar,kamera,posC,cerminK};
