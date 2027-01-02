// --- masuk / keluar ---
// salinan data di browser ini, supaya dashboard langsung tampil saat dibuka lagi
const CKEY='basma-data';
const buangData=()=>{try{localStorage.removeItem(CKEY)}catch{}};
function simpanData(){if(!me)return;
 try{localStorage.setItem(CKEY,JSON.stringify({uid:me.uid,role:me.role,J:J.map(({template,...j})=>j),K,M}))}catch{buangData()}}
function tampil(){$('boot').hidden=true;$('gate').hidden=true;$('app').hidden=false;loaded=null;route()}
const baca=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
function tampilSalinan(uid){const c=baca(CKEY);if(!uid||c?.uid!==uid)return false;
 if(!me){me={uid,role:c.role};J=c.J;K=c.K;M=c.M;tampil()}return true}
// tampilkan salinan tanpa menunggu server: memperbarui token yang kedaluwarsa bisa makan beberapa detik
if(sb)document.addEventListener('DOMContentLoaded',()=>tampilSalinan(baca(KUNCI_SESI)?.user?.id));
async function enter(user){
 const cepat=tampilSalinan(user.id);
 try{
  const[{data,error}]=await Promise.all([sb.from('anggota').select('role').eq('user_id',user.id).maybeSingle(),load()]);if(error)throw error;
  if(!data){me=null;buangData();$('lmsg').textContent='Akun ini belum didaftarkan sebagai anggota.';await sb.auth.signOut();if(cepat)location.reload();return}
  me={uid:user.id,role:data.role};simpanData()
 }catch(e){if(cepat){toast('Data belum diperbarui: '+e.message);return}
  me=null;$('lmsg').textContent='Gagal memuat: '+e.message+'. Pastikan supabase.sql sudah dijalankan.';return}
 if(!cepat)return tampil();
 // jangan gambar ulang kalau pengguna sedang mengisi formulir di halaman
 if(!$('view').contains(document.activeElement)||!document.activeElement.matches('input'))route()}
$('login').onsubmit=async e=>{e.preventDefault();if(!sb){$('lmsg').textContent='Supabase tidak termuat. Periksa internet.';return}
 $('lmsg').textContent='Memproses...';const{data,error}=await sb.auth.signInWithPassword({email:$('email').value.trim(),password:$('pass').value});
 if(error){$('lmsg').textContent='Gagal masuk: '+error.message;return}$('pass').value='';$('lmsg').textContent='';enter(data.user)};
const hapusFoto=()=>{buangData();me=null;clearTimeout(fotoTimer);foto=null;return idb('readwrite',s=>s.clear()).catch(()=>{})};
// signOut() membiarkan sesi tetap tersimpan kalau server tidak terjangkau, jadi hapus sendiri
const KUNCI_SESI='sb-'+new URL(SUPABASE_URL).hostname.split('.')[0]+'-auth-token';
const buangSesi=()=>localStorage.removeItem(KUNCI_SESI);
$('logout').onclick=async()=>{await hapusFoto();
 try{const{error}=await sb.auth.signOut();if(error)buangSesi()}catch{buangSesi()}
 location.hash='';location.reload()};
// tampilkan login hanya setelah pasti tidak ada sesi
function showGate(){$('boot').hidden=true;$('gate').hidden=!!me}
(sb?sb.auth.getSession().then(({data})=>data.session&&enter(data.session.user)):Promise.resolve()).then(showGate,showGate);
