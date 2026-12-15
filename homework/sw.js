const CACHE='homework-mobile-v1';const LIMIT=75;
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.includes('/homework/assets/')||e.request.headers.has('range'))return;e.respondWith((async()=>{const c=await caches.open(CACHE),hit=await c.match(e.request);if(hit)return hit;const r=await fetch(e.request);if(r.ok){await c.put(e.request,r.clone());const keys=await c.keys();for(let i=0;i<keys.length-LIMIT;i++)await c.delete(keys[i])}return r})())});
