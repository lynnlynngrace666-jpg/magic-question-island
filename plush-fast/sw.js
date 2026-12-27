const nameOfCache='mommybear-plush-fast-7a043b1c0f',assets={"arcade-e72ba329f.mp3":512878,"cub-7b877c6ac.webp":104276,"logo-7961aa0ac.webp":67430,"music-74156ec63.mp3":561049,"nunito-6ffe79f74.woff2":17636,"r0-7a885ed2d.webp":29842,"r1-6d60323ec.webp":33108,"r2-192d55926.webp":26814,"r3-f0c3e2a18.webp":32780,"r4-366bdc876.webp":32334,"r5-39457acde.webp":30254,"speech-01-05a074833.bin":216303,"speech-02-951de4214.bin":235113,"speech-03-8deeb66d2.bin":154652,"speech-04-dd3a350b6.bin":199919,"speech-05-e1067d1e0.bin":199919,"speech-06-0848e4f46.bin":204935,"speech-07-bfa72bede.bin":204935,"speech-08-ee7b5e834.bin":208738,"speech-09-89640dab5.bin":216262,"speech-10-05cc3cc5e.bin":209951,"speech-11-bc7075262.bin":187338,"speech-12-2336e3b53.bin":186084,"speech-13-61aaba318.bin":176011,"speech-14-30fced272.bin":179773,"speech-15-ef9c4d311.bin":212500,"speech-16-5ce9a6f10.bin":217516,"speech-17-b2633a5f2.bin":214967,"touch-f01b75840.png":17007,"w0-63f694a32.webp":87028,"w1-606017f3b.webp":86718,"w2-b48428af1.webp":77866,"w3-a1c4aa58d.webp":96076,"w4-ff3e10ae2.webp":109232};
const base=self.registration.scope;
const page=new URL('./',base).href;

const previous = async () => (await caches.keys()).filter(k=>
 /^mommybear-plush-fast-[0-9a-f]{10}$/.test(k)&&k!==nameOfCache
).reverse();
const validPage=async r=>!!r&&r.status===200&&!r.redirected&&
 (await r.clone().text()).includes("const offlineName='"+nameOfCache+"'");
async function useAsset(r,key){
 if(!r||r.status!==200||r.redirected)return false;
 const suffix=key.match(/-([0-9a-f]{9})\.[a-z0-9]+$/);
 if(!suffix)return false;
 const bytes=await r.clone().arrayBuffer();
 if(bytes.byteLength!==assets[key])return false;
 const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
 return Array.from(hash.slice(0,5),x=>x.toString(16).padStart(2,'0')).join('').startsWith(suffix[1])
}
async function migrate(){
 const old=await previous();if(!old.length)return;
 const dest=await caches.open(nameOfCache);
 for(const name of old){
  const source=await caches.open(name);
  let migrated=true;
  for(const key of Object.keys(assets)){
   const url=base+key;
   try{
    if(await dest.match(url))continue;
    const r=await source.match(url);
    if(r&&await useAsset(r,key))await dest.put(url,r)
   }catch{migrated=false}
  }
  // Never discard the last usable offline page on a failed upgrade.
  if(migrated&&await validPage(await dest.match(page)))await caches.delete(name)
 }
}
self.addEventListener('install',ev=>ev.waitUntil(self.skipWaiting()));
self.addEventListener('activate',ev=>ev.waitUntil((async()=>{
 await self.clients.claim();
 try{await migrate()}catch{}
})()));
async function offline(cache){
 const current=await cache.match(page);
 if(await validPage(current))return current;
 for(const name of await previous()){
  const backup=await (await caches.open(name)).match(page);
  if(backup&&backup.ok)return backup
 }
 return null
}
self.addEventListener('fetch',ev=>{
 const req=ev.request;
 if(req.method!=='GET'||!req.url.startsWith(base)||req.headers.has('Range'))return;
 const key=req.url.slice(base.length).split('?')[0];
 const doc=['','index.html','audio.html'].includes(key);
 if(!doc&&!Object.prototype.hasOwnProperty.call(assets,key))return;
 let save;
 const work=(async()=>{
  let cache;try{cache=await caches.open(nameOfCache)}catch{return fetch(req)}
  if(doc){
   // A slow request may update only the matching build's cache.
   const fresh=(async()=>{
    const r=await fetch(req,{cache:'no-cache'});
    if(!r.ok)throw Error('HTTP '+r.status);
    if(await validPage(r))await cache.put(page,r.clone()).catch(()=>{});
    else if(req.mode!=='navigate'&&await validPage(await cache.match(page)))return cache.match(page);
    return r
   })();
   save=fresh.catch(()=>{});
   const cached=await (req.mode==='navigate'?offline(cache):cache.match(page)).catch(()=>null);
   if(!cached)return fresh;
   return Promise.race([fresh.catch(()=>cached),new Promise(ok=>setTimeout(()=>ok(cached),1600))])
  }
  const hit=await cache.match(base+key).catch(()=>null);if(hit)return hit;
  const response=await fetch(req);
  if(response.status===200&&!response.redirected){
   const copy=response.clone();
   save=useAsset(copy,key).then(ok=>ok&&cache.put(base+key,copy)).catch(()=>{})
  }
  return response
 })();
 ev.respondWith(work);
 ev.waitUntil(work.then(()=>save).catch(()=>{}))
});
