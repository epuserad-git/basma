$('f').addEventListener('input',e=>{const t=e.target;
 if(t.id==='font'&&!+t.value)document.fonts.load(`100px "${t.value}"`).then(draw);
 if(t.type==='file'){const file=t.files[0];if(!file)return;if(t.id==='photo'){setPhoto(file);return}const i=new Image(),u=URL.createObjectURL(file),untuk=loaded;
  i.onload=()=>{if(loaded!==untuk)return;img[t.id]=i;if(t.id!=='photo'){logoData[t.id]=shrink(i);simpan()}if(t.id==='photo'){off.x=off.y=0;$('zoom').value=1}$('msg').textContent='';draw()};
  i.onerror=()=>{$('msg').textContent='Gambar tidak bisa dibuka. Gunakan JPG atau PNG.'};i.src=u;return}
  save();draw()});
// foto disimpan di browser ini (IndexedDB) supaya tidak hilang saat refresh
let foto=null,fotoTimer;
const idb=(mode,fn)=>new Promise((ok,no)=>{const o=indexedDB.open('basma-foto',1);o.onupgradeneeded=()=>o.result.createObjectStore('foto');o.onerror=()=>no(o.error);
 o.onsuccess=()=>{const db=o.result,tx=db.transaction('foto',mode),r=fn(tx.objectStore('foto'));tx.oncomplete=()=>{db.close();ok(r.result)};tx.onabort=tx.onerror=()=>{db.close();no(tx.error)}}});
function ingat(){clearTimeout(fotoTimer);if(!foto||!loaded)return;const id=loaded,data={file:foto,zoom:$('zoom').value,x:off.x,y:off.y};
 fotoTimer=setTimeout(()=>idb('readwrite',s=>s.put(data,id)).catch(()=>{$('msg').textContent='Foto tidak bisa disimpan di browser ini.'}),300)}
function muat(id){foto=null;clearTimeout(fotoTimer);idb('readonly',s=>s.get(id)).then(d=>{if(!d||loaded!==id||foto)return;const i=new Image();
 i.onload=()=>{if(loaded!==id||foto)return;foto=d.file;img.photo=i;$('zoom').value=d.zoom;off.x=d.x;off.y=d.y;draw()};i.src=URL.createObjectURL(d.file)}).catch(()=>{})}
function setPhoto(file){if(!file||!file.type.startsWith('image/'))return;const i=new Image();
 const id=loaded;i.onload=()=>{if(loaded!==id)return;foto=file;img.photo=i;off.x=off.y=0;$('zoom').value=1;$('msg').textContent='';draw();ingat()};i.onerror=()=>{$('msg').textContent='Gambar tidak bisa dibuka. Gunakan JPG atau PNG.'};i.src=URL.createObjectURL(file)}
const pv=c.parentElement;pv.ondragover=e=>e.preventDefault();pv.ondrop=e=>{e.preventDefault();setPhoto(e.dataTransfer.files[0])};
addEventListener('paste',e=>{const f=e.clipboardData.files[0];if(f&&!$('editor').hidden)setPhoto(f)});
c.addEventListener('wheel',e=>{if(!img.photo)return;e.preventDefault();$('zoom').value=+$('zoom').value-e.deltaY*.001;draw();ingat()},{passive:false});
$('center').onclick=()=>{off.x=off.y=0;$('zoom').value=1;draw();ingat()};
$('zoom').addEventListener('change',ingat);
$('hapus').onclick=()=>{clearTimeout(fotoTimer);foto=null;delete img.photo;$('photo').value='';draw();idb('readwrite',s=>s.delete(loaded)).catch(()=>{})};
$('reset').onclick=()=>{if(!confirm('Atur ulang teks dan gaya jenjang ini ke awal? Logo unggahan tetap.'))return;KEEP.forEach(k=>{if(k!=='size')$(k).value=DEFAULT.fields[k]});$('deco').checked=true;draw();$('msg').textContent='Teks dan gaya kembali ke awal.';simpan();void ''};
const blobOf=type=>new Promise(r=>c.toBlob(r,type,.92));
const nama=ext=>(($('t1').value+' '+$('t2').value).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'desain')+'.'+ext;
async function unduh(type,ext){if(!img.photo){$('msg').textContent='Pilih foto dulu.';return}
 const blob=await blobOf(type);if(!blob){$('msg').textContent='Gambar belum tersimpan. Coba lagi.';return}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=nama(ext);document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000);$('msg').textContent='Gambar diunduh.'}
$('jpg').onclick=()=>unduh('image/jpeg','jpg');
$('copy').onclick=async()=>{if(!img.photo){$('msg').textContent='Pilih foto dulu.';return}
 try{await navigator.clipboard.write([new ClipboardItem({'image/png':blobOf('image/png')})]);$('msg').textContent='Gambar disalin.'}catch(e){$('msg').textContent='Browser menolak menyalin. Pakai Unduh PNG.'}};
if(navigator.canShare&&navigator.canShare({files:[new File([''],'a.png',{type:'image/png'})]})){$('share').hidden=false;
 $('share').onclick=async()=>{if(!img.photo){$('msg').textContent='Pilih foto dulu.';return}
  try{await navigator.share({files:[new File([await blobOf('image/png')],nama('png'),{type:'image/png'})]})}catch(e){}}}
$('f').addEventListener('submit',e=>e.preventDefault());
const jari=new Map();let jarak=0;
const rentang=()=>{const[a,b]=[...jari.values()];return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)};
c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);jari.set(e.pointerId,e);jarak=jari.size===2?rentang():0};
c.onpointermove=e=>{const lama=jari.get(e.pointerId);if(!lama||!img.photo)return;jari.set(e.pointerId,e);
 if(jari.size===2){const d=rentang();if(jarak)$('zoom').value=$('zoom').value*d/jarak;jarak=d}
 else{const b=c.getBoundingClientRect(),k=1/Math.min(b.width/1080,b.height/c.height);off.x+=(e.clientX-lama.clientX)*k;off.y+=(e.clientY-lama.clientY)*k}draw()};
c.onpointerup=c.onpointercancel=e=>{if(jari.delete(e.pointerId))ingat();jarak=0};
$('dl').onclick=()=>unduh('image/png','png');
draw();

function shrink(i){const k=Math.min(1,600/Math.max(i.width,i.height)),v=document.createElement('canvas');v.width=Math.round(i.width*k);v.height=Math.round(i.height*k);v.getContext('2d').drawImage(i,0,0,v.width,v.height);return v.toDataURL('image/webp',.9)}
const muatHuruf=()=>Promise.all(['100px "Caveat Brush"','300 100px "Hanken Grotesk"','500 30px "Hanken Grotesk"','800 30px "Hanken Grotesk"','400 30px "Hanken Grotesk"'].map(f=>document.fonts.load(f))).then(draw,draw);
