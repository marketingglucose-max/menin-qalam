'use strict';
// Жер беті: әр ұяшық = негіз (g) + үстіңгі қабат (o). Суретті 2D канваста саламыз.
const N0=160,CS=64,CH=16,NC=N0/CH; // ең үлкен карта: 10×10 бөлік, әр бөлік 16×16
const BASES=[['shop','Көгал'],['su','Су'],['qum','Құм'],['taqta','Шахмат тақта'],['kirpishj','Кірпіш төсем'],['tastos','Тас төсем'],['beton','Бетон алаң'],['agashtos','Ағаш төсем'],['topyraq','Топырақ'],['qar','Қар'],['muz','Мұз'],['asyl','Гүлді шалғын'],['oyu','Ою-өрнек төсем'],['tartan','Спорт жабыны'],['qiyrshyq','Қиыршық тас'],['mramor','Мәрмәр']];
const OVERS=[null,['asfalt','Асфальт жол'],['toproad','Қара жол'],['tasjol','Тас жол'],['jayau','Жаяу жол'],['temirjol','Теміржол'],['otkel','Теміржол өткелі'],['velo','Велосипед жолы'],['alleya','Қызыл аллея'],['dangyl','Даңғыл (жасыл жолақ)']];
const isRoad=o=>o==1||o==2||o==3||o==6||o==9,isRail=o=>o==5||o==6,isWalk=o=>o==4||o==7||o==8;
const linked=(a,b)=>isRoad(a)?isRoad(b):isWalk(a)?isWalk(b)||isRoad(b):false;
const SEAS={koktem:{g:['#97d962','#8bd057','#a5e272'],leaf:[.72,1.0,.5],mix:.35},jaz:{g:['#7cc64c','#72bc43','#88d058'],leaf:[1,1,1],mix:0},kuz:{g:['#c0b552','#b5a848','#cbbf60'],leaf:[1.0,.56,.16],mix:.85},qys:{g:['#edf4f9','#e2edf5','#f7fbfd'],leaf:[.93,.97,1.0],mix:.8}};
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
function grass(c,x,z){const p=SEAS[season].g,f=(Math.sin(x*.55+z*.3)+Math.sin(z*.47-x*.2))*.5;c.fillStyle=f>.45?p[2]:f<-.45?p[1]:p[0];c.fillRect(-1,-1,CS+2,CS+2);
  for(let i=0;i<5;i++){const a=hsh(x,z,i)*CS,b=hsh(x,z,i+9)*CS;c.fillStyle=i%2?p[1]:p[2];c.beginPath();c.ellipse(a,b,5+hsh(x,z,i+3)*7,3+hsh(x,z,i+4)*3,0,0,7);c.fill()}
  c.strokeStyle=season=='qys'?'#cfe0ec':'rgba(40,110,20,.28)';c.lineWidth=1.5;for(let i=0;i<4;i++){const a=8+hsh(x,z,i+20)*48,b=8+hsh(x,z,i+30)*48;c.beginPath();c.moveTo(a-3,b-5);c.lineTo(a,b);c.lineTo(a+3,b-5);c.stroke()}
  if(season=='koktem'&&hsh(x,z,50)>.55||season=='kuz'&&hsh(x,z,50)>.4)for(let i=0;i<3;i++){c.fillStyle=season=='kuz'?['#e8702a','#d84f2a','#f0b030'][i]:['#fff','#ffd84a','#ff9ac0'][i];c.beginPath();c.arc(hsh(x,z,i+60)*CS,hsh(x,z,i+70)*CS,2.2,0,7);c.fill()}}
const TILE={
  2(c,x,z){c.fillStyle='#f0d9a0';c.fillRect(0,0,CS,CS);for(let i=0;i<14;i++){c.fillStyle=i%2?'#e3c888':'#f9e8bb';c.fillRect(hsh(x,z,i)*CS,hsh(x,z,i+20)*CS,2.5,2)}c.strokeStyle='rgba(205,170,105,.4)';c.lineWidth=2;c.beginPath();const y=12+hsh(x,z,3)*36;c.moveTo(4,y);c.quadraticCurveTo(20,y-6,34,y);c.quadraticCurveTo(48,y+6,60,y);c.stroke()},
  3(c){for(let i=0;i<2;i++)for(let j=0;j<2;j++){c.fillStyle=(i+j)%2?'#e8a884':'#bcc2cb';c.fillRect(i*32,j*32,32,32);c.strokeStyle='rgba(80,70,70,.25)';c.lineWidth=1.5;c.strokeRect(i*32+.7,j*32+.7,31,31)}},
  4(c){c.fillStyle='#a8513c';c.fillRect(0,0,CS,CS);for(let j=0;j<8;j++)for(let i=-1;i<4;i++){c.fillStyle=['#cf7458','#c4684d','#d8806a'][(i+j*2+3)%3];c.fillRect(i*21.33+(j%2)*10.6+1,j*8+1,19.3,6)}},
  5(c,x,z){c.fillStyle='#9d988c';c.fillRect(0,0,CS,CS);for(let j=0;j<4;j++)for(let i=0;i<4;i++){c.fillStyle=['#c9c4b6','#bdb8a9','#d4cfc2'][Math.floor(hsh(x*4+i,z*4+j)*3)];c.beginPath();c.ellipse(i*16+8,j*16+8,7,6.6,0,0,7);c.fill()}},
  6(c){c.fillStyle='#cfd2d6';c.fillRect(0,0,CS,CS);c.strokeStyle='#b4b8be';c.lineWidth=2;c.strokeRect(1,1,CS-2,CS-2)},
  7(c){for(let i=0;i<8;i++){c.fillStyle=['#c98f52','#bd8346','#d39a5e'][i%3];c.fillRect(0,i*8,CS,7);c.fillStyle='#8a5a2c';c.fillRect(0,i*8+7,CS,1)}},
  8(c,x,z){c.fillStyle='#8f5f3a';c.fillRect(0,0,CS,CS);for(let i=0;i<16;i++){c.fillStyle=i%2?'#7d5030':'#a06d46';c.beginPath();c.arc(hsh(x,z,i)*CS,hsh(x,z,i+20)*CS,2.5,0,7);c.fill()}},
  9(c,x,z){c.fillStyle='#f3f8fc';c.fillRect(0,0,CS,CS);for(let i=0;i<5;i++){c.fillStyle='#dfeaf4';c.beginPath();c.ellipse(hsh(x,z,i)*CS,hsh(x,z,i+20)*CS,9,3.5,0,0,7);c.fill()}},
  10(c,x,z){c.fillStyle='#c4e8f7';c.fillRect(0,0,CS,CS);c.strokeStyle='#eefaff';c.lineWidth=2;for(let i=0;i<4;i++){const a=hsh(x,z,i)*CS,b=hsh(x,z,i+9)*CS;c.beginPath();c.moveTo(a,b);c.lineTo(a+16,b-9);c.stroke()}},
  11(c,x,z){grass(c,x,z);for(let i=0;i<13;i++){const a=5+hsh(x,z,i+80)*54,b=5+hsh(x,z,i+90)*54;c.fillStyle=['#ff6f91','#fff','#ffd23c','#b07cff','#ff944d'][i%5];for(const[u,v]of[[2.4,0],[-2.4,0],[0,2.4],[0,-2.4]]){c.beginPath();c.arc(a+u,b+v,2,0,7);c.fill()}c.fillStyle='#ffe98a';c.beginPath();c.arc(a,b,1.5,0,7);c.fill()}},
  12(c){c.fillStyle='#18a5b5';c.fillRect(0,0,CS,CS);c.strokeStyle='#f6cf52';c.lineWidth=4;c.lineCap='round';for(let s=0;s<4;s++){c.save();c.translate(32,32);c.rotate(s*Math.PI/2);c.beginPath();c.moveTo(0,-4);c.quadraticCurveTo(0,-20,-11,-20);c.quadraticCurveTo(-19,-18,-15,-11);c.stroke();c.beginPath();c.moveTo(0,-14);c.quadraticCurveTo(2,-26,13,-24);c.stroke();c.restore()}c.lineCap='butt';c.fillStyle='#f6cf52';c.beginPath();c.moveTo(32,25);c.lineTo(39,32);c.lineTo(32,39);c.lineTo(25,32);c.fill()},
  13(c){c.fillStyle='#cf5a3f';c.fillRect(0,0,CS,CS);c.fillStyle='#fff';c.fillRect(0,0,CS,2);c.fillRect(0,31,CS,2)},
  14(c,x,z){c.fillStyle='#c8bfae';c.fillRect(0,0,CS,CS);for(let i=0;i<44;i++){c.fillStyle=['#b0a692','#ddd5c6','#9d937f'][i%3];c.fillRect(hsh(x,z,i)*CS,hsh(x,z,i+50)*CS,3.5,3)}},
  15(c){c.fillStyle='#f5f1ea';c.fillRect(0,0,CS,CS);c.strokeStyle='#d9d0c2';c.lineWidth=2;c.strokeRect(0,0,CS,CS);c.fillStyle='#d8b45e';for(const[a,b]of[[0,0],[CS,0],[0,CS],[CS,CS]]){c.beginPath();c.moveTo(a,b-11);c.lineTo(a+11,b);c.lineTo(a,b+11);c.lineTo(a-11,b);c.fill()}}
};
// W.g(x,z), W.o(x,z): карта функциялары
function paintCell(c,W,x,z){
  const g=W.g(x,z),o=W.o(x,z);
  c.save();c.beginPath();c.rect(0,0,CS,CS);c.clip();
  if(g==1){const m=DX.reduce((a,d,i)=>{const X=x+d,Z=z+DZ[i];return a|(W.in(X,Z)&&W.g(X,Z)!=1?0:1<<i)},0),dg=[[1,-1],[1,1],[-1,1],[-1,-1]].map(([a,b])=>!W.in(x+a,z+b)||W.g(x+a,z+b)==1);
    grass(c,x,z);c.fillStyle='#f0dca6';blob(c,m,3,22);corners(c,m,dg,13,'#f0dca6');c.fillStyle='#8fe3f0';blob(c,m,12,18);c.fillStyle='#45bfe4';blob(c,m,18,15);
    corners(c,m,dg,18,'#8fe3f0');corners(c,m,dg,12,'#f0dca6');
    c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;c.lineCap='round';for(let i=0;i<2;i++)if(hsh(x,z,i+5)>.4){const a=22+hsh(x,z,i)*12,b=22+hsh(x,z,i+2)*20;c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(a+5,b-4,a+10,b);c.stroke()}
  }else if(!g)grass(c,x,z);else{TILE[g](c,x,z);if(![9,11,8,2].includes(g)){c.fillStyle='rgba(70,60,50,.35)';for(let i=0;i<4;i++){const X=x+DX[i],Z=z+DZ[i];if(W.in(X,Z)&&W.g(X,Z)!=g&&!W.o(X,Z))i==0?c.fillRect(0,0,CS,2.5):i==1?c.fillRect(CS-2.5,0,3,CS):i==2?c.fillRect(0,CS-2.5,CS,3):c.fillRect(0,0,2.5,CS)}}}
  if(o){
    const on=(X,Z)=>W.in(X,Z)?W.o(X,Z):0,lk=(X,Z,k)=>{let m=0;for(let i=0;i<4;i++)if(linked(k,on(X+DX[i],Z+DZ[i])))m|=1<<i;return m};
    if(isRoad(o)){
      const m=lk(x,z,o),n=[0,1,2,3].filter(i=>m>>i&1),dg=[[1,-1],[1,1],[-1,1],[-1,-1]].map(([a,b])=>isRoad(on(x+a,z+b)));
      if(g==1){c.fillStyle='rgba(10,60,90,.28)';c.fillRect(0,0,CS,CS)}
      const side=o==2?null:'#cdd0d2',mid=o==2?'#b98a5a':o==3?'#a39c90':'#5b606b';
      if(side){c.fillStyle=side;blob(c,m,g==1?0:1,15);c.fillStyle='#eef0f0';blob(c,m,8,13);corners(c,m,dg,10,'#eef0f0')}else{c.fillStyle='#a3764a';blob(c,m,7,18)}
      c.fillStyle=mid;blob(c,m,o==2?10:10,12);if(side)corners(c,m,dg,9,'#d8dbdc');
      if(side){c.strokeStyle='rgba(120,125,130,.35)';c.lineWidth=1;for(let i=0;i<4;i++)if(!(m>>i&1))for(let k=0;k<4;k++){c.beginPath();const p=8+k*16;i==0?(c.moveTo(p,1),c.lineTo(p,8)):i==2?(c.moveTo(p,CS-8),c.lineTo(p,CS-1)):i==1?(c.moveTo(CS-8,p),c.lineTo(CS-1,p)):(c.moveTo(1,p),c.lineTo(8,p));c.stroke()}}
      if(o==3||o==2)for(let i=0;i<16;i++){const a=12+hsh(x,z,i)*40,b=12+hsh(x,z,i+30)*40;c.fillStyle=o==3?(i%2?'#b8b1a4':'#8f887c'):(i%2?'#a87a4c':'#c79a6a');c.beginPath();c.ellipse(a,b,4,3,0,0,7);c.fill()}
      if(o==1||o==6||o==9){
        c.strokeStyle='#fff';c.lineWidth=2.6;const V=m==5||m==4||m==1,H=m==10||m==2||m==8;
        if(V||H){c.save();if(H){c.translate(CS,0);c.rotate(Math.PI/2)}
          if(o==9){c.fillStyle='#eef0f0';c.fillRect(27,0,10,CS);c.fillStyle='#63b246';c.fillRect(28.5,0,7,CS);c.fillStyle='#ff7a9c';for(let k=0;k<4;k++){c.beginPath();c.arc(32,8+k*16,2.5,0,7);c.fill()}}
          else{c.setLineDash([11,10]);c.lineDashOffset=-5;c.beginPath();c.moveTo(32,0);c.lineTo(32,CS);c.stroke();c.setLineDash([])}
          c.restore();
          // жаяу өткел: көрші қиылыс болса
          for(const i of n){const X=x+DX[i],Z=z+DZ[i],q=lk(X,Z,1),cnt=(q&1)+(q>>1&1)+(q>>2&1)+(q>>3&1);if(cnt>2&&(isRoad(on(X,Z)))&&on(X,Z)!=6&&o!=6){c.save();c.translate(32,32);c.rotate(i*Math.PI/2);c.fillStyle=mid;c.fillRect(-22,-32,44,15);c.fillStyle='#fff';for(let k=0;k<6;k++)c.fillRect(-20+k*7.2,-30,4,11);c.restore()}}
        }else if(n.length==2){const[a,b]=n;c.setLineDash([9,9]);c.beginPath();const e=i=>[32+DX[i]*32,32+DZ[i]*32];c.moveTo(...e(a));c.quadraticCurveTo(32,32,...e(b));c.stroke();c.setLineDash([])}
        if(hsh(x,z,99)>.86&&n.length>1){c.fillStyle='#474b55';c.beginPath();c.arc(22,42,4.5,0,7);c.fill();c.strokeStyle='#747986';c.lineWidth=1;c.stroke()}
      }
    }else if(isWalk(o)){const m=lk(x,z,o),[A,B]=o==4?['#d9bf90','#ecd8b0']:o==7?['#f2f2f2','#3f9ed8']:['#e9dcc6','#cf6f58'];c.fillStyle=A;blob(c,m,13,14);c.fillStyle=B;blob(c,m,17,11);
      if(o==4)for(let i=0;i<7;i++){c.fillStyle='#d2b684';c.beginPath();c.ellipse(20+hsh(x,z,i)*24,20+hsh(x,z,i+9)*24,3.5,2.6,0,0,7);c.fill()}
      if(o==8){c.strokeStyle='rgba(255,240,220,.55)';c.lineWidth=1.4;for(let i=1;i<4;i++){const p=i*16;c.beginPath();if(m&5&&!(m&10)){c.moveTo(17,p);c.lineTo(47,p)}else if(m&10&&!(m&5)){c.moveTo(p,17);c.lineTo(p,47)}c.stroke()}}
      if(o==7&&(m==5||m==10)){c.strokeStyle='#fff';c.lineWidth=2;c.setLineDash([8,8]);c.beginPath();m==5?(c.moveTo(32,0),c.lineTo(32,64)):(c.moveTo(0,32),c.lineTo(64,32));c.stroke();c.setLineDash([])}}
    if(isRail(o)){
      let n=[0,1,2,3].filter(i=>isRail(on(x+DX[i],z+DZ[i])));if(o==6&&n.length>2)n=n.filter(i=>!isRoad(on(x+DX[i],z+DZ[i]))||on(x+DX[i],z+DZ[i])==6);
      const pr=[];if(n.includes(0)&&n.includes(2))pr.push([0,2]);if(n.includes(1)&&n.includes(3))pr.push([3,1]);if(!pr.length||n.length==3){for(let a=0;a<n.length;a++)for(let b=a+1;b<n.length;b++)if((n[b]-n[a])%2&&!(n.length==4))pr.push([n[a],n[b]])}if(!pr.length)pr.push(n.length&&n[0]%2==0?[0,2]:[3,1]);
      const e=i=>[32+DX[i]*32,32+DZ[i]*32],pt=(a,b,t)=>{const p=e(a),q=e(b),u=1-t;return[u*u*p[0]+2*u*t*32+t*t*q[0],u*u*p[1]+2*u*t*32+t*t*q[1]]},nr=(a,b,t)=>{const p=e(a),q=e(b),x=2*(1-t)*(32-p[0])+2*t*(q[0]-32),y=2*(1-t)*(32-p[1])+2*t*(q[1]-32),l=Math.hypot(x,y)||1;return[-y/l,x/l]};
      if(o==5)for(const[a,b]of pr){c.strokeStyle='#a79c8c';c.lineWidth=40;c.beginPath();c.moveTo(...e(a));c.quadraticCurveTo(32,32,...e(b));c.stroke();c.strokeStyle='#bfb5a5';c.lineWidth=32;c.stroke()}
      for(const[a,b]of pr){for(let k=0;k<6;k++){const t=(k+.5)/6,p=pt(a,b,t),v=nr(a,b,t);c.strokeStyle=o==6?'#8a7a68':'#7a5236';c.lineWidth=5.5;c.beginPath();c.moveTo(p[0]-v[0]*14,p[1]-v[1]*14);c.lineTo(p[0]+v[0]*14,p[1]+v[1]*14);c.stroke()}
        for(const s of[-9,9]){c.beginPath();for(let k=0;k<=8;k++){const p=pt(a,b,k/8),v=nr(a,b,k/8);c.lineTo(p[0]+v[0]*s,p[1]+v[1]*s)}c.strokeStyle='#59606a';c.lineWidth=4.5;c.stroke();c.strokeStyle='#d5dbe1';c.lineWidth=2;c.stroke()}}
    }
  }
  c.restore()
}
