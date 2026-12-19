'use strict';
const CACHE='musicalisima-v1';
const ASSETS=['./','./index.html','./style.css','./app.js','./manifest.webmanifest','./icons/logo.png','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-180.png','./icons/maskable-512.png'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('musicalisima-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin||request.destination==='audio'||request.headers.has('range'))return;
  if(!request.url.startsWith(self.registration.scope))return;
  event.respondWith(fetch(request).then(response=>{
    if(response.ok&&response.type==='basic'){const copy=response.clone();caches.open(CACHE).then(c=>c.put(request,copy));}
    return response;
  }).catch(async()=>{const cached=await caches.match(request);if(cached)return cached;if(request.mode==='navigate')return caches.match('./index.html');return Response.error();}));
});
