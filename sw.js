/* 오프라인 실행용: 앱 파일은 캐시, 새 버전이 있으면 다음 실행 때 반영 */
const V='ga-09a989f6ee',SHELL=["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "g-ally.js", "g-auction.js", "g-bw.js", "g-fish.js", "g-formula.js", "g-grandprix.js", "g-gyeol.js", "g-horse.js", "g-howmuch.js", "g-indian.js", "g-invest.js", "g-jang.js", "g-minus.js", "g-mm.js", "g-openpass.js", "g-quattro.js", "g-stock.js", "g-traitor.js", "guide.js"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!=='ga-fonts').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  if(u.hostname==='generativelanguage.googleapis.com')return;
  if(u.hostname.endsWith('fonts.googleapis.com')||u.hostname.endsWith('fonts.gstatic.com')){
    e.respondWith(caches.open('ga-fonts').then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{c.put(e.request,n.clone());return n}))));return}
  if(u.origin!==location.origin)return;
  e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>{
    const net=fetch(e.request).then(n=>{if(n.ok)c.put(e.request,n.clone());return n}).catch(()=>r);
    return r||net})));
});
