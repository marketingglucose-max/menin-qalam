'use strict';
// Ұшақ пен тікұшақ: тұрақ, жолаққа шығу, ұшу, айналым, қону; қолмен басқару. Қала маңынан шықса, картадан басқа қала таңдалады.
const Air=(()=>{
  const L=[],GA=new Map();let uid=1,pil=null,cp=null,ct=null,LIM=125;
  const H=k=>BY[k],yawTo=(a,b,k)=>{let d=b-a;d=Math.atan2(Math.sin(d),Math.cos(d));return a+Math.max(-k,Math.min(k,d))},wrap=d=>Math.atan2(Math.sin(d),Math.cos(d));
  const geos=(t,v)=>{const k=t.id+v;let g=GA.get(k);if(!g){const f=u=>{const b=new Geo();(u?t.up:t.fn)(b,pal(t,v));return b.build()};g={dn:f(0),up:f(1),an:(t.anim||[]).map(a=>({a,g:gOf(a.f)}))};GA.set(k,g)}return g};
  // тұрақ орындары
  const W=(o,x,z)=>{const[w,d]=dims(o.t,o.r),a=o.r*Math.PI/2,c=Math.cos(a),s=Math.sin(a);return[o.x+w/2-HF+x*c+z*s,o.z+d/2-HF-x*s+z*c]};
  const slot=(o,i)=>{const q=o.t.port.slots[i],[x,z]=W(o,q.x,q.z);return{x,z,y:.02,a:q.a+o.r*Math.PI/2,k:q.k}};
  const at=(o,i)=>L.find(c=>c.h==o&&c.i==i),ports=k=>[...objs.values()].filter(o=>o.t.port&&(!k||o.t.port.slots.some(q=>q.k==k)));
  const free=k=>{const r=[];for(const o of ports(k))if(!o.e)o.t.port.slots.forEach((q,i)=>{if(q.k==k&&!at(o,i))r.push([o,i])});return r};
  function mk(t,v,h,i){const q=slot(h,i),g=geos(t,v),G=new THREE.Group(),m=new THREE.Mesh(g.dn,MAT);m.castShadow=true;G.add(m);G.rotation.order='YXZ';const an=g.an.map(e=>{const n=new THREE.Mesh(e.g,MAT);n.position.set(...e.a.p);G.add(n);return{n,a:e.a}});sc.add(G);const c={id:uid++,t,v,h,i,G,m,g,an,st:'park',w:15+Math.random()*70,x:q.x,y:q.y,z:q.z,a:q.a,p:0,b:0,s:0,rp:0,tk:0,want:0};L.push(c);rd.shadowMap.needsUpdate=true;return c}
  function drop(c){const i=L.indexOf(c);if(i>=0)L.splice(i,1);if(c.h&&c.h.tok==c)c.h.tok=null;sc.remove(c.G);if(pil==c)leave();if(selA==c)closeSel();rd.shadowMap.needsUpdate=true}
  // нүктелер бойымен, бұрышы дөңгелектелген жол
  function path(o,pts,r=.8){const P=[],q=pts.map(p=>W(o,p[0],p[1]));P.push(q[0]);for(let i=1;i<q.length-1;i++){const a=q[i-1],b=q[i],c=q[i+1],la=Math.hypot(a[0]-b[0],a[1]-b[1]),lc=Math.hypot(c[0]-b[0],c[1]-b[1]),k=Math.min(r,la*.49,lc*.49),A=[b[0]+(a[0]-b[0])/la*k,b[1]+(a[1]-b[1])/la*k],C=[b[0]+(c[0]-b[0])/lc*k,b[1]+(c[1]-b[1])/lc*k];for(let j=0;j<=8;j++){const t=j/8,u=1-t;P.push([u*u*A[0]+2*u*t*b[0]+t*t*C[0],u*u*A[1]+2*u*t*b[1]+t*t*C[1]])}}P.push(q[q.length-1]);const D=[0];for(let i=1;i<P.length;i++)D.push(D[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return{P,D,L:D[D.length-1],s:0}}
  function along(c,v,dt,rev){const q=c.q;q.s=Math.min(q.L,q.s+v*dt);let i=1;while(i<q.D.length-1&&q.D[i]<q.s)i++;const t=(q.s-q.D[i-1])/Math.max(1e-6,q.D[i]-q.D[i-1]),a=q.P[i-1],b=q.P[i];c.x=a[0]+(b[0]-a[0])*t;c.z=a[1]+(b[1]-a[1])*t;const y=Math.atan2(b[0]-a[0],b[1]-a[1])+(rev?Math.PI:0);c.a=yawTo(c.a,y,dt*2.2*Math.max(.6,v));return q.s>=q.L-1e-4}
  // сол жердегі ең биік кедергі: ғимарат не тау
  const HB=o=>o.e?o.bh||1:batch(o.k).geo.boundingBox.max.y;
  function floor(x,z,r=1){let h=Math.max(0,terrH(x,z));const X=Math.floor(x+HF),Z=Math.floor(z+HF);for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++)if(inb(X+a,Z+b)){const o=objs.get(occ[ix(X+a,Z+b)]);if(o&&!o.t.port)h=Math.max(h,HB(o))}return h}
  const axis=o=>{const a=o.r*Math.PI/2;return[Math.cos(a),-Math.sin(a)]}; // жолақ бағыты (+x)
  const heliT=c=>c.t.air=='h';
  // ---------- бұйрықтар ----------
  function takeoff(c,man){if(c.h.e){hint('Әуежай кеңейтіліп жатыр, біткенше күтіңіз');return}c.man=!!man;if(c.st=='park'){c.want=man?2:1;c.w=0}}
  function land(c){c.man=false;if(c.st=='air'){c.go=1;c.lt=0}else if(c.want){c.want=0}}
  function pilot(c,dest){if(pil&&pil!=c)leave();pil=c;c.man=true;c.go=0;c.dest=dest||null;closeSel();setTool('sel');document.body.classList.add('fly');$('pilot').hidden=false;cp=null;J.x=J.y=0;J.g=0;J.v=0;$('pt').textContent=c.t.name;$('pilot').classList.toggle('h',heliT(c));
    if(c.st=='park')takeoff(c,true);if(c.st=='park')hint(heliT(c)?'Винт айнала бастады':'Жолақ босағанша күтіп тұрмыз, содан соң жолаққа шығамыз',4000);else if(c.st=='air')help(c)}
  const help=c=>hint(heliT(c)?(MOB?'Джойстик — алға және бұрылу, ▲▼ — биіктік':'W/S — алға, артқа, A/D — бұрылу, Shift/Ctrl — жоғары, төмен'):(MOB?'Джойстик — бұрылу және биіктік, ▲▼ — газ':'A/D — бұрылу, ↑/↓ — биіктік, W/S — газ'),6500);
  function leave(){const c=pil;pil=null;document.body.classList.remove('fly');$('pilot').hidden=true;if(c&&L.includes(c)){c.man=false;c.dest=null;if(c.st=='air')c.go=1;else if(c.st=='line')c.w=0;goal.x=view.x=Math.max(landB[0],Math.min(landB[1],c.x));goal.z=view.z=Math.max(landB[2],Math.min(landB[3],c.z));goal.dist=view.dist=Math.max(goal.dist,34)}}
  const J={x:0,y:0,g:0,v:0};
  const tok=c=>{const h=c.h;if(!h.tok||!L.includes(h.tok)){h.tok=c;return true}return h.tok==c},rel=c=>{if(c.h.tok==c)c.h.tok=null};
  const waiting=(h,c)=>L.some(q=>q!=c&&q.h==h&&(q==pil&&q.want==2&&q.st=='park'||q.st=='air'&&q.go&&!heliT(q)));
  // ---------- ұшқыш логикасы ----------
  function steer(c,x,z,y,v,dt,rate=.62){const d=wrap(Math.atan2(x-c.x,z-c.z)-c.a),w=Math.max(-rate,Math.min(rate,d*1.3));c.s+=Math.max(-1.4*dt,Math.min(1.1*dt,v-c.s));move(c,w,Math.max(-.32,Math.min(.34,(y-c.y)*.14)),dt)}
  function move(c,w,pt,dt){c.a+=w*dt;c.p+=(pt-c.p)*Math.min(1,dt*1.8);c.b+=(-w*c.s*.21-c.b)*Math.min(1,dt*2.4);const k=Math.cos(c.p)*c.s*dt;c.x+=Math.sin(c.a)*k;c.z+=Math.cos(c.a)*k;c.y+=Math.sin(c.p)*c.s*dt;guard(c,dt)}
  // тау мен ғимараттан биік ұстайды
  function guard(c,dt){const f=Math.max(floor(c.x,c.z),floor(c.x+Math.sin(c.a)*3,c.z+Math.cos(c.a)*3))+.7;if(c.y<f){c.y+=Math.min(f-c.y,dt*5+(f-c.y)*dt*3);if(c.p<.15&&!heliT(c))c.p+=dt}if(c.y>52)c.y=52}
  function plane(c,dt){const h=c.h,o=h.t.port,X=o.w/2-.1,V=c.t.v,[ax,az]=axis(h),sl=o.slots[c.i];
    switch(c.st){
      case'park':if(!c.want){if(env.traffic&&!h.e&&(c.w-=dt*env.traffic)<0){if(L.filter(q=>q.h==h&&q.st!='park'&&!heliT(q)).length<Math.max(2,o.n*.5))c.want=1;else c.w=12}break}if(h.e||c!=pil&&waiting(h,c)||!tok(c))break;c.st='push';c.on=1;c.q=path(h,[[sl.x,sl.z],[sl.x,o.tz],[sl.x+1.15,o.tz]],1);break;
      case'push':if(along(c,.75*(c==pil?1.7:1),dt,true)){c.st='taxi';c.q=path(h,[[sl.x+1.15,o.tz],[-o.X0,o.tz],[-o.X0,o.rz],[-o.X0+1.3,o.rz]],.75);if(sl.x+1.15<-o.X0+.8)c.q=path(h,[[sl.x+1.15,o.tz],[-o.X0-.1,o.tz+.4],[-o.X0,o.rz],[-o.X0+1.3,o.rz]],.5)}break;
      case'taxi':if(along(c,1.5*(c==pil?1.8:1),dt)){c.st='line';c.a=Math.atan2(ax,az);c.s=0;c.w=1.2;if(c==pil&&!c.dest)hint(MOB?'▲ басып газ беріңіз, жылдамдық жиналғанда джойстикті төмен тартыңыз':'W — газ. Жылдамдық жиналғанда ↓ басып көтеріліңіз',7000)}break;
      case'line':{const [px,pz]=W(h,X,o.rz),left=(px-c.x)*ax+(pz-c.z)*az;if(c==pil&&!c.dest){J.v=Math.max(0,Math.min(1,J.v+J.g*dt*.7));c.s+=(J.v*V*1.05-c.s)*dt*.55;c.x+=ax*c.s*dt;c.z+=az*c.s*dt;if(c.s>V*.42&&(J.y>.3||left<2.2)||left<1.2){c.st='air';c.t0=0;c.go=0;c.p=.1;J.v=Math.max(J.v,.75);c.s=Math.max(c.s,V*.55);rel(c);help(c)}}
        else{if((c.w-=dt)>0)break;c.s+=dt*V*.36;c.x+=ax*c.s*dt;c.z+=az*c.s*dt;if(c.s>V*.72||left<3)c.p+=dt*.35;if(c.s>V*.8||left<2){c.st='air';c.t0=0;c.go=0;c.lt=c.man?0:38+Math.random()*50;c.sd=Math.random()<.5?1:-1;c.al=15+(c.i%5)*2.1;c.ph=Math.random()*TAU;rel(c)}}break}
      case'air':c.t0+=dt;if(c==pil&&c.dest&&!c.go){if(c.t0>4.5){const d=c.dest;c.dest=null;c.auto=1;Kz.fly(c,d);break}steer(c,c.x+ax*20,c.z+az*20,16,V,dt);break}if(c==pil&&!c.go){const lim=Math.hypot(c.x,c.z)>LIM;if(lim){if(!c.wn){c.wn=1;Kz.show(true,c)}steer(c,0,0,Math.max(c.y,12),V*.9,dt,.8);break}c.wn=0;J.v=Math.max(.25,Math.min(1,J.v+J.g*dt*.6));c.s+=(V*(.55+J.v*.75)-c.s)*dt*.8;move(c,-J.x*(.85),J.y*.5,dt);break}
        {const[tx,tz]=W(h,-X+1.2,o.rz),al=(c.x-tx)*ax+(c.z-tz)*az,la=-(c.x-tx)*az+(c.z-tz)*ax;
        if(c.t0<4.2&&!c.go){steer(c,c.x+ax*20-(la*-az)*.0,c.z+az*20,14,V,dt);break}
        if(!c.go){c.lt-=dt;const R=30+(c.i%3)*7,cx=(landB[0]+landB[1])/2,cz=(landB[2]+landB[3])/2+8,a=Math.atan2(c.z-cz,c.x-cx)+c.sd*.45;steer(c,cx+Math.cos(a)*R*1.25,cz+Math.sin(a)*R,c.al+Math.sin(c.t0*.2)*1.2,V,dt);if(c.lt<0)c.go=1;break}
        // қону: алдымен жолақтың артына барады, сосын осьпен түседі
        if(c.go==1){const s=la>0?1:-1,bx=tx-ax*30-az*s*9,bz=tz-az*30+ax*s*9;steer(c,bx,bz,Math.max(9.5,Math.min(c.y,c.al||16)),V*.9,dt,.8);if(Math.hypot(c.x-bx,c.z-bz)<6.5){if(tok(c))c.go=2;else c.y+=0}break}
        if(al<-1){const e=Math.max(-al,0),lk=Math.min(e*.6+2,8),px=tx+ax*(al+lk),pz=tz+az*(al+lk);steer(c,px,pz,.4+Math.max(0,e-1)*.3,V*(e<16?.62:.8),dt,1);const k=Math.max(0,1-e/13);if(k>0){const f=Math.min(1,dt*(1+k*5));c.x-=-az*la*f;c.z-=ax*la*f;c.a=yawTo(c.a,Math.atan2(ax,az),dt*(1+k*3));c.b*=1-f;c.y+=(Math.max(.02,.02+(e-1)*.3)-c.y)*f}if(e<10&&Math.abs(la)>4){c.go=1;rel(c)}break}
        c.st='roll';c.x=tx+ax*al;c.z=tz+az*al;c.a=Math.atan2(ax,az);break}
      case'roll':{c.y+=(.02-c.y)*Math.min(1,dt*3.5);c.p+=((c.y>.12?.06:0)-c.p)*Math.min(1,dt*3);c.b*=1-Math.min(1,dt*5);const[ex,ez]=W(h,o.X0-1.2,o.rz),left=(ex-c.x)*ax+(ez-c.z)*az;if(!c.tz){c.tz=1;for(let i=0;i<7;i++)puff(c.x+(Math.random()-.5)*.4,.06,c.z+(Math.random()-.5)*.4,ax*.6,.25,az*.6,.8,.05,0xd8d8d8,0,.1);if(c==pil||selA==c)snd(180,.2,90)}
        const v=Math.max(1.2,Math.sqrt(Math.max(0,left)*2*.62)+.6);c.s+=Math.max(-2.2*dt,Math.min(0,v-c.s));c.x+=ax*c.s*dt;c.z+=az*c.s*dt;if(left<.1){c.tz=0;c.y=.02;c.p=c.b=0;c.st='in';const rx=o.X0-1.2;c.q=path(h,[[rx,o.rz],[o.X0,o.rz],[o.X0,o.tz],...(sl.x+.9<o.X0-.2?[[sl.x,o.tz]]:[]),[sl.x,sl.z]],.8)}break}
      case'in':if(along(c,1.5*(c==pil?1.6:1),dt)){c.st='park';c.on=0;c.want=0;c.s=0;c.w=35+Math.random()*90;c.a=slot(h,c.i).a;rel(c);if(c==pil){hint('Қондық! Жақсы ұштыңыз.');leave()}rd.shadowMap.needsUpdate=true}break}}
  function heli(c,dt){const h=c.h,q=slot(h,c.i),V=c.t.v;
    switch(c.st){
      case'park':if(!c.want){if(env.traffic&&!h.e&&(c.w-=dt*env.traffic)<0){if(L.filter(q=>heliT(q)&&q.st!='park').length<4)c.want=1;else c.w=15}break}if(h.e)break;c.on=1;if(c.rp>.95){c.st='up';c.vy=0}break;
      case'up':c.vy=Math.min(1.5,(c.vy||0)+dt*.8);c.y+=c.vy*dt;c.b*=1-dt*2;if(c.y>(c==pil?2.2:Math.max(6,floor(c.x,c.z,3)+1.5))){c.st='air';c.go=0;c.t0=0;c.s=0;c.lt=35+Math.random()*45;c.al=8.5+(c.id%4)*1.5;c.wp=null;if(c==pil&&!c.dest)help(c)}break;
      case'air':{c.t0+=dt;if(c==pil&&c.dest&&!c.go&&c.t0>3){const d=c.dest;c.dest=null;c.auto=1;Kz.fly(c,d);break}if(c==pil&&!c.go&&!c.dest){let jx=J.x,jy=J.y;if(Math.hypot(c.x,c.z)>LIM){if(!c.wn){c.wn=1;Kz.show(true,c)}jx=-Math.max(-1,Math.min(1,wrap(Math.atan2(-c.x,-c.z)-c.a)*2));jy=1}else c.wn=0;c.s+=(jy*(jy<0?V*.45:V*1.15)-c.s)*Math.min(1,dt*1.2);c.a-=jx*1.35*dt;c.p+=(-c.s/V*.24-c.p)*Math.min(1,dt*3);c.b+=(jx*Math.abs(c.s)/V*.35-c.b)*Math.min(1,dt*3);c.vy=(c.vy||0)+(J.g*2.4-(c.vy||0))*Math.min(1,dt*2.5);c.y=Math.max(.6,c.y+c.vy*dt)}
        else{let x,z,y;if(c.go){x=q.x;z=q.z;y=Math.max(c.y>9?c.y-1:5,floor(c.x,c.z,2)+1.5)}else{c.lt-=dt;if(c.lt<0)c.go=1;if(!c.wp||Math.hypot(c.wp[0]-c.x,c.wp[1]-c.z)<3)c.wp=[landB[0]+6+Math.random()*(landB[1]-landB[0]-12),landB[2]+6+Math.random()*(landB[3]-landB[2]-12)];[x,z]=c.wp;y=c.al}
          const d=Math.hypot(x-c.x,z-c.z),e=wrap(Math.atan2(x-c.x,z-c.z)-c.a);if(d>.4)c.a+=Math.max(-1,Math.min(1,e*1.6))*dt;const v=c.go?Math.min(V,d*.55):V;c.s+=(v*Math.max(0,Math.cos(e))-c.s)*Math.min(1,dt*1.1);c.p+=(-c.s/V*.2-c.p)*Math.min(1,dt*2);c.b+=(-e*.18-c.b)*Math.min(1,dt*2);c.y+=Math.max(-1.6*dt,Math.min(1.6*dt,(y-c.y)*dt));if(c.go&&d<.35){c.st='down';c.s=0}}
        c.x+=Math.sin(c.a)*c.s*dt;c.z+=Math.cos(c.a)*c.s*dt;guard(c,dt);break}
      case'down':{const k=Math.min(1,dt*2);c.x+=(q.x-c.x)*k;c.z+=(q.z-c.z)*k;c.a=yawTo(c.a,q.a,dt*.9);c.p*=1-k;c.b*=1-k;c.y-=Math.min(1.7,.25+(c.y-q.y)*.45)*dt;if(c.y<=q.y){c.y=q.y;c.x=q.x;c.z=q.z;c.a=q.a;c.p=c.b=0;c.st='park';c.on=0;c.want=0;c.w=30+Math.random()*80;if(c==pil){hint('Қондық! Жақсы ұштыңыз.');leave()}rd.shadowMap.needsUpdate=true}else if(c.y<1&&Math.random()<dt*14){const a=Math.random()*TAU;puff(c.x+Math.cos(a)*.5,.05,c.z+Math.sin(a)*.5,Math.cos(a)*1.4,.1,Math.sin(a)*1.4,.6,.03,0xd8cfb8,0,.08)}break}}}
  // ---------- камера ----------
  const cv3=new THREE.Vector3(),ct3=new THREE.Vector3();
  function camera(dt){const c=pil;if(!c)return false;const h=heliT(c),d=(h?2.6:3.6)*(innerWidth<innerHeight?1.25:1),gd=c.st!='air',f=c.a+(c.st=='push'?0:0);cv3.set(c.x-Math.sin(f)*d*Math.cos(c.p*.6),Math.max(c.y+(gd?1.45:1.3)-Math.sin(c.p)*d*.55,.35),c.z-Math.cos(f)*d*Math.cos(c.p*.6));cv3.y=Math.max(cv3.y,Math.max(0,terrH(cv3.x,cv3.z))+.35);ct3.set(c.x+Math.sin(f)*2.6,c.y+.3+Math.sin(c.p)*2.4,c.z+Math.cos(f)*2.6);
    if(!cp){cp=cv3.clone();ct=ct3.clone()}else{const k=1-Math.exp(-dt*4.2);cp.lerp(cv3,k);ct.lerp(ct3,1-Math.exp(-dt*7))}if(cam.fov!=58){cam.fov=58;cam.near=.12;cam.updateProjectionMatrix()}cam.position.copy(cp);cam.up.set(0,1,0);cam.lookAt(ct);cam.rotateZ(-c.b*.35);cam.updateMatrixWorld();view.x=c.x;view.z=c.z;return true}
  function keys(){if(!pil)return;const k=(...a)=>a.some(q=>KD.has(q)),h=heliT(pil);if(ST.on)return;J.x=(k('KeyD')||k('ArrowRight')?1:0)-(k('KeyA')||k('ArrowLeft')?1:0);if(h){J.y=(k('KeyW')||k('ArrowUp')?1:0)-(k('KeyS')||k('ArrowDown')?1:0);J.g=BT||(k('ShiftLeft','ShiftRight','Space')?1:0)-(k('ControlLeft','KeyC','KeyX')?1:0)}else{J.y=(k('ArrowDown')?1:0)-(k('ArrowUp')?1:0);J.g=BT||(k('KeyW','ShiftLeft')?1:0)-(k('KeyS','ControlLeft')?1:0)}}
  const ST={on:false};let BT=0;
  function hud(){const s=$('stick'),n=s.firstElementChild;const mv=e=>{const r=s.getBoundingClientRect(),R=r.width/2;let x=(e.clientX-r.left-R)/(R*.72),y=(e.clientY-r.top-R)/(R*.72);const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}n.style.transform=`translate(${x*R*.55}px,${y*R*.55}px)`;J.x=Math.abs(x)<.1?0:x;const v=Math.abs(y)<.1?0:y;J.y=pil&&heliT(pil)?-v:v};
    s.onpointerdown=e=>{s.setPointerCapture(e.pointerId);ST.on=true;mv(e)};s.onpointermove=e=>{if(ST.on)mv(e)};s.onpointerup=s.onpointercancel=()=>{ST.on=false;J.x=J.y=0;n.style.transform=''};
    for(const[id,v]of[['gu',1],['gd',-1]]){const b=$(id);b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);BT=J.g=v};b.onpointerup=b.onpointercancel=()=>{BT=J.g=0}}
    $('pl').onclick=()=>{const c=pil;if(!c)return;if(c.st=='air'){c.go=1;hint('Автопилот қондырып жатыр',3500)}else if(c.st=='park'||c.st=='line'){if(c.st=='park')c.want=0;leave()}else hint('Сәл күтіңіз',1500)};$('pm').onclick=()=>{if(pil&&pil.st=='air'&&!pil.go)Kz.show(true,pil)};$('px').onclick=()=>{const a=pil&&pil.st=='air';leave();if(a)hint('Басқаруды автопилот алды, өзі қонады')}}
  hud();
  function draw(c,dt,T){const g=c.y>1.5?c.g.up:c.g.dn;if(c.m.geometry!=g)c.m.geometry=g;c.G.position.set(c.x,c.y,c.z);c.G.rotation.set(-c.p,c.a,c.b);c.G.visible=!c.h.e||c.st!='park';c.rp+=((c.on?1:0)-c.rp)*Math.min(1,dt*(heliT(c)?.9:.8)+(c.on?dt*.15:0));if(c.on&&c.rp>.93)c.rp=Math.min(1,c.rp+dt*.1);for(const e of c.an){c.tk+=dt*e.a.s*c.rp/c.an.length;e.n.rotation[e.a.ax]=c.tk}}
  let tS=0;
  return{get list(){return L},get pil(){return pil},J,free,slot,takeoff,land,pilot,leave,camera,drop,ports,
    put(t,v,o,i){return mk(t,v,o,i)},
    paint(c,v){c.v=v;c.g=geos(c.t,v);c.m.geometry=c.g.dn;rd.shadowMap.needsUpdate=true},
    // курсорға ең жақын бос тұрақ
    snap(t,x,z){let b=null,bd=1e9;for(const[o,i]of free(t.air)){const q=slot(o,i),d=Math.hypot(q.x-x,q.z-z);if(d<bd){bd=d;b={o,i,...q}}}return b},
    // осы қаладан id қаласына ұша алатын ең қолайлы ұшақ
    best(id){const R=c=>(c.t.air=='p'?0:2)+(c.st=='park'?0:1);return L.filter(c=>!c.h.e&&(c.st=='park'||c.st=='air')&&!Kz.canLand(id,c.t.air)).sort((a,b)=>R(a)-R(b))[0]||null},
    // басқа қаладан ұшып келу: бос тұрақ алып, жолақ алдынан көрінеді
    arrive(t,v,auto){const f=free(t.air)[0];if(!f)return null;const[o,i]=f,c=mk(t,v,o,i),[ax,az]=axis(o),p=o.t.port;let x,z;if(t.air=='p')[x,z]=W(o,-o.t.w/2-(auto?34:46),p.rz);else{const q=slot(o,i);x=q.x-ax*24;z=q.z-az*24}Object.assign(c,{st:'air',x,z,y:Math.max(t.air=='p'?13:8,floor(x,z,2)+2),a:Math.atan2(ax,az),s:t.v*.9,on:1,rp:1,t0:20,al:14,want:1,go:0});pilot(c);J.v=.6;if(auto){c.go=1;c.man=false}return c},
    need(t){if(free(t.air).length)return'';const a=ports(t.air);if(!a.length)return t.air=='p'?'Алдымен әуежай салыңыз: ұшақтар тек әуежайға қойылады':'Алдымен әуежай не тікұшақ алаңын салыңыз';return a.some(o=>o.e)&&a.every(o=>o.e||!o.t.port.slots.some((q,i)=>q.k==t.air&&!at(o,i)))&&a.some(o=>o.e)?'Әуежай салынып бітсін, сосын '+(t.air=='p'?'ұшақ':'тікұшақ')+' қоясыз':'Бос тұрақ қалмады. Әуежайды кеңейтіңіз не жаңасын салыңыз'},
    ready(o){for(const c of L)if(c.h==o){const q=slot(o,c.i);if(c.st=='park')Object.assign(c,{x:q.x,z:q.z,a:q.a})}},
    // әуежай жылжығанда не кеңейгенде ұшақтары да бірге көшеді
    rehost(a,b){const n=b.t.port.slots,S={p:[],h:[]};n.forEach((q,i)=>S[q.k].push(i));for(const c of[...L])if(c.h==a){const i=S[c.t.air].shift();if(i===undefined){drop(c);continue}c.h=b;c.i=i;if(c.st!='air'||!L.includes(c)){const q=slot(b,i);Object.assign(c,{st:'park',x:q.x,y:q.y,z:q.z,a:q.a,p:0,b:0,s:0,on:0,want:0});if(pil==c)leave()}}a.tok=b.tok=null},
    save:()=>L.filter(c=>objs.has(c.h.id)).map(c=>[c.t.id,c.v,c.h.x,c.h.z,c.i]),
    restore(A,old){const was=L.slice();const keep=new Set(),mkL=[];if(Array.isArray(A))for(const q of A){const t=BY[q[0]],o=inb(q[2],q[3])&&objs.get(occ[ix(q[2],q[3])]);if(!t||!t.air||!o||!o.t.port||!o.t.port.slots[q[4]]||o.t.port.slots[q[4]].k!=t.air)continue;const c=was.find(c=>!keep.has(c)&&c.t==t&&c.v==(q[1]|0)&&c.h.x==o.x&&c.h.z==o.z&&c.h.t==o.t&&c.h.r==o.r&&c.i==q[4]);if(c){keep.add(c);if(c.h.tok)o.tok=c.h.tok;c.h=o}else mkL.push([t,q[1]|0,o,q[4]])}
      else if(old)for(const o of objs.values())if(o.t.id=='heliped')mkL.push([BY.turheli,0,o,0]);for(const c of was)if(!keep.has(c))drop(c);for(const m of mkL)if(!at(m[2],m[3]))mk(...m)},
    pick(px,py){let b=null,bd=MOB?34:26;for(const c of L){if(!c.G.visible)continue;V3.set(c.x,c.y+.2,c.z).project(cam);if(V3.z>1)continue;const d=Math.hypot((V3.x+1)/2*innerWidth-px,(1-V3.y)/2*innerHeight-py);if(d<bd){bd=d;b=c}}return b},
    step(dt,T){if(Kz.open)return;keys();LIM=Math.max(110,landExt+58);for(const c of[...L]){if(!objs.has(c.h.id)){drop(c);continue}const n=c==pil&&c.st!='air'?1:1;for(let i=0;i<n;i++)heliT(c)?heli(c,dt):plane(c,dt);draw(c,dt,T)}// әуеде бір-біріне жақындаса, биіктікпен ажырасады
      for(let i=0;i<L.length;i++)for(let j=0;j<i;j++){let a=L[i],b=L[j];if(a.st!='air'||b.st!='air')continue;const d=Math.hypot(a.x-b.x,a.z-b.z),e=a.y-b.y;if(d<9&&Math.abs(e)<2.4){if(e<0)[a,b]=[b,a];const f=dt*3.2*(1-d/12);if(a.go!=2&&a!=pil)a.y+=f;if(b.go!=2&&b!=pil&&b.y>floor(b.x,b.z)+1.4)b.y-=f}}
      tS+=dt;if(tS>.4&&L.some(c=>c.st!='park'&&c.y<8)){tS=0;rd.shadowMap.needsUpdate=true}
      if(pil){$('pl').textContent=pil.st=='air'?'Қону':'Болдырмау';$('pl').hidden=!!(pil.go&&pil.st=='air')||!['air','park','line'].includes(pil.st);$('pm').hidden=pil.st!='air'||!!pil.go||!!pil.dest;$('pa').textContent=Math.round(pil.y*7.3*3)+' м';$('ps').textContent=Math.round(Math.abs(pil.s)*(heliT(pil)?62:150))+' км/сағ';$('pg').style.height=(heliT(pil)?Math.min(1,pil.y/30):J.v)*100+'%'}else if(cam.near!=1){cam.near=1;cam.updateProjectionMatrix()}}}})();
