// --- sidebar ciut/lebar (layar > 720px) ---
(()=>{
const app=$('app'),side=$('side'),nav=$('nav'),lebar=matchMedia('(min-width:721px)');
const b=document.createElement('button');b.type='button';b.id='ciut';side.prepend(b);
const atur=ciut=>{
 app.classList.toggle('ciut',ciut);side.classList.remove('intip');
 const label=ciut?'Lebarkan menu':'Ciutkan menu';
 b.textContent=ciut?'»':'«';b.title=label;b.setAttribute('aria-label',label);b.setAttribute('aria-expanded',!ciut);
 try{localStorage.setItem('sidebar-ciut',ciut?'1':'')}catch{}
};
// klik tombol atau bagian kosong sidebar; tautan menu tetap berfungsi biasa
side.addEventListener('click',e=>{
 if(!lebar.matches||(e.target.closest('a,button')&&!e.target.closest('#ciut')))return;
 atur(!app.classList.contains('ciut'));
});
// arahkan mouse saat ciut: melebar sementara di atas konten
side.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')side.classList.add('intip')});
side.addEventListener('pointerleave',()=>side.classList.remove('intip'));
side.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))side.classList.add('intip')});
side.addEventListener('focusout',e=>{if(!side.contains(e.relatedTarget))side.classList.remove('intip')});
// singkatan menu untuk mode ciut
const singkat=()=>nav.querySelectorAll(':scope>a').forEach(a=>{const t=a.textContent.trim();a.dataset.i=t==='Beranda'?'⌂':t==='Kelola jenjang'?'⚙':t.slice(0,3);a.title=t});
new MutationObserver(singkat).observe(nav,{childList:true});singkat();
let awal=false;try{awal=localStorage.getItem('sidebar-ciut')==='1'}catch{}
atur(awal);
})();
