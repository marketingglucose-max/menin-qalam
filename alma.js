'use strict';
// Дайын Алматы: зәулім мұнаралар, бос алаңдар, екі өзен, қала ішінен өтетін қос жолды теміржол және халықаралық әуежай
function genAlmaty(){
  const X0=HF-30,Z0=HF-13,RW=[0,9,18,25,34],ZR=[0,9,18,25,34,43],W=64;let s=2292;const R=()=>{s=(s*16807)%2147483647;return s/2147483647},pk=a=>a[Math.floor(R()*a.length)];
  const l=new Uint8Array(NC*NC);for(let a=NC/2-2;a<NC/2+3;a++)for(let b=NC/2-2;b<NC/2+3;b++)l[b*NC+a]=1;load({v:2,N:N0,n:'Алматы',l:[...l].join(''),g:'',o:'',b:[],a:[]});
  const I=(x,z)=>ix(x+X0,z+Z0),ok=(x,z)=>inb(x+X0,z+Z0),put=(id,x,z,r=0,v=0)=>{const t=BY[id];return t&&can(t,x+X0,z+Z0,r)?add(t,x+X0,z+Z0,r,v):null};
  // Үлкен Алматы және Кіші Алматы өзендері таудан төмен ағады
  const riv=[z=>13.5+Math.sin(z*.21)*1.25,z=>49.5+Math.sin(z*.18+2)*1.3];for(const f of riv)for(let z=-19;z<61;z++)for(let x=0;x<W;x++)if(Math.abs(x+.5-f(z))<2.35)G0[I(x,z)]=1;
  for(const z of ZR)for(let x=0;x<W;x++)O0[I(x,z)]=z==25?9:1;for(let k=0;k<=7;k++)for(let z=0;z<44;z++)if(!O0[I(k*9,z)])O0[I(k*9,z)]=1;for(const x of[27,36])for(let z=-3;z<0;z++)O0[I(x,z)]=1;
  const rail=(x,z)=>{O0[I(x,z)]=O0[I(x,z)]==1?6:5};for(let x=-2;x<66;x++){rail(x,21);rail(x,47)}for(let z=22;z<47;z++){rail(-2,z);rail(65,z)}
  const TR=['terek','emen','qaiyn','shyrsha','terek'],FL=['raushan','koktem'];
  const pave=(X,Z,g)=>{for(let x=X;x<X+8;x++)for(let z=Z;z<Z+8;z++)if(G0[I(x,z)]!=1)G0[I(x,z)]=g};
  // алаң жиегі: ырғақпен қойылған ағаш, гүл, шам
  const rim=(X,Z,tr)=>{const c=[];for(let i=0;i<8;i++){c.push([X+i,Z],[X+i,Z+7]);if(i&&i<7)c.push([X,Z+i],[X+7,Z+i])}for(const[x,z]of c){const i=Math.min(x-X,X+7-x)+Math.min(z-Z,Z+7-z);put(i==0?'sham2':i==2?tr:i==1?'raushan':'qbuta',x,z)}};
  function sky(X,Z,g,q){pave(X,Z,g);const tr=pk(TR);if(q.length==3){const[a,b,c]=q.map(i=>BY[i]);put(a.id,X+(8-a.w>>1),Z+(8-a.d>>1),0);put(b.id,X,Z,2,0);put(c.id,X+8-c.w,Z+8-c.d,0,0);put('gulsagat',X+6,Z)||0;for(const[x,z]of[[6,1],[1,6],[1,4],[6,3]])put(tr,X+x,Z+z)}
    else{const m=q.every(i=>BY[i].w<3)?1:0;q.forEach((id,i)=>{const t=BY[id];put(id,i%2?X+8-m-t.w:X+m,i<2?Z+m:Z+8-m-t.d,i<2?2:0)});put('subq2',X+3,Z+3);for(const[x,z]of[[3,1],[4,6],[1,3],[6,4]])put(tr,X+x,Z+z);put('oryndyq',X+3,Z+5);put('oryndyq',X+4,Z+2,2)}rim(X,Z,tr)}
  function solo(X,Z,id,g){pave(X,Z,g);const t=BY[id];put(id,X+(8-t.w>>1),Z+(8-t.d>>1),0);for(let i=1;i<7;i++){put('qbuta',X,Z+i);put('qbuta',X+7,Z+i);put(FL[i%2],X+i,Z);put(FL[i%2],X+i,Z+7)}for(const a of[1,6])for(const b of[1,3,5])put('shyrsha',X+a,Z+b);for(const[a,b]of[[0,0],[7,0],[0,7],[7,7]])put('sham2',X+a,Z+b)}
  function heli(X,Z,q){pave(X,Z,6);const h=[put('heliped',X+1,Z+1),put('heliped',X+5,Z+5)];put(q[0],X+5,Z+1,2);put(q[1],X+1,Z+5,0);rim(X,Z,'terek');h.forEach((o,i)=>{if(o)Air.put(BY[['turheli','polheli'][i]],0,o,0)})}
  // бос алаң: тегіс көгал, тек бұрыштарында ағаш — құрылысқа дайын
  function free(X,Z){for(const[a,b]of[[0,0],[7,0],[0,7],[7,7]])put('terek',X+a,Z+b)}
  const P={
    '0,0':['zkub','zspiral','zoraq','zhexa'],'3,0':'esentai','6,0':['zbiznes','zpir','zyelken','zkristal'],
    '2,1':['zegiz','zbank','zoq','zyelken'],'3,1':['burj','zoq','zburama'],'4,1':['zsagat','zoraq','zgate','zhexa'],
    '0,2':['zdongelek','zkub','zcapsul','zburama'],'2,2':['zempire','zpagodaT','zdna'],'3,2':'qazotel','4,2':['zsatyly','zbiznes','zpir'],'6,2':['zegiz','zspiral','zbank','zhotel'],
    '3,3':['zyelken','zdongelek','zkub','zegiz'],'6,3':'heli'};
  for(let j=0;j<4;j++)for(const i of[0,2,3,4,6]){const X=i*9+1,Z=[1,10,26,35][j],q=P[i+','+j];if(!q)continue;else if(q=='heli')heli(X,Z,['zoq','zcapsul']);else if(typeof q=='string')solo(X,Z,q,15);else sky(X,Z,q.length==3?15:(i+j)%2?6:5,q)}
  // өзен жағалауы
  riv.forEach((f,k)=>{for(let z=-18;z<60;z++){const c=f(z);if(z%7==3)put(pk(['jelken','qayiq','yahta']),Math.floor(c),z,pk([0,2]));for(const x of[Math.floor(c-3.6),Math.floor(c+3.2)])if(ok(x,z)&&G0[I(x,z)]!=1){const i=(z+99)%4;if(i==0)put(k?'qaiyn':'terek',x,z);else if(z>0&&z<43)put(i==2?'oryndyq':i==1?'raushan':'sham',x,z,x<c?1:3)}}});
  // теміржол бойы
  put('vokzal',29,22,0);for(let x=1;x<63;x++)if(x%9&&G0[I(x,19)]!=1){if(x%3==1)put('terek',x,19);if(x%3==2)put('qbuta',x,24)}
  // әуежай: тұрақта бос орын да бар, басқа қаладан ұшып келуге болады
  const a=put('auejai2',19,-19,0);if(a){const p=['a320','b787','atr','a320','b747','jukush','bizjet','cessna'],h=['sanheli','mi8','ortheli'],S=a.t.port.slots;let i=0,k=0;S.forEach((q,n)=>{const id=q.k=='p'?p[i++]:h[k++];if(id)Air.put(BY[id],i%3,a,n)})}
  for(let x=0;x<W;x++)if(R()<.3)put(pk(TR),x,-2);
  // қала шетіндегі жайылымда мал мен аңдар өзі жайылады
  [['ajylqy',5],['aqoi',7],['asiyr',4],['atuie',2],['akiik',3],['aeshki',3]].forEach(([id,n],k)=>{const cx=5+k*10,cz=k%2?56:52;for(let i=0,g=0;i<n&&g<60;g++)if(put(id,Math.round(cx+(R()-.5)*8),Math.round(cz+(R()-.5)*6),Math.floor(R()*4)))i++});for(let i=0;i<4;i++)put('aqqu',Math.floor(riv[i%2](52+i))+(i%2),50+i*2,i);
  growCity(71,1);
  // қызықты көліктер
  Traf.scan();const C=ITEMS.filter(t=>t.drive&&!/syra|f1|traktor|qar$/.test(t.id));C.forEach((t,i)=>Traf.place(t,0,X0+(i*11)%W,Z0+ZR[i%6],1));
  for(const b of B.keys())dirtyK.add(b);markAll();rivFit();roadsD=true;emit=null}
