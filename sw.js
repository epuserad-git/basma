// Tampil dari cache dulu, lalu diperbarui di belakang: versi baru terpakai saat dibuka berikutnya.
const CACHE='basma-v30';
const SHELL=['./','manifest.webmanifest','icon-192.png','icon-512.png',
  'css/style.css','css/konten.css','css/depth.css',
  'js/dashboard/konten.js',
  'js/config.js',
  'js/fonts.js',
  'js/vendor/supabase.js',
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
const CDN=['fonts.googleapis.com','fonts.gstatic.com'];

self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE)
  .then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys()
  .then(k=>Promise.all(k.filter(n=>n.startsWith('basma-')&&n!==CACHE).map(n=>caches.delete(n))))
  .then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  // data dan login Supabase tidak pernah disimpan di cache
  if(e.request.method!=='GET'||(u.origin!==location.origin&&!CDN.includes(u.hostname)))return;
  const hasil=caches.open(CACHE).then(async c=>{
    const ada=await c.match(e.request,{ignoreSearch:e.request.mode==='navigate'});
    // file huruf tidak pernah berubah, tidak perlu diambil ulang
    if(ada&&u.hostname==='fonts.gstatic.com')return{r:ada};
    const baru=fetch(e.request,u.origin===location.origin?{cache:'no-cache'}:{}).then(async r=>{
      if(r.ok||r.type==='opaque')await c.put(e.request,r.clone());return r});
    return ada?{r:ada,lanjut:baru.catch(()=>{})}:{r:await baru.catch(()=>Response.error())}});
  e.respondWith(hasil.then(h=>h.r));
  e.waitUntil(hasil.then(h=>h.lanjut));
});
