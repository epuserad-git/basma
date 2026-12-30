// Network-first: update langsung terpakai, cache hanya cadangan saat offline.
const CACHE='basma-v24';
const SHELL=['./','manifest.webmanifest','icon-192.png','icon-512.png',
  'css/style.css','css/konten.css','css/sidebar.css','js/sidebar.js',
  'js/dashboard/konten.js',
  'js/config.js',
  'js/editor/canvas.js',
  'js/editor/controls.js',
  'js/dashboard/data.js',
  'js/dashboard/template.js',
  'js/dashboard/views.js',
  'js/dashboard/actions.js',
  'js/dashboard/auth.js',
  'js/sw-register.js',
  'js/ui.js',
  'assets/logo-header.png',
  'assets/logo-utama.png',
  'assets/logo-tk.png',
  'assets/logo-sd.png',
  'assets/logo-smp.png'];
const CDN=['cdn.jsdelivr.net','fonts.googleapis.com','fonts.gstatic.com'];

self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys()
  .then(k=>Promise.all(k.filter(n=>n.startsWith('basma-')&&n!==CACHE).map(n=>caches.delete(n))))
  .then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  // data dan login Supabase tidak pernah disimpan di cache
  if(e.request.method!=='GET'||(u.origin!==location.origin&&!CDN.includes(u.hostname)))return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok||r.type==='opaque'){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,copy)))}
    return r;
  }).catch(()=>caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:e.request.mode==='navigate'}))
    .then(m=>m||Response.error())));
});
