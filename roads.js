'use strict';
// Жолды түзу салу және бұрын салынған ирек, қабаттасқан жолдарды реттеу
const Roads=(()=>{
  const st=i=>[i%N0,i/N0|0],solid=i=>{const o=occ[i]&&objs.get(occ[i]);return !!o&&o.t.on!='any'};
  const nb=(i,d)=>{const x=i%N0+DX[d],z=(i/N0|0)+DZ[d];return inb(x,z)?z*N0+x:-1};
  // ---------- тінтуірмен не саусақпен салғанда: түзу кесінділер мен тік бұрыштар ----------
  const cls=v=>isRoad(v)?1:isRail(v)?2:isWalk(v)?3:0,same=(v,i)=>{const o=O0[i],c=cls(v);return c==1?isRoad(o):c==2?isRail(o):isWalk(o)};
  function begin(x,z,v){let b=[x,z];if(inb(x,z)&&!same(v,ix(x,z)))for(let d=0;d<4;d++)if(inb(x+DX[d],z+DZ[d])&&same(v,ix(x+DX[d],z+DZ[d]))){b=[x+DX[d],z+DZ[d]];break}return{c:[b],ax:-1,v}}
  // c — бұрылыс нүктелері, ax — соңғы кесіндінің осі (0 — x, 1 — z)
  function track(q,x,z){const L=q.c[q.c.length-1],d=[x-L[0],z-L[1]];
    if(q.ax<0){if(Math.max(Math.abs(d[0]),Math.abs(d[1]))<2){q.e=[x,z];return}q.ax=Math.abs(d[0])>=Math.abs(d[1])?0:1}
    const a=q.ax,o=1-a;
    if(q.c.length<2&&Math.abs(d[a])<2&&Math.abs(d[o])>=2){q.ax=o;q.e=[x,z];return}
    if(Math.abs(d[o])>=3&&Math.abs(d[a])>=1){const p=q.c[q.c.length-2];
      // қиғаш жүргізгенде баспалдақ емес, бір ғана бұрылыс шығады
      if(p&&Math.abs(L[o]-p[o])<5){L[o]=p[o]+(a==1?x:z)-p[o]}
      else{const n=[];n[a]=a?z:x;n[o]=L[o];q.c.push(n);q.ax=o}}
    q.e=[x,z]}
  function cells(q){const P=q.c.map(p=>[...p]),L=P[P.length-1],e=q.e||L;if(q.ax<0){if(Math.abs(e[0]-L[0])>=Math.abs(e[1]-L[1])&&e[0]!=L[0])P.push([e[0],L[1]]);else if(e[1]!=L[1])P.push([L[0],e[1]])}else P.push(q.ax?[L[0],e[1]]:[e[0],L[1]]);
    // қатар жатқан жолға жабысады, ғимаратты бір ұяшыққа айналып өтеді
    for(let i=0;i<P.length-1;i++){const a=P[i][0]!=P[i+1][0]?0:1,o=1-a,n=Math.abs(P[i+1][a]-P[i][a]);if(n<3)continue;const s=Math.sign(P[i+1][a]-P[i][a]);let b=0,bc=1e9;for(const k of[0,-1,1]){let c=Math.abs(k)*1.5;for(let j=0;j<=n;j++){const p=[];p[a]=P[i][a]+s*j;p[o]=P[i][o]+k;if(!inb(p[0],p[1])){c+=3;continue}const I=ix(p[0],p[1]);if(solid(I))c+=3;if(same(q.v,I))continue;if(O0[I]&&j<n){const m=[...p];m[a]+=s;if(inb(m[0],m[1])&&O0[ix(m[0],m[1])])c+=3}for(const h of[-1,1]){const m=[...p];m[o]+=h;if(inb(m[0],m[1])&&same(q.v,ix(m[0],m[1])))c+=2}}if(c<bc){bc=c;b=k}}P[i][o]+=b;P[i+1][o]+=b}
    // ұшы жақын жердегі жолға жалғанады
    if(P.length>1){const A=P[P.length-2],B2=P[P.length-1],a=A[0]!=B2[0]?0:1,s=Math.sign(B2[a]-A[a]);for(let k=1;k<=2;k++){const p=[...B2];p[a]+=s*k;if(inb(p[0],p[1])&&same(q.v,ix(p[0],p[1]))){B2[a]+=s*k;break}}}
    const S=new Set(),add=(x,z)=>{if(inb(x,z))S.add(ix(x,z))};add(...P[0]);for(let i=0;i<P.length-1;i++){let[x,z]=P[i];const[X,Z]=P[i+1];let g=0;while((x!=X||z!=Z)&&g++<400){if(x!=X)x+=Math.sign(X-x);else z+=Math.sign(Z-z);add(x,z)}}return[...S]}
  // алдын ала көрсету
  let pm=null;const pg=new THREE.PlaneGeometry(.94,.94).rotateX(-Math.PI/2),mt=new THREE.MeshBasicMaterial({transparent:true,opacity:.62,depthWrite:false});
  function show(L){if(!L||!L.length){if(pm)pm.count=0;return}pm=inst(pm,pg,L.length,mt,false);if(!pm.instanceColor)pm.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(pm.cap*3),3);pm.renderOrder=3;pm.count=L.length;L.forEach((i,k)=>{const[x,z]=st(i);pm.setMatrixAt(k,M4.makeTranslation(x+.5-HF,.055,z+.5-HF));pm.setColorAt(k,tmpC.set(solid(i)?0xff3b2a:0x4cff6a))});pm.instanceMatrix.needsUpdate=true;pm.instanceColor.needsUpdate=true}
  // ---------- бұрынғы жолдарды түзулеу ----------
  function tidy(){const t0=performance.now(),n=N0*N0,A=new Uint8Array(n),T=new Uint8Array(n),W=new Uint8Array(n);let used=0;
    for(let i=0;i<n;i++){const o=O0[i];if(isRoad(o))A[i]=o==6?1:o;if(isRail(o))T[i]=1;if(isWalk(o))W[i]=o;if(A[i]||T[i])used++}if(!used)return 0;
    for(const[P,Q]of[[T,A],[A,T]]){
      const at=(x,z)=>inb(x,z)&&P[z*N0+x]?1:0,FZ=new Uint8Array(n);
      // 4×4 және одан үлкен алаң — әдейі төселген, тимейміз
      for(let i=0;i<n;i++)if(P[i]){const[x,z]=st(i);let f=1;for(let a=0;a<4&&f;a++)for(let b=0;b<4&&f;b++)f=at(x+a,z+b);if(f)for(let a=0;a<4;a++)for(let b=0;b<4;b++)FZ[(z+b)*N0+x+a]=1}
      const RX=[0,1,1,1,0,-1,-1,-1],RZ=[-1,-1,0,1,1,1,0,-1];
      const simple=i=>{const[x,z]=st(i),r=RX.map((a,k)=>at(x+a,z+RZ[k]));let c=0,m=0;for(let k=0;k<8;k+=2)if(r[k]){m++;if(!(r[k+1]&&r[(k+2)%8]))c++}return m>1&&c<=1};
      const block=i=>{const[x,z]=st(i);for(const a of[-1,1])for(const b of[-1,1])if(at(x+a,z)&&at(x,z+b)&&at(x+a,z+b))return true;return false};
      const run=i=>{const[x,z]=st(i);let b=0;for(const[a,c]of[[1,0],[0,1]]){let k=1;for(const s of[-1,1])for(let j=1;j<14&&at(x+a*s*j,z+c*s*j);j++)k++;b=Math.max(b,k)}return b};
      // қабаттасқан (екі-үш қатар) жолдан біреуі ғана қалады
      const thin=()=>{for(let g=0;g<6;g++){const L=[];for(let i=0;i<n;i++)if(P[i]&&!FZ[i]&&block(i))L.push([run(i),i]);if(!L.length)break;L.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let ch=0;for(const[,i]of L)if(block(i)&&simple(i)){P[i]=0;ch=1}if(!ch)break}};
      const deg=i=>{let c=0;for(let d=0;d<4;d++){const j=nb(i,d);if(j>=0&&P[j])c++}return c},node=i=>FZ[i]||deg(i)!=2;
      const walk=(a,d)=>{const C=[a];let i=nb(a,d),p=a,g=0;while(g++<3000){C.push(i);if(i==a||node(i))break;let q=-1;for(let e=0;e<4;e++){const j=nb(i,e);if(j>=0&&P[j]&&j!=p)q=j}if(q<0)break;p=i;i=q}return C};
      const stubs=()=>{for(let i=0;i<n;i++)if(P[i]&&!FZ[i]&&!Q[i]&&deg(i)==1)for(let d=0;d<4;d++){const j=nb(i,d);if(j>=0&&P[j]&&!FZ[j]&&deg(j)>2)P[i]=0}};
      const TURN=5,cross=(c,d)=>{const[x,z]=st(c),q=e=>{const X=x+DX[e],Z=z+DZ[e];return inb(X,Z)&&Q[Z*N0+X]};return(q((d+1)%4)||q((d+3)%4))&&!(q(d)&&q((d+2)%4))};
      const dirs=C=>{const o=[];for(let k=1;k<C.length;k++){const a=C[k]-C[k-1];o.push(a==-N0?0:a==1?1:a==N0?2:3)}return o};
      const cost=C=>{const D=dirs(C);let s=D.length;for(let k=1;k<D.length;k++){if(D[k]!=D[k-1])s+=TURN;if(Q[C[k]]&&(!cross(C[k],D[k])||D[k]!=D[k-1]))s+=6}return s};
      const bends=C=>{const D=dirs(C);let s=0;for(let k=1;k<D.length;k++)if(D[k]!=D[k-1])s++;return s};
      // бұрылысы ең аз жол: ескі жолдан R ұяшықтан артық ауытқымайды
      function route(a,b,C,R,free){const ds=new Map(),wt=new Set();for(const c of C){const[x,z]=st(c);if(G0[c]==1)wt.add(c);for(let u=-R;u<=R;u++)for(let v=-R;v<=R;v++){if(!inb(x+u,z+v))continue;const k=ix(x+u,z+v),e=Math.max(Math.abs(u),Math.abs(v));if(!(ds.get(k)<=e))ds.set(k,e)}}
        const B=new Map(),from=new Map(),H=[];const push=(k,c,f)=>{if(!(B.get(k)<=c)){B.set(k,c);from.set(k,f);let i=H.length;H.push([c,k]);while(i){const p=i-1>>1;if(H[p][0]<=H[i][0])break;[H[p],H[i]]=[H[i],H[p]];i=p}}},pop=()=>{const r=H[0],l=H.pop();if(H.length){H[0]=l;let i=0;for(;;){let m=i;for(const c of[2*i+1,2*i+2])if(c<H.length&&H[c][0]<H[m][0])m=c;if(m==i)break;[H[m],H[i]]=[H[i],H[m]];i=m}}return r};
        const[bx,bz]=st(b),END=-7;for(let d=0;d<4;d++)push(a*4+d,0,-1);
        while(H.length){const[c,k]=pop();if(k==END)break;if(c>B.get(k))continue;const i=k>>2,d=k&3;const[x,z]=st(i);if(i==b||free&&i!=a&&Math.abs(x-bx)+Math.abs(z-bz)<3){push(END,c+2*(Math.abs(x-bx)+Math.abs(z-bz)),k);if(i==b)continue}
          for(let e=0;e<4;e++){if(i!=a&&e==(d+2)%4)continue;if(i==a&&e!=d)continue;if(i!=a&&Q[i]&&e!=d)continue;const j=nb(i,e);if(j<0||!ds.has(j))continue;let s=1+(e!=d?TURN:0)+.35*ds.get(j);
            if(j!=b){if(P[j]||W[j]||solid(j))continue;if(G0[j]==1&&!wt.has(j))s+=4;if(Q[j]){if(!cross(j,e))continue;s+=1}for(const f of[(e+1)%4,(e+3)%4]){const m=nb(j,f);if(m>=0&&P[m]&&m!=a&&m!=b)s+=6}}push(j*4+e,c+s,k)}}
        if(!B.has(END))return null;const o=[];let k=from.get(END);while(k>=0){o.push(k>>2);k=from.get(k)}return o.reverse()}
      const kind=C=>{const m={};for(const c of C)if(P[c])m[P[c]]=(m[P[c]]||0)+1;return+(Object.entries(m).sort((a,b)=>b[1]-a[1])[0]||[1])[0]};
      const lay=(C,k)=>{for(const c of C)if(!P[c])P[c]=k};
      function fix(C){if(C.length<4||bends(C)<1)return 0;const a=C[0],b=C[C.length-1];if(a==b)return 0;const k=kind(C),keep=new Map(C.map(c=>[c,P[c]])),dead=!FZ[b]&&deg(b)==1,c0=cost(C);for(const c of C.slice(1,-1))P[c]=0;if(dead)P[b]=0;for(const R of[2,3]){const N=route(a,b,C,R,dead);if(N&&N.length>1&&(N.length>C.length*.7||C.length<10)&&cost(N)<c0-.5){lay(N,k);return 1}}for(const[c,v]of keep)P[c]=v;return 0}
      thin();stubs();
      const chains=()=>{const seen=new Set(),L=[];for(let i=0;i<n;i++)if(P[i]&&node(i))for(let d=0;d<4;d++){const j=nb(i,d);if(j<0||!P[j])continue;const C=walk(i,d),e=C[C.length-1],k=i<e||i==e&&C[1]<C[C.length-2]?i+','+C[1]:e+','+C[C.length-2];if(seen.has(k))continue;seen.add(k);
          // тұйық ұшы соңында тұрсын: ол сәл жылжи алады
          L.push(deg(i)==1&&deg(e)!=1?C.reverse():C)}return L};
      const alive=C=>C.every(c=>P[c]);
      for(let g=0;g<3;g++){let ch=0;for(const C of chains())if(alive(C)&&performance.now()-t0<2500)ch+=fix(C);
        // қиылысты сәл жылжытып, оған кіретін жолдарды түзулейді
        for(let i=0;i<n&&performance.now()-t0<2500;i++){if(!P[i]||FZ[i]||Q[i]||deg(i)<3)continue;const L=[];for(let d=0;d<4;d++){const j=nb(i,d);if(j>=0&&P[j])L.push(walk(i,d))}if(L.some(C=>C[C.length-1]==i||C.length<2)||!L.some(C=>bends(C)))continue;
          const base=L.reduce((s,C)=>s+cost(C),0),keep=new Map(),ks=L.map(kind);for(const C of L)for(const c of C)keep.set(c,P[c]);const tip=L.map(C=>{const e=C[C.length-1];return!FZ[e]&&deg(e)==1}),clear=()=>{L.forEach((C,k)=>{for(const c of tip[k]?C:C.slice(0,-1))P[c]=0})},back=()=>{for(const c of tmp)P[c]=0;for(const[c,v]of keep)P[c]=v};let tmp=[],best=null,bc=base-.5;const[x,z]=st(i);
          for(let u=-2;u<=2;u++)for(let v=-2;v<=2;v++){if(!u&&!v||!inb(x+u,z+v))continue;const j=ix(x+u,z+v);clear();tmp=[];if(P[j]||Q[j]||W[j]||solid(j)||G0[j]==1){back();continue}P[j]=1;tmp.push(j);let s=1.5*Math.max(Math.abs(u),Math.abs(v)),R=[];for(let k=0;k<L.length&&s<bc;k++){const e=L[k][L[k].length-1],N=route(j,e,L[k],3,tip[k]);if(!N){s=1e9;break}s+=cost(N);for(const c of N)if(!P[c]){P[c]=ks[k];tmp.push(c)}R.push(N)}if(s<bc&&R.length==L.length){bc=s;best=R}back()}
          if(best){clear();best.forEach((N,k)=>lay(N,ks[k]));ch++}}
        // қиылыссыз сақина: екі тірек нүктеден екі бөлікке бөлінеді
        const seen=new Uint8Array(n);for(const C of chains())for(const c of C)seen[c]=1;for(let i=0;i<n;i++)if(P[i]&&!seen[i]){let d=0;while(d<4&&!(nb(i,d)>=0&&P[nb(i,d)]))d++;if(d>3)continue;const C=walk(i,d);if(C[C.length-1]!=i)continue;C.pop();for(const c of C)seen[c]=1;if(C.length<10)continue;
          const m=C.length,DD=dirs([...C,C[0]]),nb4=DD.filter((d,k)=>d!=DD[(k+m-1)%m]).length;if(nb4<=4)continue;const k=kind(C),kp=C.map(c=>P[c]),X=C.map(c=>c%N0),Z=C.map(c=>c/N0|0),x0=Math.min(...X),x1=Math.max(...X),z0=Math.min(...Z),z1=Math.max(...Z);
          // сақинаны төрт бұрышты тік төртбұрышқа түзулейді; ғимарат кедергі болса, ирегін ғана жазады
          const RC=[];for(let x=x0;x<=x1;x++)RC.push(ix(x,z0),ix(x,z1));for(let z=z0+1;z<z1;z++)RC.push(ix(x0,z),ix(x1,z));const lim=Math.max(3,Math.min(x1-x0,z1-z0)*.32);for(const c of C)P[c]=0;
          const good=RC.every(c=>{const[x,z]=st(c);if(P[c]||W[c]||Q[c]&&!kp[C.indexOf(c)]||Q[c]&&!(cross(c,x==x0||x==x1?0:1)&&!((x==x0||x==x1)&&(z==z0||z==z1)))||solid(c)||G0[c]==1&&!C.includes(c))return false;return C.some(q=>Math.max(Math.abs(q%N0-x),Math.abs((q/N0|0)-z))<=lim)});
          if(good){lay(RC,k);ch++;for(const c of RC)seen[c]=1;continue}C.forEach((c,j)=>P[c]=kp[j]);if(g)continue;
          const q=m>>1;for(const H of[C.slice(0,q+1),[...C.slice(q),C[0]]]){const c0=cost(H),hp=H.map(c=>P[c]);for(const c of H.slice(1,-1))P[c]=0;const N=route(H[0],H[H.length-1],H,1,false);if(N&&N.length>H.length*.85&&cost(N)<c0-.5){lay(N,k);ch++;for(const c of N)seen[c]=1}else H.forEach((c,j)=>P[c]=hp[j])}}
        thin();stubs();if(!ch)break}
      for(let i=0;i<n;i++)if(P[i]&&!deg(i)&&[1,-1,N0,-N0].some(d=>P===T?isRail(O0[i+d]):isRoad(O0[i+d])))P[i]=0}
    let c=0;for(let i=0;i<n;i++){const v=A[i]&&T[i]?6:A[i]||(T[i]?5:W[i]);if(v!=O0[i]&&!(solid(i)&&v)){O0[i]=v;mark(i%N0,i/N0|0);c++}}if(c){roadsD=true;Traf.replant();tidy.ms=performance.now()-t0}return c}
  return{begin,track,cells,show,tidy,solid}})();
