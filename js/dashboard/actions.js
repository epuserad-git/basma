// --- aksi ---
function edit(k){const f=$('kform');f.reset();
 for(const n of['id','jenjang_id','tanggal','judul','platform','status','caption'])f.elements[n].value=k[n]??f.elements[n].value;
 f.elements.id.value=k.id||'';$('kdel').hidden=$('kdesign').hidden=!k.id;$('dlg').showModal()}
$('view').onclick=async e=>{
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
$('kform').onsubmit=async e=>{e.preventDefault();if(await put('konten',formRow())){$('dlg').close();route();toast('Konten tersimpan.')}};
$('kcancel').onclick=()=>$('dlg').close();
$('kdel').onclick=async()=>{if(confirm('Hapus konten ini?')&&await del($('kform').elements.id.value)){$('dlg').close();route()}};
$('kdesign').onclick=()=>{const r=formRow(),j=J.find(x=>x.id===r.jenjang_id);$('dlg').close();loaded=null;
 location.hash=`#j/${j.id}/template`;route();const w=r.judul.split(' '),h=Math.ceil(w.length/3);$('t1').value=w.slice(0,h).join(' ');$('t2').value=w.slice(h).join(' ');draw()};
$('view').addEventListener('submit',async e=>{e.preventDefault();const f=e.target;
 if(f.className==='mform'){if(await put('momen',{id:crypto.randomUUID(),tanggal:f.elements.tanggal.value,nama:f.elements.nama.value.trim()})){route();toast('Momen tersimpan.')}return}
 const old=J.find(j=>j.id===f.dataset.j);
 const row={...(old||{id:crypto.randomUUID(),urutan:J.length+1,template:{}}),nama:f.elements.nama.value.trim(),warna:f.elements.warna.value};
 if(row.nama&&await put('jenjang',row)){loaded=null;route();toast('Jenjang tersimpan.')}});
$('burger').onclick=()=>$('side').classList.toggle('open');
