const root=new URL(self.registration.scope).pathname
const prefix='rubezh:'+root+':'
const name=prefix+"pereprava-8167cfbc45df"
const files=["/app.webmanifest","/assets/index-BR_6TUwx.css","/assets/index-BktRGW4A.js","/badge-192.png","/badge-512.png","/breeze.wav","/cannon.wav","/crash.wav","/distant.wav","/emblem.svg","/impact.wav","/index.html","/motor.wav","/reload.wav","/rifle.wav","/stride.wav"].map(file=>root+file.slice(1))
self.addEventListener('install',event=>event.waitUntil(caches.open(name).then(cache=>cache.addAll(files))))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==name)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 if(event.request.method!=='GET'||url.origin!==location.origin)return
 const path=url.pathname===root?root+'index.html':url.pathname
 if(files.includes(path))event.respondWith(caches.open(name).then(async cache=>(await cache.match(path))||fetch(event.request)))
})