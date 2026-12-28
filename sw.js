// rede primeiro; cópia local quando estiver offline
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).hostname.includes('huggingface'))return;
e.respondWith(caches.open('cai-v1').then(c=>fetch(e.request).then(r=>{c.put(e.request,r.clone());return r}).catch(()=>c.match(e.request))))});
