'use strict';
// Үлкен Алматы: дайын қаланың айналасына 14×14 бөлік (224×224 ұяшық) көлемінде аудандар салынады.
// Даңғылдар торы бұрынғы көшелердің жалғасы, екі өзен қала бойымен ағып өтеді, шетінде айналма теміржол бар.
function megaCity(c){
  const{R,pk,sh,put,col,pave,side,deco,nx,HL,SL,KL,K,TR,FL}=c,A=CH,E=CH*(NC-1),L=[];
  for(let j=1;j<NC-1;j++)for(let k=1;k<NC-1;k++)if(!land[j*NC+k])L.push(j*NC+k);
  const was=land.slice(),core=(x,z)=>x>=0&&z>=0&&x<N0&&z<N0&&was[(z>>4)*NC+(x>>4)]>0;growLand(L);
  const LX=[...c.LX],LZ=[...c.LZ],cx0=LX[0],cx1=LX[LX.length-1],cz0=LZ[0],cz1=LZ[LZ.length-1];
  for(const G of[LX,LZ]){while(G[0]-9>=A+5)G.unshift(G[0]-9);while(G[G.length-1]+9<=E-6)G.push(G[G.length-1]+9)}
  const ex0=LX[0],ex1=LX[LX.length-1],ez0=LZ[0],ez1=LZ[LZ.length-1];
  // ---------- өзендер: таудан далаға дейін, болмашы ирек ----------
  const RV=[];for(const[z0,dz]of[[cz0-1,-1],[cz1+1,1]]){let zz=z0;while(land[(zz>>4)*NC+(cx0+20>>4)]&&core(cx0+20,zz+dz))zz+=dz;for(let x=cx0;x<cx1;x++)if(G0[ix(x,zz)]==1){let e=x;while(G0[ix(e,zz)]==1)e++;const m=(x+e)/2,w=(e-x)/2;RV.push([m,dz]);for(let z=zz+dz,t=0;z>=A&&z<E;z+=dz,t++){const q=m+Math.sin(t*.13)*Math.min(2.2,t*.12);for(let X=Math.floor(q-w-1);X<=q+w+1;X++)if(Math.abs(X+.5-q)<w+.1)G0[ix(X,z)]=1}x=e}}
  const nearR=(x,z)=>RV.some(([m,dz])=>Math.abs(x-m)<5.5&&(dz<0?z<cz0:z>cz1));
  // ---------- орам торы. S — біріктірілген үлкен алаңдар: [баған, қатар, ені, бойы, түрі] ----------
  const ic=v=>LX.findIndex(q=>q>=v),I0=ic(cx0),I1=ic(cx1),J0=LZ.indexOf(cz0),J1=LZ.indexOf(cz1),NI=LX.length-1,NJ=LZ.length-1;
  const S=[[I0-3,J0+4,2,2,'lake'],[I1+2,J1-5,2,2,'bigpark'],[I0-6,J1+1,3,2,'air'],[I1+1,J0-3,2,2,'world'],[I0-5,J0-4,2,2,'qaz'],[I1+1,J1+1,2,1,'fun'],[I0+1,J1+2,1,2,'bigpark2']],own=new Int8Array(NI*NJ).fill(-1);
  S.forEach(([i,j,w,h],n)=>{for(let b=j;b<j+h;b++)for(let a=i;a<i+w;a++)if(a>=0&&b>=0&&a<NI&&b<NJ)own[b*NI+a]=n});
  const same=(a,b)=>a>=0&&a==b;
  const set=(x,z,v)=>{const q=ix(x,z);if(inb(x,z)&&!occ[q]&&!O0[q])O0[q]=v};
  LX.forEach((x,i)=>{for(let j=0;j<NJ;j++){const z0=LZ[j],z1=LZ[j+1];if(x>=cx0&&x<=cx1&&z0>=cz0&&z1<=cz1)continue;if(i&&i<NI&&same(own[j*NI+i-1],own[j*NI+i]))continue;if(nearR(x,z0+4))continue;const v=i&&i<NI&&(i%4==1)?9:1;for(let z=z0;z<=z1;z++)set(x,z,v)}});
  LZ.forEach((z,j)=>{for(let i=0;i<NI;i++){const x0=LX[i],x1=LX[i+1];if(z>=cz0&&z<=cz1&&x0>=cx0&&x1<=cx1)continue;if(j&&j<NJ&&same(own[(j-1)*NI+i],own[j*NI+i]))continue;const v=j&&j<NJ&&(j%4==1)?9:1;for(let x=x0;x<=x1;x++)set(x,z,v)}});
  // ---------- айналма теміржол ----------
  const r0=ex0-3,r1=ex1+3,q0=ez0-3,q1=ez1+3;for(let x=r0;x<=r1;x++){set(x,q0,5);set(x,q1,5)}for(let z=q0;z<=q1;z++){set(r0,z,5);set(r1,z,5)}
  // ---------- Пуассон дискі: ірі ағаш алдымен, арасы оның көлеміне қарай, содан соң ұсағы ----------
  const poi=(X,Z,w,h,den=1)=>{const P=[],ok=(x,z)=>!occ[ix(x,z)]&&!O0[ix(x,z)]&&G0[ix(x,z)]!=1;for(const[ids,r,n]of[[['emen','kashtan'],2.7,3],[['terek','uyenki','shyrsha'],1.9,4],[['qaiyn','shyrsha'],1.45,3],[['raushan','koktem','lala','qyzgaldaq','qbuta'],1.05,3]])for(let i=0;i<w*h*n*.3*den;i++){const x=X+Math.floor(R()*w),z=Z+Math.floor(R()*h);if(!ok(x,z)||P.some(p=>Math.hypot(p[0]-x,p[1]-z)<(p[2]+r)/2+.1))continue;if(put(pk(ids),x,z))P.push([x,z,r])}};
  const walkw=(x0,z0,x1,z1,v=4)=>{const dx=Math.sign(x1-x0),dz=Math.sign(z1-z0);for(let x=x0,z=z0;;x+=dx,z+=dz){if(G0[ix(x,z)]!=1)set(x,z,v);if(x==x1&&z==z1)break}};
  // ---------- орам түрлері ----------
  const bag=ids=>{let a=[];return()=>{if(!a.length)a=sh(ids);return a.pop()}};
  const FL2=bag(['pater9','pater16','kondo','paterK','gardenap','pater12']),QG=bag(['mektep','auruhana','universitet','kolledj','sanatoriy','sudjuzu','murajai','akimdik']),QS=bag(['balabaqsha','kitaphana','police','ort','teatr','kinoteatr','planetariy','muzmektep','perzent','ghylym','oner','kosmos','elshilik','ozon','sot']),ZV=bag(['zmetal','zmunai','zavto','zkeme']),ZS=bag(['znan','zsut','zkiim','zqant','zkirpish','zshyny','zelektr','zoyin','zqagaz','zshokolad','zkonserv','zmebel2','zshai','zirim','zaiaq','zkamfit']),VL=bag(['villa','saray','taskorgan','villa']),VS=bag(['modern','modern2','ispan','viktor','vikto3','tropik','japon','parij','viktor2']),BZ=bag(['market','bazar','fudkort','avtosalon']),FR=bag(['siyr','jylqy','qoi','eshki','alpakaf','kurkef','tuieqf','qazf']),CR=bag(['biday','jugeri','kungebagys','lavanda','maqta','qyzanaq','qulpynai','asqabaq','juzim','egis']),SP=bag(['stadion','medeu','golf','akvapark','karting','zoopark']);
  const M={...K,
    flats(X,Z,w,h){side(X,Z,w,h,2,[FL2(),FL2(),FL2(),FL2()]);side(X,Z,w,h,0,[FL2(),FL2(),FL2(),FL2()]);put('oinalan',X+2,Z+3);put(pk(['basket','voleibol','skeyt']),X+w-4,Z+3);poi(X,Z,w,h)},
    houses(X,Z,w,h){side(X,Z,w,h,2,nx(HL,4,0));side(X,Z,w,h,0,nx(HL,4,0));side(X,Z+2,w,h-4,1,nx(HL,1,0),0,1);side(X,Z+2,w,h-4,3,nx(HL,1,0),0,1);if(R()<.4)put('oinalan',X+3,Z+3);poi(X,Z,w,h)},
    villa(X,Z,w,h){put(VL(),X,Z,2);put(VL(),X+w-3,Z+h-3,0);put(VS(),X+w-3,Z,2);put(VS(),X,Z+h-2,0);put('basseyn',X+(w>>1)-1,Z+3);for(let i=0;i<w;i++)if(R()<.4){put('qbuta',X+i,Z);put('qbuta',X+i,Z+h-1)}poi(X,Z,w,h,1.2)},
    civic(X,Z,w,h){pave(X,Z,w,h,pk([15,5]));const a=QG(),t=BY[a];put(a,X+(w-t.w>>1),Z,2);side(X,Z,w,h,0,[QS(),pk(['poshta','bank','emhana','tis']),QS()],1);poi(X,Z,w,h,.8)},
    works(X,Z,w,h){pave(X,Z,w,h,6);const a=ZV(),t=BY[a];put(a,X,Z,2);put(ZS(),X+w-3,Z,2);side(X,Z,w,h,0,[ZS(),ZS()],1);put('transform',X+4,Z+4);put('konteiner',X+w-2,Z+3);deco(X,Z,w,h,.18)},
    energy(X,Z,w,h){if(R()<.5){put('jes',X,Z,2);put('kunferma',X+4,Z);put('kunferma',X+4,Z+2);put('transform',X+4,Z+4);put('gres',X+w-5,Z+h-4,0)}else for(let z=0;z<h-1;z+=2)for(let x=0;x<w-1;x+=2)put(R()<.75?'kunpanel':'spudnik',X+x,Z+z);put('jelturb',X+w-1,Z+h-1);deco(X,Z,w,h,.12)},
    market(X,Z,w,h){pave(X,Z,w,h,3);const a=BZ(),t=BY[a];put(a,X+(w-t.w>>1),Z,2);side(X,Z,w,h,0,nx(SL,4,1));side(X,Z,w,h-2,1,nx(SL,3,1),0,1);deco(X,Z,w,h,.4)},
    arena(X,Z,w,h){const a=SP(),t=BY[a];pave(X,Z,w,h,14);put(a,X+(w-t.w>>1),Z,2);side(X,Z,w,h,0,['parking','sportzal','tennis'],1);poi(X,Z,w,h,.7)},
    farm(X,Z,w,h){put(FR(),X,Z,2);put('qora',X+w-3,Z,2);const a=CR(),b=CR();for(let x=0;x<w;x++)for(let z=4;z<h;z++)put(x<w>>1?a:b,X+x,Z+z);put('silos',X+3,Z+1);poi(X,Z,w,4,.5)},
    gas(X,Z,w,h){K.auto(X,Z,w,h)},
    grove(X,Z,w,h){const m=X+(w>>1),n=Z+(h>>1);walkw(X,n,X+w-1,n,8);walkw(m,Z,m,Z+h-1,8);put(pk(['subq2','esaqyn','esbiu','obelisk']),m+1,n+1);put('besedka',X+1,Z+1);put('oryndyq',m-1,n-1);poi(X,Z,w,h,1.6)},
    bank(X,Z,w,h){for(let i=0;i<6;i++)put(pk(['jelken','qayiq','yahta','aqqu']),X+Math.floor(R()*w),Z+Math.floor(R()*h),pk([0,2]));
      for(let z=Z;z<Z+h;z++){let a=-1,b=-1;for(let x=X;x<X+w;x++)if(G0[ix(x,z)]==1){if(a<0)a=x;b=x}if(a<0)continue;for(const x of[a-1,b+1])if(x>=X&&x<X+w)set(x,z,8)}
      side(X,Z,4,h,3,nx(HL,h/2|0,0));side(X+w-4,Z,4,h,1,nx(w>12?SL:HL,h/2|0,w>12?1:0));poi(X,Z,w,h,1.1)},
    // ---------- үлкен алаңдар ----------
    lake(X,Z,w,h){const a=X+w/2,b=Z+h/2;for(let z=Z;z<Z+h;z++)for(let x=X;x<X+w;x++){const t=Math.atan2(z+.5-b,x+.5-a),r=Math.hypot((x+.5-a)/w*2,(z+.5-b)/h*2)+Math.sin(t*3+1)*.07;if(r<.7)G0[ix(x,z)]=1;else if(r<.82&&z>b)G0[ix(x,z)]=2;else if(r<.95)set(x,z,r<.93?8:0)}
      for(let i=0;i<14;i++)put(pk(['jelken','aqqu','qayiq','yahta','togan','aqqu']),Math.floor(a+(R()-.5)*w*.6),Math.floor(b+(R()-.5)*h*.6),pk([0,1,2,3]));put('londoneye',X+w-3,Z,2);put('kofe',X,Z+h-2,0);put('balmuz',X+w-2,Z+h-2,0);put('subq2',X,Z);poi(X,Z,w,h,1.1)},
    bigpark(X,Z,w,h){const m=X+(w>>1),n=Z+(h>>1);for(let x=m-3;x<=m+3;x++)for(let z=n-3;z<=n+3;z++)G0[ix(x,z)]=15;walkw(X,n,m-4,n,8);walkw(m+4,n,X+w-1,n,8);walkw(m,Z,m,n-4,8);walkw(m,n+4,m,Z+h-1,8);put('subq3',m-1,n);put('besedka',X+2,Z+2);put('labirint',X+w-5,Z+2);put('oinalan',X+2,Z+h-4);put('tuatas',m-3,n-3);poi(X,Z,w,h,1.8)},
    bigpark2(X,Z,w,h){M.bigpark(X,Z,w,h)},
    air(X,Z,w,h){const o=put('auejai2',X+(w-26>>1),Z,0);if(!o)return;const p=['b787','a320','atr','bizjet','a320','cessna'],q=['mi8','sanheli'];let i=0,k=0;o.t.port.slots.forEach((s,n)=>{const id=s.k=='p'?p[i++]:q[k++];if(id&&BY[id])Air.put(BY[id],(i+1)%3,o,n)});deco(X,Z,w,h,.3)},
    world(X,Z,w,h){pave(X,Z,w,h,15);const P=[['eiffel',0,0],['kolizei',4,0],['tajmahal',9,0],['bigben',14,1],['sidney',0,5],['pyramida',5,5],['piza',10,5],['erkindik',13,4],['vasiliy',0,10],['hagia',4,10],['atomium',9,10],['pagoda',13,8],['sagrada',13,12],['sfinks',4,15],['hrist',10,14],['stounhenj',0,14]];for(const[i,x,z]of P)put(i,X+x,Z+z,0);poi(X,Z,w,h,.9)},
    qaz(X,Z,w,h){pave(X,Z,w,h,12);const P=[['hanshatyr',0,0],['baiterek',7,0],['aqordap',13,0],['nuralem',0,6],['iassaui',5,6],['opera',12,6],['asar',0,11],['qazaqeli',5,12],['nurgasyr',9,12],['jarkentm',14,11],['kiizuy',0,15],['kiizuy',3,15],['altynadam',14,15]];for(const[i,x,z]of P)put(i,X+x,Z+z,0);poi(X,Z,w,h,.9)},
    fun(X,Z,w,h){pave(X,Z,w,h,3);const P=[['amerika',0,0],['shorpe',6,0],['karusel',10,0],['tsirk',13,0],['kese',6,3],['munara',9,3],['tornado',0,5],['autodrom',4,6],['aeroshar',8,6],['keme2',11,5],['batut',15,6]];for(const[i,x,z]of P)put(i,X+x,Z+z,0);deco(X,Z,w,h,.35)}};
  // ---------- аудандар ----------
  const C1=[LX[I0-4]+4,LZ[J1-4]+4],C2=[LX[I1+3]+4,LZ[J0+3]+4],dst=(x,z,p)=>Math.hypot(x-p[0],z-p[1])/9,done=new Set();
  // ауданға тән орамдар кезекпен алынады: көршілес екеуі бірдей болмайды
  const Q={sky:['sky','sky','market','sky','sky','grove','sky','civic'],west:['flats','shop','flats','grove','civic','flats','market','flats','gas'],north:['villa','houses','villa','grove','villa','shop','houses','arena'],east:['houses','flats','shop','houses','civic','grove','flats','gas','arena'],south:['works','works','mall','works','energy','works','gas','houses'],mix:['houses','shop','houses','flats','market','houses','civic','grove','houses','sport'],edge:['farm','houses','farm','grove','farm','houses']},cur={};
  const nxt=(d,last)=>{const a=Q[d];cur[d]=cur[d]===undefined?Math.floor(R()*a.length):cur[d];let t=a[cur[d]++%a.length];if(last.includes(t)&&t!='sky')t=a[cur[d]++%a.length];return t},GR=[];
  for(let j=0;j<NJ;j++)for(let i=0;i<NI;i++){if(LX[i]>=cx0&&LX[i+1]<=cx1&&LZ[j]>=cz0&&LZ[j+1]<=cz1)continue;const o=own[j*NI+i];let X=LX[i]+1,Z=LZ[j]+1,w=LX[i+1]-LX[i]-1,h=LZ[j+1]-LZ[j]-1,kind;
    if(o>=0){if(done.has(o))continue;done.add(o);const s=S[o];w=LX[s[0]+s[2]]-LX[s[0]]-1;h=LZ[s[1]+s[3]]-LZ[s[1]]-1;kind=s[4]}
    else{if(nearR(LX[i],Z+3))continue;if(nearR(LX[i+1],Z+3))w=LX[i+2]-LX[i]-1;let wt=0;for(let x=X;x<X+w;x++)for(let z=Z;z<Z+h;z++)if(G0[ix(x,z)]==1)wt++;
      const mx=X+w/2,mz=Z+h/2,last=[GR[j*NI+i-1],GR[(j-1)*NI+i]];if(wt>8)kind='bank';else if(dst(mx,mz,C1)<1.9||dst(mx,mz,C2)<1.9)kind=nxt('sky',last);else{const edge=i<1||j<1||i>NI-2||j>NJ-2,d=edge&&R()<.55?'edge':mz<cz0?'north':mz>cz1?(mx<128?'south':'mix'):mx<cx0?'west':'east';kind=nxt(d,last)}GR[j*NI+i]=kind}
    M[kind](X,Z,w,h)}
  // ---------- вокзалдар мен жол бойы ----------
  put('vokzal',(ex0+ex1>>1)-2,q0-0+1,0);for(let x=r0;x<=r1;x+=2)for(const z of[q0-1,q1+1])if(R()<.7)put(pk(TR),x,z);for(let z=q0;z<=q1;z+=2)for(const x of[r0-1,r1+1])if(R()<.7)put(pk(TR),x,z);
  for(let x=r0+3;x<r1-2;x+=2)for(const z of[q0+1,q1-1])if(R()<.4)put('qbuta',x,z);
  // ескі орталықтың бос орамдары да толады, оңтүстігіндегі көгалда мал еркін жайылады
  const FQ=['grove','shop','civic','market','flats','grove','arena','shop','mall','houses'];let fq=0;const bare=(X,Z)=>{for(let x=X;x<X+8;x++)for(let z=Z;z<Z+8;z++){const i=ix(x,z);if(occ[i]||O0[i]||G0[i]==1)return false}return true};
  const ax=HF-30,az=HF-13;for(const z of[1,10,26,35])for(const i of[0,2,3,4,6])if(bare(ax+i*9+1,az+z))M[FQ[fq++%FQ.length]](ax+i*9+1,az+z,8,8);
  for(const[X,Z,w,h]of[[ax-1,az+48,66,13],[ax+4,az-18,8,16],[ax+53,az-18,10,16]])poi(X,Z,w,h,.45);
  return L.length}
