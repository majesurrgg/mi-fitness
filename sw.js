// Nombre del caché — cambia el número cada vez que actualices la app
const CACHE_NAME = 'fitness-v1';
 
// Archivos que se guardan offline
const FILES_TO_CACHE = [
  '/mi-fitness/',
  '/mi-fitness/index.html',
  '/mi-fitness/manifest.json'
];
 
// Instalación: guarda los archivos en caché
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(FILES_TO_CACHE))
  );
  self.skipWaiting();
});
 
// Activación: borra cachés viejos
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});
 
// Fetch: sirve desde caché, si no hay busca en red
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request))
  );
});