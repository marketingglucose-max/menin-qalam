'use strict';
// Кейіпкер мен қонақтардың денесі: буындары бөлек, жүреді, жүгіреді, отырады. Өлшемі метрмен.
class Rb extends Geo{v(a,n,c,k,f){super.v(a,n,c,k,f===0||f===8?7.2:f)}}
const rbOf=f=>{const b=new Rb();f(b);return b.build()};
const LOOK=[
  {n:'Көк күрте',g:'m',top:0x2f5f9a,in:0xf2f2ee,leg:0x33415e,shoe:0xf4f4f0,hair:0x231a14,st:'jacket'},
  {n:'Қызыл худи',g:'m',top:0xb8382e,in:0xb8382e,leg:0x23262c,shoe:0xe8e8e4,hair:0x2c2018,st:'hood'},
  {n:'Іскер костюм',g:'m',top:0x2b303a,in:0xffffff,leg:0x2b303a,shoe:0x1a1614,hair:0x1c1612,st:'suit'},
  {n:'Ұлттық шапан',g:'m',top:0x1d5a78,in:0xf0e6cc,leg:0x2a2c34,shoe:0x3a2418,hair:0x1c1612,st:'shapan',hat:1},
  {n:'Сары пальто',g:'f',top:0xd8a23a,in:0xf7f2e6,leg:0x2f3440,shoe:0x5a3826,hair:0x3a2416,st:'coat'},
  {n:'Жасыл көйлек',g:'f',top:0x2f7a62,in:0x2f7a62,leg:0xd9a888,shoe:0xf0ece2,hair:0x1f1611,st:'dress'},
  {n:'Спорт киімі',g:'f',top:0xe05a7a,in:0xffffff,leg:0x2a2d36,shoe:0xf6f6f6,hair:0x5a3820,st:'hood'},
  {n:'Қамзол',g:'f',top:0x8a2438,in:0xfffaf0,leg:0xfffaf0,shoe:0x5a2a20,hair:0x1c1410,st:'dress',hat:2}
];
const Fig=(()=>{
  const GC=new Map();
  function parts(L){const k=JSON.stringify(L);if(GC.has(k))return GC.get(k);const f=L.g=='f',sk=L.skin||0xdcab8a,lip=f?0xb8505a:0xb87a68,w=f?.9:1,long=L.st=='coat'||L.st=='shapan',dr=L.st=='dress',nk=mix(sk,0x7a4630,.12);
    const loftY=(b,S,c,seg=16)=>b.at(0,0,0,0,b=>b.loft(S.map(q=>({z:q[0],y:-(q[3]||0),rx:q[1],ry:q[2],p:q[4]||2.5})),c,seg),1,-Math.PI/2);
    const body=rbOf(b=>{const T=L.top;
      loftY(b,[[-.06,.15*(f?1.06:1),.108],[.02,.158*(f?1.06:1),.115],[.09,.145*w,.108]],()=>[dr?T:L.leg,0]);
      loftY(b,[[.04,.168*(f?1:1.02),.122],[.14,.15*w,.112],[.24,f?.128:.156,f?.1:.112],[.38,.172*w,.122,f?.012:.004],[.48,.186*w,.115],[.55,.15*w,.09],[.585,.07,.062]],()=>[T,0],20);
      if(dr)loftY(b,[[-.44,.27,.24,0,2.1],[-.36,.262,.232,0,2.1],[-.1,.19,.155],[.08,.16,.12]],()=>[T,0],22);
      if(long)loftY(b,[[-.4,.205,.17,0,2.3],[-.2,.19,.15],[.08,.17,.126]],()=>[T,0],20);
      // ашық жағасы мен ішкі киім
      if(L.st!='hood'&&!dr){b.quad([-.03,.26,.122],[.03,.26,.122],[.048,.44,.129],[-.048,.44,.129],L.in);b.quad([-.048,.44,.129],[.048,.44,.129],[.058,.565,.078],[-.058,.565,.078],L.in);for(const s of[-1,1]){b.limb([s*.075,.565,.05],[s*.042,.33,.13],.018,.009,mix(T,0,.18),6);b.limb([s*.075,.565,.05],[s*.05,.59,-.05],.02,.02,mix(T,0,.18),6)}if(L.st=='suit'){b.box(0,.29,.128,.03,.17,.006,0x8a2430);b.limb([0,.45,.13],[0,.55,.092],.015,.012,0x8a2430,6)}}
      if(L.st=='jacket'){b.box(0,.05,.119,.008,.27,.012,0xd0d4d8);for(const s of[-1,1])b.at(s*.09,.13,.112,0,b=>b.box(0,0,0,.06,.008,.006,mix(T,0,.2)),1,0,s*.4);b.at(0,.03,0,0,b=>loftY(b,[[0,.172,.127],[.045,.17,.126]],()=>[mix(T,0,.3),0],20))}
      if(L.st=='hood'){b.ell(0,.54,-.075,.105,.075,.07,mix(T,0,.1),{seg:14,r:8});for(const s of[-1,1])b.limb([s*.028,.52,.085],[s*.03,.38,.128],.005,.005,0xf4f0e8,5);b.box(0,.1,.112,.18,.1,.016,mix(T,0,.12))}
      if(L.st=='shapan'||L.hat==2){const o=0xe8b93a;for(const s of[-1,1])for(let i=0;i<9;i++){const y=(dr?-.3:-.3)+i*.085;if(L.hat==2)continue;b.box(s*.052,y,y<.1?.16-(y+.3)*.09:.122,.018,.05,.012,o)}b.at(0,.13,0,0,b=>loftY(b,[[0,.158,.12],[.04,.156,.119]],()=>[o,0],20));if(L.hat==2)for(const s of[-1,1])b.limb([s*.09,.5,.09],[s*.05,.18,.122],.011,.011,o,6)}
      b.limb([0,.55,-.004],[0,.655,.008],.047,.044,nk,12)});
    // бас: ортасы (0,.13,0), буыны мойында
    const head=rbOf(b=>{const Y=.13;b.ell(0,Y,.004,.076,.105,.09,sk,{seg:20,r:14});b.ell(0,Y-.055,.022,.056,.05,.062,sk,{seg:16,r:10});for(const s of[-1,1]){b.ell(s*.078,Y-.005,-.004,.012,.026,.017,nk,{seg:8,r:6});b.ell(s*.03,Y+.012,.0835,.0145,.0085,.008,0xffffff,{seg:10,r:6});b.ell(s*.03,Y+.012,.0885,.0068,.0072,.005,L.eye||0x3a2616,{seg:9,r:6});b.ell(s*.0285,Y+.014,.0925,.002,.002,.0015,0xffffff,{seg:5,r:3},3);b.limb([s*.0145,Y+.034,.0905],[s*.047,Y+.034,.078],.0045,.0028,mix(L.hair,0,.2),6);if(f)b.limb([s*.015,Y+.0225,.0905],[s*.047,Y+.02,.079],.0022,.003,0x1a1210,5)}
      b.limb([0,Y+.018,.091],[0,Y-.018,.105],.0085,.0125,mix(sk,0xffffff,.06),8);b.ell(0,Y-.02,.099,.0145,.009,.011,sk,{seg:8,r:6});b.ell(0,Y-.05,.0815,.022,.0052,.008,lip,{seg:10,r:5});b.ell(0,Y-.056,.081,.018,.005,.008,mix(lip,0xffffff,.12),{seg:10,r:5});
      const h=L.hair;b.ell(0,Y+.034,-.017,.084,.088,.09,h,{seg:18,r:11});b.ell(0,Y+.082,.034,.068,.033,.055,h,{seg:14,r:8});
      if(f){for(const s of[-1,1]){b.limb([s*.066,Y+.055,.03],[s*.083,Y-.1,-.005],.022,.026,h,9);b.ell(s*.08,Y-.115,-.01,.028,.05,.032,h,{seg:9,r:7})}b.ell(0,Y-.06,-.06,.082,.13,.045,h,{seg:14,r:9})}else for(const s of[-1,1])b.box(s*.0755,Y-.01,.018,.008,.05,.02,h);
      if(L.hat==1){b.cyl(0,Y+.055,-.005,.095,.09,.05,0xf4efe2,18);b.cyl(0,Y+.105,-.005,.088,.02,.075,0x1d5a78,18);for(let i=0;i<8;i++){const a=i/8*TAU;b.box(Math.cos(a)*.092,Y+.068,-.005+Math.sin(a)*.092,.018,.024,.018,0xe8b93a)}}
      if(L.hat==2){b.cyl(0,Y+.072,-.005,.09,.082,.05,0x8a2438,18);for(let i=0;i<10;i++){const a=i/10*TAU;b.sph(Math.cos(a)*.089,Y+.095,-.005+Math.sin(a)*.089,.009,0xf5c93a,{seg:6})}b.limb([0,Y+.12,-.01],[0,Y+.21,-.02],.01,.02,0xfffaf0,7);b.sph(0,Y+.225,-.022,.03,0xfffaf0,{seg:8})}
      if(L.hat==3){b.cyl(0,Y+.06,-.005,.095,.11,.09,0xffffff,16)}if(L.hat==4){b.cyl(0,Y+.055,-.004,.094,.085,.05,L.top,16);b.box(0,Y+.055,.1,.11,.012,.08,L.top)}});
    const slv=dr&&L.hat!=2?sk:L.hat==2?0xfffaf0:L.top,U=.27,F=.24,TH=.42,SH=.4;
    const armU=rbOf(b=>{b.sph(0,-.004,0,.05*w,L.hat==2?0xfffaf0:L.top,{seg:12});b.limb([0,0,0],[0,-U,0],.049*w,.041*w,slv,12);b.sph(0,-U,0,.042*w,slv,{seg:10})});
    const armF=s=>rbOf(b=>{b.limb([0,0,0],[0,-F+.02,0],.041*w,.032*w,slv,12);b.cyl(0,-F+.005,0,.034*w,.035*w,.022,mix(slv,0,.12),12);b.limb([0,-F+.03,0],[0,-F-.01,0],.024,.022,sk,8);b.ell(0,-F-.05,.004,.018,.043,.031,sk,{seg:10,r:7});b.limb([0,-F-.03,.026],[-s*.012,-F-.07,.044],.011,.008,sk,6);for(let i=0;i<4;i++)b.limb([-s*.004,-F-.075,.026-i*.0165],[-s*.012,-F-.118+(i==0||i==3?.012:0),.024-i*.0145],.0088,.0065,sk,6);if(s<0)b.cyl(0,-F+.0,0,.033,.033,.012,0x2a2e34,12)});
    const lc=dr&&L.hat!=2?sk:L.leg,legU=rbOf(b=>{b.limb([0,.02,0],[0,-TH,0],.083*(f?1.02:1),.056,lc,14);b.sph(0,-TH,.002,.056,lc,{seg:11})});
    const legF=rbOf(b=>{b.limb([0,0,0],[0,-SH*.42,-.008],.055,.052,lc,14);b.limb([0,-SH*.42,-.008],[0,-SH+.035,0],.052,.043,lc,14);if(!dr)b.cyl(0,-SH+.02,0,.05,.046,.03,mix(lc,0,.16),14);const s=L.shoe,y=-SH-.075;b.box(0,y,.035,.082,.02,.245,mix(s,L.st=='suit'?0:0xffffff,.55));b.ell(0,y+.038,.09,.043,.032,.075,s,{seg:12,r:8});b.ell(0,y+.055,-.01,.044,.058,.07,s,{seg:12,r:8});for(let i=0;i<3;i++)b.box(0,y+.063+i*.009,.09-i*.022,.045,.004,.008,0xffffff)});
    const r={body,head,armU,armF:[armF(-1),armF(1)],legU,legF,w};GC.set(k,r);return r}
  function make(L,mat){const p=parts(L),G=new THREE.Group(),hip=new THREE.Group(),M=g=>{const m=new THREE.Mesh(g,mat);m.castShadow=true;return m};hip.position.y=.9;G.add(hip);const body=M(p.body);hip.add(body);const head=M(p.head);head.position.set(0,.64,.006);body.add(head);const arm=[],leg=[];
    [-1,1].forEach((s,i)=>{const u=M(p.armU),f=M(p.armF[i]);u.position.set(s*.188*p.w,.475,0);f.position.y=-.27;u.add(f);body.add(u);arm.push({u,f});const a=M(p.legU),b=M(p.legF);a.position.set(s*.083,0,0);b.position.y=-.42;a.add(b);hip.add(a);leg.push({u:a,f:b})});
    const F={G,hip,body,head,arm,leg,L,ph:Math.random()*9,q:{}};pose(F,'stand',0,1);return F}
  // бағытталған бұрыштар: алға — теріс
  function pose(F,k,v=0,dt=.016,t=0){const P={h:.9,bx:0,by:0,bz:0,hx:0,hy:0,a:[[.02,0,-.09,-.12],[.02,0,.09,-.12]],l:[[0,0],[0,0]]};const s=Math.sin(F.ph),c=Math.cos(F.ph);
    if(k=='go'){const r=Math.min(1,Math.max(0,(v-.5)/.5)),A=.42+r*.42;P.h=.9-.012-r*.03+Math.abs(c)*(.018+r*.03);P.bx=.03+r*.2;P.by=s*.09;P.hy=-s*.07;for(const i of[0,1]){const q=i?-1:1,u=s*q,w=c*q;P.l[i]=[-u*A-(r*.12),Math.max(.05,(w>0?w:0)*(.75+r*.75)+.08)];P.a[i]=[u*A*(.8+r*.35),0,(i?1:-1)*(.08+r*.06),-.18-r*1.25-Math.max(0,-u)*.25]}}
    else if(k=='sit'){P.h=.5;P.l=[[-1.48,1.42],[-1.48,1.42]];P.a=[[-.55,0,-.06,-.75],[-.55,0,.06,-.75]];P.bx=-.04;P.hx=Math.sin(t*.7+F.ph)*.03;P.hy=Math.sin(t*.4+F.ph)*.16}
    else if(k=='ride'){const g=Math.min(1,v);P.h=.86+Math.abs(s)*.02*g;P.l=[[-1.02,.98,-.4],[-1.02,.98,.4]];P.a=[[-.62+s*.08*g,.25,-.05,-.62],[-.62+s*.08*g,-.25,.05,-.62]];P.bx=.03+g*.3+c*.03*g;P.hx=-g*.14}
    else if(k=='drink'){P.a[1]=[-.75,-.35,.1,-1.75];P.bx=-.02;P.hx=-.08}
    else if(k=='sitdrink'){P.h=.5;P.l=[[-1.48,1.42],[-1.48,1.42]];P.a=[[-.55,0,-.06,-.75],[-.8,-.35,.1,-1.7]];P.hx=-.06}
    else if(k=='hold'){P.a[1]=[-.25,0,.08,-1.35]}
    else if(k=='work'){const m=Math.sin(t*3+F.ph)*.12;P.a=[[-.6+m,.1,-.05,-.9],[-.6-m,-.1,.05,-.9]];P.bx=.05;P.hx=.12}
    else if(k=='talk'){const m=Math.max(0,Math.sin(t*2.2+F.ph));P.a[1]=[-.35-m*.3,0,.12,-1.1-m*.3];P.hy=Math.sin(t+F.ph)*.12}
    else if(k=='wave'){P.a[1]=[-.2,0,2.5+Math.sin(t*9)*.25,-.35]}
    else if(k=='fuel'){P.a[1]=[-.95,0,-.05,-.25];P.bx=.05;P.hx=.18}
    else if(k=='jump'){P.l=[[-.55,.9],[.15,.55]];P.a=[[-.5,0,-.35,-.6],[-.3,0,.35,-.6]]}
    else if(k=='chute'){const m=Math.sin(t*1.7)*.12;P.a=[[-.2,0,-2.75,-.25],[-.2,0,2.75,-.25]];P.l=[[-.25+m,.5],[-.1-m,.4]]}
    else if(k=='lie'){P.h=.9}
    else{const b=Math.sin(t*1.7+F.ph)*.012;P.bx=b;P.hy=Math.sin(t*.43+F.ph)*.14;P.a[0][2]-=b;P.a[1][2]+=b}
    const e=1-Math.exp(-dt*(k=='go'?22:11)),Q=(o,x,y,z)=>{o.rotation.x+=(x-o.rotation.x)*e;o.rotation.y+=(y-o.rotation.y)*e;o.rotation.z+=(z-o.rotation.z)*e};F.hip.position.y+=(P.h-F.hip.position.y)*e;Q(F.body,P.bx,P.by,P.bz);Q(F.head,P.hx-P.bx*.6,P.hy,0);for(const i of[0,1]){Q(F.arm[i].u,P.a[i][0],P.a[i][1],P.a[i][2]);Q(F.arm[i].f,P.a[i][3],0,0);Q(F.leg[i].u,P.l[i][0],0,P.l[i][2]||0);Q(F.leg[i].f,P.l[i][1],0,0)}}
  const paint=(F,m)=>F.G.traverse(o=>{if(o.isMesh&&!o.keep)o.material=m});
  return{make,pose,paint}
})();
