'use strict';
// ---------- Тұрғын үйлер ----------
function house(b,P,o){
  const w=o.bw,d=o.bd,fh=o.fh||.42,fl=o.fl||1,z=o.oz||0,x=o.ox||0,H=fl*fh+.06;
  b.box(x,0,z,w+.06,.06,d+.06,ST);b.box(x,.06,z,w,H-.06,d,P.w);
  for(const a of[-1,1])for(const c of[-1,1]){const X=x+a*w/2,Z=z+c*d/2;for(let k=0;k<Math.floor((H-.06)/.12);k++)b.box(X,.06+k*.12,Z,k%2?.07:.1,.09,k%2?.1:.07,0xfffaf0)}
  for(let k=0;k<Math.round(w/.2);k++)b.rect(x-w/2+.1+k*.2,.012,z+d/2+.034,0,.17,.036,k%2?0xb4ada0:0xa39c8f);
  if(fl>1)for(const s of[-1,1]){const X=x+s*w*.33,Y=.06+fh+fh*.28-.075;b.box(X,Y,z+d/2+.06,.22,.055,.08,0x9a5f34);for(let k=0;k<4;k++)b.at(0,0,0,0,b=>{b.lite=1;b.sph(X-.08+k*.053,Y+.075,z+d/2+.065,.036,[0xff5c8a,0xffffff,0xffc533,0xff7a4a][(k+(s>0?1:0))%4]);b.lite=0})}
  if(o.trim)for(let i=1;i<fl;i++)b.box(x,.05+i*fh,z,w+.03,.035,d+.03,0xffffff);
  b.wins(x,.06,z,w,d,fl,fh,{w:o.ww||.16,h:fh*.48,step:o.st||.38,skip:(f,s,i,n)=>f==0&&s==0&&(o.wide?i<n:i==(n>>1))});
  b.door(x+(o.dx||0),z+d/2,0,P.a,.17,.28,.06);b.box(x+(o.dx||0),0,z+d/2+.08,.26,.05,.16,ST);
  if(o.wide)for(const s of[-1,1])b.win(x+s*w*.31,.16,z+d/2,0,w*.24,.2);
  const R=o.rh||.42;
  ({gable:()=>b.gable(x,H,z,w,R,d,P.r,P.w),gz:()=>b.gableZ(x,H,z,w,R,d,P.r,P.w),hip:()=>b.hip(x,H,z,w,R,d,P.r),
    flat(){b.box(x,H-.02,z,w+.12,.045,d+.12,0xffffff);b.deck(x,H+.02,z,w+.08,d+.08,P.r)},
    mans(){b.frus(x,H,z,w+.1,d+.1,w-.12,d-.12,R*.8,P.r);b.deck(x,H+R*.8,z,w-.08,d-.08,0xffffff);for(const s of[-1,1])b.win(x+s*w*.22,H+.07,z+d/2+.01,0,.13,.17)},
    gam(){b.gableZ(x,H,z,w,.01,d,P.r,P.w);for(const s of[-1,1]){b.quad([x+s*(w/2+.06),H,z+d/2+.06],[x+s*(w/2+.06),H,z-d/2-.06],[x+s*w*.32,H+R*.65,z-d/2-.06],[x+s*w*.32,H+R*.65,z+d/2+.06],P.r);b.quad([x+s*w*.32,H+R*.65,z+d/2+.06],[x+s*w*.32,H+R*.65,z-d/2-.06],[x,H+R,z-d/2-.06],[x,H+R,z+d/2+.06],P.r)}
      for(const s of[1,-1]){const Z=z+s*d/2;b.quad([x-w/2,H,Z],[x+w/2,H,Z],[x+w*.32,H+R*.62,Z],[x-w*.32,H+R*.62,Z],P.w);b.tri([x-w*.32,H+R*.62,Z],[x+w*.32,H+R*.62,Z],[x,H+R*.95,Z],P.w)}b.win(x,H+.08,z+d/2,0,.18,.2)},
    shed(){b.quad([x-w/2-.08,H,z+d/2+.08],[x+w/2+.08,H,z+d/2+.08],[x+w/2+.08,H+R,z-d/2-.08],[x-w/2-.08,H+R,z-d/2-.08],P.r);b.quad([x-w/2,H,z-d/2],[x+w/2,H,z-d/2],[x+w/2,H+R*.9,z-d/2],[x-w/2,H+R*.9,z-d/2],P.w);for(const s of[-1,1])b.tri([x+s*w/2,H,z+d/2],[x+s*w/2,H,z-d/2],[x+s*w/2,H+R*.9,z-d/2],P.w)}
  })[o.t||'gable']();
  if(o.ch)chim(b,x-w*.28,H+(o.t=='flat'?0:R*.35),z-d*.15,.32);
  if(o.po){const pw=o.po===1?w:o.po;b.box(x,0,z+d/2+.17,pw,.06,.32,0xd9b98c);for(const s of[-1,1])b.box(x+s*(pw/2-.04),.06,z+d/2+.3,.045,.34,.045,0xffffff);b.quad([x-pw/2-.04,.39,z+d/2+.37],[x+pw/2+.04,.39,z+d/2+.37],[x+pw/2+.04,.5,z+d/2],[x-pw/2-.04,.5,z+d/2],P.r)}
  if(o.ba)for(let f=1;f<fl;f++){b.box(x,.04+f*fh,z+d/2+.1,w*.5,.03,.2,0xffffff);for(let i=0;i<=5;i++)b.box(x+(i/5-.5)*w*.48,.07+f*fh,z+d/2+.19,.014,.1,.014,0xffffff);b.box(x,.16+f*fh,z+d/2+.19,w*.5,.018,.02,0xffffff)}
  if(o.do)for(const s of o.do===2?[-1,1]:[0])b.at(x+s*w*.25,H+R*.2,z+d*.3,0,b=>{b.box(0,0,0,.24,.2,.24,P.w);b.win(0,.04,.12,0,.12,.12);b.gableZ(0,.2,0,.24,.13,.24,P.r,P.w,.03)});
  if(o.ga){const gx=x+w/2+.27;b.box(gx,0,z+.05,.5,.38,d*.75,P.w);b.box(gx,.38,z+.05,.56,.06,d*.75+.06,P.r);b.rect(gx,.02,z+.05+d*.375+.01,0,.36,.27,0xffffff);for(let i=1;i<4;i++)b.rect(gx,.02+i*.065,z+.06+d*.375+.012,0,.36,.01,GR)}
  if(o.tw){const tx=x+w/2-.12,tz=z+d/2-.12;b.cyl(tx,.06,tz,.24,.24,H+.2,P.w,10);b.cone(tx,H+.24,tz,.31,.5,P.r,10);for(let f=0;f<fl;f++)b.win(tx,.18+f*fh,tz+.24,0,.13,.2)}
}
// id, атауы, w, d, тұрғын, [қабырға,шатыр,есік], параметр
[['kottej','Коттедж',2,2,4,[0xfff0d2,0xd8483c,0x2f7f6f],{bw:1.3,bd:1.1,oz:-.15,t:'gable',ch:1,po:1}],
['uysh','Кішкентай үйшік',1,1,2,[0xffd98f,0x3f8f9e,0x8a4b2a],{bw:.7,bd:.62,oz:-.05,t:'gz',ch:1}],
['bungalo','Бунгало',2,2,4,[0xbfe3e0,0xb0673a,0xe0483e],{bw:1.5,bd:1,oz:-.15,t:'hip',po:.8,wide:1}],
['gambrel','Ферма үйі',2,2,5,[0xffffff,0xd9682e,0x3a6fb0],{bw:1.05,bd:1.3,oz:-.1,t:'gam',rh:.7,ch:1}],
['ekiqabat','Екі қабатты үй',2,2,6,[0xbcdcf0,0xa53b34,0xf0a030],{bw:1.2,bd:1.1,oz:-.15,fl:2,t:'gable',ba:1,ch:1}],
['garajuy','Гаражды үй',2,2,5,[0xfff3dc,0x4a6fa5,0xc9553a],{bw:1.05,bd:1.1,ox:-.35,oz:-.15,fl:2,t:'gz',ga:1}],
['qalauy','Қала маңы үйі',2,2,6,[0xf9c9c0,0xf5f1e6,0x5a7fb0],{bw:1.3,bd:1.15,oz:-.15,fl:2,t:'flat',ba:1,trim:1}],
['mansard','Мансардалы үй',2,2,7,[0xf5e3b8,0x3e6f8f,0xc0483a],{bw:1.3,bd:1.15,oz:-.1,fl:2,t:'mans',trim:1,ch:1}],
['viktor','Викториялық үй',2,2,7,[0xe6b7cf,0x6a4a8f,0xffffff],{bw:1.2,bd:1.1,oz:-.1,fl:2,t:'gable',tw:1,do:1,rh:.55}],
['viktor2','Мұнаралы үй',2,2,7,[0xa8d8c0,0x2f7f6f,0xe0953a],{bw:1.25,bd:1.15,oz:-.1,fl:2,t:'hip',tw:1,trim:1,rh:.5}],
['skandi','Скандинав үйі',2,2,5,[0xd8483c,0x3d4350,0xffffff],{bw:1.1,bd:1.25,oz:-.1,fl:2,t:'gz',rh:.55,trim:1,fh:.38}],
['taunhaus','Таунхаус',1,2,6,[0xd98a5a,0x4a8f5a,0x3a5f8f],{bw:.9,bd:1.3,oz:-.15,fl:3,t:'flat',trim:1,fh:.38}],
['taunhaus2','Биік таунхаус',1,2,6,[0xc0564a,0x3d4350,0xf0c040],{bw:.9,bd:1.3,oz:-.15,fl:3,t:'mans',trim:1,fh:.38}],
['golland','Голланд үйі',1,2,6,[0x4a7fb0,0xc9553a,0xffffff],{bw:.9,bd:1.35,oz:-.12,fl:3,t:'gz',trim:1,fh:.38,rh:.5}],
['duplex','Дуплекс',3,2,8,[0xffe0a8,0xb5483c,0x3a8f8f],{bw:2.3,bd:1.15,oz:-.12,fl:2,t:'gable',do:2,po:1,ch:1}],
['aralas','Жанұя үйі',3,2,8,[0xd6ecc0,0x8a4a30,0xe0953a],{bw:1.7,bd:1.2,ox:-.35,oz:-.12,fl:2,t:'hip',ga:1,ba:1,do:1}],
['villa','Вилла',3,3,8,[0xfff6e4,0xd9703a,0x2f8f9e],{bw:1.9,bd:1.3,oz:-.55,fl:2,t:'hip',ba:1,po:1,trim:1,pool:1}],
['saray','Зәулім коттедж',3,3,10,[0xf6e8cf,0x3f5f8f,0xb5483c],{bw:2.3,bd:1.5,oz:-.4,fl:2,t:'mans',do:2,tw:1,po:1,trim:1}]
].forEach(([id,n,w,d,pop,p,o])=>I('uy',id,n,w,d,(b,P)=>{house(b,P,o);const z=d/2-.18,x=w/2-.16;
  if(w>1){bush(b,-x,z);bush(b,x,z,.11);bush(b,-x+.24,z+.03,.09,0xff8fae)}else if(d>1)bush(b,-.3,z);
  if(o.pool){b.box(.3,0,.95,1.7,.03,.7,0xf2ead8);b.box(.3,.02,.95,1.5,.02,.5,0x45c8e8);umb(b,-1.1,.9,RD)}
},{pop,p}));
I('uy','modern','Заманауи үй',2,2,(b,P)=>{b.box(-.1,0,-.15,1.4,.42,1.1,P.w);b.box(.15,.42,-.1,1.4,.42,1.2,0xffffff);b.box(.15,.84,-.1,1.5,.05,1.3,P.r);b.rect(.15,.48,.51,0,1.2,.3,GL,1.05);b.rect(-.35,.05,.41,0,.6,.32,GL,1.3);b.door(.3,.4,0,P.a,.2,.32);b.box(.75,0,.4,.05,.42,.05,DK);b.box(-.2,.02,.75,1,.02,.35,0xd9b98c);bush(b,-.8,.75);bush(b,.8,.8)},{pop:5,p:[0xe0d5c0,0x3d4350,0xd98a3a]});
I('uy','modern2','Шыны үй',2,2,(b,P)=>{b.box(0,0,-.1,1.5,.05,1.4,ST);b.box(0,.05,-.1,1.3,.4,1.1,GL,1.05);b.box(0,.45,-.1,1.6,.06,1.45,P.w);b.box(-.3,.51,-.2,.8,.38,.9,P.r);b.rect(-.3,.57,.26,0,.6,.26,GL,1.2);b.box(-.3,.89,-.2,.95,.05,1.05,P.w);for(const x of[-.65,0,.65])b.box(x,.05,.47,.04,.4,.04,P.a);tree(b,.8,.75,.7)},{pop:5,p:[0xffffff,0xb5713c,0x3d4350]});
I('uy','agashuy','Ағаш үй (бөрене)',2,2,(b,P)=>{for(let i=0;i<5;i++){const y=.05+i*.09;for(const z of[-.6,.35])b.at(0,y,z,0,b=>b.cyl(0,-.72,0,.05,.05,1.44,i%2?0xb57a45:0xa86d3a,7),1,0,Math.PI/2);for(const x of[-.62,.62])b.at(x,y,-.12,0,b=>b.cyl(0,-.55,0,.05,.05,1.1,i%2?0xa86d3a:0xb57a45,7),1,Math.PI/2)}b.box(0,0,-.12,1.2,.46,.92,0xb57a45);b.gable(0,.48,-.12,1.3,.5,1,P.r,0xb57a45,.14);b.door(0,.41,0,P.a,.2,.32);b.win(-.38,.18,.4,0,.18,.16);b.win(.38,.18,.4,0,.18,.16);chim(b,.4,.65,-.3,.4);for(let i=0;i<4;i++)b.at(.8,.05+(i>2?.08:0),-.3+i*.1-(i>2?.2:0),0,b=>b.cyl(0,-.1,0,.045,.045,.2,WD,6),1,0,Math.PI/2)},{pop:3,smoke:[.4,1.15,-.3],p:[0,0x4a8f4a,0x7a3f22]});
I('uy','agashbas','Ағаш басындағы үй',2,2,(b,P)=>{b.cyl(0,0,0,.24,.16,.95,0x8a5a35,8);b.leaf(-.5,1.25,-.4,.45,LF);b.leaf(.55,1.3,-.35,.42,0x64bf4c);b.leaf(0,1.75,-.5,.45,LF);b.box(0,.85,.05,1.15,.05,1.1,0xc98f4e);b.box(0,.9,-.02,.7,.4,.6,P.w);b.gable(0,1.3,-.02,.75,.32,.65,P.r,P.w);b.door(.12,.28,0,P.a,.15,.27,.9);b.win(-.2,1,.28,0,.14,.14);for(const x of[-.55,.55])for(const z of[.55])b.box(x,.9,z,.03,.2,.03,WD);b.line([-.55,1.08,.57],[.55,1.08,.57],.013,WD);for(const x of[-.08,.08])b.line([x+.25,.9,.6],[x+.25,0,.8],.015,WD);for(let i=0;i<5;i++)b.line([.17,.1+i*.17,.78-i*.035],[.33,.1+i*.17,.78-i*.035],.012,WD)},{pop:2,p:[0xe0b070,0xd8573c,0x7a3f22]});
I('uy','iglu','Иглу',1,1,b=>{b.dome(0,0,-.08,.4,0xeaf6fc);b.at(0,0,.3,0,b=>{b.box(0,0,0,.28,.24,.22,0xdceff8);b.rect(0,0,.115,0,.17,.19,0x4a6f8f)});for(let i=1;i<4;i++)b.ring(0,i*.1,-.08,Math.sqrt(.1615-(i*.1)**2),.006,0xb8d6e6,12)},{pop:2});
I('uy','hobbit','Төбе асты үйі',2,2,(b,P)=>{b.dome(0,-.02,-.15,.92,0x6cbf45,.62,{fx:2});b.at(0,.0,.62,0,b=>{b.box(0,0,-.05,1,.5,.2,P.w);b.at(0,.27,.07,0,b=>b.cyl(0,0,0,.2,.2,.03,P.a,14),1,Math.PI/2);b.sph(.1,.27,.11,.02,GO,{seg:5});b.win(-.36,.17,.05,0,.14,.14);b.win(.36,.17,.05,0,.14,.14);b.box(0,.5,-.02,1.1,.06,.3,P.r)});chim(b,.35,.4,-.35,.3);for(let i=0;i<5;i++)b.sph(-.5+i*.25,.42-Math.abs(i-2)*.03,.45,.035,[0xff6f9c,GO,0xffffff][i%3],{seg:5})},{pop:3,smoke:[.35,.8,-.35],p:[0xe9cf9a,0xa86a3c,0x3f9e5a]});
I('uy','jer','Су үстіндегі үй',2,2,(b,P)=>{for(const x of[-.7,.7])for(const z of[-.7,.7])b.cyl(x,-.1,z,.05,.05,.3,WD,6);b.box(0,.18,0,1.7,.05,1.7,0xc98f4e);b.at(0,.23,-.1,0,b=>{b.box(0,0,0,1,.4,.95,P.w);b.hip(0,.42,0,1,.55,.95,P.r,.16);b.door(0,.475,0,P.a);b.win(-.32,.14,.475,0,.16,.16);b.win(.32,.14,.475,0,.16,.16)});for(let i=-3;i<4;i++)b.box(i*.26,.23,.82,.025,.14,.025,WD)},{pop:3,on:'water',p:[0xf0d9a8,0xc9a050,0x3a8f8f]});
// көппәтерлі
[['pater3','Пәтерлер үйі',2,2,16,[0xe8b088,0x4f8f4a,0x7a3f22],1.6,1.4,4,'flat',1],['pater5','Бес қабатты үй',4,2,40,[0xf2e2c0,0xb5553f,0x3a7fa5],3.5,1.3,5,'flat',1],['pater9','Тоғыз қабатты үй',3,2,54,[0xdfe9ee,0x3a7fa5,0xe0953a],2.5,1.3,9,'flat',1],['kondo','Кірпіш кондоминиум',3,2,30,[0xb5553f,0x3f9eb5,0x3a4f7f],2.5,1.4,4,'flat',0],['gardenap','Бақты пәтерлер',3,3,36,[0xf4dc8f,0x5aa04a,0x8a4b2a],2.4,1.6,5,'mans',1],['parij','Париж үйі',2,2,24,[0xf3e6cc,0x5b6b80,0x3a4f7f],1.7,1.5,4,'mans',1],['loft','Лофт',2,2,18,[0xa8503a,0x3d4350,0xf0c040],1.6,1.4,3,'flat',0]]
.forEach(([id,n,w,d,pop,p,bw,bd,fl,t,ba])=>I('uy',id,n,w,d,(b,P)=>{const fh=.32,z=-.1,H=fl*fh+.08;b.box(0,0,z,bw+.05,.08,bd+.05,ST);b.box(0,.08,z,bw,H-.08,bd,P.w);b.wins(0,.06,z,bw,bd,fl,fh,{w:id=='loft'?.26:.13,h:.17,step:id=='loft'?.42:.3});
  if(ba)for(let f=1;f<fl;f++)for(let i=0;i<Math.max(1,Math.round(bw/.95));i++){const k=Math.max(1,Math.round(bw/.95)),x=(i-(k-1)/2)*(bw/k);b.box(x,.06+f*fh,z+bd/2+.07,.38,.13,.15,i%2?P.a:0xffffff)}
  if(t=='mans'){b.frus(0,H,z,bw+.08,bd+.08,bw-.18,bd-.18,.34,P.r);b.deck(0,H+.34,z,bw-.14,bd-.14,0xffffff);for(let i=0;i<3;i++)b.win((i-1)*bw*.3,H+.06,z+bd/2-.01,0,.13,.17)}else{b.box(0,H-.02,z,bw+.14,.05,bd+.14,0xffffff);b.deck(0,H+.03,z,bw+.08,bd+.08,P.r);b.box(-bw*.25,H+.08,z-.1,.35,.18,.35,ST);b.cyl(bw*.28,H+.08,z,.13,.13,.18,GR,8)}
  b.door(0,z+bd/2,0,P.a,.22,.25,.03);b.box(0,.3,z+bd/2+.12,.4,.035,.24,P.r);for(const s of[-1,1])bush(b,s*(w/2-.2),d/2-.2)
},{pop,p}));
// ---------- Зәулім үйлер ----------
const crown=(b,y,w,c)=>{b.box(0,y,0,w,.04,w,0xffffff);b.deck(0,y+.03,0,w+.02,w+.02,c);b.box(-w*.15,y+.06,-w*.1,w*.35,.16,w*.3,GR);b.box(w*.2,y+.06,w*.15,w*.2,.1,w*.2,ST)};
const ant=(b,y,h)=>{b.cyl(0,y,0,.03,.008,h,0xe8e8e8,6);b.sph(0,y+h,0,.03,0xff4030,{seg:6},3)};
const Z=(id,n,w,d,pop,p,fn)=>I('zau',id,n,w,d,(b,P)=>{b.box(0,0,0,w-.15,.05,d-.15,0xd9d4c8);fn(b,P);for(const s of[-1,1])b.leaf(s*(w/2-.2),.14,d/2-.2,.13,LF)},{pop,p});
Z('zkub','Шыны мұнара',2,2,80,[0x3f86c0,0xe8eef2,0x9fdcf5],(b,P)=>{b.box(0,.05,0,1.4,5,1.4,P.w);b.bands(0,.1,0,1.4,1.4,16,.305,P.a);crown(b,5.05,1.45,P.r)});
Z('zbiznes','Бизнес орталық',2,2,90,[0xe9e2d2,0x3a6f9f,0x7cc6e8],(b,P)=>{b.box(0,.05,0,1.6,.5,1.6,P.r);b.bands(0,.05,0,1.6,1.6,1,.5,P.a);b.box(0,.55,0,1.3,4.2,1.3,P.w);b.wins(0,.55,0,1.3,1.3,14,.3,{w:.2,h:.19,step:.3,c:P.a,fr:null});crown(b,4.75,1.4,P.r)});
Z('zsatyly','Сатылы мұнара',3,3,140,[0xf0d9b0,0xb5703a,0x7cc6e8],(b,P)=>{let y=.05,w=2.3;for(const h of[1.5,1.8,1.8,1.2]){b.box(0,y,0,w,h,w,P.w);b.wins(0,y,0,w,w,Math.round(h/.3),.3,{w:.13,h:.18,step:.27,c:P.a,fr:null});b.box(0,y+h,0,w+.06,.05,w+.06,P.r);y+=h;w-=.5}b.frus(0,y,0,.6,.6,.1,.1,.6,P.r);ant(b,y+.6,.9)});
Z('zburama','Бұралған мұнара',2,2,110,[0x2fa5a8,0xffffff,0x8fe6e0],(b,P)=>{for(let i=0;i<20;i++)b.at(0,.05+i*.29,0,i*.075,b=>{b.box(0,0,0,1.25,.27,1.25,P.w);b.bands(0,-.02,0,1.25,1.25,1,.29,P.a,.7);b.box(0,.26,0,1.32,.03,1.32,P.r)});ant(b,5.85,.6)});
Z('zdongelek','Дөңгелек мұнара',2,2,85,[0xf5f0e6,0x3a7fb5,0x6cc3ea],(b,P)=>{for(let i=0;i<15;i++){b.cyl(0,.05+i*.31,0,.72,.72,.2,P.a,18,1+b.rnd()*.4,0);b.cyl(0,.25+i*.31,0,.78,.78,.11,P.w,18)}b.dome(0,4.7,0,.7,P.r,.6)});
Z('zoq','Оқ тәрізді мұнара',2,2,120,[0x2f6f9f,0xe0a030,0x8fd8f0],(b,P)=>{const f=t=>.42+.42*Math.sin(Math.PI*(.18+t*.82));for(let i=0;i<18;i++)b.cyl(0,.05+i*.3,0,f(i/18),f((i+1)/18),.3,i%2?P.w:P.a,16,i%2?0:1+b.rnd()*.4,0);b.dome(0,5.45,0,.42,P.r,1.1)});
Z('zegiz','Егіз мұнаралар',3,2,180,[0xc9d6de,0x5a7f95,0x7cc6e8],(b,P)=>{for(const s of[-1,1])b.at(s*.75,0,0,0,b=>{b.cyl(0,.05,0,.55,.55,3.6,P.w,8);for(let i=0;i<12;i++)b.cyl(0,.15+i*.3,0,.56,.56,.17,P.a,8,1+b.rnd()*.4,0);b.cyl(0,3.65,0,.45,.38,.8,P.w,8);b.cyl(0,4.45,0,.32,.25,.5,P.r,8);b.cone(0,4.95,0,.15,1.2,0xe8eef2,8)});b.box(0,2.1,0,1,.16,.22,P.r);b.box(0,2.26,0,1,.1,.18,P.a,1.1);b.line([-.3,1.5,0],[0,2.1,0],.03,P.w);b.line([.3,1.5,0],[0,2.1,0],.03,P.w)});
Z('zpir','Пирамида мұнара',2,2,90,[0x7f98ad,0xffffff,0x9fd8ee],(b,P)=>{for(let i=0;i<16;i++){const w=1.55*(1-i/17.5),v=1.55*(1-(i+1)/17.5);b.frus(0,.05+i*.36,0,w,w,v,v,.36,i%3?P.a:P.w,i%3?1+b.rnd()*.4:0,1)}ant(b,5.75,.4)});
Z('zempire','Ар-деко мұнара',3,3,200,[0xe3d3b0,0x8f7f60,0x5a7f9f],(b,P)=>{b.box(0,.05,0,2.4,.9,2.2,P.w);b.wins(0,.05,0,2.4,2.2,3,.3,{w:.12,h:.18,step:.22,c:P.a,fr:null});b.box(0,.95,0,1.8,.8,1.6,P.w);b.wins(0,.95,0,1.8,1.6,3,.27,{w:.1,h:.17,step:.2,c:P.a,fr:null});b.box(0,1.75,0,1.2,4,1.1,P.w);b.wins(0,1.75,0,1.2,1.1,14,.285,{w:.09,h:.19,step:.17,c:P.a,fr:null});for(const s of[-1,1])b.box(s*.5,1.75,0,.12,4.2,1.15,P.r);b.box(0,5.75,0,.9,.4,.8,P.w);b.box(0,6.15,0,.55,.35,.5,P.w);b.cyl(0,6.5,0,.18,.1,.6,GR,8);ant(b,7.1,1)});
Z('zspiral','Бақты мұнара',2,2,70,[0xf7f3ea,0xd9b98c,0x9adcf0],(b,P)=>{for(let i=0;i<13;i++){b.box(0,.05+i*.36,0,1.2,.36,1.2,P.a,1+b.rnd()*.4);b.box(0,.05+i*.36,0,1.45,.06,1.45,P.w);for(let k=0;k<4;k++){const a=(k*2+i)*.8;b.leaf(Math.cos(a)*.66,.18+i*.36,Math.sin(a)*.66,.12,LF)}}b.box(0,4.73,0,1.45,.07,1.45,P.r);tree(b.at(0,0,0,0,()=>{}),0,0,.01);b.at(.2,4.8,.2,0,b=>tree(b,0,0,.7));b.at(-.3,4.8,-.2,0,b=>tree(b,0,0,.6))});
Z('zgate','Арка мұнара',3,2,160,[0x3f7fa8,0xe8eef2,0x9fd8ee],(b,P)=>{for(const s of[-1,1]){b.box(s*.95,.05,0,.6,4,1.2,P.w);b.at(s*.95,.05,0,0,b=>b.bands(0,0,0,.6,1.2,13,.305,P.a))}b.box(0,4.05,0,2.5,.7,1.2,P.w);b.bands(0,4.05,0,2.5,1.2,2,.34,P.a);b.box(0,4.75,0,2.55,.06,1.25,P.r)});
Z('zhotel','Отель',3,2,120,[0xf7e6d0,0xc0483a,0x7cc6e8],(b,P)=>{b.box(0,.05,0,2.6,.5,1.6,P.w);b.bands(0,.05,0,2.6,1.6,1,.5,P.a);b.box(0,.55,-.1,2.2,3,1,P.w);b.wins(0,.55,-.1,2.2,1,10,.3,{w:.17,h:.17,step:.27,c:P.a});b.box(0,3.55,-.1,2.3,.08,1.1,P.r);b.box(0,3.63,.2,1.3,.35,.08,P.r);for(let i=0;i<5;i++)b.at(-.5+i*.25,3.7,.25,0,b=>ICON.star(b),.45);b.box(0,.45,.95,.8,.05,.4,P.r);flag(b,-.9,3.63,0);flag(b,.9,3.63,0)});
Z('zyelken','Желкен мұнара',3,2,150,[0xffffff,0x2f8fc0,0x6cc8ee],(b,P)=>{const n=16,f=t=>1.15*Math.cos(t*1.45);for(let i=0;i<n;i++){const y=.05+i*.34,x1=-1.1+f(i/n)*2,x2=-1.1+f((i+1)/n)*2;for(const s of[1,-1]){const z=s*.42;b.quad([-1.1,y,z],[x1,y,z],[x2,y+.24,z],[-1.1,y+.24,z],P.a,1+b.rnd()*.4);b.quad([-1.1,y+.24,z],[x2,y+.24,z],[x2,y+.34,z],[-1.1,y+.34,z],P.w)}b.quad([x1,y,.42],[x1,y,-.42],[x2,y+.34,-.42],[x2,y+.34,.42],P.w)}b.box(-1.13,.05,0,.1,5.9,.95,P.r);b.cyl(-1.13,5.9,0,.03,.01,.8,W,6)});
Z('zhexa','Алтыбұрыш мұнара',2,2,100,[0x5a4f8f,0xf0c040,0xb0a8f0],(b,P)=>{for(let i=0;i<4;i++){b.cyl(0,.05+i*1.25,0,.72-i*.06,.66-i*.06,1.2,P.w,6);for(let k=0;k<4;k++)b.cyl(0,.15+i*1.25+k*.29,0,.735-i*.06-k*.014,.725-i*.06-k*.014,.17,P.a,6,1+b.rnd()*.4,0);b.cyl(0,1.25+i*1.25,0,.72-i*.06,.72-i*.06,.05,P.r,6)}ant(b,5.05,.8)});
Z('zbank','Қаржы мұнарасы',2,2,95,[0x2f3f55,0xe0b040,0xf5d890],(b,P)=>{b.box(0,.05,0,1.4,4.4,1.4,P.w);for(let s=0;s<4;s++)b.at(0,0,0,s*Math.PI/2,b=>{for(let i=0;i<6;i++)b.rect(-.55+i*.22,.2,.71,0,.13,4.1,P.a,1+b.rnd()*.4);for(let i=0;i<4;i++){b.line([-.7,.05+i*1.1,.72],[.7,1.15+i*1.1,.72],.03,P.r);b.line([.7,.05+i*1.1,.72],[-.7,1.15+i*1.1,.72],.03,P.r)}});b.frus(0,4.45,0,1.4,1.4,.1,.1,1,P.r)});
Z('zoffice','Кең кеңсе',4,2,110,[0xdfe6ea,0x3f9e8f,0x6cb8dd],(b,P)=>{b.box(-.7,.05,0,2,2.4,1.4,P.w);b.bands(-.7,.05,0,2,1.4,8,.3,P.a);b.box(1,.05,0,1.4,1.5,1.4,P.r);b.at(1,.05,0,0,b=>b.bands(0,0,0,1.4,1.4,5,.3,P.a));b.box(-.7,2.45,0,2.08,.07,1.48,P.r);b.box(1,1.55,0,1.46,.06,1.46,P.w);b.cyl(1,1.61,0,.45,.45,.02,0x5a6070,16);b.box(1,1.632,0,.08,.005,.4,0xffffff)});
Z('zcapsul','Капсула мұнара',2,2,60,[0xf4efe4,0xe0703a,0x5fb6dc],(b,P)=>{b.box(0,.05,0,.7,4.3,.7,GR);for(let i=0;i<10;i++)for(let s=0;s<4;s++)b.at(0,.2+i*.41,0,s*Math.PI/2,b=>{const x=(i+s)%2?.22:-.22;b.box(x,0,.5,.42,.36,.4,(i*s+i)%4==1?P.r:P.w);b.at(x,.18,.7,0,b=>b.cyl(0,0,0,.11,.11,.015,P.a,10,1+b.rnd()*.4),1,Math.PI/2)});crown(b,4.35,.8,P.r)});
