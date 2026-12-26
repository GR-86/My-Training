const C="fitlab-v36";
const G="fitlab-figure-3";
const F=["./","index.html","manifest.webmanifest","icon-180.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting();});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==G).map(x=>caches.delete(x)))));self.clients.claim();});
// sempre la versione piu' recente dalla rete (senza cache del browser), cache solo se offline
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==self.location.origin)return;
 if(/\/figure\/fig_[^/]+\.bin(\?|$)/.test(e.request.url)){e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(G).then(async x=>{await x.put(e.request,c);const u=e.request.url.split("?")[0];for(const k of await x.keys())if(k.url.split("?")[0]===u&&k.url!==e.request.url)x.delete(k);});}return r;})));return;}
 e.respondWith(fetch(e.request,{cache:"no-store"}).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("index.html"))));});
