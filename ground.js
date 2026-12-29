'use strict';
// Жер беті: әр ұяшық = негіз (g) + үстіңгі қабат (o). Суретті 2D канваста саламыз.
const N0=160,CS=64,CH=16,NC=N0/CH; // ең үлкен карта: 10×10 бөлік, әр бөлік 16×16
const BASES=[['shop','Көгал'],['su','Су'],['qum','Құм'],['taqta','Шахмат тақта'],['kirpishj','Кірпіш төсем'],['tastos','Тас төсем'],['beton','Бетон алаң'],['agashtos','Ағаш төсем'],['topyraq','Топырақ'],['qar','Қар'],['muz','Мұз'],['asyl','Гүлді шалғын'],['oyu','Ою-өрнек төсем'],['tartan','Спорт жабыны'],['qiyrshyq','Қиыршық тас'],['mramor','Мәрмәр']];
const OVERS=[null,['asfalt','Асфальт жол'],['toproad','Қара жол'],['tasjol','Тас жол'],['jayau','Жаяу жол'],['temirjol','Теміржол'],['otkel','Теміржол өткелі'],['velo','Велосипед жолы'],['alleya','Қызыл аллея'],['dangyl','Даңғыл (жасыл жолақ)']];
const isRoad=o=>o==1||o==2||o==3||o==6||o==9,isRail=o=>o==5||o==6,isWalk=o=>o==4||o==7||o==8;
const linked=(a,b)=>isRoad(a)?isRoad(b):isWalk(a)?isWalk(b)||isRoad(b):false;
const SEAS={koktem:{g:['#86a552','#7a9a49','#93b061'],leaf:[.78,1.0,.5],mix:.3},jaz:{g:['#7f9a50','#738e47','#8ca45c'],leaf:[1,1,1],mix:0},kuz:{g:['#a89a5c','#9b8b50','#b5a76a'],leaf:[.95,.6,.22],mix:.8},qys:{g:['#e6ebef','#d9e1e8','#f2f5f7'],leaf:[.9,.93,.96],mix:.7}};
let season='jaz';
const hsh=(x,z,k=0)=>{const h=Math.sin(x*127.1+z*311.7+k*74.7)*43758.5453;return h-Math.floor(h)};
// n: көршілер маскасы (0:солтүстік -z,1:шығыс +x,2:оңтүстік +z,3:батыс -x)
const DX=[0,1,0,-1],DZ=[-1,0,1,0];
function blob(c,m,i,r){ // m биттері — жалғасқан жақтар; i — шегініс
  const l=m&8?0:i,t=m&1?0:i,R=CS-(m&2?0:i),b=CS-(m&4?0:i),q=(a,d)=>(m>>a&1)||(m>>d&1)?0:r;
  const nw=q(0,3),ne=q(0,1),se=q(1,2),sw=q(2,3);
  c.beginPath();c.moveTo(l+nw,t);c.lineTo(R-ne,t);c.arcTo(R,t,R,t+ne,ne);c.lineTo(R,b-se);c.arcTo(R,b,R-se,b,se);c.lineTo(l+sw,b);c.arcTo(l,b,l,b-sw,sw);c.lineTo(l,t+nw);c.arcTo(l,t,l+nw,t,nw);c.closePath();c.fill()
}
function corners(c,m,dg,i,col){c.fillStyle=col;[[0,1,CS-i,0],[1,2,CS-i,CS-i],[2,3,0,CS-i],[3,0,0,0]].forEach(([a,b,x,y],k)=>{if((m>>a&1)&&(m>>b&1)&&!dg[k])c.fillRect(x,y,i,i)})}
// шөп пен асфальттың ұсақ бүртігі: 8×8 ұяшықта қайталанатын дайын сурет
const texC={};const mixH=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,'0')).join('');
function grassTex(){const dk=season=='qys'?0:Math.round(Math.max(0,(TERR.dry-.45)*1.45)*10)/10,sk=season+dk;if(texC[sk])return texC[sk];const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d'),p=SEAS[season].g.map((h,i)=>mixH(h,['#c2ae7c','#b39f6c','#cfbd8c'][i],dk)),W=(a,b,r,f)=>{for(const u of[-512,0,512])for(const v of[-512,0,512])if(a+u>-r&&a+u<512+r&&b+v>-r&&b+v<512+r)f(a+u,b+v)};x.fillStyle=p[0];x.fillRect(0,0,512,512);
  for(let i=0;i<150;i++)W(hsh(i,1)*512,hsh(i,2)*512,70,(a,b)=>{const r=18+hsh(i,3)*46,g=x.createRadialGradient(a,b,0,a,b,r),k=i%5==0&&season!='qys'?'#a39a62':p[1+i%2];g.addColorStop(0,k+'66');g.addColorStop(1,k+'00');x.fillStyle=g;x.fillRect(a-r,b-r,2*r,2*r)});
  const K=season=='qys'?['rgba(255,255,255,.7)','rgba(180,195,210,.3)']:['rgba(50,74,28,.34)','rgba(190,200,120,.3)','rgba(70,96,38,.34)','rgba(150,150,86,.28)'];for(let i=0;i<15000;i++){const a=hsh(i,11)*512,b=hsh(i,12)*512,l=2+hsh(i,13)*3.4;x.strokeStyle=K[i%K.length];x.lineWidth=.9;x.beginPath();x.moveTo(a,b);x.lineTo(a+(hsh(i,14)-.5)*3.4,b-l);x.stroke()}return texC[sk]=c}
function grainTex(){if(texC.gr)return texC.gr;const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d'),d=x.createImageData(512,512);for(let i=0;i<512*512;i++){const v=hsh(i%512,i>>9,3),k=v>.5?255:0;d.data[i*4]=d.data[i*4+1]=d.data[i*4+2]=k;d.data[i*4+3]=Math.abs(v-.5)*54}x.putImageData(d,0,0);x.strokeStyle='rgba(25,25,28,.3)';for(let i=0;i<9;i++){let a=hsh(i,31)*480+10,b=hsh(i,32)*480+10;x.lineWidth=.8;x.beginPath();x.moveTo(a,b);for(let k=0;k<6;k++){a+=(hsh(i,k,5)-.5)*34;b+=(hsh(i,k,6)-.5)*34;x.lineTo(a,b)}x.stroke()}for(let i=0;i<16;i++){const a=hsh(i,41)*512,b=hsh(i,42)*512,r=12+hsh(i,43)*28,g=x.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,'rgba(30,28,26,.13)');g.addColorStop(1,'rgba(30,28,26,0)');x.fillStyle=g;x.fillRect(a-r,b-r,r*2,r*2)}return texC.gr=c}
const grain=(c,x,z)=>c.drawImage(grainTex(),(x&7)*CS,(z&7)*CS,CS,CS,0,0,CS,CS);
function grass(c,x,z){c.drawImage(grassTex(),(x&7)*CS,(z&7)*CS,CS,CS,0,0,CS,CS);const f=(Math.sin(x*.37+z*.21)+Math.sin(z*.29-x*.17)+Math.sin(x*.11+z*.13))*.33;c.fillStyle=f>0?`rgba(214,204,140,${f*.16})`:`rgba(30,58,20,${-f*.2})`;c.fillRect(-1,-1,CS+2,CS+2);
  if(season=='koktem'&&hsh(x,z,50)>.6)for(let i=0;i<5;i++){c.fillStyle=['#e8e6da','#d8463a','#e2c04a'][i%3];c.beginPath();c.arc(hsh(x,z,i+60)*CS,hsh(x,z,i+70)*CS,1.1,0,7);c.fill()}
  if(season=='kuz'&&hsh(x,z,50)>.4)for(let i=0;i<7;i++){c.fillStyle=['#a8652e','#94482a','#b8924a'][i%3];c.fillRect(hsh(x,z,i+60)*CS,hsh(x,z,i+70)*CS,2,1.6)}}
const TILE={
  2(c,x,z){c.fillStyle='#d8c394';c.fillRect(0,0,CS,CS);for(let i=0;i<14;i++){c.fillStyle=i%2?'#c4ad7c':'#e6d6ae';c.fillRect(hsh(x,z,i)*CS,hsh(x,z,i+20)*CS,2.5,2)}c.strokeStyle='rgba(205,170,105,.4)';c.lineWidth=2;c.beginPath();const y=12+hsh(x,z,3)*36;c.moveTo(4,y);c.quadraticCurveTo(20,y-6,34,y);c.quadraticCurveTo(48,y+6,60,y);c.stroke()},
  3(c){for(let i=0;i<2;i++)for(let j=0;j<2;j++){c.fillStyle=(i+j)%2?'#e8a884':'#bcc2cb';c.fillRect(i*32,j*32,32,32);c.strokeStyle='rgba(80,70,70,.25)';c.lineWidth=1.5;c.strokeRect(i*32+.7,j*32+.7,31,31)}},
  4(c){c.fillStyle='#8a7a6c';c.fillRect(0,0,CS,CS);for(let j=0;j<8;j++)for(let i=-1;i<4;i++){c.fillStyle=['#a8644e','#9c5a46','#b27260'][(i+j*2+3)%3];c.fillRect(i*21.33+(j%2)*10.6+1,j*8+1,19.3,6)}},
  5(c,x,z){c.fillStyle='#9d988c';c.fillRect(0,0,CS,CS);for(let j=0;j<4;j++)for(let i=0;i<4;i++){c.fillStyle=['#c9c4b6','#bdb8a9','#d4cfc2'][Math.floor(hsh(x*4+i,z*4+j)*3)];c.beginPath();c.ellipse(i*16+8,j*16+8,7,6.6,0,0,7);c.fill()}},
  6(c){c.fillStyle='#cfd2d6';c.fillRect(0,0,CS,CS);c.strokeStyle='#b4b8be';c.lineWidth=2;c.strokeRect(1,1,CS-2,CS-2)},
  7(c){for(let i=0;i<8;i++){c.fillStyle=['#a5825c','#987550','#b08d68'][i%3];c.fillRect(0,i*8,CS,7);c.fillStyle='#8a5a2c';c.fillRect(0,i*8+7,CS,1)}},
  8(c,x,z){c.fillStyle='#7d6048';c.fillRect(0,0,CS,CS);for(let i=0;i<16;i++){c.fillStyle=i%2?'#6c513b':'#8f7055';c.beginPath();c.arc(hsh(x,z,i)*CS,hsh(x,z,i+20)*CS,2.5,0,7);c.fill()}},
  9(c,x,z){c.fillStyle='#f3f8fc';c.fillRect(0,0,CS,CS);for(let i=0;i<5;i++){c.fillStyle='#dfeaf4';c.beginPath();c.ellipse(hsh(x,z,i)*CS,hsh(x,z,i+20)*CS,9,3.5,0,0,7);c.fill()}},
  10(c,x,z){c.fillStyle='#c4e8f7';c.fillRect(0,0,CS,CS);c.strokeStyle='#eefaff';c.lineWidth=2;for(let i=0;i<4;i++){const a=hsh(x,z,i)*CS,b=hsh(x,z,i+9)*CS;c.beginPath();c.moveTo(a,b);c.lineTo(a+16,b-9);c.stroke()}},
  11(c,x,z){grass(c,x,z);for(let i=0;i<13;i++){const a=5+hsh(x,z,i+80)*54,b=5+hsh(x,z,i+90)*54;c.fillStyle=['#ff6f91','#fff','#ffd23c','#b07cff','#ff944d'][i%5];for(const[u,v]of[[2.4,0],[-2.4,0],[0,2.4],[0,-2.4]]){c.beginPath();c.arc(a+u,b+v,2,0,7);c.fill()}c.fillStyle='#ffe98a';c.beginPath();c.arc(a,b,1.5,0,7);c.fill()}},
  12(c){c.fillStyle='#2f8790';c.fillRect(0,0,CS,CS);c.strokeStyle='#f6cf52';c.lineWidth=4;c.lineCap='round';for(let s=0;s<4;s++){c.save();c.translate(32,32);c.rotate(s*Math.PI/2);c.beginPath();c.moveTo(0,-4);c.quadraticCurveTo(0,-20,-11,-20);c.quadraticCurveTo(-19,-18,-15,-11);c.stroke();c.beginPath();c.moveTo(0,-14);c.quadraticCurveTo(2,-26,13,-24);c.stroke();c.restore()}c.lineCap='butt';c.fillStyle='#f6cf52';c.beginPath();c.moveTo(32,25);c.lineTo(39,32);c.lineTo(32,39);c.lineTo(25,32);c.fill()},
  13(c){c.fillStyle='#cf5a3f';c.fillRect(0,0,CS,CS);c.fillStyle='#fff';c.fillRect(0,0,CS,2);c.fillRect(0,31,CS,2)},
  14(c,x,z){c.fillStyle='#c8bfae';c.fillRect(0,0,CS,CS);for(let i=0;i<44;i++){c.fillStyle=['#b0a692','#ddd5c6','#9d937f'][i%3];c.fillRect(hsh(x,z,i)*CS,hsh(x,z,i+50)*CS,3.5,3)}},
  15(c){c.fillStyle='#f5f1ea';c.fillRect(0,0,CS,CS);c.strokeStyle='#d9d0c2';c.lineWidth=2;c.strokeRect(0,0,CS,CS);c.fillStyle='#d8b45e';for(const[a,b]of[[0,0],[CS,0],[0,CS],[CS,CS]]){c.beginPath();c.moveTo(a,b-11);c.lineTo(a+11,b);c.lineTo(a,b+11);c.lineTo(a-11,b);c.fill()}}
};
// W.g(x,z), W.o(x,z): карта функциялары
function paintCell(c,W,x,z){
  const g=W.g(x,z),o=W.o(x,z);
  c.save();c.beginPath();c.rect(0,0,CS,CS);c.clip();
  if(g==1){const m=DX.reduce((a,d,i)=>{const X=x+d,Z=z+DZ[i];return a|(W.in(X,Z)&&W.g(X,Z)!=1?0:1<<i)},0),dg=[[1,-1],[1,1],[-1,1],[-1,-1]].map(([a,b])=>!W.in(x+a,z+b)||W.g(x+a,z+b)==1);
    grass(c,x,z);c.fillStyle='#b9a981';blob(c,m,3,22);corners(c,m,dg,13,'#b9a981');c.fillStyle='#7ba7a0';blob(c,m,12,18);c.fillStyle='#3d7486';blob(c,m,18,15);
    corners(c,m,dg,18,'#7ba7a0');corners(c,m,dg,12,'#b9a981');
    c.strokeStyle='rgba(220,235,240,.28)';c.lineWidth=1.3;c.lineCap='round';for(let i=0;i<2;i++)if(hsh(x,z,i+5)>.4){const a=22+hsh(x,z,i)*12,b=22+hsh(x,z,i+2)*20;c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(a+5,b-4,a+10,b);c.stroke()}
  }else if(!g)grass(c,x,z);else{TILE[g](c,x,z);if(g!=11)grain(c,x,z);if(![9,11,8,2].includes(g)){c.fillStyle='rgba(70,60,50,.35)';for(let i=0;i<4;i++){const X=x+DX[i],Z=z+DZ[i];if(W.in(X,Z)&&W.g(X,Z)!=g&&!W.o(X,Z))i==0?c.fillRect(0,0,CS,2.5):i==1?c.fillRect(CS-2.5,0,3,CS):i==2?c.fillRect(0,CS-2.5,CS,3):c.fillRect(0,0,2.5,CS)}}}
  if(o){
    const on=(X,Z)=>W.in(X,Z)?W.o(X,Z):0,lk=(X,Z,k)=>{let m=0;for(let i=0;i<4;i++)if(linked(k,on(X+DX[i],Z+DZ[i])))m|=1<<i;return m};
    if(isRoad(o)){
      const m=lk(x,z,o),n=[0,1,2,3].filter(i=>m>>i&1),dg=[[1,-1],[1,1],[-1,1],[-1,-1]].map(([a,b])=>isRoad(on(x+a,z+b)));
      if(g==1){c.fillStyle='rgba(10,60,90,.28)';c.fillRect(0,0,CS,CS)}
      const side=o==2?null:'#a5a39d',mid=o==2?'#9a7c5a':o==3?'#8d877c':'#4a4c50';
      if(side){c.fillStyle=side;blob(c,m,g==1?0:1,15);c.fillStyle='#bab7af';blob(c,m,8,13);corners(c,m,dg,10,'#bab7af')}else{c.fillStyle='#86694a';blob(c,m,7,18)}
      c.fillStyle=mid;blob(c,m,o==2?10:10,12);if(side)corners(c,m,dg,9,'#aeaba4');
      if(side){c.strokeStyle='rgba(120,125,130,.35)';c.lineWidth=1;for(let i=0;i<4;i++)if(!(m>>i&1))for(let k=0;k<4;k++){c.beginPath();const p=8+k*16;i==0?(c.moveTo(p,1),c.lineTo(p,8)):i==2?(c.moveTo(p,CS-8),c.lineTo(p,CS-1)):i==1?(c.moveTo(CS-8,p),c.lineTo(CS-1,p)):(c.moveTo(1,p),c.lineTo(8,p));c.stroke()}}
      if(o==3||o==2)for(let i=0;i<16;i++){const a=12+hsh(x,z,i)*40,b=12+hsh(x,z,i+30)*40;c.fillStyle=o==3?(i%2?'#b8b1a4':'#8f887c'):(i%2?'#a87a4c':'#c79a6a');c.beginPath();c.ellipse(a,b,4,3,0,0,7);c.fill()}
      if(o==1||o==6||o==9){
        c.strokeStyle='#dedcd2';c.lineWidth=1.7;const V=m==5||m==4||m==1,H=m==10||m==2||m==8;
        if(V||H){c.save();if(H){c.translate(CS,0);c.rotate(Math.PI/2)}
          if(o==9){c.fillStyle='#bab7af';c.fillRect(27,0,10,CS);c.fillStyle='#5f8a3f';c.fillRect(28.5,0,7,CS);c.fillStyle='#ff7a9c';for(let k=0;k<4;k++){c.beginPath();c.arc(32,8+k*16,2.5,0,7);c.fill()}}
          else{c.setLineDash([11,10]);c.lineDashOffset=-5;c.beginPath();c.moveTo(32,0);c.lineTo(32,CS);c.stroke();c.setLineDash([])}
          c.restore();
          // жаяу өткел: көрші қиылыс болса
          for(const i of n){const X=x+DX[i],Z=z+DZ[i],q=lk(X,Z,1),cnt=(q&1)+(q>>1&1)+(q>>2&1)+(q>>3&1);if(cnt>2&&(isRoad(on(X,Z)))&&on(X,Z)!=6&&o!=6){c.save();c.translate(32,32);c.rotate(i*Math.PI/2);c.fillStyle=mid;c.fillRect(-22,-32,44,15);c.fillStyle='#dedcd2';for(let k=0;k<6;k++)c.fillRect(-20+k*7.2,-30,4,11);c.restore()}}
        }else if(n.length==2){const[a,b]=n;c.setLineDash([9,9]);c.beginPath();const e=i=>[32+DX[i]*32,32+DZ[i]*32];c.moveTo(...e(a));c.quadraticCurveTo(32,32,...e(b));c.stroke();c.setLineDash([])}
        if(hsh(x,z,99)>.86&&n.length>1){c.fillStyle='#474b55';c.beginPath();c.arc(22,42,4.5,0,7);c.fill();c.strokeStyle='#747986';c.lineWidth=1;c.stroke()}
      }
    }else if(isWalk(o)){const m=lk(x,z,o),[A,B]=o==4?['#d9bf90','#ecd8b0']:o==7?['#f2f2f2','#3f9ed8']:['#e9dcc6','#cf6f58'];c.fillStyle=A;blob(c,m,13,14);c.fillStyle=B;blob(c,m,17,11);
      if(o==4)for(let i=0;i<7;i++){c.fillStyle='#d2b684';c.beginPath();c.ellipse(20+hsh(x,z,i)*24,20+hsh(x,z,i+9)*24,3.5,2.6,0,0,7);c.fill()}
      if(o==8){c.strokeStyle='rgba(255,240,220,.55)';c.lineWidth=1.4;for(let i=1;i<4;i++){const p=i*16;c.beginPath();if(m&5&&!(m&10)){c.moveTo(17,p);c.lineTo(47,p)}else if(m&10&&!(m&5)){c.moveTo(p,17);c.lineTo(p,47)}c.stroke()}}
      if(o==7&&(m==5||m==10)){c.strokeStyle='#fff';c.lineWidth=2;c.setLineDash([8,8]);c.beginPath();m==5?(c.moveTo(32,0),c.lineTo(32,64)):(c.moveTo(0,32),c.lineTo(64,32));c.stroke();c.setLineDash([])}}
    if(!isRail(o)&&g!=1)grain(c,x,z);
    if(isRail(o)){
      let n=[0,1,2,3].filter(i=>isRail(on(x+DX[i],z+DZ[i])));if(o==6&&n.length>2)n=n.filter(i=>!isRoad(on(x+DX[i],z+DZ[i]))||on(x+DX[i],z+DZ[i])==6);
      const pr=[];if(n.includes(0)&&n.includes(2))pr.push([0,2]);if(n.includes(1)&&n.includes(3))pr.push([3,1]);if(!pr.length||n.length==3){for(let a=0;a<n.length;a++)for(let b=a+1;b<n.length;b++)if((n[b]-n[a])%2&&!(n.length==4))pr.push([n[a],n[b]])}if(!pr.length)pr.push(n.length&&n[0]%2==0?[0,2]:[3,1]);
      const e=i=>[32+DX[i]*32,32+DZ[i]*32],pt=(a,b,t)=>{const p=e(a),q=e(b),u=1-t;return[u*u*p[0]+2*u*t*32+t*t*q[0],u*u*p[1]+2*u*t*32+t*t*q[1]]},nr=(a,b,t)=>{const p=e(a),q=e(b),x=2*(1-t)*(32-p[0])+2*t*(q[0]-32),y=2*(1-t)*(32-p[1])+2*t*(q[1]-32),l=Math.hypot(x,y)||1;return[-y/l,x/l]};
      if(o==5)for(const[a,b]of pr){c.strokeStyle='#a79c8c';c.lineWidth=60;c.beginPath();c.moveTo(...e(a));c.quadraticCurveTo(32,32,...e(b));c.stroke();c.strokeStyle='#bfb5a5';c.lineWidth=53;c.stroke()}
      for(const[a,b]of pr){for(let k=0;k<6;k++){const t=(k+.5)/6,p=pt(a,b,t),v=nr(a,b,t);c.strokeStyle=o==6?'#8a7a68':'#7a5236';c.lineWidth=5.5;for(const y of[-15,15]){c.beginPath();c.moveTo(p[0]+v[0]*(y-9.5),p[1]+v[1]*(y-9.5));c.lineTo(p[0]+v[0]*(y+9.5),p[1]+v[1]*(y+9.5));c.stroke()}}
        for(const s of[-22,-8,8,22]){c.beginPath();for(let k=0;k<=8;k++){const p=pt(a,b,k/8),v=nr(a,b,k/8);c.lineTo(p[0]+v[0]*s,p[1]+v[1]*s)}c.strokeStyle='#59606a';c.lineWidth=4;c.stroke();c.strokeStyle='#d5dbe1';c.lineWidth=2;c.stroke()}}
    }
  }
  c.restore()
}
