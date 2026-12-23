// 联网时取最新版本，断网时用缓存
const C='recipes-v2';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{await c.addAll(['./','manifest.webmanifest','icon-180.png','icon-512.png']);await c.add('xiaowei.woff2').catch(()=>{})}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('recipes-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(async()=>(await caches.match(e.request,{ignoreSearch:e.request.mode==='navigate'}))||(e.request.mode==='navigate'?await caches.match('./'):null)||Response.error()))});
