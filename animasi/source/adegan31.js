// Scene 31 (453-457.9): the video stops. Only the camera moves, through hanging tea, steam and a falling spoon, to the hair of two people. Strand by strand it turns white.
const I=require('./inti.js'),V12=require('./video12.js'),T=require('./tiga.js'),{L,sj,ej,lin,ada,bintang}=I;
const {W,H,CX,CY,TAU,cl,lerp,sm,ease,mixc,rgb,pr,glow,disc,sR}=L;const {TVB,PC}=require('./adegan30.js');
const P=[[453.03,PC[PC.length-1][1]],[453.7,[2.62,1.1,-.12,2.8,1.08,1.2,1240,.02]],[454.35,[2.6,1.17,.6,2.52,1.19,1.42,1260,.03]],[455.0,[2.46,1.21,.84,2.5,1.2,1.42,1300,.0]],[455.75,[2.6,1.2,.83,2.66,1.19,1.42,1300,-.02]],[456.6,[3.38,1.16,.84,3.42,1.15,1.42,1300,.0]],[457.25,[3.2,1.15,.62,3.2,1.13,1.42,1240,0]],[457.95,[2.98,1.13,.2,2.98,1.1,1.42,1180,0]]];
const putihDi=t=>sj(t,454.15,456.1),putihI=t=>sj(t,455.6,457.5);
function gambar(o,t){const C=T.kam(t,P,0);I.gulir(o,C.roll);const u=putihDi(t),K=V12.ruang(o,C,TVB,TVB,{kepala:1,putih:u,putihI:putihI(t),tua:lerp(.45,.62,u)});
  // the turning point on every strand shines, white dust falls like snow, slowly: the only thing that still moves
  for(const[x,y,s,i]of K){if(x<-20||x>W+20)continue;glow(o,x,y,s*.009,[255,250,240],.6)}
  for(let i=0;i<150;i++){const w=i%2,q=w?V12.HI:V12.HB,t0=454.3+2.9*sR(i,4341),v=t-t0;if(v<0||v>3.2)continue;const x=q[0]+(sR(i,4342)-.5)*.34+.02*Math.sin(v*2+i),y=q[1]+.14-.02*v-.055*v*v*.5*(1+sR(i,4343))+.02,z=1.2-.16*sR(i,4344),p=pr(C,x,y,z);if(p.D<.12)continue;const r=p.s*(.0016+.0024*sR(i,4345)),a=sm(v*4)*(1-sm((v-2.2)/1));if(r>3.2){o.save();o.translate(p.x,p.y);o.rotate(i+v*.5);o.strokeStyle=rgb([255,252,248],.9*a);o.lineWidth=r*.32;o.lineCap='round';o.beginPath();for(let k=0;k<3;k++){const c=Math.cos(k*Math.PI/3)*r,d=Math.sin(k*Math.PI/3)*r;o.moveTo(-c,-d);o.lineTo(c,d)}o.stroke();o.restore();glow(o,p.x,p.y,r*2.6,[230,236,255],.3*a)}else disc(o,rgb([255,252,248],.9*a),p.x,p.y,Math.max(1,r))}
  return C}
function warna(o,t){const k=sj(t,453.05,454.4);I.rias(o,[120,130,220],.16*k*sj(t,454,456));I.rias(o,mixc([150,74,70],[124,84,118],k),.3+.1*k,'multiply')}
function frame(t,o){o.save();gambar(o,t);o.restore();warna(o,t);T.selesai(o,t,{b:.18,k:.4,v:.66,vc:[24,8,28]})}
module.exports={frame,warna,gambar,putihDi};
