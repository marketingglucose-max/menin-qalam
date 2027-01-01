'use strict';
// Соңғы өңдеу: тереңдік, фокус бұлдыры, жұмсақ бөлшектер; түнгі шам мен фардың текше көлеңкесі
THREE.ShaderChunk.dithering_fragment+='\n#ifdef DEPA\ngl_FragColor.a=gl_FragCoord.w;\n#endif\n';// мөлдір емес беттер альфаға тереңдікті (1/z) жазады
{const D={DEPA:1};Object.defineProperty(THREE.Material.prototype,'defines',{configurable:true,get(){return this._df||(this.transparent?undefined:D)},set(v){this._df=this.transparent||this.isShaderMaterial?v:{...v,...D}}});
  const gl=rd.getContext(),f=gl.blendFuncSeparate.bind(gl);gl.blendFuncSeparate=(a,b,c,d)=>c==gl.ONE&&d==gl.ONE_MINUS_SRC_ALPHA&&Post.busy?f(a,b,gl.ZERO,gl.ONE):f(a,b,c,d)}
const Post=(()=>{
  let ok=rd.capabilities.isWebGL2&&!!rd.extensions.get('EXT_color_buffer_float'),A=null,B=null,C=null,w=0,h=0,co=0,still=0,lx=0,lz=0;const HT={type:THREE.HalfFloatType,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:false};
  const U={t:{value:null},b:{value:null},px:{value:new THREE.Vector2()},A:{value:0},F:{value:1},k:{value:1}},VS='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',H='varying vec2 v;uniform sampler2D t,b;uniform vec2 px;uniform float A,F,k;float coc(float iw){return clamp(A*(1.-F*iw),-A*1.4,A);}\n';
  const mk=f=>new THREE.ShaderMaterial({uniforms:U,vertexShader:VS,fragmentShader:H+f,depthTest:false,depthWrite:false});
  // жарты өлшем: түс пен бұлдыр шеңберінің радиусы
  const dn=mk('void main(){vec4 s=vec4(0.);float c=9.;for(int i=0;i<4;i++){vec4 q=texture2D(t,v+px*(vec2(mod(float(i),2.),floor(float(i)/2.))-.5));s+=q;float z=coc(q.a);if(abs(z)<abs(c))c=z;}gl_FragColor=vec4(min(s.rgb*.25,vec3(1.6)),c);}'),
    bl=mk('void main(){vec4 c0=texture2D(b,v);vec3 s=c0.rgb;float n=1.;for(int i=1;i<SN;i++){float f=float(i),r=sqrt(f/float(SN)),a=f*2.39996;vec2 o=vec2(cos(a),sin(a))*r;vec4 q=texture2D(b,v+o*px*A*2.);float R=r*A,w=smoothstep(R-1.2,R+.6,q.a>c0.a+.6?min(abs(q.a),abs(c0.a)+.4):abs(q.a));w*=1.+.5*max(0.,dot(q.rgb,vec3(.333))-.8);s+=q.rgb*w;n+=w;}gl_FragColor=vec4(s/n,c0.a);}'.replace(/SN/g,MOB?'14':'30')),
    cp=mk('void main(){vec4 c=texture2D(t,v),q=texture2D(b,v);float m=smoothstep(.45,1.7,max(abs(coc(c.a)),-q.a));gl_FragColor=vec4(mix(c.rgb,q.rgb,m*k),1.);}');
  const qs=new THREE.Scene(),qm=new THREE.Mesh(new THREE.PlaneGeometry(2,2),dn),qc=new THREE.Camera();qm.frustumCulled=false;qs.add(qm);const pass=(m,to)=>{qm.material=m;rd.setRenderTarget(to);rd.render(qs,qc)};
  function size(){const s=rd.getDrawingBufferSize(new THREE.Vector2());if(A&&s.x==w&&s.y==h)return;w=s.x;h=s.y;for(const r of[A,B,C])r&&r.dispose();A=new THREE.WebGLMultisampleRenderTarget(w,h,HT);A.samples=4;const a=w>>1,b=h>>1;B=new THREE.WebGLRenderTarget(a,b,{...HT,depthBuffer:false});C=B.clone()}
  // фокус: жаяуда — кейіпкер, көлікте — көлік, жоғарыдан — экран ортасы
  function focus(dt){const V=new THREE.Vector3(),q=Hero.on?Hero.pos:Drive.on?Drive.c:view;V.set(q.x,q.y||q.gy||0,q.z).sub(cam.position);const f=Math.max(.35,V.dot(cam.getWorldDirection(V3)));const mvd=Math.hypot(q.x-lx,q.z-lz);lx=q.x;lz=q.z;still=mvd>.002?0:still+dt;const fp=Hero.on&&f<.4,u=h/800;
    const a=fp||Qar.cam?0:Hero.on?(still>2.5?5.5:2):Drive.on?1.3:f<9?4:f<26?1.7:1;U.A.value+=(a*u-U.A.value)*Math.min(1,dt*1.6);U.F.value+=((fp?2:f)-U.F.value)*Math.min(1,dt*7)}
  function draw(dt){Lamp.step(dt);if(!ok||env.gfx===0){PU.on.value=0;pM.material.depthTest=true;KU.uKs.value=Kino.st;KU.uHd.value=KU.uRm.value=0;rd.render(sc,cam);Kino.note();rd.autoClear=false;rd.render(ps8,cam);rd.autoClear=true;return}
    const K=Kino.st>1;size();focus(dt);Post.busy=1;if(K)Kino.pre();else{KU.uHd.value=KU.uRm.value=KU.uCp.value.w=0}rd.setRenderTarget(A);rd.render(sc,cam);Kino.note();Kino.mark('Негізгі сурет');Post.busy=0;const out=K?Kino.target(w,h):null;U.t.value=A.texture;U.px.value.set(1/w,1/h);const dof=U.A.value>.5;
    if(dof){pass(dn,B);U.b.value=B.texture;U.A.value/=2;U.px.value.set(1/w,1/h);pass(bl,C);U.A.value*=2;U.b.value=C.texture}else U.b.value=A.texture;U.k.value=dof?1:0;pass(cp,out);
    PU.on.value=1;PU.t.value=A.texture;PU.px.value.set(1/w,1/h);pM.material.depthTest=false;if(pM.count){rd.autoClear=false;rd.render(ps8,cam);rd.autoClear=true}
    if(K){Kino.mark('Фокус пен бөлшек');Kino.post(A)}
    if(!co){co=1;const e=rd.getContext().getError();if(e){ok=false}}}
  return{draw,busy:0,get ok(){return ok&&env.gfx!==0},off(){ok=false},U,dbg(){ok=true;co=1;A=null;draw(.01)}}})();
// ---------- Шам мен фар: бір текше көлеңке картасы, тек жақын нысандар түседі ----------
const Lamp=(()=>{
  const lc=new THREE.Scene(),rt=new THREE.WebGLCubeRenderTarget(MOB?256:512,{type:THREE.HalfFloatType,format:THREE.RGBAFormat,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,generateMipmaps:false}),cc=new THREE.CubeCamera(.015,12,rt);lc.add(cc);
  const LM=new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:{p:LU.uLp},vertexShader:'varying vec3 w;void main(){vec4 q=vec4(position,1.);\n#ifdef USE_INSTANCING\nq=instanceMatrix*q;\n#endif\nq=modelMatrix*q;w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',fragmentShader:'varying vec3 w;uniform vec4 p;void main(){gl_FragColor=vec4(distance(w,p.xyz),0.,0.,1.);}'});
  const M=new Map(),X=new Map();let kx=1e9,kz=1e9,kn=-1,on=0,fr=0;LU.uLs.value=rt.texture;
  const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:glT,color:0xffd9a0,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));glow.visible=false;sc.add(glow);
  function near(x,z,R){for(const m of M.values())m.n=0;const S=new Set(),a=Math.floor(x+HF),b=Math.floor(z+HF),r=Math.ceil(R);for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r&&inb(a+i,b+j)){const o=occ[ix(a+i,b+j)];if(o)S.add(o)}
    for(const id of S){const o=objs.get(id);if(!o||o.h||o.e||o.t.paint)continue;const g=batch(o.k);let m=M.get(o.k);if(!m){m={n:0,L:[]};M.set(o.k,m)}(m.L[m.n]||(m.L[m.n]=new THREE.Matrix4())).copy(matOf(o,M4));m.n++;m.g=g.geo}
    for(const[k,m]of M){if(!m.n){if(m.q)m.q.count=0;if(M.size>160){if(m.q){lc.remove(m.q);m.q.dispose()}M.delete(k)}continue}if(!m.q||m.cap<m.n){if(m.q){lc.remove(m.q);m.q.dispose()}m.cap=m.n+4;m.q=new THREE.InstancedMesh(m.g,LM,m.cap);m.q.frustumCulled=false;lc.add(m.q)}for(let i=0;i<m.n;i++)m.q.setMatrixAt(i,m.L[i]);m.q.count=m.n;m.q.instanceMatrix.needsUpdate=true}}
  // қозғалатын көлеңкелер: сол матрицаларды бөліседі
  function movers(){for(const q of Traf.casters){let m=X.get(q);if(!m){m=new THREE.InstancedMesh(q.geometry,LM,1);m.instanceMatrix=q.instanceMatrix;m.frustumCulled=false;X.set(q,m);lc.add(m)}m.count=q.count}for(const[q,m]of X)if(!q.parent){lc.remove(m);X.delete(q)}}
  function step(dt){let q=null,car=0;const go=env.gfx!==0&&!Hero.room&&cur.n>.28;if(go&&Hero.on){q=Hero.pos;if(q.y>.6||q.y<-3)q=null}else if(go&&Drive.on&&!Drive.isBoat({id:''})&&Drive.c.L&&Drive.c.x!==undefined&&!Drive.c.boat&&!Drive.c.B){q=Drive.c;car=1}
    on+=((q?1:0)-on)*Math.min(1,dt*3);LU.uLc.value.w=on>.02&&q?on:0;glow.visible=false;if(!q)return;const s=Math.sin(q.a),k=Math.cos(q.a),R=car?8:3.6,gy=car?q.gy||0:q.y||0,T=performance.now()/1000,fl=car?1:.94+.06*Math.sin(T*9)*Math.sin(T*5.3);
    if(car)LU.uLp.value.set(q.x+s*(q.L/2+.03),gy+.085,q.z+k*(q.L/2+.03),R);else LU.uLp.value.set(q.x+s*.055-k*.05,gy+.115,q.z+k*.055+s*.05,R);
    const i=on*Math.min(1,cur.n*1.3)*fl;if(car){LU.uLc.value.set(1.5*i,1.42*i,1.22*i,on);LU.uLd.value.set(s*.994,-.1,k*.994,.72)}else{LU.uLc.value.set(.8*i,.5*i,.24*i,on);LU.uLd.value.set(0,0,0,-1);glow.visible=true;glow.position.set(LU.uLp.value.x,LU.uLp.value.y,LU.uLp.value.z);glow.scale.setScalar(.09*fl);glow.material.opacity=on}
    if(gy<-3)return;fr++;if(MOB&&fr&1)return;const p=LU.uLp.value;if(Math.hypot(p.x-kx,p.z-kz)>.5||kn!=objs.size||fr%90==0){kx=p.x;kz=p.z;kn=objs.size;near(kx,kz,Math.min(R,5))}movers();cc.position.set(p.x,p.y,p.z);const xr=rd.shadowMap.needsUpdate;cc.update(rd,lc);rd.shadowMap.needsUpdate=xr}
  return{step,get on(){return on>.02},get car(){return Drive.on&&on>.1},lc}})();
