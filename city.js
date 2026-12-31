'use strict';
// Дайын қала құрастырғыш (бастапқы қала және «кездейсоқ қала»)
function genCity(seed,demo,opt={}){
  // үлгі қала 64×64, ол картаның ортасындағы 4×4 бөлікке түседі
  // opt.town — нақты қала: орам саны, әуежайы, жағалауы towns.js кестесінен
  const TW8=opt.town,CC=TW8?TW8.c:7,CR=TW8?TW8.r:6,N0=CC*9+1,NZ=CR*9+1,AD=TW8?[4,12,16][TW8.air]:0,SEA=TW8&&TW8.sea?16:0;
  const M=TW8?Math.round(HF-(N0-SEA)/2):HF-32,Mz=TW8?Math.round(HF-(AD+3+NZ+8)/2)+AD+3:HF-32,ix=(x,z)=>gIx(x+M,z+Mz),can=(t,x,z,r)=>gCan(t,x+M,z+Mz,r),add=(t,x,z,r,v)=>gAdd(t,x+M,z+Mz,r,v);
  let s=seed||1;const R=()=>{s=(s*16807)%2147483647;return s/2147483647},pk=a=>a[Math.floor(R()*a.length)],sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  {const l=new Uint8Array(NC*NC);for(const k of LAND0)l[k]=1;if(demo)l[(NC/2-3)*NC+NC/2-2]=l[(NC/2-3)*NC+NC/2-1]=1;if(TW8){l.fill(0);const f=v=>Math.max(0,Math.min(NC-1,Math.floor(v/CH)));for(let a=f(M-SEA);a<=f(M+Math.max(N0,TW8.air==2?32:24));a++)for(let b=f(Mz-AD-4);b<=f(Mz+NZ+7);b++)l[b*NC+a]=1}load({v:2,N:HF*2,l:[...l].join(''),g:'',o:'',b:[],a:[]})}const put=(id,x,z,r=0,v=0)=>BY[id]&&can(BY[id],x,z,r)?add(BY[id],x,z,r,v):null;
  // өзен
  const river=TW8?TW8.rc>=0:demo||R()>.35,rc=TW8?TW8.rc:demo?3:1+Math.floor(R()*5);if(river)for(let z=0;z<NZ-1;z++){const c=rc*9+4.5+Math.sin(z*.23)*1.3;for(let x=0;x<N0;x++)if(Math.abs(x+.5-c)<(TW8&&TW8.rw||2.1))G0[ix(x,z)]=1}
  // жолдар
  for(let k=0;k<=CR;k++)for(let i=0;i<N0;i++)O0[ix(i,k*9)]=k==CR>>1?9:1;for(let k=0;k<=CC;k++)for(let i=0;i<NZ;i++)if(O0[ix(k*9,i)]!=9)O0[ix(k*9,i)]=1;
  // теміржол сақинасы (айналасындағы жол басын кесіп өтпейді)
  for(let x=1;x<N0-1;x++){O0[ix(x,NZ+1)]=5;O0[ix(x,NZ+7)]=5}for(let z=NZ+1;z<NZ+8;z++){O0[ix(1,z)]=5;O0[ix(N0-2,z)]=5}
  const face=(x,z,w,d,X,Z,W0,D0)=>{const q=[[Z+D0-z-d,0],[X+W0-x-w,1],[z-Z,2],[x-X,3]].sort((a,b)=>a[0]-b[0]);return q[0][1]};
  function fit(id,X,Z,W0,D0,edge){const t=BY[id];if(!t)return null;const c=[];for(let x=X;x<X+W0;x++)for(let z=Z;z<Z+D0;z++){const e=Math.min(x-X,z-Z,X+W0-x-t.w,Z+D0-z-t.d);c.push([edge?e:R(),x,z])}c.sort((a,b)=>a[0]-b[0]);
    for(const[,x,z]of c){let[w,d]=[t.w,t.d],r=face(x,z,w,d,X,Z,W0,D0);if(r%2&&w!=d){[w,d]=[d,w];r=face(x,z,w,d,X,Z,W0,D0);if(!(r%2))continue}if(x+w<=X+W0&&z+d<=Z+D0&&can(t,x,z,r))return add(t,x,z,r,t.p&&(t.cat=='uy'&&t.w<4||t.cat=='dk')&&R()>.45?1+Math.floor(R()*8):0)}return null}
  const TR=['emen','terek','qaiyn','alma','sakura','buta','gulbuta'],FL=ITEMS.filter(i=>i.cat=='gul'&&i.w==1&&i.paint).map(i=>i.id);
  function block(X,Z,W0,D0,must,pool,n,trees=.3){for(const m of must)fit(m,X,Z,W0,D0,1);for(let i=0;i<n;i++)fit(pk(pool),X,Z,W0,D0,1);for(let x=X;x<X+W0;x++)for(let z=Z;z<Z+D0;z++)if(!occ[ix(x,z)]&&!O0[ix(x,z)]&&G0[ix(x,z)]!=1){const q=R();if(q<trees)put(pk(TR),x,z);else if(q<trees+.09)put(pk(FL),x,z);else if(q<trees+.12)put(pk(['oryndyq','sham','sham2']),x,z,Math.floor(R()*4))}}
  const by=(c,w=9)=>ITEMS.filter(i=>i.cat==c&&i.w<=w&&!i.on&&!i.paint).map(i=>i.id),H=by('uy',2),H3=by('uy',3),SK=by('zau'),SHOP=by('dk',2),QG=by('qog',3),FUN=by('oy',3),FER=['qora','siyr','jylqy','qoi','tauyq','eshki','jeldiirmen','silos','jyljai','ara','traktor'],CROPS=ITEMS.filter(i=>i.cat=='fer'&&i.paint).map(i=>i.id);
  const plaza=(X,Z,W0,D0,g)=>{for(let x=X;x<X+W0;x++)for(let z=Z;z<Z+D0;z++)if(G0[ix(x,z)]!=1)G0[ix(x,z)]=g};
  const kinds={
    res:(X,Z)=>block(X,Z,8,8,[],H,17,.45),res2:(X,Z)=>block(X,Z,8,8,['pater5'],H3,12,.4),sky:(X,Z)=>{plaza(X,Z,8,8,6);block(X,Z,8,8,sh(SK).slice(0,7),SK,6,.12)},
    shop:(X,Z)=>{plaza(X,Z,8,8,3);block(X,Z,8,8,[],SHOP,16,.12)},civ:(X,Z)=>block(X,Z,8,8,sh(QG).slice(0,5),QG.concat(SHOP),5,.3),
    farm(X,Z){fit(pk(['qora','siyr','jylqy']),X,Z,8,8,1);fit(pk(['qoi','jeldiirmen','silos','tauyq']),X,Z,8,8,1);let c=0;const cs=sh(CROPS);for(let a=0;a<2;a++)for(let b=0;b<2;b++){const id=cs[c++];for(let x=0;x<4;x++)for(let z=0;z<4;z++)put(id,X+a*4+x,Z+b*4+z)}},
    fun(X,Z){plaza(X,Z,8,8,4);block(X,Z,8,8,sh(['shorpe','amerika','karusel','munara','kese','atkenshek','autodrom','bouling']).slice(0,6),FUN,5,.12)},
    park(X,Z){for(let i=0;i<8;i++){O0[ix(X+i,Z+3)]=4;O0[ix(X+3,Z+i)]=4}put('subq2',X+4,Z+4);put('besedka',X,Z);put('oinalan',X+5,Z);put('gulsagat',X,Z+5);block(X,Z,8,8,[],['oryndyq','sham','raushan','kemp','esglob'],14,.5)},
    lake(X,Z){for(let x=0;x<8;x++)for(let z=0;z<8;z++)if((x-3.5)**2+(z-3.5)**2<8.5)G0[ix(X+x,Z+z)]=1;for(const q of['aqqu','uirek','togan','jelken','qayiq','togan'])for(let i=0;i<9;i++)if(put(q,X+2+Math.floor(R()*4),Z+2+Math.floor(R()*4),Math.floor(R()*4)))break;block(X,Z,8,8,[],['oryndyq','piknik','ustel','sham'],7,.6)},
    river(X,Z){for(let i=0;i<16;i++)put(pk(['togan','qamys','qayiq','aqqu','jelken','uirek','yahta']),X+Math.floor(R()*8),Z+Math.floor(R()*8),pk([0,2]));block(X,Z,8,8,[],['besedka','oryndyq','sham','kottej'],6,.55)},
    one:id=>(X,Z)=>{plaza(X,Z,8,8,pk([5,12,15,3]));const t=BY[id];put(id,X+Math.floor((8-t.w)/2),Z+Math.floor((8-t.d)/2));for(const[a,b]of[[0,0],[7,0],[0,7],[7,7]])put('sham2',X+a,Z+b);for(let i=1;i<7;i++){put(i%2?'raushan':'koktem',X+i,Z);put(i%2?'raushan':'koktem',X+i,Z+7);put('qbuta',X,Z+i);put('qbuta',X+7,Z+i)}},
    air(X,Z){block(X,Z,8,8,['kopparking','zapravka'],SHOP.concat(QG),9,.25)}
  };
  if(TW8){town();seaFit();for(const b of B.keys())dirtyK.add(b);markAll();roadsD=true;emit=null;return}
  function town(){
    const T=TW8,dry=opt.dry||0,n=CC*CR,low=T.low,
      tr=dry>.85?['terek','buta','saksaul','uyenki','saksaul']:dry>.5?['terek','emen','uyenki','buta','qaiyn','alma']:dry<.2?['qaiyn','shyrsha','qaragai','emen','kokshyrsha','buta']:['emen','terek','qaiyn','shyrsha','buta','alma'],dens=dry>.85?.13:dry>.5?.24:.36;
    TR.splice(0,99,...tr);FL.splice(0,99,'raushan','koktem');
    const HS=['kottej','ekiqabat','qalauy','garajuy','gambrel','mansard','bungalo','duplex','aralas','agashuy'],PT5=['pater5','pater3','pater5','pater9','kondo'],PTH=['pater9','pater12','pater16','pater9','paterK','pater5'],
      SKY=['zkub','zbiznes','zoffice','zbank','zdongelek','zburama','zhexa','zkristal','zyelken','zhotel','zegiz'],
      SH=['nanhana','kofe','pizza','dari','market','kiim','jemis','et','shashtaraz','telefon','kitapdk','sut','shaihana','ayaqkiim','sport','bank','poshta','avto','burger','baursaq'],
      CV=['mektep','balabaqsha','auruhana','emhana','police','ort','universitet','kitaphana','sot','ozon','sportzal','poshta','kolledj','mejitk','muzmektep','kinoteatr'];
    let cv=sh(CV.slice(3));const civ=k=>{const o=[];while(k--)o.push(cv.length?cv.shift():pk(CV));return o};
    const K={
      res:(X,Z)=>block(X,Z,8,8,[],HS,17,dens),
      flat:(X,Z)=>{const q=low?['pater3','pater5']:n>34&&R()<.5?PTH:PT5;block(X,Z,8,8,[pk(['balabaqsha','oinalan','parking','basket']),...sh(q).slice(0,3)],q,8,dens*.9)},
      sky:(X,Z)=>{plaza(X,Z,8,8,6);block(X,Z,8,8,sh(SKY).slice(0,5),SKY,5,.1)},
      shop:(X,Z)=>{plaza(X,Z,8,8,5);block(X,Z,8,8,[],SH,15,.1)},
      civ:(X,Z)=>block(X,Z,8,8,civ(3),SH,4,dens),
      park:(X,Z)=>kinds.park(X,Z),lake:(X,Z)=>kinds.lake(X,Z),farm:(X,Z)=>kinds.farm(X,Z),
      river:(X,Z,j)=>{for(let i=0;i<9;i++)put(pk(['qamys','qayiq','uirek','jelken','qamys']),X+Math.floor(R()*8),Z+Math.floor(R()*8),pk([0,2]));if(T.br&&j==CR>>1)for(let z=Z+2,ok=0;z<Z+7&&!ok;z++)for(let x=X-1;x<X+5&&!ok;x++)ok=!!put('golden',x,z,1);block(X,Z,8,8,[],['oryndyq','sham','besedka'],5,dens*1.3)},
      ind(X,Z,j,q){plaza(X,Z,8,8,14);for(const f of q)fit(f,X,Z,8,8,1);for(const f of['zqoima','konteiner','sutor','parking'])fit(f,X,Z,8,8,1);block(X,Z,8,8,[],['sham3'],2,.12)},
      sq(X,Z,j,q){plaza(X,Z,8,8,pk([5,6,15]));const L=q.map(i=>BY[i]).filter(Boolean).sort((a,b)=>b.w*b.d-a.w*a.d);let first=L[0];if(L.length==1)put(first.id,X+(8-first.w>>1),Z+(8-first.d>>1));else{let z=Z+1;for(const t of L){put(t.id,X+(8-t.w>>1),z)||fit(t.id,X,Z,8,8,1);z+=t.d+(z+t.d+L[L.length-1].d<Z+8?1:0)}}
        for(const[a,b]of[[0,0],[7,0],[0,7],[7,7]])put('sham2',X+a,Z+b);for(let i=1;i<7;i++){put(i%2?'raushan':'koktem',X+i,Z);put(i%2?'raushan':'koktem',X+i,Z+7);put('qbuta',X,Z+i);put('qbuta',X+7,Z+i)}for(const a of[1,6])for(const b of[1,3,6])put(pk(tr),X+a,Z+b)}};
    // орамдарды орталықтан шетке қарай бөлу
    const mid=[(CC-1)/2,(CR-1)/2],G={},fixed=Object.values(T.fix||{}).join('+').split('+'),free=[];for(const k in T.fix||{})G[k]=['sq',T.fix[k].split('+')];
    for(let j=0;j<CR;j++)for(let i=0;i<CC;i++){const k=i+','+j;if(G[k])continue;if(i==T.rc){G[k]=['river'];continue}free.push([Math.hypot(i-mid[0],(j-mid[1])*1.1)+R()*.35,i,j,k])}
    const take=(f,v)=>{if(!free.length)return;let b=0;for(let q=1;q<free.length;q++)if(f(free[q])<f(free[b]))b=q;G[free.splice(b,1)[0][3]]=v};const ctr=q=>q[0],edge=q=>-q[0],south=q=>-q[2]*3-Math.abs(q[1]-mid[0])*.5;
    const yard=[...T.ind],inY=[];let wy=N0-6;for(const f of T.ind){const t=BY[f];if(t&&t.w+1<=(N0>>1)-5&&t.d<=5&&inY.length<(n>24?2:1)){inY.push(f);yard.splice(yard.indexOf(f),1)}}
    if(!fixed.includes('akimdik'))take(ctr,['sq',['akimdik','subq2']]);
    for(const m of T.lm)take(q=>q[0]+(m.includes('burabai')||m.includes('raketa')||m.includes('aralkeme')?-q[0]*2:0),['sq',m.split('+')]);
    for(let i=0;i<T.sk;i++)take(ctr,['sky']);
    while(yard.length)take(south,['ind',yard.splice(0,2)]);
    if(T.lake)take(edge,['lake']);for(let i=0;i<Math.min(T.fa||0,Math.ceil(free.length*.3));i++)take(edge,['farm']);
    const left=free.length;for(let i=0;i<Math.max(1,Math.round(left*.14));i++)take(ctr,['shop']);for(let i=0;i<Math.max(1,Math.round(left*.2));i++)take(ctr,['civ']);if(n>11)for(let i=0;i<Math.max(1,Math.round(n*.05));i++)take(ctr,['park']);
    const fl=Math.round(free.length*(T.flats?.9:low?.2:n>34?.62:.5));for(let i=0;i<fl;i++)take(ctr,['flat']);while(free.length)take(ctr,['res']);
    // шөлейт қалада көгал аз
    if(dry>.7)for(let z=-AD-3;z<NZ+8;z++)for(let x=-2;x<N0+2;x++)if(inb(x+M,z+Mz)&&!G0[ix(x,z)]&&n2(x*.16+9,z*.16)<(dry-.45)*.85)G0[ix(x,z)]=2;
    for(let j=0;j<CR;j++)for(let i=0;i<CC;i++){const q=G[i+','+j];K[q[0]](i*9+1,j*9+1,j,q[1])}
    // жағалау: жағажай, пирс, кемелер
    if(SEA){for(let z=-AD-22;z<NZ+26;z++)for(let x=-SEA-16;x<0;x++)if(inb(x+M,z+Mz)){const w=-3.4+Math.sin(z*.31)*.9;G0[ix(x,z)]=x<w?1:2}for(let z=2;z<NZ-4;z+=5){put(pk(['jagajai','palma','ustel','jagajai']),-2,z);put(pk(['yahta','jelken','qayiq','balyqshy']),-6-Math.floor(R()*3),z+1,pk([0,2]))}for(const z of[8,9*(CR>>1)+4])for(let x=-4;x>-9;x-=2)put('pirs',x-1,z,1);for(const x of[-10,-13])for(let z=6;z<NZ-4;z+=11)put(pk(['keme','kruiz','balyqshy']),x,z,0);for(let z=1;z<NZ;z++)put('shamshyraq',-2,NZ-5)}
    // вокзал мен қойма ауласы
    const vx=(N0>>1)-3;put('vokzal',vx,NZ+2,0);let xl=3,xr=vx+6;inY.forEach((f,i)=>{const t=BY[f];if(i%2==0&&put(f,xl,NZ+2,0))xl+=t.w+1;else if(put(f,xr,NZ+2,0))xr+=t.w+1});for(const f of['zqoima','konteiner','konteiner','sutor'])for(let x=2;x<N0-6;x++)if(put(f,x,NZ+3,0))break;
    for(let a=2;a<N0-2;a++)for(let z=NZ+2;z<NZ+7;z++)if(R()<dens*.5)put(pk(tr),a,z);
    // әуежай не тікұшақ алаңы
    const id=[0,'auejai','auejai2'][T.air];for(let z=-3;z<0;z++)O0[ix(9,z)]=1;
    if(id){const h=put(id,5,-3-AD,0);if(h){const A=T.air==2?['a320','b787','a320','b747','atr','a320']:n>24?['a320','atr','a320']:['atr','a320'],sl=h.t.port.slots;A.forEach((t,i)=>Air.put(BY[t],i%3?0:i,h,i));Air.put(BY[n>24?'polheli':'mi8'],0,h,sl.findIndex(q=>q.k=='h'))}}
    else{const a=put('heliped',8,-6,0);put('heliped',11,-6,0);if(a)Air.put(BY.mi8,0,a,0)}
    for(let i=0;i<N0*1.5;i++)put(pk(tr),Math.floor(R()*N0),Math.floor(R()*3)-3)
  }
  const lm=opt.lm?opt.lm.filter(i=>BY[i]):['zenkov','qazotel','koktobe','opera','esentai','taueldik','medeu','meshit'],nl=opt.lm?lm.length:9;
  const D=[['air','farm','farm','river','fun','fun','farm'],['res','lake','one:koktobe','river','one:medeu','civ','res'],['res','shop','one:zenkov','river','sky','sky','res2'],['res2','civ','one:opera','river','sky','one:qazotel','shop'],['park','res','shop','river','civ','res2','park'],['res','res2','res','river','shop','res','one:taueldik']];
  const pool=opt.lm?(opt.small?['res','res','res','res2','park','shop','civ','farm','one','one']:['res','res2','res','sky','shop','civ','farm','park','fun','one','one']):['res','res','res2','sky','shop','shop','civ','farm','fun','park','lake','one','one'];
  for(let j=0;j<6;j++)for(let i=0;i<7;i++){let k=demo?D[j][i]:river&&i==rc?'river':pk(pool);const X=i*9+1,Z=j*9+1;if(k=='one'){const m=lm.splice(Math.floor(R()*lm.length),1)[0];k=m?'one:'+m:'park'};k.startsWith('one:')?kinds.one(k.slice(4))(X,Z):kinds[k](X,Z)}
  for(const m of lm.splice(0,opt.lm?9:0))for(let i=0;i<60;i++){const X=1+9*(R()*7|0),Z=1+9*(R()*6|0);if(put(m,X+(R()*4|0),Z+(R()*4|0)))break}
  put('vokzal',29,NZ+2,0);const Fz=sh(by('zav',4));let x=3;for(const f of Fz){const t=BY[f];if(x+t.w>28&&x<36)x=36;if(x+t.w>61)break;if(put(f,x,57,0))x+=t.w+1}for(let a=2;a<62;a++)for(let z=57;z<62;z++)if(R()<.2)put(pk(['shyrsha','qaragai','buta']),a,z);
  // Алматы үлгісінде қаланың тау жағында әуежай тұрады
  if(demo){for(let z=-3;z<0;z++)O0[ix(9,z)]=1;const h=put('auejai',5,-15,0);if(h){[['a320',0],['b787',0],['atr',0],['bizjet',0]].forEach(([t,v],i)=>Air.put(BY[t],v,h,i));Air.put(BY.sanheli,0,h,6);Air.put(BY.turheli,0,h,7)}for(let i=0;i<60;i++)put(pk(['shyrsha','qaragai','terek','buta']),Math.floor(R()*32)-0,Math.floor(R()*3)-3)}
  for(const b of B.keys())dirtyK.add(b);markAll();roadsD=true;emit=null
}
