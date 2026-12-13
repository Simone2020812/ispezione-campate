// Service worker minimo: serve solo per poter installare il sito come app.
// Non salva niente in memoria: ogni pagina arriva sempre fresca dalla rete.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request))});
