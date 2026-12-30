const root=new URL(self.registration.scope).pathname
const prefix='rubezh:'+root+':'
const name=prefix+"pereprava-f9c1967a5de4"
const entries=[["/app.webmanifest","61527ccb252a965bc619304212d9445cdc788bac5b66d994368603d407cc4183"],["/assets/index-Cc4AUbhl.js","1d80e1992d9b60abe8ff53fe52315e7ad13dcb36d0da4c60e77eb96ba9c4608e"],["/assets/index-Dv44-2ic.css","5040c26001928a9fd0599e293301e340d755a44fb961a7d5a23274e4b1f272df"],["/badge-192.png","d15f646aa1db4c399a1e2eaf6174b4e3efcab38676e76584b94ba8757eb5a307"],["/badge-512.png","2a7d15bce7f77502a0f6e2b15db5c35e6a2fab6d71aee7ddc1b11409c89d73fa"],["/breeze.wav","983f37b80e17c88d4c24c851dd5d49a661c99204cc8d4108e96d4dd9cc9c6b46"],["/cannon.wav","abe0c85de8bc18d1b094592213285552bb757b7fd626cd4f2723e96d7500f037"],["/crash.wav","3183c419038a3a2991858dfdf4cc4f9985f09f78f0d9d519a9406141506bc63f"],["/distant.wav","db8cba21d8198f4954f382ef08776f77b295eac5e2e33e30f9efdb09859c7221"],["/emblem.svg","0f5bc4b51e098493d45e1c87b76252584f33711b720d3320c6444c526e49cc4c"],["/impact.wav","dafc65b435a2099e71d341ab9b5f7736556b3bb3bf899e475239571df17137a9"],["/index.html","98c8676e2cadb2b57dc536ed85e5c55affe4694973a444d7783025c28fd74134"],["/motor.wav","06f49784a981724b57d15d113ee6aba1d6b23d1381a506cdbe5e5e0cdeee721c"],["/reload.wav","b7da7ec67983c6feb7c4683b02c108e0b7dcaea4d9bf4f673d69dfd796c811c2"],["/rifle.wav","3748ba5df2419533d70f23bf3c99616bf07bc7aea9aa61bd0723d2e66133b5e5"],["/stride.wav","e2e8bb46b3c1c793f0cfe8194dcb2329d51a0183cceb9bb222f4f9fc1beebb53"]].map(([file,digest])=>[root+file.slice(1),digest])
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
})