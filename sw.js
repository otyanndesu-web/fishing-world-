const CACHE='fw7-offline-20261215-v2';
const INDEX=new URL('index.html',self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);const r=await fetch(INDEX,{cache:'reload'});if(!r.ok)throw Error('index');await c.put(INDEX,r);await self.skipWaiting();})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.mode!=='navigate')return; e.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(e.request,{cache:'no-store'});if(!r.ok)throw Error('network');if(new URL(e.request.url).pathname===new URL(INDEX).pathname||e.request.url===self.registration.scope)await c.put(INDEX,r.clone());return r;}catch{return await c.match(INDEX)||Response.error();}})());});
