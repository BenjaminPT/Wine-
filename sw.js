const V='loza-v4';
const FILES=['./','index.html','style.css','data.js','app.js','textbook.js','reader.js','manifest.webmanifest','icons/icon.svg','icons/180.png','icons/192.png','icons/512.png'];
const GSAP='https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js';
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(async c=>{await c.addAll(FILES);await c.add(GSAP).catch(()=>{})}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('loza-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// сначала сеть (чтобы обновления доходили), без сети — кэш
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(V).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
