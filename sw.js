// Offline cache for Vehicle Reception
const CACHE='vr-v4';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./ocr/tesseract.min.js','./ocr/worker.min.js','./ocr/lang/eng.traineddata','./ocr/zxing-reader.js','./ocr/zxing_reader.wasm','./ocr/paddle/ort.wasm.min.js','./ocr/paddle/ort-wasm-simd-threaded.mjs','./ocr/paddle/keys.txt','./ocr/paddle/parts.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin) return;
  // network first (gets updates), cache as fallback when offline
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r;}).catch(()=>caches.match(e.request)));
});
