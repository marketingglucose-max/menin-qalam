'use strict';
// Жануарлар: өз бетімен жүреді, шөп жейді, қоршаудан шықпайды. Әр түрдің 6 қимыл кадры бір үлгіден алынады.
const Fauna=(()=>{
  const HERB=/^a(siyr|jylqy|qoi|eshki|tuie|qoyan|bugy|piil|kerik|zebra|panda|dino|arqar|kiik|qulan|esek|alpaka|kenguru|tasbaqa|tuieq|qaz|kurke|flamingo)$|^(cow|horse|sheep|goat|pig|tuie|piil|kerik|zebra|qaz)$/,BIRD=/qaz|kurke|pingvin|flamingo|tuieq/,FAST=/ait|atobet|it$|atulki|amysyq|atiyn/,STILL=/aqyran|atoty|akit/;
  for(const t of ITEMS)if(t.cat=='jan'&&t.w==1&&t.d==1&&!STILL.test(t.id))t.live=1;
  const K=new Map(),S=new Map();let list=[],shd=null;const shM=new THREE.MeshBasicMaterial({color:0x1c2a10,transparent:true,opacity:.26,depthWrite:false}),shG=new THREE.CircleGeometry(1,14).rotateX(-Math.PI/2);
  // ---------- қимыл кадрлары ----------
  function frames(id,fn){let k=K.get(id);if(k)return k;const b=new Geo();b.lg=null;fn(b);const g=b.build(),bb=g.boundingBox,L=b.lg,herb=HERB.test(id),bird=BIRD.test(id);k={g:[g],m:[],n:[],bird,herb,wat:/aqqu|uirek|delfin|akula/.test(id),rx:(bb.max.x-bb.min.x)*.42,rz:(bb.max.z-bb.min.z)*.42,id};K.set(id,k);
    const mod=f=>{const q=g.clone(),p=q.attributes.position,n=q.attributes.normal;for(let i=0;i<p.count;i++){const v=[p.getX(i),p.getY(i),p.getZ(i)],m=[n.getX(i),n.getY(i),n.getZ(i)];f(v,m);p.setXYZ(i,...v);n.setXYZ(i,...m)}return q};
    if(k.wat)return k;const H=bb.max.y;
    // аяқ: кезектесіп алға-артқа
    const lh=L?L.h:H*.3,cz=L?L.cz:(bb.min.z+bb.max.z)/2,A=lh*.42;for(const s of[1,-1])k.g.push(mod((v,m)=>{if(L&&v[1]<lh){const q=(v[0]<0?-1:1)*(v[2]<cz?-1:1)*s,w=1-v[1]/lh;v[2]+=q*A*w;if(q>0)v[1]+=w*lh*.09}else if(!L)v[0]+=s*v[1]*.09}));
    if(!herb)return k;
    // мойын: тұмсығы жерге жеткенше иіледі
    const pz=L?L.pz:cz,py=L?L.py:H*.45;let mz=-9,my=0;const p=g.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)>py-.02*H&&p.getZ(i)>mz){mz=p.getZ(i);my=p.getY(i)}
    // мойын θ бұрышқа, бас одан азырақ иіледі: мүйіз алға шаншылмайды
    const D=L||{hz:0,hy:0},rot=(y,z,a)=>[y*Math.cos(a)-z*Math.sin(a),y*Math.sin(a)+z*Math.cos(a)],KH=.6;let ang=.55,str=1;
    if(L){let by=9;ang=0;for(let a=0;a<2.1;a+=.03){const u=rot(D.hy-py,D.hz-pz,a),w=rot(my-D.hy,mz-D.hz,a*KH),y=py+u[0]+w[0];if(y<by){by=y;ang=a}if(y<.025)break}if(by>.03){const u=rot(D.hy-py,D.hz-pz,ang);str=Math.min(1.45,1+(by-.025)/Math.max(.05,-u[0]))}}
    for(const u of[.5,1,.93])k.g.push(mod((v,m)=>{let w;if(L){if(v[1]<lh*.95)return;const e=Math.max(0,Math.min(1,(v[2]-pz+.03)/.07));w=e*e*(3-2*e)*Math.max(0,Math.min(1,(v[1]-lh*.95)/.05))}else w=Math.max(0,Math.min(1,v[1]/(H*.3)));if(!w)return;
      if(!L){const a=ang*u*w,q=rot(v[1],v[2],a);v[1]=q[0];v[2]=q[1];const b1=rot(m[1],m[2],a);m[1]=b1[0];m[2]=b1[1];return}
      // мойын бойындағы орны: 0 — түбі, 1 — басы
      const nl=Math.hypot(D.hy-py,D.hz-pz)||.01,al=((v[1]-py)*(D.hy-py)+(v[2]-pz)*(D.hz-pz))/nl/nl,hw=Math.max(0,Math.min(1,(al-.55)/.4)),a=ang*u*w,q=1+(str-1)*u*w;
      const n=rot(v[1]-py,v[2]-pz,a),h0=rot(D.hy-py,D.hz-pz,a),h1=rot(v[1]-D.hy,v[2]-D.hz,a*KH),Y=n[0]*q*(1-hw)+(h0[0]*q+h1[0])*hw,Z=n[1]*q*(1-hw)+(h0[1]*q+h1[1])*hw;v[1]=py+Y;v[2]=pz+Z;const b1=rot(m[1],m[2],a*(1-hw*(1-KH)));m[1]=b1[0];m[2]=b1[1]}));return k}
  // ---------- мекені ----------
  const GR=new Set([0,2,8,9,11,14]),free=(o,X,Z)=>{if(!inb(X,Z))return false;const i=ix(X,Z);if(occ[i]||O0[i])return false;const g=G0[i],w=o.t.on=='water';if(w)return g==1;return GR.has(g)||g!=1&&g==G0[ix(o.x,o.z)]};
  const rnd=(a,b)=>a+Math.random()*(b-a);
  function mk(o,k,x,z,a,s){return{o,k,x,z,a,s,st:0,t:rnd(0,6),gr:0,ph:0,v:0,ch:0,sp:FAST.test(k.id)?rnd(.34,.5):k.bird?rnd(.1,.16):rnd(.13,.22)}}
  function scan(){const seen=new Set();list=[];for(const o of objs.values()){if(o.e||!(o.t.live||o.t.herd))continue;seen.add(o.id);let q=S.get(o.id);if(!q||q.t!=o.t){const M=matOf(o),e=M.elements,s=Math.hypot(e[0],e[2]);if(o.t.live){q={t:o.t,hx:o.x,hz:o.z,A:[mk(o,frames(o.t.id,b=>o.t.fn(b,pal(o.t,0))),e[12],e[14],o.r*Math.PI/2+(hsh(o.x,o.z,7)-.5)*6,s)]};}
        else{const a=o.r*Math.PI/2;q={t:o.t,A:o.t.herd.map(h=>{const c=mk(o,frames(h.k,b=>(ANIMALS[h.k]||AN2[h.k])(b)),0,0,0,h.s||1);c.lx=h.x;c.lz=h.z;c.la=h.r;c.y=h.y||0;c.R=h.R;return c})}}S.set(o.id,q)}
        if(o.t.herd){const a=o.r*Math.PI/2,[w,d]=dims(o.t,o.r);q.f=[Math.cos(a),Math.sin(a),o.x+w/2-HF,o.z+d/2-HF,a]}q.o=o;for(const c of q.A){c.o=o;list.push([q,c])}}
    for(const id of S.keys())if(!seen.has(id))S.delete(id)}
  // келесі нүктені таңдау
  function go(q,c){const o=c.o;if(q.f){const R=c.R;for(let i=0;i<6;i++){const x=rnd(R[0],R[1]),z=rnd(R[2],R[3]);if(q.A.every(e=>e===c||Math.hypot((e.tx===undefined?e.lx:e.tx)-x,(e.tz===undefined?e.lz:e.tz)-z)>.42)){c.tx=x;c.tz=z;return true}}return false}
    const n=[0,1,2,3].filter(d=>free(o,o.x+DX[d],o.z+DZ[d])).filter(d=>Math.random()<(Math.hypot(o.x+DX[d]-q.hx,o.z+DZ[d]-q.hz)>5?.12:1)),big=c.k.rz>.3?.1:.22;
    if(n.length&&Math.random()<.85){// түзу жүргенді жақсы көреді
      n.sort((a,b)=>(Math.sin(c.a)*DX[b]+Math.cos(c.a)*DZ[b])-(Math.sin(c.a)*DX[a]+Math.cos(c.a)*DZ[a]));const d=n[Math.random()<.6?0:Math.random()*n.length|0];occ[ix(o.x,o.z)]=0;o.x+=DX[d];o.z+=DZ[d];occ[ix(o.x,o.z)]=o.id}
    c.tx=o.x+.5-HF+rnd(-big,big);c.tz=o.z+.5-HF+rnd(-big,big);return true}
  const wrap=d=>Math.atan2(Math.sin(d),Math.cos(d));
  // ---------- мінез-құлық ағашы: қашу → елеңдеу → жайылу → кезу; қорқыныш қасындағыларға жұғады ----------
  let TH=[],scT=0,nF=0;const scare=(x,z,r,s=1)=>TH.push({x,z,r,s,t:.5});
  function threats(dt){for(const h of TH)h.t-=dt;TH=TH.filter(h=>h.t>0);const L=[...TH];if(Drive.on&&Drive.c.ty!='train'){const c=Drive.c,v=Math.abs(c.v||0);if(v>.7)L.push({x:c.x,z:c.z,r:.7+v*.75,s:Math.min(1,.35+v*.28)})}else if(Hero.on&&!Hero.room){const p=Hero.pos,v=Hero.vel;if(v>.75)L.push({x:p.x,z:p.z,r:Steed.on?1.1:.85+v*.4,s:Steed.on?.45:.7})}if(Air.pil&&Air.pil.y<4)L.push({x:Air.pil.x,z:Air.pil.z,r:4.5,s:1});return L}
  function feel(c,L,dt){let f=0,b=null;for(const h of L){const d=Math.hypot(h.x-c.x,h.z-c.z);if(d<h.r){const e=h.s*(1.25-d/h.r);if(e>f){f=e;b=h}}}f*=c.k.herb||c.k.bird?1:.7;c.fe=Math.max(0,(c.fe||0)-dt*.22);if(f>c.fe){c.fe=Math.min(1,c.fe+(f-c.fe)*Math.min(1,dt*7));c.th=[b.x,b.z]}}
  const TREE=[
    ['qash','қашып барады',(q,c)=>c.fe>.55&&!c.k.wat,(q,c,dt,X)=>{if(c.bt!='qash'){c.gr*=.5;c.run=0}if((c.run-=dt)<0||c.st!=1){c.run=.9;away(q,c);c.st=1;c.t=0}}],
    ['eleng','тыңдап тұр',(q,c)=>c.fe>.16,(q,c,dt)=>{c.st=0;c.t=Math.max(c.t,.6);if(c.th){const a=Math.atan2(c.th[0]-c.x,c.th[1]-c.z)-(q.f?q.f[4]:0),e=wrap(a-(q.f?c.la:c.a));if(Math.abs(e)>.5)c.da=a}}],
    ['jai','жайылып жүр',(q,c)=>c.st==2,()=>{}],
    ['kez','серуендеп жүр',()=>true,()=>{}]];
  function away(q,c){if(!c.th)return go(q,c);let b=null,bd=-1;if(q.f){const f=q.f,R=c.R,dx=c.th[0]-f[2],dz=c.th[1]-f[3],hx=dx*f[0]-dz*f[1],hz=dx*f[1]+dz*f[0];for(let i=0;i<9;i++){const x=rnd(R[0],R[1]),z=rnd(R[2],R[3]),d=Math.hypot(x-hx,z-hz)-(q.A.some(e=>e!==c&&Math.hypot(e.lx-x,e.lz-z)<.35)?1:0);if(d>bd){bd=d;b=[x,z]}}if(b){c.tx=b[0];c.tz=b[1]}return}
    const o=c.o;for(let d=0;d<4;d++)if(free(o,o.x+DX[d],o.z+DZ[d])){const e=Math.hypot(o.x+DX[d]+.5-HF-c.th[0],o.z+DZ[d]+.5-HF-c.th[1])+Math.random()*.3;if(e>bd){bd=e;b=d}}if(b===null)return;occ[ix(o.x,o.z)]=0;o.x+=DX[b];o.z+=DZ[b];occ[ix(o.x,o.z)]=o.id;c.tx=o.x+.5-HF+rnd(-.2,.2);c.tz=o.z+.5-HF+rnd(-.2,.2)}
  function spread(){const F=list.filter(q=>q[1].fe>.6);nF=F.length;for(const[,c]of F)for(const[,e]of list)if(e!==c&&e.fe<c.fe*.8&&Math.abs(e.x-c.x)<1.9&&Math.abs(e.z-c.z)<1.9&&Math.hypot(e.x-c.x,e.z-c.z)<1.9&&(e.k===c.k||e.k.herb)){e.fe=Math.max(e.fe||0,c.fe*.78);e.th=c.th}}
  function live(q,c,dt){for(const n of TREE)if(n[2](q,c)){n[3](q,c,dt);c.bt=n[0];c.bn=n[1];break}const RF=c.bt=='qash'?3.4:1;const lo=!!q.f,x=lo?c.lx:c.x,z=lo?c.lz:c.z;let a=lo?c.la:c.a;c.t-=dt;
    if(c.st==1){const dx=c.tx-x,dz=c.tz-z,D=Math.hypot(dx,dz),e=wrap(Math.atan2(dx,dz)-a);a+=Math.max(-2.6*RF*dt,Math.min(2.6*RF*dt,e));const v=Math.abs(e)>.9?0:c.sp*RF*Math.min(1,D*5+.15);c.v+=(v-c.v)*Math.min(1,dt*5);const s=Math.min(D,c.v*dt),X=x+(D?dx/D:0)*s,Z=z+(D?dz/D:0)*s;
      if(lo&&q.A.some(e=>e!==c&&Math.hypot(e.lx-X,e.lz-Z)<.32&&Math.hypot(e.lx-X,e.lz-Z)<Math.hypot(e.lx-x,e.lz-z))){c.st=0;c.t=rnd(1,3);c.tx=x;c.tz=z}else if(lo){c.lx=X;c.lz=Z}else{c.x=X;c.z=Z}
      c.ph+=c.v*dt/((c.k.rz*.9+.05)*(RF>1?1.7:1));if(D<.02||c.t<-9){if(Math.random()<(c.k.wat?.8:.35)&&go(q,c))c.t=0;else{c.st=c.k.herb&&Math.random()<.8?2:0;c.t=c.st==2?rnd(5,15):rnd(1.5,5)}}}
    else{c.v=0;if(c.t<0){const n=cur.n>.6?.5:1;if(Math.random()<.75*n&&go(q,c)){c.st=1;c.t=0}else{c.st=c.k.herb&&Math.random()<.7?2:0;c.t=rnd(3,9)}}else if(c.st==0&&Math.random()<dt*.25)c.da=a+rnd(-.7,.7);if(c.da!==undefined&&c.st==0){const e=wrap(c.da-a);a+=Math.max(-dt,Math.min(dt,e));if(Math.abs(e)<.03)c.da=undefined}else c.da=undefined}
    c.gr=Math.max(0,Math.min(1,c.gr+(c.st==2?1:-1)*dt*1.7));if(c.st==1&&c.gr>0)c.v*=.6;c.ch+=dt;
    if(lo){c.la=a;const f=q.f;c.x=f[2]+c.lx*f[0]+c.lz*f[1];c.z=f[3]-c.lx*f[1]+c.lz*f[0];c.a=a+f[4]}else c.a=a}
  const frame=c=>{if(c.gr>.1)return c.gr<.75?3:Math.sin(c.ch*7)>-.2?4:5;if(c.v>.02&&c.k.g.length>1)return[1,0,2,0][Math.floor(c.ph*4)&3];return 0};
  // күйлерінің атауы: таңдалған жануардың тақтасында көрінеді
  const say=o=>{const q=S.get(o.id);if(!q||!q.A.length)return'';if(q.A.length==1){const s=q.A[0].bn||'';return s&&s[0].toUpperCase()+s.slice(1)}const m={};for(const c of q.A)if(c.bn)m[c.bn]=(m[c.bn]||0)+1;return Object.entries(m).sort((a,b)=>b[1]-a[1]).map(([n,k])=>k+' '+n).join(', ')};
  return{dirty:true,frames,scare,say,get list(){return list.map(q=>q[1])},of:o=>{const q=S.get(o.id);return q&&o.t.live?q.A[0]:null},
    step(dt,T){if(this.dirty){this.dirty=false;scan()}for(const k of K.values())k.n=k.g.map(()=>0);if(!list.length){for(const k of K.values())for(const m of k.m)if(m)m.count=0;if(shd)shd.count=0;return}
      const N=new Map(),L8=threats(dt);if((scT-=dt)<0){scT=.18;spread()}for(const[q,c]of list){feel(c,L8,dt);live(q,c,dt);c.f=Math.min(frame(c),c.k.g.length-1);const k=c.k;k.n[c.f]++}
      for(const k of K.values()){k.g.forEach((g,i)=>{if(k.n[i])k.m[i]=inst(k.m[i],g,k.n[i],MAT,false);if(k.m[i])k.m[i].count=k.n[i]});k.n=k.g.map(()=>0)}
      shd=inst(shd,shG,list.length,shM,false);let j=0;for(const[,c]of list){const k=c.k,w=k.wat,y=(c.y||0)+(w?Math.sin(T*1.6+c.sp*90)*.012:c.v>.02&&c.k.g.length>1?Math.abs(Math.sin(c.ph*Math.PI*2))*.008:0);k.m[c.f].setMatrixAt(k.n[c.f]++,M4.makeRotationY(c.a).scale(V3.set(c.hid?0:c.s,c.hid?0:c.s,c.hid?0:c.s)).setPosition(c.x,y,c.z));if(!w&&!c.hid)shd.setMatrixAt(j++,M4.makeRotationY(c.a).scale(V3.set(k.rx*c.s,1,k.rz*c.s)).setPosition(c.x,.022+(c.y||0),c.z))}
      shd.count=j;shd.instanceMatrix.needsUpdate=true;for(const k of K.values())for(const m of k.m)if(m&&m.count)m.instanceMatrix.needsUpdate=true}}})();
