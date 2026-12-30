// --- penyempurnaan antarmuka ---
(()=>{
const f=$('f'),aksi=f.querySelector(':scope>.aksi'),nama=['Foto','Teks','Logo','Posisi','Warna'];
// tab editor: tiap bagian <h2> jadi satu panel
const bar=document.createElement('div');bar.className='tabs';bar.setAttribute('role','tablist');
const panels=[...f.querySelectorAll(':scope>h2')].map((h,i)=>{
 const p=document.createElement('div');p.className='tab';p.id='tab'+i;p.setAttribute('role','tabpanel');
 while(h.nextElementSibling&&h.nextElementSibling!==aksi&&h.nextElementSibling.tagName!=='H2')p.append(h.nextElementSibling);
 h.replaceWith(p);
 const b=document.createElement('button');b.type='button';b.textContent=nama[i];b.setAttribute('role','tab');b.setAttribute('aria-controls',p.id);b.onclick=()=>pilih(i);bar.append(b);return p});
const pilih=n=>panels.forEach((p,i)=>{p.hidden=i!==n;bar.children[i].setAttribute('aria-selected',i===n)});
panels[0].before(bar);pilih(0);
$('photo').parentElement.classList.add('drop');
// nilai slider terlihat; ketuk dua kali untuk kembali ke awal
const ranges=[...f.querySelectorAll('input[type=range]')].map(r=>{
 const o=document.createElement('output');r.before(o);r.title='Ketuk dua kali untuk mengembalikan';
 r.addEventListener('input',()=>o.value=r.value);
 r.addEventListener('dblclick',()=>{r.value=r.defaultValue;r.dispatchEvent(new Event('input',{bubbles:true}));if(r.id==='zoom')ingat()});
 return[r,o]});
const gambar=draw;draw=(...a)=>{gambar(...a);ranges.forEach(([r,o])=>o.value=r.value)};draw();
// belum ada foto: tombol unduh/salin/bagikan langsung membuka pemilih foto
document.querySelector('#editor .view .aksi').addEventListener('click',e=>{
 if(img.photo||!e.target.closest('button'))return;e.stopImmediatePropagation();pilih(0);$('msg').textContent='Pilih foto dulu.';$('photo').click()},true);
// menu HP: tutup lewat latar gelap atau Esc
const side=$('side'),tirai=document.createElement('div');tirai.id='tirai';$('app').append(tirai);
const tutup=()=>side.classList.remove('open');tirai.onclick=tutup;
addEventListener('keydown',e=>{if(e.key==='Escape')tutup()});
new MutationObserver(()=>$('burger').setAttribute('aria-expanded',side.classList.contains('open'))).observe(side,{attributeFilter:['class']});
// lihat kata sandi
const lihat=document.createElement('label');lihat.className='row';lihat.innerHTML='<input type="checkbox">Tampilkan kata sandi';
lihat.firstChild.onchange=e=>$('pass').type=e.target.checked?'text':'password';$('pass').parentElement.after(lihat);
// cegah kirim ganda saat menyimpan
for(const id of['login','kform']){const form=$(id),kirim=form.onsubmit;
 form.onsubmit=async e=>{e.preventDefault();const b=e.submitter||form.querySelector('button');if(b.disabled)return;b.disabled=true;
  try{await kirim.call(form,e)}finally{b.disabled=false}}}
})();

// --- kolom template: isinya mengikuti pilihan di #lay ---
(()=>{
const lay=$('lay'),g=document.createElement('aside');g.id='galeri';g.innerHTML='<h2>Template</h2>';
const daftar=[...lay.options].map(o=>{
 const b=document.createElement('button'),v=document.createElement('canvas');b.type='button';b.append(v,o.textContent);
 b.onclick=()=>{lay.value=o.value;lay.dispatchEvent(new Event('input',{bubbles:true}))};g.append(b);return{b,v,nilai:o.value}});
g.insertAdjacentHTML('beforeend','<p>Model lain akan ditambahkan di sini.</p>');
$('editor').append(g);lay.parentElement.classList.add('pilih-gaya');
const asli=draw;let t;
const mini=()=>{if($('editor').hidden||!g.offsetParent)return;const pakai=lay.value;
 daftar.forEach(d=>{lay.value=d.nilai;asli();d.v.width=270;d.v.height=Math.round(270*c.height/c.width);d.v.getContext('2d').drawImage(c,0,0,d.v.width,d.v.height)});
 lay.value=pakai;asli();daftar.forEach(d=>d.b.setAttribute('aria-pressed',d.nilai===pakai))};
const jadwal=()=>{clearTimeout(t);t=setTimeout(mini,200)};
draw=(...a)=>{asli(...a);jadwal()};
addEventListener('resize',jadwal);addEventListener('hashchange',jadwal);jadwal();
})();
