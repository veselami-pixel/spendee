// nejdřív síť (ať se projeví aktualizace), bez internetu uložená kopie
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.open('rok2027').then(async c=>{try{const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}catch(x){return (await c.match(e.request,{ignoreSearch:true}))||Response.error()}}))});
