/* Aplikacja serwowana z pamięci telefonu. Aktualizacje pobiera strona (ekran z paskiem). */
const APP='ogl-app',RUN='ogl-run';
const FILES=['./','index.html','manifest.json','version.json','icons/icon-192.png','icons/icon-512.png','icons/icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(APP).then(c=>Promise.all(FILES.map(f=>fetch(f,{cache:'no-store'}).then(r=>r.ok&&c.put(f,r)).catch(()=>{})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==APP&&x!==RUN).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
if(u.pathname.endsWith('version.json')||r.cache==='no-store')return; /* z sieci: sprawdzanie i pobieranie aktualizacji */
if(u.origin===location.origin){e.respondWith(caches.open(APP).then(c=>c.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?c.match('./'):null)).then(m=>m||fetch(r,{cache:'no-store'}).then(n=>{if(n.ok)c.put(r,n.clone());return n}))));return}
e.respondWith(caches.open(RUN).then(c=>c.match(r).then(m=>m||fetch(r).then(n=>{c.put(r,n.clone());return n}))))});
