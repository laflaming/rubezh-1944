export function serviceWorker(name, manifest) {
  return `const root=new URL(self.registration.scope).pathname
const prefix='rubezh:'+root+':'
const name=prefix+${JSON.stringify(name)}
const entries=${JSON.stringify(manifest)}.map(([file,digest])=>[root+file.slice(1),digest])
const files=entries.map(([file])=>file)
const metadata=root+'.rubezh-cache'
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(name)
 try{
  const previous=[]
  for(const key of await caches.keys()){
   if(!key.startsWith(prefix)||key===name)continue
   const old=await caches.open(key),record=await old.match(metadata)
   if(record)try{previous.push({cache:old,manifest:await record.json()})}catch{}
  }
  await Promise.all(entries.map(async([file,digest])=>{
   for(const old of previous){
    if(old.manifest[file]!==digest)continue
    const response=await old.cache.match(file)
    if(response){await cache.put(file,response);return}
   }
   const download=new URL(file,self.location.origin)
   download.searchParams.set('rubezh',digest)
   const response=await fetch(new Request(download,{cache:'reload'}))
   if(!response.ok)throw new Error('Download failed')
   await cache.put(file,response)
  }))
  await cache.put(metadata,new Response(JSON.stringify(Object.fromEntries(entries))))
 }catch(error){await caches.delete(name);throw error}
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==name)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 if(event.request.method!=='GET'||url.origin!==location.origin)return
 const path=url.pathname===root?root+'index.html':url.pathname
 if(files.includes(path))event.respondWith(caches.open(name).then(async cache=>(await cache.match(path))||fetch(event.request)))
})`;
}
