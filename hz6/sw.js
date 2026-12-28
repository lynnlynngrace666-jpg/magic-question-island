const root=self.registration.scope;
const shell='mb-hz6-shell-168907a0933e';
const key=root+'index.html';
const scan=root+'run.html';
const dataName='mb-hz6-data-c4e3cf97681b978b28f76aff3ada791de32d0677';
self.addEventListener('install',ev=>ev.waitUntil((async()=>{
 const c=await caches.open(shell);
 let html=await fetch(scan,{cache:'force-cache'});
 if(!html.ok||!(await html.clone().text()).includes('data-hzrelease="168907a0933e"')) html=await fetch(key,{cache:'reload'});
 if(!html.ok||!html.headers.get('content-type')?.includes('text/html'))throw Error('offline shell not ready');
 const text=await html.clone().text();
 if(!text.includes('data-hzrelease="168907a0933e"')||!text.includes('</html>'))throw Error('release mismatch');
 await c.put(key,html);
 await self.skipWaiting()
})()));
self.addEventListener('activate',ev=>ev.waitUntil((async()=>{
 const all=await caches.keys();
 await Promise.all(all.filter(k=>(k.startsWith('mb-hz6-shell-')&&k!==shell)||(k.startsWith('mb-hz6-data-')&&k!==dataName)).map(k=>caches.delete(k)));
 await self.clients.claim()
})()));
self.addEventListener('fetch',ev=>{
 const r=ev.request;if(r.method!=='GET'||r.mode!=='navigate')return;
 const target=r.url.split('?')[0].split('#')[0];
 if(target!==root&&target!==key&&target!==scan)return;
 ev.respondWith((async()=>{
   const c=await caches.open(shell),saved=await c.match(key);
   if(saved)return saved;
   return fetch(r)
 })())
});
