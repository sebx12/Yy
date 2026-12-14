const C='aether-v2';
const F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
const T='https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js';
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(C);await c.addAll(F);try{await c.add(new Request(T,{mode:'no-cors'}))}catch(_){}self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==C)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(res=>{const k=res.clone();caches.open(C).then(c=>c.put(e.request,k));return res}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
});
