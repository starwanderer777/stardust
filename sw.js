/* Stardust: offline exhibition only. Personal data is kept in IndexedDB, never cached by this worker. */
const CACHE='stardust-cabinet-v5-20261219';
const SCOPE=self.registration.scope;
const FILES=['index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
const URLS=FILES.map(f=>new URL(f,SCOPE).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(URLS.map(url=>new Request(url,{cache:'reload'})));await self.skipWaiting();})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('stardust-cabinet-')&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET')return;const url=new URL(req.url);if(url.origin!==new URL(SCOPE).origin||!url.href.startsWith(SCOPE))return;
 if(req.mode==='navigate'){event.respondWith((async()=>{try{return await fetch(req);}catch(err){return (await caches.match(new URL('index.html',SCOPE).href,{cacheName:CACHE}))||Response.error();}})());return;}
 if(URLS.includes(url.href)){event.respondWith((async()=>{const cached=await caches.match(req,{cacheName:CACHE});return cached||fetch(req);})());}
});
