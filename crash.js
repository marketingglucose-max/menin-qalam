'use strict';
// Соғылыс: екі көліктің массасы мен жылдамдығынан соққы күші есептеледі, корпус тиген жерінен майысады
const Crash=(()=>{
  const KMH=44,L=[],MS=new Set();let fr=0,shake=0,skN=0;const wrap=d=>Math.atan2(Math.sin(d),Math.cos(d));
  const HW=c=>{const m=Traf.model(c.k);return m.hw},mass=c=>{const m=Traf.model(c.k);return m.ms};
  const lv=c=>c.gy||0,same=(a,b)=>Math.abs(lv(a)-lv(b))<.2&&(lv(a)>-3||a.dg==b.dg);
  // жылдамдық: алға қарай v, бүйірге сырғу sx,sz, айналу sw
  const getV=c=>[c.v*Math.sin(c.a)+(c.sx||0),c.v*Math.cos(c.a)+(c.sz||0)];
  const setV=(c,X,Z)=>{const s=Math.sin(c.a),k=Math.cos(c.a);c.v=X*s+Z*k;c.sx=X-s*c.v;c.sz=Z-k*c.v};
  const spd=c=>Math.hypot(...getV(c));
  // ---------- екі тіктөртбұрыштың қиылысуы ----------
  const cor=c=>{const s=Math.sin(c.a),k=Math.cos(c.a),h=c.L/2,w=HW(c);return[[h,w],[h,-w],[-h,-w],[-h,w]].map(([f,r])=>[c.x+s*f+k*r,c.z+k*f-s*r])};
  function sat(A,B){const dx=A.x-B.x,dz=A.z-B.z,wa=HW(A),wb=HW(B);if(dx*dx+dz*dz>Math.pow((A.L+B.L)/2+.2,2))return null;let bd=9,bn=null;for(const a of[A.a,A.a+Math.PI/2,B.a,B.a+Math.PI/2]){const nx=Math.sin(a),nz=Math.cos(a),e=(c,w)=>Math.abs(Math.cos(a-c.a))*c.L/2+Math.abs(Math.sin(a-c.a))*w,D=dx*nx+dz*nz,o=e(A,wa)+e(B,wb)-Math.abs(D);if(o<=0)return null;if(o<bd){bd=o;bn=D<0?[-nx,-nz]:[nx,nz]}}if(!bn)return null;
    const ins=(p,c,w)=>{const s=Math.sin(c.a),k=Math.cos(c.a),X=p[0]-c.x,Z=p[1]-c.z;return Math.abs(X*s+Z*k)<=c.L/2+.01&&Math.abs(X*k-Z*s)<=w+.01},P=[...cor(A).filter(p=>ins(p,B,wb)),...cor(B).filter(p=>ins(p,A,wa))];let px,pz;if(P.length){px=P.reduce((q,p)=>q+p[0],0)/P.length;pz=P.reduce((q,p)=>q+p[1],0)/P.length}else{px=(A.x+B.x)/2;pz=(A.z+B.z)/2}return{n:bn,d:bd,px,pz}}
  const inertia=c=>mass(c)*(c.L*c.L+.03)/12*1.6;
  // серпіліс: екеуі де массасына қарай жылдамдық алмасады. Қайтаратыны — әрқайсысының жылдамдық өзгерісі
  function bump(A,B,h,e=.16,fixed){const[nx,nz]=h.n,ra=[h.px-A.x,h.pz-A.z],rb=B?[h.px-B.x,h.pz-B.z]:[0,0],Va=getV(A),Vb=B?getV(B):fixed||[0,0],wa=A.sw||0,wb=B?B.sw||0:0;
    const ux=Va[0]+wa*ra[1]-Vb[0]-wb*rb[1],uz=Va[1]-wa*ra[0]-Vb[1]+wb*rb[0],vn=ux*nx+uz*nz;if(vn>=0)return null;const ma=mass(A),mb=B?mass(B):1e9,ca=ra[1]*nx-ra[0]*nz,cb=rb[1]*nx-rb[0]*nz,Ia=inertia(A),Ib=B?inertia(B):1e9,j=-(1+e)*vn/(1/ma+1/mb+ca*ca/Ia+cb*cb/Ib);
    const tx=-nz,tz=nx,vt=ux*tx+uz*tz,f=Math.max(-j*.28,Math.min(j*.28,-vt/(1/ma+1/mb)*.5)),Jx=nx*j+tx*f,Jz=nz*j+tz*f;
    setV(A,Va[0]+Jx/ma,Va[1]+Jz/ma);A.sw=Math.max(-7,Math.min(7,wa+(ra[1]*Jx-ra[0]*Jz)/Ia));if(B){setV(B,Vb[0]-Jx/mb,Vb[1]-Jz/mb);B.sw=Math.max(-7,Math.min(7,wb-(rb[1]*Jx-rb[0]*Jz)/Ib))}return{v:-vn,da:j/ma,db:j/mb}}
  // ---------- сыну ----------
  const nz3=(x,y,z)=>{const h=Math.sin(Math.round(x*900)*12.98+Math.round(y*900)*78.23+Math.round(z*900)*37.72)*43758.5;return h-Math.floor(h)};
  function dent(c,px,pz,nx,nz,kmh){const m=Traf.model(c.k),D=c.D,s=Math.sin(c.a),k=Math.cos(c.a);if(!D.g){m.hi();D.g=m.gh.clone();D.o=m.gh.attributes.position.array}
    const X=px-c.x,Z=pz-c.z,lx=(X*k-Z*s)/m.s,lz=(X*s+Z*k)/m.s,ux=nx*k-nz*s,uz=nx*s+nz*k,dp=Math.min(.1,kmh/110*.085),R=.075+dp*1.15,P=D.g.attributes.position,N=D.g.attributes.normal,C=D.g.attributes.color,F=D.g.attributes.fx,p=P.array,o=D.o,q=N.array,cl=C.array,f=F.array,H=.075;
    for(let i=0;i<p.length;i+=9){let mv=0;for(let v=i;v<i+9;v+=3){const a=(o[v]-lx),e=(o[v+2]-lz),y=(o[v+1]-H)*.55,d=Math.sqrt(a*a+e*e+y*y)/R;if(d>=1)continue;const w=(1-d*d)*(1-d*d),r=nz3(o[v],o[v+1],o[v+2]),g=dp*w*(.62+.75*r);let A=p[v]+ux*g,Y=p[v+1]+(r-.42)*dp*.42*w,E=p[v+2]+uz*g;const l=Math.hypot(A-o[v],E-o[v+2]);if(l>.125){const t=.125/l;A=o[v]+(A-o[v])*t;E=o[v+2]+(E-o[v+2])*t}p[v]=A;p[v+1]=Math.max(.012,Math.min(o[v+1]+.03,Math.max(o[v+1]-.035,Y)));p[v+2]=E;mv=Math.max(mv,w*(.5+r))}
      if(mv<.02)continue;const a=[p[i+3]-p[i],p[i+4]-p[i+1],p[i+5]-p[i+2]],e=[p[i+6]-p[i],p[i+7]-p[i+1],p[i+8]-p[i+2]];let n=[a[1]*e[2]-a[2]*e[1],a[2]*e[0]-a[0]*e[2],a[0]*e[1]-a[1]*e[0]];const l=Math.hypot(...n);if(l>1e-9){const t=Math.min(1,mv*1.6);if(n[0]*q[i]+n[1]*q[i+1]+n[2]*q[i+2]<0)n=n.map(v=>-v);for(let v=0;v<9;v+=3){const b=[0,1,2].map(j=>q[i+v+j]*(1-t)+n[j]/l*t),h=Math.hypot(...b)||1;for(let j=0;j<3;j++)q[i+v+j]=b[j]/h}}
      const r=nz3(o[i]+.1,o[i+1],o[i+2]),k2=mv*kmh/60,fx=f[i/3];
      if(fx>2.5&&fx<3.5&&k2>.12){for(let v=0;v<9;v++)cl[i+v]*=.3;f[i/3]=f[i/3+1]=f[i/3+2]=0}
      else if(fx>.5&&fx<1.5&&k2>.22){const t=k2>.75&&r>.45?.035:.42+r*.3;for(let v=0;v<9;v++)cl[i+v]=t*(v%3==2?1.06:1);f[i/3]=f[i/3+1]=f[i/3+2]=0}
      else if(fx>3.5&&k2>.3&&r<Math.min(.55,k2*.5)){const t=r<.12?.5:.2;for(let v=0;v<9;v++)cl[i+v]=cl[i+v]*.45+t*.35;f[i/3]=f[i/3+1]=f[i/3+2]=0}}
    P.needsUpdate=N.needsUpdate=C.needsUpdate=F.needsUpdate=true;D.g.boundingSphere=null}
  // dv — көліктің жылдамдығы қаншаға күрт өзгерді; жылдамдық екі есе артса, зақым шамамен үш есе артады
  function hurt(c,dv,px,pz,nx,nz){const kmh=dv*KMH;if(kmh<7)return 0;const D=c.D||(c.D={hp:0}),d=Math.min(1.1,Math.pow((kmh-4)/92,1.6));D.hp=Math.min(1.3,D.hp+d);if(kmh>11)dent(c,px,pz,nx,nz,kmh);
    const y=lv(c)+.07,n=Math.min(26,kmh/4|0);if(Math.hypot(px-view.x,pz-view.z)<14)for(let i=0;i<n;i++){const a=Math.random()*TAU,v=.3+Math.random()*kmh/70;puff(px,y,pz,nx*.4+Math.cos(a)*v,.35+Math.random()*.9,nz*.4+Math.sin(a)*v,.45+Math.random()*.45,.0035+Math.random()*.005,i%3==0?0xffc35a:i%3==1?0xcfe2ea:0x3a3e44,-4)}
    if(kmh>26&&Math.hypot(px-view.x,pz-view.z)<14)for(let i=0;i<5;i++)puff(px,y,pz,(Math.random()-.5)*.3,.12,(Math.random()-.5)*.3,1,.02,0xb8b4ac,0,.06);
    Sound.crash&&Sound.crash(Math.min(1,kmh/80),px,pz);if(c===Traf.player){shake=Math.max(shake,Math.min(1,kmh/75));c.last=kmh}
    if(D.hp>=1&&!D.fire)D.fire=.01;return kmh}
  const heal=c=>{if(c.D){if(c.D.m){sc.remove(c.D.m);MS.delete(c.D.m)}if(c.D.g)c.D.g.dispose();c.D=null}};
  function show(c,M){const D=c.D;if(!D.m){D.m=new THREE.Mesh(D.g,MAT);D.m.matrixAutoUpdate=false;D.m.frustumCulled=false;D.m.D=D;sc.add(D.m);MS.add(D.m)}D.m.matrix.copy(M);D.m.matrixWorldNeedsUpdate=true;D.m.fr=fr}
  const sweep=()=>{for(const m of MS)if(m.fr!=fr){sc.remove(m);MS.delete(m);m.geometry.dispose();m.D.m=null}fr++};
  // ---------- қабырға ----------
  function stat(c,x,z,a){const s=Math.sin(a),k=Math.cos(a),h=c.L/2-.01,w=HW(c)*.93,m=c.L>1?8:4;let n=0,px=0,pz=0;for(let i=0;i<=m;i++)for(const f of i==0||i==m?[-w,0,w]:[-w,w]){const e=-h+i/m*2*h,X=x+s*e+k*f,Z=z+k*e-s*f;if(Solid.at(X,Z,1,lv(c))){n++;px+=X;pz+=Z}}return{n,px:px/(n||1),pz:pz/(n||1)}}
  function normal(c,px,pz){let nx=0,nz=0;for(const R of[.05,.1])for(let i=0;i<16;i++){const t=i/16*TAU,X=Math.sin(t),Z=Math.cos(t);if(!Solid.at(px+X*R,pz+Z*R,1,lv(c))){nx+=X;nz+=Z}}const l=Math.hypot(nx,nz);if(l<.6){nx=c.x-px;nz=c.z-pz}const q=Math.hypot(nx,nz)||1;return[nx/q,nz/q]}
  // бір қадам жылжу: w — рульден бұрылу, G — шинаның ұстауы
  function move(c,dt,w=0,G=11){const V=getV(c),a=wrap(c.a+(w+(c.sw||0))*dt),s=Math.sin(a),k=Math.cos(a),h0=stat(c,c.x,c.z,c.a).n;let r=0;
    let X=c.x+V[0]*dt,Z=c.z+V[1]*dt,q=stat(c,X,Z,a);
    if(q.n<=h0){c.x=X;c.z=Z;c.a=a;const v=V[0]*s+V[1]*k;let sx=V[0]-s*v,sz=V[1]-k*v;const l=Math.hypot(sx,sz),e=Math.exp(-G*dt);c.sx=sx*e;c.sz=sz*e;c.v=v+(G>8?Math.sign(v)*l*(1-e)*.35*Math.min(1,l*2):0);if(l>.3&&lv(c)>-3)skid(c)}
    else{const n=normal(c,q.px,q.pz),h=bump(c,null,{n,px:q.px,pz:q.pz});if(h&&h.v>.12){r=hurt(c,h.da,q.px,q.pz,n[0],n[1]);if(r)c.wall=r}
      const U=getV(c),t=[[U[0]*dt,U[1]*dt,c.a],[n[0]*.006,n[1]*.006,c.a],[U[0]*dt+n[0]*.004,U[1]*dt+n[1]*.004,a]];for(const e of[.05,-.05,.1,-.1])t.push([Math.sin(c.a+e)*c.v*dt+n[0]*.004,Math.cos(c.a+e)*c.v*dt+n[1]*.004,c.a+e]);let ok=0;for(const[x,z,b]of t)if(stat(c,c.x+x,c.z+z,b).n<=h0){c.x+=x;c.z+=z;c.a=b;ok=1;break}if(!ok){c.v*=.3;c.sx=c.sz=0;c.sw*=.3}}
    c.sw=(c.sw||0)*Math.exp(-dt*3.2);if(Math.abs(c.sw)<.02)c.sw=0;return r}
  // ---------- көліктер бір-біріне ----------
  const loose=(o,drv)=>{const c={k:o.k,L:o.L,x:o.x,z:o.z,a:o.a,v:o.v||0,sx:0,sz:0,sw:0,own:o.own||null,fuel:o.fuel,D:o.D,gy:o.gy||0,dg:o.dg,drv,t:0,T:0};L.push(c);return c};
  const free=c=>{const v=c.v,D=c.D,r=Traf.take(c);r.D=D;r.v=v;return loose(r,1)},unpark=c=>{const r=Park.take(c);r.v=0;return loose(r,0)};
  const share=(c,X,Z)=>{if(stat(c,c.x+X,c.z+Z,c.a).n<=stat(c,c.x,c.z,c.a).n){c.x+=X;c.z+=Z}};
  function hitTwo(c,o,kind,by){const h=sat(c,o);if(!h)return o;const Va=getV(c),Vb=getV(o),vn=(Va[0]-Vb[0])*h.n[0]+(Va[1]-Vb[1])*h.n[1];
    if(kind&&vn>-.17){if(vn<0){setV(c,Va[0]-vn*h.n[0]*(1+0),Va[1]-vn*h.n[1]);o.q.push=(o.q.push||0)-vn}share(c,h.n[0]*h.d*.6,h.n[1]*h.d*.6);if((o.q.push||0)<.7)return o}
    if(kind){const q=o.q;o=kind=='rail'?free(q):unpark(q)}
    const b=bump(c,o,h);if(b){const ka=hurt(c,b.da,h.px,h.pz,h.n[0],h.n[1]),kb=hurt(o,b.db,h.px,h.pz,-h.n[0],-h.n[1]);if(ka||kb)Police.hit(c,o,Math.max(ka,kb),kind,b.v*KMH)}
    const ma=mass(c),mb=mass(o),t=mb/(ma+mb);share(c,h.n[0]*h.d*t,h.n[1]*h.d*t);share(o,-h.n[0]*h.d*(1-t),-h.n[1]*h.d*(1-t));o.t=0;return o}
  function pairs(c){const R=c.L/2+.75,near=o=>Math.abs(o.x-c.x)<R&&Math.abs(o.z-c.z)<R&&same(o,c);
    if(Math.abs(lv(c))<.2)for(const q of[...Traf.cars]){const p=q.pos;if(!p||Math.abs(p[0]-c.x)>R||Math.abs(p[1]-c.z)>R)continue;hitTwo(c,{k:q.k,L:q.L,x:p[0],z:p[1],a:p[2],v:q.v,q},'rail')}
    for(const q of[...Park.L])if(near(q))hitTwo(c,{k:q.k,L:q.L,x:q.x,z:q.z,a:q.a,v:0,gy:q.gy,q},'park');
    for(const o of[...L,...Police.L,...Traf.player&&Traf.player.ty=='car'?[Traf.player]:[]])if(o!==c&&near(o))hitTwo(c,o);
    // пойыз: өте ауыр, жылдамдығымен бірге соғады
    if(Math.abs(lv(c))<.2)for(const t of Traf.trains){const B=t.B||[];for(let i=0;i<B.length;i++){const q=B[i],dx=c.x-q[0],dz=c.z-q[1];if(Math.abs(dx)>.6||Math.abs(dz)>.6)continue;const s=Math.sin(c.a),k=Math.cos(c.a),f=Math.max(-c.L/2,Math.min(c.L/2,-dx*s-dz*k)),r=Math.max(-HW(c),Math.min(HW(c),-dx*k+dz*s)),px=c.x+s*f+k*r,pz=c.z+k*f-s*r,l=Math.hypot(px-q[0],pz-q[1]);if(l>.17)continue;const p=B[Math.max(0,i-1)],e=B[Math.min(B.length-1,i+1)],g=Math.hypot(p[0]-e[0],p[1]-e[1])||1,T=[(p[0]-e[0])/g*t.v,(p[1]-e[1])/g*t.v],d=Math.hypot(dx,dz)||1,n=l>.02?[(px-q[0])/l,(pz-q[1])/l]:[dx/d,dz/d],b=bump(c,null,{n,px,pz},.1,T);if(b)hurt(c,b.da,px,pz,n[0],n[1]);share(c,n[0]*(.172-l),n[1]*(.172-l));break}}}
  // ---------- өрт пен жарылыс ----------
  function boom(c){const D=c.D;D.fire=99;D.out=0;if(D.g){const a=D.g.attributes.color,f=D.g.attributes.fx;for(let i=0;i<a.array.length;i++)a.array[i]=a.array[i]*.12+.02;f.array.fill(0);a.needsUpdate=f.needsUpdate=true}
    const y=lv(c)+.08;for(let i=0;i<60;i++){const t=Math.random()*TAU,u=Math.random(),v=.5+Math.random()*1.3;puff(c.x,y,c.z,Math.cos(t)*v*u,.4+Math.random()*1.3,Math.sin(t)*v*u,.5+Math.random()*.8,.05,[0xffd76a,0xff8a2a,0xff5a1e,0x3a3632][i%4],i%4==3?.2:-.6,.1)}
    Sound.crash&&Sound.crash(1.6,c.x,c.z);const d=Math.hypot(c.x-view.x,c.z-view.z);if(d<8)shake=Math.max(shake,1.2-d*.13);
    for(const q of[...Traf.cars])if(q.pos&&Math.hypot(q.pos[0]-c.x,q.pos[1]-c.z)<1)blast(free(q),c);for(const q of[...Park.L])if(q!==c&&same(q,c)&&Math.hypot(q.x-c.x,q.z-c.z)<1)blast(unpark(q),c);for(const o of[...L,...Police.L,...Traf.player&&Traf.player.ty=='car'?[Traf.player]:[]])if(o!==c&&same(o,c)&&Math.hypot(o.x-c.x,o.z-c.z)<1)blast(o,c)}
  const blast=(o,c)=>{const dx=o.x-c.x,dz=o.z-c.z,d=Math.hypot(dx,dz)||.1,p=1.5*(1.1-Math.min(1,d))/Math.sqrt(mass(o)),V=getV(o);setV(o,V[0]+dx/d*p,V[1]+dz/d*p);o.sw=(o.sw||0)+(Math.random()-.5)*3;hurt(o,p*.7,o.x-dx/d*.15,o.z-dz/d*.15,dx/d,dz/d)};
  function burn(c,dt){const D=c.D;if(!D||D.hp<.42)return;if(Math.hypot(c.x-view.x,c.z-view.z)>16&&D.fire>.0){D.fire+=dt;return}
    const s=Math.sin(c.a),k=Math.cos(c.a),e=c.L*.36,X=c.x+s*e,Z=c.z+k*e,y=lv(c)+.1,h=D.hp,bk=h>.75;if(Math.random()<dt*(bk?15:7))puff(X+(Math.random()-.5)*.05,y,Z+(Math.random()-.5)*.05,.07,.22+h*.16,.03,1.5,.016,D.fire?0x2a2826:bk?0x55524e:0xd6d8da,0,.05+h*.03);
    if(D.fire&&D.fire<60){D.fire+=dt;for(let i=0;i<2;i++)if(Math.random()<dt*24)puff(X+(Math.random()-.5)*.1,y-.01,Z+(Math.random()-.5)*.1,0,.32+Math.random()*.2,0,.42,.024,Math.random()<.5?0xffb03a:0xff6a1e,.1,-.004);if(D.fire>8){boom(c)}}}
  // ---------- шинаның ізі ----------
  const SN=MOB?160:420,skM=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0x0c0d0f,transparent:true,opacity:.42,depthWrite:false}),SN);skM.frustumCulled=false;skM.count=0;sc.add(skM);
  function skid(c){if(c.sk&&Math.hypot(c.sk[0]-c.x,c.sk[1]-c.z)<.045)return;const p=c.sk;c.sk=[c.x,c.z];if(!p||Math.hypot(p[0]-c.x,p[1]-c.z)>.3)return;const s=Math.sin(c.a),k=Math.cos(c.a),t=Math.atan2(c.x-p[0],c.z-p[1]),l=Math.hypot(c.x-p[0],c.z-p[1]);for(const f of[-.3,.3])for(const r of[-.07,.07]){const i=skN++%SN;skM.setMatrixAt(i,M4.makeRotationY(t).scale(V3.set(.02,1,l*1.25)).setPosition(c.x+s*c.L*f+k*r,lv(c)+.0145+(i%5)*.0002,c.z+k*c.L*f-s*r))}skM.count=Math.min(SN,skN);skM.instanceMatrix.needsUpdate=true;c.scr=.25;if(Math.random()<.4)puff(c.x-s*c.L*.35,lv(c)+.03,c.z-k*c.L*.35,0,.06,0,.7,.014,0xd4d4d0,0,.045)}
  // ---------- қозғалысқа қайту ----------
  function settle(c,i){L.splice(i,1);if(!c.drv){const p=Park.add(c);p.D=c.D;return 1}
    const x=Math.floor(c.x+HF),z=Math.floor(c.z+HF),r=dirOf(c.a);let n=null;if(c.own){c.own.x=x;c.own.z=z;c.own.r=r;n=Traf.tryOwn(c.own,2)}else n=Traf.near(c.k,x,z,r,null,2);if(!n){L.push(c);return 0}n.D=c.D;n.fuel=c.fuel;const p=Traf.where(n);n.pos=p;n.of=[c.x-p[0],c.z-p[1],wrap(c.a-p[2]),1];n.v=0;return 1}
  function step(dt){shake=Math.max(0,shake-dt*2.2);
    for(let i=L.length-1;i>=0;i--){const c=L[i];if(!c)continue;const sp=spd(c);c.T+=dt;if(sp>.015||c.sw){const f=1.5*dt,V=getV(c),l=Math.hypot(...V);if(l<=f)setV(c,0,0);else setV(c,V[0]*(1-f/l),V[1]*(1-f/l));const s0=c.v;move(c,dt,0,1.2);if(sp>.05)pairs(c);c.t=0;if(L[i]!==c)continue}else c.t+=dt;
      c.gy=Solid.y(c.x,c.z,c.gy);burn(c,dt);const h=c.D?c.D.hp:0,d=Math.hypot(c.x-view.x,c.z-view.z);
      if(!c.drv){if(c.t>.8&&!(c.D&&c.D.fire&&c.D.fire<60))settle(c,i);continue}
      if(h<.55&&c.t>2.6+(i%4)*.9&&!c.arr){if(!settle(c,i))c.t=1.2;continue}
      // қатты сынғанын көзден таса болғанда эвакуатор алып кетеді
      if(c.T>28&&(d>9||c.T>75)&&!(c.D&&c.D.fire&&c.D.fire<60)){if(d<9)for(let j=0;j<14;j++)puff(c.x+(Math.random()-.5)*.3,.08,c.z+(Math.random()-.5)*.3,0,.2,0,.8,.03,0xe4e2dc,0,.07);L.splice(i,1);heal(c);if(c.own){c.own.x=Math.floor(c.x+HF);c.own.z=Math.floor(c.z+HF);Traf.requeue(c.own)}}}
    for(const c of[...Park.L])if(c.D){burn(c,dt);if(c.D&&c.D.fire>60&&(c.T=(c.T||0)+dt)>20&&(Math.hypot(c.x-view.x,c.z-view.z)>9||c.T>60)){heal(c);if(c.k[0]=='a')Park.del(c)}}for(const c of Traf.cars)if(c.D&&c.pos&&c.D.hp>.42){burn({x:c.pos[0],z:c.pos[1],a:c.pos[2],L:c.L,D:c.D,k:c.k},dt)}}
  const obs=()=>L.filter(c=>Math.abs(lv(c))<.2).map(c=>{c.pts=Park.pts(c);return{x:c.x,z:c.z,v:spd(c),L:c.L,pts:c.pts}});
  // арнайы көліктердің күші: ең жоғары жылдамдық, үдеу
  const PW={sport:[3.3,2.3],lux:[2.95,1.9],sedan:[2.65,1.6],taxi:[2.6,1.6],police:[3.1,2.1],suv:[2.55,1.5],hatch:[2.5,1.55],pickup:[2.45,1.4],van:[2.2,1.15],bus:[1.9,.85],truck:[1.9,.85],tractor:[.95,.8],msport:[3.3,2.3],mpolice:[3.1,2.1],mf1:[3.9,3],mmoto:[3,2.4],mkabrio:[2.95,1.9],mlimuzin:[2.4,1.3],mskuter:[1.8,1.3],mtraktor:[.95,.8],traktor:[.95,.8],marba:[.8,.6],mekska:[.6,.5],mbus:[1.9,.85],mtruck:[1.9,.85]},power=k=>{const q=k[0]=='a'?PW[Traf.kind(k)]||PW.sedan:PW[k.slice(1).split('|')[0]]||(Traf.model(k).L>.52?[1.9,.9]:PW.sedan);return[q[0]*SPD(),q[1]*(.35+.8*SPD())]};
  return{L,getV,setV,spd,sat,stat,move,pairs,hurt,heal,show,sweep,step,obs,power,HW,mass,free,unpark,burn,boom,KMH,get shake(){return shake},set shake(v){shake=v},
    clear(){for(const c of L.splice(0))heal(c);skN=0;skM.count=0}}})();
