'use strict';
// Қаланы үлкейту: бұрынғы қалаға тимей, айналасына екі айналма жол, орамдар мен үйлер қосады
function growCity(seed=71,mega=0){
  let k0=NC,k1=-1,j0=NC,j1=-1;land.forEach((v,k)=>{if(v){k0=Math.min(k0,k%NC);k1=Math.max(k1,k%NC);j0=Math.min(j0,k/NC|0);j1=Math.max(j1,k/NC|0)}});if(k0<1||j0<1||k1>NC-2||j1>NC-2)return 0;
  let s=seed;const R=()=>{s=(s*16807)%2147483647;return s/2147483647},pk=a=>a[Math.floor(R()*a.length)],sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const L=[];for(let j=j0-1;j<=j1+1;j++)for(let k=k0-1;k<=k1+1;k++)if(!land[j*NC+k])L.push(j*NC+k);
  const X0=k0*CH,X1=(k1+1)*CH,Z0=j0*CH,Z1=(j1+1)*CH,was=land.slice(),old=(x,z)=>x>=0&&z>=0&&x<N0&&z<N0&&was[(z>>4)*NC+(x>>4)]>0;growLand(L);
  // су жалғасады: өзен таудан қалаға, қаладан далаға; теңіз жағасы да
  const W0=(n,f,g)=>{let i=0;while(i<n){if(G0[f(i)]!=1){i++;continue}let e=i;while(e<n&&G0[f(e)]==1)e++;g(i,e);i=e}},sea=[0,0,0,0];
  const flow=(x,z,dx,dz)=>{for(let d=0;d<16;d++){const X=x+dx*d,Z=z+dz*d;if(inb(X,Z)&&!old(X,Z))G0[ix(X,Z)]=1}};
  [[X1-X0,i=>ix(X0+i,Z0),i=>[X0+i,Z0-1,0,-1]],[Z1-Z0,i=>ix(X1-1,Z0+i),i=>[X1,Z0+i,1,0]],[X1-X0,i=>ix(X0+i,Z1-1),i=>[X0+i,Z1,0,1]],[Z1-Z0,i=>ix(X0,Z0+i),i=>[X0-1,Z0+i,-1,0]]].forEach(([n,f,q],S)=>W0(n,f,(a,e)=>{if(e-a>12)sea[S]=1;for(let i=a;i<e;i++)flow(...q(i))}));
  if(sea[3])for(let z=Z0-16;z<Z1+16;z++)for(let x=X0-16;x<X0;x++)if(z<Z0||z>=Z1)G0[ix(x,z)]=1;
  // ---------- жолдар ----------
  const wide=(x,z,dx,dz)=>{let n=0;for(const q of[1,-1])for(let i=1;i<9;i++){const X=x+dx*i*q,Z=z+dz*i*q;if(!inb(X,Z)||G0[ix(X,Z)]!=1)break;n++}return n>7};
  const seg=(x0,z0,x1,z1,v)=>{const dx=Math.sign(x1-x0),dz=Math.sign(z1-z0),n=Math.max(Math.abs(x1-x0),Math.abs(z1-z0));for(let i=0;i<=n;i++){const x=x0+dx*i,z=z0+dz*i,q=ix(x,z);if(!inb(x,z)||occ[q]||O0[q]||G0[q]==1&&wide(x,z,dx,dz))continue;O0[q]=v}};
  const steps=(a,b)=>{const n=Math.floor((b-a)/9)-1,o=[a],rem=(b-a)-9*(n+1),m=n>>1;for(let i=0;i<=n;i++)o.push(o[i]+9+(i==m?rem:0));return o},IX=steps(X0-3,X1+2),IZ=steps(Z0-3,Z1+2),ox0=X0-12,ox1=X1+11,oz0=Z0-12,oz1=Z1+11;
  seg(ox0,oz0,ox1,oz0,1);seg(ox0,oz1,ox1,oz1,1);seg(ox0,oz0,ox0,oz1,1);seg(ox1,oz0,ox1,oz1,1);seg(X0-3,Z0-3,X1+2,Z0-3,1);seg(X0-3,Z1+2,X1+2,Z1+2,1);seg(X0-3,Z0-3,X0-3,Z1+2,1);seg(X1+2,Z0-3,X1+2,Z1+2,1);
  for(const x of IX){seg(x,oz0,x,Z0-3,1);seg(x,Z1+2,x,oz1,1)}for(const z of IZ){seg(ox0,z,X0-3,z,1);seg(X1+2,z,ox1,z,1)}
  // бұрынғы көшелерге тек бос ұяшықпен қосылады
  const link=(n,at,cross)=>{const C=[];for(let t=1;t<n-1;t++){if(cross.some(c=>Math.abs(c-t)==1))continue;const P=[];let ok=0,al=0;for(let d=0;d<46;d++){const[x,z]=at(t,d),q=ix(x,z);if(!inb(x,z))break;if(old(x,z)&&isRoad(O0[q])){ok=O0[q]!=6;const[a,b]=at(t,d+1),[e,f]=at(t-1,d),[g,h]=at(t+1,d);al=isR(a,b)&&!(isR(e,f)&&!isR(g,h)||isR(g,h)&&!isR(e,f));break}if(occ[q]){const o=objs.get(occ[q]);if(!(o.t.cat=='tab'&&o.t.w==1)||P.length>30)break;P.push([x,z,o]);continue}if(G0[q]==1||O0[q]&&O0[q]!=5)break;if(O0[q]==5){const[e,f]=at(t-1,d),[g,h]=at(t+1,d);if(!isT(e,f)||!isT(g,h))break}else{const[e,f]=at(t-1,d),[g,h]=at(t+1,d);if(d&&(isR(e,f)||isR(g,h)))break}P.push([x,z])}if(ok&&P.length)C.push([P.length+(al?0:14)+P.filter(p=>p[2]).length*6+(cross.includes(t)?-3:0),t,P])}
    C.sort((a,b)=>a[0]-b[0]);const T=[];for(const[,t,P]of C){if(T.length>3||T.some(u=>Math.abs(u-t)<13))continue;T.push(t);for(const[x,z,o]of P){if(o)rem(o);const q=ix(x,z);O0[q]=O0[q]==5?6:1}}};
  link(X1-X0,(t,d)=>[X0+t,Z0-2+d],IX.map(v=>v-X0));link(X1-X0,(t,d)=>[X0+t,Z1+1-d],IX.map(v=>v-X0));link(Z1-Z0,(t,d)=>[X0-2+d,Z0+t],IZ.map(v=>v-Z0));link(Z1-Z0,(t,d)=>[X1+1-d,Z0+t],IZ.map(v=>v-Z0));
  // ---------- орамдар ----------
  const put=(id,x,z,r=0,v=0)=>{const t=BY[id];return t&&can(t,x,z,r)?add(t,x,z,r,v):null},col=t=>t.p&&(t.cat=='uy'&&t.w<4||t.cat=='dk')&&R()>.4?1+Math.floor(R()*8):0;
  const TR=['terek','emen','qaiyn','shyrsha','kashtan','uyenki'],FL=['raushan','koktem','qyzgaldaq','lala'];
  const pave=(X,Z,w,h,g)=>{for(let x=X;x<X+w;x++)for(let z=Z;z<Z+h;z++)if(inb(x,z)&&!O0[ix(x,z)]&&!occ[ix(x,z)]&&G0[ix(x,z)]!=1)G0[ix(x,z)]=g};
  // қабырғаны жолға қаратып, орам жиегімен қатар қояды
  const side=(X,Z,w,h,r,ids,gap=0,o=0)=>{let p=o;const N=r%2?h:w;for(const id of ids){const t=BY[id];if(p+t.w>N)continue;const x=r==0||r==2?X+p:r==1?X+w-t.d:X,z=r%2?Z+p:r==0?Z+h-t.d:Z;if(put(id,x,z,r,col(t)))p+=t.w+gap;else p++}};
  const deco=(X,Z,w,h,d=.5)=>{for(let x=X;x<X+w;x++)for(let z=Z;z<Z+h;z++)if(!occ[ix(x,z)]&&!O0[ix(x,z)]&&G0[ix(x,z)]!=1){const q=R();if(q<d*.55)put(pk(TR),x,z);else if(q<d*.75)put(pk(FL),x,z);else if(q<d*.86)put(pk(['sham2','oryndyq','qbuta']),x,z,Math.floor(R()*4))}};
  const HS=['kottej','ekiqabat','garajuy','modern','modern2','mansard','viktor','skandi','qalauy','agashuy','gulduy','terras','ayana','alpi','bungalo'].filter(i=>BY[i].w==2),SH=['kofe','nanhana','burger','pizza','kiim','ayaqkiim','kitapdk','guldk','jemis','tort','baursaq','shaihana','donut','ramen','sushi','dari','telefon','oyinshyq','balmuz','shashtaraz','kitapkafe','muzyka','zergerlik','komp'],SK=['zegiz','zoraq','zbiznes','zkub','zhexa','zsagat','zpir','zbank','zkristal','zyelken','zburama','zspiral','zdongelek','zoq','zdna','zcapsul','zuya','zteniz','zhotel','zgate'],FT=['pater9','pater16','kondo','paterK','pater12','pater3'];
  let hi=0,si=0,ki=0;const HL=sh(HS),SL=sh(SH),KL=sh(SK),nx=(L,n,w)=>{const o=[];while(o.length<n){const i=w==0?hi++:w==1?si++:ki++;o.push(L[i%L.length])}return o};
  const K={
    home(X,Z,w,h){side(X,Z,w,h,2,nx(HL,w/2|0,0));side(X,Z,w,h,0,nx(HL,w/2|0,0));put('oinalan',X+(w>>1)-1,Z+3);put('besedka',X+(w>>1)-3,Z+3);deco(X,Z,w,h,.75)},
    flat(X,Z,w,h){side(X,Z,w,h,2,[pk(FT),pk(FT),'pater12']);side(X,Z,w,h,0,['pater12',pk(FT),pk(FT)]);put('oinalan',X+1,Z+3);put('parking',X+w-4,Z+3,0);deco(X,Z,w,h,.6)},
    shop(X,Z,w,h){pave(X,Z,w,h,3);side(X,Z,w,h,2,nx(SL,w/2|0,1));side(X,Z,w,h,0,nx(SL,w/2|0,1));side(X,Z+2,w,h-4,1,nx(SL,2,1));side(X,Z+2,w,h-4,3,nx(SL,2,1));put('subq',X+(w>>1)-1,Z+(h>>1)-1);deco(X,Z,w,h,.45)},
    sky(X,Z,w,h){pave(X,Z,w,h,pk([5,6,15]));side(X,Z,w,h,2,nx(KL,3,2),1);side(X,Z,w,h,0,nx(KL,3,2),1);put('subq2',X+(w>>1)-2,Z+3);deco(X,Z,w,h,.6)},
    // жанармай, үлкен тұрақ және дәмхана
    auto(X,Z,w,h){pave(X,Z,w,h,3);put('zapravka',X,Z+h-2,0);put(pk(['kofe','burger','donut']),X+w-3,Z+h-2,0);put('parking2',X+(w>>1)-3,Z,2);put('jemis',X+w-5<X+3?X+w-5:X+3,Z+h-2,0);deco(X,Z,w,h,.45)},
    mall(X,Z,w,h){pave(X,Z,w,h,3);put('gipermarket',X+(w-5>>1),Z,2);put('parking2',X+(w>>1)-3,Z+h-4,0);deco(X,Z,w,h,.5)},
    civ(X,Z,w,h){pave(X,Z,w,h,15);const a=pk(['mektep','auruhana','universitet']);put(a,X+1,Z,2);put('sportzal',X+w-3,Z,2);side(X,Z,w,h,0,sh(['balabaqsha','kitaphana','emhana','poshta','kinoteatr']));deco(X,Z,w,h,.6)},
    park(X,Z,w,h){for(let i=0;i<w;i++){O0[ix(X+i,Z+3)]=4}for(let i=0;i<h;i++)O0[ix(X+(w>>1)-1,Z+i)]=4;put('subq2',X+(w>>1),Z+4);put('besedka',X,Z);put('oinalan',X+w-3,Z);put('gulsagat',X,Z+h-2);put('shorpe',X+w-3,Z+h-2);deco(X,Z,w,h,1.05)},
    ind(X,Z,w,h){put(pk(['zavto','zqoima']),X,Z,2);side(X,Z,w,h,0,sh(['zjihaz','zshokolad','zkonserv']),1);put('munaisorgy',X+w-2,Z);put('zqoima',X+w-4,Z+3);deco(X,Z,w,h,.35)},
    sport(X,Z,w,h){put('futalan',X,Z,2);put('basket',X+w-3,Z,2);put('tennis',X+w-3,Z+3,0);put('sportzal',X,Z+h-2,0);put('parking',X+w-4,Z+h-2,0);deco(X,Z,w,h,.6)},
    free(X,Z,w,h){for(const[a,b]of[[0,0],[w-1,0],[0,h-1],[w-1,h-1]])put('terek',X+a,Z+b)},
    river(X,Z,w,h){for(let i=0;i<5;i++)put(pk(['jelken','qayiq','yahta']),X+Math.floor(R()*w),Z+Math.floor(R()*h),pk([0,2]));side(X,Z,w,h,0,nx(HL,2,0),1);deco(X,Z,w,h,.85)}
  };
  const BL=[],ob=(X,Z,w,h)=>{let wt=0,bd=0;for(let x=X;x<X+w;x++)for(let z=Z;z<Z+h;z++){if(!inb(x,z)||occ[ix(x,z)])bd=1;else if(G0[ix(x,z)]==1)wt++}if(!bd)BL.push([X,Z,w,h,wt/(w*h)])};
  for(let i=0;i<IX.length-1;i++){ob(IX[i]+1,oz0+1,IX[i+1]-IX[i]-1,8);ob(IX[i]+1,Z1+3,IX[i+1]-IX[i]-1,8)}for(let i=0;i<IZ.length-1;i++){ob(ox0+1,IZ[i]+1,8,IZ[i+1]-IZ[i]-1);ob(X1+3,IZ[i]+1,8,IZ[i+1]-IZ[i]-1)}for(const x of[ox0+1,X1+3])for(const z of[oz0+1,Z1+3])ob(x,z,8,8);
  // бір тақырып қатар тұрмасын: айнала ретімен бөлінеді
  const cx=(X0+X1)/2,cz=(Z0+Z1)/2;BL.sort((a,b)=>Math.atan2(a[1]+4-cz,a[0]+4-cx)-Math.atan2(b[1]+4-cz,b[0]+4-cx));const SQ=['auto','sky','home','shop','flat','park','home','sky','civ','home','shop','free','mall','home','flat','sky','sport','home','shop','ind'];let q=0;
  for(const[X,Z,w,h,wt]of BL){if(wt>.6)continue;K[wt>.03?'river':SQ[q++%SQ.length]](X,Z,w,h)}
  // бұрынғы қаланың жиегі мен айналма жолдың арасындағы бос жер де орамға айналады
  const JQ=['home','shop','park','home','flat','civ','home','shop'];let jq=0;const empty=(X,Z)=>{for(let x=X;x<X+8;x++)for(let z=Z;z<Z+8;z++){const i=ix(x,z);if(!old(x,z)||occ[i]||O0[i]||G0[i]==1)return false}return true},fill=(X,Z)=>{if(empty(X,Z)){K[JQ[jq++%JQ.length]](X,Z,8,8);return 1}return 0};
  for(let z=Z0+1;z<Z1-8;)z+=fill(X1-9,z)?9:1;for(let z=Z0+1;z<Z1-8;)z+=fill(X0+1,z)?9:1;
  // сыртқы жолдың бойындағы үйлер
  const strip=(n,at,r)=>{for(let i=2;i<n-3;i+=3){const[x,z]=at(i);if(R()<.16){put(pk(TR),x,z);continue}const id=nx(HL,1,0)[0];put(id,x,z,r,col(BY[id]));const[a,b]=r%2?[x,z+2]:[x+2,z];put(pk(TR),a,b);if(R()<.5)put(pk(FL),r%2?x+1:a,r%2?b:z+1)}},nX=ox1-ox0,nZ=oz1-oz0;
  if(mega)megaCity({R,pk,sh,put,col,pave,side,deco,nx,HL,SL,KL,K,TR,FL,LX:[ox0,...IX,ox1],LZ:[oz0,...IZ,oz1]});else{strip(nX,i=>[ox0+i,oz0-2],0);strip(nX,i=>[ox0+i,oz1+1],2);strip(nZ,i=>[ox0-2,oz0+i],1);strip(nZ,i=>[ox1+1,oz0+i],3)}
  for(let x=X0-2;x<X1+2;x+=3)for(const z of[Z0-1,Z1])if(R()<.6)put(pk(TR),x,z);for(let z=Z0-2;z<Z1+2;z+=3)for(const x of[X0-1,X1])if(R()<.6)put(pk(TR),x,z);
  addDecks(mega?14:4,mega?5:2);lotRoads();lotsOk=1;grown++;for(const k of B.keys())dirtyK.add(k);markAll();seaFit();roadsD=true;emit=null;Park.dirty=true;return L.length}
