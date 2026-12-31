/* 인터넷 없이도 열리게 파일을 기기에 담아 둔다. 파일을 고쳐 올릴 때는 V의 숫자를 올린다 */
const V='rtk2-3',FILES=['./','index.html','manifest.webmanifest','icon-180.png','emulators.js','wdosbox.js','wdosbox.wasm','wlibzip.js','wlibzip.wasm'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('rtk2-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  if(u.origin!==location.origin&&!/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
  e.respondWith(caches.match(e.request,{ignoreSearch:u.origin===location.origin}).then(h=>h||fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(e.request,c)))}return r})))});
