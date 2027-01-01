const C='quran-shell-v20';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','salat.js','compus.js','uthmani.otf','manifest.json','icon-192.png','icon-512.png'])));self.skipWaiting()});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||!(u.origin===location.origin||u.host.startsWith('fonts.')||u.host==='cdnjs.cloudflare.com'||u.host==='static-cdn.tarteel.ai'))return;
  e.respondWith(caches.open(C).then(async c=>{
    const hit=await c.match(e.request);
    const net=fetch(e.request,u.origin===location.origin?{cache:'no-cache'}:undefined).then(r=>{if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r});
    if(u.origin===location.origin)return net.catch(()=>hit);
    if(hit){net.catch(()=>{});return hit}
    return net;
  }));
});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('quran-shell')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
