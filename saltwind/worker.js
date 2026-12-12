// Saltwind · this build only
const prefix='saltwind:'+self.registration.scope+'@', key=prefix+'5b0ca4c11f28b0435856'
const list=["assets/fraunces-latin-wght-normal-rT_7SC_4.woff2","assets/index-TKK_9t5W.js","assets/index-teI5fUKN.css","assets/nunito-sans-latin-wght-normal-BWQ3gi2K.woff2","credits/BITCRAFT-COMMUNITY-LICENSE.md","credits/C5-LICENSE.txt","credits/Dotnet.txt","credits/LICENSE","credits/NOTICE","credits/Runtime.txt","credits/RuntimeNotices.txt","credits/ThirdPartyNotices.txt","credits/Three.txt","credits/fraunces.txt","credits/index.html","credits/nunito-sans.txt","index.html","runtime/C5.ditgkuasln.wasm","runtime/Harbor.7bwbncz5nb.wasm","runtime/System.Collections.290g1wpw2y.wasm","runtime/System.Diagnostics.Debug.92aswhgbrj.wasm","runtime/System.Linq.7ocyrngf9r.wasm","runtime/System.Private.CoreLib.xrlia0xpfa.wasm","runtime/System.Reflection.v3ieytzkl1.wasm","runtime/System.Runtime.5db1ehi9mo.wasm","runtime/System.Runtime.Extensions.3ezygmerf6.wasm","runtime/System.Runtime.InteropServices.JavaScript.s821gxtlrw.wasm","runtime/System.Threading.t130wai14r.wasm","runtime/dotnet.js","runtime/dotnet.native.3bptkeu1pi.wasm","runtime/dotnet.native.6ilbvndvcf.js","runtime/dotnet.runtime.v2rwe8u38b.js"]
const assets=new Set(list.map(name=>new URL(name,self.registration.scope).href))
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(key).then(cache=>cache.addAll([...assets].map(url=>new Request(url,{cache:'reload'})))))
})
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==key)await caches.delete(name)
  await self.clients.claim()
 })())
})
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return
 const url=new URL(event.request.url)
 if(!url.href.startsWith(self.registration.scope))return
 url.search='';url.hash=''
 if(url.href===self.registration.scope)url.pathname+='index.html'
 if(!assets.has(url.href))return
 event.respondWith(caches.open(key).then(async cache=>await cache.match(url.href)||fetch(event.request)))
})
