// Service worker minimo: serve solo per poter installare il sito come app.
// Non salva niente: ogni pagina arriva sempre fresca dalla rete.
// Se la pagina arriva vuota o la rete non risponde, riprova con index.html e,
// in ultimo, mostra un messaggio invece di una schermata bianca.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const MSG='<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="margin:0;background:#111417;color:#f1f3f5;font:17px/1.5 system-ui,sans-serif;padding:28px"><h2 style="color:#ffd21f">Il sito non risponde</h2><p>Controlla la connessione e riprova. Le tue postazioni sono salvate su questo telefono e non vanno perse.</p><p><a href="./index.html" style="color:#ffd21f;font-weight:700">Riprova</a></p>';
async function nav(req){
  try{const r=await fetch(req,{cache:'no-store'});if(r.ok){const t=await r.clone().text();if(t.length>500)return r}}catch(e){}
  try{const r=await fetch('./index.html?r='+Date.now(),{cache:'no-store'});if(r.ok)return r}catch(e){}
  return new Response(MSG,{headers:{'Content-Type':'text/html; charset=utf-8'}});
}
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(nav(e.request))});
