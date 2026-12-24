// node thumbnail.js : 5 clean 1920x1080 stills (no captions, no watermark) in "Bahan Thumbnail"
const fs=require('fs'),path=require('path'),{frame,O}=require('./render.js');const D=path.join(__dirname,'../../Bahan Thumbnail');fs.mkdirSync(D,{recursive:true});
const G=[['1 - Sendirian di jendela dengan HP',129.6],['2 - Meja keluarga dan kamar dingin',111.5],['3 - Lima puluh lentera',493.4],['4 - Lampu teras dan siluet',643.6],['5 - Lampu kecil di akhir',821.6]];
const pilih=process.argv.slice(2).map(Number);G.forEach(([n,t],i)=>{if(pilih.length&&!pilih.includes(i+1))return;frame(Math.round(t*30));fs.writeFileSync(path.join(D,n+'.png'),O.toBuffer('image/png'));console.log(n,t)});
