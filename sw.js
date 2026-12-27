const CACHE="stoicka-praktyka-v1.1";
const ASSETS=["./","./index.html","./manifest.webmanifest","./icon-180.png","./icon-192.png","./icon-512.png"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(path=>new Request(new URL(path,self.location.href),{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("stoicka-praktyka-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{const r=event.request;if(r.method!=="GET"||new URL(r.url).origin!==self.location.origin)return;if(r.mode==="navigate"){event.respondWith(fetch(r).catch(()=>caches.match("./index.html")));return}event.respondWith(caches.match(r).then(hit=>hit||fetch(r)))});
