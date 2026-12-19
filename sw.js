const CACHE='jamaah-shell-v7';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./manifest.webmanifest'])).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('jamaah-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==self.location.origin||e.request.mode!=='navigate')return;
 // Always prefer the newest deployed site. Only the public app shell is cached.
 e.respondWith(fetch(e.request).then(r=>{if(r.ok&&u.pathname===new URL('./',self.location.href).pathname){const copy=r.clone();caches.open(CACHE).then(c=>c.put('./',copy)).catch(()=>{})}return r}).catch(()=>caches.match('./').then(r=>r||Response.error())))
});
