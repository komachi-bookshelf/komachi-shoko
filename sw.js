// 小町書庫 PWA cache v0.9.5 — cache name changes with each release.
const CACHE = 'komachi-shoko-v095-20261226';
const ASSETS = ['./index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('komachi-shoko-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const req=event.request, url=new URL(req.url);
  if(req.method !== 'GET' || url.origin !== self.location.origin) return;
  event.respondWith((async()=>{
    try {
      const response=await fetch(req,{cache:'no-store'});
      if(response.ok){
        const cache=await caches.open(CACHE);
        await cache.put(req.mode==='navigate'?'./index.html':req,response.clone());
      }
      return response;
    }catch(e){
      const cache=await caches.open(CACHE);
      return await cache.match(req.mode==='navigate'?'./index.html':req) || Response.error();
    }
  })());
});
