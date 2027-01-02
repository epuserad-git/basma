// --- template per jenjang ---
let loaded=null;
// editor disembunyikan sampai template tiba, supaya isian jenjang lain tidak tersimpan ke sini
async function bukaTemplate(j){
 if(j.template)return useTemplate(j);
 loaded=null;$('editor').hidden=true;
 if(await ambilTemplate([j])&&cur?.id===j.id&&location.hash.endsWith('/template'))route()}
function useTemplate(j){
 if(loaded===j.id)return;loaded=j.id;
 const t=j.template||{},f={...DEFAULT.fields,...t.fields};
 KEEP.forEach(k=>$(k).value=f[k]);$('deco').checked=t.deco??true;['font','col','lay','al'].forEach(k=>{if(!$(k).value)$(k).value=DEFAULT.fields[k]});
 $('f').querySelectorAll('input[type=file]').forEach(i=>i.value='');$('zoom').value=1;off.x=off.y=0;
 delete img.photo;delete img.logoR;basma=brandImg(brandFor(j.nama));img.logoL=basma;delete logoData.logoL;delete logoData.logoR;
 ['logoL','logoR'].forEach(id=>{const src=t[id];if(typeof src!=='string'||!src.startsWith('data:image/'))return;
  logoData[id]=src;const i=new Image();i.onload=()=>{if(loaded!==j.id||logoData[id]!==src)return;img[id]=i;draw()};i.src=src});
 $('msg').textContent='';muat(j.id);document.fonts.load(`100px "${$('font').value}"`).then(draw,draw);muatHuruf();draw()}

// pengaturan tersimpan otomatis per jenjang
const tunda={};let antre=Promise.resolve();
function simpan(jeda=2000){
 const id=loaded;if(!id||!me)return;
 const fields={};KEEP.forEach(k=>fields[k]=$(k).value);
 const template={fields,deco:$('deco').checked,...logoData};
 clearTimeout(tunda[id]);$('msg').textContent='Menyimpan...';
 tunda[id]=setTimeout(()=>{antre=antre.then(async()=>{const j=J.find(x=>x.id===id);if(!j)return;
  const ok=await putTemplate(id,template);
  $('msg').textContent=ok?'Pengaturan tersimpan.':'Belum tersimpan. Cek koneksi, lalu tekan Simpan sekarang.'}).catch(()=>{$('msg').textContent='Belum tersimpan. Cek koneksi, lalu tekan Simpan sekarang.'})},jeda)}
$('f').addEventListener('input',e=>{if(e.target.type!=='file'&&e.target.id!=='zoom')simpan()});
$('push').onclick=()=>simpan(0);
$('logoasal').onclick=()=>{delete logoData.logoL;delete logoData.logoR;delete img.logoR;img.logoL=basma;$('logoL').value=$('logoR').value='';draw();simpan()};
