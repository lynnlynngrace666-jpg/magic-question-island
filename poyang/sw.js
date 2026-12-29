// Cache only this game. The other games on this Pages site have separate versions.
const home = self.registration.scope, entry = home+'index.html';
const scene='battle-1003b29edd.js',audio='fx-557ce25bba.js';
const bucket='poyang-play-'+scene, streamed=true, launch=home+'?v=19';
const assets=new Set([home+scene,home+audio]);
async function prime(c,url) {
 const r=await fetch(url,{cache:'force-cache'})
 if (!r.ok||r.redirected||!r.headers.get('content-type')?.includes('javascript')) throw new Error('Asset unavailable')
 await c.put(url,r)
}
async function saveIndex(c,res) {
 if (res.status!==200||res.redirected||!res.headers.get('content-type')?.includes('text/html'))return false;
 if (!(await res.clone().text()).includes(scene))return false;
 await c.put(home,res);return true
}
self.addEventListener('install', e=>e.waitUntil((async()=>{
 const c=await caches.open(bucket)
 const page=await fetch(launch,{cache:'force-cache'})
 if(!streamed)await prime(c,home+scene)
 if(!await saveIndex(c,page))await saveIndex(c,await fetch(home,{cache:'reload'}))
 await self.skipWaiting()
})()))
self.addEventListener('activate', e=>e.waitUntil((async()=>{
 await self.clients.claim()
 const c=await caches.open(bucket)
 if(await c.match(home)) {
  for(const key of await caches.keys())if(key!==bucket&&(key.startsWith('poyang-play-')||key==='poyang-document-1'))await caches.delete(key)
 }
})()))
self.addEventListener('message', e=>{
 if (e.data==='audioReady')e.waitUntil(caches.open(bucket).then(async c=>{
   if (!await c.match(home+audio)) await prime(c,home+audio)
 }).catch(()=>{}))
})
self.addEventListener('fetch',e=>{
 const req=e.request,url=req.url
 if(req.method!=='GET')return
 if(assets.has(url)){
  e.respondWith(caches.open(bucket).then(c=>c.match(url)).catch(()=>null).then(saved=>saved||fetch(req)));return
 }
 if(req.mode!=='navigate'||(url!==home&&url!==entry&&url!==launch))return;
 const cached=caches.open(bucket).then(c=>c.match(home)).catch(()=>null)
 const refresh=fetch(req)
 e.waitUntil(refresh.then(r=>{const copy=r.clone();return caches.open(bucket).then(c=>saveIndex(c,copy))}).catch(()=>{}))
 e.respondWith((async()=>{
  const local=await cached
  if (!local)return refresh
  const safe=refresh.then(r=>r.ok?r:local,()=>local)
  if (req.cache==='reload'||req.cache==='no-cache')return safe
  return Promise.race([safe,new Promise(resolve=>setTimeout(()=>resolve(local),30))])
 })())
})
