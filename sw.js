// Fiszki – praca offline. Najpierw sieć (zawsze aktualna wersja), pamięć tylko bez internetu.
const V='fiszki-v11';
const FILES=['./','index.html','manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.open(V).then(async c=>{
    try{
      const r=await fetch(e.request);
      if(r.ok||r.type==='opaque')c.put(e.request,r.clone());
      return r;
    }catch(err){
      return (await c.match(e.request))||(await c.match('index.html'))||Response.error();
    }
  }));
});
