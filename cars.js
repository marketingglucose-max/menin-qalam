'use strict';
// Шынайы көліктер: корпус қималардан тегіс бет болып шығады, дөңгелек ойығы, шамы, есігі, шынысы бөлек
const Auto=(()=>{
  const cl=(t,a=0,b=1)=>Math.max(a,Math.min(b,t));
  // нүктелер арқылы өтетін, асып кетпейтін қисық
  function ip(P,z){const n=P.length;if(z<=P[0][0])return P[0][1];if(z>=P[n-1][0])return P[n-1][1];let i=0;while(z>P[i+1][0])i++;const d=k=>k<0||k>n-2?null:(P[k+1][1]-P[k][1])/(P[k+1][0]-P[k][0]),m=k=>{const a=d(k-1),b=d(k);return a===null?b:b===null?a:a*b<=0?0:2*a*b/(a+b)},h=P[i+1][0]-P[i][0],t=(z-P[i][0])/h,u=t*t,v=u*t;return(2*v-3*u+1)*P[i][1]+(v-2*u+t)*h*m(i)+(3*u-2*v)*P[i+1][1]+(v-u)*h*m(i+1)}
  const nrm=v=>{const l=Math.hypot(...v)||1;return v.map(k=>k/l)},crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
  const GLS=0x1c262d,BLK=0x15171b,CHR=0xc9ced3,PLT=0xf4f4ee;
  // жарық дұрыс түсуі үшін бет реті нормальға сай болуы керек
  const Qd=(b,p,c,f,M)=>{const u=sub(p[2],p[0]),v=sub(p[3],p[1]),n=crs(u,v);n[0]*M[0][0]+n[1]*M[0][1]+n[2]*M[0][2]<0?b.quad(p[1],p[0],p[3],p[2],c,f,1,1,[M[1],M[0],M[3],M[2]]):b.quad(p[0],p[1],p[2],p[3],c,f,1,1,M)};
  // S: top/belt/hw/sill — [z,мән] нүктелері; ax — дөңгелек осьтері; cab — кабина пішіні [артқы түп, төбе арты, төбе алды, алдыңғы түп]
  const base={r:.0385,sill:[[-.26,.04],[-.2,.031],[.2,.031],[.26,.037]],wb:.0875,wt:.068,pil:[-.032],dr:[.077,-.033,-.115],rows:0};
  const TY={
    sedan:{ax:[.158,-.152],top:[[-.258,.088],[-.25,.103],[-.235,.109],[-.18,.112],[.1,.109],[.17,.1],[.225,.088],[.25,.076],[.258,.064]],belt:[[-.258,.079],[-.24,.095],[-.15,.101],[.09,.098],[.18,.09],[.235,.079],[.258,.06]],hw:[[-.258,.074],[-.248,.088],[-.21,.096],[-.1,.1],[.08,.1],[.18,.0975],[.23,.09],[.25,.079],[.258,.066]],cab:[[-.205,.111],[-.103,.1535],[.012,.1565],[.112,.107]],pil:[-.036],qz:-.128},
    lux:{r:.041,ax:[.172,-.162],top:[[-.275,.09],[-.266,.107],[-.25,.114],[-.19,.117],[.1,.114],[.18,.106],[.24,.095],[.268,.083],[.275,.07]],belt:[[-.275,.082],[-.25,.1],[-.15,.105],[.09,.103],[.19,.096],[.25,.086],[.275,.066]],hw:[[-.275,.078],[-.264,.092],[-.22,.1],[-.1,.104],[.08,.104],[.19,.102],[.245,.095],[.268,.084],[.275,.072]],cab:[[-.222,.116],[-.12,.1575],[.008,.161],[.118,.112]],pil:[-.045],qz:-.148,wb:.091,wt:.07,dr:[.082,-.044,-.135],gr:2},
    hatch:{ax:[.142,-.138],top:[[-.226,.1],[-.22,.112],[-.18,.114],[.08,.11],[.15,.102],[.195,.09],[.22,.076],[.227,.062]],belt:[[-.226,.09],[-.2,.1],[.08,.099],[.16,.091],[.205,.08],[.227,.06]],hw:[[-.226,.08],[-.216,.09],[-.17,.097],[0,.099],[.14,.097],[.2,.089],[.22,.079],[.227,.066]],cab:[[-.216,.112],[-.172,.158],[.0,.165],[.1,.108]],pil:[-.05],qz:-.128,dr:[.066,-.047,-.12],hb:1},
    suv:{r:.047,ax:[.162,-.156],sill:[[-.258,.056],[-.2,.045],[.2,.045],[.258,.053]],top:[[-.256,.118],[-.25,.132],[-.18,.135],[.09,.132],[.17,.126],[.225,.115],[.25,.1],[.257,.084]],belt:[[-.256,.106],[-.23,.119],[.09,.119],[.18,.113],[.235,.102],[.257,.08]],hw:[[-.256,.088],[-.246,.099],[-.2,.105],[0,.107],[.17,.105],[.23,.098],[.25,.088],[.257,.076]],cab:[[-.246,.133],[-.205,.187],[.012,.195],[.105,.13]],pil:[-.045],qz:-.142,wb:.095,wt:.079,dr:[.074,-.042,-.13],hb:1,cl:1,rail:1,gr:1},
    sport:{r:.0405,ax:[.156,-.15],sill:[[-.25,.036],[-.2,.026],[.2,.026],[.258,.03]],top:[[-.25,.092],[-.243,.103],[-.19,.106],[-.1,.102],[.08,.0985],[.17,.0935],[.225,.077],[.25,.06],[.26,.047]],belt:[[-.25,.08],[-.23,.093],[-.14,.096],[0,.092],[.09,.092],[.16,.0905],[.215,.074],[.26,.044]],hw:[[-.25,.084],[-.24,.096],[-.17,.106],[-.04,.1],[.07,.1],[.16,.104],[.22,.096],[.248,.084],[.26,.066]],cab:[[-.2,.103],[-.075,.1275],[.005,.131],[.115,.0965]],pil:[],qz:-.058,wb:.083,wt:.062,dr:[.068,-.055],sp:1},
    van:{r:.043,ax:[.17,-.155],sill:[[-.265,.045],[-.2,.036],[.2,.036],[.265,.042]],top:[[-.265,.128],[-.258,.135],[.14,.13],[.2,.121],[.24,.106],[.26,.088],[.266,.07]],belt:[[-.265,.112],[.12,.115],[.19,.106],[.24,.092],[.266,.066]],hw:[[-.265,.097],[-.257,.102],[0,.104],[.18,.103],[.235,.097],[.257,.085],[.266,.072]],cab:[[-.263,.13],[-.252,.222],[.075,.224],[.188,.122]],pil:[-.09,.036],qz:-.225,wb:.1005,wt:.0915,dr:[.13,.036,-.09],hb:1,slab:1},
    pickup:{r:.05,ax:[.182,-.172],sill:[[-.29,.06],[-.2,.048],[.2,.048],[.285,.056]],top:[[-.29,.126],[-.283,.131],[.11,.131],[.19,.126],[.25,.115],[.277,.1],[.285,.084]],belt:[[-.29,.118],[-.27,.121],[.11,.119],[.2,.113],[.26,.102],[.285,.08]],hw:[[-.29,.098],[-.28,.104],[0,.107],[.19,.105],[.255,.098],[.277,.089],[.285,.078]],cab:[[-.098,.13],[-.07,.189],[.03,.194],[.118,.13]],pil:[-.02],qz:-.058,wb:.095,wt:.079,dr:[.085,-.018,-.088],bed:1,gr:1,cl:1}
  };TY.taxi=TY.police=TY.sedan;
  function body(b,c,k){
    const S={...base,...TY[k]},L=b.lite,r=S.r,Ra=r*1.17,z0=S.top[0][0],z1=S.top[S.top.length-1][0],dk=mix(c,0,.32);
    const arch=z=>{let y=0;for(const a of S.ax){const d=Math.abs(z-a);if(d<Ra)y=Math.max(y,r+Math.sqrt(Ra*Ra-d*d))}return y};
    let Z=[z0,z0+.004,z0+.011,z0+.022,z0+.04,z1-.04,z1-.022,z1-.011,z1-.004,z1];if(!L)Z.push(z0+.03,z1-.03,z1-.016,z0+.016);for(let i=1,n=L?6:15;i<n;i++)Z.push(z0+.04+(z1-z0-.08)*i/n);for(const a of S.ax)for(let i=0,n=L?6:14;i<=n;i++)Z.push(a-Math.cos(i/n*Math.PI)*Ra*.9999);Z.sort((a,b)=>a-b);Z=Z.filter((z,i)=>!i||z-Z[i-1]>.0012);
    const J=[[.945,0],[.985,.14],[1,.42],[.994,.64],[.972,.86],[.938,1]],K=L?[0,2,4,5]:[0,1,2,3,4,5];
    const sec=z=>{const h=ip(S.belt,z),sl=ip(S.sill,z),w=ip(S.hw,z),tp=ip(S.top,z),fl=S.ax.reduce((m,a)=>Math.max(m,Math.exp(-Math.pow((Math.abs(z-a)/Ra-.95)/.3,2))),0)*.0028,P=K.map(i=>[w*J[i][0]+(J[i][1]<.8?fl:0),sl+(h-sl)*J[i][1],z]);P.push([w*.86,h+(tp-h)*.5,z]);if(!L)P.push([w*.68,h+(tp-h)*.86,z],[w*.36,tp-.0004,z]);P.push([0,tp,z]);return P};
    const G=Z.map(sec),A=Z.map(arch),n=G[0].length;
    // ойыққа түскен нүктелерді доғаға дейін көтереді
    const Q=G.map((P,i)=>{const y=A[i];return P.map((p,j)=>{if(p[1]>=y||j>=K.length)return p;let q=j;while(q<n-2&&P[q+1][1]<y)q++;const a=P[q],e=P[q+1],t=cl((y-a[1])/(e[1]-a[1]||1));return[a[0]+(e[0]-a[0])*t,y,p[2]]})});
    const N=G.map((P,i)=>P.map((p,j)=>{const a=G[Math.min(G.length-1,i+1)][j],e=G[Math.max(0,i-1)][j],u=P[Math.min(n-1,j+1)],v=P[Math.max(0,j-1)];let q=nrm(crs(sub(u,v),sub(a,e)));if(j==n-1)q=nrm([0,q[1],q[2]]);return q[0]<-.001&&j<n-1?q.map(k=>-k):q}));
    const hl=S.sp?[.6,.86]:[.64,1],col=(i,j,z)=>{const t=J[K[j]]?J[K[j]][1]:2,F=z1-z,B=z-z0;
      if(S.cl&&t<.14)return[BLK,0];if(t<.14)return[mix(c,0,.45),4];
      if(!S.slab&&B<.03&&t>=.64&&t<1&&B>.0)return B<.026?[0xa81814,3]:[c,4];
      if(F<(S.slab?.04:.034)&&t>=hl[0]-.01&&t<hl[1])return F>.0&&F<(S.slab?.034:.03)?[0xeef3f6,3]:[BLK,4];
      if(S.bed&&j>=n-3&&z<-.1&&B>.012)return null;return[c,4]};
    for(const s of[-1,1])for(let i=0;i<Z.length-1;i++)for(let j=0;j<n-1;j++){const z=(Z[i]+Z[i+1])/2,q=col(i,j,z);if(!q)continue;const X=[Q[i][j],Q[i+1][j],Q[i+1][j+1],Q[i][j+1]];if(X[0][1]==X[3][1]&&X[1][1]==X[2][1]&&X[0][0]==X[3][0])continue;const M=[N[i][j],N[i+1][j],N[i+1][j+1],N[i][j+1]],f=(p)=>[p[0]*s,p[1],p[2]];Qd(b,X.map(f),q[0],q[1],M.map(f))}
    // алды мен арты
    for(const e of[0,Z.length-1]){const P=Q[e],d=e?1:-1,z=Z[e],my=(P[0][1]+P[n-1][1])/2;const T=(p,q)=>{const g=(p[0])*(q[1]-my)-(p[1]-my)*q[0];g*d<0&&([p,q]=[q,p]);b.tri([0,my,z],p,q,c,4,1,1,1,[[0,0,d],[0,.05,d],[0,.05,d]])};for(const s of[-1,1])for(let j=0;j<n-1;j++)T([P[j][0]*s,P[j][1],z],[P[j+1][0]*s,P[j+1][1],z]);T([-P[0][0],P[0][1],z],[P[0][0],P[0][1],z])}
    // түбі мен дөңгелек ойығының іші
    const sl=ip(S.sill,0)+.004;b.box(0,sl,0,.128,.026,(z1-z0)-.03,0x0b0c0e);b.box(0,sl,0,.12,ip(S.belt,0)-sl-.004,.2,0x0b0c0e);for(const a of S.ax)for(const s of[-1,1]){const m=L?5:10,R=(t)=>[r+Math.sin(t)*Ra,a+Math.cos(t)*Ra],w=ip(S.hw,a)*.985;for(let i=0;i<m;i++){const p=R(i/m*Math.PI),q=R((i+1)/m*Math.PI);b.quad([s*.062,p[0],p[1]],[s*w,p[0],p[1]],[s*w,q[0],q[1]],[s*.062,q[0],q[1]],0x0b0c0e)}}
    // ---------- кабина ----------
    const[C0,C1,C2,C3]=S.cab,W=y=>S.wb+(S.wt-S.wb)*Math.pow(cl((y-C0[1]*.5-C3[1]*.5)/(C2[1]-C3[1])),.85),PR=[],m1=L?2:5,m2=L?3:6;for(let i=0;i<=m1;i++){const t=i/m1;PR.push([C0[0]+(C1[0]-C0[0])*t,C0[1]+(C1[1]-C0[1])*(S.hb?t:t*(1.16-.16*t)),0])}{const x=[];for(let i=1;i<m2;i++)x.push(C1[0]+(C2[0]-C1[0])*i/m2);for(const p of S.pil)x.push(p-.0055,p+.0055);x.push(S.qz);x.sort((a,b)=>a-b);for(const z of x)if(z>C1[0]+.002&&z<C2[0]-.002){const t=(z-C1[0])/(C2[0]-C1[0]);PR.push([z,C1[1]+(C2[1]-C1[1])*t+Math.sin(t*Math.PI)*.0035,1])}}PR.push([C2[0],C2[1],1]);const i2=PR.length-1;for(let i=1;i<=m1;i++){const t=i/m1;PR.push([C2[0]+(C3[0]-C2[0])*t,C2[1]+(C3[1]-C2[1])*(t*(.84+.16*t)),2])}
    const XS=L?[-1,0,1]:[-1,-.91,-.5,0,.5,.91,1],pt=(p,x,u)=>{const w=W(p[1]),k=1-x*x,g=u>i2?(u-i2)/m1:u<m1?-(m1-u)/m1:0;return[x*w,p[1]+(u>=m1&&u<=i2?k*.0045:k*.0045*(1-Math.abs(g))),p[0]+k*.017*g]};
    const pn=PR.map((p,u)=>XS.map(x=>pt(p,x,u))),pN=(u,v,lo,hi)=>{const a=pn[Math.min(hi,u+1)][v],e=pn[Math.max(lo,u-1)][v],f=pn[u][Math.min(XS.length-1,v+1)],g=pn[u][Math.max(0,v-1)];const q=nrm(crs(sub(a,e),sub(f,g)));return q[1]<0?q.map(k=>-k):q};
    for(let u=0;u<PR.length-1;u++){const zone=u<m1?0:u<i2?1:2,lo=[0,m1,i2][zone],hi=[m1,i2,PR.length-1][zone];for(let v=0;v<XS.length-1;v++){const e=!L&&(v==0||v==XS.length-2),gl=zone!=1&&!e&&!(zone==0&&S.bed&&0),pan=zone==1&&k=='lux'&&!e;Qd(b,[pn[u][v],pn[u][v+1],pn[u+1][v+1],pn[u+1][v]],gl||pan?GLS:c,gl||pan?1.35:4,[pN(u,v,lo,hi),pN(u,v+1,lo,hi),pN(u+1,v+1,lo,hi),pN(u+1,v,lo,hi)])}}
    const bl=z=>Math.max(ip(S.belt,z)-.002,Math.min(ip(S.top,z)-.004,C3[1]+.02))-.001;
    for(const s of[-1,1])for(let u=0;u<PR.length-1;u++){const a=PR[u],e=PR[u+1],zc=(a[0]+e[0])/2,R=p=>{const y0=Math.min(p[1],bl(p[0])),y1=Math.min(p[1],y0+.0035),y2=Math.max(y1,p[1]-(u>=m1&&u<i2?.006:.0085));return[y0,y1,y2,p[1]].map(y=>[s*(y<=p[1]&&p[1]-y<1e-6?W(p[1]):W(y)+.0006),y,p[0]])},A=R(a),E=R(e),pil=S.pil.some(p=>Math.abs(zc-p)<.0056),car=S.slab&&S.cargo&&zc<S.pil[1];const nn=nrm([s,(S.wb-S.wt)/(C2[1]-C3[1])*.9,0]);
      for(let i=0;i<3;i++){const p=i==0?[BLK,4]:i==2||zc<S.qz||car?[c,4]:pil?[BLK,4]:[GLS,1.35];Qd(b,[A[i],E[i],E[i+1],A[i+1]],p[0],p[1],[nn,nn,nn,nn])}}
    // ---------- бөлшектер ----------
    const xAt=(z,y)=>{const P=sec(z);for(let j=0;j<P.length-1;j++)if(y<=P[j+1][1])return P[j][0]+(P[j+1][0]-P[j][0])*cl((y-P[j][1])/(P[j+1][1]-P[j][1]||1));return P[P.length-1][0]};
    for(const x of[-1,1])for(const a of S.ax)wheelAt(b,x*(ip(S.hw,a)-.0165),r,a,r);
    const zf=z1+.0006,zr=z0-.0006,yh=ip(S.belt,z1),fl=ip(S.sill,z1);
    // тор, ауа алғыш, нөмір
    const gw=S.sp?.05:.046,gy=fl+(yh-fl)*(S.gr?.5:.62);b.rect(0,gy,zf,0,gw*2*(S.gr?1.05:.9),(yh-fl)*(S.gr?.6:.34),BLK,4);b.rect(0,fl+.004,zf,0,.108,(yh-fl)*.3,0x0c0d0f);
    if(!L){for(let i=0;i<(S.gr?5:3);i++)b.rect(0,gy+.002+i*(yh-fl)*(S.gr?.11:.1),zf+.0006,0,gw*1.75,.0013,S.gr?CHR:0x3a3f45,4);b.box(0,gy+(yh-fl)*.2,zf+.0012,.011,.006,.0015,CHR,4)}
    b.rect(0,fl+(yh-fl)*.36,zf+.0012,0,.05,.0105,PLT);b.rect(0,ip(S.sill,z0)+(ip(S.top,z0)-ip(S.sill,z0))*(S.hb?.3:.52),zr-.0012,2,.05,.0105,PLT);if(!L)for(const[z,d,y]of[[zf+.0018,0,fl+(yh-fl)*.36],[zr-.0018,2,ip(S.sill,z0)+(ip(S.top,z0)-ip(S.sill,z0))*(S.hb?.3:.52)]]){b.rect(-.021*(d?-1:1),y+.0012,z,d,.005,.008,0x2aa7c0);for(let i=0;i<7;i++)if(i!=3)b.rect((-.0125+i*.0052)*(d?-1:1),y+.0025,z,d,.0031,.0055,0x22262c)}
    b.rect(0,ip(S.sill,z0)+.003,zr,2,.12,.013,BLK);if(S.hb||S.slab)for(const s of[-1,1]){const y=ip(S.belt,z0)-.022,w=ip(S.hw,z0);b.box(s*(w-.004),y,z0+.004,.016,S.slab?.05:.026,.012,0xa81814,3)}
    if(L){for(const s of[-1,1])b.box(s*(S.wb+.013),C3[1]+.004,C3[0]-.025,.016,.012,.01,c,4);return S}
    for(const s of[-1,1]){// есік саңылауы, тұтқа, айна, табалдырық
      for(const z of S.dr){let p=null;const y0=Math.max(arch(z),ip(S.sill,z))+.004,y1=ip(S.belt,z);for(let i=0;i<=6;i++){const y=y0+(y1-y0)*i/6,q=[s*(xAt(z,y)+.0007),y];if(p)b.quad([p[0],p[1],z-.0009],[p[0],p[1],z+.0009],[q[0],q[1],z+.0009],[q[0],q[1],z-.0009],0x101114);p=q}}
      for(let i=0;i<S.dr.length-1;i++){const z=S.dr[i+1]+.017,y=ip(S.sill,z)+(ip(S.belt,z)-ip(S.sill,z))*.8;b.box(s*(xAt(z,y)+.0012),y,z,.0032,.0042,.018,S.gr==2?CHR:c,4)}
      const mz=C3[0]-.03,mw=W(bl(mz));b.limb([s*(mw-.002),C3[1]-.002,mz],[s*(mw+.012),C3[1]+.005,mz],.0028,.0024,BLK,5);b.ell(s*(mw+.0165),C3[1]+.009,mz,.0095,.0072,.0062,c,{seg:10,r:6},4);b.rect(s*(mw+.0165),C3[1]+.0045,mz-.0058,2,.014,.009,0xaebcc6,1.35);
      b.line([s*.012,C3[1]+.0015,C3[0]+.008],[s*.052,C3[1]+.011,C3[0]-.008],.0009,BLK);
      if(!S.slab){const z=z1-.012;b.ell(s*(ip(S.hw,z)-.004),fl+.012,z,.007,.0045,.006,0xe8ecee,{seg:8,r:5},3)}}
    b.cyl(.052,ip(S.sill,z0)-.0,z0-.002,.0001,.0001,.0001,BLK,5);b.at(.05,ip(S.sill,z0)+.0005,z0+.004,0,b=>b.cyl(0,-.01,0,.0052,.0052,.014,0x8d949a,9),1,-Math.PI/2);
    // капот пен жүксалғыш сызығы
    const ln=(z,w)=>{let p=null;for(let i=-6;i<=6;i++){const x=i/6*w,P=sec(z),y=(()=>{for(let j=K.length-1;j<P.length-1;j++)if(Math.abs(x)>=P[j+1][0])return P[j+1][1]+(P[j][1]-P[j+1][1])*cl((Math.abs(x)-P[j+1][0])/(P[j][0]-P[j+1][0]||1));return P[P.length-1][1]})()+.0008,q=[x,y];if(p)b.quad([p[0],p[1],z+.0009],[q[0],q[1],z+.0009],[q[0],q[1],z-.0009],[p[0],p[1],z-.0009],0x101114);p=q}};ln(z1-.03,ip(S.hw,z1-.03)*.8);if(!S.hb&&!S.bed)ln(z0+.045,ip(S.hw,z0+.045)*.82);
    if(S.rail)for(const s of[-1,1])b.limb([s*.066,.1985,.0],[s*.066,.194,-.19],.0024,.0024,CHR,6);
    if(k!='sport'&&k!='van'&&k!='pickup')b.ell(0,C1[1]+.0065,C1[0]+.012,.0032,.0055,.011,c,{seg:7,r:4},4);
    if(S.sp){const yb=ip(S.belt,z0),ys=ip(S.sill,z0);b.box(0,yb-.0165,z0-.0018,.15,.0045,.004,0xff2a1e,3);for(const s of[-1,1])b.at(s*.05,ys+.012,z0-.004,0,b=>{b.ring(0,0,0,.0105,.0026,0xff8a3c,14,false);b.cyl(0,0,0,.008,.008,.001,0x15171b,10)},1,Math.PI/2);for(const s of[-1,1])b.box(s*.062,.104,-.225,.006,.022,.012,BLK,4);b.frus(0,.126,-.23,.182,.034,.178,.028,.005,c,4);for(const s of[-1,1])b.box(s*.0915,.118,-.23,.003,.018,.036,c,4);for(const s of[-1,1])b.rect(s*(xAt(-.075,.06)+.0008),.05,-.082,s>0?1:3,.03,.022,0x0d0e10);b.box(0,ip(S.sill,.24)-.004,.236,.17,.004,.04,BLK)}
    return S}
  // дөңгелек: жақын көліктерде бөлек айналады
  const wheelAt=(b,x,y,z,r)=>{if(b.wl){V3.set(x,y,z).applyMatrix4(b.m);b.wl.push([V3.x,V3.y,V3.z,r*Math.hypot(b.m.elements[4],b.m.elements[5],b.m.elements[6]),x<0?-1:1]);return}b.at(x,y,z,0,b=>{const o=x>0?-1:1,g=b.lite?10:14;b.cyl(0,-.015,0,r,r,.03,0x1b1c20,g);b.cyl(0,o>0?.0152:-.0165,0,r*.66,r*.66,.0013,0xb4bac0,10);b.cyl(0,o>0?.0166:-.018,0,r*.2,r*.2,.0013,0x5a606a,6)},1,0,Math.PI/2)};
  // арбаның ағаш дөңгелегі: темір құрсау, 10 шабақ, күпшек; осі x бойымен
  const woodG=b=>{const n=b.lite?12:24,R=(a,r,x)=>[x,Math.sin(a)*r,Math.cos(a)*r];for(let i=0;i<n;i++){const a=i/n*TAU,e=(i+1)/n*TAU,w=.1;
      b.quad(R(a,1,-w),R(e,1,-w),R(e,1,w),R(a,1,w),0x4b4f55);b.quad(R(a,.8,w),R(e,.8,w),R(e,.8,-w),R(a,.8,-w),0x7a4c28);for(const s of[-1,1]){b.quad(R(a,.8,s*w),R(a,.95,s*w),R(e,.95,s*w),R(e,.8,s*w),0x8f5c32);b.quad(R(a,.95,s*w),R(a,1,s*w),R(e,1,s*w),R(e,.95,s*w),0x4b4f55)}}
    const k=b.lite?6:10;for(let i=0;i<k;i++){const a=i/k*TAU;b.line(R(a,.14,0),R(a,.84,0),.042,0xb9824a)}b.at(0,0,0,0,b=>{b.cyl(0,-.2,0,.2,.2,.4,0x7a4c28,12);b.cyl(0,-.23,0,.1,.1,.46,0x4b4f55,10)},1,0,Math.PI/2)};
  const woodAt=(b,x,y,z,r)=>{if(b.wl){V3.set(x,y,z).applyMatrix4(b.m);b.wl.push([V3.x,V3.y,V3.z,r*Math.hypot(b.m.elements[4],b.m.elements[5],b.m.elements[6]),1,1]);return}b.at(x,y,z,0,woodG,r)};
  // бірлік дөңгелек (радиусы 1, сырты +x)
  const wheelG=()=>gOf(b=>b.at(0,0,0,0,b=>{const T=0x191a1d,A=0xc3c9ce,n=22;b.lathe(0,-.4,0,[[.78,0],[.95,.03],[1,.12],[1,.66],[.95,.76],[.8,.8],[.7,.79],[.66,.62]],T,n);for(let i=0;i<n;i++){const a=i/n*TAU,e=(i+.5)/n*TAU;b.quad([Math.cos(a)*1.004,-.24,Math.sin(a)*1.004],[Math.cos(a)*1.004,.22,Math.sin(a)*1.004],[Math.cos(e)*1.004,.22,Math.sin(e)*1.004],[Math.cos(e)*1.004,-.24,Math.sin(e)*1.004],0x101114)}
    b.cyl(0,.1,0,.68,.68,.02,0x24272b,18);b.cyl(0,.13,0,.42,.42,.03,0x7d848a,14);b.ring(0,.34,0,.665,.035,A,20);for(let i=0;i<5;i++){const a=i/5*TAU,p=[Math.cos(a),Math.sin(a)],q=[-p[1],p[0]],P=(r,w,y)=>[p[0]*r+q[0]*w,y,p[1]*r+q[1]*w];b.quad(P(.12,.1,.36),P(.12,-.1,.36),P(.66,-.075,.33),P(.66,.075,.33),A,4);for(const s of[-1,1])b.quad(P(.12,.1*s,.36),P(.66,.075*s,.33),P(.66,.075*s,.24),P(.12,.1*s,.24),0x8d949a,4)}b.cyl(0,.24,0,.16,.14,.15,A,10,4)},1,0,-Math.PI/2));
  // 5×3 нүктелі жазу
  const FNT={'П':'757555'.slice(0,0)+'75555','О':'75557','Л':'35555','И':'55775','Ц':'55571','Я':'75735'};
  const txt=(b,s,x,y,z,d,h,c)=>{const p=h/5,o=d==1?-1:1;[...s].forEach((ch,i)=>{const F=FNT[ch];if(!F)return;[...F].forEach((v,r)=>{for(let k=0;k<3;k++)if(+v>>(2-k)&1){const u=(i-(s.length-1)/2)*p*4+(k-1)*p;b.rect(x,y+h-(r+1)*p,z+u*o,d,p*1.02,p*1.02,c)}})})};
  function extra(b,c,k,S){const H=S.cab[2][1];
    if(k=='taxi'){b.frus(0,H+.003,-.045,.056,.022,.046,.014,.017,0xffd23c,3);for(let i=0;i<(b.lite?0:16);i++)for(const s of[-1,1])for(const j of[0,1])if((i+j)%2)b.rect(s*.1012,.073+j*.0065,-.112+i*.0125,s>0?1:3,.0125,.0065,BLK)}
    if(k=='police'){for(const s of[-1,1]){const d=s>0?1:3;b.rect(s*.1016,.063,-.012,d,.196,.02,0x1c4a9c);b.rect(s*.1018,.0845,-.012,d,.196,.0028,0xf2b52a);if(!b.lite)txt(b,'ПОЛИЦИЯ',s*.1022,.0675,-.012,d,.011,0xffffff);for(let i=0;i<2;i++)b.line([s*.03,.074,.262],[s*.03,.045,.262],.002,BLK)}b.box(0,H+.002,-.045,.118,.0035,.03,BLK);b.box(0,H+.0055,-.045,.03,.012,.026,0xe8ecee);b.box(-.038,H+.0055,-.045,.044,.0145,.026,0x2a6bff,3);b.box(.038,H+.0055,-.045,.044,.0145,.026,0xff2f28,3);b.box(0,.05,.263,.074,.004,.004,BLK);b.rect(0,.1055,.17,0,.001,.001,BLK)}
    if(k=='pickup'){b.box(0,.092,-.193,.178,.003,.176,0x24272b);for(const s of[-1,1])b.box(s*.0935,.092,-.193,.012,.0395,.178,c,4);b.box(0,.092,-.1065,.19,.04,.006,c,4);b.box(0,.092,-.2845,.19,.0395,.007,c,4);if(!b.lite){b.limb([-.075,.133,-.112],[-.066,.205,-.098],.0035,.0035,BLK,6);b.limb([.075,.133,-.112],[.066,.205,-.098],.0035,.0035,BLK,6);b.limb([-.066,.205,-.098],[.066,.205,-.098],.0035,.0035,BLK,6)}}}
  const old=car;
  return{TY,wheelAt,wheelG,woodAt,woodG:()=>gOf(woodG),body(b,c,k){const S=body(b,c,k);extra(b,c,k,S);return S},old}})();
{const o=Auto.old;car=function(b,c=RD,k='sedan'){if(!Auto.TY[k])return o(b,c,k);if(k=='police')c=0xf3f5f6;Auto.body(b,c,k)};
 wheel4=(b,w,l,r=.045)=>{for(const x of[-1,1])for(const z of[-1,1])Auto.wheelAt(b,x*w,r,z*l,r)}}
