'use strict';
// Дайын қала құрастырғыш (бастапқы қала және «кездейсоқ қала»)
function genCity(seed,demo,opt={}){
  // үлгі қала 64×64, ол картаның ортасындағы 4×4 бөлікке түседі
  const N0=64,M=48,ix=(x,z)=>gIx(x+M,z+M),can=(t,x,z,r)=>gCan(t,x+M,z+M,r),add=(t,x,z,r,v)=>gAdd(t,x+M,z+M,r,v);
  let s=seed||1;const R=()=>{s=(s*16807)%2147483647;return s/2147483647},pk=a=>a[Math.floor(R()*a.length)],sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  {const l=new Uint8Array(NC*NC);for(const k of LAND0)l[k]=1;if(demo)l[2*NC+3]=l[2*NC+4]=1;load({v:2,l:[...l].join(''),g:'',o:'',b:[],a:[]})}const put=(id,x,z,r=0,v=0)=>BY[id]&&can(BY[id],x,z,r)?add(BY[id],x,z,r,v):null;
  // өзен
  const river=demo||R()>.35,rc=demo?3:1+Math.floor(R()*5);if(river)for(let z=0;z<54;z++){const c=rc*9+4.5+Math.sin(z*.23)*1.3;for(let x=0;x<N0;x++)if(Math.abs(x+.5-c)<2.1)G0[ix(x,z)]=1}
  // жолдар
  for(let k=0;k<8;k++)for(let i=0;i<N0;i++){const p=k*9;if(k<7)O0[ix(i,p)]=k==3?9:1;if(i<=54)O0[ix(p,i)]=1}
  // теміржол сақинасы (айналасындағы жол басын кесіп өтпейді)
  for(let x=1;x<63;x++){O0[ix(x,56)]=5;O0[ix(x,62)]=5}for(let z=56;z<63;z++){O0[ix(1,z)]=5;O0[ix(62,z)]=5}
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
  const lm=opt.lm?opt.lm.filter(i=>BY[i]):['zenkov','qazotel','koktobe','opera','esentai','taueldik','medeu','meshit'],nl=opt.lm?lm.length:9;
  const D=[['air','farm','farm','river','fun','fun','farm'],['res','lake','one:koktobe','river','one:medeu','civ','res'],['res','shop','one:zenkov','river','sky','sky','res2'],['res2','civ','one:opera','river','sky','one:qazotel','shop'],['park','res','shop','river','civ','res2','park'],['res','res2','res','river','shop','res','one:taueldik']];
  const pool=opt.lm?(opt.small?['res','res','res','res2','park','shop','civ','farm','one','one']:['res','res2','res','sky','shop','civ','farm','park','fun','one','one']):['res','res','res2','sky','shop','shop','civ','farm','fun','park','lake','one','one'];
  for(let j=0;j<6;j++)for(let i=0;i<7;i++){let k=demo?D[j][i]:river&&i==rc?'river':pk(pool);const X=i*9+1,Z=j*9+1;if(k=='one'){const m=lm.splice(Math.floor(R()*lm.length),1)[0];k=m?'one:'+m:'park'};k.startsWith('one:')?kinds.one(k.slice(4))(X,Z):kinds[k](X,Z)}
  for(const m of lm.splice(0,opt.lm?9:0))for(let i=0;i<60;i++){const X=1+9*(R()*7|0),Z=1+9*(R()*6|0);if(put(m,X+(R()*4|0),Z+(R()*4|0)))break}
  put('vokzal',29,57,0);const Fz=sh(by('zav',4));let x=3;for(const f of Fz){const t=BY[f];if(x+t.w>28&&x<36)x=36;if(x+t.w>61)break;if(put(f,x,57,0))x+=t.w+1}for(let a=2;a<62;a++)for(let z=57;z<62;z++)if(R()<.2)put(pk(['shyrsha','qaragai','buta']),a,z);
  // Алматы үлгісінде қаланың тау жағында әуежай тұрады
  if(demo){for(let z=-3;z<0;z++)O0[ix(9,z)]=1;const h=put('auejai',5,-15,0);if(h){[['a320',0],['b787',0],['atr',0],['bizjet',0]].forEach(([t,v],i)=>Air.put(BY[t],v,h,i));Air.put(BY.sanheli,0,h,6);Air.put(BY.turheli,0,h,7)}for(let i=0;i<60;i++)put(pk(['shyrsha','qaragai','terek','buta']),Math.floor(R()*32)-0,Math.floor(R()*3)-3)}
  for(const b of B.keys())dirtyK.add(b);markAll();roadsD=true;emit=null
}
