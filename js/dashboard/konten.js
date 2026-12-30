// --- modal konten ---
(()=>{
const d=$('dlg'),f=$('kform'),el=f.elements;
const BATAS={Instagram:2200,TikTok:4000,YouTube:5000};
let awal='';
const isi=()=>JSON.stringify([...new FormData(f)]);
const kotor=()=>isi()!==awal;
const tutup=()=>{if(!kotor()||confirm('Perubahan belum disimpan. Tutup saja?'))d.close()};

function segarkan(){
 d.style.setProperty('--c',color(J.find(x=>x.id===el.jenjang_id.value)?.warna));
 const t=el.tanggal.value,c=el.caption.value,batas=BATAS[el.platform.value],tagar=(c.match(/#[\p{L}\p{N}_]+/gu)||[]).length;
 $('kn-judul').textContent=el.judul.value.length+'/120';
 $('kn-cap').textContent=`${c.length}${batas?'/'+batas:''} karakter, ${tagar} tagar`;
 $('kn-cap').classList.toggle('telat',!!batas&&c.length>batas);
 $('ksalin').disabled=!c;
 const momen=M.filter(x=>x.tanggal===t).map(x=>'Momen: '+x.nama);
 const lain=K.filter(k=>k.tanggal===t&&k.id!==el.id.value&&k.jenjang_id===el.jenjang_id.value);
 const info=t?[nice(t),...momen,lain.length?`Sudah ada ${lain.length} konten: ${lain.map(k=>k.judul).join(', ')}`:'Belum ada konten lain di tanggal ini']:[];
 if(t&&t<iso(new Date())&&el.status.value!=='Terbit')info.push('Tanggal sudah lewat');
 $('kinfo').textContent=info.join('. ');
}
const mode=()=>{const ada=!!el.id.value;$('kjudul').textContent=ada?'Edit konten':'Konten baru';$('kdel').hidden=$('kdup').hidden=!ada;$('klagi').hidden=ada};

window.edit=k=>{
 f.reset();
 el.jenjang_id.innerHTML=J.map(j=>`<option value="${esc(j.id)}">${esc(j.nama)}</option>`).join('');
 $('kjenjang').hidden=J.length<2;
 for(const n of['jenjang_id','tanggal','judul','platform','status','caption'])if(k[n]!=null)el[n].value=k[n];
 el.id.value=k.id||'';
 mode();segarkan();awal=isi();
 if(!d.open)d.showModal();
 f.querySelector('.kisi').scrollTop=0;
 if(!k.id&&matchMedia('(pointer:fine)').matches)el.judul.focus();
};

f.addEventListener('input',segarkan);
f.addEventListener('click',e=>{
 const b=e.target.closest('[data-hari]');if(!b)return;
 const t=new Date();t.setDate(t.getDate()+ +b.dataset.hari);el.tanggal.value=iso(t);segarkan();
});
f.onsubmit=async e=>{
 e.preventDefault();const lagi=e.submitter?.id==='klagi',r=formRow();
 if(!r.judul)return toast('Judul tidak boleh kosong.');
 if(!await put('konten',r))return;
 route();toast('Konten tersimpan.');
 if(lagi)edit({jenjang_id:r.jenjang_id,tanggal:r.tanggal,platform:r.platform});else d.close();
};
f.addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();f.requestSubmit($('ksimpan'))}});
$('ktutup').onclick=tutup;
d.addEventListener('cancel',e=>{e.preventDefault();tutup()});
d.addEventListener('pointerdown',e=>{if(e.target===d)tutup()});
$('kdel').onclick=async()=>{if(confirm('Hapus konten ini?')&&await del(el.id.value)){d.close();route()}};
$('kdup').onclick=()=>{
 el.id.value='';el.judul.value=(el.judul.value.slice(0,108)+' (salinan)');el.status.value='Ide';
 awal='';mode();segarkan();el.judul.focus();toast('Salinan dibuat. Atur lalu simpan.');
};
$('ksalin').onclick=async()=>{
 try{await navigator.clipboard.writeText(el.caption.value);$('ksalin').textContent='Tersalin'}
 catch{el.caption.select();$('ksalin').textContent='Tekan Ctrl+C'}
 setTimeout(()=>$('ksalin').textContent='Salin',2000);
};
})();
