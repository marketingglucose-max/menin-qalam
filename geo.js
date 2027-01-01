'use strict';
// Геометрия құрастырғыш: барлық модельдер кодпен салынады.
// fx: 0 қарапайым, 1..1.4 терезе (түнде жанады), 2 жапырақ (маусымға қарай өзгереді), 3 шам
const TAU=Math.PI*2;
class Geo{
  constructor(){this.p=[];this.n=[];this.c=[];this.f=[];this.m=new THREE.Matrix4();this.seed=7;if(Geo.lod){this.lite=1;this.lo=Geo.lod}}
  // алыс үлгіде көзге ілінбейтін ұсақ бөлшек салынбайды
  sm(a){const e=this.m.elements;return a*Math.sqrt(e[0]*e[0]+e[1]*e[1]+e[2]*e[2])<this.lo}
  rnd(){this.seed=(this.seed*16807)%2147483647;return this.seed/2147483647}
  v(a,n,col,k,fx){
    const e=this.m.elements,x=a[0],y=a[1],z=a[2],i=n[0],j=n[1],l=n[2],p=this.p,o=this.n,c=this.c;
    p.push(e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14]);
    const a1=e[0]*i+e[4]*j+e[8]*l,b1=e[1]*i+e[5]*j+e[9]*l,c1=e[2]*i+e[6]*j+e[10]*l,q=1/(Math.sqrt(a1*a1+b1*b1+c1*c1)||1),h=k/255;
    o.push(a1*q,b1*q,c1*q);c.push((col>>16&255)*h,(col>>8&255)*h,(col&255)*h);this.f.push(fx)
  }
  tri(a,b,c,col,fx=0,ka=1,kb=1,kc=1,ns){
    let n;if(!ns){const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],w=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];
      n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];if(!(n[0]||n[1]||n[2]))return}
    this.v(a,ns?ns[0]:n,col,ka,fx);this.v(b,ns?ns[1]:n,col,kb,fx);this.v(c,ns?ns[2]:n,col,kc,fx)
  }
  quad(a,b,c,d,col,fx=0,lo=1,hi=1,ns){
    this.tri(a,b,c,col,fx,lo,lo,hi,ns&&[ns[0],ns[1],ns[2]]);this.tri(a,c,d,col,fx,lo,hi,hi,ns&&[ns[0],ns[2],ns[3]])
  }
  at(x,y,z,ry,fn,s=1,rx=0,rz=0){
    const o=this.m.clone(),t=new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx,ry,rz,'YXZ'));
    t.scale(new THREE.Vector3(s,s,s));t.setPosition(x,y,z);this.m.multiply(t);fn(this);this.m=o;return this
  }
  frus(x,y,z,w,d,w2,d2,h,col,fx=0,lo=.86){if(this.lo&&this.sm(Math.max(w,d,h,w2,d2)))return this;
    const a=w/2,b=d/2,c=w2/2,e=d2/2,t=y+h;if(!fx&&h>=.3&&Math.max(w,d)>=.5)fx=8;if(fx>=1&&fx<1.22&&h>=.45&&Math.max(w,d)>=.6)fx=1.25; // 1.25 — шыны қабырға, 8 — қабырға (сылақ/кірпіш өрнегі)
    const A=[x-a,y,z+b],B=[x+a,y,z+b],C=[x+a,y,z-b],D=[x-a,y,z-b],E=[x-c,t,z+e],F=[x+c,t,z+e],G=[x+c,t,z-e],H=[x-c,t,z-e];
    this.quad(A,B,F,E,col,fx,lo);this.quad(B,C,G,F,col,fx,lo);this.quad(C,D,H,G,col,fx,lo);this.quad(D,A,E,H,col,fx,lo);
    if(w2&&d2)this.quad(E,F,G,H,col,fx);return this
  }
  box(x,y,z,w,h,d,col,fx=0){return this.frus(x,y,z,w,d,w,d,h,col,fx,h>.15?.84:1)}
  cyl(x,y,z,r0,r1,h,col,seg=12,fx=0,cap=true){if(this.lo){if(this.sm(Math.max(r0*2,r1*2,h)))return this;seg=Math.min(seg,Math.max(r0,r1)>.4?14:6)}if(fx>=1&&fx<1.22&&h>=.45&&r0>=.3)fx=1.25;
    const sl=(r0-r1)/(h||1),sm=seg>8;
    for(let i=0;i<seg;i++){
      const a=i/seg*TAU,b=(i+1)/seg*TAU,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
      const na=[ca,sl,sa],nb=[cb,sl,sb];
      this.quad([x+cb*r0,y,z+sb*r0],[x+ca*r0,y,z+sa*r0],[x+ca*r1,y+h,z+sa*r1],[x+cb*r1,y+h,z+sb*r1],col,fx,h>.15?.86:1,1,sm?[nb,na,na,nb]:null);
      if(cap&&r1>.001)this.tri([x,y+h,z],[x+cb*r1,y+h,z+sb*r1],[x+ca*r1,y+h,z+sa*r1],col,fx)
    }return this
  }
  cone(x,y,z,r,h,col,seg=10,fx=0){return this.cyl(x,y,z,r,0,h,col,seg,fx)}
  // бүйірден қарағандағы пішін: [[r,y],...] айналдыру
  lathe(x,y,z,pts,col,seg=14,fx=0){for(let i=0;i<pts.length-1;i++)this.cyl(x,y+pts[i][1],z,pts[i][0],pts[i+1][0],pts[i+1][1]-pts[i][1]||.001,Array.isArray(col)?col[i%col.length]:col,seg,fx,i==pts.length-2);return this}
  sph(x,y,z,r,col,o={},fx=0){if(this.lo&&this.sm(r*2))return this;
    const L=this.lite,sy=o.sy||1,seg=L?5:o.seg||12,R=L?3:o.half?4:(o.seg&&o.seg<9?5:7),m=o.half?Math.PI/2:Math.PI;
    const P=(i,j)=>{const t=i/R*m,a=j/seg*TAU;return[Math.sin(t)*Math.cos(a),Math.cos(t),Math.sin(t)*Math.sin(a)]};
    for(let i=0;i<R;i++)for(let j=0;j<seg;j++){
      const n=[P(i+1,j+1),P(i+1,j),P(i,j),P(i,j+1)],q=n.map(k=>[x+k[0]*r,y+k[1]*r*sy,z+k[2]*r]);
      const cl=o.alt&&(j>>(o.step||0))%2?o.alt:col;
      if(i)this.quad(q[0],q[1],q[2],q[3],cl,fx,1,1,n);else this.tri(q[0],q[1],q[2],cl,fx,1,1,1,[n[0],n[1],n[2]])
    }return this
  }
  dome(x,y,z,r,col,sy=1,o={}){return this.sph(x,y,z,r,col,{half:1,sy,...o},o.fx||0)}
  onion(x,y,z,r,col,alt){return this.lathe(x,y,z,[[r*.7,0],[r,r*.45],[r*.95,r*.9],[r*.55,r*1.4],[r*.15,r*1.8],[0,r*2.3]],alt?[col,alt]:col,12)}
  leaf(x,y,z,r,col,sy=1,fx=2,bare){
    const gn=col>>8&255,lf=fx==2||!fx&&gn>(col>>16)*1.12&&gn>(col&255)*1.05||!fx&&Math.max(col>>16,gn,col&255)-Math.min(col>>16,gn,col&255)>118;if(lf&&!bare&&!this.lite&&r>.045)tufts(this,[[x,y,z,r*1.03,sy]],r,col,fx,Math.round((30+Math.min(190,r*r*1900))*(Geo.q||1)),Math.min(.05,r*.14+.006));
    if(this.lite)return this.sph(x,y,z,r,col,{sy},fx);
    const J=(a)=>{const h=Math.sin(a[0]*12.9+a[1]*78.2+a[2]*37.7+x*9+z*5)*43758.5;return .9+.2*(h-Math.floor(h))};
    for(const t of ICO){const q=t.map(a=>{const k=r*J(a);return[x+a[0]*k,y+a[1]*k*sy,z+a[2]*k]});const s=.86+.14*(t[0][1]+1)/2;this.tri(q[0],q[1],q[2],col,fx,s,s,s,fx==2?t.map(a=>[a[0],a[1]+.15,a[2]]):undefined)}
    return this
  }
  gable(x,y,z,w,h,d,col,wall=0xffffff,o=.07){
    const W=w/2,D=d/2+o,X=W+o,l=-h*o/(d/2);
    const n=this.lite?1:Math.max(3,Math.min(9,Math.round(Math.hypot(D,h)/.11))),e=.014;
    for(let i=0;i<n;i++){const a=i/n,c=(i+1)/n,Y=t=>y+l+(h-l)*t,k=i%2?1:.93;for(const s of[1,-1]){const p=[x-X*s,Y(a)+e,z+D*(1-a)*s],q=[x+X*s,Y(a)+e,z+D*(1-a)*s];
      this.quad(p,q,[x+X*s,Y(c),z+D*(1-c)*s],[x-X*s,Y(c),z+D*(1-c)*s],col,0,k*.93,k);this.quad([p[0],p[1]-e*1.6,p[2]],[q[0],q[1]-e*1.6,q[2]],q,p,col,0,.7,.7)}}
    this.line([x-X-.01,y+h+.012,z],[x+X+.01,y+h+.012,z],.022,col);
    this.tri([x+W,y,z+d/2],[x+W,y,z-d/2],[x+W,y+h-.01,z],wall);this.tri([x-W,y,z-d/2],[x-W,y,z+d/2],[x-W,y+h-.01,z],wall);
    for(const s of[-1,1])for(const e of[-1,1])this.line([x+X*s,y+l,z+D*e],[x+X*s,y+h,z],.018,0xfff6e4);
    return this
  }
  gableZ(x,y,z,w,h,d,col,wall,o){return this.at(x,y,z,Math.PI/2,b=>b.gable(0,0,0,d,h,w,col,wall,o))}
  hip(x,y,z,w,h,d,col,o=.07){const a=w+o*2,b=d+o*2,m=Math.min(a,b);this.box(x,y-.03,z,a,.04,b,0xfff6e4);const n=this.lite?1:Math.max(3,Math.min(8,Math.round(Math.hypot(m/2,h)/.12))),W2=Math.max(a-m,.01),D2=Math.max(b-m,.01),L=(p,q,t)=>p+(q-p)*t;
    for(let i=0;i<n;i++){const t=i/n,u=(i+1)/n,e=.022;this.frus(x,y+h*t,z,L(a,W2,t)+e,L(b,D2,t)+e,L(a,W2,u),L(b,D2,u),h/n,col,0,i%2?.97:.88)}
    if(W2>.02||D2>.02)this.box(x,y+h-.012,z,W2+.04,.03,D2+.04,col);return this}
  line(a,b,r,col,fx=0){if(this.lo&&this.sm(r*5))return this;
    const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],L=Math.hypot(...d);if(L<1e-4)return this;
    const u=d.map(k=>k/L),up=Math.abs(u[1])>.95?[1,0,0]:[0,1,0];
    let s=[u[1]*up[2]-u[2]*up[1],u[2]*up[0]-u[0]*up[2],u[0]*up[1]-u[1]*up[0]];const q=Math.hypot(...s);s=s.map(k=>k/q*r);
    const t=[s[1]*u[2]-s[2]*u[1],s[2]*u[0]-s[0]*u[2],s[0]*u[1]-s[1]*u[0]];
    const c=[[1,1],[-1,1],[-1,-1],[1,-1]].map(k=>[0,1,2].map(i=>s[i]*k[0]+t[i]*k[1]));
    for(let i=0;i<4;i++){const e=c[i],f=c[(i+1)%4],P=(p,o)=>[p[0]+o[0],p[1]+o[1],p[2]+o[2]];this.quad(P(a,e),P(a,f),P(b,f),P(b,e),col,fx)}
    return this
  }
  path(pts,r,col,fx){for(let i=0;i<pts.length-1;i++)this.line(pts[i],pts[i+1],r,col,fx);return this}
  ring(x,y,z,R,r,col,seg=20,flat=true,fx=0){const q=[];for(let i=0;i<=seg;i++){const a=i/seg*TAU;q.push(flat?[x+Math.cos(a)*R,y,z+Math.sin(a)*R]:[x+Math.cos(a)*R,y+Math.sin(a)*R,z])}return this.path(q,r,col,fx)}
  // қабырғадағы тік төртбұрыш; dir 0:+z 1:+x 2:-z 3:-x
  rect(x,y,z,dir,w,h,col,fx=0){if(this.lo&&this.sm(Math.max(w,h)))return this;const r=[[1,0],[0,-1],[-1,0],[0,1]][dir],a=r[0]*w/2,b=r[1]*w/2;return this.quad([x-a,y,z-b],[x+a,y,z+b],[x+a,y+h,z+b],[x-a,y+h,z-b],col,fx),this}
  win(x,y,z,dir,w,h,col=0x8fd3f0,fr=0xffffff){if(this.lo){const o=[[0,1],[1,0],[0,-1],[-1,0]][dir];return this.rect(x+o[0]*.012,y,z+o[1]*.012,dir,w,h,col,1+this.rnd()*.4)}
    const o=[[0,1],[1,0],[0,-1],[-1,0]][dir];
    if(fr!=null)this.rect(x+o[0]*.008,y-.02,z+o[1]*.008,dir,w+.045,h+.045,fr);
    const X=x+o[0]*.016,Z=z+o[1]*.016,r=[[1,0],[0,-1],[-1,0],[0,1]][dir],P=(a,b,k=0)=>[X+r[0]*a+o[0]*k,y+b,Z+r[1]*a+o[1]*k],f=1+this.rnd()*.4;
    this.quad(P(-w/2,0),P(w/2,0),P(w/2,h),P(-w/2,h),col,f,.8,1.06);
    if(fr!=null){this.quad(P(-w*.42,h*.12,.003),P(-w*.2,h*.12,.003),P(w*.12,h*.92,.003),P(-w*.1,h*.92,.003),0xdff4fc,f);
      if(w>.11&&h>.11){this.quad(P(-.007,0,.006),P(.007,0,.006),P(.007,h,.006),P(-.007,h,.006),fr);if(h>.16)this.quad(P(-w/2,h*.6,.006),P(w/2,h*.6,.006),P(w/2,h*.6+.013,.006),P(-w/2,h*.6+.013,.006),fr)}
      const s=w/2+.035,q=.035;this.quad(P(-s,-.03,q),P(s,-.03,q),P(s,-.005,q),P(-s,-.005,q),fr,0,.9);this.quad(P(-s,-.005,q),P(s,-.005,q),P(s,-.005,0),P(-s,-.005,0),fr)}
    return this
  }
  wins(x,y,z,w,d,fl,fh,o={}){
    const ww=o.w||.15,wh=o.h||fh*.5,st=o.step||.34;
    for(let f=0;f<fl;f++)for(let s=0;s<4;s++){
      const L=s%2?d:w,n=Math.max(1,Math.floor((L-.06)/st));
      for(let i=0;i<n;i++){const t=(i-(n-1)/2)*(L/n);if(o.skip&&o.skip(f,s,i,n))continue;
        const q=[[t,d/2],[w/2,-t],[-t,-d/2],[-w/2,t]][s];this.win(x+q[0],y+f*fh+fh*.28,z+q[1],s,ww,wh,o.c,o.fr===undefined?0xffffff:o.fr)}
    }return this
  }
  // шыны белдеу (зәулім үйлерге)
  bands(x,y,z,w,d,fl,fh,col,k=.62){
    for(let f=0;f<fl;f++)for(let s=0;s<4;s++){const L=(s%2?d:w)*.94,n=Math.max(1,Math.round(L/.45));
      for(let i=0;i<n;i++){const t=(i-(n-1)/2)*(L/n),q=[[t,d/2+.01],[w/2+.01,-t],[-t,-d/2-.01],[-w/2-.01,t]][s];this.rect(x+q[0],y+f*fh+fh*.2,z+q[1],s,L/n*.93,fh*k,col,1+this.rnd()*.4)}}
    return this
  }
  door(x,z,dir=0,col=0x8a4b2a,w=.17,h=.3,y=0){if(this.lo)return this.rect(x+[0,.02,0,-.02][dir],y,z+[.02,0,-.02,0][dir],dir,w,h,col);const o=[[0,1],[1,0],[0,-1],[-1,0]][dir];this.rect(x+o[0]*.01,y,z+o[1]*.01,dir,w+.05,h+.03,0xffffff);this.rect(x+o[0]*.02,y,z+o[1]*.02,dir,w,h,col);const r=[[1,0],[0,-1],[-1,0],[0,1]][dir];if(w>.12&&h>.2){for(const s of[-1,1])this.rect(x+o[0]*.024+r[0]*s*w*.22,y+h*.1,z+o[1]*.024+r[1]*s*w*.22,dir,w*.3,h*.32,0xffffff&col,0);for(const s of[-1,1])this.rect(x+o[0]*.026+r[0]*s*w*.22,y+h*.56,z+o[1]*.026+r[1]*s*w*.22,dir,w*.28,h*.3,0xffe2a0,1.1);this.box(x+o[0]*.035+r[0]*w*.36,y+h*.46,z+o[1]*.035+r[1]*w*.36,.02,.02,.02,0xf5bd2e)}return this}
  // жазық шатырдың ернеуі мен жабдығы
  deck(x,y,z,w,d,rim,floor=0xb9b5aa){this.box(x,y,z,w-.06,.012,d-.06,floor);const h=.07,t=.05;this.box(x,y,z+d/2-t/2,w,h,t,rim);this.box(x,y,z-d/2+t/2,w,h,t,rim);this.box(x-w/2+t/2,y,z,t,h,d-t*2,rim);this.box(x+w/2-t/2,y,z,t,h,d-t*2,rim);
    if(w>.9&&d>.7){this.box(x-w*.26,y+.01,z-d*.2,.26,.13,.2,0xdfe3e6);this.cyl(x-w*.26,y+.14,z-d*.2,.07,.07,.015,0x4a4f5c,8);for(let i=0;i<3;i++)this.rect(x-w*.26,y+.03+i*.03,z-d*.2+.102,0,.2,.012,0x8a929a);this.box(x+w*.27,y+.01,z-d*.22,.22,.05,.3,0xffffff);this.box(x+w*.27,y+.06,z-d*.22,.18,.012,.26,0x9adcf0,1.2);this.cyl(x+w*.02,y+.01,z-d*.28,.03,.03,.14,0x9aa0a8,6);this.cyl(x+w*.02,y+.15,z-d*.28,.05,.03,.03,0x9aa0a8,6)}return this}
  // эллипсоид
  ell(x,y,z,rx,ry,rz,col,o={},fx=0){if(this.lo&&this.sm(Math.max(rx,ry,rz)*2))return this;const seg=this.lo?6:o.seg||10,R=this.lo?4:o.r||6;const P=(i,j)=>{const t=i/R*Math.PI,a=j/seg*TAU;return[Math.sin(t)*Math.cos(a),Math.cos(t),Math.sin(t)*Math.sin(a)]};
    for(let i=0;i<R;i++)for(let j=0;j<seg;j++){const u=[P(i+1,j+1),P(i+1,j),P(i,j),P(i,j+1)],q=u.map(k=>[x+k[0]*rx,y+k[1]*ry,z+k[2]*rz]),n=u.map(k=>[k[0]/rx,k[1]/ry,k[2]/rz]),lo=.84+.16*(1-(i+1)/R),hi=.84+.16*(1-i/R);
      if(i)this.quad(q[0],q[1],q[2],q[3],col,fx,lo,hi,n);else this.tri(q[0],q[1],q[2],col,fx,lo,lo,hi,[n[0],n[1],n[2]])}return this}
  // жұмыр мүше (аяқ, мойын, бұтақ)
  limb(a,b,r0,r1,col,seg=7,fx=0){if(this.lo){if(this.sm(Math.max(r0,r1)*5))return this;seg=4}const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],L=Math.hypot(...d)||1,u=d.map(k=>k/L),up=Math.abs(u[1])>.95?[1,0,0]:[0,1,0];let s=[u[1]*up[2]-u[2]*up[1],u[2]*up[0]-u[0]*up[2],u[0]*up[1]-u[1]*up[0]];const q=Math.hypot(...s);s=s.map(k=>k/q);const t=[s[1]*u[2]-s[2]*u[1],s[2]*u[0]-s[0]*u[2],s[0]*u[1]-s[1]*u[0]];
    const N=i=>{const g=i/seg*TAU,c=Math.cos(g),n=Math.sin(g);return[0,1,2].map(k=>s[k]*c+t[k]*n)},A=(p,n,r)=>p.map((k,i)=>k+n[i]*r);for(let i=0;i<seg;i++){const n=N(i),m=N(i+1);this.quad(A(a,n,r0),A(a,m,r0),A(b,m,r1),A(b,n,r1),col,fx,.92,1,[n,m,m,n]);if(r1>.004)this.tri(A(b,n,r1),A(b,m,r1),b,col,fx)}return this}
  // биіктік торы: H(x,z) биіктік, C(y,тіктік,x,z) түс
  hill(w,d,n,H,C,fx=0){if(this.lo)n=Math.ceil(n/2);const X=i=>(i/n-.5)*w,Z=j=>(j/n-.5)*d,p=(i,j)=>[X(i),H(X(i),Z(j)),Z(j)];for(let i=0;i<n;i++)for(let j=0;j<n;j++){const a=p(i,j),b=p(i+1,j),c=p(i+1,j+1),e=p(i,j+1);for(const t of(i+j)%2?[[a,e,c],[a,c,b]]:[[a,e,b],[e,c,b]]){const y=Math.max(t[0][1],t[1][1],t[2][1]),m=Math.min(t[0][1],t[1][1],t[2][1]);if(y<.012)continue;const k=C((y+m)/2,(y-m)/(w/n),t[0][0],t[0][2]);this.tri(t[0],t[1],t[2],k[0]===undefined?k:k[0],k[1]||fx)}}return this}
  // қималар бойынша тегіс корпус: S=[{z,y,rx,ry,p}], C(i,sin,cos) -> түс не [түс,fx]
  loft(S,C,seg=16){if(this.lo)seg=Math.min(seg,10);const f=typeof C=='function'?C:()=>[C,4],sg=(v,p)=>Math.sign(v)*Math.pow(Math.abs(v),2/p),P=(s,j)=>{const a=(j+.5)/seg*TAU,c=Math.cos(a),n=Math.sin(a),p=s.p||2;return[(s.x||0)+s.rx*sg(c,p),s.y+s.ry*sg(n,p),s.z]},
    N=(i,j)=>{const s=S[i],a=(j+.5)/seg*TAU,q=S[Math.min(S.length-1,i+1)],o=S[Math.max(0,i-1)],dz=q.z-o.z||1e-3,c=Math.cos(a),n=Math.sin(a),k=(s.p||2)>3?3:1,nx=sg(c,2/k),ny=sg(n,2/k),l=Math.hypot(nx,ny)||1,sl=-((q.rx-o.rx)*Math.abs(nx/l)+(q.y+q.ry*Math.sign(n)-o.y-o.ry*Math.sign(n))*ny/l)/dz;return[nx/l,ny/l,Math.max(-4,Math.min(4,sl))]};
    for(let i=0;i<S.length-1;i++)for(let j=0;j<seg;j++){const a=(j+1)/seg*TAU,c=f(i,Math.sin(a),Math.cos(a)),q=Array.isArray(c)?c:[c,4];this.quad(P(S[i],j),P(S[i],j+1),P(S[i+1],j+1),P(S[i+1],j),q[0],q[1],1,1,[N(i,j),N(i,j+1),N(i+1,j+1),N(i+1,j)])}
    for(const[i,z]of[[0,-1],[S.length-1,1]]){const s=S[i];if(s.rx<.004)continue;const c=f(Math.min(i,S.length-2),0,0),q=Array.isArray(c)?c:[c,4];for(let j=0;j<seg;j++)this.tri([s.x||0,s.y,s.z],P(s,j),P(s,j+1),q[0],q[1],1,1,1,[[0,0,z],[0,0,z],[0,0,z]])}return this}
  build(){const g=new THREE.BufferGeometry(),A=(n,a,k)=>g.setAttribute(n,new THREE.BufferAttribute(new Float32Array(a),k));
    A('position',this.p,3);A('normal',this.n,3);A('color',this.c,3);A('fx',this.f,1);g.computeBoundingBox();g.computeBoundingSphere();return g}
}
const ICO=(()=>{const g=new THREE.IcosahedronGeometry(1,1),p=(g.index?g.toNonIndexed():g).attributes.position,o=[];for(let i=0;i<p.count;i+=3)o.push([0,1,2].map(k=>[p.getX(i+k),p.getY(i+k),p.getZ(i+k)]));return o})();
