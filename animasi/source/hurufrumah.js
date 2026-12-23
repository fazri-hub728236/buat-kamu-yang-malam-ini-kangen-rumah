// Letters that stand like small houses with lit windows (scenes 24 and 25).
const I=require('./inti.js'),{L,kan}=I;const {TAU,cl,lerp,sm,ease,mixc,rgb,pr,glow,at,st,disc,sR,rrct,createCanvas}=L;require('./cahaya.js');
const TW=460,TH=560,BL=440,FS=430,_t={};
// texture of one letter: facade, door, windows; lit 0/1
function tekstur(c,sd){const k=c+sd;if(_t[k])return _t[k];const A=createCanvas(TW,TH),g=A.getContext('2d');g.font=`${FS}px QB`;const w=g.measureText(c).width,x0=(TW-w)/2;g.textAlign='left';g.textBaseline='alphabetic';g.fillStyle='#fff';g.fillText(c,x0,BL);const d=g.getImageData(0,0,TW,TH).data,isi=(x,y)=>x>=0&&y>=0&&x<TW&&y<TH&&d[(Math.round(y)*TW+Math.round(x))*4+3]>200;
  const J=[];for(let y=70;y<BL-14;y+=7)for(let x=x0-4;x<x0+w+4;x+=6){const a=30,b=36;if(!isi(x-5,y-5)||!isi(x+a+5,y-5)||!isi(x-5,y+b+5)||!isi(x+a+5,y+b+5)||!isi(x+a/2,y-5)||!isi(x+a/2,y+b+5))continue;if(J.some(q=>Math.abs(q[0]-x)<a+13&&Math.abs(q[1]-y)<b+16))continue;J.push([x,y,a,b])}
  const buat=on=>{const Q=createCanvas(TW,TH),q=Q.getContext('2d');q.font=`${FS}px QB`;q.textAlign='left';q.textBaseline='alphabetic';q.lineJoin='round';const G=q.createLinearGradient(0,60,0,BL);G.addColorStop(0,on?'#c98a9c':'#3a4088');G.addColorStop(.6,on?'#a8688e':'#2b306e');G.addColorStop(1,on?'#7a4a80':'#1d2256');q.fillStyle=G;q.fillText(c,x0,BL);q.save();q.globalCompositeOperation='source-atop';for(let y=40;y<TH;y+=26){q.fillStyle=on?'rgba(255,220,200,.10)':'rgba(190,200,255,.06)';q.fillRect(0,y,TW,3)}q.strokeStyle=on?'rgba(255,226,200,.85)':'rgba(130,146,220,.5)';q.lineWidth=9;q.strokeText(c,x0,BL);
    J.forEach(([x,y,a,b],i)=>{q.fillStyle=on?'#6a3a5e':'#141845';q.fillRect(x-4,y-4,a+8,b+8);q.fillStyle=on?(i%5===3?'#ffb974':'#ffe2a0'):'#1c2158';q.fillRect(x,y,a,b);q.fillStyle=on?'#8a4a5e':'#2a3070';q.fillRect(x+a/2-1.5,y,3,b);q.fillRect(x,y+b/2-1.5,a,3);if(on&&i%4===1){q.fillStyle='rgba(120,60,70,.7)';q.beginPath();q.arc(x+a*.3,y+b*.55,5,0,TAU);q.fill();q.fillRect(x+a*.3-7,y+b*.68,14,b*.32)}});q.restore();return Q};
  return _t[k]={on:buat(1),off:buat(0),w:w/FS,J:J.map(([x,y,a,b])=>[(x+a/2-TW/2)/FS,(y+b/2-BL)/FS]),x0}}
const lebar=s=>[...s].reduce((a,c)=>a+tekstur(c===' '?'.':c,0).w*(c===' '?1.3:1),0);
// one house. h = height of the font in metres, on 0..1 light, tilt, sink
function rumah(g,C,c,x,z,h,o={}){const T=tekstur(c,0),on=o.on??1,p=pr(C,x,o.y||0,z);if(p.D<.3)return p;const s=p.s*h/FS,gambar=(k,al)=>{g.save();g.globalAlpha*=al;g.translate(p.x,p.y+(o.turun||0)*p.s);if(o.rot)g.rotate(o.rot);g.scale(s,s*k);const im=on>=.99?[[T.on,1]]:on<=.01?[[T.off,1]]:[[T.off,1],[T.on,on]];
    if(k>0){for(let i=7;i>0;i--){g.save();g.globalCompositeOperation='source-over';g.translate(i*3.0*(o.sisi||1),-i*1.6);g.globalAlpha*=1;g.filter='none';g.drawImage(sisi(c,on),-TW/2,-BL);g.restore()}}
    for(const[I_,a]of im){g.globalAlpha=al*a*(o.a??1);g.drawImage(I_,-TW/2,-BL)}g.restore()};
  if(o.cermin!==0){g.save();gambar(-.8,.3*(o.a??1));g.restore()}gambar(1,o.a??1);
  if(on>.02){glow(g,p.x,p.y-h*.38*p.s,h*.62*p.s,[255,184,110],.26*on);for(const[a,b]of T.J)if((a*37+b*91|0)%2===0)glow(g,p.x+a*h*p.s,p.y+b*h*p.s,h*.075*p.s,[255,214,130],.55*on)}return p}
const _s={};function sisi(c,on){const k=c+(on>.5?1:0);if(_s[k])return _s[k];const A=createCanvas(TW,TH),g=A.getContext('2d'),T=tekstur(c,0);g.drawImage(T.off,0,0);g.globalCompositeOperation='source-atop';g.fillStyle=on>.5?'rgba(84,44,96,.86)':'rgba(16,18,60,.86)';g.fillRect(0,0,TW,TH);return _s[k]=A}
module.exports={tekstur,rumah,lebar,FS};
