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
const asli=draw;let t,ditekan=false;
addEventListener('pointerdown',()=>ditekan=true,true);
for(const e of['pointerup','pointercancel','blur'])addEventListener(e,()=>ditekan=false,true);
const mini=()=>{if($('editor').hidden||!g.offsetParent)return;if(ditekan)return jadwal();const pakai=lay.value,ox=off.x,oy=off.y;
 daftar.forEach(d=>{lay.value=d.nilai;asli();off.x=ox;off.y=oy;d.v.width=270;d.v.height=Math.round(270*c.height/c.width);d.v.getContext('2d').drawImage(c,0,0,d.v.width,d.v.height)});
 lay.value=pakai;off.x=ox;off.y=oy;asli();daftar.forEach(d=>d.b.setAttribute('aria-pressed',d.nilai===pakai))};
const jadwal=()=>{clearTimeout(t);t=setTimeout(mini,600)};
draw=(...a)=>{asli(...a);jadwal()};
addEventListener('resize',jadwal);addEventListener('hashchange',jadwal);jadwal();
})();

// --- undo / redo editor ---
(()=>{
const MAKS=50,nomor=new WeakMap();let n=0,riwayat=[],pos=0,milik=null,disentuh=false,t;
const id=o=>o?(nomor.get(o)||(nomor.set(o,++n),n)):0;
const potret=()=>({fields:Object.fromEntries(KEEP.map(k=>[k,$(k).value])),deco:$('deco').checked,zoom:$('zoom').value,x:off.x,y:off.y,
 photo:img.photo,foto,logoL:img.logoL,logoR:img.logoR,data:{...logoData}});
const kunci=s=>JSON.stringify([s.fields,s.deco,s.zoom,s.x,s.y,id(s.photo),id(s.logoL),id(s.logoR),s.data]);
const buat=(label,ikon,arah)=>{const b=document.createElement('button');b.type='button';b.className='alt ikon';b.textContent=ikon;b.title=label;b.setAttribute('aria-label',label);b.onclick=()=>pindah(arah);return b};
const mundur=buat('Urungkan (Ctrl+Z)','↶',-1),maju=buat('Ulangi (Ctrl+Y)','↷',1);
$('f').querySelector(':scope>.aksi').prepend(mundur,maju);
const tombol=()=>{mundur.disabled=pos<=0;maju.disabled=pos>=riwayat.length-1};
const catat=()=>{clearTimeout(t);if(!loaded)return;const s=potret();
 // ganti jenjang, atau pemuatan awal sebelum disentuh: jadikan titik awal
 if(milik!==loaded){milik=loaded;disentuh=false}
 if(!disentuh){riwayat=[s];pos=0}
 else if(kunci(s)!==kunci(riwayat[pos])){riwayat=[...riwayat.slice(0,pos+1),s].slice(-MAKS);pos=riwayat.length-1}
 tombol()};
function pindah(arah){
 catat();const s=riwayat[pos+arah];if(!s)return;pos+=arah;
 KEEP.forEach(k=>$(k).value=s.fields[k]);$('deco').checked=s.deco;$('zoom').value=s.zoom;off.x=s.x;off.y=s.y;
 for(const k of['photo','logoL','logoR'])s[k]?img[k]=s[k]:delete img[k];
 delete logoData.logoL;delete logoData.logoR;Object.assign(logoData,s.data);
 foto=s.foto;$('photo').value=$('logoL').value=$('logoR').value='';
 if(foto)ingat();else{clearTimeout(fotoTimer);idb('readwrite',st=>st.delete(loaded)).catch(()=>{})}
 draw();simpan();tombol()}
for(const e of['pointerdown','keydown','wheel','drop'])$('editor').addEventListener(e,()=>{if(!disentuh&&milik===loaded){catat();disentuh=true}},true);
addEventListener('paste',()=>{disentuh=true},true);
addEventListener('keydown',e=>{
 if($('editor').hidden||$('dlg').open||!(e.ctrlKey||e.metaKey)||e.target.matches('textarea,input[type=text]'))return;
 const k=e.key.toLowerCase();if(k!=='z'&&k!=='y')return;e.preventDefault();pindah(k==='y'||e.shiftKey?1:-1)});
const gambar=draw;draw=(...a)=>{gambar(...a);clearTimeout(t);t=setTimeout(catat,400)};
tombol();draw();
})();

// --- satu kali gambar per frame layar ---
(()=>{const gambar=draw;let frame=0;draw=()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;gambar()})}})();

// --- pengaman ---
// foto yang dijatuhkan di luar pratinjau tidak boleh membuat browser meninggalkan aplikasi
addEventListener('dragover',e=>e.preventDefault());
addEventListener('drop',e=>{if(e.defaultPrevented||e.target.type==='file')return;e.preventDefault();if(!$('editor').hidden)setPhoto(e.dataTransfer.files[0])});
// simpan otomatis yang masih tertunda langsung dikirim saat aplikasi ditutup/disembunyikan
document.addEventListener('visibilitychange',()=>{if(document.hidden&&$('msg').textContent==='Menyimpan...')simpan(0)});
// sesi habis: kembali ke halaman masuk
sb?.auth.onAuthStateChange?.(ev=>{if(ev==='SIGNED_OUT'&&me)hapusFoto().then(()=>location.reload())});
