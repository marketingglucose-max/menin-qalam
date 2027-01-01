// Желі бар кезде жаңасын алады, желі жоқта сақталған көшірмеден ашады
const C='qala-13',CORE=['./','index.html','style.css','geo.js','parts.js','cars.js','cat1.js','cat2.js','cat3.js','cat4.js','cat5.js','cat6.js','cat7.js','cat8.js','cat9.js','towns.js','alma.js','ground.js','tau.js','saty.js','world.js','kino.js','mount.js','post.js','horse.js','lavina.js','qar.js','crash.js','traffic.js','air.js','roads.js','drive.js','figure.js','rooms.js','garage.js','walk.js','police.js','grow.js','mega.js','fauna.js','sound.js','site.js','city.js','kz.js','ui.js','teniz.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'];
const FONT='https://fonts.googleapis.com/css2?family=Nunito:wght@700;800;900&display=swap';
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);await c.addAll(CORE);
  // қаріп түспесе де ойын орнатыла береді
  try{const r=await fetch(FONT);if(r.ok){await c.put(FONT,r.clone());const u=[...(await r.text()).matchAll(/url\((https:[^)]+)\)/g)].map(m=>m[1]);await Promise.all(u.map(x=>c.add(x).catch(()=>{})))}}catch(_){}
  await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('qala-')&&k!=C)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;const own=new URL(r.url).origin==location.origin;
  e.respondWith((async()=>{const c=await caches.open(C),hit=await c.match(r,{ignoreSearch:own});if(!own)return hit||fetch(r);
    try{const n=await fetch(r);if(n.ok)c.put(r.url.split('?')[0],n.clone());else if(n.status>=500&&hit)return hit;return n}catch(_){return hit||Response.error()}})())});
