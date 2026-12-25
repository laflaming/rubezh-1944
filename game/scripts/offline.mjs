import { readdir, writeFile, readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
const files = (await readdir("dist", { recursive: true, withFileTypes: true }))
  .filter((f) => f.isFile() && f.name !== "sw.js")
  .map((f) => f.parentPath.slice(4) + "/" + f.name)
  .sort();
const hash = createHash("sha256");
for (const file of files) hash.update(await readFile("dist" + file));
const name = "pereprava-" + hash.digest("hex").slice(0, 12);
await writeFile(
  "dist/sw.js",
  `const root=new URL(self.registration.scope).pathname
const prefix='rubezh:'+root+':'
const name=prefix+${JSON.stringify(name)}
const files=${JSON.stringify(files)}.map(file=>root+file.slice(1))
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
})`,
);
