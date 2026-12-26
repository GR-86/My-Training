const C="fitlab-app-10";
const G="fitlab-figure-3";
const F=["./","index.html","manifest.webmanifest","icon-180.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting();});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==G).map(x=>caches.delete(x)))));self.clients.claim();});
// sempre la versione piu' recente dalla rete (senza cache del browser), cache solo se offline
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==self.location.origin)return;
 if(/\/figure\/fig_[^/]+\.bin(\?|$)/.test(e.request.url)){e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request,{cache:"no-cache"}).then(r=>{if(r.ok){const c=r.clone(),u=new URL(e.request.url),v=+u.searchParams.get("v");e.waitUntil(c.blob().then(async b=>{if(v&&b.size!==v)return;const x=await caches.open(G);await x.put(e.request,new Response(b));for(const k of await x.keys())if(new URL(k.url).pathname===u.pathname&&k.url!==e.request.url)await x.delete(k);}));}return r;})));return;}
 e.respondWith(fetch(e.request,{cache:"no-store"}).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("index.html"))));});
