'use strict';
// Ішіне көлікпен кіретін жерлер: көпқабатты тұрақ, үй гаражы, ғимарат астындағы тұрақ және тұрақтарға кіреберіс жол
// ---------- көпқабатты тұрақ: пандуспен 3-қабат пен шатырға дейін ----------
function mkDeck(t,W,D,N,BN,JP){const H=.4,Z0=-D/2+.05,Z1=Z0+.42,RX=.72,BX=-(BN-1)*.225,ZL=D/2-.29,JZ=-.12,JW=.27,JL=1.05,JH=.34,JX=W/2-.03,PX=[...new Set([-W/2+.05,-RX+.04,RX-.04,W/2-.05,...W>4?[-W/4-.36,W/4+.36]:[]])];
  const G=0x8d9094,FL=0x6a6e73,YL=0xe8b93a;
  function fn(b,P){const L=b.lite;b.box(0,0,0,W,.022,D,0x83888e);
    for(let f=0;f<=N;f++){const y=f*H;if(f){b.box(0,y-.05,(Z1+D/2)/2,W,.05,D/2-Z1,f<N?0x9a9ea3:FL);b.quad([-W/2+.02,y-.052,Z1+.02],[W/2-.02,y-.052,Z1+.02],[W/2-.02,y-.052,D/2-.02],[-W/2+.02,y-.052,D/2-.02],0x7d8388,3);for(const s of[-1,1])b.box(s*(RX+W/2)/2,y-.05,(Z0+Z1)/2-.025,W/2-RX,.05,Z1-Z0+.05,FL)}
      if(f){// қоршау
        b.box(0,y,D/2-.02,W,.11,.04,P.w);b.box(0,y,-D/2+.02,W,.11,.04,P.w);for(const s of[-1,1])for(const[z,d]of JP&&f==N&&s>0?[[(-D/2+JZ-JW)/2,D/2+JZ-JW],[(D/2+JZ+JW)/2,D/2-JZ-JW]]:[[0,D-.08]]){b.box(s*(W/2-.02),y,z,.04,.11,d,P.w);b.box(s*(W/2-.02),y+.11,z,.05,.014,d,P.r)}b.box(0,y+.11,D/2-.02,W,.014,.05,P.r)}
      const y0=f?y:.022;b.box(0,y0-.001,Z1+.012,RX*2,f<=N?.1:0,.024,f==N?P.w:G);
      for(let i=0;i<BN;i++){const x=BX+i*.45;for(const s of i<BN-1?[-1]:[-1,1])b.box(x+s*.225,y0,D/2-.26,.012,.003,.42,0xf2f0e6);b.box(x,y0,D/2-.075,.24,.02,.03,YL)}
      for(const[x,z,r]of[[-.35,.16,Math.PI/2],[.45,.16,Math.PI/2]])b.at(x,y0,z,f%2?r:r,b=>{b.box(0,0,-.05,.022,.003,.16,0xf2f0e6);b.tri([-.05,.003,.03],[.05,.003,.03],[0,.003,.12],0xf2f0e6)});
      if(f<N){for(const x of PX)for(const z of Math.abs(x)>W/2-.1?[Z1,D/2-.05]:[D/2-.05])b.box(x,y,z,.05,H-.05,.05,G);for(const x of[-.7,.7])b.box(x,(f+1)*H-.056,.25,.3,.008,.03,0xfff6dc,3);
        // пандус
        const m=8;for(let i=0;i<m;i++){const a=-RX+i/m*RX*2,e=a+RX*2/m,A=y+i/m*H,E=y+(i+1)/m*H;b.quad([a,A+.002,Z1],[e,E+.002,Z1],[e,E+.002,Z0],[a,A+.002,Z0],i%2?0x747980:0x7c8188);b.quad([a,A-.04,Z0],[e,E-.04,Z0],[e,E-.04,Z1],[a,A-.04,Z1],G);b.quad([a,A-.04,Z1],[e,E-.04,Z1],[e,E+.002,Z1],[a,A+.002,Z1],YL)}}}
    b.box(-W/2+.18,N*H,-D/2+.2,.3,.34,.3,P.w);b.box(-W/2+.18,N*H+.34,-D/2+.2,.34,.03,.34,P.r);for(const s of[-1,1]){b.cyl(s*1.2,N*H,D/2-.06,.012,.01,.42,DK,6);b.box(s*1.2,N*H+.42,D/2-.12,.05,.02,.16,0xfff0b8,3)}
    if(JP){// трамплин: шатырдың шетіндегі еңіс, жолақ пен бағыттауыш
      const x0=JX-JL,Y=N*H,m=7,a=JZ-JW+.02,e=JZ+JW-.02;for(let i=0;i<m;i++){const p=i/m,q=(i+1)/m,A=x0+p*JL,B=x0+q*JL,h=Y+p*p*(1.6-.6*p)*JH+.003,g=Y+q*q*(1.6-.6*q)*JH+.003;b.quad([A,h,e],[B,g,e],[B,g,a],[A,h,a],i%2?0xf4f2ea:0xe0402f);for(const z of[a,e])b.quad([A,Y,z],[B,Y,z],[B,g,z],[A,h,z],0x5a6066)}
      b.quad([JX,Y,e],[JX,Y,a],[JX,Y+JH,a],[JX,Y+JH,e],0x4a5056);for(const z of[a-.02,e+.02])for(let i=0;i<4;i++){b.cyl(x0+i*JL/3.2,Y,z,.012,.012,.14+i*.09,0xe0402f,7);b.sph(x0+i*JL/3.2,Y+.15+i*.09,z,.02,0xffd34a,{seg:8,fx:3})}
      for(const z of[JZ-JW,JZ+JW])b.box((x0-W/2+.2)/2,Y,z,x0+W/2-.2,.004,.02,0xffd34a);for(let i=0;i<4;i++)b.at(-W/2+.6+i*.72,Y+.001,JZ,Math.PI/2,b=>b.tri([-.13,.004,-.06],[.13,.004,-.06],[0,.004,.13],0xffd34a));}
    b.box(0,H-.05,D/2+.012,1.0,.1,.02,P.r);b.at(0,0,D/2-.02,0,b=>pSign(b,W/2+.05,-.0));b.rect(0,H-.03,D/2+.024,0,.62,.055,0xffffff);b.box(-.22,H-.028,D/2+.026,.05,.05,.004,P.r);
    // іші шаммен жарықтанады
    for(let i=0;i<b.f.length;i+=3){const y=Math.max(b.p[i*3+1],b.p[i*3+4],b.p[i*3+7]);if(b.f[i]==0&&y<N*H-.003&&Math.abs(b.p[i*3])<W/2-.03&&Math.abs(b.p[i*3+2])<D/2-.03)b.f[i]=b.f[i+1]=b.f[i+2]=9}}
  // lx,lz — ғимараттың ішіндегі орны, cy — қазіргі биіктік
  const ins=(x,z)=>Math.abs(x)<W/2&&Math.abs(z)<D/2;
  function y(x,z,cy=0){if(!ins(x,z))return 0;let b=0,bd=9;const t=z<Z1&&Math.abs(x)<=RX?(x+RX)/(2*RX):-1;for(let f=0;f<=N;f++){const h=t>=0?(f<N?(f+t)*H:N*H-9):f*H;if(Math.abs(h-cy)<bd){bd=Math.abs(h-cy);b=h}}if(JP&&cy>N*H-.1&&x>JX-JL&&Math.abs(z-JZ)<JW){const p=Math.min(1,(x-JX+JL)/JL);return N*H+p*p*(1.6-.6*p)*JH}return Math.max(.022,b)}
  function wall(x,z,cy=0){if(!ins(x,z))return cy>.2;const f=Math.min(N,Math.round((cy-.02)/H)),up=cy>.2;if(JP&&cy>N*H-.1){const d=Math.abs(Math.abs(z-JZ)-JW);if(x>JX-JL*.55&&d<.02)return true}
    if(up&&(Math.abs(x)>W/2-.045||Math.abs(z)>D/2-.045))return true;if(!up&&z<-D/2+.05)return true;if(z<Z0)return true;
    if(Math.abs(x)<RX&&Math.abs(z-Z1)<.022)return true;
    // пандустың астымен өтуге биіктік жетпейді
    if(z<Z1&&Math.abs(x)<=RX){const h=y(x,z,cy);if(Math.abs(h-cy)>.13)return true}
    if(cy>N*H-.05&&x<-W/2+.35&&z<-D/2+.37)return true;
    if(f<N)for(const[X,Z]of[[-W/2+.05,Z1],[W/2-.05,Z1],...PX.map(x=>[x,D/2-.05])])if(Math.abs(x-X)<.03&&Math.abs(z-Z)<.03)return true;return false}
  // пандуста түзу ұстауға көмек
  const aim=(x,z,a)=>{if(z>Z1+.05||Math.abs(x)>RX+.12)return null;const d=Math.sin(a)>0?1:-1;return[x+d*.42,(Z0+Z1)/2]};
  const lot=[];for(let f=0;f<=N;f++)for(let i=0;i<BN;i++){if(!f&&Math.abs(i-(BN-1)/2)<1)continue;lot.push([BX+i*.45,ZL,0,f?f*H:.022])}
  // трамплиннің ұшы: көліктің тұмсығы осыдан асса, ұшады
  const jump=JP&&{x:JX,z:JZ,w:JW,a:Math.atan(JH/JL*1.45)};t.fn=fn;t.lot=lot;t.deck={y,wall,aim,H,N,jump}}
mkDeck(BY.kopparking,2.94,1.94,3,6);
I('kol','kopparking5','5 қабатты тұрақ, трамплинмен',5,3,()=>{},{p:[0xe6e2d8,0xe0483e],job:1});mkDeck(BY.kopparking5,4.94,2.94,5,10,1);

// ---------- гараж бен жерасты тұрағы ----------
const Deep=(()=>{const Y=-6,T=new Map();let cur=null,mesh=null,door=null;
  const DM=new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,fog:false});
  const key=o=>o.x+','+o.z,small=o=>o.t.cat=='uy'&&o.t.w*o.t.d<=6;
  // қай ғимаратқа көлікпен кіруге болады: іргетасы кемінде 2×2 болса
  const can=t=>t.w>=2&&t.d>=2&&!t.lot&&!t.pump&&!t.live&&!t.paint&&!t.fence&&!t.port&&t.on!='water'&&t.on!='any'&&['uy','zau','qog','dk','zav','oy'].includes(t.cat)&&!/oinalan|futalan|basket|tennis|bassein|hauyz/.test(t.id);
  const spec=o=>small(o)?{w:1.9,d:1.5,h:.42,s:1}:{w:6,d:3.3,h:.5,s:0};
  const colm=S=>S.s?[]:[-2,-1,0,1,2].flatMap(x=>[-.62,.62].map(z=>[x+.0,z]));
  const bays=(o,S)=>{const c=mid(o),q=[];if(S.s)q.push([.32,-.36,Math.PI/2],[.32,.36,Math.PI/2]);else for(let i=0;i<10;i++)for(const s of[-1,1]){if(i==0&&s>0)continue;q.push([-2.25+i*.5,s*1.24,s<0?Math.PI:0])}return q.map((p,i)=>({x:c[0]+p[0],z:c[1]+p[1],a:p[2],gy:Y,dg:key(o),key:'g'+key(o)+','+i,o,deep:1,s:S.s}))};
  const mid=o=>{const[w,d]=dims(o.t,o.r);return[o.x+w/2-HF,o.z+d/2-HF]};
  function build(o,S){const b=new Geo(),{w,d,h}=S,P=[],q=.24,til=(f,n,m,c,k)=>{for(let i=0;i<n;i++)for(let j=0;j<m;j++){const p=[f(i,j),f(i+1,j),f(i+1,j+1),f(i,j+1)];b.quad(...p,typeof c=='function'?c(i,j):c)}};
    const nx=Math.round(w/q),nz=Math.round(d/q),X=i=>-w/2+i/nx*w,Z=j=>-d/2+j/nz*d,ny=3,fl=S.s?0x8f8a82:0x74797f,wl=S.s?0xd8cfc0:0xc6cacd,bd=[0x2f78b8,0xc8553a,0x3f9a5a,0xd89a2a][(o.x*3+o.z)%4];
    til((i,j)=>[X(i),0,Z(j)],nx,nz,(i,j)=>hsh(i,j,3)>.86?mix(fl,0,.06):fl);til((i,j)=>[X(i),h,Z(j)],nx,nz,0x9a9ea2);
    for(const s of[-1,1]){til((i,j)=>[X(i),j/ny*h,s*d/2],nx,ny,(i,j)=>j==1?bd:wl);til((i,j)=>[s*w/2,j/ny*h,Z(i)],nz,ny,(i,j)=>j==1?bd:wl)}
    const L=[];if(S.s){L.push([-.35,0],[.45,0]);for(const[x,z]of L){b.box(x,h-.02,z,.34,.012,.04,0xffffff);P.push([x,h-.03,z])}
      // құрал сөресі, қорап, доңғалақ, велосипед орны, гараж қақпасы
      b.box(w/2-.07,.0,0,.12,.13,.62,0x8a5a34);b.box(w/2-.07,.13,0,.14,.012,.66,0xb98450);for(let i=0;i<5;i++)b.box(w/2-.02,.2+.02*(i%2),-.24+i*.12,.012,.08,.022,[0xc8443a,0x3a6ea8,0x4a4f55,0xe0a52a,0x4a8a52][i]);b.box(w/2-.06,.142,-.16,.07,.05,.11,0xc8362c);b.box(w/2-.06,.142,.14,.06,.035,.08,0x3a4046);
      for(let i=0;i<3;i++)b.cyl(w/2-.16,.002+i*.032,-d/2+.13,.055,.055,.03,0x1c1d20,14);for(let i=0;i<3;i++)b.box(w/2-.14,.0+i*.09,d/2-.13,.14-.01*i,.086,.14,[0xc49a64,0xb98c56,0xd0a874][i]);b.box(-.1,.13,-d/2+.045,.6,.012,.08,0xb98450);for(let i=0;i<6;i++)b.cyl(-.34+i*.1,.142,-d/2+.045,.018,.018,.045,[0xe0503f,0x3f8fd8,0xf2c13a,0xffffff,0x4fae5a,0x8a4a9c][i],9);
      for(let i=0;i<4;i++)b.box(-w/2+.012,i*.1+.004,0,.014,.094,1.1,i%2?0xeceae4:0xe2dfd8);for(const s of[-1,1])b.box(-w/2+.02,0,s*.58,.03,h,.05,0x6a5a4a)}
    else{for(let x=-2.5;x<=2.5;x+=1.0)for(const z of[-1.05,0,1.05]){L.push([x,z]);b.box(x,h-.02,z,.42,.012,.03,0xffffff);P.push([x,h-.03,z])}
      for(const[x,z]of colm(S)){b.box(x,0,z,.1,h,.1,wl);b.box(x,.0,z,.108,.12,.108,0xe8b93a);b.box(x,.04,z,.11,.04,.11,0x24262a);b.box(x,.26,z,.108,.07,.108,bd)}
      for(let i=0;i<10;i++)for(const s of[-1,1]){if(!i&&s>0)continue;const x=-2.25+i*.5;for(const e of i<9?[-1]:[-1,1])b.box(x+e*.25,.002,s*1.24,.014,.002,.6,0xf4f2ea);b.box(x,.0,s*1.55,.24,.022,.03,0xe8b93a)}
      for(const x of[-1.5,.2,1.8])b.at(x,.003,.22,Math.PI/2,b=>{b.box(0,0,0,.03,.002,.22,0xf4f2ea);b.tri([-.07,.003,.1],[.07,.003,.1],[0,.003,.24],0xf4f2ea)});for(const x of[-1.8,0,1.5])b.at(x,.003,-.22,-Math.PI/2,b=>{b.box(0,0,0,.03,.002,.22,0xf4f2ea);b.tri([-.07,.003,.1],[.07,.003,.1],[0,.003,.24],0xf4f2ea)});
      // шығатын пандус пен күн жарығы
      b.quad([-w/2+.004,.0,.34],[-w/2+.004,.0,-.34],[-w/2+.004,h-.05,-.34],[-w/2+.004,h-.05,.34],0xeaf3fa);for(const s of[-1,1])b.box(-w/2+.03,0,s*.38,.06,h,.08,0xe8b93a);b.box(-w/2+.05,h-.09,0,.03,.07,.5,0x1f8a4a);b.box(-w/2+.068,h-.07,0,.004,.03,.34,0xffffff);P.push([-w/2+.15,.22,0,2.2]);
      b.box(w/2-.02,0,0,.03,.34,.34,0x8a9096);b.box(w/2-.04,0,0,.012,.32,.008,0x3a3f45);b.box(w/2-.04,.37,0,.012,.05,.16,0x2aa7c0);for(const z of[-1.5,1.5]){b.limb([-w/2+.1,h-.05,z],[w/2-.1,h-.05,z],.018,.018,0xb8362c,8);b.limb([-w/2+.1,h-.04,z-.09*Math.sign(z)],[w/2-.1,h-.04,z-.09*Math.sign(z)],.024,.024,0x9aa0a6,8)}}
    const g=b.build(),p=g.attributes.position.array,n=g.attributes.normal.array,c=g.attributes.color.array;for(let i=0;i<p.length;i+=3){if(c[i]>.99&&c[i+1]>.99&&c[i+2]>.99&&p[i+1]>h-.05)continue;let l=S.s?.5:.3;for(const q of P){const X=q[0]-p[i],Y=q[1]-p[i+1],Z=q[2]-p[i+2],D=X*X+Y*Y+Z*Z,m=Math.sqrt(D)||1;l+=(q[3]||1)*(.25+.75*Math.abs((X*n[i]+Y*n[i+1]+Z*n[i+2])/m))*.2/(.16+D)*.42}l=Math.min(1.12,l*(p[i+1]<.03?1:1));c[i]*=l;c[i+1]*=l*.985;c[i+2]*=l*.95}
    const m=new THREE.Mesh(g,DM);const C=mid(o);m.position.set(C[0],Y,C[1]);m.frustumCulled=false;return m}
  function at(x,z){if(!cur)return true;const S=cur.S,X=x-cur.c[0],Z=z-cur.c[1];if(Math.abs(X)>S.w/2-.03||Math.abs(Z)>S.d/2-.03)return true;if(S.s)return X>S.w/2-.15&&Math.abs(Z)<.34;return colm(S).some(q=>Math.abs(X-q[0])<.055&&Math.abs(Z-q[1])<.055)}
  function open(o){if(cur&&cur.o===o)return;shut();const S=spec(o);cur={o,S,c:mid(o),key:key(o)};mesh=build(o,S);sc.add(mesh);Park.dirty=true;Park.scan()}
  function shut(){if(!cur)return;sc.remove(mesh);mesh.geometry.dispose();mesh=null;cur=null;Park.dirty=true}
  // көлікпен кіру, шығу
  function drive(o,c){const S=spec(o);door=[c.x,c.z,c.a];open(o);const C=cur.c;let q=S.s?null:[-S.w/2+.75,.0,Math.PI/2];if(S.s){const b=bays(o,S).filter(b=>!Park.L.some(p=>p.dg==b.dg&&Math.hypot(p.x-b.x,p.z-b.z)<.3))[0];if(!b){shut();return false}q=[b.x-C[0]-.12,b.z-C[1],b.a]}c.x=C[0]+q[0];c.z=C[1]+q[1];c.a=q[2];c.v=0;c.sx=c.sz=c.sw=0;c.gy=Y;c.dg=cur.key;c.pts=null;return true}
  // сыртта көлік сыятын бос жер
  function out(c,o){const T=(x,z,a)=>{const s={...c,gy:0,dg:undefined};if(Crash.stat(s,x,z,a).n)return false;const q={...s,x,z,a};if(!inb(Math.floor(x+HF),Math.floor(z+HF)))return false;const Zt=Traf.cars.some(p=>p.pos&&Crash.sat(q,{k:p.k,L:p.L+.25,x:p.pos[0],z:p.pos[1],a:p.pos[2]}))||Park.L.some(p=>Math.abs(p.gy||0)<.2&&Crash.sat(q,p));return!Zt};
    if(door&&T(door[0],door[1],door[2]+Math.PI))return[door[0],door[1],door[2]+Math.PI];const C=mid(o),[w,d]=dims(o.t,o.r);let b=null,bd=1e9;for(let r=0;r<4;r+=.25)for(let i=0;i<28;i++){const t=i/28*TAU,x=C[0]+Math.sin(t)*(w/2+.3+r),z=C[1]+Math.cos(t)*(d/2+.3+r),X=Math.floor(x+HF),Z=Math.floor(z+HF),rd=inb(X,Z)&&isR(X,Z);for(const a of[t,t+Math.PI/2])if(T(x,z,a)){const e=r+(rd?0:.8);if(e<bd){bd=e;b=[x,z,a]}}}return b}
  function leave(c){const o=cur.o,p=out(c,o);if(!p)return false;shut();c.x=p[0];c.z=p[1];c.a=p[2];c.v=0;c.sx=c.sz=c.sw=0;c.gy=0;c.dg=undefined;return true}
  return{Y,can,drive,leave,open,shut,at,bays:()=>cur?bays(cur.o,cur.S):[],mid,small,key,get cur(){return cur},set door(v){door=v},spot:()=>cur&&[cur.c[0]-cur.S.w/2+.3,cur.c[1]+(cur.S.s?0:.0),Math.PI/2],edge:x=>cur&&!cur.S.s&&x-cur.c[0]<-cur.S.w/2+.42,has:o=>Park.L.some(p=>p.dg==key(o)&&!p.f)}})();

// ---------- тұрақтың ішіне кіретін жол: ешбір тұрақ қоршалып қалмайды ----------
function lotRoads(){let made=0;const ok=i=>G0[i]!=1;for(const o of[...objs.values()]){if(!o.t.lot)continue;const[w,d]=dims(o.t,o.r),front=o.t.id=='parking2'?[1,3]:o.t.deck?[0]:[0,1,3],S=[];
    // ғимарат жақтары: 0 — +z, 1 — +x, 2 — −z, 3 — −x, бұрылысымен бірге
    for(const f of front){const s=(f+o.r)%4;if(s==0||s==2)for(let i=0;i<w;i++)S.push([o.x+i,s==0?o.z+d:o.z-1,Math.abs(i-(w-1)/2)]);else for(let i=0;i<d;i++)S.push([s==1?o.x+w:o.x-1,o.z+i,Math.abs(i-(d-1)/2)])}
    const cost=(x,z)=>{if(!inb(x,z))return-1;const i=ix(x,z);if(isR(x,z))return 0;if(!ok(i)||isT(x,z))return-1;const q=objs.get(occ[i]);if(!q)return 1;return q.t.w==1&&q.t.d==1&&['tab','gul','say'].includes(q.t.cat)?3.2:-1};
    const Dm=new Map(),pr=new Map(),Q=[];for(const[x,z,e]of S){const c=cost(x,z);if(c<0)continue;Dm.set(ix(x,z),c+e*.3);Q.push(ix(x,z))}let end=-1;while(Q.length){let m=0;for(let k=1;k<Q.length;k++)if(Dm.get(Q[k])<Dm.get(Q[m]))m=k;const i=Q.splice(m,1)[0];const x=i%N0,z=i/N0|0;if(isR(x,z)){end=i;break}if(Dm.get(i)>40)break;for(let k=0;k<4;k++){const X=x+DX[k],Z=z+DZ[k],c=cost(X,Z);if(c<0)continue;const j=ix(X,Z),n=Dm.get(i)+c+.01;if(!Dm.has(j)||n<Dm.get(j)-1e-6){if(!Dm.has(j))Q.push(j);else if(!Q.includes(j))Q.push(j);Dm.set(j,n);pr.set(j,i)}}}
    if(end<0)continue;for(let i=pr.get(end);i!==undefined;i=pr.get(i)){const x=i%N0,z=i/N0|0,q=objs.get(occ[i]);if(q){rem(q);made++}if([0,8,11,14].includes(G0[i])){G0[i]=6;mark(x,z);made++}}}
  if(made){roadsD=true;emit=null;Park.dirty=true}return made}

// ---------- қалаға көпқабатты тұрақтар: жолдың бойындағы бос жерге, бір-бірінен алыс ----------
function addDecks(n=3,m5=2){let made=0;const TC=['tab','gul'];
  for(const[id,N]of[['kopparking5',m5],['kopparking',n]]){const t=BY[id],P=[...objs.values()].filter(o=>o.t.deck).map(o=>[o.x+1,o.z+1]),C=[];let have=[...objs.values()].filter(o=>o.t.id==id).length,cx=0,cz=0,m=0;if(have>=N)continue;for(const o of objs.values())if(o.t.cat=='uy'||o.t.cat=='zau'){cx+=o.x;cz+=o.z;m++}if(!m)return made;cx/=m;cz/=m;
    // жалғыз ағаш пен гүл ғана орын босатады, ғимаратқа тимейді
    const cell=(X,Z)=>{const i=ix(X,Z);if(!inb(X,Z)||!land[(Z>>4)*NC+(X>>4)]||O0[i]||G0[i]==1)return-1;const o=objs.get(occ[i]);return!o?0:o.t.w==1&&o.t.d==1&&TC.includes(o.t.cat)?1:-1};
    for(let z=1;z<N0-6;z++)for(let x=1;x<N0-6;x++)for(let r=0;r<4;r++){const[w,d]=dims(t,r),hw=w>>1,hd=d>>1,f=r==0?[x+hw,z+d]:r==1?[x+w,z+hd]:r==2?[x+hw,z-1]:[x-1,z+hd];if(!inb(f[0],f[1])||!isR(f[0],f[1]))continue;let bad=0,k=0;for(let a=0;a<w&&!bad;a++)for(let b=0;b<d;b++){const c=cell(x+a,z+b);if(c<0){bad=1;break}k+=c}if(bad)continue;
      // трамплиннің алды неғұрлым ашық болса, соғұрлым жақсы
      let e=0;if(t.deck.jump){const D=[[1,0],[0,-1],[-1,0],[0,1]][r],mx=x+(w-1)/2,mz=z+(d-1)/2;for(let q=3;q<8;q++){const X=Math.round(mx+D[0]*q),Z=Math.round(mz+D[1]*q);if(!inb(X,Z)||objs.get(occ[ix(X,Z)])&&cell(X,Z)<0||G0[ix(X,Z)]==1)e+=6}}
      C.push([Math.hypot(x-cx,z-cz)+k*3+e,x,z,r])}
    C.sort((a,b)=>a[0]-b[0]);for(const[,x,z,r]of C){if(have>=N)break;if(P.some(p=>Math.hypot(p[0]-x,p[1]-z)<20))continue;const[w,d]=dims(t,r);for(let a=0;a<w;a++)for(let b=0;b<d;b++){const o=objs.get(occ[ix(x+a,z+b)]);if(o)rem(o)}if(!can(t,x,z,r))continue;add(t,x,z,r,have%3);P.push([x,z]);have++;made++}}
  if(made){Park.dirty=true;emit=null}return made}
