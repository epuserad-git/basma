const $=id=>document.getElementById(id),c=$('c'),x=c.getContext('2d'),img={},off={x:0,y:0},logoData={};
const LOGOS={utama:'assets/logo-utama.png',tk:'assets/logo-tk.png',sd:'assets/logo-sd.png',smp:'assets/logo-smp.png'};
const brandFor=n=>/sofa|tk/i.test(n)?'tk':/smp/i.test(n)?'smp':/sd/i.test(n)?'sd':'utama';
const brandImg=k=>{const i=new Image();i.onload=()=>draw();i.src=LOGOS[k];return i};
const KEEP=['size','lay','al','tag','sub','t1','t2','font','ts','ty','h1','h2','r1','r2','r3','ls','lx','ly','rs','rx','ry','fs','fm','fv','soc','web','col','dark','glow','bri'];
function save(){}
function rgba(h,a){const n=parseInt(h.slice(1),16);return`rgba(${n>>16},${n>>8&255},${n&255},${a})`}
function grad(y0,y1,stops){const g=x.createLinearGradient(0,y0,0,y1);stops.forEach(s=>g.addColorStop(...s));x.fillStyle=g;x.fillRect(0,y0,1080,y1-y0)}
function text(t,px,py,size,weight,max,align='left'){x.font=`${weight} ${size}px "Hanken Grotesk",sans-serif`;x.textAlign=align;x.fillStyle='#faf2e7';x.fillText(t,px,py,max)}
function logo(i,px,py,mw,mh,right){const s=Math.min(mw/i.width,mh/i.height),w=i.width*s;x.drawImage(i,right?px-w:px,py-i.height*s/2,w,i.height*s);return w}
function smile(cx,cy,r){x.fillStyle='#cd9e0b';x.beginPath();x.moveTo(cx-r,cy);x.bezierCurveTo(cx-r*.8,cy+r*1.25,cx+r*.8,cy+r*1.25,cx+r,cy);x.bezierCurveTo(cx+r*.6,cy+r*.75,cx-r*.6,cy+r*.75,cx-r,cy);x.fill();x.beginPath();x.arc(cx,cy+r*1.25,r*.12,0,7);x.fill()}
const face=(w,s)=>+w?`${w} ${s}px "Hanken Grotesk",sans-serif`:`${s}px "${w}",cursive`;
function fit(t,size,w,max){do x.font=face(w,size);while(x.measureText(t).width>max&&--size>24);return size}
function wrap(t,max){const out=[];t.split('\n').forEach(p=>{let l='';p.split(' ').forEach(k=>{const n=l?l+' '+k:k;if(l&&x.measureText(n).width>max){out.push(l);l=k}else l=n});out.push(l)});return out.slice(0,4)}
const simpanan=new WeakMap();
function siapFoto(p,f,bri){let m=simpanan.get(p);if(!m)simpanan.set(p,m=new Map());const k=f+'|'+bri;let v=m.get(k);
 if(!v){v=document.createElement('canvas');v.width=Math.max(1,Math.round(p.width*f));v.height=Math.max(1,Math.round(p.height*f));const g=v.getContext('2d');
  g.imageSmoothingQuality='high';g.filter=`brightness(${bri}%) saturate(108%)`;g.drawImage(p,0,0,v.width,v.height);m.set(k,v);if(m.size>4)m.delete(m.keys().next().value)}
 return v}
function photo(bx,by,bw,bh){const p=img.photo;
 if(!p){x.fillStyle='#7e2a3c';x.fillRect(bx,by,bw,bh);text('Pilih foto untuk mulai',540,by+bh*.42,40,400,900,'center');return}
 const s=Math.max(bw/p.width,bh/p.height)*$('zoom').value,w=p.width*s,h=p.height*s;
 off.x=Math.max(-(w-bw)/2,Math.min((w-bw)/2,off.x));off.y=Math.max(-(h-bh)/2,Math.min((h-bh)/2,off.y));
 const f=Math.min(1,Math.max(bw/p.width,bh/p.height)*Math.ceil($('zoom').value*2)/2);
 x.drawImage(siapFoto(p,f,$('bri').value),bx+(bw-w)/2+off.x,by+(bh-h)/2+off.y,w,h)}
function leaf(px,py,a,s){x.save();x.translate(px,py);x.rotate(a);x.scale(s,s);x.fillStyle='#cd9e0b';x.beginPath();x.moveTo(-28,0);x.quadraticCurveTo(0,-24,30,0);x.quadraticCurveTo(0,22,-28,0);x.fill();x.strokeStyle='#faf2e7';x.lineWidth=2;x.beginPath();x.moveTo(-28,0);x.lineTo(22,0);x.stroke();x.restore()}
function bird(px,py,f){x.save();x.translate(px,py);x.scale(f,1);x.fillStyle='#faf2e7';x.beginPath();x.moveTo(-24,6);x.quadraticCurveTo(-8,0,-4,-2);x.quadraticCurveTo(-14,-16,-10,-28);x.quadraticCurveTo(4,-16,8,-4);x.quadraticCurveTo(14,-12,22,-8);x.lineTo(28,-4);x.lineTo(20,-2);x.quadraticCurveTo(14,14,-6,10);x.lineTo(-20,18);x.closePath();x.fill();x.restore()}
function brush(cx,y,w){x.strokeStyle='#faf2e7';x.lineCap='round';
 for(let i=0;i<34;i++){const r=n=>((Math.sin((i+1)*n)*43758.5)%1+1)%1,dy=(i%17-8)*1.1+(i<17?0:26),a=cx-w/2+r(12.9)*w*.2+(i<17?30:0),b=cx+w/2-r(78.2)*w*.2-(i<17?0:40);
  x.lineWidth=1+r(3.7)*3;x.beginPath();x.moveTo(a,y+dy+22);x.quadraticCurveTo(cx,y+dy-4,b,y+dy-22);x.stroke()}}
function at(ax,ay,s,dx,dy,fn){x.save();x.translate(ax+dx,ay+dy);x.scale(s/100,s/100);x.translate(-ax,-ay);fn();x.restore()}
function draw(){
 if($('editor').hidden)return;
 chips();
 const H=+$('size').value;if(c.height!==H)c.height=H;
 const lay=$('lay').value,col=$('col').value,d=$('dark').value/100,g=$('glow').value/100,left=$('al').value==='left';
 const top=H===1920?170:76,fy=H-(H===1920?150:48),wt=$('font').value||'Caveat Brush',hand=!+wt,tag=$('tag').value.trim(),sub=$('sub').value.trim();
 const t=[$('t1').value,$('t2').value].filter(Boolean),ts=+$('ts').value,size=Math.min(ts,...t.map(s=>fit(s,ts,wt,932)));
 x.font='400 34px "Hanken Grotesk",sans-serif';const lines=sub?wrap(sub,880):[];
 const below=Math.max(0,t.length-1)*size*1.12+(lines.length?lines.length*46+36:0);
 const ty=Math.min(H*$('ty').value/100,fy-70-below),head=ty-size-(tag?90:20);
 x.clearRect(0,0,1080,H);x.textBaseline='alphabetic';
 if(lay==='lengkung'){x.fillStyle=col;x.fillRect(0,0,1080,H);
  const y0=top+90,bh=Math.max(240,head-y0-30);x.save();x.beginPath();x.roundRect(74,y0,932,bh,[Math.min(466,bh*.55),Math.min(466,bh*.55),24,24]);x.clip();photo(74,y0,932,bh);x.restore()}
 else{photo(0,0,1080,H);
  grad(0,H*.42,[[0,rgba(col,1)],[.3,rgba(col,.72)],[1,rgba(col,0)]]);
  [[1080,H*.27,460],[0,H*.7,420]].forEach(([px,py,r])=>{const q=x.createRadialGradient(px,py,0,px,py,r);q.addColorStop(0,`rgba(255,244,205,${g})`);q.addColorStop(1,'rgba(255,244,205,0)');x.fillStyle=q;x.fillRect(0,0,1080,H)});
  if(lay==='panel'){const curve=y=>{x.beginPath();x.moveTo(0,y-70);x.quadraticCurveTo(540,y+70,1080,y-70)};
   curve(head);x.lineTo(1080,H);x.lineTo(0,H);x.fillStyle=col;x.fill();curve(head);x.strokeStyle='#cd9e0b';x.lineWidth=12;x.stroke()}
  else grad(H*.45,H,[[0,'rgba(42,7,13,0)'],[.6,`rgba(42,7,13,${d*.7})`],[1,`rgba(42,7,13,${d})`]])}
 at(74,top,+$('ls').value,+$('lx').value,+$('ly').value,()=>{
 let lx=74;if(img.logoL)lx+=logo(img.logoL,74,top,440,112)+16;
 text($('h1').value,lx,top-11,23,400,500);text($('h2').value,lx,top+24,34,500,500);
 });
 at(1006,top,+$('rs').value,+$('rx').value,+$('ry').value,()=>{
 const r1=$('r1').value,r2=$('r2').value;x.font='500 25px "Hanken Grotesk",sans-serif';
 const rw=Math.min(310,Math.max(x.measureText(r1).width,x.measureText(r2).width)),edge=1006-rw;
 text(r1,edge,top-4,25,800,310);text(r2,edge,top+26,25,800,310);text($('r3').value,edge,top+48,14,400,310);
 if(r1||r2){x.fillStyle='#faf2e7';x.fillRect(edge-18,top-30,2,62)}
 if(img.logoR)logo(img.logoR,edge-36,top,110,66,true);
 });
 const px=left?74:540,al=left?'left':'center';
 if(tag){x.font='500 30px "Hanken Grotesk",sans-serif';const w=Math.min(800,x.measureText(tag).width)+48,y=ty-size-62;
  x.fillStyle='#faf2e7';x.beginPath();x.roundRect(left?74:540-w/2,y,w,54,27);x.fill();x.fillStyle='#5c0f22';x.textAlign='center';x.fillText(tag,left?74+w/2:540,y+38,w-48)}
 x.save();x.shadowColor='rgba(42,7,13,.55)';x.shadowBlur=lay==='foto'?18:0;
 const lh=size*(hand?1.12:1.12),ax=left?74:540;
 x.save();x.translate(ax,ty);if(hand)x.rotate(-.07);x.font=face(wt,size);x.textAlign=al;x.fillStyle='#faf2e7';
 const ws=t.map((s,i)=>{x.fillText(s,0,i*lh,932);return Math.min(932,x.measureText(s).width)});x.restore();
 if($('deco').checked&&lay==='foto'&&t.length){const w1=ws[0],w2=ws[ws.length-1],cx=w=>left?74+w/2:540,last=ty+(t.length-1)*lh;
  if(!lines.length)brush(cx(w2),last+size*.43,Math.min(640,Math.max(300,w2*.75)));
  leaf(cx(w1)+w1/2+40,ty-size*.55,.6,1.1);leaf(Math.max(40,cx(w2)-w2/2-26),last+size*.23,-.4,.9);
  bird(Math.max(80,cx(w1)-w1/2-110),ty+size*.12,1);bird(Math.min(1000,cx(w1)+w1/2+120),ty+size*.1,-1)}
 lines.forEach((s,i)=>text(s,px,ty+Math.max(0,t.length-1)*size*1.12+76+i*46,34,400,932,al));x.restore();
 const fk=+$('fs').value,fm=+$('fm').value,fv=+$('fv').value;
 at(74,fy,fk,fm,fv,()=>{
 text($('soc').value,108,fy,28,400,420);
 if($('soc').value){x.strokeStyle='#faf2e7';x.lineWidth=2.5;x.beginPath();x.roundRect(74,fy-21,23,23,7);x.moveTo(91,fy-9.5);x.arc(85.5,fy-9.5,5.5,0,7);x.stroke()}
 });
 at(1006,fy,fk,-fm,fv,()=>{
 text($('web').value,1006,fy,28,400,420,'right');
 const ww=Math.min(420,x.measureText($('web').value).width);
 if($('web').value){x.strokeStyle='#faf2e7';x.lineWidth=2;const gx=1006-ww-30,gy=fy-10;x.beginPath();x.arc(gx,gy,12,0,7);x.moveTo(gx-12,gy);x.lineTo(gx+12,gy);x.moveTo(gx,gy-12);x.ellipse(gx,gy,5,12,0,-Math.PI/2,Math.PI*1.5);x.stroke()}
 });
}
function chips(){document.querySelectorAll('[data-chips]').forEach(s=>{let b=s.nextElementSibling;
 if(!b){b=document.createElement('span');b.className='chips';s.after(b);s.hidden=true;
  [...s.options].forEach(o=>{const k=document.createElement('button');k.type='button';k.textContent=o.text;k.value=o.value;k.onclick=e=>{e.preventDefault();s.value=o.value;draw()};b.append(k)})}
 [...b.children].forEach(k=>k.setAttribute('aria-pressed',k.value===s.value))})}

// dipanggil setelah draw() ada, karena onload logo memanggilnya
let basma=brandImg('utama');img.logoL=basma;
