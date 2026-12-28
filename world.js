'use strict';
// Көрініс, күй, салу/бұзу, көлік пен адамдар
const $=i=>document.getElementById(i),MOB=matchMedia('(pointer:coarse)').matches,HF=N0/2;
const rd=new THREE.WebGLRenderer({canvas:$('cv'),antialias:true,powerPreference:'high-performance'});
rd.setPixelRatio(Math.min(devicePixelRatio||1,MOB?1.75:2));rd.shadowMap.enabled=true;rd.shadowMap.type=THREE.PCFSoftShadowMap;rd.shadowMap.autoUpdate=false;
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,1,400);
const view={x:0,z:0,yaw:Math.PI/4,pitch:.7,dist:36},goal={...view};
const UN={uNight:{value:0},uLeaf:{value:new THREE.Vector3(1,1,1)},uMix:{value:0},uSnow:{value:0}};
const SOFT='#include <dithering_fragment>\ngl_FragColor.rgb=max(vec3(0.),mix(vec3(dot(gl_FragColor.rgb,vec3(.3,.59,.11))),gl_FragColor.rgb,1.16));\ngl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(1.)-.28*exp(-(gl_FragColor.rgb-.72)/.28),step(.72,gl_FragColor.rgb));';
function mkMat(u,o={}){const m=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide,...o});
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
    s.vertexShader='attribute float fx;varying float vFx;varying float vUp;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvFx=fx;vUp=normal.y;');
    s.fragmentShader='varying float vFx;varying float vUp;uniform float uNight,uMix,uSnow;uniform vec3 uLeaf;\n'+s.fragmentShader
      .replace('#include <color_fragment>','#include <color_fragment>\nif(vFx>1.5&&vFx<2.5){float l=dot(diffuseColor.rgb,vec3(.3,.6,.1));diffuseColor.rgb=mix(diffuseColor.rgb,uLeaf*(l*.95+.32),uMix);}\ndiffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.98,1.),uSnow*smoothstep(.35,.75,vUp)*step(vFx,2.5)*.88);')
      .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\nif(vFx>2.5)totalEmissiveRadiance+=diffuseColor.rgb*(.25+uNight*.75);else if(vFx>.5&&vFx<1.5&&vFx<1.29)totalEmissiveRadiance+=vec3(1.,.74,.32)*uNight*.95;').replace('#include <dithering_fragment>',SOFT)};return m}
const MAT=mkMat(UN);
const sun=new THREE.DirectionalLight(0xffffff,1),hemi=new THREE.HemisphereLight(0xffffff,0xffffff,1);sc.add(sun,sun.target,hemi);
sun.position.set(-30,52,26);sun.castShadow=true;{const c=sun.shadow.camera,s=MOB?2048:4096;c.left=c.bottom=-48;c.right=c.top=48;c.near=1;c.far=130;sun.shadow.mapSize.set(s,s);sun.shadow.bias=-.0006;sun.shadow.normalBias=.03}
const TIMES={tan:{s:0xffc9a0,si:.75,h:0xffd9cf,g:0xb89a90,hi:.62,n:.25,w:0x5fb0cc},kun:{s:0xfff1d6,si:.62,h:0xe4f1ff,g:0xb9b08e,hi:.72,n:0,w:0x37b2d8},kesh:{s:0xff9a5c,si:.7,h:0xe8b0b8,g:0x7a5a78,hi:.55,n:.6,w:0x3f7fb0},tun:{s:0x8fa8f0,si:.26,h:0x5f72b8,g:0x2c3260,hi:.52,n:1,w:0x173a6a}};
const env={time:'kun',weather:'ashyq',traffic:1,sound:true,auto:false},cur={s:new THREE.Color(0xfff1d6),h:new THREE.Color(0xe4f1ff),g:new THREE.Color(0xb9b08e),w:new THREE.Color(0x37b2d8),si:.62,hi:.72,n:0};
const tmpC=new THREE.Color();
// теңіз бен арал
const seaTex=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,256,256);x.strokeStyle='rgba(150,205,225,.55)';x.lineWidth=3;x.lineCap='round';for(let i=0;i<26;i++){const a=hsh(i,1)*216+4,b=hsh(i,2)*236+10,w=12+hsh(i,3)*20;x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+w/2,b-7,a+w,b);x.stroke()}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(50,50);t.anisotropy=4;return t})();
const seaM=new THREE.MeshBasicMaterial({map:seaTex}),sea=new THREE.Mesh(new THREE.PlaneGeometry(500,500),seaM);sea.rotation.x=-Math.PI/2;sea.position.y=-.42;sc.add(sea);
function plate(h,r,y,col,basic){const s=new THREE.Shape();s.moveTo(-h+r,-h);s.lineTo(h-r,-h);s.quadraticCurveTo(h,-h,h,-h+r);s.lineTo(h,h-r);s.quadraticCurveTo(h,h,h-r,h);s.lineTo(-h+r,h);s.quadraticCurveTo(-h,h,-h,h-r);s.lineTo(-h,-h+r);s.quadraticCurveTo(-h,-h,-h+r,-h);
  const m=new THREE.Mesh(new THREE.ShapeGeometry(s,10),new(basic?THREE.MeshBasicMaterial:THREE.MeshLambertMaterial)({color:col,transparent:!!basic,opacity:basic?.55:1}));m.rotation.x=-Math.PI/2;m.position.y=y;m.receiveShadow=!basic;sc.add(m);return m}
const shal1=plate(HF+5.2,9,-.4,0x9ff0f0,1),shal2=plate(HF+3.4,7,-.37,0xc8fbf4,1);plate(HF+2.1,5,-.12,0xf3dca4);
{const b=new Geo();b.box(0,-.4,0,N0+4.2-1.2,.27,N0+4.2-1.2,0xd9bd80);const m=new THREE.Mesh(b.build(),MAT);sc.add(m)}
// аралшалар
{const b=new Geo();for(let i=0;i<9;i++){const a=i/9*TAU+.3,R=60+hsh(i,4)*22,x=Math.cos(a)*R,z=Math.sin(a)*R,s=1.6+hsh(i,5)*2.4;b.leaf(x,-.75,z,s*1.25,0xf0d9a0,.32,0);b.leaf(x,-.5,z,s,0x74c44c,.4);if(i%2)b.leaf(x-.3,.1,z,s*.55,0x9a968e,1.3,0);for(let k=0;k<4;k++)b.at(x+Math.cos(k*1.7)*s*.6,-.15,z+Math.sin(k*1.7)*s*.6,k,q=>k%2?BY.palma.fn(q):pine(q,0,0,1.1),1.2)}sc.add(new THREE.Mesh(b.build(),MAT))}
// ---------- Күй ----------
const G0=new Uint8Array(N0*N0),O0=new Uint8Array(N0*N0),occ=new Int32Array(N0*N0),objs=new Map();let nid=1;
const ix=(x,z)=>z*N0+x,inb=(x,z)=>x>=0&&z>=0&&x<N0&&z<N0;
const WM={g:(x,z)=>G0[ix(x,z)],o:(x,z)=>O0[ix(x,z)],in:inb};
const dirtyC=new Set(),dirtyK=new Set();let roadsD=true;
const GMAT=t=>{const m=new THREE.MeshLambertMaterial({map:t});m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <dithering_fragment>',SOFT)};return m};
const chunks=[];for(let i=0;i<16;i++){const c=document.createElement('canvas');c.width=c.height=CS*CH;const t=new THREE.CanvasTexture(c);t.anisotropy=Math.min(8,rd.capabilities.getMaxAnisotropy());const m=new THREE.Mesh(new THREE.PlaneGeometry(CH,CH),GMAT(t));m.rotation.x=-Math.PI/2;m.position.set((i%4)*CH+CH/2-HF,0,(i>>2)*CH+CH/2-HF);m.receiveShadow=true;sc.add(m);chunks.push({c:c.getContext('2d'),t})}
const mark=(x,z,r=2)=>{for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++)if(inb(x+a,z+b))dirtyC.add(ix(x+a,z+b))};
const markAll=()=>{for(let i=0;i<N0*N0;i++)dirtyC.add(i)};
function flushGround(max){const up=new Set();for(const i of dirtyC){if(max--<=0)break;dirtyC.delete(i);const x=i%N0,z=i/N0|0,k=(z>>4)*4+(x>>4),q=chunks[k];q.c.setTransform(1,0,0,1,(x&15)*CS,(z&15)*CS);paintCell(q.c,WM,x,z);up.add(k)}up.forEach(k=>chunks[k].t.needsUpdate=true)}
// ---------- Модель топтары ----------
const B=new Map(),pal=(t,v)=>{const q=v&&PAL[v]||t.p||[W,RD,GO];return{w:q[0],r:q[1],a:q[2]}};
function geoOf(t,v,m){const b=new Geo();t.fn(b,pal(t,v),m);return b.build()}
const fmask=o=>{let m=0;[[0,1],[1,0],[0,-1],[-1,0]].forEach(([a,b],i)=>{const X=o.x+a,Z=o.z+b;if(inb(X,Z)){const q=objs.get(occ[ix(X,Z)]);if(q&&q.t.fence)m|=1<<i}});return m};
const keyOf=o=>o.t.id+'|'+(o.v||0)+'|'+(o.t.fence?(fmask(o)||(o.r%2?5:10)):0);
const M4=new THREE.Matrix4(),M5=new THREE.Matrix4(),Eu=new THREE.Euler(),V3=new THREE.Vector3();
const dims=(t,r)=>r%2?[t.d,t.w]:[t.w,t.d];
function matOf(o,m=new THREE.Matrix4()){const[w,d]=dims(o.t,o.r);let a=o.t.fence?0:o.r*Math.PI/2,s=1;if(o.t.rnd){const h=hsh(o.x,o.z,7);a+=(h-.5)*(o.t.cat=='tab'?6:.9);s=.86+hsh(o.x,o.z,8)*.28}m.makeRotationY(a);if(s!=1)m.scale(V3.set(s,s,s));m.setPosition(o.x+w/2-HF,o.t.on=='water'?-.0:0,o.z+d/2-HF);return m}
function batch(k){let b=B.get(k);if(!b){const[id,v,m]=k.split('|'),t=BY[id];b={t,v:+v,geo:geoOf(t,+v,+m),set:new Set(),mesh:null,an:(t.anim||[]).map(a=>{const q=new Geo();a.f(q,pal(t,+v));return{a,geo:q.build(),mesh:null}})};B.set(k,b)}return b}
function inst(old,geo,n,mat=MAT,sh=true){if(old&&old.cap>=n)return old;if(old){sc.remove(old);old.dispose()}const cap=Math.max(4,Math.ceil(n*1.5)),m=new THREE.InstancedMesh(geo,mat,cap);m.cap=cap;m.frustumCulled=false;m.castShadow=m.receiveShadow=sh;sc.add(m);return m}
function rebuild(k){const b=B.get(k);if(!b)return;const n=b.set.size;b.mesh=inst(b.mesh,b.geo,n);b.mesh.count=n;b.mats=[];let i=0;for(const o of b.set){const m=matOf(o);b.mats.push(m);b.mesh.setMatrixAt(i++,m)}b.mesh.instanceMatrix.needsUpdate=true;for(const q of b.an){q.mesh=inst(q.mesh,q.geo,n,MAT,false);q.mesh.count=n}}
function link(o){o.k=keyOf(o);batch(o.k).set.add(o);dirtyK.add(o.k)}
function unlink(o){const b=B.get(o.k);if(b){b.set.delete(o);dirtyK.add(o.k)}}
const relinkF=o=>{if(!o.t.fence)return;for(const[a,b]of[[0,1],[1,0],[0,-1],[-1,0]]){const X=o.x+a,Z=o.z+b;if(!inb(X,Z))continue;const q=objs.get(occ[ix(X,Z)]);if(q&&q.t.fence&&keyOf(q)!=q.k){unlink(q);link(q)}}};
const cells=(t,x,z,r,f)=>{const[w,d]=dims(t,r);for(let a=0;a<w;a++)for(let b=0;b<d;b++)if(f(x+a,z+b)===false)return false;return true};
function can(t,x,z,r,ig){return cells(t,x,z,r,(X,Z)=>{if(!inb(X,Z))return false;const i=ix(X,Z);if(occ[i]&&occ[i]!=ig)return false;if(t.on=='any')return;if(O0[i])return false;if((t.on=='water')!=(G0[i]==1))return false})}
let emit=null;
function add(t,x,z,r=0,v=0){const o={id:nid++,t,x,z,r:r&3,v};objs.set(o.id,o);cells(t,x,z,o.r,(X,Z)=>{occ[ix(X,Z)]=o.id});link(o);relinkF(o);emit=null;return o}
function rem(o){objs.delete(o.id);cells(o.t,o.x,o.z,o.r,(X,Z)=>{occ[ix(X,Z)]=0});unlink(o);relinkF(o);emit=null}
function setO(x,z,v){const i=ix(x,z),ob=objs.get(occ[i]);if(ob&&ob.t.on!='any')return false;const c=O0[i];if(v&&(isRail(v)&&isRoad(c)||isRoad(v)&&isRail(c)))v=6;if(c==v)return false;O0[i]=v;mark(x,z);roadsD=true;return true}
function setG(x,z,v){const i=ix(x,z),ob=objs.get(occ[i]);if(G0[i]==v)return false;if(ob&&ob.t.on!='any'&&(v==1)!=(G0[i]==1))return false;G0[i]=v;mark(x,z);roadsD=true;return true}
// сақтау пішімі
const rle=a=>{let s='',i=0;while(i<a.length){let n=1;while(a[i+n]==a[i]&&n<4096)n++;s+=a[i].toString(36)+(n>1?n:'')+'.';i+=n}return s};
const unrle=(s,a)=>{let i=0;a.fill(0);for(const p of s.split('.')){if(!p)continue;const v=parseInt(p[0],36)||0,n=+p.slice(1)||1;for(let k=0;k<n&&i<a.length;k++)a[i++]=v}};
const ser=()=>({v:1,n:$('cname').value,g:rle(G0),o:rle(O0),b:[...objs.values()].map(o=>[o.t.id,o.x,o.z,o.r,o.v])});
function load(d){const g=new Uint8Array(N0*N0),o=new Uint8Array(N0*N0);unrle(d.g||'',g);unrle(d.o||'',o);for(let i=0;i<g.length;i++){if(g[i]>=BASES.length)g[i]=0;if(o[i]>=OVERS.length)o[i]=0;if(g[i]!=G0[i]||o[i]!=O0[i]){G0[i]=g[i];O0[i]=o[i];mark(i%N0,i/N0|0)}}
  for(const b of B.values()){b.set.clear()}for(const k of B.keys())dirtyK.add(k);objs.clear();occ.fill(0);for(const q of d.b||[]){const t=BY[q[0]],x=q[1]|0,z=q[2]|0,r=q[3]&3;if(t&&cells(t,x,z,r,(X,Z)=>inb(X,Z)&&!occ[ix(X,Z)]))add(t,x,z,r,q[4]|0)}
  if(d.n)$('cname').value=String(d.n).slice(0,22);roadsD=true;emit=null}
// көпір қоршауы
const brG=(()=>{const b=new Geo();b.box(0,0,.47,1,.05,.06,0xe8e4da);b.box(0,.2,.47,1,.035,.05,0xffffff);for(let i=0;i<4;i++)b.box(-.375+i*.25,.03,.47,.035,.18,.035,0xffffff);return b.build()})();let brM=null;
// шамдардың жерге түсетін жарығы
const glT=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,205,110,1)');g.addColorStop(.4,'rgba(255,180,80,.45)');g.addColorStop(1,'rgba(255,160,60,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
const glMat=new THREE.MeshBasicMaterial({map:glT,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:0}),glG=new THREE.PlaneGeometry(2,2);glG.rotateX(-Math.PI/2);let glM=null;
// ---------- Бөлшектер ----------
const PN=420,pG=new THREE.IcosahedronGeometry(1,0),pM=new THREE.InstancedMesh(pG,new THREE.MeshBasicMaterial(),PN),ps=[];pM.frustumCulled=false;sc.add(pM);for(let i=0;i<PN;i++)pM.setColorAt(i,tmpC.set(0xffffff));
const puff=(x,y,z,vx,vy,vz,life,s,c,gr=0,grow=0)=>{if(ps.length<PN)ps.push({x,y,z,vx,vy,vz,l:life,L:life,s,c,gr,grow})};
function emitters(){emit={smoke:[],jet:[],fire:[]};const L=[];for(const o of objs.values()){const t=o.t;if(!(t.smoke||t.jet||t.fire||t.glow))continue;const m=matOf(o),at=a=>{V3.set(a[0],a[1],a[2]).applyMatrix4(m);return[V3.x,V3.y,V3.z]};if(t.smoke)emit.smoke.push(at(t.smoke));if(t.jet)emit.jet.push(at(t.jet));if(t.fire)emit.fire.push(at([0,.4,0]));if(t.glow)L.push([...at(t.glow),t.glow[3]])}
  if(L.length){glM=inst(glM,glG,L.length,glMat,false);L.forEach((q,i)=>{M4.makeScale(q[3],1,q[3]).setPosition(q[0],Math.max(q[1],.03)+.012+(i%7)*.001,q[2]);glM.setMatrixAt(i,M4)});glM.instanceMatrix.needsUpdate=true}if(glM){glM.count=L.length;glM.visible=false}}
const FC=[0xff4a5a,0xffd23c,0x5ae07a,0x4ab8ff,0xd07aff,0xff9a3c];
function particles(dt,T){
  if(!emit)emitters();const pick=a=>a[Math.random()*a.length|0];
  if(emit.smoke.length&&Math.random()<dt*Math.min(16,emit.smoke.length*2.2)){const p=pick(emit.smoke);puff(p[0],p[1],p[2],.12,.4,.05,3,.09,0xf0f0f2,0,.09)}
  for(let i=0,n=Math.min(4,Math.ceil(emit.jet.length/2));i<n&&emit.jet.length;i++){const p=pick(emit.jet),a=Math.random()*7;puff(p[0],p[1],p[2],Math.cos(a)*.35,1.5+Math.random()*.5,Math.sin(a)*.35,.8,.035,0xc4f0ff,-4)}
  if(emit.fire.length&&Math.random()<dt*.9){const p=pick(emit.fire),c=pick(FC),y=4+Math.random()*2,x=p[0]+Math.random()*2-1,z=p[2]+Math.random()*2-1;for(let i=0;i<46;i++){const u=Math.random()*2-1,a=Math.random()*TAU,r=Math.sqrt(1-u*u),s=1.6+Math.random()*.3;puff(x,y,z,Math.cos(a)*r*s,u*s,Math.sin(a)*r*s,1.5,.06,i%5?c:0xffffff,-.8)}}
  let n=0;for(let i=ps.length-1;i>=0;i--){const p=ps[i];p.l-=dt;if(p.l<=0){ps[i]=ps[ps.length-1];ps.pop();continue}p.vy+=p.gr*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt}
  const k=1-cur.n*.45;for(const p of ps){const t=p.l/p.L,s=p.grow?(p.s+p.grow*(1-t)*2)*Math.min(1,t*2.5):p.s*Math.min(1,t*2);M4.makeScale(s,s,s).setPosition(p.x,p.y,p.z);pM.setMatrixAt(n,M4);tmpC.set(p.c);if(p.grow)tmpC.multiplyScalar(k);pM.setColorAt(n++,tmpC)}pM.count=n;pM.instanceMatrix.needsUpdate=true;pM.instanceColor.needsUpdate=true}
// ---------- Көлік, адамдар, пойыз ----------
const gOf=f=>{const b=new Geo();f(b);return b.build()};
const CT=[[RD,'sedan'],[0x3f8fd8,'sedan'],[GO,'taxi'],[W,'sedan'],[0x4fae5a,'van'],[0x3f8fd8,'bus'],[0xf0803a,'truck'],[0x243a63,'police'],[0xff9fb8,'van'],[0x8a5fd0,'sport'],[0xe0483e,'bus'],[0x2fa5a8,'sedan']].map(([c,k])=>inst(null,gOf(b=>car(b,c,k)),20,MAT,false));
const PT=[[0xe0483e,0x3a2a20],[0x3f8fd8,0x2a2018],[0xf5bd2e,0x8a5a30],[0x4fae5a,0x3a2a20],[0xff8fb5,0xd9a04a],[0xffffff,0x2a2018],[0x7a4fc0,0x6a3a20],[0x2fa5a8,0x3a2a20]].map(([c,h])=>inst(null,gOf(b=>person(b,c,h)),40,MAT,false));
const LC=inst(null,gOf(b=>loco(b)),8,MAT,false),WG=[[0x3f8fd8,GO],[RD,0x6a5a4a],[0x2fa58f,0],[GO,0x8a5a35],[0x7a4fc0,0]].map(q=>inst(null,gOf(b=>wagon(b,...q)),12,MAT,false));
let cars=[],walk=[],trains=[],roadL=[],walkL=[],railL=[];
const isR=(x,z)=>inb(x,z)&&isRoad(O0[ix(x,z)]),isT=(x,z)=>inb(x,z)&&isRail(O0[ix(x,z)]),isP=(x,z)=>{if(!inb(x,z))return false;const i=ix(x,z);if(O0[i])return O0[i]!=5;const g=G0[i];return g>2&&g<8&&!occ[i]||g==12&&!occ[i]||g==15&&!occ[i]};
const bez=(a,din,dout,l,t)=>{const c=[a.x+.5-HF,a.z+.5-HF],rx=d=>-DZ[d]*l,rz=d=>DX[d]*l,p=[c[0]-DX[din]*.5+rx(din),c[1]-DZ[din]*.5+rz(din)],q=[c[0]+DX[dout]*.5+rx(dout),c[1]+DZ[dout]*.5+rz(dout)];
  const m=din==dout?[(p[0]+q[0])/2,(p[1]+q[1])/2]:(din+2)%4==dout?[c[0]+DX[din]*.6,c[1]+DZ[din]*.6]:[c[0]+rx(din)+rx(dout),c[1]+rz(din)+rz(dout)],u=1-t;
  return[u*u*p[0]+2*u*t*m[0]+t*t*q[0],u*u*p[1]+2*u*t*m[1]+t*t*q[1],Math.atan2(u*(m[0]-p[0])+t*(q[0]-m[0]),u*(m[1]-p[1])+t*(q[1]-m[1]))]};
const pickDir=(f,x,z,din,str)=>{const o=[];for(const d of[din,(din+1)%4,(din+3)%4])if(f(x+DX[d],z+DZ[d]))o.push(d);if(!o.length)return f(x+DX[(din+2)%4],z+DZ[(din+2)%4])?(din+2)%4:-1;return o[0]==din&&Math.random()<str?din:o[Math.random()*o.length|0]};
function spawn(L,f,k,sp,str){if(!L.length)return null;const i=L[Math.random()*L.length|0],x=i%N0,z=i/N0|0,d=[0,1,2,3].filter(d=>f(x+DX[d],z+DZ[d]));if(!d.length)return null;const din=d[Math.random()*d.length|0];return{x,z,din,dout:pickDir(f,x,z,din,str),t:Math.random(),k,sp:sp*(.8+Math.random()*.4),w:0}}
function scanRoads(){roadsD=false;roadL=[];walkL=[];railL=[];const br=[];for(let i=0;i<N0*N0;i++){const x=i%N0,z=i/N0|0;if(isR(x,z))roadL.push(i);if(isP(x,z))walkL.push(i);if(isT(x,z))railL.push(i);if(G0[i]==1&&O0[i])for(let d=0;d<4;d++){const X=x+DX[d],Z=z+DZ[d];if(!(inb(X,Z)&&O0[ix(X,Z)]))br.push([x,z,d])}}
  if(br.length){brM=inst(brM,brG,br.length);br.forEach(([x,z,d],i)=>{M4.makeRotationY([Math.PI,Math.PI/2,0,-Math.PI/2][d]).setPosition(x+.5-HF,0,z+.5-HF);brM.setMatrixAt(i,M4)});brM.instanceMatrix.needsUpdate=true}if(brM)brM.count=br.length;rd.shadowMap.needsUpdate=true;
  const T=env.traffic,nc=Math.min(MOB?60:110,Math.floor(roadL.length/8*T)),np=Math.min(MOB?90:180,Math.floor(walkL.length/6*T)),nt=T&&railL.length>9?Math.min(3,1+Math.floor(railL.length/130)):0;
  cars=cars.filter(c=>isR(c.x,c.z)).slice(0,nc);walk=walk.filter(c=>isP(c.x,c.z)).slice(0,np);trains=trains.filter(t=>t.s.every(q=>isT(q.x,q.z))).slice(0,nt);
  for(let i=0;cars.length<nc&&i<400;i++){const c=spawn(roadL,isR,Math.random()*CT.length|0,.95,.6);if(c)cars.push(c)}
  for(let i=0;walk.length<np&&i<600;i++){const c=spawn(walkL,isP,Math.random()*PT.length|0,.24,.55);if(c)walk.push(c)}
  for(let i=0;trains.length<nt&&i<30;i++){const c=spawn(railL,isT,0,1,1);if(c&&c.dout>=0)trains.push({s:[{x:c.x,z:c.z,din:c.din,dout:c.dout}],u:0,n:4,c:trains.length})}}
function move(L,f,meshes,lane,scale,str,dt,busy){const cnt=meshes.map(()=>0),oc=new Map();if(busy)for(const c of L)oc.set(ix(c.x,c.z)*4+c.din,Math.min(c.t,oc.get(ix(c.x,c.z)*4+c.din)??9));
  for(const c of L){let v=c.sp*dt;if(busy&&c.dout>=0&&c.t>.45){const a=oc.get(ix((c.x+DX[c.dout]+N0)%N0,(c.z+DZ[c.dout]+N0)%N0)*4+c.dout);if(a!==undefined&&a<.35&&c.w<2.5){c.w+=dt;v=0}else c.w=Math.max(0,c.w-dt)}
    if(c.dout<0){c.t=.3;c.dout=pickDir(f,c.x,c.z,c.din,str)}else c.t+=v;
    if(c.t>=1){const X=c.x+DX[c.dout],Z=c.z+DZ[c.dout];if(!f(X,Z)){c.din=(c.dout+2)%4;c.dout=pickDir(f,c.x,c.z,c.din,str);c.t=0}else{c.t-=1;c.x=X;c.z=Z;c.din=c.dout;c.dout=pickDir(f,X,Z,c.din,str)}}
    const i=cnt[c.k];if(i>=meshes[c.k].cap)continue;cnt[c.k]++;const p=bez(c,c.din,c.dout<0?c.din:c.dout,lane,Math.min(1,c.t));M4.makeRotationY(p[2]).scale(V3.set(scale,scale,scale)).setPosition(p[0],busy?.012:.012+Math.abs(Math.sin(c.t*22))*.014,p[1]);meshes[c.k].setMatrixAt(i,M4)}
  meshes.forEach((m,i)=>{m.count=cnt[i];m.instanceMatrix.needsUpdate=true})}
function runTrains(dt){let nl=0;const nw=WG.map(()=>0);for(const t of trains){t.u+=dt*1.5;const len=(t.n+1)*.94+.1;
    while(t.u>=t.s.length){const h=t.s[t.s.length-1],X=h.x+DX[h.dout],Z=h.z+DZ[h.dout];let d=isT(X,Z)?pickDir(isT,X,Z,h.dout,1):-1;if(d>=0&&d==(h.dout+2)%4)d=-1;
      if(d<0){const over=Math.max(0,t.s.length-len);t.s=t.s.reverse().map(q=>({x:q.x,z:q.z,din:(q.dout+2)%4,dout:(q.din+2)%4}));t.u=Math.min(t.s.length-.01,len);if(t.s.length<=len)t.u=Math.max(0,t.s.length-.02),t.stuck=(t.stuck||0)+1;break}t.s.push({x:X,z:Z,din:h.dout,dout:d})}
    while(t.s.length>16&&t.u>len+3){t.s.shift();t.u--}
    for(let i=0;i<=t.n+1;i++){const u=t.u-i*.94;if(u<0)continue;const q=t.s[Math.floor(u)],p=bez(q,q.din,q.dout,0,u%1),L=i==0||i==t.n+1;M4.makeRotationY(p[2]+(i==t.n+1?Math.PI:0)).setPosition(p[0],.03,p[1]);if(L){if(nl<LC.cap)LC.setMatrixAt(nl++,M4);if(!i&&Math.random()<dt*5)puff(p[0]+Math.sin(p[2])*.35,.55,p[1]+Math.cos(p[2])*.35,0,.5,0,1.4,.05,0xffffff,0,.06)}else{const k=(i+t.c*2)%WG.length;if(nw[k]<WG[k].cap)WG[k].setMatrixAt(nw[k]++,M4)}}}
  LC.count=nl;LC.instanceMatrix.needsUpdate=true;WG.forEach((m,i)=>{m.count=nw[i];m.instanceMatrix.needsUpdate=true})}
// теңіздегі кемелер мен әуедегілер
const one=(f,s=1)=>{const m=new THREE.Mesh(gOf(f),MAT);m.scale.setScalar(s);sc.add(m);return m};
const ships=[['ship',0,1.7],['cruise',0,1.9],['yacht',0x3f8fd8,1.4],['sail',0,1.5],['fish',0x2f9e8f,1.4],['sail',0,1.5]].map(([k,c,s],i)=>({m:one(b=>boat(b,c||0xffffff,k),s),a:i*1.05,r:HF+8+i%3*3.4,sp:(i%2?1:-1)*(.5+i%3*.15)}));
const jet=one(b=>plane(b,0xe0483e),1.5),cop=one(b=>heli(b,0xf5bd2e),1),rot=new THREE.Mesh(gOf(rotor),MAT),bal=[0,3].map(v=>one(b=>BY.aeroshar.fn(b,pal(BY.aeroshar,v)),.9));rot.position.y=.5;cop.add(rot);
function sky(T,dt){for(const s of ships){s.a+=s.sp*dt/s.r;const f=a=>{const c=Math.cos(a),n=Math.sin(a),k=s.r/Math.pow(c**4+n**4,.25);return[c*k,n*k]},p=f(s.a),q=f(s.a+.01*Math.sign(s.sp));s.m.position.set(p[0],-.4+Math.sin(T*1.5+s.r)*.03,p[1]);s.m.rotation.set(0,Math.atan2(q[0]-p[0],q[1]-p[1]),Math.sin(T+s.r)*.03)}
  const j=T*4%190-95;jet.position.set(j,11,-20+j*.35);jet.rotation.y=Math.atan2(1,.35);const a=T*.12;cop.position.set(Math.cos(a)*24,7,Math.sin(a)*24);cop.rotation.y=-a;rot.rotation.y=T*18;bal.forEach((b,i)=>{const a=T*.018+i*3;b.position.set(Math.cos(a)*(27+i*4),7+i*2+Math.sin(T*.4+i)*.4,Math.sin(a)*(29-i*5))})}
// ауа райы
const RN=MOB?500:900,rp=Array.from({length:RN},()=>[Math.random()*50-25,Math.random()*18,Math.random()*50-25,Math.random()*6]),rG=new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(new Float32Array(RN*6),3)),sG=new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(new Float32Array(RN*3),3));
const rain=new THREE.LineSegments(rG,new THREE.LineBasicMaterial({color:0xcfe8ff,transparent:true,opacity:.55})),snow=new THREE.Points(sG,new THREE.PointsMaterial({color:0xffffff,size:.16}));rain.frustumCulled=snow.frustumCulled=false;sc.add(rain,snow);
function weather(dt,T){rain.visible=env.weather=='janbyr';snow.visible=env.weather=='qar';if(!rain.visible&&!snow.visible)return;const a=(rain.visible?rG:sG).attributes.position,q=a.array;rp.forEach((p,i)=>{p[1]-=dt*(rain.visible?17:2);if(p[1]<0)p[1]+=18;const x=p[0]+view.x+(snow.visible?Math.sin(T+p[3])*.5:0),z=p[2]+view.z;if(rain.visible)q.set([x,p[1],z,x+.06,p[1]+.55,z],i*6);else q.set([x,p[1],z],i*3)});a.needsUpdate=true}
function setSeason(s){season=s;const q=SEAS[s];UN.uLeaf.value.set(...q.leaf);UN.uMix.value=q.mix;UN.uSnow.value=s=='qys'?1:0;markAll()}
function resize(){const w=innerWidth,h=innerHeight;rd.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?40:30;cam.updateProjectionMatrix()}addEventListener('resize',resize);resize();
function placeCam(dt){const k=1-Math.exp(-dt*14);for(const i in view)view[i]+=(goal[i]-view[i])*k;const c=Math.cos(view.pitch)*view.dist;cam.position.set(view.x+Math.sin(view.yaw)*c,Math.sin(view.pitch)*view.dist,view.z+Math.cos(view.yaw)*c);cam.lookAt(view.x,.4,view.z);cam.updateMatrixWorld()}
const ray=new THREE.Raycaster(),gp=new THREE.Plane(new THREE.Vector3(0,1,0),0);
function ground(px,py){ray.setFromCamera({x:px/innerWidth*2-1,y:1-py/innerHeight*2},cam);return ray.ray.intersectPlane(gp,new THREE.Vector3())}
const bx=new THREE.Box3();
function pickObj(px,py){ground(px,py);let best=null,bd=1e9;for(const o of objs.values()){const q=batch(o.k).geo.boundingBox,[w,d]=dims(o.t,o.r),s=.08;bx.min.set(o.x-HF+s,0,o.z-HF+s);bx.max.set(o.x-HF+w-s,Math.max(q.max.y*.9,.1),o.z-HF+d-s);const p=ray.ray.intersectBox(bx,V3);if(p){const D=p.distanceTo(cam.position);if(D<bd){bd=D;best=o}}}return best}
// экраннан тыс нысандарды салмау
const frU=new THREE.Frustum(),frM=new THREE.Matrix4(),spH=new THREE.Sphere();let cullK='';
function cull(){const all=rd.shadowMap.needsUpdate,k=all?'':cam.matrixWorld.elements.map(v=>v.toFixed(3)).join()+cam.aspect;if(!all&&k==cullK)return;cullK=k;if(!all)frU.setFromProjectionMatrix(frM.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
  for(const b of B.values()){const m=b.mesh;if(!m||!b.mats)continue;const L=b.mats;if(all){if(b.cut){for(let i=0;i<L.length;i++)m.setMatrixAt(i,L[i]);m.count=L.length;m.instanceMatrix.needsUpdate=true;b.cut=false}continue}
    if(!b.geo.boundingSphere)b.geo.computeBoundingSphere();const q=b.geo.boundingSphere,r=(q.radius+Math.hypot(q.center.x,q.center.z))*1.15;let n=0;for(const M of L){const e=M.elements;spH.center.set(e[12],q.center.y,e[14]);spH.radius=r;if(frU.intersectsSphere(spH))m.setMatrixAt(n++,M)}m.count=n;m.instanceMatrix.needsUpdate=true;b.cut=n<L.length||b.cut}}
let last=0,autoT=0,onFrame=()=>{};
// баяу құрылғыда анықтықты өзі түсіреді
let pr=rd.getPixelRatio(),fN=0,fS=0;const tune=d=>{if(d>250||document.hidden){fN=fS=0;return}fN++;fS+=d;if(fN<90)return;const a=fS/fN;fN=fS=0;if(a>37&&pr>1){pr=Math.max(1,pr-.25);rd.setPixelRatio(pr);resize()}};
function frame(ms){requestAnimationFrame(frame);tune(ms-last);const dt=Math.min(.05,(ms-last)/1000||.016),T=ms/1000;last=ms;
  flushGround(700);if(dirtyK.size){let n=0;for(const k of dirtyK){dirtyK.delete(k);rebuild(k);if(++n>60)break}rd.shadowMap.needsUpdate=true}if(roadsD)scanRoads();
  if(env.auto){autoT+=dt;if(autoT>35){autoT=0;const k=Object.keys(TIMES);env.time=k[(k.indexOf(env.time)+1)%4]}}
  const q=TIMES[env.time],k=1-Math.exp(-dt*1.6),dk=env.weather=='ashyq'?1:.8;cur.s.lerp(tmpC.set(q.s),k);cur.h.lerp(tmpC.set(q.h),k);cur.g.lerp(tmpC.set(q.g),k);cur.w.lerp(tmpC.set(q.w),k);cur.si+=(q.si*dk-cur.si)*k;cur.hi+=(q.hi-cur.hi)*k;cur.n+=(q.n-cur.n)*k;
  sun.color.copy(cur.s);sun.intensity=cur.si;hemi.color.copy(cur.h);hemi.groundColor.copy(cur.g);hemi.intensity=cur.hi;UN.uNight.value=cur.n;seaM.color.copy(cur.w);shal1.material.opacity=shal2.material.opacity=.55-cur.n*.42;sc.background=cur.w;glMat.opacity=cur.n*.75;if(glM)glM.visible=cur.n>.05&&glM.count>0;
  seaTex.offset.set(T*.006,T*.004);
  for(const b of B.values())if(b.an.length&&b.set.size&&b.mats)for(const a of b.an){if(!a.mesh)continue;const s=a.a,g=s.osc?Math.sin(T*s.s*2)*s.osc:T*s.s;Eu.set(s.ax=='x'?g:0,s.ax=='y'?g:0,s.ax=='z'?g:0);M5.makeRotationFromEuler(Eu).setPosition(...s.p);for(let i=0;i<b.mats.length;i++)a.mesh.setMatrixAt(i,M4.multiplyMatrices(b.mats[i],M5));a.mesh.instanceMatrix.needsUpdate=true}
  move(cars,isR,CT,.17,.82,.6,dt,true);move(walk,isP,PT,.41,.85,.55,dt,false);runTrains(dt);sky(T,dt);particles(dt,T);weather(dt,T);placeCam(dt);onFrame(dt,T);cull();rd.render(sc,cam)}
