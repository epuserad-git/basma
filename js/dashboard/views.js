// --- tampilan ---
const item=(k,showJ)=>{const j=J.find(x=>x.id===k.jenjang_id)||{};return`<button class="item" data-edit="${esc(k.id)}" style="--c:${color(j.warna)}"><span><b>${esc(k.judul)}</b><small>${nice(k.tanggal)} · ${esc(k.platform)}${showJ?' · '+esc(j.nama):''}</small></span><em data-s="${esc(k.status)}">${esc(k.status)}</em></button>`};
function home(){
 const m=iso(new Date()).slice(0,7),now=iso(new Date());
 const next=K.filter(k=>k.tanggal>=now&&k.status!=='Terbit').sort((a,b)=>a.tanggal.localeCompare(b.tanggal)).slice(0,10);
 const late=K.filter(k=>k.tanggal<now&&k.status!=='Terbit');
 return`<div class="cards">${J.map(j=>{const a=K.filter(k=>k.jenjang_id===j.id&&k.tanggal.startsWith(m));
  return`<a class="card" href="#j/${esc(j.id)}/kalender" style="--c:${color(j.warna)}"><h3>${esc(j.nama)}</h3><strong>${a.length}</strong> konten bulan ini<small>${STATUS.map(s=>`<span>${s} ${a.filter(k=>k.status===s).length}</span>`).join('')}</small></a>`}).join('')}</div>
 ${late.length?`<h3 class="telat">Lewat jadwal, belum terbit (${late.length})</h3>${late.map(k=>item(k,1)).join('')}`:''}
 <h3>Jadwal terdekat</h3>${next.map(k=>item(k,1)).join('')||'<p class="empty">Belum ada jadwal. Buka kalender salah satu jenjang untuk menambah konten.</p>'}`}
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
function manage(){return`<p class="empty">Tambah jenjang baru atau ubah nama dan warnanya.</p>${[...J,{id:'',nama:'',warna:'#5c0f22'}].map(j=>`<form class="jform" data-j="${esc(j.id)}"><input type="text" name="nama" value="${esc(j.nama)}" placeholder="Jenjang baru, mis. SMA" required maxlength="40"><input type="color" name="warna" value="${color(j.warna)}" aria-label="Warna"><button>${j.id?'Simpan':'Tambah'}</button></form>`).join('')}`}

function route(){
 if(!me)return;
 const[,id,tab='kalender']=location.hash.match(/^#j\/([^/]+)\/?(\w*)/)||[];
 cur=J.find(j=>j.id===id)||null;
 const manageOn=location.hash==='#kelola'&&me.role==='admin',t=cur?tab||'kalender':'';
 $('nav').innerHTML=`<a href="#beranda" class="${!cur&&!manageOn?'on':''}">Beranda</a>${J.map(j=>`<a href="#j/${esc(j.id)}/kalender" class="${cur===j?'on':''}"><u style="background:${color(j.warna)}"></u>${esc(j.nama)}</a>${cur===j?`<div><a href="#j/${esc(j.id)}/kalender" class="${t==='kalender'?'on':''}">Kalender konten</a><a href="#j/${esc(j.id)}/template" class="${t==='template'?'on':''}">Template</a></div>`:''}`).join('')}${me.role==='admin'?`<a href="#kelola" class="${manageOn?'on':''}">Kelola jenjang</a>`:''}`;
 $('title').textContent=cur?cur.nama+' · '+(t==='template'?'Template':'Kalender konten'):manageOn?'Kelola jenjang':'Beranda';
 $('editor').hidden=t!=='template';$('view').hidden=t==='template';
 if(t==='template')useTemplate(cur);else $('view').innerHTML=cur?calendar(cur):manageOn?manage():home();
 $('side').classList.remove('open')}
window.onhashchange=route;
