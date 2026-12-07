/* Service worker: la app funciona sin conexión.
   Al cambiar index.html o cualquier imagen, subí el número de VERSION para que los celulares se actualicen. */
const VERSION='v2';
const CACHE='eib-elongacion-'+VERSION;
const ARCHIVOS=[
  './',
  'index.html',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/maskable-512.png',
  'icons/apple-touch-icon.png',
  'icons/favicon-48.png',
  'img/caminar.webp',
  'img/cuadriceps.webp',
  'img/dorsal.webp',
  'img/empeine.webp',
  'img/estocada.webp',
  'img/figura4.webp',
  'img/gato-vaca.webp',
  'img/gemelos.webp',
  'img/hombros.webp',
  'img/isquios.webp',
  'img/mariposa.webp',
  'img/nino.webp',
  'img/paloma.webp',
  'img/piernas-arriba.webp',
  'img/planta-pie.webp',
  'img/portada.webp',
  'img/rotacion.webp',
  'img/telitas.webp'
];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARCHIVOS)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('eib-elongacion-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate'){
    /* la página: primero red (para ver cambios), y si no hay conexión, la copia guardada */
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put('index.html',cp));return res;}).catch(()=>caches.match('index.html')));
    return;
  }
  /* imágenes e íconos: primero la copia guardada */
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));}return res;})));
});
