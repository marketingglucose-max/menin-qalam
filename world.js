'use strict';
// Көрініс, күй, салу/бұзу, көлік пен адамдар
const $=i=>document.getElementById(i),MOB=matchMedia('(pointer:coarse)').matches,HF=N0/2;if(MOB)Geo.q=.5; // телефонда жапырақ саны азырақ

const rd=new THREE.WebGLRenderer({canvas:$('cv'),antialias:true,powerPreference:'high-performance'});
rd.debug.checkShaderErrors=location.hostname=='localhost';rd.setPixelRatio(Math.min(devicePixelRatio||1,1.5));rd.shadowMap.enabled=true;rd.shadowMap.type=THREE.PCFSoftShadowMap;rd.shadowMap.autoUpdate=false;
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,1,1500);
const view={x:0,y:0,z:0,yaw:.45,pitch:.29,dist:38},goal={...view};
const UN={uNight:{value:0},uLeaf:{value:new THREE.Vector3(1,1,1)},uMix:{value:0},uSnow:{value:0},uAut:{value:0},uHor:{value:new THREE.Color(0xcfdfe8)},uZen:{value:new THREE.Color(0x5a8fc4)},uSun:{value:new THREE.Vector3(-.46,.8,.4).normalize()},uDay:{value:1}};
// шам мен фардың ортақ жарығы: uLp орны мен қашықтығы, uLc түсі, uLd бағыты мен конусы, uLs текше көлеңке
const LU={uLp:{value:new THREE.Vector4(0,0,0,1)},uLc:{value:new THREE.Vector4(0,0,0,0)},uLd:{value:new THREE.Vector4(0,0,0,-1)},uLs:{value:null},...KU};
const LGL=KG+`uniform vec4 uLp,uLc,uLd;uniform samplerCube uLs;
vec3 lampL(vec3 p,vec3 n){vec3 L=uLp.xyz-p;float d=length(L);if(uLc.w<.01||d>uLp.w)return vec3(0.);L/=d;float a=1.-d/uLp.w;a=a*a/(.3+d*(uLd.w<-.5?1.1:.35)+d*d*(uLd.w<-.5?.5:.02));float nl=dot(n,L);nl=max(nl*.9+.1,0.);if(uLd.w>-.5){nl=mix(nl,1.,.25*step(0.,nl));a*=smoothstep(uLd.w,uLd.w+.2,dot(-L,uLd.xyz));}
 if(a*nl<.002)return vec3(0.);vec3 u=normalize(cross(L,abs(L.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.))),v=cross(L,u);float bs=.012+d*.022,bk=0.,bn=0.,rt=fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5)*6.28;
 for(int i=0;i<5;i++){float t=rt+float(i)*1.2566;float q=textureCube(uLs,-L+(u*cos(t)+v*sin(t))*.022).r;if(q>0.&&q<d-bs){bk+=q;bn+=1.;}}
 if(bn<.5)return uLc.rgb*a*nl;bk/=bn;float r=clamp((d-bk)/bk*.02,.003,.06),s=0.;for(int i=0;i<LN;i++){float t=rt+float(i)*2.4,k=sqrt((float(i)+.5)/float(LN))*r;float q=textureCube(uLs,-L+(u*cos(t)+v*sin(t))*k).r;s+=q>0.&&q<d-bs?0.:1.;}
 return uLc.rgb*a*nl*s/float(LN);}
`.replace(/LN/g,MOB?'6':'12');
const SOFT='#include <dithering_fragment>\nif(uHd<.5){vec3 g=max(gl_FragColor.rgb,0.);float pk=max(g.r,max(g.g,g.b));if(pk>.9)g*=(.9+.1*(1.-exp((.9-pk)*4.)))/pk;g=mix(g,g*g*(3.-2.*g),.32);g=max(vec3(0.),mix(vec3(dot(g,vec3(.3,.59,.11))),g,.97));g=mix(g,vec3(1.)-.26*exp(-(g-.74)/.26),step(.74,g));gl_FragColor.rgb=g;}';
// fx: 0 қарапайым, 1..1.4 шыны, 2 жапырақ, 3 шам, 4 жылтыр бояу, 5–6.4 жүріп келе жатқан аяқ-қол, 8 қабырға
const FNOISE='float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}\nfloat ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}\n';
function mkMat(u,o={},def){const m=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide,...o});if(def)m.defines=def;m.extensions={derivatives:true};
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u,LU);
    s.vertexShader='attribute float fx;varying float vFx,vUp;varying vec3 vN,vW;\n#ifdef BUILD\nattribute float iH;varying float vH,vL;\n#endif\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
vFx=fx;vUp=normal.y;mat4 wM=modelMatrix;
#ifdef USE_INSTANCING
wM=modelMatrix*instanceMatrix;
#endif
if(fx>4.5&&fx<6.9){float pv=fract(fx)>.2?.19:.112,a=sin((wM[3].x+wM[3].z)*30.)*(fract(fx)>.2?.42:.52)*(fx<5.7?1.:-1.),y=transformed.y-pv,z=transformed.z;transformed.y=pv+y*cos(a)-z*sin(a);transformed.z=y*sin(a)+z*cos(a);}
#ifdef BUILD
vH=iH;vL=transformed.y;
#endif
vN=mat3(wM)*normal;vW=(wM*vec4(transformed,1.)).xyz;`);
    s.fragmentShader='varying float vFx,vUp;varying vec3 vN,vW;uniform float uNight,uMix,uSnow,uDay,uAut;uniform vec3 uLeaf,uHor,uZen,uSun;\n#ifdef BUILD\nvarying float vH,vL;\n#endif\n'+LGL+FNOISE+KMT+s.fragmentShader
      .replace('#include <color_fragment>',`#include <color_fragment>
#ifdef BUILD
if(vL>vH)discard;
#endif
vec3 cP=-vec3(dot(viewMatrix[0].xyz,viewMatrix[3].xyz),dot(viewMatrix[1].xyz,viewMatrix[3].xyz),dot(viewMatrix[2].xyz,viewMatrix[3].xyz)),dN=normalize(vN),vd=normalize(cP-vW);if(dot(dN,vd)<0.)dN=-dN;float far=min(1.,26./distance(cP,vW));
{vec3 c=diffuseColor.rgb;float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),l=dot(c,vec3(.3,.59,.11));if(vFx<2.5||vFx>3.5)c=mix(vec3(l),c,1.-.54*smoothstep(.18,.72,mx-mn));
if(vFx>1.5&&vFx<2.5){c*=vec3(.86,.84,.72)*(1.+(ns(vW*42.)-.5)*.75*far);c=mix(c,uLeaf*(l*.95+.18),uMix);}
float wal=step(7.5,vFx)*step(vFx,8.5)*step(abs(dN.y),.5);
if(vFx>.25&&vFx<.35&&c.g>c.r*.98)c=mix(c,vec3(1.18,.96,.5)*l*1.02,uAut);

#ifdef ROOM
if(vFx<.5||vFx>4.5)c*=1.+(ns(vW*31.)-.5)*.045;
#else
if(vFx<.5||vFx>4.5){float n=ns(vW*9.);c*=1.+(n-.5)*.15*far;}
#endif

if(wal>.5){vec2 t=normalize(vec2(dN.z,-dN.x)+1e-5);float U=dot(vW.xz,t),V=vW.y;c*=.93+.13*ns(vec3(U*2.3,V*.8,dN.x*3.));c*=1.-.13*smoothstep(.45,.95,ns(vec3(U*11.,V*.9,1.)));
 if(c.r>c.b*1.55&&c.r<.86){vec2 q=vec2(U/.085,V/.034);q.x+=step(1.,mod(q.y,2.))*.5;vec2 f=abs(fract(q)-.5),w=fwidth(q);float m=max(smoothstep(.5-.09-w.x,.5,f.x),smoothstep(.5-.13-w.y,.5,f.y))*clamp(1.3-max(w.x,w.y)*1.6,0.,1.);c=mix(c*(.88+.24*h3(vec3(floor(q),2.))),vec3(.72,.69,.63),m*.6);hg_=-m*.0022+h3(vec3(floor(q),4.))*.0008;}
 else{hg_=ns(vec3(U*38.,V*38.,3.))*.0009;vec2 q=vec2(U/.42,V/.21),f=abs(fract(q)-.5),w=fwidth(q);c*=1.-.1*max(smoothstep(.485-w.x,.5,f.x),smoothstep(.475-w.y,.5,f.y))*clamp(1.-max(w.x,w.y)*2.,0.,1.);}}
if(vFx<.5||wal>.5)c*=mix(mix(.72,1.,smoothstep(0.,.32,vW.y)),1.,step(.5,abs(dN.y)));
c=mix(c,vec3(.93,.95,.97),uSnow*smoothstep(.35,.75,dN.y)*(1.-step(2.5,vFx)*step(vFx,4.5))*.9);
#ifdef BUILD
float raw=smoothstep(vH-.55,vH-.15,vL)*step(vFx,8.5);c=mix(c,vec3(.6,.59,.56)*(.9+.2*ns(vW*6.)),raw);if(vFx>.5&&vFx<1.5)c=vec3(.13,.13,.14);
#endif
diffuseColor.rgb=c;}`)
      .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
#ifndef BUILD
if(vFx>8.6&&vFx<9.4)totalEmissiveRadiance+=diffuseColor.rgb*(dN.y<-.5?.42:.24);if(vFx>2.5&&vFx<3.5)totalEmissiveRadiance+=diffuseColor.rgb*(.18+uNight*.8);else if(vFx>.5&&vFx<1.29)totalEmissiveRadiance+=vec3(1.,.72,.36)*uNight*.8;if(uHd>.5&&vFx>2.5&&vFx<3.5)totalEmissiveRadiance+=diffuseColor.rgb*uNight*2.3;
#endif`)
      .replace('#include <fog_fragment>',`
gl_FragColor.rgb+=diffuseColor.rgb*(lampL(vW,dN)+strL(vW,dN));
if(uKs>1.5&&uMir<.5&&hg_!=0.&&far>.3){vec3 b=bumpN(dN,vW,hg_*1.5);gl_FragColor.rgb+=diffuseColor.rgb*uSu*(max(dot(b,uSun),0.)-max(dot(dN,uSun),0.))*getShadowMask()*min(1.,far*1.4);gl_FragColor.rgb*=1.+(dot(b,vec3(0.,1.,0.))-dN.y)*.35;}
if(uWet>.01&&uKs>2.5&&(vFx<.5||vFx>7.5))gl_FragColor.rgb*=1.-.22*uWet*smoothstep(.1,.8,dN.y+.35);
#ifndef BUILD
if(vFx>.5&&vFx<1.5||vFx>3.5&&vFx<4.5){vec3 r=reflect(-vd,dN),sk=mix(uHor,uZen,clamp(r.y*1.5,0.,1.));sk=mix(sk,mix(uHor*.42,uZen*.8,.5),1.-smoothstep(-.1,.12,r.y-.1*ns(vec3(r.xz*7.,1.))));if(vFx>3.5||vFx>1.32){float gy=1.-smoothstep(-.05,.07,r.y-.09*ns(vec3(r.xz*5.,1.)));sk=mix(sk,vec3(.2,.195,.185)*(.12+.88*uDay),gy);}if(uCp.w>.5&&uMir<.5&&distance(vW,uCp.xyz)<1.1){vec3 cu=min(textureCube(uCub,r).rgb,vec3(5.));sk=mix(sk,cu,.88);}float F=pow(1.-max(dot(dN,vd),0.),4.),sp=pow(max(dot(r,uSun),0.),70.)*uDay;

 if(vFx<1.29&&uKs>1.5&&uMir<.5&&abs(dN.y)<.5&&vW.y>.02&&uCp.w*step(distance(vW,uCp.xyz),.35)<.5){vec2 t=normalize(vec2(dN.z,-dN.x)+1e-5),sz=vFx>1.22?vec2(.19,.2):vec2(.3,.27),q=vec2(dot(vW.xz,t),vW.y)/sz,id=floor(q);winP(id);float lit=uNight*(uKs>3.5?wL_:1.);vec3 ry=vec3(dot(-vd.xz,t),-vd.y,dot(-vd,-dN));
  vec3 g=mix(vec3(.16,.13,.10)*(uNight*wL_*wC_*(uHd>.5?4.6:3.)+uDay*.55)+vec3(.018,.026,.04)*uNight,room(q,sz,ry,id,uKs>3.5?lit:lit*.5,uDay),smoothstep(.12,.4,far));if(uHd>.5)g*=1.+uNight*wL_*.9;g=mix(g,sk,(.16+.72*F)*(1.-.45*lit*wL_))+sp*.8;
  if(vFx>1.22){vec2 w=fwidth(q),f=abs(fract(q)-.5);float m=max(smoothstep(.455-w.x,.5,f.x),smoothstep(.44-w.y,.5,f.y))*clamp(1.25-max(w.x,w.y),0.,1.);g=mix(g,vec3(.62,.66,.69)*(.06+.88*uDay)*(.6+.5*max(dot(dN,uSun),0.)),m*.8);}gl_FragColor.rgb=g+diffuseColor.rgb*strL(vW,dN)*.25;}
 else if(vFx<1.5){float lit=uNight*step(vFx,1.29),in1=.75+.5*ns(vec3(vW.x*9.,vW.y*13.,vW.z*9.));vec3 g=mix(vec3(.075,.105,.13),diffuseColor.rgb*.42,.45)*in1*(.35+.65*uDay);g=mix(g,sk,.3+.62*F)+sp*.8;if(vFx>1.22&&vFx<1.29){vec2 t=normalize(vec2(dN.z,-dN.x)+1e-5),q=vec2(dot(vW.xz,t)/.19,vW.y/.2),w=fwidth(q),f=abs(fract(q)-.5);float pn=h3(vec3(floor(q),3.));g*=.82+.36*pn;lit*=step(.42,pn)*1.25;float m=max(smoothstep(.455-w.x,.5,f.x),smoothstep(.44-w.y,.5,f.y))*clamp(1.25-max(w.x,w.y),0.,1.);g=mix(g,vec3(.62,.66,.69)*(.12+.88*uDay)*(.6+.5*max(dot(dN,uSun),0.)),m*.75);}
  gl_FragColor.rgb=mix(g,gl_FragColor.rgb*(.7+.5*ns(vW*8.)),lit);}
 else gl_FragColor.rgb=gl_FragColor.rgb*.94+sk*(.07+.5*F)+sp*.75;}
#endif
#include <fog_fragment>`).replace('#include <dithering_fragment>',SOFT)};return m}
const MAT=mkMat(UN),BMAT=mkMat(UN,{},{BUILD:1});
const sun=new THREE.DirectionalLight(0xffffff,1),hemi=new THREE.HemisphereLight(0xffffff,0xffffff,1);sc.add(sun,sun.target,hemi);
sun.position.set(-34,44,28);sun.castShadow=true;{const c=sun.shadow.camera,s=MOB?2048:4096;c.left=c.bottom=-48;c.right=c.top=48;c.near=1;c.far=130;sun.shadow.mapSize.set(s,s);sun.shadow.bias=-.0006;sun.shadow.normalBias=.03}
const TIMES={tan:{s:0xffc79a,si:.8,h:0xd9d3dc,g:0x8c8478,hi:.5,n:.2,z:0x7f9fc0,w:0xf0cdb0},kun:{s:0xfff0da,si:.86,h:0xc9dcf0,g:0x948c72,hi:.55,n:0,z:0x4a84c4,w:0xcbdde8},kesh:{s:0xff9a5c,si:.72,h:0xc7a9b4,g:0x6a5a5c,hi:.46,n:.65,z:0x4d5a8a,w:0xe8a077},tun:{s:0x8fa8e0,si:.24,h:0x55689c,g:0x262c48,hi:.46,n:1,z:0x070d20,w:0x1c2844}};
// көлік жылдамдығы: баптаудағы «Жай, Қалыпты, Жылдам»
const SPD=()=>[1,1.38,1.75][env.spd]||1.38;
const env={ks:6,spd:1,time:'kun',weather:'ashyq',traffic:1,sound:true,vol:.5,auto:false},cur={s:new THREE.Color(0xfff1d6),h:new THREE.Color(0xe4f1ff),g:new THREE.Color(0x948c72),w:new THREE.Color(0xcbdde8),z:new THREE.Color(0x4a84c4),si:.86,hi:.55,n:0};
const tmpC=new THREE.Color();
// ---------- Аспан, дала және таулар ----------
sc.fog=new THREE.Fog(0xcbdde8,120,620);
const skyM=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,depthTest:false,fog:false,uniforms:{H:UN.uHor,Z:UN.uZen,S:UN.uSun,N:UN.uNight,D:UN.uDay,T:{value:0},C:{value:0}},vertexShader:'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p;}',
  fragmentShader:'varying vec3 d;uniform vec3 H,Z,S;uniform float N,D,T,C;'+FNOISE+'float fb(vec3 p){return ns(p)*.5+ns(p*2.1)*.27+ns(p*4.3)*.14+ns(p*8.7)*.07;}void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(H,Z,pow(clamp(y*1.5,0.,1.),.62));float s=max(dot(v,S),0.);c+=D*(pow(s,900.)*1.5+pow(s,9.)*.13)*vec3(1.,.9,.74);if(y>.01){vec2 q=v.xz/(y+.16);float f=fb(vec3(q*1.5+T*.006,T*.008)),k=smoothstep(.5-C*.22,.8-C*.18,f)*smoothstep(.01,.16,y);c=mix(c,mix(vec3(.12,.14,.2),mix(vec3(1.),vec3(.66,.7,.76),smoothstep(.55,.95,f)+C*.5),D)*mix(vec3(1.),H*1.1,.35),k*.88);float st=h3(floor(v*190.));c+=N*step(.9975,st)*(1.-k)*smoothstep(.05,.3,y)*.9;}gl_FragColor=vec4(c,.0005);}'});
const skyO=new THREE.Mesh(new THREE.SphereGeometry(10,32,20),skyM);skyO.frustumCulled=false;skyO.renderOrder=-10;sc.add(skyO);
// әр қаланың айналасы: mt — таудың биіктігі, dry — құрғақтық, sea — теңіз жағы
let TERR={mt:1,dry:.35,sea:0,sx:-HF-4},terM=null;
const n2=(x,z)=>{const i=Math.floor(x),j=Math.floor(z),f=x-i,g=z-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return(hsh(i,j)*(1-u)+hsh(i+1,j)*u)*(1-v)+(hsh(i,j+1)*(1-u)+hsh(i+1,j+1)*u)*v},smt=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
function terrH(x,z){const e=Math.max(Math.abs(x),Math.abs(z)),out=smt(HF+4,HF+26,e);if(TERR.sea&&x<TERR.sx)return-.7;return out*(n2(x*.03,z*.03)-.3)*2.2+(TERR.mt&&z<Mount.Z0?TERR.mt*Mount.at(x,z):0)}
// теңіз қаланың батыс жағалауына тұтас жалғасуы үшін жағалау сызығын картадан табады
// қала шетіне жеткен өзен далада да жалғасады: солтүстікте тауға, оңтүстікте көкжиекке дейін
let rivM=null;function rivFit(){if(rivM){sc.remove(rivM);rivM.geometry.dispose();rivM=null}const P=[],C=[],F=[],I=[],q=new THREE.Color();
  for(const D of[-1,1])for(let x=0,w=0;x<=N0;x++){let e=-1;if(x<N0){let z=D<0?0:N0-1;while(z>=0&&z<N0&&!inb(x,z))z-=D;if(z>=0&&z<N0&&G0[ix(x,z)]==1)e=z}if(e>=0){w++;rivFit.z=e;continue}if(w>1&&w<9){const X=x-w/2-HF,Z0=(D<0?rivFit.z:rivFit.z+1)-HF,H=w/2;let n=0;for(let k=0;k<90;k++){const z=Z0+D*k*2.2,t=Math.min(1,k/8),c=X+t*(Math.sin(k*.21+X)*3.2+Math.sin(k*.09)*4);let h=-9;for(const a of[-3,0,3])for(const b of[-3,0,3])h=Math.max(h,terrH(c+a,z+b));if(h>7||Math.abs(z)>HF+150)break;const y=k<2?-.045:Math.max(0,h)*1+(Math.abs(z)>HF+2||Math.abs(c)>HF+2?.12:-.04);for(const[o,col]of[[-H-.55,0xd2bd8e],[-H+.05,0xd2bd8e],[-H+.05,0x3a7490],[H-.05,0x3a7490],[H-.05,0xd2bd8e],[H+.55,0xd2bd8e]]){P.push(c+o,y,z);q.set(col);C.push(q.r,q.g,q.b);F.push(.3)}if(k){const b=P.length/3-6,a=b-6;for(const i of[0,2,4])D>0?I.push(a+i,b+i,a+i+1,a+i+1,b+i,b+i+1):I.push(a+i,a+i+1,b+i,a+i+1,b+i+1,b+i)}n++}}w=0}
  if(!I.length)return;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(P.map((v,i)=>i%3==1?1:0),3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('fx',new THREE.Float32BufferAttribute(F,1));g.setIndex(I);rivM=new THREE.Mesh(g,MAT);rivM.layers.set(1);rivM.receiveShadow=true;rivM.frustumCulled=false;sc.add(rivM)}
function seaFit(){beM.visible=!TERR.sea;rivFit();if(!TERR.sea)return;let n=0,s=0;for(let z=0;z<N0;z++){let x=0;while(x<N0&&!inb(x,z))x++;if(x==N0)continue;let k=x;while(k<N0&&inb(k,z)&&G0[ix(k,z)]==1)k++;if(k>x){n++;s+=k}}const v=n>12?s/n-HF-.6:-HF-4;if(Math.abs(v-TERR.sx)>.3)setTerrain({...TERR,sx:v})}
function setTerrain(o){TERR={mt:0,dry:.4,sea:0,sx:-HF-4,...o};if(terM){sc.remove(terM);terM.geometry.dispose()}
  const n=MOB?120:170,S=[];for(let i=0;i<=n;i++){const t=i/n*2-1;S.push(Math.sign(t)*(Math.abs(t)*250+Math.pow(Math.abs(t),3)*330))}const P=[],C=[],F=[],I=[],c=new THREE.Color(),q=new THREE.Color();
  for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const x=S[i],z=S[j],h=terrH(x,z),e=Math.max(Math.abs(x),Math.abs(z)),sl=Math.hypot(terrH(x+3,z)-h,terrH(x,z+3)-h)/3;P.push(x,h-.14-(e<HF+6?.05:0)-(TERR.mt&&z<Mount.Z0-9?6+h*.3:0),z);
    c.set(0x86a052).lerp(q.set(0xbda97a),Math.min(1,Math.max((TERR.dry-.45)*1.45,TERR.dry*(.55+n2(x*.02,z*.02))*smt(HF,HF+90,e))));
    const fx=Math.floor((x+z*.12)/17),fz=Math.floor((z-x*.12)/11);if(e>HF+18&&h<4&&hsh(fx,fz,4)>.45&&TERR.dry<.7)c.lerp(q.set([0xc2aa62,0x71904a,0x9aa256,0x8a7352][Math.floor(hsh(fx,fz)*4)]),.62);
    if(TERR.sea&&x<TERR.sx)c.set(0x3f7489).lerp(q.set(0x9cb8a8),smt(TERR.sx-7,TERR.sx-1,x)*.6);else if(TERR.sea&&x<TERR.sx+5)c.set(0xd8c394);C.push(c.r,c.g,c.b);F.push(.3)}
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+1,d=a+n+1;I.push(a,d,b,b,d,d+1)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('fx',new THREE.Float32BufferAttribute(F,1));g.setIndex(I);g.computeVertexNormals();terM=new THREE.Mesh(g,MAT);terM.layers.set(1);terM.receiveShadow=true;terM.frustumCulled=false;sc.add(terM);
  // таулар мен орман — mount.js
  Mount.set(TERR);rd.shadowMap.needsUpdate=true}
// ---------- Күй ----------
const G0=new Uint8Array(N0*N0),O0=new Uint8Array(N0*N0),occ=new Int32Array(N0*N0),objs=new Map();let nid=1;
const land=new Uint8Array(NC*NC),LAND0=[];for(let z=NC/2-2;z<NC/2+2;z++)for(let x=NC/2-2;x<NC/2+2;x++)LAND0.push(z*NC+x);
const ix=(x,z)=>z*N0+x,inb=(x,z)=>x>=0&&z>=0&&x<N0&&z<N0&&land[(z>>4)*NC+(x>>4)]>0;
let UPB=new Set();const WM={g:(x,z)=>G0[ix(x,z)],o:(x,z)=>UPB.has(ix(x,z))?0:O0[ix(x,z)],in:inb};// UPB — кеме өтуі үшін көтерілген көпір
const dirtyC=new Set(),dirtyK=new Set();let roadsD=true;
const GMAT=t=>{const m=new THREE.MeshLambertMaterial({map:t});m.onBeforeCompile=s=>{Object.assign(s.uniforms,LU);s.vertexShader='varying vec3 vW;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;');s.fragmentShader='varying vec3 vW;\n'+LGL+s.fragmentShader.replace('void main() {',KGR(N0,HF)+'void main() {').replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb=asph(diffuseColor.rgb);').replace('#include <fog_fragment>','gl_FragColor.rgb+=diffuseColor.rgb*lampL(vW,vec3(0.,1.,0.));\ngl_FragColor.rgb=wetG(gl_FragColor.rgb,diffuseColor.rgb);\n#include <fog_fragment>').replace('#include <dithering_fragment>',SOFT)};return m};
const chG=new THREE.PlaneGeometry(CH,CH).rotateX(-Math.PI/2);
// ---------- Жер бөліктері: арал кеңейген сайын жағалауы қайта салынады ----------
const beG=new THREE.PlaneGeometry(CH+.7,CH+.7).rotateX(-Math.PI/2),beM=new THREE.InstancedMesh(beG,new THREE.MeshLambertMaterial({color:0x9c9168}),NC*NC);cam.layers.enable(1);beM.layers.set(1);beM.receiveShadow=true;beM.frustumCulled=false;beM.count=0;sc.add(beM);
const ccx=k=>(k%NC)*CH+CH/2-HF,ccz=k=>(k/NC|0)*CH+CH/2-HF;let landExt=32,landB=[-32,32,-32,32];
const ln=k=>[[k%NC>0,-1],[k%NC<NC-1,1],[k>=NC,-NC],[k<NC*(NC-1),NC]].filter(q=>q[0]).map(q=>k+q[1]);
const landEdge=()=>{const s=new Set();land.forEach((v,k)=>{if(v)for(const n of ln(k))if(!land[n])s.add(n)});return[...s]};
const chunks=[],PX=MOB?[768,384,192]:[1024,512,256];
function chunkCv(px){const c=document.createElement('canvas');c.width=c.height=px;const t=new THREE.CanvasTexture(c);t.anisotropy=Math.min(8,rd.capabilities.getMaxAnisotropy());return{cv:c,c:c.getContext('2d'),t,px}}
// көз түскен жердің топырағы анық, алыстағысы ықшам: жаңа суреті дайын болғанда ғана ауысады
let lodT=0;function chunkLod(dt){let job=null;for(const q of chunks)if(q&&q.nx){job=q;break}
  if(!job&&(lodT-=dt)<0){lodT=.12;const r0=14+view.dist*.42,r1=34+view.dist*.9;let bd=1e9;chunks.forEach((q,k)=>{if(!q)return;const d=Math.max(0,Math.hypot(ccx(k)-view.x,ccz(k)-view.z)-8),w=d<r0?0:d<r1?1:2,c=PX.indexOf(q.px);if(w==c||w>c&&d<(w==1?r0:r1)*1.35)return;const p=w<c?d:900+d;if(p<bd){bd=p;job=q;job.w=w;job.k=k}});if(job){job.nx=chunkCv(PX[job.w]);job.nx.n=0}}
  if(!job)return;const n=job.nx,X=(job.k%NC)*CH,Z=(job.k/NC|0)*CH,s=n.px/(CS*CH);for(let i=0;i<(MOB?14:24)&&n.n<256;i++,n.n++){const x=X+(n.n&15),z=Z+(n.n>>4);n.c.setTransform(s,0,0,s,(x&15)*CS*s,(z&15)*CS*s);paintCell(n.c,WM,x,z)}
  if(n.n>=256){const o={cv:job.cv,t:job.t};Object.assign(job,{cv:n.cv,c:n.c,t:n.t,px:n.px,nx:null});if(!(job.hi&&job.hi.on)){job.m.material.map=job.t}o.t.dispose();o.cv.width=o.cv.height=1}}
// алыстағы жер бөліктері бір ортақ суретпен бір-ақ рет салынады
const AQ=new Set();let farT=null,farM=null,farK='';function farGround(){const A=PX[2];if(!farT){farT=new THREE.DataTexture(null,A*NC,A*NC,THREE.RGBAFormat);farT.flipY=true;farT.generateMipmaps=true;farT.minFilter=THREE.LinearMipmapLinearFilter;farT.magFilter=THREE.LinearFilter;farT.anisotropy=Math.min(8,rd.capabilities.getMaxAnisotropy());farT.needsUpdate=true;farM=new THREE.Mesh(new THREE.BufferGeometry(),GMAT(farT));farM.layers.set(1);farM.frustumCulled=false;farM.receiveShadow=true;farM.matrixAutoUpdate=false;sc.add(farM)}
  let K='',n=0;const L=[];for(let k=0;k<chunks.length;k++){const q=chunks[k];if(!q)continue;const f=q.px==A&&!(q.hi&&q.hi.on);if(q.m.visible==f){q.m.visible=!f;if(f)AQ.add(k)}if(f){L.push(k);K+=k+','}}
  if(AQ.size){const a=[...AQ].filter(k=>chunks[k]&&chunks[k].px==A);AQ.clear();a.forEach((k,i)=>{farT.generateMipmaps=i==a.length-1;rd.copyTextureToTexture({x:(k%NC)*A,y:(NC-1-(k/NC|0))*A},chunks[k].t,farT)});farT.generateMipmaps=true}
  if(K!=farK){farK=K;const P=[],U=[],N=[],I=[];for(const k of L){const x=k%NC,z=k/NC|0;for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]]){P.push((x+a)*CH-HF,0,(z+b)*CH-HF);N.push(0,1,0);U.push((x+a)/NC,1-(z+b)/NC)}I.push(n,n+2,n+1,n+1,n+2,n+3);n+=4}const g=farM.geometry;farM.geometry=new THREE.BufferGeometry();g.dispose();const q=farM.geometry;q.setAttribute('position',new THREE.Float32BufferAttribute(P,3));q.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));q.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));q.setIndex(I);farM.visible=n>0}}
function setLand(L){const w=new Set(L);let n=0;for(let k=0;k<land.length;k++)land[k]=w.has(k)?1:0;
  for(let k=0;k<land.length;k++){let q=chunks[k];if(!land[k]){if(q){sc.remove(q.m);q.t.dispose();q.m.material.dispose();q.cv.width=q.cv.height=1;if(q.nx){q.nx.t.dispose();q.nx.cv.width=1}chunks[k]=null}continue}
    if(q)continue;q=chunks[k]=chunkCv(PX[2]);q.c.fillStyle='#7ea64a';q.c.fillRect(0,0,PX[2],PX[2]);q.m=new THREE.Mesh(chG,GMAT(q.t));q.m.position.set(ccx(k),0,ccz(k));q.m.layers.set(1);q.m.receiveShadow=true;q.m.updateMatrix();q.m.matrixAutoUpdate=false;AQ.add(k);sc.add(q.m);
    const X=(k%NC)*CH,Z=(k/NC|0)*CH;for(let z=Z;z<Z+CH;z++)for(let x=X;x<X+CH;x++)dirtyC.add(ix(x,z))}
  landB=[1e9,-1e9,1e9,-1e9];
  land.forEach((v,k)=>{if(!v)return;const a=ccx(k),b=ccz(k);landB=[Math.min(landB[0],a-8),Math.max(landB[1],a+8),Math.min(landB[2],b-8),Math.max(landB[3],b+8)];beM.setMatrixAt(n++,M4.makeTranslation(a,-.035,b))});beM.count=n;beM.instanceMatrix.needsUpdate=true;
  landExt=Math.max(-landB[0],landB[1],-landB[2],landB[3]);roadsD=true;edgeD=true;rd.shadowMap.needsUpdate=true}
function growLand(L){const old=[];land.forEach((v,k)=>{if(v)old.push(k)});setLand(old.concat(L));for(const k of L){const X=(k%NC)*CH,Z=(k/NC|0)*CH;for(let i=0;i<CH;i++){mark(X+i,Z,2);mark(X+i,Z+CH-1,2);mark(X,Z+i,2);mark(X+CH-1,Z+i,2)}}rivFit()}
// кеңейту режиміндегі «+» тақталары
let edgeD=true;const edges=[],edT=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='rgba(255,248,230,.5)';x.strokeStyle='#fff';x.lineWidth=9;x.setLineDash([26,17]);x.beginPath();x.rect(12,12,232,232);x.fill();x.stroke();x.setLineDash([]);x.fillStyle='#3f9f35';x.beginPath();x.arc(128,128,50,0,7);x.fill();x.lineWidth=17;x.lineCap='round';x.beginPath();x.moveTo(108,108);x.lineTo(148,148);x.moveTo(148,108);x.lineTo(108,148);x.stroke();return new THREE.CanvasTexture(c)})(),edM=new THREE.MeshBasicMaterial({map:edT,transparent:true,depthWrite:false}),edG=new THREE.PlaneGeometry(15,15).rotateX(-Math.PI/2);
function showEdges(on){if(on&&edgeD){edgeD=false;edges.splice(0).forEach(m=>sc.remove(m));for(const k of landEdge()){const m=new THREE.Mesh(edG,edM);m.position.set(ccx(k),.06,ccz(k));m.k=k;sc.add(m);edges.push(m)}}for(const m of edges)m.visible=on}
const mark=(x,z,r=2)=>{for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++)if(inb(x+a,z+b))dirtyC.add(ix(x+a,z+b))};
const markAll=()=>{land.forEach((v,k)=>{if(v){const X=(k%NC)*CH,Z=(k/NC|0)*CH;for(let z=Z;z<Z+CH;z++)for(let x=X;x<X+CH;x++)dirtyC.add(ix(x,z))}})};
// алыстағы жердің алғашқы жуық бояуы: анық суреті салынғанша қара болып тұрмайды
function coarse(){for(const i of dirtyC){const x=i%N0,z=i/N0|0,q=chunks[(z>>4)*NC+(x>>4)];if(!q)continue;const s=q.px/CH,g=G0[i],o=O0[i];q.c.setTransform(1,0,0,1,0,0);q.c.fillStyle=isRoad(o)?'#55575b':o==5?'#8a8070':o?'#c9c2b4':g==1?'#3f7fa8':g==0||g==2||g==8||g==9||g==11||g==14?'#7ea64a':'#cfc7b8';q.c.fillRect((x&15)*s,(z&15)*s,s,s);q.t.needsUpdate=true;AQ.add((z>>4)*NC+(x>>4))}}
let ready=0,dSort=0;function flushGround(ms){const up=new Set(),t0=performance.now();
  // көп жер боялса, көзге жақын бөліктен басталады
  if(dirtyC.size>2500){if(!dSort){dSort=1;const kd=chunks.map((q,k)=>Math.hypot(ccx(k)-view.x,ccz(k)-view.z)*1000+k),A=[...dirtyC].map(i=>[kd[((i/N0|0)>>4)*NC+((i%N0)>>4)],i]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);dirtyC.clear();for(const q of A)dirtyC.add(q[1])}}else dSort=0;
  let n8=0;for(const i of dirtyC){if(!(++n8&15)&&performance.now()-t0>ms)break;dirtyC.delete(i);const x=i%N0,z=i/N0|0,k=(z>>4)*NC+(x>>4),q=chunks[k];if(!q)continue;const s=q.px/(CS*CH);q.c.setTransform(s,0,0,s,(x&15)*CS*s,(z&15)*CS*s);paintCell(q.c,WM,x,z);if(q.nx&&q.nx.n>(z&15)*16+(x&15)){const e=q.nx.px/(CS*CH);q.nx.c.setTransform(e,0,0,e,(x&15)*CS*e,(z&15)*CS*e);paintCell(q.nx.c,WM,x,z)}up.add(k)}up.forEach(k=>{chunks[k].t.needsUpdate=true;AQ.add(k)})}
// ---------- Модель топтары ----------
const B=new Map(),pal=(t,v)=>{const q=v&&PAL[v]||t.p||[W,RD,GO];return{w:q[0],r:q[1],a:q[2]}};
function geoOf(t,v,m,na){const b=new Geo();b.na=na;t.fn(b,pal(t,v),m);return b.build()}
const fmask=o=>{let m=0;[[0,1],[1,0],[0,-1],[-1,0]].forEach(([a,b],i)=>{const X=o.x+a,Z=o.z+b;if(inb(X,Z)){const q=objs.get(occ[ix(X,Z)]);if(q&&q.t.fence)m|=1<<i}});return m};
const keyOf=o=>o.t.id+'|'+(o.v||0)+'|'+(o.t.fence?(fmask(o)||(o.r%2?5:10)):0);
const M4=new THREE.Matrix4(),M5=new THREE.Matrix4(),Eu=new THREE.Euler(),V3=new THREE.Vector3();
const dims=(t,r)=>r%2?[t.d,t.w]:[t.w,t.d];
function matOf(o,m=new THREE.Matrix4()){const[w,d]=dims(o.t,o.r);let a=o.t.fence?0:o.r*Math.PI/2,s=1;if(o.t.rnd){const h=hsh(o.x,o.z,7);a+=(h-.5)*(o.t.cat=='tab'?6:.9);s=.86+hsh(o.x,o.z,8)*.28}m.makeRotationY(a);if(s!=1)m.scale(V3.set(s,s,s));m.setPosition(o.x+w/2-HF,o.t.on=='water'?-.0:0,o.z+d/2-HF);return m}
function batch(k){let b=B.get(k);if(!b){const[id,v,m]=k.split('|'),t=BY[id];b={t,v:+v,geo:geoOf(t,+v,+m,!!t.herd),set:new Set(),bs:new Set(),bm:null,mesh:null,an:(t.anim||[]).map(a=>{const q=new Geo();a.f(q,pal(t,+v));return{a,geo:q.build(),mesh:null}})};B.set(k,b)}return b}
// тек көлеңке түсіретін бейне: экранға салынбайды
const SHM=new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false,side:THREE.DoubleSide}),shOn=[];let sunR=48;
function inst(old,geo,n,mat=MAT,sh=true){if(old&&old.cap>=n)return old;if(old){sc.remove(old);old.dispose()}const cap=Math.max(4,Math.ceil(n*1.5)),m=new THREE.InstancedMesh(geo,mat,cap);m.matrixAutoUpdate=false;m.cap=cap;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);m.frustumCulled=false;m.castShadow=m.receiveShadow=sh;sc.add(m);return m}
// алыс үлгісі: ұсақ бөлшексіз, қарапайым геометрия
function lodG(b){if(b.lg)return b.lg;Geo.lod=.085;try{b.lg=geoOf(b.t,b.v,+[...B].find(q=>q[1]==b)[0].split('|')[2],!!b.t.herd)}finally{Geo.lod=0}if(b.lg.attributes.position.count>b.geo.attributes.position.count*.8){b.lg.dispose();b.lg=b.geo}return b.lg}
function rebuild(k){const b=B.get(k);if(!b)return;const n=b.set.size,t0=b.t;b.mesh=inst(b.mesh,b.geo,n);b.mesh.castShadow=false;b.mesh.count=0;b.mats=[];for(const o of b.set){const m=matOf(o);if(o.h||t0.live)m.scale(V3.set(0,0,0));b.mats.push(m)}cullK='';for(const q of b.an){q.mesh=inst(q.mesh,q.geo,n,MAT,false);q.mesh.count=0}}
function link(o){if(o.t.lot||o.t.pump)Park.dirty=true;o.k=keyOf(o);const b=batch(o.k);(o.e?b.bs:b.set).add(o);dirtyK.add(o.k);if(o.e)Site.dirty=true;if(o.t.live||o.t.herd)Fauna.dirty=true}
function unlink(o){if(o.t.lot||o.t.pump)Park.dirty=true;const b=B.get(o.k);if(b){b.set.delete(o);if(b.bs.delete(o))Site.dirty=true;dirtyK.add(o.k)}if(o.t.live||o.t.herd)Fauna.dirty=true}
const relinkF=o=>{if(!o.t.fence)return;for(const[a,b]of[[0,1],[1,0],[0,-1],[-1,0]]){const X=o.x+a,Z=o.z+b;if(!inb(X,Z))continue;const q=objs.get(occ[ix(X,Z)]);if(q&&q.t.fence&&keyOf(q)!=q.k){unlink(q);link(q)}}};
const cells=(t,x,z,r,f)=>{const[w,d]=dims(t,r);for(let a=0;a<w;a++)for(let b=0;b<d;b++)if(f(x+a,z+b)===false)return false;return true};
function can(t,x,z,r,ig){return cells(t,x,z,r,(X,Z)=>{if(!inb(X,Z))return false;const i=ix(X,Z);if(occ[i]&&occ[i]!=ig)return false;if(t.on=='any')return;if(O0[i])return !!t.drive&&isRoad(O0[i])?undefined:false;if((t.on=='water')!=(G0[i]==1))return false})}
let emit=null,grown=0,lotsOk=0;
function add(t,x,z,r=0,v=0,e=0,D=0){const o={id:nid++,t,x,z,r:r&3,v,e:e>Date.now()?e:0,D};if(o.e)o.D=D||secOf(t);objs.set(o.id,o);cells(t,x,z,o.r,(X,Z)=>{occ[ix(X,Z)]=o.id});link(o);relinkF(o);emit=null;return o}
function rem(o){const fi=FX.findIndex(f=>f.o===o&&!f.del);if(fi>=0){sc.remove(FX[fi].g);FX.splice(fi,1)}objs.delete(o.id);cells(o.t,o.x,o.z,o.r,(X,Z)=>{occ[ix(X,Z)]=0});unlink(o);relinkF(o);emit=null}
function setO(x,z,v){const i=ix(x,z),ob=objs.get(occ[i]);if(ob&&ob.t.on!='any')return false;const c=O0[i];if(v&&(isRail(v)&&isRoad(c)||isRoad(v)&&isRail(c)))v=6;if(c==v)return false;O0[i]=v;mark(x,z);roadsD=true;return true}
function setG(x,z,v){const i=ix(x,z),ob=objs.get(occ[i]);if(G0[i]==v)return false;if(ob&&ob.t.on!='any'&&(v==1)!=(G0[i]==1))return false;G0[i]=v;mark(x,z);roadsD=true;return true}
// сақтау пішімі
const dirOf=a=>{let b=0,bd=-9;for(let d=0;d<4;d++){const q=Math.sin(a)*DX[d]+Math.cos(a)*DZ[d];if(q>bd){bd=q;b=d}}return b};
const gIx=ix,gCan=can,gAdd=add; // дайын қала құрастырғышқа
const rle=a=>{let s='',i=0;while(i<a.length){let n=1;while(a[i+n]==a[i]&&n<4096)n++;s+=a[i].toString(36)+(n>1?n:'')+'.';i+=n}return s};
const unrle=(s,a)=>{let i=0;a.fill(0);for(const p of s.split('.')){if(!p)continue;const v=parseInt(p[0],36)||0,n=+p.slice(1)||1;for(let k=0;k<n&&i<a.length;k++)a[i++]=v}};
const ser=()=>({v:2,N:N0,y:1,n:$('cname').value,l:[...land].join(''),g:rle(G0),o:rle(O0),b:[...objs.values()].map(o=>o.e?[o.t.id,o.x,o.z,o.r,o.v,Math.round(o.e/1000),o.D]:[o.t.id,o.x,o.z,o.r,o.v]),c:Traf.save(),a:Air.save(),pk:Park.save(),hm:Hero.home||0,gw:grown,lr:lotsOk});
function load(d){const g=new Uint8Array(N0*N0),o=new Uint8Array(N0*N0),D0=(N0-160)/2,D=d.N==N0?0:d.v==2?D0:48+D0,OW=d.v==2?160:64;
  // 1-нұсқадағы қала 64×64 болатын: жаңа картаның ортасына көшіреміз
  if(D)for(const[s,a]of[[d.g,g],[d.o,o]]){const q=new Uint8Array(OW*OW);unrle(s||'',q);for(let i=0;i<q.length;i++)a[((i/OW|0)+D)*N0+i%OW+D]=q[i]}else{unrle(d.g||'',g);unrle(d.o||'',o)}
  const L=[];if(d.v==2&&typeof d.l=='string'){const n=D?10:NC,e=(NC-n)/2;for(let k=0;k<n*n;k++)if(d.l[k]=='1')L.push(((k/n|0)+e)*NC+k%n+e)}const LL=L.length?L:LAND0;if(LL.length!=land.reduce((a,v)=>a+v,0)||LL.some(k=>!land[k])){const was=land.slice();setLand(LL);land.forEach((v,k)=>{if(v!=was[k])for(const n of[k,...ln(k)])if(land[n]){const X=(n%NC)*CH,Z=(n/NC|0)*CH;for(let z=Z;z<Z+CH;z++)for(let x=X;x<X+CH;x++)dirtyC.add(ix(x,z))}})}
  for(let i=0;i<g.length;i++){if(g[i]>=BASES.length)g[i]=0;if(o[i]>=OVERS.length)o[i]=0;if(g[i]!=G0[i]||o[i]!=O0[i]){G0[i]=g[i];O0[i]=o[i];mark(i%N0,i/N0|0)}}FX.splice(0).forEach(f=>sc.remove(f.g));
  for(const b of B.values()){b.set.clear();b.bs.clear()}Site.dirty=true;for(const k of B.keys())dirtyK.add(k);objs.clear();occ.fill(0);Fauna.dirty=true;for(const q of d.b||[]){const t=BY[q[0]],x=(q[1]|0)+D,z=(q[2]|0)+D,r=q[3]&3;if(t&&cells(t,x,z,r,(X,Z)=>inb(X,Z)&&!occ[ix(X,Z)]))add(t,x,z,r,q[4]|0,(+q[5]||0)*1000,+q[6]||0)}
  if(d.n)$('cname').value=String(d.n).slice(0,22);roadsD=true;emit=null;Crash.clear();Police.clear();if(Deep.cur)Deep.shut();lotsOk=d.lr|0;const sh=D&&d.v==2?D:0;Traf.restore((d.c||[]).map(q=>[q[0],q[1],q[2]+D,q[3]+D,q[4]]));Park.restore(sh?(d.pk||[]).map(q=>{q=[...q];if(q[6])q[6]=String(q[6]).split(',').map(v=>+v+sh).join();return q}):d.pk);Hero.home=Array.isArray(d.hm)?d.hm.map(v=>v+D):null;grown=d.gw|0;Air.restore(D&&d.a?d.a.map(q=>[q[0],q[1],q[2]+D,q[3]+D,q[4]]):d.a,d.v!=2||!d.a);seaFit();
  // бұрын салынған ирек, қабаттасқан жолдар бір рет түзуленеді
  load.tidy=0;if(!d.y&&d.o)load.tidy=Roads.tidy()}
// көпір қоршауы
const brG=(()=>{const b=new Geo();b.box(0,0,.47,1,.05,.06,0xe8e4da);b.box(0,.2,.47,1,.035,.05,0xffffff);for(let i=0;i<4;i++)b.box(-.375+i*.25,.03,.47,.035,.18,.035,0xffffff);return b.build()})();let brM=null;
// шамдардың жерге түсетін жарығы
const glT=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,205,110,1)');g.addColorStop(.4,'rgba(255,180,80,.45)');g.addColorStop(1,'rgba(255,160,60,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
const glMat=new THREE.MeshBasicMaterial({map:glT,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:0}),glG=new THREE.PlaneGeometry(2,2);glG.rotateX(-Math.PI/2);let glM=null;
// ---------- Бөлшектер ----------
// Жұмсақ бөлшек: артындағы бетке жақындаған сайын мөлдірленеді, сондықтан жерге тиген жері кесілмейді; шам жарығы түсін бояйды
const PN=900,PU={t:{value:null},px:{value:new THREE.Vector2()},on:{value:0},H:UN.uHor,Lp:LU.uLp,Lc:LU.uLc,Ld:LU.uLd},pG=new THREE.PlaneGeometry(2,2),pA=new THREE.InstancedBufferAttribute(new Float32Array(PN*4),4).setUsage(THREE.DynamicDrawUsage);pG.setAttribute('iA',pA);
const pM=new THREE.InstancedMesh(pG,new THREE.ShaderMaterial({uniforms:PU,transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,vertexShader:'attribute vec4 iA;varying vec2 q;varying vec3 c,wp;varying vec4 a;varying float z,s;void main(){a=iA;c=instanceColor;s=instanceMatrix[0].x*(iA.y>.5?1.75:1.);wp=instanceMatrix[3].xyz;vec4 p=viewMatrix*vec4(wp,1.);q=position.xy;p.xy+=q*s;p.z+=s*.3;z=-p.z;gl_Position=projectionMatrix*p;}',
  fragmentShader:'varying vec2 q;varying vec3 c,wp;varying vec4 a;varying float z,s;uniform sampler2D t;uniform vec2 px;uniform float on;uniform vec3 H;uniform vec4 Lp,Lc,Ld;'+FNOISE+'void main(){float r=length(q);if(r>1.)discard;float f=1.;if(on>.5){float iw=texture2D(t,gl_FragCoord.xy*px).a,d=1./max(iw,1e-4)-z;f=a.y>.5?clamp(d/(s*.8),0.,1.):step(0.,d);}f*=clamp((z-.06)/.2,0.,1.);if(f<=0.)discard;vec3 l=Lp.xyz-wp;float dl=length(l),k=Lc.w*pow(max(0.,1.-dl/Lp.w),2.)/(.3+dl*dl);if(Ld.w>-.5)k*=smoothstep(Ld.w,Ld.w+.2,dot(-l/max(dl,.001),Ld.xyz));vec3 col=c+c*Lc.rgb*k*.8;'
  +'if(a.y>.5){float n=ns(vec3(q*1.7+a.z*17.,a.z*9.+a.x*1.3))*.62+ns(vec3(q*4.1+a.z*31.,a.x*2.))*.38,e=smoothstep(1.,.15,r+(n-.5)*.75);e*=.78*a.w*f;col*=.8+.28*n+.12*q.y;gl_FragColor=vec4(col*e,e);}else{float g=smoothstep(1.,.35,r)*f;gl_FragColor=vec4(col*g,g*(1.-a.w));}}'}),PN),ps=[],ps8=new THREE.Scene();pM.frustumCulled=false;ps8.add(pM);for(let i=0;i<PN;i++)pM.setColorAt(i,tmpC.set(0xffffff));pM.count=0;
const puff=(x,y,z,vx,vy,vz,life,s,c,gr=0,grow=0)=>{if(ps.length<PN)ps.push({x,y,z,vx,vy,vz,l:life,L:life,s,c,gr,grow,q:Math.random()})};
function emitters(){emit={smoke:[],jet:[],fire:[]};const L=[];for(const o of objs.values()){const t=o.t;if(o.e||!(t.smoke||t.jet||t.fire||t.glow))continue;const m=matOf(o),at=a=>{V3.set(a[0],a[1],a[2]).applyMatrix4(m);return[V3.x,V3.y,V3.z]};if(t.smoke)emit.smoke.push(at(t.smoke));if(t.jet)emit.jet.push(at(t.jet));if(t.fire)emit.fire.push(at([0,.4,0]));if(t.glow)L.push([...at(t.glow),t.glow[3]])}
  if(L.length){glM=inst(glM,glG,L.length,glMat,false);L.forEach((q,i)=>{M4.makeScale(q[3],1,q[3]).setPosition(q[0],Math.max(q[1],.03)+.012+(i%7)*.001,q[2]);glM.setMatrixAt(i,M4)});glM.instanceMatrix.needsUpdate=true}if(glM){glM.count=L.length;glM.visible=false}}
const FC=[0xff4a5a,0xffd23c,0x5ae07a,0x4ab8ff,0xd07aff,0xff9a3c];
function particles(dt,T){
  if(!emit)emitters();const pick=a=>a[Math.random()*a.length|0];
  if(emit.smoke.length&&Math.random()<dt*Math.min(16,emit.smoke.length*2.2)){const p=pick(emit.smoke);puff(p[0],p[1],p[2],.12,.4,.05,3,.09,0xf0f0f2,0,.09)}
  for(let i=0,n=Math.min(4,Math.ceil(emit.jet.length/2));i<n&&emit.jet.length;i++){const p=pick(emit.jet),a=Math.random()*7;puff(p[0],p[1],p[2],Math.cos(a)*.35,1.5+Math.random()*.5,Math.sin(a)*.35,.8,.035,0xc4f0ff,-4)}
  if(emit.fire.length&&Math.random()<dt*.9){const p=pick(emit.fire),c=pick(FC),y=4+Math.random()*2,x=p[0]+Math.random()*2-1,z=p[2]+Math.random()*2-1;for(let i=0;i<46;i++){const u=Math.random()*2-1,a=Math.random()*TAU,r=Math.sqrt(1-u*u),s=1.6+Math.random()*.3;puff(x,y,z,Math.cos(a)*r*s,u*s,Math.sin(a)*r*s,1.5,.06,i%5?c:0xffffff,-.8)}}
  let n=0;for(let i=ps.length-1;i>=0;i--){const p=ps[i];p.l-=dt;if(p.l<=0){ps[i]=ps[ps.length-1];ps.pop();continue}p.vy+=p.gr*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt}
  const k=1-cur.n*.72;if(ps.length>1&&ps.length<500)ps.sort((a,b)=>(b.x-cam.position.x)**2+(b.z-cam.position.z)**2-(a.x-cam.position.x)**2-(a.z-cam.position.z)**2);for(const p of ps){const t=p.l/p.L,s=p.grow?(p.s+p.grow*(1-t)*2)*Math.min(1,t*2.5):p.s*Math.min(1,t*2);M4.makeScale(s,s,s).setPosition(p.x,p.y,p.z);pM.setMatrixAt(n,M4);const hot=p.c>=0xff0000&&(p.c&255)<0x60;pA.setXYZW(n,1-t,p.grow?1:0,p.q,p.grow?Math.min(1,t*1.6):p.gr<0&&hot?.7:0);tmpC.set(p.c);if(p.grow&&!hot)tmpC.multiplyScalar(k);pM.setColorAt(n++,tmpC)}pM.count=n;pA.needsUpdate=true;pM.instanceMatrix.needsUpdate=true;pM.instanceColor.needsUpdate=true}
// ---------- Көлік, адамдар, пойыз ----------
const el=h=>{const d=document.createElement('div');d.innerHTML=h;return d.firstElementChild};
const gOf=f=>{const b=new Geo();f(b);return b.build()};
const isR=(x,z)=>inb(x,z)&&isRoad(O0[ix(x,z)]),isT=(x,z)=>inb(x,z)&&isRail(O0[ix(x,z)]),isP=(x,z)=>{if(!inb(x,z))return false;const i=ix(x,z);if(O0[i])return O0[i]!=5;const g=G0[i];return g>2&&g<8&&!occ[i]||g==12&&!occ[i]||g==15&&!occ[i]};
const bez=(a,din,dout,l,t)=>{const c=[a.x+.5-HF,a.z+.5-HF],rx=d=>-DZ[d]*l,rz=d=>DX[d]*l,p=[c[0]-DX[din]*.5+rx(din),c[1]-DZ[din]*.5+rz(din)],q=[c[0]+DX[dout]*.5+rx(dout),c[1]+DZ[dout]*.5+rz(dout)];
  const m=din==dout?[(p[0]+q[0])/2,(p[1]+q[1])/2]:(din+2)%4==dout?[c[0]+DX[din]*.6,c[1]+DZ[din]*.6]:[c[0]+rx(din)+rx(dout),c[1]+rz(din)+rz(dout)],u=1-t;
  return[u*u*p[0]+2*u*t*m[0]+t*t*q[0],u*u*p[1]+2*u*t*m[1]+t*t*q[1],Math.atan2(u*(m[0]-p[0])+t*(q[0]-m[0]),u*(m[1]-p[1])+t*(q[1]-m[1]))]};
const pickDir=(f,x,z,din,str)=>{const o=[];for(const d of[din,(din+1)%4,(din+3)%4])if(f(x+DX[d],z+DZ[d]))o.push(d);if(!o.length)return f(x+DX[(din+2)%4],z+DZ[(din+2)%4])?(din+2)%4:-1;return o[0]==din&&Math.random()<str?din:o[Math.random()*o.length|0]};
function scanRoads(){roadsD=false;const br=[];for(let i=0;i<N0*N0;i++){const x=i%N0,z=i/N0|0;if(G0[i]==1&&O0[i]&&!UPB.has(i))for(let d=0;d<4;d++){const X=x+DX[d],Z=z+DZ[d];if(!(inb(X,Z)&&O0[ix(X,Z)]))br.push([x,z,d])}}
  if(br.length){brM=inst(brM,brG,br.length);br.forEach(([x,z,d],i)=>{M4.makeRotationY([Math.PI,Math.PI/2,0,-Math.PI/2][d]).setPosition(x+.5-HF,0,z+.5-HF);brM.setMatrixAt(i,M4)});brM.instanceMatrix.needsUpdate=true}if(brM)brM.count=br.length;rd.shadowMap.needsUpdate=true;}
// теңіздегі кемелер мен әуедегілер
const one=(f,s=1)=>{const m=new THREE.Mesh(gOf(f),MAT);m.scale.setScalar(s);sc.add(m);return m};
const jet=one(b=>BY.a320.up(b,pal(BY.a320,0)),1),bal=[0,3].map(v=>one(b=>BY.aeroshar.fn(b,pal(BY.aeroshar,v)),.9));
function sky(T){const j=T*7%700-350;jet.position.set(j,46,-10+j*.3);jet.rotation.y=Math.atan2(1,.3);bal.forEach((b,i)=>{const a=T*.018+i*3;b.position.set(Math.cos(a)*(36+i*7),13+i*3+Math.sin(T*.4+i)*.4,Math.sin(a)*(34-i*5))})}
// ауа райы
const RN=MOB?500:900,rp=Array.from({length:RN},()=>[Math.random()*50-25,Math.random()*18,Math.random()*50-25,Math.random()*6]),rG=new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(new Float32Array(RN*6),3)),sG=new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(new Float32Array(RN*3),3));
const rain=new THREE.LineSegments(rG,new THREE.LineBasicMaterial({color:0xcfe8ff,transparent:true,opacity:.55})),snow=new THREE.Points(sG,new THREE.PointsMaterial({color:0xffffff,size:.16}));rain.frustumCulled=snow.frustumCulled=false;sc.add(rain,snow);
function weather(dt,T){rain.visible=env.weather=='janbyr'&&!Kino.rain;snow.visible=env.weather=='qar';if(!rain.visible&&!snow.visible)return;const a=(rain.visible?rG:sG).attributes.position,q=a.array;rp.forEach((p,i)=>{p[1]-=dt*(rain.visible?17:2);if(p[1]<0)p[1]+=18;const x=p[0]+view.x+(snow.visible?Math.sin(T+p[3])*.5:0),z=p[2]+view.z;if(rain.visible)q.set([x,p[1],z,x+.06,p[1]+.55,z],i*6);else q.set([x,p[1],z],i*3)});a.needsUpdate=true}
function setSeason(s){season=s;const q=SEAS[s];UN.uLeaf.value.set(...q.leaf);UN.uMix.value=q.mix;UN.uSnow.value=s=='qys'?1:0;UN.uAut.value=s=='kuz'?.62:0;markAll()}
let baseF=30;let RS=null;function resize(){const w=RS?RS[0]:innerWidth,h=RS?RS[1]:innerHeight;rd.setSize(w,h,false);cam.aspect=w/h;baseF=cam.fov=w<h?48:38;cam.updateProjectionMatrix()}addEventListener('resize',resize);resize();
const sunC={x:0,z:0};function sunFollow(){const x=Math.round(view.x/16)*16,z=Math.round(view.z/16)*16;if(x==sunC.x&&z==sunC.z)return;sunC.x=x;sunC.z=z;sun.position.set(x-34,44,z+28);sun.target.position.set(x,0,z);sun.target.updateMatrixWorld();rd.shadowMap.needsUpdate=true}
function placeCam(dt){if(Qar.camera(dt)||Hero.camera(dt)||Air.camera(dt)||Drive.camera(dt))return;if(cam.fov!=baseF||cam.near==.3){cam.near=1;cam.fov=baseF;cam.updateProjectionMatrix()}const k=1-Math.exp(-dt*14);if(!follow||!follow.G)goal.y=0;for(const i in view)view[i]+=(goal[i]-view[i])*k;const c=Math.cos(view.pitch)*view.dist;cam.position.set(view.x+Math.sin(view.yaw)*c,view.y+Math.sin(view.pitch)*view.dist,view.z+Math.cos(view.yaw)*c);cam.position.y=Math.max(cam.position.y,terrH(cam.position.x,cam.position.z)+1.2);cam.lookAt(view.x,view.y+.4+view.dist*.05*Math.max(0,1-view.pitch),view.z);cam.updateMatrixWorld()}
const ray=new THREE.Raycaster(),gp=new THREE.Plane(new THREE.Vector3(0,1,0),0);
function ground(px,py){ray.setFromCamera({x:px/innerWidth*2-1,y:1-py/innerHeight*2},cam);return ray.ray.intersectPlane(gp,new THREE.Vector3())}
const bx=new THREE.Box3();
function pickObj(px,py){ground(px,py);let best=null,bd=1e9;for(const o of objs.values()){const q=batch(o.k).geo.boundingBox,[w,d]=dims(o.t,o.r),s=.08,f=o.t.live&&!o.e&&Fauna.of(o);if(f){bx.min.set(f.x-.32,0,f.z-.32);bx.max.set(f.x+.32,Math.max(q.max.y*.95,.25),f.z+.32);const p=ray.ray.intersectBox(bx,V3);if(p){const D=p.distanceTo(cam.position);if(D<bd){bd=D;best=o}}continue}bx.min.set(o.x-HF+s,0,o.z-HF+s);bx.max.set(o.x-HF+w-s,Math.max(q.max.y*.9,.1),o.z-HF+d-s);const p=ray.ray.intersectBox(bx,V3);if(p){const D=p.distanceTo(cam.position);if(D<bd){bd=D;best=o}}}return best}
// экраннан тыс нысандарды салмау
const frU=new THREE.Frustum(),frM=new THREE.Matrix4(),spH=new THREE.Sphere();let cullK='';
// көрінетіндері ғана салынады: жақыны толық, алысы жеңіл үлгімен, нүктедей кішірейгені мүлде салынбайды
const upI=(m,n)=>{const a=m.instanceMatrix;a.updateRange.offset=0;a.updateRange.count=n*16;a.needsUpdate=true};
let CQ=1;function cull(){const all=rd.shadowMap.needsUpdate,k=cam.matrixWorld.elements.map(v=>v.toFixed(3)).join()+cam.aspect+cam.fov;if(!all&&k==cullK){for(const b of shOn){b.sh.visible=false;if(b.shl)b.shl.visible=false}shOn.length=0;return}cullK=k;frU.setFromProjectionMatrix(frM.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
  const P=cam.position,pk=2*Math.tan(cam.fov*Math.PI/360),sx=sun.target.position.x,sz=sun.target.position.z,R1=sunR+14;for(const b of shOn){b.sh.visible=false;if(b.shl)b.shl.visible=false}shOn.length=0;
  for(const b of B.values()){const m=b.mesh;if(!m||!b.mats)continue;const L=b.mats;if(!L.length){m.count=0;if(b.ml)b.ml.count=0;b.nv=0;continue}
    if(!b.geo.boundingSphere)b.geo.computeBoundingSphere();const q=b.geo.boundingSphere,r=(q.radius+Math.hypot(q.center.x,q.center.z))*1.15,far=(r*7+5)/pk*CQ,out=r*120/pk*CQ;let n=0,l=0;b.vis=b.vis||[];
    for(let i=0;i<L.length;i++){const e=L[i].elements;if(!e[0]&&!e[2])continue;spH.center.set(e[12],q.center.y,e[14]);spH.radius=r;if(!frU.intersectsSphere(spH))continue;const D=Math.hypot(e[12]-P.x,q.center.y-P.y,e[14]-P.z)-r;if(D>out)continue;
      if(D>far){if(!b.ml||b.ml.cap<L.length){b.ml=inst(b.ml,lodG(b),L.length);b.ml.castShadow=false}b.ml.setMatrixAt(l++,L[i])}else{b.vis[n]=L[i];m.setMatrixAt(n++,L[i])}}
    m.count=b.nv=n;m.visible=n>0;if(n)upI(m,n);if(b.ml){b.ml.count=l;b.ml.visible=l>0;if(l)upI(b.ml,l)}
    // көлеңке тек күн қорабындағы нысандардан түседі
    if(all&&!b.t.paint){let a=0,c=0;for(let i=0;i<L.length;i++){const e=L[i].elements;if(!e[0]&&!e[2]||Math.abs(e[12]-sx)>R1||Math.abs(e[14]-sz)>R1)continue;const nr=(e[12]-view.x)**2+(e[14]-view.z)**2<170;if(nr){if(!b.sh||b.sh.cap<L.length){b.sh=inst(b.sh,b.geo,L.length,SHM);b.sh.receiveShadow=false}b.sh.setMatrixAt(a++,L[i])}else{if(!b.shl||b.shl.cap<L.length){b.shl=inst(b.shl,lodG(b),L.length,SHM);b.shl.receiveShadow=false}b.shl.setMatrixAt(c++,L[i])}}
      if(a||c){if(!b.sh)b.sh=inst(null,b.geo,1,SHM);b.sh.count=a;b.sh.visible=a>0;if(a)upI(b.sh,a);if(b.shl){b.shl.count=c;b.shl.visible=c>0;if(c)upI(b.shl,c)}shOn.push(b)}}}}
// ---------- Салу мен бұзу анимациясы ----------
const FX=[],scafM=new THREE.LineBasicMaterial({color:0xf2a51a}),scafG=(()=>{const p=[];for(const y of[0,.34,.67,1])p.push(-.5,y,-.5,.5,y,-.5,.5,y,-.5,.5,y,.5,.5,y,.5,-.5,y,.5,-.5,y,.5,-.5,y,-.5);for(const a of[-.5,0,.5])for(const b of[-.5,.5])p.push(a,0,b,a,1,b,b,0,a,b,1,a);for(const s of[-.5,.5])for(let i=0;i<3;i++)p.push(-.5,i*.335,s,.5,(i+1)*.335,s,s,i*.335,.5,s,(i+1)*.335,-.5);return new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(p,3))})();
function fxAdd(o,del){if(FX.length>40||o.e)return false;const b=batch(o.k),g=new THREE.Group(),i=new THREE.Group(),m=new THREE.Mesh(b.geo,MAT);i.add(m);for(const q of b.an){const n=new THREE.Mesh(q.geo,MAT);n.position.set(...q.a.p);i.add(n)}g.add(i);matOf(o).decompose(i.position,i.quaternion,i.scale);const[w,d]=dims(o.t,o.r),H=Math.max(.3,b.geo.boundingBox.max.y),big=w*d>1&&!o.t.paint;
  let s=null;if(big&&!del){s=new THREE.LineSegments(scafG,scafM);s.position.set(o.x+w/2-HF,0,o.z+d/2-HF);s.scale.set(w*.96,.01,d*.96);g.add(s)}sc.add(g);FX.push({o,g,i,s,H,del,w,d,t:0,T:del?.5:big?.7+Math.min(.7,w*d*.05):.3,sc:i.scale.x,px:i.position.x});return true}
function fxStep(dt){for(let i=FX.length-1;i>=0;i--){const f=FX[i],o=f.o;f.t+=dt;const u=Math.min(1,f.t/f.T);let y;if(f.del){y=1-u*u;f.i.position.x=f.px+Math.sin(f.t*70)*.03*(1-u);f.i.scale.set(f.sc*(1+u*.08),Math.max(.001,f.sc*y),f.sc*(1+u*.08))}else{const e=1-Math.pow(1-u,3);y=f.s?e:e*(1+Math.sin(u*Math.PI)*.25);f.i.scale.set(f.sc,Math.max(.001,f.sc*y),f.sc);if(f.s){const k=Math.min(1,u*2.4);f.s.scale.y=Math.max(.01,k*f.H*(u>.85?(1-u)/.15:1));if(Math.random()<dt*7)snd(900+Math.random()*500,.03)}}
    if(Math.random()<dt*(f.del?26:9)*Math.min(3,f.w*f.d))puff(o.x-HF+Math.random()*f.w,f.del?.1:y*f.H*.8,o.z-HF+Math.random()*f.d,(Math.random()-.5)*.8,.3,(Math.random()-.5)*.8,.6,.06,f.del?0xd8cfc0:0xf4e6c8,0,.1);
    if(u>=1){sc.remove(f.g);FX.splice(i,1);if(!f.del){o.h=0;if(objs.has(o.id))dirtyK.add(o.k)}}}}
const uSuSet=()=>KU.uSu.value.copy(sun.color).multiplyScalar(sun.intensity);let last=0,autoT=0,gloom=0,onFrame=()=>{};
// баяу құрылғыда анықтықты өзі түсіреді
let pr=rd.getPixelRatio(),lag=0,fN=0,fS=0;// кадр 25 мс-тан ұзарса анықтық түседі, 17 мс-тан қысқарса қайтады; тым баяу болса, ауыр сатылары жеңілдейді
const prX=pr;let up8=0,cap8=prX;const setPr=v=>{pr=v;rd.setPixelRatio(pr);resize()};const tune=d=>{if(d>250||document.hidden||Kino.meas){fN=fS=0;return}fN++;fS+=d;if(fN<60)return;const a=fS/fN;fN=fS=0;
  if(a>25){if(up8>0&&up8<4)cap8=Math.max(.75,pr-.25);up8=0;if(pr>.76)setPr(Math.max(.75,pr-.25));else if(++lag>2){lag=0;if(Kino.kq<3)Kino.kq++;else if(a>37)Post.off()}}
  else{lag=0;up8++;if(a<17.4&&up8>5&&pr<cap8-.01){up8=1;setPr(Math.min(cap8,pr+.25))}}};
function frame(ms){requestAnimationFrame(frame);if(!Kino.busy)tick(ms)}
function tick(ms){const TZ=typeof Teniz!='undefined'&&Teniz.on;TZ?Teniz.slow(ms-last):tune(ms-last);const dt=Math.min(.05,(ms-last)/1000||.016),T=ms/1000;last=ms;if(TZ){Teniz.frame(dt);return}
  flushGround(!ready?34:dirtyC.size<1500?8:12);if(!dirtyC.size)chunkLod(dt);if(dirtyK.size){let n=0;for(const k of dirtyK){dirtyK.delete(k);rebuild(k);if(++n>60)break}rd.shadowMap.needsUpdate=true}if(roadsD){scanRoads();Traf.scan()}fxStep(dt);
  if(env.auto){autoT+=dt;if(autoT>35){autoT=0;const k=Object.keys(TIMES);env.time=k[(k.indexOf(env.time)+1)%4];dayUI()}}
  const q=TIMES[env.time],k=1-Math.exp(-dt*1.6),dk=env.weather=='ashyq'?1:.8;cur.s.lerp(tmpC.set(q.s),k);cur.h.lerp(tmpC.set(q.h),k);cur.g.lerp(tmpC.set(q.g),k);cur.w.lerp(tmpC.set(q.w),k);cur.z.lerp(tmpC.set(q.z),k);const gl=env.weather=='ashyq'?0:1;gloom+=(gl-gloom)*k;UN.uHor.value.copy(cur.w).lerp(tmpC.set(0x9aa4ad).multiplyScalar(1-cur.n*.8),gloom*.6);UN.uZen.value.copy(cur.z).lerp(tmpC.set(0x7f8a96).multiplyScalar(1-cur.n*.85),gloom*.7);UN.uDay.value=(1-cur.n*.96)*(1-gloom*.6);skyM.uniforms.T.value=T;skyM.uniforms.C.value=gloom;sc.fog.color.copy(UN.uHor.value);const cd=cam.position.distanceTo(V3.set(view.x,0,view.z));sc.fog.near=70+cd*1.1;sc.fog.far=560+cd*1.6;cur.si+=(q.si*dk-cur.si)*k;cur.hi+=(q.hi-cur.hi)*k;cur.n+=(q.n-cur.n)*k;
  sun.color.copy(cur.s);sun.intensity=cur.si;hemi.color.copy(cur.h);hemi.groundColor.copy(cur.g);hemi.intensity=cur.hi*(1+cur.n*(Hero.on||Drive.on?1.1:0));UN.uNight.value=cur.n;glMat.opacity=cur.n*(Kino.st>3?.3:.75);uSuSet();if(glM)glM.visible=cur.n>.05&&glM.count>0;
  for(const b of B.values())if(b.an.length&&b.set.size&&b.mats)for(const a of b.an){if(!a.mesh)continue;const s=a.a,g=s.osc?Math.sin(T*s.s*2)*s.osc:T*s.s;Eu.set(s.ax=='x'?g:0,s.ax=='y'?g:0,s.ax=='z'?g:0);M5.makeRotationFromEuler(Eu).setPosition(...s.p);const n=b.nv||0;a.mesh.count=n;for(let i=0;i<n;i++)a.mesh.setMatrixAt(i,M4.multiplyMatrices(b.vis[i],M5));if(n)upI(a.mesh,n);a.mesh.visible=n>0}
  Drive.step(dt);Hero.step(dt,T);Park.step();Crash.step(dt);Police.step(dt,T);Traf.step(dt);Air.step(dt,T);Fauna.step(dt,T);Steed.step(dt,T);Qar.step(dt);Sound.step(dt);Site.step(dt,T);sky(T);particles(dt,T);placeCam(dt);Kino.step(dt,T);weather(dt,T);sunFollow();onFrame(dt,T);if(Hero.room){rd.shadowMap.needsUpdate=true;rd.render(Hero.scene,Hero.rc)}else{farGround();cull();Post.draw(dt)}}
