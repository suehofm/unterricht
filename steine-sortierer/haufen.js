// Finds the single bricks in a photo of a pile: areas of one colour that differ from the ground.
// px: RGBA bytes, W x H (about 1000 px wide). Returns boxes with their colour.
const toLab=(()=>{const g=new Float32Array(256);for(let i=0;i<256;i++){const c=i/255;g[i]=c<=.04045?c/12.92:((c+.055)/1.055)**2.4}const f=t=>t>.008856?Math.cbrt(t):7.787*t+16/116;
 return(r,G,b)=>{const R=g[r],Q=g[G],B=g[b],x=f((.4124*R+.3576*Q+.1805*B)/.95047),y=f(.2126*R+.7152*Q+.0722*B),z=f((.0193*R+.1192*Q+.9505*B)/1.08883);return[116*y-16,500*(x-y),200*(y-z)]}})();
export const lab=toLab;
const blur=(a,W,H)=>{const t=new Float32Array(a.length),o=new Float32Array(a.length),k=[.06,.24,.4,.24,.06];for(let y=0;y<H;y++)for(let x=0;x<W;x++){let s=0;for(let i=-2;i<3;i++)s+=k[i+2]*a[y*W+Math.min(W-1,Math.max(0,x+i))];t[y*W+x]=s}for(let y=0;y<H;y++)for(let x=0;x<W;x++){let s=0;for(let i=-2;i<3;i++)s+=k[i+2]*t[Math.min(H-1,Math.max(0,y+i))*W+x];o[y*W+x]=s}return o};
export const findBricks=(px,W,H,opt={})=>{const N=W*H,K=opt.k??9,MIN=opt.min??70,WL=opt.wl??.45;let L=new Float32Array(N),A=new Float32Array(N),B=new Float32Array(N);
 for(let i=0;i<N;i++){const c=toLab(px[i*4],px[i*4+1],px[i*4+2]);L[i]=c[0];A[i]=c[1];B[i]=c[2]}L=blur(L,W,H);A=blur(A,W,H);B=blur(B,W,H);
 // grow areas along the smallest colour steps first
 const E=[[1,0],[0,1],[1,1],[1,-1]],M=N*4,w=new Uint16Array(M),cnt=new Uint32Array(4097);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;for(let e=0;e<4;e++){const X=x+E[e][0],Y=y+E[e][1];let q=4096;if(X<W&&Y>=0&&Y<H){const j=Y*W+X,d=Math.hypot((L[i]-L[j])*WL,A[i]-A[j],B[i]-B[j]);q=Math.min(4095,d*64|0)}w[i*4+e]=q;cnt[q]++}}
 const pos=new Uint32Array(4097);for(let i=1;i<4097;i++)pos[i]=pos[i-1]+cnt[i-1];const ord=new Uint32Array(M);for(let i=0;i<M;i++)ord[pos[w[i]]++]=i;const tot=M-cnt[4096];
 const P=new Int32Array(N).map((_,i)=>i),S=new Uint32Array(N).fill(1),T=new Float32Array(N).fill(K);const find=a=>{while(P[a]!=a){P[a]=P[P[a]];a=P[a]}return a};
 const uni=(a,b)=>{if(S[a]<S[b])[a,b]=[b,a];P[b]=a;S[a]+=S[b];return a};const nb=e=>{const i=e>>2,k=e&3;return i+E[k][0]+E[k][1]*W};
 for(let t=0;t<tot;t++){const e=ord[t],a=find(e>>2),b=find(nb(e)),d=w[e]/64;if(a!=b&&d<=T[a]&&d<=T[b]){const r=uni(a,b);T[r]=d+K*12/S[r]}}
 for(let t=0;t<tot;t++){const e=ord[t],a=find(e>>2),b=find(nb(e));if(a!=b&&(S[a]<MIN||S[b]<MIN))uni(a,b)}
 // describe the areas
 const id=new Map,R=[],lb=new Int32Array(N);for(let i=0;i<N;i++){const r=find(i);let k=id.get(r);if(k==null){k=R.length;id.set(r,k);R.push({n:0,l:0,a:0,b:0,x0:W,y0:H,x1:0,y1:0,nb:new Map})}lb[i]=k;const o=R[k],x=i%W,y=i/W|0;o.n++;o.l+=L[i];o.a+=A[i];o.b+=B[i];if(x<o.x0)o.x0=x;if(x>o.x1)o.x1=x;if(y<o.y0)o.y0=y;if(y>o.y1)o.y1=y}
 R.forEach(o=>{o.l/=o.n;o.a/=o.n;o.b/=o.n});
 // the ground: what the largest areas have in common
 let g=null;const big=[...R].sort((a,b)=>b.n-a.n).slice(0,12);for(const o of big){const s=R.reduce((z,r)=>z+(Math.hypot(r.a-o.a,r.b-o.b)<6&&Math.abs(r.l-o.l)<14?r.n:0),0);if(!g||s>g.s)g={s,l:o.l,a:o.a,b:o.b}}
 const gc=Math.hypot(g.a,g.b);R.forEach(o=>{const d=Math.hypot(o.a-g.a,o.b-g.b),dl=o.l-g.l;o.bg=d<6.5&&dl<27&&dl>-26||o.n>.2*N;
  // shadow on the ground: darker and a little greyer, never more colourful
  if(!o.bg&&dl<0&&dl>-34&&d<9&&Math.hypot(o.a,o.b)<=gc+3)o.sh=true});
 for(let y=0;y<H-1;y++)for(let x=0;x<W-1;x++){const i=y*W+x;for(const j of[i+1,i+W]){const a=lb[i],b=lb[j];if(a!=b){R[a].nb.set(b,(R[a].nb.get(b)||0)+1);R[b].nb.set(a,(R[b].nb.get(a)||0)+1)}}}
 // put the faces and studs of one brick together again
 const U=R.map((_,i)=>i),fu=a=>{while(U[a]!=a)a=U[a]=U[U[a]];return a};const like=(p,q)=>{const c=Math.hypot(p.a,p.b),d=Math.hypot(q.a,q.b),dl=Math.abs(p.l-q.l);if(Math.min(c,d)>16){let h=Math.abs(Math.atan2(p.b,p.a)-Math.atan2(q.b,q.a));if(h>Math.PI)h=2*Math.PI-h;return h<.2&&dl<30}return Math.max(c,d)<14&&Math.hypot(p.a-q.a,p.b-q.b)<7&&dl<13};
 R.forEach((o,i)=>{if(o.bg||o.sh)return;for(const[j,n]of o.nb){const q=R[j];if(j<i||q.bg||q.sh)continue;const sm=o.n<q.n?o:q,per=[...sm.nb.values()].reduce((x,y)=>x+y,0);if(like(o,q)&&n>.12*Math.sqrt(sm.n)*4||n>.7*per&&sm.n<.35*Math.max(o.n,q.n))U[fu(j)]=fu(i)}});
 const G=new Map;R.forEach((o,i)=>{if(o.bg||o.sh)return;const r=fu(i),z=G.get(r);if(!z)G.set(r,{x0:o.x0,y0:o.y0,x1:o.x1,y1:o.y1,n:o.n,m:o.n,l:o.l,a:o.a,b:o.b,ids:new Set([i])});else{z.x0=Math.min(z.x0,o.x0);z.y0=Math.min(z.y0,o.y0);z.x1=Math.max(z.x1,o.x1);z.y1=Math.max(z.y1,o.y1);z.n+=o.n;z.ids.add(i);if(o.n>z.m){z.m=o.n;z.l=o.l;z.a=o.a;z.b=o.b}}});
 return{lb,ground:g,list:[...G.values()].filter(z=>{const w=z.x1-z.x0+1,h=z.y1-z.y0+1;return z.n>MIN*1.6&&Math.min(w,h)>9&&z.n/(w*h)>.16&&w*h<.2*N})}};
