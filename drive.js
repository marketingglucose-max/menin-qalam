'use strict';
// Кез келген көлікті өзің жүргізу: екі көрініс — әйнектен (0) және төбеден (1)
const Drive=(()=>{
  let c=null,cp=null,ct=null,mode=1,st=0,sh=0;const TY={BOAT:['yahta','jelken','balyqshy','qayiq','keme','kruiz']};
  const cab=document.createElement('div');cab.id='cab';cab.hidden=true;$('pilot').prepend(cab);
  const WH={car:'<circle cx="100" cy="100" r="84" fill="none" stroke="#15181b" stroke-width="19"/><circle cx="100" cy="100" r="84" fill="none" stroke="#3a4046" stroke-width="5"/><path d="M18 92h164v18l-52 14-14 58h-32l-14-58-52-14z" fill="#1d2125"/><circle cx="100" cy="106" r="25" fill="#2b3036"/><path d="M89 106h22M100 95v22" stroke="#8b949c" stroke-width="4"/>',
    boat:Array.from({length:8},(_,i)=>`<path d="M100 100V8" stroke="#7a4a22" stroke-width="11" stroke-linecap="round" transform="rotate(${i*45} 100 100)"/>`).join('')+'<circle cx="100" cy="100" r="64" fill="none" stroke="#8f5a2c" stroke-width="16"/><circle cx="100" cy="100" r="64" fill="none" stroke="#d9a860" stroke-width="3"/><circle cx="100" cy="100" r="19" fill="#d8b04c"/>',
    air:'<path d="M22 40c0-14 26-14 26 0v44c0 10 10 14 22 14h60c12 0 22-4 22-14V40c0-14 26-14 26 0v52c0 26-18 36-44 36h-12v72H78v-72H66c-26 0-44-10-44-36z" fill="#1b1f23" stroke="#434a51" stroke-width="4"/>',
    train:'<rect x="30" y="86" width="140" height="80" rx="14" fill="#2b3036" stroke="#4a525a" stroke-width="4"/><path d="M100 128V34" stroke="#aab2b9" stroke-width="13" stroke-linecap="round"/><circle cx="100" cy="30" r="20" fill="#c23a2a"/>'};
  function cabin(k){if(cab.dataset.k==k)return;cab.dataset.k=k;const w=k=='boat'?'#6d4524':'#23282d',w2=k=='boat'?'#8a5a30':'#353c43';
    cab.innerHTML=`<svg class="fr" viewBox="0 0 1000 600" preserveAspectRatio="none"><path d="M0 0h1000v26Q500 58 0 26z" fill="${w}"/><path d="M0 0h16L44 470H0z" fill="${w}"/><path d="M1000 0h-16l-28 470h44z" fill="${w}"/><path d="M0 456Q500 392 1000 456V600H0z" fill="${w}"/><path d="M0 456Q500 392 1000 456v15Q500 408 0 471z" fill="${w2}"/></svg><svg class="ga" viewBox="0 0 200 116"><path d="M16 108a84 84 0 0 1 168 0" fill="#0e1114" stroke="#5a636b" stroke-width="4"/>${Array.from({length:9},(_,i)=>`<path d="M100 34v10" stroke="#e8edf0" stroke-width="3" transform="rotate(${-88+i*22} 100 106)"/>`).join('')}<path id="nd" d="M100 106V46" stroke="#ff5a3c" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="106" r="9" fill="#cfd6db"/></svg><svg class="wh" id="wh" viewBox="0 0 200 200">${WH[k]}</svg>`}
  // ---------- отыру, түсу ----------
  function start(q){if(c)leave();if(Air.pil&&q.ty)Air.leave();if(q.ty=='car')q.fuel=q.fuel??.35+Math.random()*.55;closeSel();setTool('sel');pops();c=q;c.v=0;st=0;cp=null;if(q.ty=='boat'){c.pts=body(c.x,c.z,c.a,c.L);Traf.player=c}Air.J.x=Air.J.y=Air.J.g=0;document.body.classList.add('fly','drv');$('pilot').hidden=false;$('pilot').classList.remove('h');$('pt').textContent=c.name;$('pa').textContent='';$('pl').hidden=$('pm').hidden=true;$('ph').hidden=false;setMode(mode);
    hint(c.ty=='train'?(MOB?'▲ — жүру, ▼ — тежеу. Тармақта джойстикпен бағыт таңдаңыз':'W — жүру, S — тежеу, A/D — тармақта бағыт таңдау, V — көрініс, H — гудок'):MOB?'▲ — газ, ▼ — тежеу және артқа, джойстик — руль. Түзу жолда көлік жолағын өзі ұстайды':'W/S — газ және тежеу, A/D — руль, V — көрініс, H — сигнал, Esc — түсу',7500)}
  function car(q){const p=Traf.take(q);p.ty='car';p.name=p.own?p.own.t.name:'Қала көлігі';p.pts=body(p.x,p.z,p.a,p.L);Traf.player=p;start(p)}
  function parked(o){const[w,d]=dims(o.t,o.r),k='u'+o.t.id+'|'+(o.v||0),m=Traf.model(k);o.h=1;dirtyK.add(o.k);const p={ty:'car',k,L:m.L,obj:o,x:o.x+w/2-HF,z:o.z+d/2-HF,a:o.r*Math.PI/2,name:o.t.name};p.pts=body(p.x,p.z,p.a,p.L);Traf.player=p;start(p)}
  function stand(p){Traf.adopt(p);p.ty='car';p.name=p.own?p.own.t.name:'Қала көлігі';p.pts=body(p.x,p.z,p.a,p.L);Traf.player=p;start(p)}
  function train(t){t.man=true;t.tv=t.v;t.want=0;start({ty:'train',t,name:'Пойыз',x:t.x,z:t.z,a:t.a,L:.9});c.v=t.v}
  function boat(o){const[w,d]=dims(o.t,o.r),b=batch(o.k),m=new THREE.Mesh(b.geo,MAT);sc.add(m);o.h=1;dirtyK.add(o.k);const g=b.geo.boundingBox;start({ty:'boat',obj:o,m,L:g.max.z-g.min.z,H:g.max.y,x:o.x+w/2-HF,z:o.z+d/2-HF,a:o.r*Math.PI/2,name:o.t.name})}
  function leave(){const p=c;if(!p)return;c=null;Traf.player=null;document.body.classList.remove('fly','drv');$('pilot').hidden=true;$('ph').hidden=true;cab.hidden=true;
    if(p.ty=='train'){p.t.man=false;p.t.hide=false;p.t.w=0}
    else if(p.ty=='boat'){sc.remove(p.m);closeB();const o=p.obj;o.h=0;moor(o,p);}
    // адам режимінде көлік түскен жерінде тұра береді
    else if(Hero.ride){if(p.obj){p.obj.h=0;rem(p.obj)}if(p.own)Traf.disown(p.own);Hero.park(p)}
    else if(p.obj){const o=p.obj;o.h=0;const x=Math.floor(p.x+HF),z=Math.floor(p.z+HF);if(isR(x,z)){rem(o);Traf.place(o.t,o.v,x,z,dirOf(p.a))}else moor(o,p)}
    else Traf.give(p);
    goal.x=view.x=Math.max(landB[0],Math.min(landB[1],p.x));goal.z=view.z=Math.max(landB[2],Math.min(landB[3],p.z));goal.dist=view.dist=18;goal.pitch=view.pitch=.6;goal.yaw=view.yaw=p.a+Math.PI;changed()}
  // тоқтаған жеріне ең жақын бос орынға қояды
  function moor(o,p){const r=Math.round(p.a/(Math.PI/2))&3,[w,d]=dims(o.t,r),X=Math.round(p.x+HF-w/2),Z=Math.round(p.z+HF-d/2);let b=null,bd=1e9;for(let a=-7;a<=7;a++)for(let e=-7;e<=7;e++){const q=a*a+e*e;if(q<bd&&can(o.t,X+a,Z+e,r,o.id)){bd=q;b=[X+a,Z+e]}}if(!b){dirtyK.add(o.k);return}rem(o);add(o.t,b[0],b[1],r,o.v)}
  // ---------- соқтығыс ----------
  const body=(x,z,a,L)=>{const h=Math.max(0,L/2-.08),s=Math.sin(a),k=Math.cos(a),n=Math.max(1,Math.round(h*2/.24)),o=[];for(let i=0;i<=n;i++){const e=-h+i/n*2*h;o.push([x+s*e,z+k*e])}return o};
  const wall=(x,z)=>{const X=Math.floor(x+HF),Z=Math.floor(z+HF);if(!inb(X,Z))return true;const i=ix(X,Z);if(c.ty=='boat')return G0[i]!=1||!!O0[i]&&!UPB.has(i)||occ[i]&&occ[i]!=c.obj.id;return Solid.at(x,z)};
  function stat(x,z,a){const s=Math.sin(a),k=Math.cos(a),h=c.L/2-.01,w=c.ty=='boat'?.13:.085;let n=0;const m=c.L>1?8:4;for(let i=0;i<=m;i++)for(const f of i==0||i==m?[-w,0,w]:[-w,w]){const e=-h+i/m*2*h;if(wall(x+s*e+k*f,z+k*e-s*f))n++}return n}
  // алдындағы көлік, адам, пойыз
  function dyn(x,z,a){let n=0;const B=body(x,z,a,c.L);for(const q of Traf.cars){const p=q.pos;if(!p||Math.abs(p[0]-x)>1.4||Math.abs(p[1]-z)>1.4)continue;const D=body(p[0],p[1],p[2],q.L);if(B.some(b=>D.some(d=>Math.hypot(b[0]-d[0],b[1]-d[1])<.185)))n++}
    for(const q of Park.L)if(Math.abs(q.x-x)<1.4&&Math.abs(q.z-z)<1.4){const D=body(q.x,q.z,q.a,q.L);if(B.some(b=>D.some(d=>Math.hypot(b[0]-d[0],b[1]-d[1])<.18)))n++}
    for(const p of Traf.walk){const q=p.p;if(q&&Math.abs(q[0]-x)<1&&Math.abs(q[1]-z)<1&&B.some(b=>Math.hypot(b[0]-q[0],b[1]-q[1])<.14))n++}
    for(const t of Traf.trains)for(const q of t.B||[])if(Math.abs(q[0]-x)<1&&Math.abs(q[1]-z)<1&&B.some(b=>Math.hypot(b[0]-q[0],b[1]-q[1])<.27))n++;return n}
  // ---------- жолақ ұстау көмегі ----------
  let gc=-1,gd=0;const wrap=d=>Math.atan2(Math.sin(d),Math.cos(d)),bend=i=>{const m=Traf.dbg.LK[i];return m==3||m==6||m==12||m==9};
  function guide(){const X=Math.floor(c.x+HF),Z=Math.floor(c.z+HF);if(!isR(X,Z)){gc=-1;return null}const i=ix(X,Z),m=Traf.dbg.LK[i];if(!m)return null;if(i!=gc||!bend(i)){gd=dirOf(c.a);gc=i;if(bend(i)&&!(m>>((gd+2)%4)&1)&&!(m>>gd&1))gd=(gd+1)%4}
    let o=gd;if(!(m>>gd&1)){const s=[(gd+1)%4,(gd+3)%4].filter(d=>m>>d&1);if(s.length!=1)return{cap:1.1};o=s[0]}
    const P={x:X,z:Z};let b=0,bd=9;for(let k=0;k<=12;k++){const q=bez(P,gd,o,.2,k/12),e=Math.hypot(q[0]-c.x,q[1]-c.z);if(e<bd){bd=e;b=k/12}}const L=o==gd?1:.75;let t=b+.34/L,q;if(t<=1)q=bez(P,gd,o,.2,t);else{q=bez(P,gd,o,.2,1);const e=(t-1)*L;q=[q[0]+DX[o]*e,q[1]+DZ[o]*e]}
    const n=ix(X+DX[o],Z+DZ[o]);return{a:Math.atan2(q[0]-c.x,q[1]-c.z),cap:bend(i)||inb(X+DX[o],Z+DZ[o])&&bend(n)?1.15:9}}
  // ---------- көтерілмелі көпір: кеме жақындағанда көлік тоқтап, көпір ашылады ----------
  let br=null;const wet=i=>G0[i]==1&&O0[i]>0;
  function paintB(s){for(const i of s)mark(i%N0,i/N0|0,1);const f=roadsD;scanRoads();roadsD=f}
  function openB(s){let x0=1e9,x1=-1,z0=1e9,z1=-1;for(const i of s){const x=i%N0,z=i/N0|0;x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)}const X=x1-x0>=z1-z0,w=(X?x1-x0:z1-z0)+1,d=(X?z1-z0:x1-x0)+1,G=new THREE.Group(),L=[];const g=gOf(b=>{b.box(w/4,-.06,0,w/2,.07,d,0x4c4e52);for(const s of[-1,1])b.box(w/4,.01,s*(d/2-.03),w/2,.13,.04,0xf2efe6);for(let i=0;i<w;i++)b.box(.3+i*.5,.012,0,.24,.004,.03,0xf4f1e6)});for(const s of[0,1]){const p=new THREE.Group(),m=new THREE.Mesh(g,MAT);p.add(m);p.position.x=(s?1:-1)*w/2;p.rotation.y=s?Math.PI:0;G.add(p);L.push(m)}G.position.set((x0+x1+1)/2-HF,0,(z0+z1+1)/2-HF);if(!X)G.rotation.y=Math.PI/2;sc.add(G);return{G,L,g}}
  function bridge(dt){const near=[];const s=Math.sin(c.a)*Math.sign(c.v||1),k=Math.cos(c.a)*Math.sign(c.v||1);for(let e=0;e<c.L/2+1.7;e+=.3){const x=Math.floor(c.x+s*e+HF),z=Math.floor(c.z+k*e+HF);if(inb(x,z)&&wet(ix(x,z))){near.push(ix(x,z));break}}
    if(!br&&near.length){const S=new Set(near),Q=[...near];while(Q.length&&S.size<60){const i=Q.pop();for(const d of[1,-1,N0,-N0])if(!S.has(i+d)&&inb((i+d)%N0,(i+d)/N0|0)&&wet(i+d)){S.add(i+d);Q.push(i+d)}}br={S,u:0,on:0};Traf.lift=S;hint('Көпір ашылады, сәл күтіңіз',2500)}
    if(!br)return;const away=c.pts.every(p=>{const x=Math.floor(p[0]+HF),z=Math.floor(p[1]+HF);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)if(br.S.has(ix(x+a,z+b)))return false;return true})&&!near.length;
    if(!br.on){if(away){closeB();return}if(Traf.empty(br.S)){br.on=1;br.m=openB(br.S);UPB=new Set();paintB(br.S);snd(180,.4,260)}else return}
    br.u=Math.max(0,Math.min(1,br.u+(away?-1:1)*dt*.8));if(br.u>.05&&!UPB.size&&!away||br.u>.75&&!UPB.size){UPB=br.S;paintB(br.S)}br.m.L.forEach(m=>m.rotation.z=br.u*1.25);if(away&&br.u<=.02)closeB()}
  function closeB(){if(!br)return;const S=br.S;if(br.m){sc.remove(br.m.G);br.m.g.dispose()}br=null;UPB=new Set();Traf.lift=new Set();paintB(S)}
  // ---------- жүру ----------
  function input(){const k=(...a)=>a.some(q=>KD.has(q)),J=Air.J;let x=(k('KeyD','ArrowRight')?1:0)-(k('KeyA','ArrowLeft')?1:0),g=(k('KeyW','ArrowUp')?1:0)-(k('KeyS','ArrowDown','Space')?1:0);if(!x)x=J.x;if(!g)g=J.g||(Math.abs(J.y)>.45?-Math.sign(J.y):0);return[x,g]}
  function step(dt){if(!c)return;if(c.lock){c.v=0;c.pts=body(c.x,c.z,c.a,c.L);c.hide=mode==0&&!Hero.fuel;c.gy=Solid.y(c.x,c.z);$('ps').textContent='0 км/сағ';return}const[x,g]=input();st+=(x-st)*Math.min(1,dt*7);
    if(c.ty=='train'){const t=c.t;if(!Traf.trains.includes(t)){leave();return}t.tv=Math.max(0,Math.min(2.6,t.tv+(g>0?.75:g<0?-1.7:0)*dt));if(t.stop&&t.v<.05&&g<=0)t.tv=0;t.want=x>.4?1:x<-.4?-1:0;t.hide=mode==0;c.v=t.v;c.x=t.x;c.z=t.z;c.a=t.a}
    else{const B=c.ty=='boat',big=c.L>1,road=!B&&isR(Math.floor(c.x+HF),Math.floor(c.z+HF)),G=B?null:guide();let vm=B?(big?.8:1.3):road?2.5:1,ac=B?.45:1.5;if(G&&Math.abs(x)<.15)vm=Math.min(vm,G.cap);if(c.ty=='car'){c.fuel=Math.max(0,c.fuel-Math.abs(c.v)*dt*.0011);if(c.fuel<=0)vm=.45}
      if(g>0)c.v+=(c.v<0?4:ac)*dt;else if(g<0)c.v-=(c.v>0?B?.9:4:B?.3:1)*dt;else c.v-=Math.sign(c.v)*Math.min(Math.abs(c.v),dt*(B?.25:.8));
      if(c.v>vm)c.v=Math.max(vm,c.v-dt*4);c.v=Math.max(B?-.35:-.7,c.v);
      let w=0;const av=Math.abs(c.v);if(Math.abs(x)>.1||!G||G.a===undefined||c.v<=.02)w=-st*Math.sign(c.v)*(B?Math.min(av*1.2,big?.5:1):Math.min(av/.4,2.4));else{const e=wrap(G.a-c.a);if(Math.abs(e)<1.15)w=Math.max(-1,Math.min(1,e*5))*Math.min(av/.3,4.2);st+=(-w*.35-st)*Math.min(1,dt*4)}
      if(!B){// автотежеу: алда көлік, жаяу не пойыз болса соқпайды
        const f=Math.sign(c.v)||1,d0=dyn(c.x,c.z,c.a);let S=9;for(let e=.05;e<1.5;e+=.08){const a=c.a+w*Math.min(e/Math.max(av,.3),.5),X=c.x+Math.sin(a)*e*f,Z=c.z+Math.cos(a)*e*f,i=inb(Math.floor(X+HF),Math.floor(Z+HF))?ix(Math.floor(X+HF),Math.floor(Z+HF)):-1;if(dyn(X,Z,a)>d0||i>=0&&Traf.dbg.railC.has(i)&&!Traf.dbg.railC.has(ix(Math.floor(c.x+HF),Math.floor(c.z+HF)))){S=e;break}}
        if(S<9){const lim=Math.sqrt(2*3.4*Math.max(0,S-(f>0?.17:.08)));if(av>lim){c.v=f*lim;c.br=1}}}
      const a=c.a+w*dt,X=c.x+Math.sin(a)*c.v*dt,Z=c.z+Math.cos(a)*c.v*dt,hit=(X,Z,a)=>stat(X,Z,a)*2+(B?0:dyn(X,Z,a)),h0=hit(c.x,c.z,c.a);
      if(hit(X,Z,a)<=h0){c.x=X;c.z=Z;c.a=a}else if(hit(c.x+Math.sin(c.a)*c.v*dt,c.z+Math.cos(c.a)*c.v*dt,c.a)<=h0){c.x+=Math.sin(c.a)*c.v*dt;c.z+=Math.cos(c.a)*c.v*dt}
      else{let ok=0;for(const e of[.05,-.05,.1,-.1])if(hit(c.x+Math.sin(c.a+e)*c.v*dt,c.z+Math.cos(c.a+e)*c.v*dt,c.a+e)<=h0){c.a+=e;c.x+=Math.sin(c.a)*c.v*dt;c.z+=Math.cos(c.a)*c.v*dt;c.v*=.93;ok=1;break}if(!ok){if(av>.7)snd(110,.12,60);c.v=0}}
      if(!B){c.pts=body(c.x,c.z,c.a,c.L);c.hide=mode==0;c.gy=Solid.y(c.x,c.z);if(c.own){c.own.x=Math.floor(c.x+HF);c.own.z=Math.floor(c.z+HF)}}else{c.pts=body(c.x,c.z,c.a,c.L);bridge(dt);const s=Math.sin(performance.now()/900)*.012;c.m.position.set(c.x,s,c.z);c.m.rotation.set(0,c.a,-st*av*.06);c.m.visible=mode==1||c.L<1;if(av>.3&&Math.random()<dt*12)puff(c.x-Math.sin(c.a)*c.L*.45,.03,c.z-Math.cos(c.a)*c.L*.45,(Math.random()-.5)*.3,.05,(Math.random()-.5)*.3,.8,.02,0xe6f2f6,0,.05)}}
    $('ps').textContent=Math.round(Math.abs(c.v)*(c.ty=='boat'?22:44))+' км/сағ';$('pg').style.height=Math.min(1,Math.abs(c.v)/2.5)*100+'%';dash(Math.abs(c.v)/2.6,st)}
  function dash(v,s){if(cab.hidden)return;const n=$('nd'),w=$('wh'),t=cab.dataset.k=='train';n.setAttribute('transform',`rotate(${-88+Math.min(1,v)*176} 100 106)`);w.style.transform=`translateX(-50%) rotate(${t?s*18:s*(cab.dataset.k=='air'?35:115)}deg)`}
  // ---------- камера ----------
  const e3=new THREE.Vector3(),l3=new THREE.Vector3();
  function camera(dt){const p=c;if(!p)return false;const s=Math.sin(p.a),k=Math.cos(p.a),port=innerWidth<innerHeight,H=p.ty=='car'?Traf.model(p.k).h:p.ty=='train'?.42:Math.min(p.H,.75);let F;
    if(mode==0){const y=p.ty=='car'?Math.max(.12,H*.8):p.ty=='train'?.4:p.L>1?H+.12:H*.68+.03,f=p.ty=='train'?.42:p.L*(p.ty=='boat'?p.L>1?.32:-.05:.22);e3.set(p.x+s*f,y,p.z+k*f);l3.set(p.x+s*(f+3),y-.34,p.z+k*(f+3));if(!cp||cp.m!=0){cp={e:e3.clone(),l:l3.clone(),m:0}}else{cp.e.copy(e3);cp.l.lerp(l3,1-Math.exp(-dt*12))}F=port?78:62}
    else{const b=p.L*.5+(p.ty=='train'?1:p.ty=='boat'?1.1:.72),y=H+(p.ty=='car'?.34:.6);e3.set(p.x-s*b,y,p.z-k*b);l3.set(p.x+s*1.5,H*.5,p.z+k*1.5);if(!cp||cp.m!=1)cp={e:e3.clone(),l:l3.clone(),m:1};else{cp.e.lerp(e3,1-Math.exp(-dt*7));cp.l.lerp(l3,1-Math.exp(-dt*9))}F=port?70:56}
    if(cam.fov!=F||cam.near!=.04){cam.fov=F;cam.near=.04;cam.updateProjectionMatrix()}cam.position.copy(cp.e);cam.up.set(0,1,0);cam.lookAt(cp.l);cam.updateMatrixWorld();view.x=p.x;view.z=p.z;view.y=0;return true}
  // ---------- көрініс батырмасы, сигнал ----------
  function setMode(m){mode=m;LS.set('cam',m);const on=m==0&&(c||Air.pil);if(on)cabin(c?c.ty:'air');cab.hidden=!on;$('pv').innerHTML=SV(IC[m?'cabin':'roof'])+(m?'Әйнектен':c?'Төбеден':'Сырттан');if(c&&c.ty=='train')c.t.hide=m==0}
  const horn=()=>{if(c)Sound.horn(c.ty)};
  $('pv').onclick=()=>setMode(mode?0:1);$('ph').onclick=horn;const px=$('px').onclick;$('px').onclick=()=>c?leave():px();const repts=()=>{if(c)c.pts=body(c.x,c.z,c.a,c.L)};
  // ---------- көлік таңдау ----------
  const dist=q=>Math.hypot(q.x-goal.x,q.z-goal.z),near=L=>L.sort((a,b)=>dist(a)-dist(b))[0];
  const loc=q=>({x:q[0],z:q[1]});
  function pick(t){if(t.id=='_t'){const q=near(Traf.trains.filter(q=>q.x!==undefined));if(!q)return hint('Әзірге пойыз жоқ. Кемінде 9 ұяшықтан тұратын теміржол салыңыз',5000);train(q);return}
    if(t.air){const q=near(Air.list.filter(q=>q.t==t));if(q)Air.pilot(q);return}
    if(TY.BOAT.includes(t.id)){let o=near([...objs.values()].filter(o=>o.t==t&&!o.e).map(o=>({x:o.x-HF,z:o.z-HF,o})));if(!o){const X=Math.round(goal.x+HF),Z=Math.round(goal.z+HF);let b=null,bd=1e9;for(let z=0;z<N0;z++)for(let x=0;x<N0;x++){const e=(x-X)**2+(z-Z)**2;if(G0[ix(x,z)]==1&&e<bd&&can(t,x,z,0)){bd=e;b=[x,z]}}if(!b)return hint('Алдымен өзен не көл салыңыз: «Құрастыру» → «Су»',5000);push();o={o:add(t,b[0],b[1],0,0)};changed()}boat(o.o);return}
    const m=near(Traf.cars.filter(q=>q.own&&q.own.t==t&&q.pos).map(q=>({...loc(q.pos),q})));if(m){car(m.q);return}
    const o=near([...objs.values()].filter(o=>o.t==t&&!o.e).map(o=>({x:o.x-HF,z:o.z-HF,o})));if(o){parked(o.o);return}
    // қалада жоқ болса, ең жақын жолға жаңасын қояды
    let b=null,bd=1e9;const X=goal.x+HF,Z=goal.z+HF,J=Traf.dbg.JN;for(let i=0;i<O0.length;i++)if(isRoad(O0[i])&&!J[i]){const e=(i%N0-X)**2+((i/N0|0)-Z)**2;if(e<bd){bd=e;b=i}}if(b===null)return hint('Алдымен «Жол» батырмасымен асфальт жол салыңыз',5000);push();const w=Traf.place(t,0,b%N0,b/N0|0,1);if(w.c){changed();w.c.pos=Traf.where(w.c);car(w.c)}else{Traf.drop(w);UD.pop();hint('Жақын жолда бос орын жоқ, қайта басып көріңіз')}}
  const TRN={id:'_t',name:'Пойыз',w:1,d:1,cat:'kol',fn:b=>loco(b),drive:1};
  function panel(){const L=$('gol');const A=[...new Map(Air.list.map(q=>[q.t.id,q.t])).values()],T=[...ITEMS.filter(t=>t.drive),TRN,...TY.BOAT.map(i=>BY[i]),...A];L.replaceChildren(...T.map(t=>{const b=el(`<button class="card"><canvas width="${TW}" height="${TH}"></canvas><span></span><em></em></button>`);b.children[1].textContent=t.name;b.t=t;b.lb=t.air?'ұшу':'айдау';b.onclick=()=>{pops();pick(t)};need.push(b);return b}));L.scrollTop=0}
  return{stand,repts,car,parked,train,boat,leave,step,camera,setMode,horn,panel,pick,dash,isBoat:t=>TY.BOAT.includes(t.id),get on(){return!!c},get c(){return c},get mode(){return mode},set _m(v){mode=v}}})();
