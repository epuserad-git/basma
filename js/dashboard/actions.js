// --- aksi ---
function edit(k){const f=$('kform');f.reset();
 for(const n of['id','jenjang_id','tanggal','judul','platform','status','caption'])f.elements[n].value=k[n]??f.elements[n].value;
 f.elements.id.value=k.id||'';$('kdel').hidden=$('kdesign').hidden=!k.id;$('dlg').showModal()}
$('view').onclick=async e=>{
 const wr=e.target.closest('[data-warna]');
 if(wr){const i=wr.form.elements.warna;i.value=wr.dataset.warna;i.dispatchEvent(new Event('input',{bubbles:true}));return}
 const gs=e.target.closest('[data-geser]');
 if(gs){const urut=[...J],i=urut.findIndex(j=>j.id===gs.form.dataset.j),n=i+ +gs.dataset.geser;if(n<0||n>=urut.length)return;
  [urut[i],urut[n]]=[urut[n],urut[i]];$('view').querySelectorAll('[data-geser]').forEach(b=>b.disabled=true);
  for(const[k,j]of urut.entries())if(j.urutan!==k+1&&!await put('jenjang',{...j,urutan:k+1}))break;
  J.sort((p,q)=>p.urutan-q.urutan);route();return}
 const hj=e.target.closest('[data-deljenjang]');
 if(hj){const j=J.find(x=>x.id===hj.form.dataset.j),n=K.filter(k=>k.jenjang_id===j.id).length;
  const ketik=prompt(`Menghapus “${j.nama}” juga menghapus ${n} konten, template, dan akses akun editornya. Tidak bisa dibatalkan.\n\nKetik nama jenjang untuk melanjutkan:`);
  if(ketik===null)return;if(ketik.trim()!==j.nama.trim())return toast('Nama tidak cocok, jenjang tidak dihapus.');
  if(await del(j.id,'jenjang')){route();toast('Jenjang dihapus.')}return}
 const nw=e.target.closest('[data-new]');
 if(nw)return edit({jenjang_id:nw.dataset.new,tanggal:iso(new Date()),platform:'Instagram',status:'Ide'});
 const mm=e.target.closest('[data-momen]'),dm=e.target.closest('[data-delm]');
 if(mm){const x=M.find(m=>m.id===mm.dataset.momen);return edit({jenjang_id:cur.id,tanggal:x.tanggal,judul:x.nama,platform:'Instagram',status:'Ide'})}
 if(dm){if(confirm('Hapus momen ini untuk semua jenjang?')&&await del(dm.dataset.delm,'momen'))route();return}
 const ed=e.target.closest('[data-edit]'),add=e.target.closest('[data-add]'),mo=e.target.closest('[data-month]');
 if(ed)edit(K.find(k=>k.id===ed.dataset.edit));
 else if(add)edit({jenjang_id:cur.id,tanggal:add.dataset.add,platform:'Instagram',status:'Ide'});
 else if(mo){month=new Date(month.getFullYear(),month.getMonth()+ +mo.dataset.month,1);route()}};
const formRow=()=>{const r=Object.fromEntries(new FormData($('kform')));r.id=r.id||crypto.randomUUID();r.judul=r.judul.trim();return r};
$('kform').onsubmit=async e=>{e.preventDefault();const r=formRow();if(!r.judul)return toast('Judul tidak boleh kosong.');if(await put('konten',r)){$('dlg').close();route();toast('Konten tersimpan.')}};
$('kcancel').onclick=()=>$('dlg').close();
$('kdel').onclick=async()=>{if(confirm('Hapus konten ini?')&&await del($('kform').elements.id.value)){$('dlg').close();route()}};
$('kdesign').onclick=async()=>{if(!$('kform').reportValidity())return;const r=formRow();if(!await put('konten',r))return;const j=J.find(x=>x.id===r.jenjang_id);$('dlg').close();loaded=null;
 location.hash=`#j/${j.id}/template`;route();const w=r.judul.split(' '),h=Math.ceil(w.length/3);$('t1').value=w.slice(0,h).join(' ');$('t2').value=w.slice(h).join(' ');draw();simpan()};
let sibuk=false;
$('view').addEventListener('submit',async e=>{e.preventDefault();const f=e.target;if(sibuk)return;sibuk=true;try{
 if(f.className==='mform'){if(await put('momen',{id:crypto.randomUUID(),tanggal:f.elements.tanggal.value,nama:f.elements.nama.value.trim()})){route();toast('Momen tersimpan.')}return}
 const old=J.find(j=>j.id===f.dataset.j),baru=f.elements.nama.value.trim().toLowerCase();
 if(J.some(j=>j!==old&&j.nama.trim().toLowerCase()===baru))return toast('Nama jenjang sudah dipakai.');
 const row={...(old||{id:crypto.randomUUID(),urutan:Math.max(0,...J.map(j=>j.urutan))+1,template:{}}),nama:f.elements.nama.value.trim(),warna:f.elements.warna.value};
 if(row.nama&&await put('jenjang',row)){loaded=null;route();toast('Jenjang tersimpan.')}}finally{sibuk=false}});
$('view').addEventListener('input',e=>{const f=e.target.closest('.jkartu');if(!f)return;
 const w=f.elements.warna.value,j=J.find(x=>x.id===f.dataset.j);f.style.setProperty('--c',w);
 f.querySelectorAll('[data-warna]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.warna===w));
 if(j)f.querySelector('.utamakan').disabled=f.elements.nama.value.trim()===j.nama&&w===color(j.warna).toLowerCase()});
$('burger').onclick=()=>$('side').classList.toggle('open');
