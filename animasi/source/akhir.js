// Final video: Parts 1-4 (from their segments) + captions + watermark, encoded once, 1080p and 720p at the same time.
//   node akhir.js [jobs]     pieces of 1800 frames in potongan/akhir (resumable), then joined without a new encode;
//                            the sound is Audio Final.wav as one track.   node akhir.js uji <f0> <f1> <out.mp4>  short test
const fs=require('fs'),path=require('path'),crypto=require('crypto'),{spawn,execFileSync}=require('child_process');const T=require('./teks.js');
const N=25300,LB=1800,AKAR=path.join(__dirname,'../..'),P=path.join(__dirname,'potongan'),D=path.join(P,'akhir'),NAMA='Buat Kamu yang Malam Ini Kangen Rumah';fs.mkdirSync(D,{recursive:true});
const seg=fs.readdirSync(P).filter(f=>/^\d{5}\.mp4$/.test(f)).map(f=>+f.slice(0,5)).sort((a,b)=>a-b);
if(fs.readdirSync(P).some(f=>/\.tmp\.mp4$/.test(f)))console.log('catatan: masih ada berkas .tmp');
const X=['-c:v','libx264','-preset','slow','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv','-g','60','-video_track_timescale','30000'];
const sidik=(a,b)=>{const h=crypto.createHash('sha1');for(const f of['teks.txt','teks.js','akhir.js'])h.update(fs.readFileSync(path.join(__dirname,f)));for(const s of seg)if(s>=a&&s<b){const q=fs.statSync(path.join(P,nn(s)));h.update(`${s}:${q.size}:${Math.round(q.mtimeMs)};`)}return h.digest('hex').slice(0,10)};
const nn=s=>String(s).padStart(5,'0')+'.mp4';
function satu(a,b,A,B){return new Promise((ok,no)=>{const s=seg.filter(q=>q>=a&&q<b);if(s[0]!==a)return no(Error('potongan awal hilang '+a));const l=path.join(D,`daftar${a}.txt`);fs.writeFileSync(l,s.map(q=>`file '${path.join(P,nn(q)).replace(/\\/g,'/')}'`).join('\n'));
  const H=T.TP+T.TC,mt='scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuva420p';
  const fc=`[0:v]setpts=N/30/TB[v];[1:v]setpts=N/30/TB,split[p][q];[p]crop=1920:${T.TP}:0:0,${mt}[t];[q]crop=1920:${T.TC}:0:${T.TP},${mt}[c];[v][t]overlay=0:${T.Y0}:format=yuv420:shortest=0[w];[w][c]overlay=0:22:format=yuv420,split[a][b];[b]scale=1280:720:flags=lanczos+accurate_rnd[k]`;
  const ff=spawn('ffmpeg',['-v','error','-y','-f','concat','-safe','0','-i',l,'-f','rawvideo','-pix_fmt','rgba','-s',`1920x${H}`,'-r','30','-i','pipe:0','-filter_complex',fc,
    '-map','[a]','-r','30','-frames:v',String(b-a),...X,'-crf','16',A+'.tmp.mp4','-map','[k]','-r','30','-frames:v',String(b-a),...X,'-crf','18',B+'.tmp.mp4'],{stdio:['pipe','inherit','inherit']});
  const nd=spawn(process.execPath,[path.join(__dirname,'teks.js'),'pita',String(a),String(b)],{stdio:['ignore','pipe','inherit']});nd.stdout.pipe(ff.stdin);ff.stdin.on('error',()=>{});
  ff.on('close',c=>{if(c)return no(Error('ffmpeg '+c));for(const f of[A,B]){const n=hitung(f+'.tmp.mp4');if(n!==b-a)return no(Error(`${f}: ${n} bingkai, harus ${b-a}`));fs.renameSync(f+'.tmp.mp4',f)}ok()})})}
const hitung=f=>+execFileSync('ffprobe',['-v','error','-select_streams','v','-count_packets','-show_entries','stream=nb_read_packets','-of','csv=p=0',f]).toString().trim();
(async()=>{const G=process.argv;if(G[2]==='uji'){await satu(+G[3],+G[4],G[5],G[5].replace('.mp4','-720.mp4'));return}
  const jobs=+(G[2]||2),L=[];for(let a=0;a<N;a+=LB){const b=Math.min(N,a+LB),s=sidik(a,b);L.push([a,b,path.join(D,`${nn(a).slice(0,5)}-${s}-1080.mp4`),path.join(D,`${nn(a).slice(0,5)}-${s}-720.mp4`)])}
  const sisa=L.filter(q=>!fs.existsSync(q[2])||!fs.existsSync(q[3])),t0=Date.now();let j=0,ok=0,gagal=0;console.log(`${L.length} bagian, ${sisa.length} perlu dibuat`);
  await Promise.all([...Array(jobs)].map(async()=>{while(j<sisa.length){const q=sisa[j++];try{await satu(...q);ok++;const d=(Date.now()-t0)/1000;console.log(`${q[0]} selesai ${ok}/${sisa.length} ${d.toFixed(0)}s, sisa ~${(d/ok*(sisa.length-ok)/60).toFixed(1)} mnt`)}catch(e){gagal++;console.log('GAGAL',q[0],e.message)}}}));
  if(gagal)process.exit(1);
  const au=path.join(D,'suara.m4a');execFileSync('ffmpeg',['-v','error','-y','-i',path.join(AKAR,'Audio Final.wav'),'-c:a','aac','-b:a','320k','-ar','48000',au]);
  for(const[k,u]of[[2,'YouTube'],[3,'720p']]){const l=path.join(D,`gabung${u}.txt`),o=path.join(AKAR,`${NAMA} - ${u}.mp4`),tmp=path.join(D,`jadi-${u}.mp4`);fs.writeFileSync(l,L.map(q=>`file '${q[k].replace(/\\/g,'/')}'`).join('\n'));
    execFileSync('ffmpeg',['-v','error','-y','-f','concat','-safe','0','-i',l,'-i',au,'-map','0:v','-map','1:a','-c','copy','-video_track_timescale','30000','-movflags','+faststart',tmp]);const n=hitung(tmp);if(n!==N)throw Error(`${u}: ${n} bingkai`);fs.copyFileSync(tmp,o);fs.unlinkSync(tmp);console.log(u,n,'bingkai',(fs.statSync(o).size/1e6).toFixed(1)+' MB')}
  execFileSync(process.execPath,[path.join(__dirname,'teks.js'),'srt',path.join(AKAR,'Teks Naskah.srt')]);console.log('beres')})().catch(e=>{console.log('GAGAL',e.message);process.exit(1)});
