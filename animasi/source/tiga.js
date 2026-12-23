// Shared by Part 3: crisp finish, shot list with match transitions, default look of the main character.
const I=require('./inti.js'),A=require('./alat2.js'),{L,kanvas,emas}=I;const {W,H,CX,CY,TAU,cl,lerp,sm,ease}=L;
const TK={aura:.1,hk:.4,tepi:.8};
// true darks, bloom only around real lights
const selesai=(o,t,q={})=>{I.akhiri(o,t,{b:q.b??.2,r:q.r??6,v:q.v??.55,vc:q.vc||[5,6,24]});I.kontras(o,q.k??.3)};
// S = [{a:start, f:draw, d:length of the change, j:'larut' | p:(u,prev)=>path, c:colour}]; the change ends exactly at a
function urut(o,t,S,n='trs'){let i=S.length-1;while(i>0&&t<S[i].a)i--;const q=S[i].f(o,t),b=S[i+1];if(b){const d=b.d??.4,u=(t-(b.a-d))/d;if(u>0&&u<1){const V=kanvas(n);b.f(V.g,t);if(b.p)A.lubang(o,V.c,b.p(u,q||{}),(b.w??1)*(1-u*.6),b.c||emas);else{o.save();o.globalAlpha=sm(u);o.drawImage(V.c,0,0);o.restore()}}}return q}
// growing circle from (x,y) to the whole frame
const iris=(x=CX,y=CY,r=2200)=>(u,q)=>{const e=ease(u)**1.6,X=typeof x==='function'?x(q):x,Y=typeof x==='function'?y(q):y;return A.bulat(lerp(X??CX,CX,e*.6),lerp(Y??CY,CY,e*.6),r*e)};
// growing rounded rectangle: s(q) -> [x,y,halfwidth,halfheight,radius]
const kotak=(s,rad=.06)=>(u,q)=>{const e=ease(u)**1.7,v=s(q),X=lerp(v[0],CX,e),Y=lerp(v[1],CY,e),w=lerp(v[2],CX+40,e),h=lerp(v[3],CY+40,e);return g=>g.roundRect(X-w,Y-h,w*2,h*2,Math.min(w,h)*rad)};
const kam=(t,P,k=.8)=>{const v=I.jalur(t,P);const C=I.goyang(I.lihat(v.slice(0,3),v.slice(3,6),v[6]),t,k);C.roll=v[7]||0;return C};
module.exports={TK,selesai,urut,iris,kotak,kam};
