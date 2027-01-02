// --- masuk / keluar ---
async function enter(user){
 try{
  const{data,error}=await sb.from('anggota').select('role').eq('user_id',user.id).maybeSingle();if(error)throw error;
   if(!data){$('lmsg').textContent='Akun ini belum didaftarkan sebagai anggota.';await sb.auth.signOut();return}me=data;
  await load()
 }catch(e){me=null;$('lmsg').textContent='Gagal memuat: '+e.message+'. Pastikan supabase.sql sudah dijalankan.';return}
 $('boot').hidden=true;$('gate').hidden=true;$('app').hidden=false;loaded=null;route()}
$('login').onsubmit=async e=>{e.preventDefault();if(!sb){$('lmsg').textContent='Supabase tidak termuat. Periksa internet.';return}
 $('lmsg').textContent='Memproses...';const{data,error}=await sb.auth.signInWithPassword({email:$('email').value.trim(),password:$('pass').value});
 if(error){$('lmsg').textContent='Gagal masuk: '+error.message;return}$('pass').value='';$('lmsg').textContent='';enter(data.user)};
const hapusFoto=()=>{clearTimeout(fotoTimer);foto=null;return idb('readwrite',s=>s.clear()).catch(()=>{})};
// signOut() membiarkan sesi tetap tersimpan kalau server tidak terjangkau, jadi hapus sendiri
const buangSesi=()=>localStorage.removeItem('sb-'+new URL(SUPABASE_URL).hostname.split('.')[0]+'-auth-token');
$('logout').onclick=async()=>{await hapusFoto();
 try{const{error}=await sb.auth.signOut();if(error)buangSesi()}catch{buangSesi()}
 location.hash='';location.reload()};
// tampilkan login hanya setelah pasti tidak ada sesi
function showGate(){$('boot').hidden=true;$('gate').hidden=!!me}
(sb?sb.auth.getSession().then(({data})=>data.session&&enter(data.session.user)):Promise.resolve()).then(showGate,showGate);
