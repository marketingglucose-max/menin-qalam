'use strict';
// Қозғалыс: оң жақпен жүру, арақашықтық, қиылыс кезегі, жаяу жүргіншіге жол беру, теміржол өткелі.
// Көлік орны — жол ұяшықтарының тізбегі (P) және бірінші ұяшықта жүрген ұзындығы (s).
const Traf=(()=>{
  const LN=.2,SC=.82;
  const bp=(di,d,t)=>bez({x:0,z:0},di,d<0?di:d,LN,t);
  // әр бұрылыстың ұзындығы және қандай бұрылыстар бір-біріне кедергі
  const LEN=[],CF=[];for(let a=0;a<4;a++)for(let b=0;b<4;b++){let L=0,p=bp(a,b,0);for(let i=1;i<=20;i++){const q=bp(a,b,i/20);L+=Math.hypot(q[0]-p[0],q[1]-p[1]);p=q}LEN[a*4+b]=L}
  for(let i=0;i<16;i++){CF[i]=[];for(let j=0;j<16;j++){let m=9;for(let a=0;a<=12;a++)for(let b=0;b<=12;b++){const p=bp(i>>2,i&3,a/12),q=bp(j>>2,j&3,b/12);m=Math.min(m,Math.hypot(p[0]-q[0],p[1]-q[1]))}CF[i][j]=m<.3}}
  const len=p=>p.dout<0?1:LEN[p.din*4+p.dout],ci=p=>ix(p.x,p.z);
  // ---------- үлгілер ----------
  const AK=[[RD,'sedan'],[0x3f8fd8,'sedan'],[GO,'taxi'],[W,'sedan'],[0x4fae5a,'van'],[0x3f8fd8,'bus'],[0xf0803a,'truck'],[0x243a63,'police'],[0xff9fb8,'van'],[0x8a5fd0,'sport'],[0xe0483e,'bus'],[0x2fa5a8,'sedan'],[0xe9ebec,'suv'],[0x1c1e22,'suv'],[0x8d959b,'sedan'],[0x15171a,'lux'],[0xf0f1f0,'hatch'],[0x9c1f24,'hatch'],[0x35506e,'suv'],[0xb9bfc4,'lux'],[0x24407a,'sedan'],[0x5a4632,'pickup'],[0xc7ccd0,'pickup'],[0xeef0f0,'van'],[0x6d7278,'hatch'],[0x7a1f26,'suv'],[0xf2f3f2,'sedan'],[0x2b2f35,'sedan'],[0xd8a21e,'sport'],[0x12161c,'sport'],[0x3f5f4a,'hatch'],[0x9a1420,'sport']],MD=new Map();
  function model(k){let m=MD.get(k);if(m)return m;let f,s=SC;if(k[0]=='a'){const[c,n]=AK[+k.slice(1)];f=b=>car(b,c,n)}else{const[id,v]=k.slice(1).split('|');const t=BY[id];f=b=>t.drive(b,pal(t,+v))}
    // алыстан қарапайым, жақыннан толық бейне: дөңгелектері бөлек айналады
    const g=gOf(b=>{b.lite=1;f(b)}),bb=g.boundingBox,hw=Math.max(.045,Math.min(.108,Math.max(-bb.min.x,bb.max.x)*s*.86)),L=(bb.max.z-bb.min.z)*s,h=bb.max.y*s;m={g,s,L,h,hw,ms:Math.pow(L/.42,2)*Math.max(.3,hw/.085)*(h>.185?1.7:1),mesh:null,mh:null,gh:null,wl:[],n:0,nh:0,M:[],H:[],hi(){if(!m.gh)m.gh=gOf(b=>{b.wl=m.wl;f(b)});return m.gh}};MD.set(k,m);return m}
  const kind=k=>AK[+k.slice(1)][1];let whM=null,wwM=null;const WM4=new THREE.Matrix4(),WE=new THREE.Euler();
  const PT=[[0xe0483e,0x3a2a20],[0x3f8fd8,0x2a2018],[0xf5bd2e,0x8a5a30],[0x4fae5a,0x3a2a20],[0xff8fb5,0xd9a04a],[0xffffff,0x2a2018],[0x7a4fc0,0x6a3a20],[0x2fa5a8,0x3a2a20]].map(([c,h])=>inst(null,gOf(b=>person(b,c,h,[0x3a4a78,0x2c2e34,0x6a5a48,0x4a4e56][c%4],1)),40,MAT,false));
  const bubG=gOf(b=>{b.ell(0,.055,0,.085,.05,.02,0xffffff,{seg:14,r:8});b.tri([-.045,.02,.004],[-.01,.012,.004],[-.05,-.02,.004],0xffffff);for(const i of[-1,0,1])b.ell(i*.036,.055,.018,.0105,.0105,.008,0x4a5a66,{seg:7,r:4})});let bub=null;
  const LC=inst(null,gOf(b=>loco(b)),16,MAT,false),WG=[[0x3f8fd8,GO],[RD,0x6a5a4a],[0x2fa58f,0],[GO,0x8a5a35],[0x7a4fc0,0]].map(q=>inst(null,gOf(b=>wagon(b,...q)),24,MAT,false));
  let PL=null,OB=[],OX=[],XT=[],shc=null,shp=null,LB=new Set(),cars=[],walk=[],trains=[],pend=[],own=[],roadL=[],walkL=[],railL=[],railC=new Set(),now=0,calm=0,uid=1,hl=null;
  const LK=new Uint8Array(N0*N0),JN=new Uint8Array(N0*N0),XW=new Uint8Array(N0*N0);
  const jr=new Map(),jw=new Map(),xreq=new Map(),xcool=new Map(),xst=new Map();let cc=new Map(),claims=new Set(),xb=new Set(),xn=new Map();
  const shG8=new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),shM8=new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,map:(()=>{const c=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d'),g=q.createRadialGradient(32,32,8,32,32,32);g.addColorStop(0,'rgba(8,12,18,.62)');g.addColorStop(.6,'rgba(8,12,18,.42)');g.addColorStop(1,'rgba(8,12,18,0)');q.fillStyle=g;q.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})()});
  // ---------- жолды қайта санау ----------
  function scan(){
    roadL=[];walkL=[];railL=[];LK.fill(0);JN.fill(0);XW.fill(0);
    land.forEach((v,k)=>{if(!v)return;const X=(k%NC)*CH,Z=(k/NC|0)*CH;for(let z=Z;z<Z+CH;z++)for(let x=X;x<X+CH;x++){const i=ix(x,z);if(isR(x,z)){roadL.push(i);let m=0,n=0;for(let d=0;d<4;d++)if(isR(x+DX[d],z+DZ[d])){m|=1<<d;n++}LK[i]=m;JN[i]=n>2||O0[i]==6?1:0}if(isP(x,z))walkL.push(i);if(isT(x,z))railL.push(i)}});
    for(const i of roadL)if((O0[i]==1||O0[i]==9)&&[1,2,4,5,8,10].includes(LK[i]))for(let d=0;d<4;d++)if(LK[i]>>d&1){const j=i+DX[d]+DZ[d]*N0;if(JN[j]&&O0[j]!=6)XW[i]|=1<<d}
    jr.clear();jw.clear();xreq.clear();calm=now+2;
    const fix=c=>{const p=c.P[0];if(!isR(p.x,p.z))return false;const m=LK[ci(p)];c.R=[];c.cl=[];c.P=[p];if(p.dout<0||!(m>>p.dout&1)){const o=len(p);p.dout=pickDir(isR,p.x,p.z,p.din,.5);c.s=Math.min(c.s/o,.95)*len(p)}
      // жол өзгергенде кірген жағы жоқ болып қалса, бар жағына түзетеді: әйтпесе артындағы көлік оны көрмейді
      if(p.dout>=0&&!(m>>((p.din+2)%4)&1)){const e=[0,1,2,3].filter(d=>d!=p.dout&&m>>d&1);if(e.length){const o=len(p);p.din=(e.includes((p.dout+2)%4)?p.dout:(e[0]+2)%4);c.s=Math.min(c.s/o,.95)*len(p)}}
      if(JN[ci(p)])hold(c,0,len(p)-c.s+c.L/2);return true};
    cars=cars.filter(fix);own=own.filter(o=>o.c?cars.includes(o.c):true);
    // түзетуден кейін қабаттасып қалғандар: қаланікі кетеді, сіздікі бос орын күтеді
    {const K=[];for(const c of[...cars].sort((a,b)=>!!b.own-!!a.own)){const q=where(c);if(K.some(([e,L])=>Math.hypot(e[0]-q[0],e[1]-q[1])<1.2&&hits(e,L,q,c.L))){rel(c,()=>true);if(c.own){const p=c.P[0],o=c.own;o.x=p.x;o.z=p.z;o.r=Math.max(0,p.dout);o.c=null;pend.push(o)}cars=cars.filter(e=>e!==c)}else K.push([q,c.L])}}
    if(PL&&PL.own&&!own.includes(PL.own))own.push(PL.own);Park.dirty=true;
    const T=env.traffic,free=roadL.filter(i=>!JN[i]&&LK[i]).length,big=Kz.at=='almaty',na=Math.min(big?MOB?110:250:MOB?55:100,Math.floor(free/(big?3.4:8)*T)),np=Math.min(MOB?90:180,Math.floor(walkL.length/5*T));
    let a=0;cars=cars.filter(c=>c.own||a++<na);
    walk=walk.filter(p=>isP(p.x,p.z)&&isP(p.X,p.Z)&&(p.cr<0||XW[p.cr>>2]>>(p.cr&3)&1)).slice(0,np);trains=trains.filter(t=>t.s.every(q=>isT(q.x,q.z)));
    for(let i=0;a<na&&i<500;i++){const k=roadL[Math.random()*roadL.length|0];if(JN[k])continue;if(spawnAt('a'+(Math.random()*AK.length|0),k%N0,k/N0|0,Math.random()*4|0))a++}
    for(let i=0;walk.length<np&&i<700;i++){const k=walkL[Math.random()*walkL.length|0],p={x:k%N0,z:k/N0|0,k:Math.random()*4|0,m:Math.random()*PT.length|0,sp:.26+Math.random()*.12,j:-.015-Math.random()*.055,ph:Math.random()*9,kid:Math.random()<.16};p.X=p.x;p.Z=p.z;p.K=p.k;if(next(p,true)){p.u=p.go?Math.random():0;walk.push(p)}}
    railScan(T);
  }
  // үлкен қалада алыстағы көлік пен жаяу адам көрінбейтін жақын көшеге ауысады, айналаңыз әрдайым қыз-қыз қайнайды
  let mvT=0;function gather(dt){if((mvT-=dt)>0)return;mvT=.35;const BG=roadL.length>=3500,X=view.x+HF,Z=view.z+HF,R=Math.max(46,Math.min(150,view.dist*1.25)),hid=(x,z)=>{V3.set(x-HF,.2,z-HF).project(cam);return V3.z>1||Math.abs(V3.x)>1.15||Math.abs(V3.y)>1.15||Math.hypot(x-HF-cam.position.x,z-HF-cam.position.z)>34+view.dist*.4},rnd=()=>{const a=Math.random()*TAU,r=R*(.25+Math.random()*.65);return[Math.floor(X+Math.cos(a)*r),Math.floor(Z+Math.sin(a)*r)]};
    let n=0;for(let i=0;i<cars.length&&n<4;i++){const c=cars[i];if(c.own)continue;const p=c.P[0];const st=c.tt>15&&(hid(p.x,p.z)||c.tt>32&&Math.hypot(p.x-HF-cam.position.x,p.z-HF-cam.position.z)>16);if(!st&&(!BG||Math.hypot(p.x-X,p.z-Z)<R*1.25||!hid(p.x,p.z)))continue;for(let t=0;t<14;t++){const[x,z]=rnd();if(!isR(x,z)||JN[ix(x,z)]||!hid(x,z))continue;const e=spawnAt(c.k,x,z,Math.random()*4|0);if(e){e.v=e.vm*.6;rel(c,()=>true);cars.splice(cars.indexOf(c),1);n++;i--}break}}
    if(!BG)return;n=0;for(const p of walk){if(n>5)break;if(p.fg||Math.hypot(p.x-X,p.z-Z)<R*.8||!hid(p.x,p.z))continue;for(let t=0;t<14;t++){const a=Math.random()*TAU,r=4+Math.random()*R*.5,x=Math.floor(X+Math.cos(a)*r),z=Math.floor(Z+Math.sin(a)*r);if(!isP(x,z)||!hid(x,z))continue;p.x=p.X=x;p.z=p.Z=z;p.K=p.k;p.cr=-1;if(next(p,true))p.u=p.go?Math.random():0;n++;break}}}
  // ---------- көлік қою ----------
  function put(c){cars.push(c);const i=ci(c.P[0]);cc.has(i)?cc.get(i).push(c):cc.set(i,[c]);c.i0=i;c.d0=c.P[0].din;c.s0=c.s}
  function where(c){const p=c.P[0];return bez(p,p.din,p.dout<0?p.din:p.dout,LN,Math.min(1,c.s/len(p)))}
  // екі көліктің нақты қиылысуы
  const hits=(a,A,b,B)=>{for(const t of[-1,-.5,0,.5,1])for(const u of[-1,-.5,0,.5,1]){const h=(A/2-.08)*t,g=(B/2-.08)*u;if(Math.hypot(a[0]+Math.sin(a[2])*h-b[0]-Math.sin(b[2])*g,a[1]+Math.cos(a[2])*h-b[1]-Math.cos(b[2])*g)<.24)return true}return false};
  function spawnAt(k,x,z,r,o){const i=ix(x,z),m=LK[i],L=model(k).L;if(JN[i]&&jr.get(i)&&jr.get(i).length)return null;let dout=-1,din=r;if(m){const ds=[r,(r+1)%4,(r+3)%4,(r+2)%4].filter(d=>m>>d&1);dout=ds[0];const b=[0,1,2,3].filter(d=>d!=dout&&m>>d&1);din=m>>((dout+2)%4)&1||!b.length?dout:(b[0]+2)%4}
    const p={x,z,din,dout},c={id:uid++,k,L,P:[p],s:len(p)*.5,v:0,vm:.8+Math.random()*.3,R:[],cl:[],w:0,own:o||null},q=where(c);
    for(const e of cars){const w=where(e),D=Math.hypot(w[0]-q[0],w[1]-q[1]);if(D>(e.L+L)/2+.5)continue;if(D<(e.L+L)/2+.22&&(Math.abs(Math.cos(w[2]-q[2]))<.9||Math.cos(w[2]-q[2])>0)||hits(w,e.L,q,L))return null}
    for(const e of[...XT,...Crash.L,...Police.L])if(!e.gone&&Math.abs(e.gy||0)<.2&&Math.abs(e.x-q[0])<1.2&&Math.abs(e.z-q[1])<1.2&&hits([e.x,e.z,e.a],e.L,q,L))return null;if(PL&&PL.pts&&Math.hypot(PL.x-q[0],PL.z-q[1])<(PL.L+L)/2+.3)return null;
    // келе жатқан көліктің алдына кенет шықпау
    if(JN[i])hold(c,0,len(p)-c.s+L/2);if(o)o.c=c;put(c);return c}
  // пайдаланушы қойған көлік: ең жақын бос жерден бастап жүреді, орын болмаса кезекте күтеді
  function place(t,v,x,z,r=0){const o={t,v,x,z,r,c:null};own.push(o);if(!tryOwn(o))pend.push(o);return o}
  const tryOwn=(o,M)=>near('u'+o.t.id+'|'+o.v,o.x,o.z,o.r,o,M);
  function near(k,X,Z,r0,o,M=5){for(const j of[0,1])for(let R=0;R<M;R++)for(let a=-R;a<=R;a++)for(let b=-R;b<=R;b++){if(Math.max(Math.abs(a),Math.abs(b))!=R)continue;const x=X+a,z=Z+b;if(!isR(x,z)||JN[ix(x,z)]!=j)continue;for(const r of[r0,(r0+2)%4]){const c=spawnAt(k,x,z,r,o);if(c)return c}}return null}
  // пайдаланушы рульге отырғанда көлік жалпы ағыннан шығады, түскенде қайта қосылады
  function take(c){const q=where(c),o=c.own;cars=cars.filter(e=>e!==c);rel(c,()=>true);if(o)o.c=null;return{k:c.k,L:c.L,own:o,x:q[0],z:q[1],a:q[2],fuel:c.fuel,D:c.D}}
  function give(p){const x=Math.floor(p.x+HF),z=Math.floor(p.z+HF),r=dirOf(p.a);if(p.own){const o=p.own;o.x=x;o.z=z;o.r=r;if(!tryOwn(o))pend.push(o);if(o.c)o.c.D=p.D;return o.c}const c=near(p.k,x,z,r,null,9);if(c)c.D=p.D;return c}
  const onPath=(c,e)=>{let s=c.s+e;for(const q of c.P){const L=len(q);if(s<=L)return bez(q,q.din,q.dout<0?q.din:q.dout,LN,s/L);s-=L}return null};
  function wary(c,O){let S=9;const r=O.hero||O.cop?.15:.2;for(let e=c.L/2;e<c.L/2+1.3;e+=.11){const p=onPath(c,e);if(!p)break;if(O.pts.some(b=>Math.hypot(p[0]-b[0],p[1]-b[1])<r)){S=e-c.L/2-.16;break}}return S}
  // тоқтап тұрған көлік иесі кеткен соң ағынға қосылады
  function join(c){const x=Math.floor(c.x+HF),z=Math.floor(c.z+HF),r=dirOf(c.a);if(c.k[0]=='u'){const[id,v]=c.k.slice(1).split('|');const o=place(BY[id],+v,x,z,r);if(o.c)o.c.D=c.D}else{const n=near(c.k,x,z,r,null,9);if(n)n.D=c.D}}
  function adopt(p){if(p.k[0]=='u'&&!p.own){const[id,v]=p.k.slice(1).split('|');own.push(p.own={t:BY[id],v:+v,x:Math.floor(p.x+HF),z:Math.floor(p.z+HF),r:0,c:null})}return p}
  function drop(c){cars=cars.filter(q=>q!==c);own=own.filter(o=>o.c!==c);rel(c,()=>true)}
  // ---------- қиылыс кезегі ----------
  const hold=(c,i,d)=>{const p=c.P[i],k=ci(p),e={c,k,m:p.din*4+Math.max(0,p.dout),d};c.R.push(e);jr.has(k)?jr.get(k).push(e):jr.set(k,[e])};
  function rel(c,f){c.R=c.R.filter(e=>{if(!f(e))return true;const a=jr.get(e.k);if(a){const i=a.indexOf(e);if(i>=0)a.splice(i,1)}return false})}
  function extend(c,n){while(c.P.length<n){const a=c.P[c.P.length-1];if(a.dout<0)return;const x=a.x+DX[a.dout],z=a.z+DZ[a.dout];if(!isR(x,z))return;c.P.push({x,z,din:a.dout,dout:pickDir(isR,x,z,a.dout,.5)})}}
  const busyX=id=>(xn.get(id)||0)>0||now-(xreq.get(id)??-9)<.25;
  function gate(c,i,dist){const J=[];let j=i;while(JN[ci(c.P[j])]&&J.length<6){extend(c,j+2);J.push(j);j++;if(!c.P[j])return false}
    const E=c.P[j],ei=ci(E),A=c.P[i-1],ids=[];
    const a=ci(A)*4+A.dout;if(XW[a>>2]>>A.dout&1){if(busyX(a)){c.y=1;return false}ids.push([a,0])}
    const es=(E.din+2)%4,e=ei*4+es;if(!JN[ei]&&XW[ei]>>es&1){if(busyX(e)){c.y=1;return false}ids.push([e,1])}
    for(const O of OB)if(O.pts)for(const q of J){const e=Math.hypot(c.P[q].x+.5-HF-O.x,c.P[q].z+.5-HF-O.z);if(e<(O.hero?.4:O===PL?.62:.5)||e<1.25&&O.v>.3)return false}
    for(const q of J){const k=ci(c.P[q]),m=c.P[q].din*4+c.P[q].dout;if(O0[k]==6&&railC.has(k))return false;const w=jw.get(k),blk=(jr.get(k)||[]).some(r=>r.c!==c&&CF[m][r.m]);if(blk){if(c.w>2.5&&(!w||w.t<now-.3||w.c===c||w.w<c.w))jw.set(k,{c,w:c.w,m,t:now});return false}if(w&&w.c!==c&&w.t>now-.3&&CF[m][w.m])return false}
    if(JN[ei]){if((jr.get(ei)||[]).length)return false}
    const need=c.L+.12,rear=(k,din)=>{let r=9;for(const q of cc.get(k)||[])if(q!==c&&q.d0==din)r=Math.min(r,q.s0-q.L/2);return r};if(rear(ei,E.din)<need)return false;
    extend(c,j+2);const F=c.P[j+1];if(F&&len(E)+rear(ci(F),F.din)<need)return false;
    let d=dist;for(const q of J){d+=len(c.P[q]);hold(c,q,d+c.L/2+.02)}for(const[id,x]of ids)c.cl.push({id,d:(x?d+.27:dist)+c.L/2});return true}
  const uturn=q=>q.dout>=0&&q.dout==(q.din+2)%4;
  function uFree(q,c){for(const e of cc.get(ci(q))||[])if(e!==c)return false;for(const e of cc.get(ix(q.x+DX[q.dout],q.z+DZ[q.dout]))||[])if(e!==c&&(e.d0==q.dout&&e.s0-e.L/2<.06||e.d0==q.din&&e.P[1]&&e.s0+e.L/2>len(e.P[0])+.02&&e.s0>c.s0&&e.i0==c.i0))return false;return true}
  function drive(c,dt){
    extend(c,3);const p=c.P[0],L0=len(p);if(p.dout<0){c.v=0;return}
    let S=9,acc=-c.s,lead=9;for(let i=0;i<Math.min(4,c.P.length);i++){const q=c.P[i];for(const e of cc.get(ci(q))||[]){if(e===c||e.d0!=q.din)continue;if(i==0&&!(e.s0>c.s0||e.s0==c.s0&&e.id>c.id))continue;const g=acc+e.s0-(e.L+c.L)/2-.11;if(g<lead)lead=g}acc+=len(q)}
    S=lead;if(LB.size){let e=len(c.P[0])-c.s;for(let i=1;i<4&&c.P[i]&&e<3;i++){if(LB.has(ci(c.P[i]))&&!LB.has(ci(c.P[i-1]))){S=Math.min(S,e-.06-c.L/2);break}e+=len(c.P[i])}}for(const O of OB)if(Math.abs(O.x-c.P[0].x-.5+HF)<3.2&&Math.abs(O.z-c.P[0].z-.5+HF)<3.2)S=Math.min(S,wary(c,O));let d=L0-c.s;c.y=0;for(let i=1;i<3&&c.P[i];i++){const k=ci(c.P[i]);if(JN[k]&&!c.R.some(e=>e.k==k)){const A=c.P[i-1],stop=d-(XW[ci(A)]>>A.dout&1?.28:.04)-c.L/2;if(lead<stop||d>1.7||!gate(c,i,d))S=Math.min(S,stop);break}d+=len(c.P[i])}
    // тұйықта кері бұрылатын ұяшыққа бір-бірден кіреді
    d=L0-c.s;for(let i=1;i<3&&c.P[i];i++){const q=c.P[i];if(!JN[ci(q)]&&uturn(q)&&!uFree(q,c)){S=Math.min(S,d-.03-c.L/2);break}d+=len(q)}
    if(!c.P[1])S=Math.min(S,L0-c.s-c.L/2);S=Math.max(0,S);
    const turn=q=>q&&q.dout!=q.din,sk=.72+.56*SPD(),vm=turn(p)||turn(c.P[1])&&L0-c.s<.34?Math.min(.86,c.vm*sk*.6):c.vm*sk,v0=c.v;c.v=Math.min(v0<=vm?Math.min(vm,v0+1.9*dt):Math.max(vm,v0-3.2*dt),Math.sqrt(4.2*S));const mv=Math.min(S,c.v*dt);
    c.s+=mv;c.w=c.v<.04?c.w+dt:0;c.tt=c.v<.04?(c.tt||0)+dt:0;for(const e of c.R)e.d-=mv;for(const e of c.cl)e.d-=mv;rel(c,e=>e.d<=0);c.cl=c.cl.filter(e=>e.d>0);
    if(c.s>=L0&&c.P[1]){c.s-=L0;c.P.shift()}
    // ұзақ тұрып қалса, басқа бағыт таңдайды
    if(c.w>7&&!c.y&&!c.R.length&&c.P.length>1){c.w=3;const i=JN[ci(c.P[1])]?1:2,q=c.P[i];if(q&&JN[ci(q)]){const m=LK[ci(q)],o=[0,1,2,3].filter(d=>m>>d&1&&d!=q.dout&&d!=(q.din+2)%4);if(o.length){c.P.length=i+1;c.P[i]={...q,dout:o[Math.random()*o.length|0]}}}}
  }
  // ---------- жаяу жүргіншілер: әр ұяшықтың 4 бұрышымен жүреді, жолды тек жолақтан кеседі ----------
  const CX=[-1,1,1,-1],CZ=[-1,-1,1,1];
  const node=(x,z,k)=>{const o=O0[ix(x,z)],a=isRoad(o)?.41:o?.13:.3;return[x+.5-HF+CX[k]*a,z+.5-HF+CZ[k]*a]};
  function edgesOf(x,z,k){const i=ix(x,z),rd=isRoad(O0[i]),out=[];
    for(const[sd,K]of[[k,(k+1)%4],[(k+3)%4,(k+3)%4]]){if(rd&&LK[i]>>sd&1){if(XW[i]>>sd&1)out.push([x,z,K,i*4+sd])}else out.push([x,z,K,-1])}
    for(const sd of[k,(k+3)%4]){const X=x+DX[sd],Z=z+DZ[sd];if(isP(X,Z))out.push([X,Z,sd%2?k^1:3-k,-1])}return out}
  function next(p,init){const px=p.x,pz=p.z,pk=p.k,bad=p.no;p.x=p.X;p.z=p.Z;p.k=p.K;let e=edgesOf(p.x,p.z,p.k);const f=e.filter(q=>(init||!(q[0]==px&&q[1]==pz&&q[2]==pk))&&q[3]!==(bad??-5));if(f.length)e=f;if(!e.length)return false;
    // ұяшық ішінде айналып жүре бермей, алға қарай ұмтылады
    const w=e.map(q=>q[3]>=0?1.5:q[0]!=p.x||q[1]!=p.z?(px==p.x&&pz==p.z?6:1.2):(px!=p.x||pz!=p.z?4:.6));let r=Math.random()*w.reduce((a,b)=>a+b),n=0;while(n<e.length-1&&(r-=w[n])>0)n++;
    const q=e[n],A=node(p.x,p.z,p.k),B=node(q[0],q[1],q[2]);[p.X,p.Z,p.K,p.cr]=q;p.A=A;p.B=B;p.l=Math.max(.05,Math.hypot(B[0]-A[0],B[1]-A[1]));p.u=0;p.w=0;p.no=-5;p.go=p.cr<0;return true}
  // танысып, әңгімелесіп, бірге серуендейді
  function meet(dt){const G=new Map();for(const p of walk){if(p.cr>=0||!p.go||!p.p){if(p.tk)part(p);continue}const k=ix(p.x,p.z);G.has(k)?G.get(k).push(p):G.set(k,[p])}
    for(const L of G.values()){for(let i=0;i<L.length;i++){const p=L[i];if(p.fol||p.tk||now<(p.cd||0))continue;for(let j=0;j<L.length;j++){const q=L[j];if(q===p||q.fol===p||q.fol)continue;const d=Math.hypot(p.p[0]-q.p[0],p.p[1]-q.p[1]);if(d>.34||d<.07)continue;
      if(q.tk){const g=q.tk;if(g.L.length<5&&Math.random()<.6){g.L.push(p);p.tk=g;g.t+=3}else p.cd=now+6}
      else if(j>i&&now>=(q.cd||0)){if(Math.random()<.55){const g={t:now+4+Math.random()*9,L:[p,q]};p.tk=q.tk=g}else p.cd=now+5}if(p.tk)break}}}
    for(const p of walk){if(p.tk&&now>p.tk.t){const g=p.tk,A=g.L[0],B=g.L[1];for(const q of g.L){q.tk=null;q.cd=now+10+Math.random()*18}
      if(B&&A&&!A.fol&&!B.fol&&Math.random()<.75){B.fol=A;B.fe=now+15+Math.random()*30}}
      if(p.fol&&(now>p.fe||!walk.includes(p.fol)||p.fol.fol)){p.fol=null;p.cd=now+12}}}
  const part=p=>{const g=p.tk;p.tk=null;if(g){g.L=g.L.filter(q=>q!==p);if(g.L.length<2){for(const q of g.L)q.tk=null;g.L=[]}}};
  function stroll(p,dt){if(p.fol){const f=p.fol;for(const k of['x','z','k','X','Z','K','A','B','l','u','cr','go','w','no'])p[k]=f[k];return}if(p.tk)return;
    if(p.go&&p.u==0&&O0[ix(p.X,p.Z)]==6&&railC.has(ix(p.X,p.Z)))return;if(LB.size&&p.go&&p.u==0&&LB.has(ix(p.X,p.Z))&&!LB.has(ix(p.x,p.z)))return;
    if(!p.go){p.w+=dt;const id=p.cr,cool=(xcool.get(id)||0)>now,n=xn.get(id)||0;if(!cool)xreq.set(id,now);if(now>calm&&!cool&&!xb.has(id)&&!claims.has(id)&&(!n||now-(xst.get(id)||0)<1.2)){p.go=true;if(!n)xst.set(id,now);xn.set(id,n+1)}else if(p.w>16){p.no=id;p.X=p.x;p.Z=p.z;p.K=p.k;next(p)}return}
    // сіз айдаған көліктің алдында тоқтайды, жол босамаса кері бұрылады
    for(const O of OB)if(Math.abs(O.x-p.A[0])<1.6&&Math.abs(O.z-p.A[1])<1.6){const f=u=>{const X=p.A[0]+(p.B[0]-p.A[0])*u,Z=p.A[1]+(p.B[1]-p.A[1])*u;return Math.min(...O.pts.map(b=>Math.hypot(b[0]-X,b[1]-Z)))},d=f(p.u),e=f(Math.min(1,p.u+.05/p.l));if(e<(O.hero?.085:.2)&&e<=d){p.w+=dt;if(p.w>1.2){p.w=0;[p.A,p.B,p.x,p.z,p.k,p.X,p.Z,p.K,p.u]=[p.B,p.A,p.X,p.Z,p.K,p.x,p.z,p.k,1-p.u]}return}}
    p.u+=p.sp*(p.cr>=0?1.6:1)*dt/p.l;if(p.u>=1){if(p.cr>=0&&(xn.get(p.cr)||0)<=1)xcool.set(p.cr,now+3);if(!next(p))p.u=0}}
  // ---------- пойыз ----------
  // Қос жол: әр ұяшықта екі рельс жолы қатар жатыр, пойыз әрқашан өз бағытының оң жағымен жүреді.
  const TR2=.235,TL=[0,1,2,3,4].reduce((a,i)=>a+.94,0)+.5,RLEN=new Map();
  const tpos=(q,t)=>{const l=q.l0+(q.l1-q.l0)*t*t*(3-2*t),A=bez(q,q.din,q.dout,0,t),B=bez(q,q.din,q.dout,1,t);return[A[0]+(B[0]-A[0])*l,A[1]+(B[1]-A[1])*l]};
  const tlen=q=>{const k=q.din*4+q.dout+'|'+q.l0.toFixed(2)+q.l1.toFixed(2);let L=RLEN.get(k);if(L===undefined){L=0;let p=tpos(q,0);for(let i=1;i<=16;i++){const r=tpos(q,i/16);L+=Math.hypot(r[0]-p[0],r[1]-p[1]);p=r}RLEN.set(k,L)}return L};
  const rnb=i=>{const x=i%N0,z=i/N0|0;let n=0;for(let d=0;d<4;d++)if(isT(x+DX[d],z+DZ[d]))n++;return n};
  let comps=[],jl=new Map(),lastT=[];
  // пойыз өз денесі әлі босатпаған ұяшыққа кірмейді: басқа тармаққа бұрылады не тоқтап, кері қайтады
  const self=(t,X,Z)=>{let a=0;for(let i=t.s.length-1;i>=0&&a<TL+1;i--){const q=t.s[i];if(q.x==X&&q.z==Z)return true;a+=q.L||0}return false};
  const dead=t=>{const h=t.s[t.s.length-1],X=h.x+DX[h.dout],Z=h.z+DZ[h.dout];return!isT(X,Z)||self(t,X,Z)};
  const tpush=t=>{const h=t.s[t.s.length-1],X=h.x+DX[h.dout],Z=h.z+DZ[h.dout];if(dead(t)){t.end=true;return false}const D0=h.dout,ok=[D0,(D0+1)%4,(D0+3)%4].filter(d=>isT(X+DX[d],Z+DZ[d])&&!self(t,X+DX[d],Z+DZ[d]));let d=!ok.length?D0:ok[0]==D0&&Math.random()<.7?D0:ok[Math.random()*ok.length|0];if(t.man&&ok.length){const w=t.want==1?(D0+1)%4:t.want==-1?(D0+3)%4:D0;d=ok.includes(w)?w:ok[0]}
    const q={x:X,z:Z,din:h.dout,dout:d,l0:h.l1,l1:h.l1};if(d==h.dout&&q.l0<TR2)q.l1=Math.min(TR2,q.l0+.24);q.L=tlen(q);t.s.push(q);t.D+=q.L;t.end=dead(t);return true};
  const tahead=t=>{while(t.D<t.d+(t.man?2.9:9)&&!t.end&&tpush(t));};
  // бастан e қашықтықтағы нүкте (e<0 — артындағы вагондар)
  function tat(t,e){let d=t.d+e;if(d<0||d>t.D)return null;for(const q of t.s){if(d<=q.L)return tpos(q,q.L?d/q.L:0);d-=q.L}return null}
  const body=t=>{const o=[];for(let e=.2;e>-TL;e-=.3){const p=tat(t,Math.min(e,t.D-t.d));if(p)o.push(p)}return o};
  const flip=q=>({x:q.x,z:q.z,din:(q.dout+2)%4,dout:(q.din+2)%4,l0:-q.l1,l1:-q.l0,L:q.L});
  function spawnT(c,st){for(let k=0;k<14;k++){let q;if(st){q={...st}}else{const i=c.cells[Math.random()*c.cells.length|0],x=i%N0,z=i/N0|0,ds=[0,1,2,3].filter(d=>isT(x+DX[d],z+DZ[d]));if(!ds.length)continue;const dout=ds[Math.random()*ds.length|0],o=ds.find(e=>e!=dout);q={x,z,din:o===undefined?dout:(o+2)%4,dout}}
      q.l0=q.l1=TR2;q.L=tlen(q);const t={s:[q],D:q.L,d:0,v:1,n:4,c:uid++,w:0,c0:c,end:false};t.end=dead(t);while(t.D<TL+1.5&&!t.end&&tpush(t));st=null;if(t.D<Math.min(TL+.6,c.cells.length*.7))continue;t.d=Math.min(TL+.4,t.D-.05);t.B=body(t);if(trains.some(u=>(u.B||[]).some(a=>t.B.some(b=>Math.hypot(a[0]-b[0],a[1]-b[1])<.42))))continue;trains.push(t);return t}return null}
  // қарсы бағыттағы пойыз: біріншісінің алдындағы жолдан басталып, кері қарай жүреді
  function spawnOp(c,a){const h=[];const t={s:[{...a.s[a.s.length-1]}],D:a.D,d:a.D,end:a.end};for(let i=0;i<c.cells.length/2&&!t.end;i++){t.d=0;t.D=0;if(!tpush(t))break;h.push(t.s[t.s.length-1])}for(let k=h.length-1;k>=2;k-=3)if(spawnT(c,flip(h[k])))return true;return !!spawnT(c)}
  function railScan(T){jl.clear();const seen=new Set();comps=[];for(const i of railL){if(seen.has(i))continue;const c=[],Q=[i];seen.add(i);while(Q.length){const k=Q.pop();c.push(k);const x=k%N0,z=k/N0|0;for(let d=0;d<4;d++)if(isT(x+DX[d],z+DZ[d])){const j=k+DX[d]+DZ[d]*N0;if(!seen.has(j)){seen.add(j);Q.push(j)}}}comps.push({cells:c,set:new Set(c),n:!T||c.length<9?0:c.length<26?1:c.length<150?2:4})}
    comps.sort((a,b)=>b.cells.length-a.cells.length);let tot=0;for(const c of comps){c.n=Math.min(c.n,Math.max(0,6-tot));tot+=c.n;let k=0;trains=trains.filter(t=>{if(!c.set.has(ci(t.s[0])))return true;t.c0=c;t.zone=null;t.end=dead(t);return k++<c.n});fill(c)}}
  function fill(c){const m=trains.filter(t=>t.c0==c);while(m.length<c.n){const a=m[m.length-1];if(a&&m.length%2){if(!spawnOp(c,a))break}else if(!spawnT(c))break;const t=trains[trains.length-1];if(m.includes(t))break;m.push(t)}}
  const free2=(t,o)=>{for(const[k,u]of jl)if(u==t&&!(o&&o.has(k)))jl.delete(k)};
  function blocked(t){const A=[];for(let e=.3;e<=2.4;e+=.3){const p=tat(t,e);if(!p)break;A.push(p)}
    if(LB.size&&A.some(a=>LB.has(ix(Math.floor(a[0]+HF),Math.floor(a[1]+HF))))&&!LB.has(ix(Math.floor(t.x+HF),Math.floor(t.z+HF))))return true;
    for(const O of OB)for(const b of O.pts||[])for(const a of A)if(Math.abs(a[0]-b[0])<.34&&Math.hypot(a[0]-b[0],a[1]-b[1])<.34)return true;
    for(const u of trains)if(u!=t&&u.B)for(const b of u.B)for(const a of A)if(Math.abs(a[0]-b[0])<.36&&Math.abs(a[1]-b[1])<.36&&Math.hypot(a[0]-b[0],a[1]-b[1])<.36)return true;
    // тұйық: шығып үлгермеген пойызды күтеді
    if(t.end&&!t.zone){const h=t.s[t.s.length-1],k=ci(h);if(trains.some(u=>u!=t&&u.zone==k))return true;if(t.D-t.d<9.2)t.zone=k}
    // тармақ: бір мезетте бір пойыз
    let d=-t.d;const own=new Set();let bad=false;for(const q of t.s){const a=d,b=d+q.L;d=b;if(b<-TL-.2)continue;if(a>2.2)break;const k=ci(q);if(rnb(k)>2){const u=jl.get(k);if(u&&u!=t&&trains.includes(u)){if(a>.3)bad=true}else{jl.set(k,t);own.add(k)}}}free2(t,own);return bad}
  function rails(dt){railC.clear();let nl=0;const nw=WG.map(()=>0);
    for(const t of[...trains]){tahead(t);const stop=blocked(t),vm=t.man?t.tv:1.5;t.stop=stop;t.v=stop?Math.max(0,t.v-dt*2.4):t.v<vm?Math.min(vm,t.v+dt*.7):Math.max(vm,t.v-dt*1.3);t.w=t.v<.05&&!t.man?t.w+dt:0;if(t.w>28){free2(t);trains.splice(trains.indexOf(t),1);const c=t.c0;if(c)fill(c);continue}
      t.d+=t.v*dt;if(t.d>=t.D-.12&&t.end){// тұйықта кері бұрылады, шыға бере өз жағына ауысады
        let k=Math.min(TL,t.D-.05);t.s=t.s.reverse().map(flip);t.D=t.s.reduce((a,q)=>a+q.L,0);let e=0,i=0;while(i<t.s.length&&e<k)e+=t.s[i++].L;t.s.length=Math.max(1,i);t.D=e;t.d=Math.min(k,e-.01);t.v=0;t.end=false;t.zr=TL+4;t.end=dead(t)}
      if(t.zr&&(t.zr-=t.v*dt)<=0){t.zr=0;t.zone=null}
      while(t.s.length>2&&t.d-t.s[0].L>TL+1){const q=t.s.shift();t.d-=q.L;t.D-=q.L}t.B=body(t);
      let d=-t.d;for(const q of t.s){const a=d;d+=q.L;if(d>-TL-.4&&a<4.6)railC.add(ci(q))}
      for(let i=0;i<=t.n+1;i++){const e=-i*.94,p=tat(t,Math.min(e+.3,t.D-t.d)),q=tat(t,e-.3);if(!p||!q)continue;const L=i==0||i==t.n+1,x=(p[0]+q[0])/2,z=(p[1]+q[1])/2,a=Math.atan2(p[0]-q[0],p[1]-q[1]);if(!i){t.x=x;t.z=z;t.a=a;if(t.hide)continue}M4.makeRotationY(a+(i==t.n+1?Math.PI:0)).setPosition(x,.03,z);if(L){if(nl<LC.cap)LC.setMatrixAt(nl++,M4);if(!i&&t.v>.2&&Math.random()<dt*5)puff(x+Math.sin(a)*.35,.55,z+Math.cos(a)*.35,0,.5,0,1.4,.05,0xffffff,0,.06)}else{const k=(i+t.c*2)%WG.length;if(nw[k]<WG[k].cap)WG[k].setMatrixAt(nw[k]++,M4)}}}
    LC.count=nl;LC.instanceMatrix.needsUpdate=true;WG.forEach((m,i)=>{m.count=nw[i];m.instanceMatrix.needsUpdate=true})}
  // ---------- бір қадам ----------
  const obst=()=>{OB=PL&&PL.pts?[PL,...OX]:OX};
  function sim(dt){now+=dt;obst();
    if(pend.length&&Math.random()<dt*4){const o=pend.shift();if(own.includes(o)&&!tryOwn(o))pend.push(o)}
    cc=new Map();claims=new Set();xb=new Set();for(const c of cars){const p=c.P[0],i=ci(p);c.i0=i;c.d0=p.din;c.s0=c.s;cc.has(i)?cc.get(i).push(c):cc.set(i,[c]);for(const e of c.cl)claims.add(e.id);if(XW[i]&&p.dout>=0){const L=len(p);if(L-c.s<.25+c.L/2)xb.add(i*4+p.dout);if(c.s<.25+c.L/2)xb.add(i*4+(p.din+2)%4)}}
    if(PL&&PL.pts&&Math.abs(PL.v)>.25){const X=Math.floor(PL.x+HF),Z=Math.floor(PL.z+HF);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)if(inb(X+a,Z+b)){const i=ix(X+a,Z+b);for(let d=0;d<4;d++)if(XW[i]>>d&1)xb.add(i*4+d)}}
    xn=new Map();for(const p of walk)if(p.cr>=0&&p.go)xn.set(p.cr,(xn.get(p.cr)||0)+1);
    meet(dt);for(const p of walk)if(!p.fol)stroll(p,dt);for(const p of walk)if(p.fol)stroll(p,dt);for(const c of[...cars].sort((a,b)=>b.w-a.w))drive(c,dt)}
  // жаяулар келе жатқан көліктен қашады
  function dodge(c,dt){const s=Math.sin(c.a),k=Math.cos(c.a),v=Math.abs(c.v),hw=Crash.HW(c)+.075,f0=c.L/2+.08+v*.16;for(const p of walk){const q=p.p;if(!q)continue;const dx=q[0]-c.x,dz=q[1]-c.z;if(Math.abs(dx)>1.2||Math.abs(dz)>1.2)continue;const f=(dx*s+dz*k)*(c.v<0?-1:1),r=dx*k-dz*s;if(f<-c.L/2-.04||f>f0||Math.abs(r)>hw)continue;const d=r<0?-1:1,e=Math.min(hw-Math.abs(r),dt*3.4);q[0]+=k*d*e;q[1]-=s*d*e;p.dg=now+.7;if(p.tk)part(p);if(v>.9&&now-(p.yl||-9)>4){p.yl=now;if(Math.random()<.4)Hero.say(['Ой, абайлаңыз!','Көзіңізге қараңыз!','Ақырын жүріңізші!'][Math.random()*3|0],1900)}}}
  function draw(dt){for(const m of MD.values()){m.n=m.nh=0}const WH=[],WW=[],R2=MOB?26:90;const night=cur.n>.3,H=[];
    const near8=Hero.on||Drive.on,CS8=[],PS8=[];for(const c of[...cars,...XT,...Crash.L,...Police.L,...PL&&PL.k&&!PL.hide?[PL]:[]]){if((c.gy||0)<-3&&(!Deep.cur||c.dg!=Deep.cur.key))continue;const m=model(c.k),st=c.x!==undefined,p=st?[c.x,c.z,c.a]:where(c);if(!st){if(c.of){const o=c.of;o[3]-=dt*.9;if(o[3]<=0)c.of=null;else{const e=o[3]*o[3]*(3-2*o[3]);p[0]+=o[0]*e;p[1]+=o[1]*e;p[2]+=o[2]*e}}c.pos=p}const gy=st?(c.gy||0):0;if(near8&&Math.abs(p[0]-view.x)<16&&Math.abs(p[1]-view.z)<16)CS8.push([p,c.L,gy]);const X=p[0]-cam.position.x,Y=gy-cam.position.y,Q=p[1]-cam.position.z,d28=X*X+Y*Y+Q*Q,hi=d28<(c.k.startsWith('umarba')?900:R2),dm=c.D&&c.D.g,A=dm||hi?m.H:m.M;if(near8&&d28>6400&&!dm)continue;const ai=dm||hi?m.nh:m.n,M=dm?WM4:A[ai]||(A[ai]=new THREE.Matrix4());M.makeRotationFromEuler(WE.set(c.pt||0,p[2],c.rl||0,'YXZ')).scale(V3.set(m.s,m.s,m.s)).setPosition(p[0],.012+gy,p[1]);
      if(dm||hi){m.hi();c.wr=((c.wr||0)+(c.v||0)*dt)%1e4;for(const w of m.wl)(w[5]?WW:WH).push(new THREE.Matrix4().multiplyMatrices(M,M5.makeRotationFromEuler(WE.set(c.wr/(w[3]*m.s)*(w[4]<0?-1:1),(w[2]>.03?(c.str||0):0)+(w[4]<0?Math.PI:0),c.D&&c.D.hp>.6&&w[2]>0&&w[4]>0?.22:0,'YXZ')).scale(V3.set(w[3]*.98,w[3],w[3])).setPosition(w[0],w[1],w[2])))}
      if(dm)Crash.show(c,M);else if(hi)m.nh++;else m.n++;if(night&&(!st||c===PL&&!Lamp.car))H.push([p[0]+Math.sin(p[2])*(c.L/2+.42),p[1]+Math.cos(p[2])*(c.L/2+.42),p[2]])}
    for(const m of MD.values()){if(m.n){m.mesh=inst(m.mesh,m.g,m.n,MAT,false);for(let i=0;i<m.n;i++)m.mesh.setMatrixAt(i,m.M[i]);m.mesh.instanceMatrix.needsUpdate=true}if(m.mesh)m.mesh.count=m.n;if(m.nh){m.mh=inst(m.mh,m.gh,m.nh,MAT,false);for(let i=0;i<m.nh;i++)m.mh.setMatrixAt(i,m.H[i]);m.mh.instanceMatrix.needsUpdate=true}if(m.mh)m.mh.count=m.nh}
    Crash.sweep();if(WH.length){whM=inst(whM,whM?whM.geometry:Auto.wheelG(),WH.length,MAT,false);WH.forEach((q,i)=>whM.setMatrixAt(i,q));whM.instanceMatrix.needsUpdate=true}if(whM)whM.count=WH.length;if(WW.length){wwM=inst(wwM,wwM?wwM.geometry:Auto.woodG(),WW.length,MAT,false);WW.forEach((q,i)=>wwM.setMatrixAt(i,q));wwM.instanceMatrix.needsUpdate=true}if(wwM)wwM.count=WW.length;
    if(H.length){hl=inst(hl,glG,H.length,glMat,false);H.forEach((q,i)=>hl.setMatrixAt(i,M4.makeRotationY(q[2]).scale(V3.set(.24,1,.5)).setPosition(q[0],.04+(i%5)*.0012,q[1])));hl.instanceMatrix.needsUpdate=true}if(hl)hl.count=H.length;shc=inst(shc,shG8,Math.max(8,CS8.length),shM8,false);CS8.forEach(([p,L,y],i)=>shc.setMatrixAt(i,M4.makeRotationY(p[2]).scale(V3.set(.29,1,L+.13)).setPosition(p[0],y+.013+(i%4)*.0006,p[1])));shc.count=CS8.length;shc.instanceMatrix.needsUpdate=true;
    const BL=[],n=PT.map(()=>0);for(const p of walk){const q=PT[p.m];if(n[p.m]>=q.cap&&!p.fg)continue;const a=Math.atan2(p.B[0]-p.A[0],p.B[1]-p.A[1]),u=p.go?Math.min(1,p.u):0,J=p.fol?p.fol.j+.105:p.j;let x=p.A[0]+(p.B[0]-p.A[0])*u+Math.cos(a)*J,z=p.A[1]+(p.B[1]-p.A[1])*u-Math.sin(a)*J;if(p.p&&Math.hypot(p.p[0]-x,p.p[1]-z)<.8){const K=p.dg>now?Math.min(1,dt*.8):p.cr>=0&&p.go&&!(p.dg>now-1)?1:Math.min(1,dt*(p.tk?1:7));x=p.p[0]+(x-p.p[0])*(p.tk?0:K);z=p.p[1]+(z-p.p[1])*(p.tk?0:K);if(p.tk)for(const q of p.tk.L)if(q!==p&&q.p){const d=Math.hypot(q.p[0]-x,q.p[1]-z)||.01;if(d<.14){x-=(q.p[0]-x)/d*dt*.08;z-=(q.p[1]-z)/d*dt*.08}}}p.p=[x,z];let b=a;if(p.tk&&p.tk.L.length>1){let sx=0,sz=0;for(const q of p.tk.L)if(q!==p&&q.p){sx+=q.p[0]-x;sz+=q.p[1]-z}b=Math.atan2(sx,sz)}if(p.a===undefined)p.a=a;let e=b-p.a;e=Math.atan2(Math.sin(e),Math.cos(e));p.a+=e*Math.min(1,dt*9);
      const G=p.tk?Math.max(0,Math.sin(now*2.6+p.ph*5)):0,S=p.kid?.62:.85;if(p.tk&&p.tk.L.length>1&&G>.55&&Math.floor(now*.42+p.ph)%p.tk.L.length==p.tk.L.indexOf(p))BL.push([x,z,G]);if(near8&&Math.abs(x-view.x)<9&&Math.abs(z-view.z)<9)PS8.push([x,z]);if(p.fg)continue;q.setMatrixAt(n[p.m]++,M4.makeRotationY(p.a+(p.tk?Math.sin(now*1.7+p.ph)*.16:0)).scale(V3.set(S,S*(1+G*.025),S)).setPosition(x,.012,z))}
    shp=inst(shp,shG8,Math.max(8,PS8.length),shM8,false);PS8.forEach((q,i)=>shp.setMatrixAt(i,M4.makeScale(.13,1,.13).setPosition(q[0],.0125,q[1])));shp.count=PS8.length;shp.instanceMatrix.needsUpdate=true;
    bub=inst(bub,bubG,Math.max(1,BL.length),MAT,false);bub.count=BL.length;const by=Math.atan2(cam.position.x-view.x,cam.position.z-view.z);BL.forEach((q,i)=>bub.setMatrixAt(i,M4.makeRotationY(by).scale(V3.set(q[2],q[2],q[2])).setPosition(q[0],.31,q[1])));bub.instanceMatrix.needsUpdate=true;PT.forEach((m,i)=>{m.count=n[i];m.instanceMatrix.needsUpdate=true})}
  // жол түзуленгенде астындағы жолы кеткен көліктер ең жақын жолға ауысады
  const replant=()=>{for(const o of own)if(o.c&&!isR(o.c.P[0].x,o.c.P[0].z)){const p=o.c.P[0];o.x=p.x;o.z=p.z;o.r=Math.max(0,p.dout);cars=cars.filter(c=>c!==o.c);rel(o.c,()=>true);o.c=null;pend.push(o)}};
  return{spawnAt,get casters(){const L=PT.filter(m=>m.count);for(const m of MD.values())if(m.mh&&m.mh.count)L.push(m.mh);return L},join,adopt,dodge,kind,tryOwn,requeue(o){if(own.includes(o)&&!pend.includes(o)){o.c=null;pend.push(o)}},AK:AK.length,set obs(v){OX=v},get obs(){return OB},set extra(v){XT=v},disown(o){const i=own.indexOf(o);if(i>=0)own.splice(i,1);pend=pend.filter(q=>q!==o)},scan,place,drop,take,give,near,replant,rnb,set lift(s){LB=s},
    // көпір үстінде ешкім жоқ па
    empty:s=>{const h=q=>s.has(ix(Math.floor(q[0]+HF),Math.floor(q[1]+HF)));return!cars.some(c=>{const q=where(c),a=Math.sin(q[2])*(c.L/2+.05),b=Math.cos(q[2])*(c.L/2+.05);return h(q)||h([q[0]+a,q[1]+b])||h([q[0]-a,q[1]-b])})&&!walk.some(p=>s.has(ix(p.x,p.z))||p.go&&p.u>0&&s.has(ix(p.X,p.Z)))&&!trains.some(t=>(t.B||[]).some(h))},set player(p){PL=p},get player(){return PL},
    pickT(p){if(!p)return null;let b=null,bd=.45;for(const t of trains)for(const q of t.B||[]){const d=Math.hypot(q[0]-p.x,q[1]-p.z);if(d<bd){bd=d;b=t}}return b},
    step(dt){gather(dt);rails(dt);sim(dt);draw(dt)},sim,where,
    // экрандағы нүктеге ең жақын көлік
    pick(p){if(!p)return null;let b=null,bd=.34;for(const c of cars){const q=c.pos||where(c),d=Math.hypot(q[0]-p.x,q[1]-p.z);if(d<bd){bd=d;b=c}}return b},
    inRect(x0,z0,x1,z1){return cars.filter(c=>c.own&&c.P[0].x>=x0&&c.P[0].x<=x1&&c.P[0].z>=z0&&c.P[0].z<=z1)},
    save:()=>own.map(o=>{const p=o.c?o.c.P[0]:o;return[o.t.id,o.v,p.x,p.z,o.c?Math.max(0,p.dout):o.r]}),
    // артқа қайтарғанда бұрыннан жүрген көліктер орнында қалады
    restore(L){const old=own;own=[];pend=[];for(const q of L){const t=BY[q[0]];if(t&&t.drive){const i=old.findIndex(o=>o.t==t&&o.v==(q[1]|0)&&o.c);if(i>=0){own.push(old.splice(i,1)[0]);continue}const o={t,v:q[1]|0,x:q[2]|0,z:q[3]|0,r:q[4]&3,c:null};own.push(o);pend.push(o)}}for(const o of old)if(o.c)drop(o.c)},
    // қала ауысқанда бұрынғы қаланың көлігі мен адамдары ілесіп қалмайды
    clear(){for(const c of cars.filter(c=>!c.own))drop(c);walk=[];trains=[];roadsD=true},
    get cars(){return cars},get trains(){return trains},rails,get walk(){return walk},get own(){return own},get dbg(){return{JN,XW,LK,jr,xreq,railC,now}},model}
})();
