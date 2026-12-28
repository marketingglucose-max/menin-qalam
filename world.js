'use strict';
// Көрініс, күй, салу/бұзу, көлік пен адамдар
const $=i=>document.getElementById(i),MOB=matchMedia('(pointer:coarse)').matches,HF=N0/2;
const rd=new THREE.WebGLRenderer({canvas:$('cv'),antialias:true,powerPreference:'high-performance'});
rd.setPixelRatio(Math.min(devicePixelRatio||1,MOB?1.75:2));rd.shadowMap.enabled=true;rd.shadowMap.type=THREE.PCFSoftShadowMap;rd.shadowMap.autoUpdate=false;
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,1,700);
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
const seaTex=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,256,256);x.strokeStyle='rgba(150,205,225,.55)';x.lineWidth=3;x.lineCap='round';for(let i=0;i<26;i++){const a=hsh(i,1)*216+4,b=hsh(i,2)*236+10,w=12+hsh(i,3)*20;x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+w/2,b-7,a+w,b);x.stroke()}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(100,100);t.anisotropy=4;return t})();
const seaM=new THREE.MeshBasicMaterial({map:seaTex}),sea=new THREE.Mesh(new THREE.PlaneGeometry(1000,1000),seaM);sea.rotation.x=-Math.PI/2;sea.position.y=-.42;sc.add(sea);
function plate(h,r,y,col,basic){const s=new THREE.Shape();s.moveTo(-h+r,-h);s.lineTo(h-r,-h);s.quadraticCurveTo(h,-h,h,-h+r);s.lineTo(h,h-r);s.quadraticCurveTo(h,h,h-r,h);s.lineTo(-h+r,h);s.quadraticCurveTo(-h,h,-h,h-r);s.lineTo(-h,-h+r);s.quadraticCurveTo(-h,-h,-h+r,-h);
  const m=new THREE.Mesh(new THREE.ShapeGeometry(s,10),new(basic?THREE.MeshBasicMaterial:THREE.MeshLambertMaterial)({color:col,transparent:!!basic,opacity:basic?.55:1}));m.rotation.x=-Math.PI/2;m.position.y=y;m.receiveShadow=!basic;sc.add(m);return m}
// аралшалар
const isles=[];for(let i=0;i<9;i++){const b=new Geo(),a=i/9*TAU+.3,R=60+hsh(i,4)*22,x=Math.cos(a)*R,z=Math.sin(a)*R,s=1.6+hsh(i,5)*2.4;b.leaf(x,-.75,z,s*1.25,0xf0d9a0,.32,0);b.leaf(x,-.5,z,s,0x74c44c,.4);if(i%2)b.leaf(x-.3,.1,z,s*.55,0x9a968e,1.3,0);for(let k=0;k<4;k++)b.at(x+Math.cos(k*1.7)*s*.6,-.15,z+Math.sin(k*1.7)*s*.6,k,q=>k%2?BY.palma.fn(q):pine(q,0,0,1.1),1.2);const m=new THREE.Mesh(b.build(),MAT);sc.add(m);isles.push({m,x,z,r:s*1.3})}
// ---------- Күй ----------
const G0=new Uint8Array(N0*N0),O0=new Uint8Array(N0*N0),occ=new Int32Array(N0*N0),objs=new Map();let nid=1;
const land=new Uint8Array(NC*NC),LAND0=[];for(let z=3;z<7;z++)for(let x=3;x<7;x++)LAND0.push(z*NC+x);
const ix=(x,z)=>z*N0+x,inb=(x,z)=>x>=0&&z>=0&&x<N0&&z<N0&&land[(z>>4)*NC+(x>>4)]>0;
const WM={g:(x,z)=>G0[ix(x,z)],o:(x,z)=>O0[ix(x,z)],in:inb};
const dirtyC=new Set(),dirtyK=new Set();let roadsD=true;
const GMAT=t=>{const m=new THREE.MeshLambertMaterial({map:t});m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <dithering_fragment>',SOFT)};return m};
const chG=new THREE.PlaneGeometry(CH,CH).rotateX(-Math.PI/2);
// ---------- Жер бөліктері: арал кеңейген сайын жағалауы қайта салынады ----------
const shC=document.createElement('canvas');shC.width=shC.height=1024;const shT=new THREE.CanvasTexture(shC),shal=new THREE.Mesh(new THREE.PlaneGeometry(200,200).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:shT,transparent:true,depthWrite:false}));shal.position.y=-.38;sc.add(shal);
const beG=(()=>{const h=10.1,r=2.1,s=new THREE.Shape();s.moveTo(-h+r,-h);s.lineTo(h-r,-h);s.quadraticCurveTo(h,-h,h,-h+r);s.lineTo(h,h-r);s.quadraticCurveTo(h,h,h-r,h);s.lineTo(-h+r,h);s.quadraticCurveTo(-h,h,-h,h-r);s.lineTo(-h,-h+r);s.quadraticCurveTo(-h,-h,-h+r,-h);return new THREE.ShapeGeometry(s,8).rotateX(-Math.PI/2)})();
const beM=new THREE.InstancedMesh(beG,new THREE.MeshLambertMaterial({color:0xf3dca4}),NC*NC),bsM=new THREE.InstancedMesh((()=>{const b=new Geo();b.box(0,-.45,0,19.4,.32,19.4,0xd9bd80);return b.build()})(),MAT,NC*NC);beM.receiveShadow=true;for(const m of[beM,bsM]){m.frustumCulled=false;m.count=0;sc.add(m)}
const ccx=k=>(k%NC)*CH+CH/2-HF,ccz=k=>(k/NC|0)*CH+CH/2-HF;let landExt=32,landB=[-32,32,-32,32];
const ln=k=>[[k%NC>0,-1],[k%NC<NC-1,1],[k>=NC,-NC],[k<NC*(NC-1),NC]].filter(q=>q[0]).map(q=>k+q[1]);
const landEdge=()=>{const s=new Set();land.forEach((v,k)=>{if(v)for(const n of ln(k))if(!land[n])s.add(n)});return[...s]};
const chunks=[];
function setLand(L){const w=new Set(L);let n=0;for(let k=0;k<land.length;k++)land[k]=w.has(k)?1:0;
  const px=w.size<=(MOB?16:36)?1024:w.size<=(MOB?36:64)?768:512;
  for(let k=0;k<land.length;k++){let q=chunks[k];if(!land[k]){if(q){sc.remove(q.m);q.t.dispose();q.m.material.dispose();q.cv.width=q.cv.height=1;chunks[k]=null}continue}
    if(q&&q.px==px)continue;if(q){sc.remove(q.m);q.t.dispose();q.m.material.dispose();q.cv.width=q.cv.height=1}
    const c=document.createElement('canvas');c.width=c.height=px;const t=new THREE.CanvasTexture(c);t.anisotropy=Math.min(8,rd.capabilities.getMaxAnisotropy());const m=new THREE.Mesh(chG,GMAT(t));m.position.set(ccx(k),0,ccz(k));m.receiveShadow=true;sc.add(m);chunks[k]={cv:c,c:c.getContext('2d'),t,m,px};
    const X=(k%NC)*CH,Z=(k/NC|0)*CH;for(let z=Z;z<Z+CH;z++)for(let x=X;x<X+CH;x++)dirtyC.add(ix(x,z))}
  landB=[1e9,-1e9,1e9,-1e9];const x=shC.getContext('2d'),S=1024/200;x.clearRect(0,0,1024,1024);x.lineJoin='round';
  for(const[g,col]of[[5.2,'rgba(159,240,240,.5)'],[3.4,'rgba(200,251,244,.6)']]){x.globalCompositeOperation='source-over';const lay=document.createElement('canvas');lay.width=lay.height=1024;const y=lay.getContext('2d');y.lineJoin='round';y.fillStyle=y.strokeStyle='#fff';y.lineWidth=g*2*S;y.beginPath();land.forEach((v,k)=>{if(v)y.rect((ccx(k)-8+100)*S,(ccz(k)-8+100)*S,16*S,16*S)});y.fill();y.stroke();y.globalCompositeOperation='source-in';y.fillStyle=col;y.fillRect(0,0,1024,1024);x.drawImage(lay,0,0)}shT.needsUpdate=true;
  land.forEach((v,k)=>{if(!v)return;const a=ccx(k),b=ccz(k);landB=[Math.min(landB[0],a-8),Math.max(landB[1],a+8),Math.min(landB[2],b-8),Math.max(landB[3],b+8)];beM.setMatrixAt(n,M4.makeTranslation(a,-.12,b));bsM.setMatrixAt(n++,M4)});for(const m of[beM,bsM]){m.count=n;m.instanceMatrix.needsUpdate=true}
  landExt=Math.max(-landB[0],landB[1],-landB[2],landB[3]);for(const q of isles){q.m.visible=true;land.forEach((v,k)=>{if(v&&Math.abs(q.x-ccx(k))<14+q.r&&Math.abs(q.z-ccz(k))<14+q.r)q.m.visible=false})}
  for(let i=0;i<ships.length;i++)ships[i].r=landExt+8+i%3*3.4;roadsD=true;edgeD=true;rd.shadowMap.needsUpdate=true}
function growLand(L){const old=[];land.forEach((v,k)=>{if(v)old.push(k)});setLand(old.concat(L));for(const k of L){const X=(k%NC)*CH,Z=(k/NC|0)*CH;for(let i=0;i<CH;i++){mark(X+i,Z,2);mark(X+i,Z+CH-1,2);mark(X,Z+i,2);mark(X+CH-1,Z+i,2)}}}
// кеңейту режиміндегі «+» тақталары
let edgeD=true;const edges=[],edT=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='rgba(255,248,230,.5)';x.strokeStyle='#fff';x.lineWidth=9;x.setLineDash([26,17]);x.beginPath();x.rect(12,12,232,232);x.fill();x.stroke();x.setLineDash([]);x.fillStyle='#3f9f35';x.beginPath();x.arc(128,128,50,0,7);x.fill();x.lineWidth=17;x.lineCap='round';x.beginPath();x.moveTo(108,108);x.lineTo(148,148);x.moveTo(148,108);x.lineTo(108,148);x.stroke();return new THREE.CanvasTexture(c)})(),edM=new THREE.MeshBasicMaterial({map:edT,transparent:true,depthWrite:false}),edG=new THREE.PlaneGeometry(15,15).rotateX(-Math.PI/2);
function showEdges(on){if(on&&edgeD){edgeD=false;edges.splice(0).forEach(m=>sc.remove(m));for(const k of landEdge()){const m=new THREE.Mesh(edG,edM);m.position.set(ccx(k),.06,ccz(k));m.k=k;sc.add(m);edges.push(m)}}for(const m of edges)m.visible=on}
const mark=(x,z,r=2)=>{for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++)if(inb(x+a,z+b))dirtyC.add(ix(x+a,z+b))};
const markAll=()=>{land.forEach((v,k)=>{if(v){const X=(k%NC)*CH,Z=(k/NC|0)*CH;for(let z=Z;z<Z+CH;z++)for(let x=X;x<X+CH;x++)dirtyC.add(ix(x,z))}})};
function flushGround(max){const up=new Set();for(const i of dirtyC){if(max--<=0)break;dirtyC.delete(i);const x=i%N0,z=i/N0|0,k=(z>>4)*NC+(x>>4),q=chunks[k];if(!q)continue;const s=q.px/(CS*CH);q.c.setTransform(s,0,0,s,(x&15)*CS*s,(z&15)*CS*s);paintCell(q.c,WM,x,z);up.add(k)}up.forEach(k=>{chunks[k].t.needsUpdate=true})}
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
function rebuild(k){const b=B.get(k);if(!b)return;const n=b.set.size;b.mesh=inst(b.mesh,b.geo,n);b.mesh.count=n;b.mats=[];let i=0;for(const o of b.set){const m=matOf(o);if(o.h)m.scale(V3.set(0,0,0));b.mats.push(m);b.mesh.setMatrixAt(i++,m)}b.mesh.instanceMatrix.needsUpdate=true;for(const q of b.an){q.mesh=inst(q.mesh,q.geo,n,MAT,false);q.mesh.count=n}}
function link(o){o.k=keyOf(o);batch(o.k).set.add(o);dirtyK.add(o.k)}
function unlink(o){const b=B.get(o.k);if(b){b.set.delete(o);dirtyK.add(o.k)}}
const relinkF=o=>{if(!o.t.fence)return;for(const[a,b]of[[0,1],[1,0],[0,-1],[-1,0]]){const X=o.x+a,Z=o.z+b;if(!inb(X,Z))continue;const q=objs.get(occ[ix(X,Z)]);if(q&&q.t.fence&&keyOf(q)!=q.k){unlink(q);link(q)}}};
const cells=(t,x,z,r,f)=>{const[w,d]=dims(t,r);for(let a=0;a<w;a++)for(let b=0;b<d;b++)if(f(x+a,z+b)===false)return false;return true};
function can(t,x,z,r,ig){return cells(t,x,z,r,(X,Z)=>{if(!inb(X,Z))return false;const i=ix(X,Z);if(occ[i]&&occ[i]!=ig)return false;if(t.on=='any')return;if(O0[i])return !!t.drive&&isRoad(O0[i])?undefined:false;if((t.on=='water')!=(G0[i]==1))return false})}
let emit=null;
function add(t,x,z,r=0,v=0){const o={id:nid++,t,x,z,r:r&3,v};objs.set(o.id,o);cells(t,x,z,o.r,(X,Z)=>{occ[ix(X,Z)]=o.id});link(o);relinkF(o);emit=null;return o}
function rem(o){const fi=FX.findIndex(f=>f.o===o&&!f.del);if(fi>=0){sc.remove(FX[fi].g);FX.splice(fi,1)}objs.delete(o.id);cells(o.t,o.x,o.z,o.r,(X,Z)=>{occ[ix(X,Z)]=0});unlink(o);relinkF(o);emit=null}
function setO(x,z,v){const i=ix(x,z),ob=objs.get(occ[i]);if(ob&&ob.t.on!='any')return false;const c=O0[i];if(v&&(isRail(v)&&isRoad(c)||isRoad(v)&&isRail(c)))v=6;if(c==v)return false;O0[i]=v;mark(x,z);roadsD=true;return true}
function setG(x,z,v){const i=ix(x,z),ob=objs.get(occ[i]);if(G0[i]==v)return false;if(ob&&ob.t.on!='any'&&(v==1)!=(G0[i]==1))return false;G0[i]=v;mark(x,z);roadsD=true;return true}
// сақтау пішімі
const gIx=ix,gCan=can,gAdd=add; // дайын қала құрастырғышқа
const rle=a=>{let s='',i=0;while(i<a.length){let n=1;while(a[i+n]==a[i]&&n<4096)n++;s+=a[i].toString(36)+(n>1?n:'')+'.';i+=n}return s};
const unrle=(s,a)=>{let i=0;a.fill(0);for(const p of s.split('.')){if(!p)continue;const v=parseInt(p[0],36)||0,n=+p.slice(1)||1;for(let k=0;k<n&&i<a.length;k++)a[i++]=v}};
const ser=()=>({v:2,n:$('cname').value,l:[...land].join(''),g:rle(G0),o:rle(O0),b:[...objs.values()].map(o=>[o.t.id,o.x,o.z,o.r,o.v]),c:Traf.save()});
function load(d){const g=new Uint8Array(N0*N0),o=new Uint8Array(N0*N0),D=d.v==2?0:48;
  // 1-нұсқадағы қала 64×64 болатын: жаңа картаның ортасына көшіреміз
  if(D)for(const[s,a]of[[d.g,g],[d.o,o]]){const q=new Uint8Array(4096);unrle(s||'',q);for(let i=0;i<4096;i++)a[((i>>6)+D)*N0+(i&63)+D]=q[i]}else{unrle(d.g||'',g);unrle(d.o||'',o)}
  const L=[];if(!D&&typeof d.l=='string')for(let k=0;k<land.length;k++)if(d.l[k]=='1')L.push(k);const LL=L.length?L:LAND0;if(LL.length!=land.reduce((a,v)=>a+v,0)||LL.some(k=>!land[k])){const was=land.slice();setLand(LL);land.forEach((v,k)=>{if(v!=was[k])for(const n of[k,...ln(k)])if(land[n]){const X=(n%NC)*CH,Z=(n/NC|0)*CH;for(let z=Z;z<Z+CH;z++)for(let x=X;x<X+CH;x++)dirtyC.add(ix(x,z))}})}
  for(let i=0;i<g.length;i++){if(g[i]>=BASES.length)g[i]=0;if(o[i]>=OVERS.length)o[i]=0;if(g[i]!=G0[i]||o[i]!=O0[i]){G0[i]=g[i];O0[i]=o[i];mark(i%N0,i/N0|0)}}FX.splice(0).forEach(f=>sc.remove(f.g));
  for(const b of B.values()){b.set.clear()}for(const k of B.keys())dirtyK.add(k);objs.clear();occ.fill(0);for(const q of d.b||[]){const t=BY[q[0]],x=(q[1]|0)+D,z=(q[2]|0)+D,r=q[3]&3;if(t&&cells(t,x,z,r,(X,Z)=>inb(X,Z)&&!occ[ix(X,Z)]))add(t,x,z,r,q[4]|0)}
  if(d.n)$('cname').value=String(d.n).slice(0,22);roadsD=true;emit=null;Traf.restore(d.c||[])}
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
const isR=(x,z)=>inb(x,z)&&isRoad(O0[ix(x,z)]),isT=(x,z)=>inb(x,z)&&isRail(O0[ix(x,z)]),isP=(x,z)=>{if(!inb(x,z))return false;const i=ix(x,z);if(O0[i])return O0[i]!=5;const g=G0[i];return g>2&&g<8&&!occ[i]||g==12&&!occ[i]||g==15&&!occ[i]};
const bez=(a,din,dout,l,t)=>{const c=[a.x+.5-HF,a.z+.5-HF],rx=d=>-DZ[d]*l,rz=d=>DX[d]*l,p=[c[0]-DX[din]*.5+rx(din),c[1]-DZ[din]*.5+rz(din)],q=[c[0]+DX[dout]*.5+rx(dout),c[1]+DZ[dout]*.5+rz(dout)];
  const m=din==dout?[(p[0]+q[0])/2,(p[1]+q[1])/2]:(din+2)%4==dout?[c[0]+DX[din]*.6,c[1]+DZ[din]*.6]:[c[0]+rx(din)+rx(dout),c[1]+rz(din)+rz(dout)],u=1-t;
  return[u*u*p[0]+2*u*t*m[0]+t*t*q[0],u*u*p[1]+2*u*t*m[1]+t*t*q[1],Math.atan2(u*(m[0]-p[0])+t*(q[0]-m[0]),u*(m[1]-p[1])+t*(q[1]-m[1]))]};
const pickDir=(f,x,z,din,str)=>{const o=[];for(const d of[din,(din+1)%4,(din+3)%4])if(f(x+DX[d],z+DZ[d]))o.push(d);if(!o.length)return f(x+DX[(din+2)%4],z+DZ[(din+2)%4])?(din+2)%4:-1;return o[0]==din&&Math.random()<str?din:o[Math.random()*o.length|0]};
function scanRoads(){roadsD=false;const br=[];for(let i=0;i<N0*N0;i++){const x=i%N0,z=i/N0|0;if(G0[i]==1&&O0[i])for(let d=0;d<4;d++){const X=x+DX[d],Z=z+DZ[d];if(!(inb(X,Z)&&O0[ix(X,Z)]))br.push([x,z,d])}}
  if(br.length){brM=inst(brM,brG,br.length);br.forEach(([x,z,d],i)=>{M4.makeRotationY([Math.PI,Math.PI/2,0,-Math.PI/2][d]).setPosition(x+.5-HF,0,z+.5-HF);brM.setMatrixAt(i,M4)});brM.instanceMatrix.needsUpdate=true}if(brM)brM.count=br.length;rd.shadowMap.needsUpdate=true;}
// теңіздегі кемелер мен әуедегілер
const one=(f,s=1)=>{const m=new THREE.Mesh(gOf(f),MAT);m.scale.setScalar(s);sc.add(m);return m};
const ships=[['ship',0,1.7],['cruise',0,1.9],['yacht',0x3f8fd8,1.4],['sail',0,1.5],['fish',0x2f9e8f,1.4],['sail',0,1.5]].map(([k,c,s],i)=>({m:one(b=>boat(b,c||0xffffff,k),s),a:i*1.05,r:40+i%3*3.4,sp:(i%2?1:-1)*(.5+i%3*.15)}));
const jet=one(b=>plane(b,0xe0483e),1.5),cop=one(b=>heli(b,0xf5bd2e),1),rot=new THREE.Mesh(gOf(rotor),MAT),bal=[0,3].map(v=>one(b=>BY.aeroshar.fn(b,pal(BY.aeroshar,v)),.9));rot.position.y=.5;cop.add(rot);
function sky(T,dt){for(const s of ships){s.a+=s.sp*dt/s.r;const f=a=>{const c=Math.cos(a),n=Math.sin(a),k=s.r/Math.pow(c**4+n**4,.25);return[c*k,n*k]},p=f(s.a),q=f(s.a+.01*Math.sign(s.sp));s.m.position.set(p[0],-.4+Math.sin(T*1.5+s.r)*.03,p[1]);s.m.rotation.set(0,Math.atan2(q[0]-p[0],q[1]-p[1]),Math.sin(T+s.r)*.03)}
  const j=T*4%190-95;jet.position.set(j,11,-20+j*.35);jet.rotation.y=Math.atan2(1,.35);const a=T*.12;cop.position.set(Math.cos(a)*24,7,Math.sin(a)*24);cop.rotation.y=-a;rot.rotation.y=T*18;bal.forEach((b,i)=>{const a=T*.018+i*3;b.position.set(Math.cos(a)*(27+i*4),7+i*2+Math.sin(T*.4+i)*.4,Math.sin(a)*(29-i*5))})}
// ауа райы
const RN=MOB?500:900,rp=Array.from({length:RN},()=>[Math.random()*50-25,Math.random()*18,Math.random()*50-25,Math.random()*6]),rG=new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(new Float32Array(RN*6),3)),sG=new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(new Float32Array(RN*3),3));
const rain=new THREE.LineSegments(rG,new THREE.LineBasicMaterial({color:0xcfe8ff,transparent:true,opacity:.55})),snow=new THREE.Points(sG,new THREE.PointsMaterial({color:0xffffff,size:.16}));rain.frustumCulled=snow.frustumCulled=false;sc.add(rain,snow);
function weather(dt,T){rain.visible=env.weather=='janbyr';snow.visible=env.weather=='qar';if(!rain.visible&&!snow.visible)return;const a=(rain.visible?rG:sG).attributes.position,q=a.array;rp.forEach((p,i)=>{p[1]-=dt*(rain.visible?17:2);if(p[1]<0)p[1]+=18;const x=p[0]+view.x+(snow.visible?Math.sin(T+p[3])*.5:0),z=p[2]+view.z;if(rain.visible)q.set([x,p[1],z,x+.06,p[1]+.55,z],i*6);else q.set([x,p[1],z],i*3)});a.needsUpdate=true}
function setSeason(s){season=s;const q=SEAS[s];UN.uLeaf.value.set(...q.leaf);UN.uMix.value=q.mix;UN.uSnow.value=s=='qys'?1:0;markAll()}
function resize(){const w=innerWidth,h=innerHeight;rd.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?40:30;cam.updateProjectionMatrix()}addEventListener('resize',resize);resize();
const sunC={x:0,z:0};function sunFollow(){const x=Math.round(view.x/16)*16,z=Math.round(view.z/16)*16;if(x==sunC.x&&z==sunC.z)return;sunC.x=x;sunC.z=z;sun.position.set(x-30,52,z+26);sun.target.position.set(x,0,z);sun.target.updateMatrixWorld();rd.shadowMap.needsUpdate=true}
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
// ---------- Салу мен бұзу анимациясы ----------
const FX=[],scafM=new THREE.LineBasicMaterial({color:0xf2a51a}),scafG=(()=>{const p=[];for(const y of[0,.34,.67,1])p.push(-.5,y,-.5,.5,y,-.5,.5,y,-.5,.5,y,.5,.5,y,.5,-.5,y,.5,-.5,y,.5,-.5,y,-.5);for(const a of[-.5,0,.5])for(const b of[-.5,.5])p.push(a,0,b,a,1,b,b,0,a,b,1,a);for(const s of[-.5,.5])for(let i=0;i<3;i++)p.push(-.5,i*.335,s,.5,(i+1)*.335,s,s,i*.335,.5,s,(i+1)*.335,-.5);return new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(p,3))})();
function fxAdd(o,del){if(FX.length>40)return false;const b=batch(o.k),g=new THREE.Group(),i=new THREE.Group(),m=new THREE.Mesh(b.geo,MAT);i.add(m);for(const q of b.an){const n=new THREE.Mesh(q.geo,MAT);n.position.set(...q.a.p);i.add(n)}g.add(i);matOf(o).decompose(i.position,i.quaternion,i.scale);const[w,d]=dims(o.t,o.r),H=Math.max(.3,b.geo.boundingBox.max.y),big=w*d>1&&!o.t.paint;
  let s=null;if(big&&!del){s=new THREE.LineSegments(scafG,scafM);s.position.set(o.x+w/2-HF,0,o.z+d/2-HF);s.scale.set(w*.96,.01,d*.96);g.add(s)}sc.add(g);FX.push({o,g,i,s,H,del,w,d,t:0,T:del?.5:big?.7+Math.min(.7,w*d*.05):.3,sc:i.scale.x,px:i.position.x});return true}
function grow(o){if(o.t.fence)return;if(fxAdd(o)){o.h=1;dirtyK.add(o.k)}}
function fxStep(dt){for(let i=FX.length-1;i>=0;i--){const f=FX[i],o=f.o;f.t+=dt;const u=Math.min(1,f.t/f.T);let y;if(f.del){y=1-u*u;f.i.position.x=f.px+Math.sin(f.t*70)*.03*(1-u);f.i.scale.set(f.sc*(1+u*.08),Math.max(.001,f.sc*y),f.sc*(1+u*.08))}else{const e=1-Math.pow(1-u,3);y=f.s?e:e*(1+Math.sin(u*Math.PI)*.25);f.i.scale.set(f.sc,Math.max(.001,f.sc*y),f.sc);if(f.s){const k=Math.min(1,u*2.4);f.s.scale.y=Math.max(.01,k*f.H*(u>.85?(1-u)/.15:1));if(Math.random()<dt*7)snd(900+Math.random()*500,.03)}}
    if(Math.random()<dt*(f.del?26:9)*Math.min(3,f.w*f.d))puff(o.x-HF+Math.random()*f.w,f.del?.1:y*f.H*.8,o.z-HF+Math.random()*f.d,(Math.random()-.5)*.8,.3,(Math.random()-.5)*.8,.6,.06,f.del?0xd8cfc0:0xf4e6c8,0,.1);
    if(u>=1){sc.remove(f.g);FX.splice(i,1);if(!f.del){o.h=0;if(objs.has(o.id))dirtyK.add(o.k)}}}}
let last=0,autoT=0,onFrame=()=>{};
// баяу құрылғыда анықтықты өзі түсіреді
let pr=rd.getPixelRatio(),fN=0,fS=0;const tune=d=>{if(d>250||document.hidden){fN=fS=0;return}fN++;fS+=d;if(fN<90)return;const a=fS/fN;fN=fS=0;if(a>37&&pr>1){pr=Math.max(1,pr-.25);rd.setPixelRatio(pr);resize()}};
function frame(ms){requestAnimationFrame(frame);tune(ms-last);const dt=Math.min(.05,(ms-last)/1000||.016),T=ms/1000;last=ms;
  flushGround(700);if(dirtyK.size){let n=0;for(const k of dirtyK){dirtyK.delete(k);rebuild(k);if(++n>60)break}rd.shadowMap.needsUpdate=true}if(roadsD){scanRoads();Traf.scan()}fxStep(dt);
  if(env.auto){autoT+=dt;if(autoT>35){autoT=0;const k=Object.keys(TIMES);env.time=k[(k.indexOf(env.time)+1)%4];dayUI()}}
  const q=TIMES[env.time],k=1-Math.exp(-dt*1.6),dk=env.weather=='ashyq'?1:.8;cur.s.lerp(tmpC.set(q.s),k);cur.h.lerp(tmpC.set(q.h),k);cur.g.lerp(tmpC.set(q.g),k);cur.w.lerp(tmpC.set(q.w),k);cur.si+=(q.si*dk-cur.si)*k;cur.hi+=(q.hi-cur.hi)*k;cur.n+=(q.n-cur.n)*k;
  sun.color.copy(cur.s);sun.intensity=cur.si;hemi.color.copy(cur.h);hemi.groundColor.copy(cur.g);hemi.intensity=cur.hi;UN.uNight.value=cur.n;seaM.color.copy(cur.w);shal.material.opacity=1-cur.n*.76;sc.background=cur.w;glMat.opacity=cur.n*.75;if(glM)glM.visible=cur.n>.05&&glM.count>0;
  seaTex.offset.set(T*.006,T*.004);
  for(const b of B.values())if(b.an.length&&b.set.size&&b.mats)for(const a of b.an){if(!a.mesh)continue;const s=a.a,g=s.osc?Math.sin(T*s.s*2)*s.osc:T*s.s;Eu.set(s.ax=='x'?g:0,s.ax=='y'?g:0,s.ax=='z'?g:0);M5.makeRotationFromEuler(Eu).setPosition(...s.p);for(let i=0;i<b.mats.length;i++)a.mesh.setMatrixAt(i,M4.multiplyMatrices(b.mats[i],M5));a.mesh.instanceMatrix.needsUpdate=true}
  Traf.step(dt);sky(T,dt);particles(dt,T);weather(dt,T);placeCam(dt);sunFollow();onFrame(dt,T);cull();rd.render(sc,cam)}
