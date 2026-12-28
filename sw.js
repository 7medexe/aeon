/* Aeon, offline. One cache for each build: a new build fills a new cache and the old one is deleted, so files from two builds never mix.
   Pages and code come from the network first; pictures come from the cache first. Nothing is stored about the reader. */
const V='aeon-0762bc84aa03',SHELL=['./','index.html','style.css','data.js','app.js','globe.js','manifest.webmanifest','icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('aeon-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const keep=(r,s)=>{if(s&&(s.ok||s.type==='opaque')){const c=s.clone();caches.open(V).then(k=>k.put(r,c)).catch(()=>{})}return s};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url),own=u.origin===location.origin,font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!own&&!font)return;
 const code=own&&(r.mode==='navigate'||/\.(html|js|css|webmanifest)$/.test(u.pathname)&&!/\/tn\//.test(u.pathname));
 if(code)e.respondWith(fetch(new Request(r.url,{cache:'no-cache',credentials:'same-origin'})).then(s=>keep(r,s)).catch(()=>caches.match(r,{ignoreSearch:true}).then(s=>s||(r.mode==='navigate'?caches.match(/ar\.html$/.test(u.pathname)?'ar.html':'index.html'):Response.error()))));
 else e.respondWith(caches.match(r).then(s=>s||fetch(r).then(s=>keep(r,s))))});
