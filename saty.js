'use strict';
// Графика сатыларының шейдер бөлігі: бедер, дымқыл жол, шам жарығы, терезе бөлмесі. Ортақ айнымалылары LU-ға қосылады
const NL=matchMedia('(pointer:coarse)').matches?5:8;
const KU={uKs:{value:0},uHd:{value:0},uWet:{value:0},uRain:{value:0},uTm:{value:0},uMir:{value:0},uRm:{value:0},uRs:{value:new THREE.Vector2(1,1)},uRef:{value:null},uRV:{value:new THREE.Matrix4()},uCub:{value:null},uCp:{value:new THREE.Vector4()},uSt:{value:Array.from({length:NL},()=>new THREE.Vector4())},uSk:{value:0},uS0:{value:null},uS1:{value:null},uM0:{value:new THREE.Matrix4()},uM1:{value:new THREE.Matrix4()},uCell:{value:null},uSu:{value:new THREE.Color()}};
const KG=`
uniform float uKs,uHd,uWet,uRain,uTm,uMir,uRm,uSk;uniform vec2 uRs;uniform sampler2D uS0,uS1;uniform vec4 uSt[${NL}];uniform mat4 uM0,uM1;uniform vec3 uSu;
float k1(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
float k2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(k1(i),k1(i+vec2(1.,0.)),f.x),mix(k1(i+vec2(0.,1.)),k1(i+vec2(1.,1.)),f.x),f.y);}
vec3 camP(){return -vec3(dot(viewMatrix[0].xyz,viewMatrix[3].xyz),dot(viewMatrix[1].xyz,viewMatrix[3].xyz),dot(viewMatrix[2].xyz,viewMatrix[3].xyz));}
float stS(sampler2D t,mat4 m,vec3 p,float d){vec4 q=m*vec4(p,1.);vec2 u=q.xy/q.w*.5+.5;if(q.w<=0.||u.x<.01||u.y<.01||u.x>.99||u.y>.99)return 1.;float s=0.;for(int i=0;i<4;i++){float z=texture2D(t,u+(vec2(mod(float(i),2.),floor(float(i)/2.))-.5)*.006).r;s+=z>0.&&z<d-.03?0.:.25;}return s;}
// жақын көше шамдары: конусы төмен қарайды, ең жақын екеуі көлеңке түсіреді
vec3 strL(vec3 p,vec3 n){if(uKs<3.5||uSt[0].w<.01||p.y>1.1||distance(camP(),p)>(uMir>.5?8.:15.))return vec3(0.);float s=0.;for(int i=0;i<${NL};i++){vec3 L=uSt[i].xyz-p;float d=dot(L,L);if(d>11.5||uSt[i].w<.01)continue;d=sqrt(d);L/=d;float a=1.-d/3.4;a=a*a/(.22+d*d*.75)*smoothstep(.22,.72,L.y)*(max(dot(n,L),0.)*.92+.08)*uSt[i].w;if(a<.003)continue;if(uSk>.5){if(i==0)a*=stS(uS0,uM0,p,d);else if(i==1)a*=stS(uS1,uM1,p,d);}s+=a;}return vec3(1.,.74,.43)*s*.82;}
// биіктіктен бедер: күн мен шам жарығы бетке қарай өзгереді
vec3 bumpN(vec3 n,vec3 p,float h){vec3 a=dFdx(p),b=dFdy(p),r1=cross(b,n),r2=cross(n,a);float d=dot(a,r1);return normalize(abs(d)*n-sign(d)*(dFdx(h)*r1+dFdy(h)*r2)+n*1e-9);}
`;
// жер: асфальт түйірі, жарықшақ, жамау, өшкен сызық, шалшық, айна шағылысы
const KGR=(N,H)=>`
uniform sampler2D uRef,uCell;uniform mat4 uRV;float cls_=0.,hg_=0.,asp_=0.;
vec3 asph(vec3 c){cls_=texture2D(uCell,(vW.xz+${H}.)/${N}.).r;if(uKs<1.5||uMir>.5)return c;vec3 e=camP();float d=distance(e,vW),nr=1.-smoothstep(2.5,9.,d),md=1.-smoothstep(9.,34.,d);if(cls_<.3||cls_>.62&&cls_<.9)return c;
 float l=dot(c,vec3(.33)),wh=smoothstep(.5,.66,l);asp_=(1.-smoothstep(.36,.5,l))*step(.9,cls_);vec2 p=vW.xz;
 float g=k2(p*95.),g2=k2(p*38.+7.);hg_=(g*.0016+g2*.0014)*nr;c*=1.+((g-.5)*.20*nr+(g2-.5)*.07*md);
 if(cls_>.9){vec2 w=p+vec2(k2(p*2.3),k2(p*2.3+9.))*.42;float cr=abs(k2(w*2.1)-.5),c2=abs(k2(w*5.3+31.)-.5),m=smoothstep(.42,.62,k2(p*.55+3.));float ck=max(smoothstep(.016,.003,cr),smoothstep(.02,.004,c2)*.6)*m*asp_*md;c*=1.-.45*ck;hg_-=.004*ck*nr;
  vec2 q=floor(p*vec2(.72,.9)+.13),f=fract(p*vec2(.72,.9)+.13);float pt=step(.84,k1(q+5.))*step(.16,f.x)*step(f.x,.16+.3+.3*k1(q))*step(.2,f.y)*step(f.y,.2+.25+.35*k1(q+2.));c=mix(c,c*.78,pt*asp_*md);hg_+=pt*.0016*nr;
  float ty=k2(p*.9+60.);c*=1.-asp_*.14*ty;c=mix(c,vec3(.33,.335,.345)*(.85+.3*g2),wh*smoothstep(.5,.72,k2(p*13.)*.55+k2(p*3.1+4.)*.5)*.62*step(.9,cls_));}
 return c;}
float drop(vec2 p){float h=0.;for(int k=0;k<2;k++){vec2 q=p*(3.2+float(k)*1.9)+float(k)*7.3,i=floor(q),f=fract(q)-.5;float r=k1(i+3.),t=fract(uTm*(.8+.5*r)+r*9.),d=length(f-(vec2(k1(i),k1(i+8.))-.5)*.4);h+=sin((d-t*.48)*70.)*exp(-pow((d-t*.48)*20.,2.))*(1.-t)*step(.25,r);}return h;}
vec3 wetG(vec3 col,vec3 dif){vec3 N=vec3(0.,1.,0.);if(uKs>1.5&&uMir<.5&&hg_!=0.){vec3 b=bumpN(N,vW,hg_*1.6);float s=max(dot(b,normalize(vec3(-.46,.8,.4))),0.)-.787;col+=dif*uSu*s*.8*getShadowMask();}
 col+=mix(vec3(dot(dif,vec3(.33))),dif,cls_<.3?.62:1.)*strL(vW,N)*(cls_<.3?.75:1.);if(uWet<.01||uKs<2.5||uMir>.5||cls_<.3)return col;
 vec3 e=camP(),V=e-vW;float d=length(V),nv=max(V.y/d,0.);bool wtr=cls_>.62&&cls_<.9;float road=step(.9,cls_);vec2 p=vW.xz;
 float lo=k2(p*.62+20.)*.62+k2(p*1.7+4.)*.38,pd=wtr?1.:smoothstep(.74-.26*uWet,.78-.2*uWet,lo)*mix(.55,1.,road);float wt=wtr?1.:uWet*mix(.55,1.,road);
 col*=1.-wt*(wtr?.12:.40);if(uRm<.5)return col;
 vec2 n=vec2(0.);float nr=1.-smoothstep(3.,8.,d);
 if(uRain>.02&&pd>.1&&nr>0.){float a=drop(p),u=.012;n=vec2(drop(p+vec2(u,0.))-a,drop(p+vec2(0.,u))-a)*uRain*nr*.55;}
 if(wtr){float a=k2(p*3.+uTm*.5);n+=vec2(k2(p*3.+vec2(.2,0.)+uTm*.5)-a,k2(p*3.+vec2(0.,.2)+uTm*.5)-a)*.35;}
 n+=(vec2(k2(p*21.),k2(p*21.+5.))-.5)*.10*(1.-pd)*nr;
 vec4 rq=uRV*vec4(vW.x,0.,vW.z,1.);vec2 uv=rq.xy/rq.w*.5+.5;uv+=n*vec2(.035,.06);
 float R=mix(.085,.0025,pd)*(wtr?2.:1.)*min(1.,2.6/d+.25);vec3 s=vec3(0.);float w=0.;
 for(int i=-${NL>5?6:3};i<=${NL>5?6:3};i++){float t=float(i)/${NL>5?6:3}.,g=exp(-t*t*2.2);vec2 o=vec2((k1(gl_FragCoord.xy+float(i))-.5)*R*.10,t*R);s+=min(texture2D(uRef,clamp(uv+o,.002,.998)).rgb,vec3(2.6))*g;w+=g;}s/=w;
 float F=mix(.05,1.,pow(1.-nv,3.2));F=mix(F*1.25+.05,min(1.,F*1.15+.05),pd)*wt;return col*(1.-F*.85)+s*F;}
`;
// қабырға мен терезе: бөлмесі бар шыны, бөлек түсті жарық, перде
const KMT=`
uniform samplerCube uCub;uniform vec4 uCp;vec3 wC_=vec3(1.,.72,.36);float wL_=1.,hg_=0.;
void winP(vec2 q){float h=k1(q+11.),k=k1(q+47.);wL_=step(.36,h);wC_=(k<.5?vec3(1.,.66,.36):k<.8?vec3(1.,.82,.60):vec3(.62,.80,1.))*(.42+.95*h*h);}
vec3 room(vec2 uv,vec2 sz,vec3 r,vec2 id,float lit,float day){vec2 p=fract(uv);vec3 k=vec3(r.x/sz.x,r.y/sz.y,max(r.z,.02)/.30);float tx=((k.x>0.?1.:0.)-p.x)/(abs(k.x)<1e-4?1e-4:k.x),ty=((k.y>0.?1.:0.)-p.y)/(abs(k.y)<1e-4?1e-4:k.y),tz=1./k.z,t=min(min(tx,ty),tz);vec3 h=vec3(p,0.)+k*t;float a=k1(id+71.);
 vec3 w=mix(vec3(.74,.66,.54),vec3(.52,.62,.66),step(.6,a)),c=w*.78;if(t==tz){float f=step(h.y,.24+.3*k1(id+floor(h.x*3.)))*step(.3,k1(id+floor(h.x*3.)+5.));c=mix(w,vec3(.24,.15,.10),f*.85);vec2 g=abs(h.xy-vec2(.5+.2*a,.66));c=mix(c,vec3(.75,.3,.2)*(.5+a),step(g.x,.11)*step(g.y,.09)*(1.-f));}else if(t==ty)c=k.y>0.?vec3(.86,.84,.8):vec3(.33,.2,.12)*(.8+.3*step(.5,fract(h.x*5.)));
 c*=.45+.55*(1.-h.z*.5);float cu=k1(id+29.);if(cu>.55){float o=cu>.86?.5:.2,e=min(p.x,1.-p.x);if(e<o)c=mix(vec3(.60,.42,.34),vec3(.80,.76,.66),step(.66,cu))*(.84+.12*sin(p.x*58.));}
 return c*(lit*wC_*1.5+(1.-lit)*(day*.34+vec3(.050,.066,.092)));}
`;
