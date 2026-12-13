const C='hifz-v12',A=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
const put=(r,n)=>{const cp=n.clone();caches.open(C).then(c=>c.put(r,cp));return n};
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;const u=new URL(e.request.url),html=e.request.mode=='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html');
e.respondWith(html?fetch(e.request,{cache:'no-cache'}).then(n=>put(e.request,n)).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))):caches.match(e.request).then(r=>r||fetch(e.request).then(n=>put(e.request,n)).catch(()=>caches.match('index.html'))))});
