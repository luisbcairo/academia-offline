/* Service worker: guarda o app inteiro no aparelho para funcionar sem internet.
   Ao mudar qualquer arquivo do app, aumente VERSION para os celulares baixarem a nova versão. */
const VERSION='2026-12-26-3';
const CACHE='treino-'+VERSION;
const FONT_CACHE='treino-fontes';
const ASSETS=[
  './','index.html','css/app.css','js/app.js','js/body-map.js','manifest.webmanifest',
  'catalogo.json','instrucoes.json',
  'icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','icons/apple-touch-icon.png',
  ...Array.from({length:15},(_,i)=>'img/s'+String(i).padStart(2,'0')+'.webp')
];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('treino-')&&k!==CACHE&&k!==FONT_CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('message',e=>{if(e.data==='skipWaiting')self.skipWaiting()});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const url=new URL(req.url);
  // fontes do Google: usa a cópia guardada e atualiza em segundo plano
  if(url.hostname==='fonts.googleapis.com'||url.hostname==='fonts.gstatic.com'){
    e.respondWith(caches.open(FONT_CACHE).then(async c=>{
      const hit=await c.match(req);
      const net=fetch(req).then(r=>{if(r&&(r.ok||r.type==='opaque'))c.put(req,r.clone());return r}).catch(()=>hit);
      return hit||net;
    }));
    return;
  }
  if(url.origin!==location.origin)return;
  // páginas: abre o app guardado mesmo sem internet
  if(req.mode==='navigate'){
    e.respondWith(caches.match('index.html',{ignoreSearch:true}).then(hit=>hit||fetch(req)));
    return;
  }
  e.respondWith(caches.match(req,{ignoreSearch:true}).then(hit=>hit||fetch(req).then(r=>{
    if(r&&r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(req,copy))}
    return r;
  })));
});
