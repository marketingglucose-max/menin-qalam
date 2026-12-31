'use strict';
// Полиция: соқсаңыз немесе көзінше апат жасасаңыз, қуады. Жұлдыз көбейген сайын экипаж көбейеді.
const Police=(()=>{
  let L=[],st=0,seen=0,lost=0,heat=0,bust=0,P0=null,fT=0,fld=null,fKey=-1,sir=0,spT=0,off=0;const N=[0,1,2,3,5,6];const wrap=d=>Math.atan2(Math.sin(d),Math.cos(d));
  const HUD=el('<div id="wl" hidden><div class="st"></div><span></span><div class="bb"><i></i></div></div>'),BIG=el('<div id="big" hidden></div>');$('pilot').append(HUD);document.body.append(BIG);HUD.firstChild.innerHTML=Array.from({length:5},()=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.6 7.2.8-5.4 4.8 1.6 7.1L12 17.6 5.6 21.3l1.6-7.1L1.8 9.4 9 8.6z"/></svg>').join('');
  let bT;const big=(s,k)=>{BIG.textContent=s;BIG.className=k||'';BIG.hidden=false;clearTimeout(bT);bT=setTimeout(()=>BIG.hidden=true,2800)};
  const isCop=c=>c&&(c.cop||c.k=='a7'||/^umpolice\|/.test(c.k));
  // қуылып жатқан: адам не көлік
  const me=()=>{const c=Drive.c;if(c)return{x:c.x,z:c.z,y:c.ty=='car'?c.gy||0:0,v:c.ty=='car'?Crash.spd(c):Math.abs(c.v),a:c.a,c,car:c.ty=='car'};const a=Air.pil;if(a)return{x:a.x,z:a.z,y:a.y,v:a.s||0,air:1};if(!Hero.on||Hero.room)return null;const p=Hero.pos;return{x:p.x,z:p.z,y:p.y,v:Hero.vel,foot:1}};
  const sees=(c,m,R=5)=>{const d=Math.hypot(c.x-m.x,c.z-m.z);if(d>R||m.y<-1||m.y>2.5)return false;if(d<.9)return true;for(let e=.3;e<d-.2;e+=.16)if(Solid.at(c.x+(m.x-c.x)*e/d,c.z+(m.z-c.z)*e/d,2))return false;return true};
  function add(n,msg){if(!me())return;const w=st;st=Math.min(5,Math.max(st,0)+n);lost=0;if(st>w){Hero.say(msg||'Полиция сізді іздеп жатыр!',3400);call()}}
  // соғылыс болды: c мен o — қатысқандар, k — ең қатты соққы км/сағ
  function hit(c,o,k){const pl=Traf.player;if(c!==pl&&o!==pl)return;const q=c===pl?o:c;
    if(isCop(q)){const now=performance.now();if(now-(hit.t||0)>1600){hit.t=now;if(!st)add(k>55?2:1,'Полиция көлігін соқтыңыз! Енді қуады');else if(c===pl&&k>30)add(1,'Полицияға қайта соқтыңыз')}return}
    if(q.drv&&k>16&&Math.random()<.8)Hero.say(['Эй, қайда қарап жүрсің?!','Менің көлігім!','Абайла!','Мынауың не?!'][Math.random()*4|0],2200);
    const m=me();if(!m)return;const near=Traf.cars.some(p=>p.k=='a7'&&p.pos&&sees({x:p.pos[0],z:p.pos[1]},m))||L.some(p=>sees(p,m));if(near&&k>14){if(!st)add(1,'Полиция апатты көрді!');else heat+=k/60}else heat+=k/160;if(heat>1.6){heat=0;add(1,st?'Жұлдыз көбейді':'Апаттар туралы полицияға хабарланды!')}}
  function mk(x,z,a,D){const m=Traf.model('a7');L.push({k:'a7',L:m.L,x,z,a,v:0,sx:0,sz:0,sw:0,gy:0,cop:1,D:D||null,t:0,rv:0,id:Math.random()*9})}
  // жақын патрульдер бірінші келеді, жетпесе көзге көрінбейтін көшеден шығады
  function call(){const m=me();if(!m)return;const C=Traf.cars.filter(c=>c.k=='a7'&&c.pos&&Math.hypot(c.pos[0]-m.x,c.pos[1]-m.z)<13).sort((a,b)=>Math.hypot(a.pos[0]-m.x,a.pos[1]-m.z)-Math.hypot(b.pos[0]-m.x,b.pos[1]-m.z));for(const c of C){if(live()>=N[st])break;const p=c.pos,D=c.D,v=c.v;Traf.take(c);mk(p[0],p[1],p[2],D);L[L.length-1].v=v}}
  const live=()=>L.filter(c=>!c.out).length;
  function spawn(m){const X=Math.floor(m.x+HF),Z=Math.floor(m.z+HF),C=[];for(let a=-13;a<=13;a++)for(let b=-13;b<=13;b++){const d=Math.hypot(a,b);if(d<7||d>13||!isR(X+a,Z+b)||!fld||fld[ix(X+a,Z+b)]<0)continue;const wx=X+a+.5-HF,wz=Z+b+.5-HF;V3.set(wx,.1,wz).project(cam);if(V3.z<1&&Math.abs(V3.x)<1.1&&Math.abs(V3.y)<1.1&&d<11)continue;C.push([wx,wz,fld[ix(X+a,Z+b)]])}if(!C.length)return;C.sort((a,b)=>a[2]-b[2]);for(let i=0;i<8;i++){const q=C[Math.random()*Math.min(18,C.length)|0];if(Traf.cars.some(c=>c.pos&&Math.hypot(c.pos[0]-q[0],c.pos[1]-q[1])<.7)||L.some(c=>Math.hypot(c.x-q[0],c.z-q[1])<.9))continue;const n=next(q[0],q[1]);mk(q[0],q[1],n?Math.atan2(n[0]-q[0],n[1]-q[1]):0);return}}
  // ойыншыға дейінгі ең қысқа жол: әр жол ұяшығынан
  function flow(x,z){const X=Math.floor(x+HF),Z=Math.floor(z+HF);let s=-1,bd=1e9;for(let r=0;r<12&&s<0;r++)for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++)if(Math.max(Math.abs(a),Math.abs(b))==r&&isR(X+a,Z+b)&&a*a+b*b<bd){bd=a*a+b*b;s=ix(X+a,Z+b)}if(s<0||s==fKey&&fT>0)return;fKey=s;fT=2;fld=fld||new Int16Array(N0*N0);fld.fill(-1);fld[s]=0;const Q=[s];for(let h=0;h<Q.length;h++){const i=Q[h];for(let d=0;d<4;d++){const a=i%N0+DX[d],b=(i/N0|0)+DZ[d];if(isR(a,b)){const j=ix(a,b);if(fld[j]<0){fld[j]=fld[i]+1;Q.push(j)}}}}}
  const step1=(X,Z)=>{const f=fld[ix(X,Z)];if(f<=0)return null;for(let d=0;d<4;d++){const a=X+DX[d],b=Z+DZ[d];if(isR(a,b)&&fld[ix(a,b)]==f-1)return[a,b,d]}return null};
  function next(x,z){const n=step1(Math.floor(x+HF),Math.floor(z+HF));return n&&[n[0]+.5-HF,n[1]+.5-HF]}
  function drive(c,dt,m,T){const X=Math.floor(c.x+HF),Z=Math.floor(c.z+HF),d=Math.hypot(T.x-c.x,T.z-c.z),dir=m&&sees(c,m,2.8);let ax=T.x,az=T.z,vm=(2.75+st*.13)*Math.max(1.12,SPD()*.92);
    if(dir){const t=Math.min(.5,d/3);if(!m.foot&&m.c){const V=Crash.getV(m.c.ty=='car'?m.c:{...m.c,sx:0,sz:0});ax+=V[0]*t;az+=V[1]*t}}
    else if(isR(X,Z)&&fld&&fld[ix(X,Z)]>=0){const n=step1(X,Z);if(n){const q=step1(n[0],n[1]),in1=Math.hypot(n[0]+.5-HF-c.x,n[1]+.5-HF-c.z);if(q&&q[2]!=n[2]&&in1<1.15+Math.max(0,c.v-2.4)*.5)vm=1.45;const p=q&&in1<.62?q:n;ax=p[0]+.5-HF;az=p[1]+.5-HF}}
    else{let b=9;for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)if(isR(X+i,Z+j)&&i*i+j*j<b){b=i*i+j*j;ax=X+i+.5-HF;az=Z+j+.5-HF}}
    const e=wrap(Math.atan2(ax-c.x,az-c.z)-c.a),av=Math.abs(c.v),hp=c.D?c.D.hp:0;if(Math.abs(e)>.4)vm=Math.min(vm,Math.abs(e)>1.2?.7:1.25);if(!isR(X,Z))vm=Math.min(vm,1.5);vm*=1-Math.max(0,hp-.4)*.6;
    // тұрған көлікті итермей, қозғалғанын сәл ғана қысады
    if(m&&m.car&&d<1.5)vm=Math.min(vm,m.v+.35+Math.max(0,d-.5)*.9);
    // тоқтаған көліктің жанына тоқтайды
    if(m&&d<(m.foot?.8:.62)&&m.v<.45){vm=0;if(m.foot&&!c.of2&&off<2&&m.y<.5)officer(c)}if(!m&&d<1.2)vm=.0;
    if(c.rv>0){c.rv-=dt;c.v+=(-.8-c.v)*Math.min(1,dt*5);Crash.move(c,dt,-Math.max(-1,Math.min(1,e*3))*1.6);return}
    c.v+=Math.max(-6*dt,Math.min(2.3*SPD()*dt,vm-c.v));const w=Math.max(-1,Math.min(1,e*4.5))*Math.min(av/.3,4.2);c.st2=w;const x0=c.x,z0=c.z;Crash.move(c,dt,w);c.t=vm>.3&&Math.hypot(c.x-x0,c.z-z0)<dt*.12?c.t+dt:Math.max(0,c.t-dt*2);if(c.t>.9){c.t=0;c.rv=.75;c.bk=(c.bk||0)+1}}
  // ---------- жаяу қызметкер ----------
  const OF=[];function officer(c){off++;let o=OF.find(o=>!o.on);if(!o){o={f:Fig.make({n:'Полиция',g:'m',top:0x1f3357,in:0xe8eef4,leg:0x182338,shoe:0x15161a,hair:0x1c1612,st:'jacket'},MAT)};o.f.G.traverse(m=>m.castShadow=false);const h=new THREE.Mesh(gOf(b=>{b.cyl(0,.17,-.005,.118,.13,.05,0x16243f,14);b.cyl(0,.158,.02,.108,.112,.014,0x0f1626,14);b.box(0,.185,.115,.03,.03,.008,0xf2c13a)}),MAT);h.position.y=.06;o.f.head.add(h);OF.push(o);sc.add(o.f.G)}const p=Hero.spot(c.x+Math.cos(c.a)*.18,c.z-Math.sin(c.a)*.18,0);Object.assign(o,{on:1,c,x:p[0],z:p[1],a:c.a,v:0});c.of2=o;o.f.G.visible=true;o.f.G.scale.setScalar(.105);snd(300,.08,220)}
  const unoff=o=>{if(!o.on)return;o.on=0;off--;if(o.c)o.c.of2=null;o.f.G.visible=false};
  function walk(o,dt,T,m){let tx,tz,chase=m&&m.foot&&st>0;if(chase){tx=m.x;tz=m.z}else{tx=o.c.x;tz=o.c.z}const d=Math.hypot(tx-o.x,tz-o.z);if(!chase&&d<.26||d>7||!L.includes(o.c)){unoff(o);return}const v=d<.1?0:chase?1.14:.9;o.v+=(v-o.v)*Math.min(1,dt*6);const w=wrap(Math.atan2(tx-o.x,tz-o.z)-o.a);o.a+=w*Math.min(1,dt*10);const s=o.v*dt,ok=(X,Z)=>!Hero.block(X,Z)||Hero.block(o.x,o.z);let mv=0;for(const q of[0,.7,-.7,1.35,-1.35]){const X=o.x+Math.sin(o.a+q)*s,Z=o.z+Math.cos(o.a+q)*s;if(ok(X,Z)){o.x=X;o.z=Z;mv=1;break}}if(!mv)o.v=0;o.f.ph+=o.v*dt*11.5;o.f.G.position.set(o.x,Solid.y(o.x,o.z),o.z);o.f.G.rotation.y=o.a;Fig.pose(o.f,o.v>.08?'go':'hold',o.v,dt,T);if(chase&&d<.15)o.got=1}
  function caught(){const s=[...objs.values()].filter(o=>o.t.id=='police'&&!o.e).sort((a,b)=>Math.hypot(a.x-HF-P0.x,a.z-HF-P0.z)-Math.hypot(b.x-HF-P0.x,b.z-HF-P0.z))[0];big('Ұсталдыңыз!','bad');Sound.tone&&snd(160,.5,90);end();Hero.arrest(s)}
  function end(){st=0;heat=0;bust=0;lost=0;for(const o of OF)unoff(o)}
  // тапсырма біткен соң экипаждар көше қозғалысына қайтады
  function home(c){c.gone=1;const x=Math.floor(c.x+HF),z=Math.floor(c.z+HF),n=!(c.D&&c.D.hp>.5)&&Traf.near('a7',x,z,dirOf(c.a),null,3);if(n){n.D=c.D;const p=Traf.where(n);n.pos=p;n.of=[c.x-p[0],c.z-p[1],wrap(c.a-p[2]),1];n.v=0}else c.gone=0;return n||Math.hypot(c.x-view.x,c.z-view.z)>9||(c.t0=(c.t0||0)+1)>400}
  function step(dt,T){fT-=dt;const m=me();
    if(st&&!m&&!Hero.room&&!Hero.ride&&!Hero.on)end();
    if(st){if(m){let s=false;for(const c of L)if(!c.out&&sees(c,m)){s=true;break}for(const o of OF)if(o.on&&sees(o,m,4))s=true;if(s){P0={x:m.x,z:m.z};lost=0;seen=1}else{if(!P0||!seen)P0={x:m.x,z:m.z};lost+=dt;if(lost<1.2)P0={x:m.x,z:m.z}}}else lost+=dt;
      if(lost>8+st*3){big('Қуғыннан құтылдыңыз!','ok');snd(520,.3,1040);end()}
      if(P0)flow(P0.x,P0.z);if((spT-=dt)<0){spT=1.1;if(live()<N[st]&&m&&lost<9){call();if(live()<N[st])spawn(m)}}
      // тоқтап қалсаңыз ұстайды
      let near=0;if(m&&m.y<.5&&m.y>-1){if(m.car&&m.v<.32&&L.some(c=>!c.out&&Math.hypot(c.x-m.x,c.z-m.z)<.85&&Crash.spd(c)<.6))near=.42;if(m.foot&&OF.some(o=>o.on&&o.got))near=1.4}for(const o of OF)o.got=0;bust=near?bust+near*dt:Math.max(0,bust-dt*.7);if(bust>=1&&P0){caught()}}
    for(let i=L.length-1;i>=0;i--){const c=L[i],h=c.D?c.D.hp:0;c.gy=0;Crash.burn(c,dt);
      if(h>=.85&&!c.out){c.out=1;c.t=0;if(c.of2)unoff(c.of2);snd(140,.3,60)}
      if(c.out){L.splice(i,1);Crash.L.push({k:c.k,L:c.L,x:c.x,z:c.z,a:c.a,v:c.v,sx:c.sx,sz:c.sz,sw:c.sw,own:null,D:c.D,drv:1,t:0,T:0});continue}
      if(!st){if(home(c)){if(c.of2)unoff(c.of2);L.splice(i,1);if(!Traf.cars.some(q=>q.D===c.D))Crash.heal(c)}else drive(c,dt,null,{x:c.x,z:c.z});continue}
      if(c.of2&&m&&m.foot&&Math.hypot(c.x-m.x,c.z-m.z)<3){c.v*=Math.exp(-dt*6);Crash.move(c,dt,0)}else drive(c,dt,m&&lost<1.2?m:null,P0||{x:c.x,z:c.z});
      if(Crash.spd(c)>.08)Crash.pairs(c);if(!L.includes(c))continue;const d=m?Math.hypot(c.x-m.x,c.z-m.z):0;if((c.bk||0)>5&&d>5||d>22)L.splice(i,1),Crash.heal(c)}
    for(const o of OF)if(o.on)walk(o,dt,T,m);
    lights(T);if(st&&L.length&&(sir-=dt)<0){sir=.62;let b=null,bd=12;for(const c of L){const d=Math.hypot(c.x-view.x,c.z-view.z);if(d<bd){bd=d;b=c}}if(b)Sound.siren&&Sound.siren(Math.pow(1-bd/12,1.5),(siren.i=(siren.i||0)+1)%2)}ui()}
  const siren={};
  // ---------- жыпылықтаған шамдар ----------
  const flM=new THREE.InstancedMesh(glG,new THREE.MeshBasicMaterial({map:glT,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.85}),48);flM.frustumCulled=false;flM.count=0;sc.add(flM);for(let i=0;i<48;i++)flM.setColorAt(i,tmpC.set(0xffffff));const Q4=new THREE.Quaternion(),X9=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),Math.PI/2);
  function lights(T){let n=0;if(st)for(const c of L){const f=Math.floor(T*7+c.id*3)%2,h=Traf.model('a7').h,s=Math.sin(c.a),k=Math.cos(c.a);for(const e of[-1,1]){const on=(e>0)==!!f;if(!on||n>44)continue;const X=c.x+k*e*.032-s*.037,Z=c.z-s*e*.032-k*.037,col=e>0?0xff2418:0x2458ff;tmpC.set(col);flM.setColorAt(n,tmpC);flM.setMatrixAt(n++,M4.makeRotationY(0).scale(V3.set(.42,1,.42)).setPosition(c.x+k*e*.2,.03,c.z-s*e*.2));flM.setColorAt(n,tmpC);Q4.copy(cam.quaternion).multiply(X9);flM.setMatrixAt(n++,M4.compose(V3.set(X,h+.012,Z),Q4,new THREE.Vector3(.085,.085,.085)))}}flM.count=n;if(n){flM.instanceMatrix.needsUpdate=true;flM.instanceColor.needsUpdate=true}}
  let uk='';function ui(){const act=st>0&&!$('pilot').hidden,hid=lost>1.2,k=act+'|'+st+'|'+hid+'|'+Math.round(bust*20);if(k==uk)return;uk=k;HUD.hidden=!act;if(!act)return;[...HUD.firstChild.children].forEach((s,i)=>s.classList.toggle('on',i<st));HUD.classList.toggle('hid',hid);HUD.children[1].textContent=bust>.02?'Ұстап жатыр! Қозғалыңыз':hid?'Көзден таса болдыңыз':'Полиция қуып келеді';HUD.lastChild.hidden=bust<.02;HUD.lastChild.firstChild.style.width=Math.min(1,bust)*100+'%'}
  const obs=()=>L.map(c=>({x:c.x,z:c.z,v:Crash.spd(c),L:c.L,pts:Park.pts(c),cop:1}));
  return{get L(){return L},get st(){return st},set st(v){st=v;if(v)call()},get lost(){return lost},hit,add,step,obs,me,sees,isCop,end,clear(){for(const c of L)Crash.heal(c);L=[];end();ui()}}})();
