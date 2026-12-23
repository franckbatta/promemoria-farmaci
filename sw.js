/* Solo risorse statiche; nessuna richiesta remota contenente dati personali. */
const CACHE_PREFIX="pf-pwa-"+self.registration.scope+"-";
const CACHE=CACHE_PREFIX+"pf-pwa-v1-cbfa1fb7cd39";
const FILES=["./","./index.html","./style.css","./model.js","./app.js","./config.js","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png","./icons/apple-touch-icon.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(CACHE_PREFIX)&&k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET"||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;
  if(e.request.mode==="navigate"){
    e.respondWith(fetch(e.request).catch(()=>caches.match("./index.html")));return;
  }
  if(FILES.some(f=>new URL(f,self.registration.scope).href===u.href)){
    e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));return;
  }
});
