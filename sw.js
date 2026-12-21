/* 항상 새 버전을 먼저 받고, 인터넷이 끊겼을 때만 저장해 둔 화면을 보여줍니다. */
const CACHE='jane-v2';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const key=u.origin+u.pathname;
  e.respondWith(fetch(e.request.url,{cache:'no-cache',credentials:'same-origin'}).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(k=>k.put(key,c));}return r;}).catch(()=>caches.match(key).then(r=>r||Response.error())));
});
