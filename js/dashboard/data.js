// ===== Dashboard =====
const URL_=SUPABASE_URL,KEY=SUPABASE_KEY,STATUS=['Ide','Desain','Siap','Terbit'];
const sb=window.supabase?window.supabase.createClient(URL_,KEY):null;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const color=c=>/^#[0-9a-f]{6}$/i.test(c)?c:'#5c0f22';
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const nice=s=>new Date(s+'T00:00').toLocaleDateString('id-ID',{weekday:'short',day:'numeric',month:'short',year:'numeric'});
let me=null,J=[],K=[],M=[],cur=null,month=new Date(new Date().getFullYear(),new Date().getMonth(),1);
const DEFAULT={fields:Object.fromEntries(KEEP.map(k=>[k,$(k).value])),deco:true};
const toast=m=>{$('toast').textContent=m;clearTimeout(toast.t);toast.t=setTimeout(()=>$('toast').textContent='',5000)};
const fail=e=>{if(e)toast('Gagal: '+e.message);return !!e};

// --- data: Supabase ---
// template berisi logo (base64), jadi tidak ikut dimuat di awal: diambil saat dibutuhkan
const KOLOM={jenjang:'id,nama,urutan,warna'};
async function ambilTemplate(daftar){
 const ids=daftar.filter(j=>!j.template).map(j=>j.id);if(!ids.length)return true;
 const{data,error}=await sb.from('jenjang').select('id,template').in('id',ids);if(fail(error))return false;
 data.forEach(r=>{const j=J.find(x=>x.id===r.id);if(j&&!j.template)j.template=r.template||{}});
 return daftar.every(j=>J.find(x=>x.id===j.id)?.template)}
const urutKunci=v=>JSON.stringify(v,(k,o)=>o&&typeof o==='object'&&!Array.isArray(o)?Object.fromEntries(Object.entries(o).sort()):o);
// hanya kirim kolom template, dan server cukup membalas id
async function putTemplate(id,template){
 const j=J.find(x=>x.id===id);if(!j)return false;if(urutKunci(j.template)===urutKunci(template))return true;
 const{data,error}=await sb.from('jenjang').update({template}).eq('id',id).select('id');if(fail(error))return false;
 if(!data.length){toast('Tidak ada izin menyimpan.');return false}
 j.template=template;return true}
async function all(table,order){let out=[];for(let i=0;;i+=1000){const{data,error}=await sb.from(table).select(KOLOM[table]||'*').order(order).order('id').range(i,i+999);if(error)throw error;out=out.concat(data);if(data.length<1000)return out}}
let tulis=0;
async function load(){
 let awal,j,k,m;
 // ulangi kalau ada penyimpanan selagi memuat, agar hasil lama tidak menimpanya
 do{awal=tulis;[j,k,m]=await Promise.all([all('jenjang','urutan'),all('konten','tanggal'),all('momen','tanggal').catch(()=>null)])}while(awal!==tulis);
 J=j.map(x=>({...x,template:J.find(y=>y.id===x.id)?.template}));K=k;M=m||[];
 if(!m)toast('Tabel momen belum ada. Jalankan momen.sql.')}
async function put(table,row){
 const list={jenjang:J,konten:K,momen:M}[table],i=list.findIndex(x=>x.id===row.id);
 if(table==='jenjang'){const{template,...sisa}=row;row=sisa}
 const{data,error}=await sb.from(table).upsert(row).select(KOLOM[table]||'*').single();if(fail(error))return false;
 i<0?list.push(data):list[i]={...list[i],...data};tulis++;simpanData();return true}
async function del(id,table='konten'){
 const{data,error}=await sb.from(table).delete().eq('id',id).select();if(fail(error))return false;if(!data.length){toast('Tidak ada izin menghapus.');return false}
 if(table==='momen')M=M.filter(x=>x.id!==id);else if(table==='jenjang'){J=J.filter(x=>x.id!==id);K=K.filter(x=>x.jenjang_id!==id)}else K=K.filter(x=>x.id!==id);tulis++;simpanData();return true}
