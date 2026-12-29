/* Pehle internet se nayi file, internet na ho to save ki hui file. Isliye aapka badlav students ko apne aap mil jata hai. */
const N='tracker-v2',F=['./','index.html','upp.html','upsi.html','style.css','fonts.css','settings.js','brand.js','config-upp.js','config-upsi.js','app.js','manifest-upp.json','manifest-upsi.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tracker-')&&x!==N).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||/admin/.test(u.pathname))return;
 e.respondWith(fetch(r,/\.(png|json)$|fonts\.css$/.test(u.pathname)?{}:{cache:'no-cache'}).then(x=>{if(x.ok){const y=x.clone();caches.open(N).then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||(r.mode==='navigate'?caches.match('index.html'):Response.error()))))});
