const C='quran-shell-v5';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','uthmani.otf','mushaf.js','ui.js'])));self.skipWaiting()});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||!(u.origin===location.origin||u.host.startsWith('fonts.')))return;
  e.respondWith(caches.open(C).then(async c=>{
    const hit=await c.match(e.request);
    const net=fetch(e.request).then(r=>{if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r});
    if(u.origin===location.origin)return net.catch(()=>hit);
    if(hit){net.catch(()=>{});return hit}
    return net;
  }));
});
