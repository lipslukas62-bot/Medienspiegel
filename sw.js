// Medienspiegel: App-Hülle offline verfügbar, Ausgaben immer frisch aus dem Netz (mit Rückfall auf den letzten Stand).
const V='ms-v3-2026-12-30-1';
const SHELL=['./','index.html','manifest.webmanifest','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  if(u.origin===location.origin){
    // Netz zuerst, damit Updates sofort ankommen; offline aus dem Speicher.
    const key=u.origin+u.pathname; // ohne ?t=…, sonst sammeln sich Kopien an
    e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(key,c))}return r}).catch(()=>caches.match(key)));
    return;
  }
  if(u.host==='images.unsplash.com'){
    // Themenfotos einmal laden, dann aus dem Speicher: spart Datenvolumen.
    e.respondWith(caches.open(V+'-img').then(c=>c.match(e.request).then(m=>m||fetch(e.request).then(r=>{if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r}))));
  }
});
