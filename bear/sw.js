const nameOfCache='mommybear-dolch-220-0fe5af3bc4',assets={"arcade-e72ba329f.mp3":512878,"cub-7b877c6ac.webp":104276,"logo-7961aa0ac.webp":67430,"music-74156ec63.mp3":561049,"nunito-6ffe79f74.woff2":17636,"r0-7a885ed2d.webp":29842,"r1-6d60323ec.webp":33108,"r2-192d55926.webp":26814,"r3-f0c3e2a18.webp":32780,"r4-366bdc876.webp":32334,"r5-39457acde.webp":30254,"speech-01-05a074833.bin":216303,"speech-02-951de4214.bin":235113,"speech-03-8deeb66d2.bin":154652,"speech-04-dd3a350b6.bin":199919,"speech-05-e1067d1e0.bin":199919,"speech-06-0848e4f46.bin":204935,"speech-07-bfa72bede.bin":204935,"speech-08-ee7b5e834.bin":208738,"speech-09-89640dab5.bin":216262,"speech-10-05cc3cc5e.bin":209951,"speech-11-bc7075262.bin":187338,"speech-12-2336e3b53.bin":186084,"speech-13-61aaba318.bin":176011,"speech-14-30fced272.bin":179773,"speech-15-ef9c4d311.bin":212500,"speech-16-5ce9a6f10.bin":217516,"speech-17-b2633a5f2.bin":214967,"touch-f01b75840.png":17007,"w0-63f694a32.webp":87028,"w1-606017f3b.webp":86718,"w2-b48428af1.webp":77866,"w3-a1c4aa58d.webp":96076,"w4-ff3e10ae2.webp":109232};
const base=self.registration.scope;
const page=new URL('./',base).href;
self.addEventListener('install',ev=>ev.waitUntil(self.skipWaiting()));
self.addEventListener('activate',ev=>ev.waitUntil((async()=>{
 await self.clients.claim();
 const names=await caches.keys();
 await Promise.all(names.filter(k=>k.startsWith('mommybear-dolch-220-')&&k!==nameOfCache).map(k=>caches.delete(k)))
})()));
self.addEventListener('fetch',ev=>{
 const req=ev.request;if(req.method!=='GET'||!req.url.startsWith(base)||req.headers.has('Range'))return;
 const key=req.url.slice(base.length).split('?')[0],doc=req.mode==='navigate'&&(key===''||key==='index.html');
 if(!doc&&!Object.prototype.hasOwnProperty.call(assets,key))return;
 let save;
 const work=(async()=>{
  let cache;try{cache=await caches.open(nameOfCache)}catch{return fetch(req)}
  let r;try{r=await cache.match(doc?page:req)}catch{}
  if(r&&!doc)return r;
  async function refresh(){
   const res=await fetch(req);
   if(res.status===200&&!res.redirected){
    const copy=res.clone();
    const put=(async()=>{
      if(!doc&&(await copy.clone().arrayBuffer()).byteLength!==assets[key])return;
      await cache.put(doc?page:req,copy)
    })().catch(()=>{});
    if(r)await put;else save=put
   }
   return res
  }
  if(r){save=refresh().catch(()=>{});return r}
  return refresh()
 })();
 ev.respondWith(work);
 ev.waitUntil(work.then(()=>save).catch(()=>{}))
});
