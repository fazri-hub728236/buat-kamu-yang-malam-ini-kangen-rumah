// Captions and watermark. The words come from teks.txt (= Naskah.txt), the times from Transkrip.json.
//   node teks.js srt <file>          subtitle file
//   node teks.js cek                 list with times, durations and widths
//   node teks.js pita <f0> <f1>      raw RGBA for ffmpeg, one picture per frame: the caption strip (1920 x TP) and under it the watermark row (1920 x TC)
//   node teks.js cap <file.png>      watermark
const fs=require('fs'),path=require('path'),{createCanvas,GlobalFonts}=require('@napi-rs/canvas');
GlobalFonts.registerFromPath('C:/Windows/Fonts/Quicksand-Bold.ttf','QT');
const FPS=30,Y0=796,TP=284,TC=72,MERAH='#ffa3c7',UK=60,BESAR=76,FADE=.15,DULU=.09;
const F=u=>`${u}px ${GlobalFonts.has('QT')?'QT':'QB, Quicksand'}`;
const K=JSON.parse(fs.readFileSync(path.join(__dirname,'../../Transkrip.json'),'utf8')).kata;
const uk=createCanvas(8,8).getContext('2d');
function baca(){let i=0;const L=[];
  for(let l of fs.readFileSync(path.join(__dirname,'teks.txt'),'utf8').split(/\r?\n/)){if(!l.trim()||l[0]==='#')continue;
    const c={besar:false,dy:0,pekat:.40};for(let m;(m=/^(!|\^|@-?\d+)\s*/.exec(l));l=l.slice(m[0].length))m[1]==='!'?c.besar=true:m[1]==='^'?c.pekat=.54:c.dy=+m[1].slice(1);
    c.baris=l.split(' / ').map(b=>{const p=[];let s=false;for(const q of b.trim().split('*')){if(q)p.push([q,s]);s=!s}return p});
    c.teks=c.baris.map(b=>b.map(p=>p[0]).join(''));const n=c.teks.join(' ').split(/\s+/);
    n.forEach((w,j)=>{if(K[i+j].kata.trim()!==w)throw Error(`kata beda: ${w} / ${K[i+j].kata}`)});
    c.a=K[i].mulai;c.z=K[i+n.length-1].akhir;i+=n.length;L.push(c)}
  if(i!==K.length)throw Error('jumlah kata beda');
  L.forEach((c,j)=>{const N=L[j+1];c.m=c.a-DULU;c.s=Math.min(c.z+1,N?N.a-DULU-.02:1e9);
    const u=c.besar?BESAR:UK;uk.font=F(u);c.u=u;c.w=c.teks.map(t=>uk.measureText(t).width);c.lebar=Math.max(...c.w)});
  return L}
const L=baca();
const ss=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
const garis=c=>{const n=c.baris.length,j=c.u*1.2,b=n===1?(c.besar?958:950):984-j*(n-1)+(c.besar?14:0);return c.teks.map((_,k)=>b+j*k+c.dy-Y0)};
const simpan=new Map();
function lembar(c){if(simpan.has(c))return simpan.get(c);const k=createCanvas(1920,TP),g=k.getContext('2d'),ys=garis(c);g.font=F(c.u);g.textBaseline='alphabetic';
  const tulis=(warna)=>c.baris.forEach((b,i)=>{let x=960-c.w[i]/2,pre='';const x0=x;for(const[t,s]of b){g.fillStyle=warna||(s?MERAH:'#ffffff');g.fillText(t,x0+uk_(c.u,pre),ys[i]);pre+=t}});
  // soft shadow: a wide one, a close one and a very thin edge, so white stays readable on a white sky
  for(const[bl,al,dy]of[[26,.55,4],[11,.62,3],[4,.50,2]]){g.save();g.shadowColor=`rgba(30,14,58,${al})`;g.shadowBlur=bl;g.shadowOffsetY=dy;tulis('#ffffff');g.restore()}
  tulis();simpan.set(c,k);if(simpan.size>6)simpan.delete(simpan.keys().next().value);return k}
function uk_(u,t){uk.font=F(u);return t?uk.measureText(t).width:0}
// the dark gradient is one soft cloud that stays between captions that follow each other
const kotak=c=>{const ys=garis(c);return[c.lebar/2,(ys[0]+ys[ys.length-1])/2-c.u*.33,(ys[ys.length-1]-ys[0])/2+c.u*.5,c.pekat]};
function awan(t){let j=L.findIndex(c=>t<c.s+FADE);if(j<0)return null;const c=L[j],p=L[j-1],sama=p&&c.m-p.s<.75;
  if(t>=c.m||!sama){const N=L[j+1];let k=ss((t-c.m)/.25);if(t>c.s&&!(N&&N.m-c.s<.75))k*=1-ss((t-c.s)/FADE);if(sama)k=1;return k>0?[k,kotak(c)]:null}
  const q=ss((t-p.s)/Math.max(.02,c.m-p.s)),A=kotak(p),B=kotak(c);return[1,A.map((v,i)=>v+(B[i]-v)*q)]}
function gambar(g,t){g.clearRect(0,0,1920,TP);const A=awan(t);
  if(A){const[k,[w,y,h,pk]]=A,rx=w+230,ry=Math.min(h+105,TP-y-2,y-2);g.save();g.translate(960,y);g.scale(rx,ry);const r=g.createRadialGradient(0,0,0,0,0,1);
    for(let i=0;i<=16;i++){const u=i/16;r.addColorStop(u,`rgba(24,12,46,${(pk*k*(1-ss((u-.25)/.75))).toFixed(4)})`)}g.fillStyle=r;g.fillRect(-1,-1,2,2);g.restore()}
  for(const c of L){if(t<c.m||t>c.s+.001)continue;const a=Math.min(ss((t-c.m)/FADE),ss((c.s-t)/FADE));if(a>0){g.globalAlpha=a;g.drawImage(lembar(c),0,0);g.globalAlpha=1}}}
function hati(g,x,y,s){g.beginPath();g.moveTo(x,y+s*.42);g.bezierCurveTo(x-s*.75,y-s*.05,x-s*.42,y-s*.62,x,y-s*.22);g.bezierCurveTo(x+s*.42,y-s*.62,x+s*.75,y-s*.05,x,y+s*.42);g.closePath()}
function cap(){const k=createCanvas(320,72),g=k.getContext('2d');g.font=F(29);const w=g.measureText('@pelukpelan').width,x=320-14-w;
  g.shadowColor='rgba(30,14,58,.55)';g.shadowBlur=6;g.shadowOffsetY=1;g.fillStyle='#ffffff';g.fillText('@pelukpelan',x,44);g.fillStyle='#ff8fbb';hati(g,x-21,35,27);g.fill();return k}
// 40% opacity; gone before the end card, and out of the way while the old video shows its own clock in that corner
const capAda=t=>.40*Math.min(ss(t/1),1-ss((t-825.8)/1.1),Math.max(1-ss((t-CAP0)/.4),ss((t-CAP1)/.4)));const CAP0=437.9,CAP1=444.3;
const jam=t=>{const m=Math.round(t*1000),p=(n,l=2)=>String(n).padStart(l,'0');return`${p(Math.floor(m/3600000))}:${p(Math.floor(m/60000)%60)}:${p(Math.floor(m/1000)%60)},${p(m%1000,3)}`};
module.exports={L,gambar,cap,capAda,Y0,TP,TC,jam};
if(require.main===module){const[,,m,a,b]=process.argv;
  if(m==='srt')fs.writeFileSync(a,L.map((c,i)=>`${i+1}\r\n${jam(c.a)} --> ${jam(Math.max(c.s,c.a+.3))}\r\n${c.teks.join('\r\n')}\r\n`).join('\r\n'),'utf8');
  else if(m==='cap')fs.writeFileSync(a,cap().toBuffer('image/png'));
  else if(m==='cek'){L.forEach((c,i)=>console.log(String(i+1).padStart(3),c.a.toFixed(2),(c.s-c.a).toFixed(2)+'s',Math.round(c.lebar),c.teks.join(' / ')))}
  else if(m==='pita'){const HT=TP+TC,k=createCanvas(1920,TP),g=k.getContext('2d'),q=createCanvas(1920,TC),h=q.getContext('2d'),c=cap(),kosong=Buffer.alloc(1920*TP*4);let kA=-1,kB=null;
    (async()=>{for(let f=+a;f<+b;f++){const t=f/FPS,ada=awan(t)||L.some(c=>t>=c.m&&t<=c.s);let B=kosong;if(ada){gambar(g,t);B=Buffer.from(g.getImageData(0,0,1920,TP).data.buffer)}
      const A=capAda(t);if(A!==kA){h.clearRect(0,0,1920,TC);if(A>0){h.globalAlpha=A;h.drawImage(c,1920-44-306,0);h.globalAlpha=1}kB=Buffer.from(h.getImageData(0,0,1920,TC).data.buffer);kA=A}
      if(!process.stdout.write(Buffer.concat([B,kB])))await new Promise(r=>process.stdout.once('drain',r))}process.stdout.end()})()}}
