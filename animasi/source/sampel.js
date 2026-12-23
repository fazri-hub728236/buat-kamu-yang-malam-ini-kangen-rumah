// pixel fingerprints of sample frames: node sampel.js <start:end> ... -> one JSON line per segment
const c=require('crypto'),{frame,o}=require('./render.js'),{W,H}=require('./pustaka.js');
for(const a of process.argv.slice(2)){const[f,e]=a.split(':').map(Number),S=[];for(let i=f;i<e;i+=10)S.push(i);S.push(e-1);console.log(JSON.stringify([String(f).padStart(5,'0'),S.map(i=>{frame(i);return c.createHash('sha1').update(o.getImageData(0,0,W,H).data).digest('hex').slice(0,10)})]))}
