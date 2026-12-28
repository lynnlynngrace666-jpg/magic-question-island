// Only handles the two document URLs in the Poyang game directory.
const home = self.registration.scope
const entry = new URL('index.html',home).href
const bucket = 'poyang-document-1'
async function keep(response) {
  if (response.status !== 200 || response.redirected ||
      !response.headers.get('content-type')?.includes('text/html')) return
  if (!(await response.clone().text()).includes('id="helm15"')) return
  const storage = await caches.open(bucket)
  await storage.put(home, response)
}
self.addEventListener('install', e => e.waitUntil((async () => {
  try { await keep(await fetch(home, {cache:'force-cache'})) } catch (_) {}
  await self.skipWaiting()
})()))
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()))
self.addEventListener('fetch', e => {
  const r=e.request
  if (r.method !== 'GET' || r.mode !== 'navigate' ||
      (r.url !== home && r.url !== entry)) return
  const saved = caches.open(bucket).then(c=>c.match(home)).catch(()=>undefined)
  const fresh = fetch(r)
  // Refresh the local copy in the background even when the mobile connection is slow.
  e.waitUntil(fresh.then(res=>keep(res.clone())).catch(()=>{}))
  e.respondWith((async()=>{
    const cached=await saved
    if (!cached) return fresh
    const online=fresh.then(res=>res.ok ? res : cached,()=>cached)
    if (r.cache==='reload' || r.cache==='no-cache') return online
    return Promise.race([online,new Promise(resolve=>setTimeout(()=>resolve(cached),750))])
  })())
})
