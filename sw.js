// Network first for the editor. Only cache the app shell in this scope.
const root=self.registration.scope;
const key='threadlab:'+root+':v2.0.0';
const urls=['index.html','icon.svg','manifest.webmanifest'].map(path=>new URL(path,root).href);
self.addEventListener('install',e=>e.waitUntil(
 caches.open(key).then(cache=>cache.addAll(urls)).then(()=>self.skipWaiting())
));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const keys=await caches.keys();
 await Promise.all(keys.filter(k=>k.startsWith('threadlab:'+root+':')&&k!==key).map(k=>caches.delete(k)));
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 const url=e.request.url===root?urls[0]:e.request.url;
 if(e.request.method!=='GET'||!urls.includes(url))return;
 e.respondWith((async()=>{
  const cache=await caches.open(key);
  try{
   const file=await fetch(e.request);
   if(file.ok&&!file.redirected)await cache.put(url,file.clone()).catch(()=>{});
   return file
  }catch{
   return (await cache.match(url))||Response.error()
  }
 })())
});
