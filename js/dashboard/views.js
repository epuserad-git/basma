// --- tampilan ---
const item=(k,showJ)=>{const j=J.find(x=>x.id===k.jenjang_id)||{};return`<button class="item" data-edit="${esc(k.id)}" style="--c:${color(j.warna)}"><span><b>${esc(k.judul)}</b><small>${nice(k.tanggal)} · ${esc(k.platform)}${showJ?' · '+esc(j.nama):''}</small></span><em data-s="${esc(k.status)}">${esc(k.status)}</em></button>`};
function home(){
 const hari=new Date(),now=iso(hari),m=now.slice(0,7),urut=(a,b)=>a.tanggal.localeCompare(b.tanggal);
 const open=K.filter(k=>k.status!=='Terbit').sort(urut),late=open.filter(k=>k.tanggal<now),next=open.filter(k=>k.tanggal>=now).slice(0,10),soon=M.filter(x=>x.tanggal>=now).sort(urut).slice(0,6);
 const week=[0,1,2,3,4,5,6].map(i=>{const d=new Date(hari.getFullYear(),hari.getMonth(),hari.getDate()+i),t=iso(d),a=K.filter(k=>k.tanggal===t);
  return`<div class="hr${i?'':' kini'}"><b>${d.toLocaleDateString('id-ID',{weekday:'short'})} <strong>${d.getDate()}</strong></b>${M.filter(x=>x.tanggal===t).map(x=>`<span class="hari">${esc(x.nama)}</span>`).join('')}${a.map(k=>`<button class="chip" data-edit="${esc(k.id)}" style="--c:${color((J.find(j=>j.id===k.jenjang_id)||{}).warna)}">${esc(k.judul)}</button>`).join('')}${a.length?'':'<small>Kosong</small>'}</div>`}).join('');
 const cards=J.map(j=>{const a=K.filter(k=>k.jenjang_id===j.id&&k.tanggal.startsWith(m)),n=s=>a.filter(k=>k.status===s).length;
  return`<div class="card" style="--c:${color(j.warna)}"><h3><a href="#j/${esc(j.id)}/kalender">${esc(j.nama)}</a></h3><strong>${a.length}</strong> konten bulan ini
  <div class="alur" aria-hidden="true">${STATUS.map(s=>n(s)?`<i data-s="${s}" style="flex:${n(s)}"></i>`:'').join('')}</div><small>${STATUS.map(s=>`<span>${s} ${n(s)}</span>`).join('')}</small>
  <div class="cepat"><button data-new="${esc(j.id)}">+ Konten</button><a href="#j/${esc(j.id)}/template">Buat desain</a></div></div>`}).join('');
 return`<div class="cards">${cards}</div><section class="kotak"><h3>7 hari ke depan</h3><div class="minggu">${week}</div></section>
 <div class="split"><div class="utama">${late.length?`<section class="kotak"><h3 class="telat">Lewat jadwal, belum terbit (${late.length})</h3>${late.map(k=>item(k,1)).join('')}</section>`:''}
 <section class="kotak"><h3>Jadwal terdekat</h3>${next.map(k=>item(k,1)).join('')||'<p class="empty">Belum ada jadwal. Tekan “+ Konten” pada kartu jenjang untuk mulai.</p>'}</section></div>
 <aside class="samping"><section><h3>Momen penting</h3>${soon.map(x=>`<div class="momen"><span><b>${esc(x.nama)}</b><small>${nice(x.tanggal)}</small></span></div>`).join('')||'<p>Belum ada momen mendatang. Tambahkan lewat kalender jenjang.</p>'}</section></aside></div>`}
function calendar(j){
 const y=month.getFullYear(),m=month.getMonth(),n=new Date(y,m+1,0).getDate(),lead=(month.getDay()+6)%7,list=K.filter(k=>k.jenjang_id===j.id&&k.tanggal.startsWith(iso(month).slice(0,7))).sort((a,b)=>a.tanggal.localeCompare(b.tanggal));
 let cells=['Sen','Sel','Rab','Kam','Jum','Sab','Min'].map(d=>`<i>${d}</i>`).join('')+'<span></span>'.repeat(lead);
 for(let d=1;d<=n;d++){const t=iso(new Date(y,m,d)),a=list.filter(k=>k.tanggal===t),h=M.filter(x=>x.tanggal===t);
  cells+=`<button class="day${t===iso(new Date())?' today':''}" data-add="${t}" aria-label="${nice(t)}, ${a.length} konten">${d}${h.map(x=>`<span class="hari">${esc(x.nama)}</span>`).join('')}${a.map(k=>`<span data-edit="${esc(k.id)}">${esc(k.judul)}</span>`).join('')}</button>`}
 return`<div class="split"><div class="utama"><div class="bar"><button data-month="-1" aria-label="Bulan sebelumnya">‹</button><h3>${month.toLocaleDateString('id-ID',{month:'long',year:'numeric'})}</h3><button data-month="1" aria-label="Bulan berikutnya">›</button><button data-add="${iso(month).slice(0,7)===iso(new Date()).slice(0,7)?iso(new Date()):iso(month)}">+ Konten</button></div>
 <div class="cal">${cells}</div>${list.map(k=>item(k)).join('')||'<p class="empty">Belum ada konten bulan ini. Klik tanggal untuk menambah.</p>'}</div>${panel(j,list)}</div>`}
function panel(j,list){
 const now=iso(new Date()),mine=K.filter(k=>k.jenjang_id===j.id&&k.status!=='Terbit').sort((a,b)=>a.tanggal.localeCompare(b.tanggal));
 const late=mine.filter(k=>k.tanggal<now).length,next=mine.filter(k=>k.tanggal>=now).slice(0,5),soon=M.filter(x=>x.tanggal>=now).sort((a,b)=>a.tanggal.localeCompare(b.tanggal)).slice(0,6),admin=me.role==='admin';
 return`<aside class="samping">
 <section><h3>Ringkasan bulan</h3><div class="stat">${STATUS.map(t=>`<div><strong>${list.filter(k=>k.status===t).length}</strong>${t}</div>`).join('')}</div></section>
 <section><h3>Konten terdekat</h3>${late?`<p class="telat">${late} konten lewat jadwal, belum terbit</p>`:''}${next.map(k=>item(k)).join('')||'<p>Belum ada jadwal.</p>'}</section>
 <section><h3>Momen penting</h3>${soon.map(x=>`<div class="momen"><span><b>${esc(x.nama)}</b><small>${nice(x.tanggal)}</small></span><button data-momen="${esc(x.id)}" aria-label="Jadikan konten: ${esc(x.nama)}">+ Konten</button>${admin?`<button class="alt" data-delm="${esc(x.id)}" aria-label="Hapus momen ${esc(x.nama)}">×</button>`:''}</div>`).join('')||'<p>Belum ada momen mendatang.</p>'}
 ${admin?`<details><summary>Tambah momen</summary><form class="mform"><input type="date" name="tanggal" aria-label="Tanggal" required><input type="text" name="nama" placeholder="Nama momen / agenda" required maxlength="80"><button>Simpan</button></form></details>`:''}</section></aside>`}
const WARNA=['#5c0f22','#7e2a3c','#ac571c','#cd9e0b','#2f6b45','#1d4e79','#5a3d7a'];
function manage(){
 const now=iso(new Date());
 const kartu=(j,i)=>{const baru=!j.id,a=K.filter(k=>k.jenjang_id===j.id),open=a.filter(k=>k.status!=='Terbit'),telat=open.filter(k=>k.tanggal<now).length,own=j.template?.logoL;
  const logo=typeof own==='string'&&own.startsWith('data:image/')?own:`assets/logo-${brandFor(j.nama)}.png`;
  return`<form class="jkartu${baru?' baru':''}" data-j="${esc(j.id)}" style="--c:${color(j.warna)}">
  ${baru?'<h3>Tambah jenjang</h3>':`<img alt="" src="${esc(logo)}"><p>${a.length} konten, ${open.length} belum terbit${telat?`, <b class="telat">${telat} lewat jadwal</b>`:''}</p>`}
  <label>Nama<input type="text" name="nama" value="${esc(j.nama)}" placeholder="mis. SMA" required maxlength="40"></label>
  <div class="warna">${WARNA.map(w=>`<button type="button" data-warna="${w}" style="background:${w}" aria-label="Warna ${w}" aria-pressed="${w===color(j.warna).toLowerCase()}"></button>`).join('')}<input type="color" name="warna" value="${color(j.warna)}" aria-label="Warna lain" title="Warna lain"></div>
  <button class="utamakan"${baru?'':' disabled'}>${baru?'Tambah jenjang':'Simpan perubahan'}</button>
  ${baru?'':`<div class="alat"><button type="button" class="alt" data-geser="-1" aria-label="Naikkan urutan ${esc(j.nama)}"${i?'':' disabled'}>←</button><button type="button" class="alt" data-geser="1" aria-label="Turunkan urutan ${esc(j.nama)}"${i<J.length-1?'':' disabled'}>→</button><a href="#j/${esc(j.id)}/kalender">Kalender</a><a href="#j/${esc(j.id)}/template">Template</a></div><button type="button" class="hapus" data-deljenjang>Hapus jenjang</button>`}</form>`};
 return`<p class="empty">Atur nama, warna, dan urutan jenjang. Urutan ini dipakai di menu dan beranda.</p><div class="jgrid">${J.map(kartu).join('')}${kartu({id:'',nama:'',warna:'#5c0f22'})}</div>`}

// ganti gambar logo saja setelah template tiba, agar isian formulir tidak tertimpa
async function logoKelola(){
 if(!await ambilTemplate(J))return;
 document.querySelectorAll('.jkartu[data-j]').forEach(f=>{const s=J.find(j=>j.id===f.dataset.j)?.template?.logoL,i=f.querySelector('img');
  if(i&&typeof s==='string'&&s.startsWith('data:image/'))i.src=s})}
function route(){
 if(!me)return;
 const[,id,tab='kalender']=location.hash.match(/^#j\/([^/]+)\/?(\w*)/)||[];
 cur=J.find(j=>j.id===id)||null;
 const manageOn=location.hash==='#kelola'&&me.role==='admin',t=cur?tab||'kalender':'';
 $('nav').innerHTML=`<a href="#beranda" class="${!cur&&!manageOn?'on':''}">Beranda</a>${J.map(j=>`<a href="#j/${esc(j.id)}/kalender" class="${cur===j?'on':''}"><u style="background:${color(j.warna)}"></u>${esc(j.nama)}</a>${cur===j?`<div><a href="#j/${esc(j.id)}/kalender" class="${t==='kalender'?'on':''}">Kalender konten</a><a href="#j/${esc(j.id)}/template" class="${t==='template'?'on':''}">Template</a></div>`:''}`).join('')}${me.role==='admin'?`<a href="#kelola" class="${manageOn?'on':''}">Kelola jenjang</a>`:''}`;
 $('title').textContent=cur?cur.nama+' · '+(t==='template'?'Template':'Kalender konten'):manageOn?'Kelola jenjang':'Beranda';
 $('editor').hidden=t!=='template';$('view').hidden=t==='template';
 if(t==='template')bukaTemplate(cur);else $('view').innerHTML=cur?calendar(cur):manageOn?manage():home();
 if(manageOn&&J.some(j=>!j.template))logoKelola();
 $('side').classList.remove('open')}
window.onhashchange=route;
