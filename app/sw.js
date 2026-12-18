const base=self.registration.scope
const prefix='qingtu-pwa12:'+new URL(base).pathname+':'
const current=prefix+'7468441776b4c9ed'
const urls=["leaflet-1.9.4.js","sync.js","lead/index.html","lead/touch.png","lead/icon192.png","lead/icon512.png","lead/maskable.png","lead/manifest.webmanifest","lead/apple.webmanifest","staff/index.html","staff/touch.png","staff/icon192.png","staff/icon512.png","staff/maskable.png","staff/manifest.webmanifest","staff/apple.webmanifest"].map(p=>new URL(p,base).href)
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(current)
 // Icons and installation metadata are fetched by the OS. Do not block the
 // offline shell on another twelve requests or duplicate the other role's icons.
 const core=urls.filter(u=>u.endsWith('index.html')||u.endsWith('.js'))
 await cache.addAll(core.map(u=>new Request(u,{cache:'no-cache',credentials:'omit'})))
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==current)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const req=e.request
 if(req.method!=='GET'||!req.url.startsWith(base))return
 const url=new URL(req.url)
 url.hash='';url.search=''
 if(url.pathname.endsWith('/'))url.pathname+='index.html'
 if(!urls.includes(url.href)||!(url.pathname.endsWith('index.html')||url.pathname.endsWith('.js')))return
 e.respondWith((async()=>{
 const c=await caches.open(current)
 return (await c.match(url.href))||fetch(req)
 })())
})
