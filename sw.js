/* 업데이트가 바로 반영되게: 앱 파일은 네트워크 먼저, 끊기면 캐시 */
const V='ga-8691af2983',SHELL=["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "g-ally.js", "g-auction.js", "g-bw.js", "g-fish.js", "g-formula.js", "g-grandprix.js", "g-gyeol.js", "g-horse.js", "g-howmuch.js", "g-indian.js", "g-invest.js", "g-jang.js", "g-minus.js", "g-mm.js", "g-openpass.js", "g-quattro.js", "g-stock.js", "g-traitor.js", "g-online.js", "peerjs.min.js", "guide.js"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!=='ga-fonts').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  if(u.hostname==='generativelanguage.googleapis.com')return;
  if(u.hostname.endsWith('fonts.googleapis.com')||u.hostname.endsWith('fonts.gstatic.com')){
    e.respondWith(caches.open('ga-fonts').then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{c.put(e.request,n.clone());return n}))));return}
  if(u.origin!==location.origin)return;
  e.respondWith(caches.open(V).then(c=>fetch(e.request,{cache:'no-cache'}).then(n=>{if(n.ok)c.put(e.request,n.clone());return n}).catch(()=>c.match(e.request,{ignoreSearch:true}))));
});
