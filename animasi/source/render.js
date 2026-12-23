// node render.js sheet <out.jpg> <cols> <w> t1 t2 ... | range <f0> <f1> (raw rgba to stdout) | ms <t...>
const fs=require('fs');const {W,H,createCanvas}=require('./pustaka.js');
const O=createCanvas(W,H),o=O.getContext('2d');
const SC=require('./urutan.js'),M={};
function frame(n){const t=(n+.0001)/30;o.setTransform(1,0,0,1,0,0);o.globalAlpha=1;o.globalCompositeOperation='source-over';o.filter='none';o.fillStyle='#070a22';o.fillRect(0,0,W,H);const s=SC.find(s=>n<Math.round(s[1]*30))||SC[SC.length-1];(M[s[0]]||(M[s[0]]=require(`./adegan${s[0]}.js`).frame))(t,o)}
if(require.main===module){const [,,m,...a]=process.argv;
if(m==='sheet'){const [out,c,w,...T]=a,cw=+w,ch=Math.round(cw*9/16),C=createCanvas(cw*+c,ch*Math.ceil(T.length/+c)),g=C.getContext('2d');g.imageSmoothingQuality='high';g.font='16px Arial';const ms=[];T.forEach((t,i)=>{const t0=Date.now();frame(Math.round(t*30));o.getImageData(0,0,1,1);ms.push(Date.now()-t0);const x=(i%c)*cw,y=Math.floor(i/c)*ch;g.drawImage(O,x,y,cw,ch);if(!process.env.NOT){g.fillStyle='rgba(0,0,0,.6)';g.fillRect(x,y,58,20);g.fillStyle='#fff';g.fillText((+t).toFixed(2),x+4,y+15)}});fs.writeFileSync(out,out.endsWith('png')?C.toBuffer('image/png'):C.toBuffer('image/jpeg',88));console.log('ms',ms.join(' '))}
else if(m==='range')for(let i=+a[0];i<+a[1];i++){frame(i);const d=o.getImageData(0,0,W,H).data;let k=0;while(k<d.length)k+=fs.writeSync(1,d,k)}
}
module.exports={frame,O,o};
