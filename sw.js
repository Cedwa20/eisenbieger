const CACHE='eisenbieger-dev-v36';
const FILES=['./exercise-assets/hammer.webp','./exercise-assets/inc_curl.webp','./exercise-assets/kcurl.webp','./exercise-assets/kfly.webp','./exercise-assets/kh_bd-motion.webp','./exercise-assets/kh_bd.webp','./exercise-assets/khrow-motion.webp','./exercise-assets/khrow.webp','./exercise-assets/kniebeuge-motion.webp','./exercise-assets/kniebeuge.webp','./exercise-assets/konz.webp','./exercise-assets/kpress.webp','./exercise-assets/lh_curl.webp','./exercise-assets/lieg.webp','./exercise-assets/sbd_kh-motion.webp','./exercise-assets/sbd_kh.webp','./exercise-assets/sbd_lh-motion.webp','./exercise-assets/sbd_lh.webp','./exercise-assets/tdruck-motion.webp','./exercise-assets/tdruck.webp','./','./index.html','./dungeon-art.js','./reference-ui.js','./dungeon-background.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./rehab-assets/beckenkippen.png','./rehab-assets/beckenkippen.gif','./rehab-assets/cat-cow.png','./rehab-assets/cat-cow.gif','./rehab-assets/bird-dog.png','./rehab-assets/bird-dog.gif','./rehab-assets/dead-bug.png','./rehab-assets/dead-bug.gif','./rehab-assets/glute-bridge.png','./rehab-assets/glute-bridge.gif'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('eisenbieger-dev-v')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.method!=='GET')return;
 const url=new URL(req.url);
 if(url.origin!==self.location.origin)return;
 if(url.searchParams.has('_update')){e.respondWith(fetch(req,{cache:'no-store'}));return;} // Let external fonts and services use their normal network behavior.
 e.respondWith((async()=>{
  try{
   const response=await fetch(req);
   if(response.ok && (response.type==='basic'||response.type==='default')){
    caches.open(CACHE).then(cache=>cache.put(req,response.clone())).catch(()=>{}); // Cache failures must not block network responses.
   }
   return response;
  }catch(err){
   const cached=await caches.match(req);
   if(cached)return cached;
   if(req.mode==='navigate')return caches.match('./index.html');
   return Response.error(); // Never return HTML for a missing icon, manifest, or script.
  }
 })());
});
