{
/* ================= utils ================= */
const TZ='Asia/Jakarta';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rp=n=>'Rp'+Math.round(Math.abs(n)).toLocaleString('id-ID');
const rps=n=>(n<0?'−':'')+rp(n);
const rpS=n=>{n=Math.abs(n);return n>=1e9?(n/1e9).toLocaleString('id-ID',{maximumFractionDigits:1})+' M':n>=1e6?(n/1e6).toLocaleString('id-ID',{maximumFractionDigits:1})+' jt':n>=1e3?Math.round(n/1e3)+' rb':String(Math.round(n))};
const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:TZ,year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const mk=d=>d.slice(0,7);
const pad=n=>String(n).padStart(2,'0');
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const MONTHS=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const MSH=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
const mName=m=>MONTHS[+m.slice(5)-1];
const mLabel=m=>mName(m)+' '+m.slice(0,4);
const mShift=(m,k)=>{let y=+m.slice(0,4),mo=+m.slice(5)-1+k;y+=Math.floor(mo/12);mo=((mo%12)+12)%12;return y+'-'+pad(mo+1)};
const D=d=>new Date(d+'T00:00:00Z');
const dLabel=d=>new Intl.DateTimeFormat('id-ID',{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'}).format(D(d));
const dLong=d=>new Intl.DateTimeFormat('id-ID',{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'}).format(D(d));
const dShort=d=>+d.slice(8)+' '+MSH[+d.slice(5,7)-1];
const daysIn=m=>new Date(Date.UTC(+m.slice(0,4),+m.slice(5),0)).getUTCDate();
const addDays=(d,n)=>new Date(D(d).getTime()+n*864e5).toISOString().slice(0,10);
const diffDays=(a,b)=>Math.round((D(a)-D(b))/864e5);
const digits=s=>+String(s).replace(/\D/g,'').slice(0,13)||0;
const dots=n=>n?n.toLocaleString('id-ID'):'';
const key=n=>String(n||'').trim().toLowerCase();
const sum=(a,f)=>a.reduce((x,y)=>x+f(y),0);

/* ================= icons ================= */
const DOTS='<circle cx="5.5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18.5" cy="12" r="1.3"/>';
const ICON={makan:'<path d="M7 3v7a2 2 0 0 0 2 2v9M5 3v5a2 2 0 0 0 2 2M9 3v5a2 2 0 0 1-2 2M17 21V3c-2 1.2-3.2 4-3.2 7.5H17"/>',
transport:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l3.5-6H15l3 6M13 6h3l2.2 5M9.5 11 8 8H5.5"/>',
belanja:'<path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>',
listrik:'<path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12z"/>',
tagihan:'<path d="M3.5 10.5 12 3.5l8.5 7V20a1 1 0 0 1-1 1H15v-6H9v6H4.5a1 1 0 0 1-1-1z"/>',
pulsa:'<rect x="6.5" y="2.5" width="11" height="19" rx="3"/><path d="M11 18h2"/>',
hiburan:'<rect x="2.5" y="6" width="19" height="12" rx="4"/><path d="M7 10.5v3M5.5 12h3"/><circle cx="16" cy="11" r=".9"/><circle cx="18" cy="13.2" r=".9"/>',
kesehatan:'<path d="M12 20.5s-7.5-4.6-7.5-10.3A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7.5 2.6c0 5.7-7.5 10.3-7.5 10.3z"/><path d="M8.5 12.5h2l1-2 1.5 4 1-2h1.5"/>',
admin:'<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10h18M7 15h4"/>',
'lain-out':DOTS,'lain-in':DOTS,dots:DOTS,
gaji:'<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12.5h18M12 11.5v2"/>',
komisi:'<ellipse cx="12" cy="6.5" rx="7" ry="3"/><path d="M5 6.5v5.5c0 1.7 3.1 3 7 3s7-1.3 7-3V6.5M5 12v5.5c0 1.7 3.1 3 7 3s7-1.3 7-3V12"/>',
bonus:'<rect x="3" y="8" width="18" height="5" rx="1.5"/><path d="M5 13v7h14v-7M12 8v12M12 8c-1-2.5-2.6-4-4.2-3.3C6 5.5 7.5 8 12 8zm0 0c1-2.5 2.6-4 4.2-3.3C18 5.5 16.5 8 12 8z"/>',
avg:'<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
ok:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',warn:'<path d="M12 3 2 20h20zM12 10v4M12 17h.01"/>',
cash:'<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v.01M18 14.5v.01"/>',
bank:'<path d="M3 9.5 12 4l9 5.5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20.5h18"/>',
ewallet:'<rect x="6.5" y="2.5" width="11" height="19" rx="3"/><path d="M10 7.5h4M12 17.5h.01"/><circle cx="12" cy="12" r="2"/>',
card:'<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6 15h3"/>',
xfer:'<path d="M4 8h14l-4-4M20 16H6l4 4"/>',debt:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><path d="M17 8h5M19.5 5.5v5"/>',
goal:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.3"/>',repeat:'<path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/>',
camera:'<path d="M3 8.5A2.5 2.5 0 0 1 5.5 6h1.8l1.4-2h6.6l1.4 2h1.8A2.5 2.5 0 0 1 21 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z"/><circle cx="12" cy="13" r="3.6"/>',
clip:'<path d="M20 11.5 12.4 19a5 5 0 0 1-7.1-7.1l7.6-7.6a3.3 3.3 0 0 1 4.7 4.7l-7.6 7.6a1.7 1.7 0 0 1-2.4-2.4l7-7"/>',
tag:'<path d="M3 12.2V4.5A1.5 1.5 0 0 1 4.5 3h7.7l8.8 8.8-9.2 9.2z"/><circle cx="8" cy="8" r="1.5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',pie:'<path d="M12 3v9h9A9 9 0 1 1 12 3z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/>'};
const sv=(id,cls='')=>`<svg viewBox="0 0 24 24" class="${cls}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICON[id]||DOTS}</svg>`;
const ARR_IN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M6 13l6 6 6-6"/></svg>';
const ARR_OUT='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
const CHEV='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="m15 5-7 7 7 7"/></svg>';
const AV=[['#ff8a5c','#e2264b'],['#6f8cff','#2440b8'],['#3ee0b0','#0f9e7b'],['#ffc15c','#f0700f'],['#c08cff','#6d3fd8'],['#ff7fb4','#c2185b']];

/* ================= data ================= */
const COLORS=['#ff6b4a','#2f7bff','#e64598','#f5b400','#13a89e','#7a5cff','#ff9f1c','#22b573','#0f9e7b','#3b6ef5','#f2a20c','#8a8f98','#e2264b','#00a6d6'];
const DEF={out:[['makan','Makan','#ff6b4a'],['transport','Transport','#2f7bff'],['belanja','Belanja','#e64598'],['listrik','Listrik & Air','#f5b400'],['tagihan','Rumah & Tagihan','#13a89e'],['pulsa','Pulsa & Internet','#7a5cff'],['hiburan','Hiburan','#ff9f1c'],['kesehatan','Kesehatan','#22b573'],['admin','Biaya Admin','#8a8f98'],['lain-out','Lain-lain','#8a8f98']],in:[['gaji','Gaji','#0f9e7b'],['komisi','Komisi','#3b6ef5'],['bonus','Bonus','#f2a20c'],['lain-in','Lain-lain','#8a8f98']]};
const defCats=()=>[...DEF.out.map(([id,name,color])=>({id,name,color,type:'out'})),...DEF.in.map(([id,name,color])=>({id,name,color,type:'in'}))];
const WK=[['cash','Tunai'],['bank','Bank'],['ewallet','E-Wallet'],['card','Kartu']];
const defWallets=()=>[{id:'w-cash',name:'Tunai',kind:'cash',color:'#0f9e7b',init:0},{id:'w-bank',name:'Bank',kind:'bank',color:'#3b6ef5',init:0},{id:'w-ew',name:'E-Wallet',kind:'ewallet',color:'#00a6d6',init:0}];
const fresh=()=>({v:2,tx:[],pay:[],cats:defCats(),wallets:defWallets(),budgets:{},recur:[],goals:[],gtx:[],theme:'auto',mem:{},pin:null,lastWallet:'w-cash',tpl:[],payday:0});
let S=fresh();
const U={view:'home',month:mk(today()),filter:'all',wallet:'',q:'',mode:'list',day:'',back:'home',rmode:'month',year:today().slice(0,4)};

function migrate(d){const s={...fresh(),...d};
  if(!Array.isArray(d.wallets)||!d.wallets.length)s.wallets=defWallets();
  const wid=s.wallets[0].id;
  for(const t of s.tx){if(!t.wallet&&t.type!=='xfer')t.wallet=wid;if(t.split){t.splits=[t.split];delete t.split}if(t.split===null)delete t.split}
  for(const k in s.mem){const m=s.mem[k];if(m&&m.person&&!m.people)s.mem[k]={people:[{person:m.person,ratio:m.ratio}]}}
  if(!Array.isArray(s.tpl))s.tpl=[];if(typeof s.payday!=='number')s.payday=0;
  for(const p of s.pay){if(!p.kind)p.kind='recv';if(!p.wallet)p.wallet=wid}
  const dc=defCats();for(const c of dc){const e=s.cats.find(x=>x.id===c.id);if(e)e.color=c.color;else s.cats.push(c)}
  for(const k of ['recur','goals','gtx'])if(!Array.isArray(s[k]))s[k]=[];
  if(!s.budgets||typeof s.budgets!=='object')s.budgets={};
  if(!s.wallets.some(w=>w.id===s.lastWallet))s.lastWallet=wid;
  s.v=2;return s}

/* ================= storage ================= */
let PERSISTED=null;
let db=null,saveT;
const openDb=()=>new Promise(res=>{try{const r=indexedDB.open('dompetku',2);r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains('kv'))d.createObjectStore('kv');if(!d.objectStoreNames.contains('photos'))d.createObjectStore('photos')};r.onsuccess=()=>res(r.result);r.onerror=()=>res(null)}catch(e){res(null)}});
const idbGet=(st,k)=>new Promise(res=>{if(!db)return res(null);try{const q=db.transaction(st).objectStore(st).get(k);q.onsuccess=()=>res(q.result??null);q.onerror=()=>res(null)}catch(e){res(null)}});
const idbPut=(st,k,v)=>new Promise(res=>{if(!db)return res();try{const t=db.transaction(st,'readwrite');t.objectStore(st).put(v,k);t.oncomplete=()=>res();t.onerror=()=>res()}catch(e){res()}});
const idbDel=(st,k)=>new Promise(res=>{if(!db)return res();try{const t=db.transaction(st,'readwrite');t.objectStore(st).delete(k);t.oncomplete=()=>res();t.onerror=()=>res()}catch(e){res()}});
const idbAll=st=>new Promise(res=>{if(!db)return res({});try{const out={},c=db.transaction(st).objectStore(st).openCursor();c.onsuccess=()=>{const r=c.result;if(r){out[r.key]=r.value;r.continue()}else res(out)};c.onerror=()=>res(out)}catch(e){res({})}});
const idbClear=st=>new Promise(res=>{if(!db)return res();try{const t=db.transaction(st,'readwrite');t.objectStore(st).clear();t.oncomplete=()=>res();t.onerror=()=>res()}catch(e){res()}});
const memPhotos={};
const photoGet=async id=>memPhotos[id]||await idbGet('photos',id);
const photoPut=async(id,v)=>{memPhotos[id]=v;await idbPut('photos',id,v)};
const photoDel=async id=>{delete memPhotos[id];await idbDel('photos',id)};
function save(){clearTimeout(saveT);saveT=setTimeout(()=>{idbPut('kv','state',JSON.parse(JSON.stringify(S)))},120)}
function commit(){save();render()}

/* ================= calc ================= */
const cat=id=>S.cats.find(c=>c.id===id)||{id,name:'Lain-lain',color:'#8a8f98',type:'out'};
const wal=id=>S.wallets.find(w=>w.id===id)||{id,name:'Dompet dihapus',kind:'cash',color:'#8a8f98',init:0};
const mine=t=>t.type==='out'?t.amount-sum(t.splits||[],s=>s.amount):t.type==='in'?t.amount:t.type==='xfer'?(t.fee||0):0;
const sorted=a=>[...a].sort((x,y)=>y.date.localeCompare(x.date)||(y.at||0)-(x.at||0));
function stats(m){let inn=0,out=0;for(const t of S.tx)if(mk(t.date)===m){if(t.type==='in')inn+=t.amount;else out+=mine(t)}return{inn,out,net:inn-out}}
function spentBy(m){const by={};for(const t of S.tx)if(mk(t.date)===m){const c=t.type==='out'?t.category:t.type==='xfer'&&t.fee?'admin':null;if(c)by[c]=(by[c]||0)+mine(t)}return by}
const DELTA={recv:[-1,1],repay:[1,-1],lend:[1,-1],borrow:[-1,1]};
const KIND={recv:'Uang diterima',repay:'Bayar ke dia',lend:'Kamu pinjamkan',borrow:'Kamu pinjam'};
function flows(){const f={};const add=(w,v)=>{f[w]=(f[w]||0)+v};
  for(const t of S.tx){if(t.type==='in')add(t.wallet,t.amount);else if(t.type==='out')add(t.wallet,-t.amount);else if(t.type==='xfer'){add(t.from,-t.amount-(t.fee||0));add(t.to,t.amount)}}
  for(const p of S.pay)add(p.wallet,DELTA[p.kind][1]*p.amount);
  for(const g of S.gtx)add(g.wallet,-g.amount);return f}
function wallets(){const f=flows();return S.wallets.map(w=>({...w,bal:(w.init||0)+(f[w.id]||0)}))}
const total=()=>sum(wallets(),w=>w.bal);
function people(){const map=new Map();const get=n=>{const k=key(n);if(!map.has(k))map.set(k,{name:n.trim(),bal:0,items:[],due:null});return map.get(k)};
  for(const t of S.tx)for(const sp of t.splits||[]){const p=get(sp.person);p.bal+=sp.amount;p.items.push({k:'tx',date:t.date,at:t.at,t,s:sp.amount})}
  for(const y of S.pay){const p=get(y.person);p.bal+=DELTA[y.kind][0]*y.amount;p.items.push({k:'pay',date:y.date,at:y.at,y});if(y.due&&(y.kind==='lend'||y.kind==='borrow'))p.dueRaw=(p.dueRaw||[]).concat(y.due)}
  return[...map.values()].map(p=>({...p,due:p.bal!==0&&p.dueRaw?p.dueRaw.sort()[0]:null,items:sorted(p.items)})).sort((a,b)=>b.bal-a.bal||a.name.localeCompare(b.name))}
const names=()=>people().map(p=>p.name);
const saved=g=>sum(S.gtx.filter(x=>x.goal===g.id),x=>x.amount);
function nextDue(r){let m=r.start;const lim=mShift(mk(today()),2);while(m<=lim){if(!(r.done||[]).includes(m))return m+'-'+pad(Math.min(r.day,daysIn(m)));m=mShift(m,1)}return null}
function runRecur(){const t=today(),ym=mk(t),d=+t.slice(8);let ch=false;
  for(const r of S.recur){if(!r.auto)continue;let m=r.start,g=0;while(m<=ym&&g++<36){const day=Math.min(r.day,daysIn(m));if(!(r.done||[]).includes(m)&&(m<ym||day<=d)){S.tx.push({id:uid(),type:r.type,amount:r.amount,category:r.category,wallet:r.wallet,note:r.note,date:m+'-'+pad(day),at:Date.now(),recur:r.id});(r.done=r.done||[]).push(m);ch=true}m=mShift(m,1)}}
  if(ch)save();return ch}
function bills(days=7){const t=today(),lim=addDays(t,days);return S.recur.map(r=>({r,due:nextDue(r)})).filter(x=>x.due&&x.due<=lim).sort((a,b)=>a.due.localeCompare(b.due))}

/* ================= pieces ================= */
const ico=(id,c)=>`<span class="ic" style="--c:${esc(c)}">${sv(id)}</span>`;
const mono=c=>ICON[c.id]?ico(c.id,c.color):`<span class="ic" style="--c:${esc(c.color)}"><b>${esc((c.name||'?').trim()[0]||'?').toUpperCase()}</b></span>`;
const wi=w=>`<span class="wi" style="--c:${esc(w.color)}">${sv(w.kind)}</span>`;
const av=n=>{let h=0;for(const ch of key(n))h=(h*31+ch.charCodeAt(0))>>>0;const [a1,a2]=AV[h%AV.length];return `<span class="av" style="--a1:${a1};--a2:${a2}">${esc((n.trim()[0]||'?').toUpperCase())}</span>`};
function guil(){let d='';for(let k=0;k<17;k++){let y0=14+k*13,p='M-10 '+y0;for(let x=0;x<=420;x+=12)p+=' L'+x+' '+(y0+8*Math.sin(x/33+k*.6)).toFixed(1);d+=`<path d="${p}"/>`}
  return `<svg class="guil" viewBox="0 0 400 240" preserveAspectRatio="none" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="1" aria-hidden="true">${d}<g stroke="rgba(255,255,255,.14)"><circle cx="340" cy="190" r="78"/><circle cx="340" cy="190" r="60"/><circle cx="340" cy="190" r="42"/></g></svg>`}
function ring(pct,size=64,stroke='#fff',track='rgba(255,255,255,.22)',label){const r=size/2-5,C=2*Math.PI*r;return `<svg viewBox="0 0 ${size} ${size}"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${track}" stroke-width="7"/>${pct>0?`<circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${stroke}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${(C*Math.min(pct,100)/100).toFixed(1)} ${C.toFixed(1)}"/>`:''}</svg><b>${label??pct+'%'}</b>`}
function pcard(p){const tag=p.bal>0?`<span class="tag owe">utang ke kamu ${rp(p.bal)}</span>`:p.bal<0?`<span class="tag dep">kamu utang ${rp(p.bal)}</span>`:`<span class="tag ok">lunas</span>`;
  const owed=sum(p.items,i=>i.k==='tx'?i.s:(i.y.kind==='lend'?i.y.amount:0)),got=sum(p.items,i=>i.k==='pay'&&i.y.kind==='recv'?i.y.amount:0);
  const pc=owed?Math.min(100,Math.round(got/owed*100)):100;const dd=p.due?diffDays(p.due,today()):null;
  return `<button class="pcard" data-a="person" data-n="${esc(p.name)}">${av(p.name)}<span><span class="pline"><b>${esc(p.name)}</b>${tag}</span>${owed?`<span class="prog" style="display:block"><i style="width:${pc}%"></i></span>`:''}<small class="mut">${owed?`${rp(got)} dari ${rp(owed)} sudah kembali`:'Pinjaman dari dia'}${dd!==null?` · <span class="duechip">${dd<0?'lewat jatuh tempo':dd===0?'jatuh tempo hari ini':'jatuh tempo '+dShort(p.due)}</span>`:''}</small></span></button>`}
function row(t){
  if(t.type==='xfer'){const a=wal(t.from),b=wal(t.to);return `<button class="row" data-a="edit" data-id="${esc(t.id)}">${ico('xfer','#5b6b8c')}<span class="mid"><b>${esc(t.note||'Transfer')}</b><small>${esc(a.name)} → ${esc(b.name)} · ${dLabel(t.date)}</small></span><span class="amt" style="color:var(--mut)">${rp(t.amount)}${t.fee?`<small>admin ${rp(t.fee)}</small>`:''}</span></button>`}
  const c=cat(t.category),o=t.type==='out';
  const sub=(t.photo?`<svg class="clip" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">${ICON.clip}</svg>`:'')+(t.note?esc(c.name)+' · ':'')+esc(wal(t.wallet).name)+' · '+dLabel(t.date)+(t.splits?.length?` · <em class="pt">Patungan ${t.splits.length>1?t.splits.length+' orang':esc(t.splits[0].person)}</em>`:'')+(t.recur?' · rutin':'')+(t.tags?.length?' · <em class="tg">'+esc(tagStr(t.tags))+'</em>':'');
  return `<button class="row" data-a="edit" data-id="${esc(t.id)}">${mono(c)}<span class="mid"><b>${esc(t.note||c.name)}</b><small>${sub}</small></span><span class="amt ${o?'o':'i'}">${o?'−':'+'}${rp(mine(t))}${t.splits?.length?`<small>dari ${rp(t.amount)}</small>`:''}</span></button>`}
const mnav=()=>`<div class="mnav"><button class="iconbtn" data-a="mon" data-k="-1" aria-label="Bulan sebelumnya">${CHEV}</button><b>${mLabel(U.month)}</b><button class="iconbtn" data-a="mon" data-k="1" aria-label="Bulan berikutnya" ${U.month>=mk(today())?'disabled style="opacity:.3"':''}><svg viewBox="0 0 24 24" width="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="m9 5 7 7-7 7"/></svg></button></div>`;
const demoBar=()=>S.tx.some(t=>t.demo)?`<div class="demo"><span>Ini data contoh untuk melihat tampilan.</span><button data-a="undemo">Hapus contoh</button></div>`:'';
const GEAR='<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>';
const top=()=>`<div class="top"><span class="brand"><i></i>Dompetku</span><button class="iconbtn" data-a="settings" aria-label="Pengaturan">${GEAR}</button></div>`;
const backTop=t=>`<div class="top"><button class="back" data-a="go" data-v="${U.back||'home'}">${CHEV}Kembali</button><button class="iconbtn" data-a="settings" aria-label="Pengaturan">${GEAR}</button></div><h1>${t}</h1>`;
function budRow(id,lim,spent){const c=cat(id),pc=lim?Math.round(spent/lim*100):0,st=pc>=100?'st-over':pc>=80?'st-warn':'st-ok';
  return `<div class="bud ${st}"><div class="bud-t"><span>${mono(c)}<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(c.name)}</span></span><span style="white-space:nowrap;color:${pc>=100?'var(--red)':'inherit'}">${pc}%</span></div><div class="track"><i style="width:${Math.min(100,Math.max(2,pc))}%"></i></div><small><span>${rp(spent)} dari ${rp(lim)}</span><span>${spent>lim?'lebih '+rp(spent-lim):'sisa '+rp(lim-spent)}</span></small></div>`}
function billRow(b){const dd=diffDays(b.due,today()),r=b.r,c=cat(r.category);
  const cls=dd<0?'late':dd<=3?'soon':'';const lab=dd<0?`telat ${-dd} hari`:dd===0?'hari ini':dd===1?'besok':`${dd} hari lagi`;
  return `<div class="bill"><span class="dd ${cls}"><b>${+b.due.slice(8)}</b><small>${MSH[+b.due.slice(5,7)-1]}</small></span><span class="mid"><b>${esc(r.note||c.name)}</b><small>${r.type==='in'?'+':''}${rp(r.amount)} · ${esc(wal(r.wallet).name)} · ${lab}</small></span>${r.auto?'<span class="badge">otomatis</span>':`<button class="mini" data-a="billpay" data-id="${esc(r.id)}">Catat</button>`}</div>`}

/* ================= views ================= */
function vHome(){const m=mk(today()),s=stats(m),day=+today().slice(8),dm=daysIn(m),tot=total(),ws=wallets();
  const pct=s.inn?Math.min(100,Math.round(s.out/s.inn*100)):(s.out?100:0);
  const note=`<section class="note">${guil()}<div class="note-in"><div class="note-top"><div><p class="lab">Total saldo semua dompet</p><p class="big ${tot<0?'neg':''}">${rps(tot)}</p></div><div class="ring" role="img" aria-label="${pct}% pemasukan bulan ini terpakai">${ring(pct)}</div></div>
  <div class="io"><div><span>${ARR_IN}Masuk ${MSH[+m.slice(5)-1]}</span><b>${rp(s.inn)}</b></div><div><span>${ARR_OUT}Keluar ${MSH[+m.slice(5)-1]}</span><b>${rp(s.out)}</b></div></div>
  <div class="serial"><span>SISA BULAN INI ${s.net<0?'−':'+'}${rp(s.net).toUpperCase()}</span><span>HARI ${day}/${dm}</span></div></div></section>`;
  const qa=`<div class="qa"><button data-a="xfer">${ico('xfer','#3b6ef5')}Transfer</button><button data-a="go" data-v="debt">${ico('debt','#e2264b')}Utang</button><button data-a="go" data-v="plan" data-s="goal">${ico('goal','#0f9e7b')}Tabungan</button><button data-a="go" data-v="plan" data-s="bill">${ico('repeat','#f08c00')}Tagihan</button></div>`;
  const wsc=`<div class="rule"><div class="rule-h"><h2>Dompet</h2><a href="#" data-a="go" data-v="wallets">Kelola</a></div><div class="wscroll">${ws.map(w=>`<button class="wcard" style="--c:${esc(w.color)}" data-a="wedit" data-id="${esc(w.id)}"><span class="wi">${sv(w.kind)}</span><small>${esc(w.name)}</small><b>${rps(w.bal)}</b></button>`).join('')}<button class="wcard add" data-a="wedit">+<span>Tambah</span></button></div></div>`;
  if(!S.tx.length&&!S.pay.length&&!S.gtx.length)return top()+note+qa+wsc+`<div class="card empty"><h2>Belum ada catatan</h2><p>Isi dulu saldo awal tiap dompet (ketuk kartunya), lalu ketuk + untuk mencatat.</p><button class="btn pri" data-a="add">Catat sekarang</button><button class="btn sec" data-a="demo">Lihat dengan data contoh</button></div>`;
  const bl=bills(7),bud=Object.entries(S.budgets).filter(([,v])=>v>0),by=spentBy(m);
  const budH=bud.length?`<div class="rule"><div class="rule-h"><h2>Budget ${mName(m)}</h2><a href="#" data-a="go" data-v="plan" data-s="budget">Semua</a></div>${bud.map(([id,v])=>[id,v,by[id]||0]).sort((a,b)=>b[2]/b[1]-a[2]/a[1]).slice(0,3).map(x=>budRow(...x)).join('')}</div>`:'';
  const pp=people().filter(p=>p.bal!==0);
  const base=today(),wd=new Intl.DateTimeFormat('id-ID',{weekday:'short',timeZone:'UTC'});
  const days=[...Array(7)].map((_,i)=>{const k=addDays(base,i-6);return{k,l:wd.format(D(k)).slice(0,3),v:sum(S.tx.filter(t=>t.date===k),mine)-sum(S.tx.filter(t=>t.date===k&&t.type==='in'),t=>t.amount)}});
  const mx=Math.max(1,...days.map(d=>d.v)),tot7=sum(days,d=>d.v);
  const ins=insights(m).slice(0,3);
  return top()+demoBar()+note+safeCard()+qa+tplChips()+(ins.length?`<div class="rule"><div class="rule-h"><h2>Insight</h2><a href="#" data-a="go" data-v="rep">Laporan</a></div>${ins.map(insRow).join('')}</div>`:'')+wsc
  +(bl.length?`<div class="rule"><div class="rule-h"><h2>Tagihan mendatang</h2><a href="#" data-a="go" data-v="plan" data-s="bill">Semua</a></div>${bl.slice(0,4).map(billRow).join('')}</div>`:'')
  +budH
  +(pp.length?`<div class="rule"><div class="rule-h"><h2>Utang & patungan</h2><a href="#" data-a="go" data-v="debt">Lihat</a></div>${pp.slice(0,3).map(pcard).join('')}</div>`:'')
  +`<div class="rule"><div class="rule-h"><h2>Pengeluaran 7 hari</h2><span class="mut" style="font-size:14px;font-weight:700">${rp(tot7)}</span></div><div class="spark">${days.map((d,i)=>`<div class="sp ${i===6?'cur':''}"><em>${d.v?rpS(d.v):''}</em><i style="height:${Math.max(4,d.v/mx*100)}%"></i><small>${i===6?'Ini':esc(d.l)}</small></div>`).join('')}</div></div>
  <div class="rule"><div class="rule-h"><h2>Terakhir dicatat</h2><a href="#" data-a="go" data-v="hist">Semua</a></div><div class="list">${sorted(S.tx).slice(0,6).map(row).join('')||'<p class="mut">Belum ada transaksi.</p>'}</div></div>`}

function filtered(){const q=key(U.q);let list=S.tx.filter(t=>mk(t.date)===U.month);
  const f=U.filter;if(f==='out')list=list.filter(t=>t.type==='out');else if(f==='in')list=list.filter(t=>t.type==='in');else if(f==='xfer')list=list.filter(t=>t.type==='xfer');else if(f==='pat')list=list.filter(t=>t.splits?.length);
  if(U.wallet)list=list.filter(t=>t.wallet===U.wallet||t.from===U.wallet||t.to===U.wallet);
  if(q)list=list.filter(t=>key(t.note).includes(q)||key(t.type==='xfer'?'transfer':cat(t.category).name).includes(q)||(t.splits||[]).some(x=>key(x.person).includes(q))||(t.tags||[]).some(g=>('#'+g).includes(q)||g.includes(q))||(q.replace(/\D/g,'')&&String(t.amount).includes(q.replace(/\D/g,''))));
  return sorted(list)}
function vHist(){const F=[['all','Semua'],['out','Keluar'],['in','Masuk'],['xfer','Transfer'],['pat','Patungan']];const list=filtered();
  let body='';
  if(U.mode==='cal'){const m=U.month,first=D(m+'-01').getUTCDay(),off=(first+6)%7,dm=daysIn(m),td=today();
    const per={},inn={};for(const t of list){per[t.date]=(per[t.date]||0)+mine(t)*(t.type==='in'?0:1);if(t.type==='in')inn[t.date]=1}
    const mx=Math.max(1,...Object.values(per));
    body=`<div class="cal">${['Sen','Sel','Rab','Kam','Jum','Sab','Min'].map(d=>`<span class="wd">${d}</span>`).join('')}${'<span></span>'.repeat(off)}${[...Array(dm)].map((_,i)=>{const d=m+'-'+pad(i+1),v=per[d]||0,h=v?Math.ceil(v/mx*3):0;
      return `<button class="cd ${d===td?'today':''} ${d===U.day?'sel':''} ${h?'heat'+h:''}" data-a="cday" data-d="${d}" ${d>td?'disabled':''}>${i+1}${v?`<small>${rpS(v)}</small>`:''}${inn[d]?'<i></i>':''}</button>`}).join('')}</div>`;
    const dl=U.day?list.filter(t=>t.date===U.day):[];
    body+=U.day?`<div class="dayh"><b>${dLong(U.day)}</b><span>${sum(dl,t=>t.type==='in'?0:mine(t))?'−'+rpS(sum(dl,t=>t.type==='in'?0:mine(t))):''}</span></div>${dl.length?`<div class="list">${dl.map(row).join('')}</div>`:'<p class="hint">Tidak ada transaksi di hari ini.</p>'}`:'<p class="hint">Ketuk tanggal untuk melihat transaksinya. Warna merah makin tua = pengeluaran makin besar, titik hijau = ada pemasukan.</p>'}
  else{const g={};for(const t of list)(g[t.date]=g[t.date]||[]).push(t);
    body=Object.keys(g).length?Object.entries(g).map(([d,ts])=>{const o=sum(ts.filter(t=>t.type!=='in'),mine),i=sum(ts.filter(t=>t.type==='in'),t=>t.amount);
      return `<div class="dayh"><b>${dLong(d)}</b><span>${i?`<span style="color:var(--grn)">+${rpS(i)}</span> `:''}${o?`−${rpS(o)}`:''}</span></div><div class="list">${ts.map(row).join('')}</div>`}).join(''):`<div class="card empty"><h2>Kosong</h2><p>${U.q||U.filter!=='all'||U.wallet?'Tidak ada transaksi yang cocok.':'Belum ada transaksi di '+mLabel(U.month)+'.'}</p></div>`}
  return top()+`<h1>Riwayat</h1><div class="toggle2"><button class="${U.mode==='list'?'on':''}" data-a="hmode" data-k="list">Daftar</button><button class="${U.mode==='cal'?'on':''}" data-a="hmode" data-k="cal">Kalender</button></div>${mnav()}
  <div class="chips">${F.map(([k,l])=>`<button class="chip ${U.filter===k?'on':''}" data-a="filter" data-k="${k}">${l}</button>`).join('')}</div>
  <div class="grid2" style="margin-bottom:4px"><input class="field" id="q" type="search" placeholder="Cari…" value="${esc(U.q)}" autocomplete="off"><select class="field" id="wf" aria-label="Filter dompet"><option value="">Semua dompet</option>${S.wallets.map(w=>`<option value="${esc(w.id)}" ${U.wallet===w.id?'selected':''}>${esc(w.name)}</option>`).join('')}</select></div>${body}`}

function vWallets(){const ws=wallets(),tot=sum(ws,w=>w.bal);
  return backTop('Dompet')+`<section class="note">${guil()}<div class="note-in"><p class="lab">Total saldo</p><p class="big">${rps(tot)}</p><div class="serial"><span>${ws.length} DOMPET</span><span>TRANSFER TIDAK DIHITUNG PENGELUARAN</span></div></div></section>
  <div class="grid2" style="margin-top:14px"><button class="btn blue" data-a="xfer">Transfer</button><button class="btn sec" data-a="wedit">+ Tambah dompet</button></div>
  ${ws.map(w=>`<button class="wcard wbig" style="--c:${esc(w.color)}" data-a="wedit" data-id="${esc(w.id)}"><span class="wi">${sv(w.kind)}</span><span><small>${esc(WK.find(k=>k[0]===w.kind)?.[1]||'')}</small><b style="font-size:17px">${esc(w.name)}</b></span><b>${rps(w.bal)}</b></button>`).join('')}
  <p class="hint">Ketuk dompet untuk mengubah nama, warna, atau menyesuaikan saldo dengan saldo asli di rekening/e-wallet.</p>`}

function vDebt(){const pp=people(),owe=sum(pp.filter(p=>p.bal>0),p=>p.bal),debt=sum(pp.filter(p=>p.bal<0),p=>-p.bal);
  return backTop('Utang & Patungan')+demoBar()+`<section class="note pat">${guil()}<div class="note-in"><p class="lab">Orang utang ke kamu</p><p class="big">${rp(owe)}</p>
  <div class="io"><div><span>Kamu utang</span><b>${rp(debt)}</b></div><div><span>Belum lunas</span><b>${pp.filter(p=>p.bal!==0).length} orang</b></div></div>
  <div class="serial"><span>BUKAN PEMASUKAN</span><span>BUKAN PENGELUARAN</span></div></div></section>
  <div class="grid2" style="margin-top:14px"><button class="btn blue" data-a="move" data-k="recv">Uang diterima</button><button class="btn sec" data-a="move" data-k="lend">Catat pinjaman</button></div>
  ${pp.length?pp.map(pcard).join(''):`<div class="card empty"><h2>Belum ada utang atau patungan</h2><p>Patungan muncul saat kamu menyalakan <b>Patungan</b> di pengeluaran. Pinjam-meminjam dicatat lewat tombol di atas.</p></div>`}`}

function vPlan(){const m=mk(today()),by=spentBy(m),bud=Object.entries(S.budgets).filter(([,v])=>v>0);
  const totB=sum(bud,([,v])=>v),totS=sum(bud,([id])=>by[id]||0);
  const gs=S.goals.map(g=>{const sv_=saved(g),pc=g.target?Math.round(sv_/g.target*100):0;let hint='';if(g.deadline&&sv_<g.target){const mm=Math.max(1,(+g.deadline.slice(0,4)-+m.slice(0,4))*12+(+g.deadline.slice(5,7)-+m.slice(5))+1);hint=`<small>Nabung ${rp((g.target-sv_)/mm)}/bulan sampai ${MSH[+g.deadline.slice(5,7)-1]} ${g.deadline.slice(0,4)}</small>`}
    return `<button class="goal" data-a="goal" data-id="${esc(g.id)}"><span class="gr">${ring(pc,56,g.color,'var(--line)')}</span><strong>${esc(g.name)}</strong><small>${rp(sv_)} dari ${rp(g.target)}</small>${pc>=100?'<small style="color:var(--grn);font-weight:800">Tercapai!</small>':hint}</button>`}).join('');
  const rs=S.recur.map(r=>({r,due:nextDue(r)})).sort((a,b)=>(a.due||'9').localeCompare(b.due||'9'));
  return top()+`<h1>Rencana</h1>
  <div class="rule" id="s-budget"><div class="rule-h"><h2>Budget ${mName(m)}</h2><button class="link" data-a="budget">Atur</button></div>
  ${bud.length?`<div class="bud ${totS>totB?'st-over':totS>=.8*totB?'st-warn':'st-ok'}"><div class="bud-t"><span>Total budget</span><span>${rp(totS)} / ${rp(totB)}</span></div><div class="track"><i style="width:${Math.min(100,totB?totS/totB*100:0)}%"></i></div></div>${bud.map(([id,v])=>budRow(id,v,by[id]||0)).join('')}`:'<p class="hint" style="margin-top:0">Belum ada budget. Ketuk <b>Atur</b> untuk memberi batas bulanan per kategori, misalnya Makan Rp1.500.000.</p>'}</div>
  <div class="rule" id="s-goal"><div class="rule-h"><h2>Target tabungan</h2><button class="link" data-a="gedit">+ Target</button></div>${gs?`<div class="goals">${gs}</div>`:'<p class="hint" style="margin-top:0">Mau nabung buat apa? HP baru, mudik, dana darurat… Buat target lalu sisihkan uang dari dompet.</p>'}</div>
  <div class="rule" id="s-bill"><div class="rule-h"><h2>Tagihan & rutin</h2><button class="link" data-a="redit">+ Rutin</button></div>${rs.length?rs.map(x=>x.due?billRow(x).replace('class="bill"',`class="bill" data-a="redit" data-id="${esc(x.r.id)}" role="button"`):'').join(''):'<p class="hint" style="margin-top:0">Kos, cicilan, langganan, atau gaji yang datang tiap bulan. Bisa dicatat otomatis atau sekadar diingatkan.</p>'}</div>`}

function vRep(){const m=U.month,s=stats(m),prev=stats(mShift(m,-1)),by=spentBy(m);
  const rows=Object.entries(by).filter(([,v])=>v>0).sort((a,b)=>b[1]-a[1]);const max=rows[0]?.[1]||1;
  const inc={};for(const t of S.tx)if(mk(t.date)===m&&t.type==='in')inc[t.category]=(inc[t.category]||0)+t.amount;
  const irows=Object.entries(inc).sort((a,b)=>b[1]-a[1]);
  const ch=prev.out?Math.round((s.out-prev.out)/prev.out*100):null;
  const ms=[...Array(6)].map((_,i)=>mShift(m,i-5)),ss=ms.map(stats),t6=Math.max(1,...ss.map(x=>Math.max(x.inn,x.out)));
  const R=60,C=2*Math.PI*R,gap=rows.length>1?3:0;let off=0;
  const segs=rows.map(([id,v])=>{const len=v/s.out*C,o=off;off+=len;return `<circle cx="80" cy="80" r="${R}" fill="none" stroke="${esc(cat(id).color)}" stroke-width="24" stroke-dasharray="${Math.max(.5,len-gap).toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${(-o).toFixed(2)}"/>`}).join('');
  const wf={};for(const t of S.tx)if(mk(t.date)===m){if(t.type==='in'){(wf[t.wallet]=wf[t.wallet]||{i:0,o:0}).i+=t.amount}else if(t.type==='out'){(wf[t.wallet]=wf[t.wallet]||{i:0,o:0}).o+=t.amount}}
  if(U.rmode==='year')return vYear();
  return top()+`<h1>Laporan</h1>${rtoggle()}${mnav()}
  <div class="figs"><div><span><i class="dot" style="background:var(--grn)"></i>Masuk</span><b style="color:var(--grn)">${rp(s.inn)}</b></div><div><span><i class="dot" style="background:var(--red)"></i>Keluar</span><b>${rp(s.out)}</b></div><div><span><i class="dot" style="background:var(--note1)"></i>Sisa</span><b style="color:${s.net<0?'var(--red)':'inherit'}">${rps(s.net)}</b></div></div>
  ${ch!==null?`<p class="hint">Pengeluaran ${ch>0?`<b style="color:var(--red)">naik ${ch}%</b>`:ch<0?`<b style="color:var(--grn)">turun ${-ch}%</b>`:'sama'} dibanding ${mName(mShift(m,-1))}.</p>`:''}
  <div class="rule"><div class="rule-h"><h2>Ke mana uangku pergi?</h2></div>${rows.length?`
  <div class="donut"><div class="dn"><svg viewBox="0 0 160 160"><circle cx="80" cy="80" r="${R}" fill="none" stroke="var(--card2)" stroke-width="24"/>${segs}</svg><div><span>Total keluar</span><b>Rp${rpS(s.out)}</b></div></div>
  <div class="dleg">${rows.slice(0,5).map(([id,v])=>`<div><i class="dot" style="background:${esc(cat(id).color)}"></i><span>${esc(cat(id).name)}</span><b>${Math.round(v/s.out*100)}%</b></div>`).join('')}${rows.length>5?`<div class="mut"><i class="dot" style="background:var(--card2)"></i><span>+${rows.length-5} lainnya</span></div>`:''}</div></div>
  <div class="bars" style="margin-top:12px">${rows.map(([id,v])=>{const c=cat(id),b=S.budgets[id];return `<div class="br">${mono(c)}<div><div class="br-t"><span>${esc(c.name)}</span><b>${rp(v)}</b></div><div class="track"><i style="--c:${esc(c.color)};width:${Math.max(3,v/max*100)}%"></i></div>${b?`<small class="${v>b?'':'mut'}" style="${v>b?'color:var(--red);font-weight:700':''}">Budget ${rp(b)} · ${v>b?'lebih '+rp(v-b):'sisa '+rp(b-v)}</small>`:''}</div></div>`}).join('')}</div>`:'<p class="mut">Belum ada pengeluaran bulan ini.</p>'}</div>
  ${irows.length?`<div class="rule"><div class="rule-h"><h2>Sumber pemasukan</h2></div><div class="bars">${irows.map(([id,v])=>{const c=cat(id);return `<div class="br">${mono(c)}<div><div class="br-t"><span>${esc(c.name)}</span><b style="color:var(--grn)">${rp(v)}</b></div><div class="track"><i style="--c:${esc(c.color)};width:${Math.max(3,v/s.inn*100)}%"></i></div></div></div>`}).join('')}</div></div>`:''}
  ${Object.keys(wf).length?`<div class="rule"><div class="rule-h"><h2>Per dompet</h2></div>${Object.entries(wf).map(([id,x])=>{const w=wal(id);return `<div class="setrow"><span style="display:flex;align-items:center;gap:10px"><span class="wchip" style="--c:${esc(w.color)};padding:0;box-shadow:none;background:none"><span class="wi">${sv(w.kind)}</span></span><b>${esc(w.name)}</b></span><span style="text-align:right;white-space:nowrap"><b style="color:var(--grn)">+${rpS(x.i)}</b> <b>−${rpS(x.o)}</b></span></div>`}).join('')}</div>`:''}
  ${repExtra(m)}<div class="rule"><div class="rule-h"><h2>6 bulan terakhir</h2></div><div class="cols">${ms.map((x,i)=>`<div class="col ${x===m?'cur':''}"><em>${x===m&&ss[i].net?(ss[i].net<0?'−':'+')+rpS(ss[i].net):''}</em><div class="pair"><i class="in" style="height:${ss[i].inn/t6*100}%"></i><i class="out" style="height:${ss[i].out/t6*100}%"></i></div><small>${MSH[+x.slice(5)-1]}</small></div>`).join('')}</div>
  <div class="legend"><span><i class="dot" style="background:var(--grn)"></i>Masuk</span><span><i class="dot" style="background:var(--red)"></i>Keluar (bagianmu)</span></div></div>`}

function render(){applyTheme();const V={home:vHome,hist:vHist,plan:vPlan,rep:vRep,debt:vDebt,wallets:vWallets}[U.view]||vHome;$('#app').innerHTML=V();
  const tv={debt:'home',wallets:'home'}[U.view]||U.view;document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('on',b.dataset.v===tv))}
function applyTheme(){const r=document.documentElement;if(S.theme==='auto')r.removeAttribute('data-theme');else r.dataset.theme=S.theme}

/* ================= overlays ================= */
function sheet(html){const cur=$('#layer .sheet');if(cur){const y=cur.scrollTop;cur.innerHTML='<div class="grab"></div>'+html;cur.scrollTop=y;return cur}$('#layer').innerHTML=`<div class="ov" data-a="ovclose"><div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${html}</div></div>`;return $('#layer .sheet')}
const close=()=>{$('#layer').innerHTML='';F=null};
const head=t=>`<div class="sh-h"><h2>${t}</h2><button class="link" data-a="close" style="min-height:44px">Tutup</button></div>`;
function ask(title,msg,ok,danger){return new Promise(res=>{const d=document.createElement('div');d.className='ov';d.style.zIndex=50;d.style.alignItems='center';
  d.innerHTML=`<div class="dlg" role="alertdialog"><h2>${esc(title)}</h2><p>${esc(msg)}</p><div class="grid2"><button class="btn sec" data-r="0">Batal</button><button class="btn ${danger?'dan':'pri'}" data-r="1">${esc(ok)}</button></div></div>`;
  d.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('[data-r]');if(b||e.target===d){d.remove();res(!!b&&b.dataset.r==='1')}});document.body.appendChild(d)})}
let toastT;function toast(msg,undo){document.querySelector('.toast')?.remove();clearTimeout(toastT);const t=document.createElement('div');t.className='toast';t.innerHTML=`<span>${esc(msg)}</span>${undo?'<button>Urungkan</button>':''}`;
  if(undo)t.querySelector('button').onclick=()=>{undo();t.remove()};document.body.appendChild(t);toastT=setTimeout(()=>t.remove(),5000)}
const wchips=(id,sel,excl)=>`<div class="wchips" id="${id}">${wallets().filter(w=>w.id!==excl).map(w=>`<button class="wchip ${w.id===sel?'on':''}" style="--c:${esc(w.color)}" data-a="wpick" data-f="${id}" data-id="${esc(w.id)}"><span class="wi">${sv(w.kind)}</span><span><b>${esc(w.name)}</b><small>${rps(w.bal)}</small></span></button>`).join('')}</div>`;
const amtIn=(id,v,lab='Jumlah')=>`<label class="amtin"><span>Rp</span><input id="${id}" class="money" inputmode="numeric" placeholder="0" value="${dots(v)}" autocomplete="off" aria-label="${lab}"></label>`;

/*FORM*/
function compress(file){return new Promise((res,rej)=>{const img=new Image(),url=URL.createObjectURL(file);img.onload=()=>{const k=Math.min(1,1280/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);res(c.toDataURL('image/jpeg',.72))};img.onerror=()=>{URL.revokeObjectURL(url);rej()};img.src=url})}
function viewPhoto(src){const v=document.createElement('div');v.className='viewer';v.innerHTML=`<img src="${src}" alt="Foto struk"><button>Tutup</button>`;v.onclick=()=>v.remove();document.body.appendChild(v)}

/* ---------- people & loans ---------- */
function openPerson(n){const p=people().find(x=>key(x.name)===key(n));if(!p)return close();
  sheet(head(esc(p.name))+`<p class="lab">${p.bal>0?'Utang ke kamu':p.bal<0?'Kamu utang ke dia':'Status'}</p><p class="big" style="font-size:42px;color:${p.bal>0?'var(--pat)':p.bal<0?'var(--red)':'var(--grn)'}">${p.bal===0?'Lunas':rp(p.bal)}</p>
  ${p.due?`<p class="hint">Jatuh tempo terdekat: <b>${dLong(p.due)}</b></p>`:''}
  <div class="grid2" style="margin-top:14px"><button class="btn blue" data-a="move" data-k="recv" data-n="${esc(p.name)}">Terima uang</button><button class="btn sec" data-a="move" data-k="repay" data-n="${esc(p.name)}">Bayar ke dia</button></div>
  <div class="rule"><div class="list">${p.items.map(i=>i.k==='tx'?`<button class="row" data-a="edit" data-id="${esc(i.t.id)}">${mono(cat(i.t.category))}<span class="mid"><b>${esc(i.t.note||cat(i.t.category).name)}</b><small>Patungan · ${dLabel(i.date)} · total ${rp(i.t.amount)}</small></span><span class="amt" style="color:var(--pat)">+${rp(i.s)}<small>bagian dia</small></span></button>`
   :(()=>{const y=i.y,s=DELTA[y.kind][0];return `<div class="row">${ico(y.kind==='recv'?'ok':y.kind==='lend'?'debt':y.kind==='borrow'?'debt':'xfer',y.kind==='recv'?'#0f9e7b':y.kind==='borrow'?'#e8433a':'#3557e0')}<span class="mid"><b>${KIND[y.kind]}</b><small>${dLabel(i.date)} · ${esc(wal(y.wallet).name)}${y.note?' · '+esc(y.note):''}${y.due?' · tempo '+dShort(y.due):''}</small></span><span class="amt" style="color:${s<0?'var(--grn)':'var(--pat)'}">${s<0?'−':'+'}${rp(y.amount)}<button class="del" data-a="paydel" data-id="${esc(y.id)}">Hapus</button></span></div>`})()).join('')}</div></div>
  <p class="hint">+ menambah utang dia ke kamu, − menguranginya.</p>`)}
let M=null;
function openMove(kind,n){const p=n?people().find(x=>key(x.name)===key(n)):null;
  let amt=0;if(p){if(kind==='recv'&&p.bal>0)amt=p.bal;if(kind==='repay'&&p.bal<0)amt=-p.bal}
  M={kind,person:p?p.name:(n||''),amount:amt,wallet:S.lastWallet,date:today(),due:'',note:''};drawMove()}
function drawMove(){const k=M.kind,loan=k==='lend'||k==='borrow';
  const desc={recv:'Orang bayar/transfer ke kamu (patungan, cicilan utang, titipan). Masuk ke dompet, bukan pemasukan.',repay:'Kamu bayar utangmu ke orang lain. Keluar dari dompet, bukan pengeluaran.',lend:'Kamu meminjamkan uang ke orang lain. Keluar dari dompet, jadi piutang.',borrow:'Kamu meminjam uang dari orang lain. Masuk ke dompet, jadi utang.'}[k];
  sheet(head('Utang & pembayaran')+`<div class="seg s4">${[['recv','Terima uang'],['repay','Bayar utang'],['lend','Pinjamkan'],['borrow','Pinjam']].map(([a,l])=>`<button class="${k===a?'on x':''}" data-a="mkind" data-k="${a}">${l}</button>`).join('')}</div>
  <p class="sub" style="margin-top:10px">${desc}</p>
  <span class="lbl">${k==='recv'?'Dari siapa':k==='repay'?'Ke siapa':k==='lend'?'Dipinjamkan ke':'Pinjam dari'}</span><input class="field" id="m-person" list="m-people" value="${esc(M.person)}" placeholder="Nama" autocomplete="off"><datalist id="m-people">${names().map(x=>`<option value="${esc(x)}">`).join('')}</datalist>
  ${amtIn('m-amt',M.amount)}
  <span class="lbl">${k==='recv'||k==='borrow'?'Masuk ke dompet':'Dari dompet'}</span>${wchips('mw',M.wallet)}
  <div class="grid2"><div><span class="lbl">Tanggal</span><input class="field" id="m-date" type="date" value="${esc(M.date)}" max="${today()}"></div>${loan?`<div><span class="lbl">Jatuh tempo (opsional)</span><input class="field" id="m-due" type="date" value="${esc(M.due)}"></div>`:'<div></div>'}</div>
  <span class="lbl">Catatan</span><input class="field" id="m-note" value="${esc(M.note)}" placeholder="Contoh: transfer listrik" autocomplete="off" maxlength="80">
  <p class="err" id="m-err"></p><div class="actions"><button class="btn blue" data-a="msave">Simpan</button></div>`)}
function readMove(){if(!M||!$('#m-amt'))return;M.person=$('#m-person').value;M.amount=digits($('#m-amt').value);M.date=$('#m-date').value||today();M.due=$('#m-due')?.value||'';M.note=$('#m-note').value.trim()}
function saveMove(){readMove();const n=M.person.trim();if(!n)return $('#m-err').textContent='Isi nama orangnya.';if(!M.amount)return $('#m-err').textContent='Isi jumlahnya.';
  if(dup(['mv',M.kind,n,M.amount].join('|')))return;
  const ex=people().find(p=>key(p.name)===key(n));const person=ex?ex.name:n;const loan=M.kind==='lend'||M.kind==='borrow';
  S.pay.push({id:uid(),kind:M.kind,person,amount:M.amount,date:M.date,wallet:M.wallet,note:M.note,...(loan&&M.due?{due:M.due}:{}),at:Date.now()});S.lastWallet=M.wallet;M=null;commit();openPerson(person);toast('Dicatat')}

/* ---------- wallets ---------- */
let W=null;
function openWallet(id){const w=id?wallets().find(x=>x.id===id):null;W=w?{id:w.id,name:w.name,kind:w.kind,color:w.color,bal:w.bal,orig:w.bal}:{id:null,name:'',kind:'bank',color:COLORS[9],bal:0,orig:0};drawWallet()}
function drawWallet(){sheet(head(W.id?'Ubah dompet':'Tambah dompet')+`<span class="lbl" style="margin-top:0">Nama</span><input class="field" id="w-name" value="${esc(W.name)}" placeholder="Contoh: BCA, GoPay, Dana, Tunai" maxlength="24" autocomplete="off">
  <span class="lbl">Jenis</span><div class="seg s4">${WK.map(([k,l])=>`<button class="${W.kind===k?'on':''}" data-a="wkind" data-k="${k}"><svg viewBox="0 0 24 24" width="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:block;margin:0 auto 2px">${ICON[k]}</svg>${l}</button>`).join('')}</div>
  <span class="lbl">Warna</span><div class="palette">${COLORS.map(c=>`<button style="--c:${c}" class="${W.color===c?'on':''}" data-a="wcolor" data-k="${c}" aria-label="Warna ${c}"></button>`).join('')}</div>
  <span class="lbl">${W.id?'Saldo saat ini':'Saldo awal'}</span>${amtIn('w-bal',Math.abs(W.bal),'Saldo')}
  <label class="chk"><input type="checkbox" id="w-neg" ${W.bal<0?'checked':''}> Saldo minus (misalnya kartu kredit/paylater)</label>
  ${W.id?'<p class="sub">Kalau saldo di sini beda dengan saldo asli di rekening/e-wallet, ubah angkanya. App menyesuaikan saldo awal; riwayat transaksi tidak berubah.</p>':''}
  <p class="err" id="w-err"></p><div class="actions"><button class="btn pri" data-a="wsave">Simpan</button>${W.id?'<button class="btn dan" data-a="wdel">Hapus dompet</button>':''}</div>`)}
function readWallet(){if(!W||!$('#w-name'))return;W.name=$('#w-name').value;W.bal=digits($('#w-bal').value)*($('#w-neg').checked?-1:1)}
function saveWallet(){readWallet();const n=W.name.trim();if(!n)return $('#w-err').textContent='Isi nama dompet.';
  if(S.wallets.some(w=>w.id!==W.id&&key(w.name)===key(n)))return $('#w-err').textContent='Nama dompet sudah dipakai.';
  if(W.id){const w=S.wallets.find(x=>x.id===W.id);w.name=n;w.kind=W.kind;w.color=W.color;w.init=(w.init||0)+(W.bal-W.orig)}
  else S.wallets.push({id:'w'+uid(),name:n,kind:W.kind,color:W.color,init:W.bal});
  W=null;close();commit();toast('Dompet disimpan')}
async function delWallet(){const id=W.id;const used=S.tx.some(t=>t.wallet===id||t.from===id||t.to===id)||S.pay.some(p=>p.wallet===id)||S.gtx.some(g=>g.wallet===id)||S.recur.some(r=>r.wallet===id);
  if(used)return $('#w-err').textContent='Dompet ini sudah dipakai di transaksi, jadi tidak bisa dihapus. Pindahkan saldonya lewat Transfer kalau sudah tidak dipakai.';
  if(S.wallets.length<=1)return $('#w-err').textContent='Minimal harus ada satu dompet.';
  if(!await ask('Hapus dompet?',`Dompet "${W.name}" akan dihapus.`,'Hapus',true))return;S.wallets=S.wallets.filter(w=>w.id!==id);if(S.lastWallet===id)S.lastWallet=S.wallets[0].id;W=null;close();commit()}

/* ---------- budget ---------- */
function openBudget(){const m=mk(today()),by=spentBy(m);sheet(head('Atur budget bulanan')+`<p class="sub" style="margin-top:0">Kosongkan kalau kategori itu tidak perlu dibatasi. Angka di bawah nama = pengeluaran bulan ini.</p>
  ${S.cats.filter(c=>c.type==='out').map(c=>`<div class="setrow"><span style="display:flex;align-items:center;gap:10px;min-width:0">${mono(c)}<span><b style="display:block">${esc(c.name)}</b><small class="mut">${rp(by[c.id]||0)}</small></span></span><input class="field money" style="width:46%;text-align:right" inputmode="numeric" data-bud="${esc(c.id)}" value="${dots(S.budgets[c.id]||0)}" placeholder="Rp0" autocomplete="off"></div>`).join('')}
  <div class="actions"><button class="btn pri" data-a="bsave">Simpan budget</button></div>`)}
function saveBudget(){const b={};document.querySelectorAll('[data-bud]').forEach(i=>{const v=digits(i.value);if(v)b[i.dataset.bud]=v});S.budgets=b;close();commit();toast('Budget disimpan')}

/* ---------- goals ---------- */
let G=null;
function openGoalEdit(id){const g=id?S.goals.find(x=>x.id===id):null;G=g?{...g}:{id:null,name:'',target:0,color:COLORS[8],deadline:''};drawGoalEdit()}
function drawGoalEdit(){sheet(head(G.id?'Ubah target':'Target tabungan baru')+`<span class="lbl" style="margin-top:0">Nabung untuk</span><input class="field" id="g-name" value="${esc(G.name)}" placeholder="Contoh: HP baru, mudik, dana darurat" maxlength="30" autocomplete="off">
  <span class="lbl">Target</span>${amtIn('g-target',G.target,'Target')}
  <span class="lbl">Tercapai bulan (opsional)</span><input class="field" id="g-dl" type="month" value="${esc(G.deadline)}" min="${mk(today())}">
  <span class="lbl">Warna</span><div class="palette">${COLORS.map(c=>`<button style="--c:${c}" class="${G.color===c?'on':''}" data-a="gcolor" data-k="${c}" aria-label="Warna ${c}"></button>`).join('')}</div>
  <p class="err" id="g-err"></p><div class="actions"><button class="btn pri" data-a="gsave">Simpan</button>${G.id?'<button class="btn dan" data-a="gdel">Hapus target</button>':''}</div>`)}
function readGoal(){if(!G||!$('#g-name'))return;G.name=$('#g-name').value;G.target=digits($('#g-target').value);G.deadline=$('#g-dl').value}
function saveGoal(){readGoal();if(!G.name.trim())return $('#g-err').textContent='Isi nama target.';if(!G.target)return $('#g-err').textContent='Isi jumlah target.';
  const g={id:G.id||'g'+uid(),name:G.name.trim(),target:G.target,color:G.color,deadline:G.deadline||''};
  if(G.id)Object.assign(S.goals.find(x=>x.id===G.id),g);else S.goals.push(g);const id=g.id;G=null;commit();openGoal(id)}
let GM=null;
function openGoal(id){const g=S.goals.find(x=>x.id===id);if(!g)return close();const s=saved(g),pc=g.target?Math.round(s/g.target*100):0;GM=GM&&GM.goal===id?GM:{goal:id,dir:1,amount:0,wallet:S.lastWallet};
  const hist=sorted(S.gtx.filter(x=>x.goal===id));
  sheet(head(esc(g.name))+`<div style="display:flex;gap:16px;align-items:center"><span class="gr" style="width:96px;height:96px;flex:none">${ring(pc,96,g.color,'var(--line)')}</span><div><p class="lab">Terkumpul</p><p class="big" style="font-size:32px">${rp(s)}</p><p class="sub">dari ${rp(g.target)}${g.target>s?' · kurang '+rp(g.target-s):''}</p></div></div>
  <div class="seg" style="margin-top:16px"><button class="${GM.dir>0?'on i':''}" data-a="gdir" data-k="1">Setor</button><button class="${GM.dir<0?'on o':''}" data-a="gdir" data-k="-1">Ambil</button></div>
  ${amtIn('gm-amt',GM.amount)}<span class="lbl">${GM.dir>0?'Dari dompet':'Kembali ke dompet'}</span>${wchips('gw',GM.wallet)}
  <p class="err" id="gm-err"></p><div class="actions"><button class="btn pri" data-a="gmsave">${GM.dir>0?'Setor ke tabungan':'Ambil dari tabungan'}</button><button class="btn sec" data-a="gedit" data-id="${esc(id)}">Ubah target</button></div>
  ${hist.length?`<div class="rule"><div class="list">${hist.map(x=>`<div class="row">${ico(x.amount>0?'goal':'xfer',x.amount>0?g.color:'#8a8f98')}<span class="mid"><b>${x.amount>0?'Setor':'Ambil'}</b><small>${dLabel(x.date)} · ${esc(wal(x.wallet).name)}</small></span><span class="amt">${x.amount>0?'+':'−'}${rp(x.amount)}<button class="del" data-a="gtdel" data-id="${esc(x.id)}">Hapus</button></span></div>`).join('')}</div></div>`:''}
  <p class="hint">Uang yang disetor dipindah dari dompet ke tabungan, jadi tidak dihitung sebagai pengeluaran.</p>`)}
function saveGM(){const a=digits($('#gm-amt').value);if(!a)return $('#gm-err').textContent='Isi jumlahnya.';const g=S.goals.find(x=>x.id===GM.goal);
  if(GM.dir<0&&a>saved(g))return $('#gm-err').textContent='Lebih besar dari isi tabungan.';
  if(dup(['gm',GM.goal,GM.dir,a].join('|')))return;
  S.gtx.push({id:uid(),goal:GM.goal,amount:a*GM.dir,wallet:GM.wallet,date:today(),at:Date.now()});S.lastWallet=GM.wallet;const id=GM.goal;GM.amount=0;commit();openGoal(id);toast(GM.dir>0?'Disetor ke tabungan':'Diambil dari tabungan')}

/* ---------- recurring ---------- */
let R=null;
function openRecur(id){const r=id?S.recur.find(x=>x.id===id):null;R=r?{...r}:{id:null,type:'out',amount:0,category:'tagihan',wallet:S.lastWallet,note:'',day:Math.min(28,+today().slice(8)),auto:false};drawRecur()}
function drawRecur(){const cs=S.cats.filter(c=>c.type===R.type);if(!cs.some(c=>c.id===R.category))R.category=cs[0].id;
  sheet(head(R.id?'Ubah rutin':'Tagihan / transaksi rutin')+`<div class="seg"><button class="${R.type==='out'?'on o':''}" data-a="rtype" data-k="out">Keluar</button><button class="${R.type==='in'?'on i':''}" data-a="rtype" data-k="in">Masuk</button></div>
  <span class="lbl">Nama</span><input class="field" id="r-note" value="${esc(R.note)}" placeholder="${R.type==='out'?'Contoh: Kos, Cicilan motor, Netflix':'Contoh: Gaji'}" maxlength="40" autocomplete="off">
  ${amtIn('r-amt',R.amount)}
  <span class="lbl">Kategori</span><div class="cgrid">${cs.map(c=>`<button class="cbtn ${c.id===R.category?'on':''}" style="--c:${esc(c.color)}" data-a="rcat" data-id="${esc(c.id)}">${mono(c)}${esc(c.name)}</button>`).join('')}</div>
  <span class="lbl">${R.type==='out'?'Bayar pakai':'Masuk ke'}</span>${wchips('rw',R.wallet)}
  <span class="lbl">Tiap tanggal</span><select class="field" id="r-day">${[...Array(28)].map((_,i)=>`<option value="${i+1}" ${R.day===i+1?'selected':''}>Tanggal ${i+1} setiap bulan</option>`).join('')}</select>
  <button class="sw" data-a="rauto"><span><b>Catat otomatis</b><small>${R.auto?'Langsung tercatat saat tanggalnya tiba':'Mati: hanya diingatkan di Beranda, kamu yang ketuk Catat'}</small></span><span class="tog ${R.auto?'on':''}"></span></button>
  <p class="err" id="r-err"></p><div class="actions"><button class="btn pri" data-a="rsave">Simpan</button>${R.id?`${!R.auto&&nextDue(R)?'<button class="btn sec" data-a="rskip">Lewati bulan ini</button>':''}<button class="btn dan" data-a="rdel">Hapus rutin</button>`:''}</div>`)}
function readRecur(){if(!R||!$('#r-amt'))return;R.note=$('#r-note').value.trim();R.amount=digits($('#r-amt').value);R.day=+$('#r-day').value}
function saveRecur(){readRecur();if(!R.note)return $('#r-err').textContent='Isi nama tagihannya.';if(!R.amount)return $('#r-err').textContent='Isi jumlahnya.';
  const t=today(),ym=mk(t);
  if(R.id){const r=S.recur.find(x=>x.id===R.id);Object.assign(r,{type:R.type,amount:R.amount,category:R.category,wallet:R.wallet,note:R.note,day:R.day,auto:R.auto})}
  else S.recur.push({id:'r'+uid(),type:R.type,amount:R.amount,category:R.category,wallet:R.wallet,note:R.note,day:R.day,auto:R.auto,start:R.day>=+t.slice(8)?ym:mShift(ym,1),done:[]});
  R=null;runRecur();close();commit();toast('Rutin disimpan')}

/* ---------- settings ---------- */
let NC={type:'out',color:COLORS[0]};
function openSettings(){const used=new Set(S.tx.map(t=>t.category).concat(S.recur.map(r=>r.category)));
  const catList=ty=>S.cats.filter(c=>c.type===ty).map(c=>`<div class="setrow"><span style="display:flex;align-items:center;gap:10px">${mono(c)}${esc(c.name)}</span>${used.has(c.id)||c.id==='admin'?'<small class="mut">dipakai</small>':`<button class="del" data-a="catdel" data-id="${esc(c.id)}">Hapus</button>`}</div>`).join('');
  sheet(head('Pengaturan')+`<span class="lbl" style="margin-top:0">Tampilan</span><div class="seg s3">${[['auto','Otomatis'],['light','Terang'],['dark','Gelap']].map(([k,l])=>`<button class="${S.theme===k?'on':''}" data-a="theme" data-k="${k}">${l}</button>`).join('')}</div>
  <div class="rule"><h2>Jatah aman</h2><span class="lbl">Tanggal gajian</span><select class="field" id="payday"><option value="0" ${!S.payday?'selected':''}>Akhir bulan</option>${[...Array(28)].map((_,i)=>`<option value="${i+1}" ${S.payday===i+1?'selected':''}>Tanggal ${i+1}</option>`).join('')}</select><p class="hint">Jatah aman = (total saldo − tagihan sebelum gajian) ÷ sisa hari sampai gajian.</p></div>
  <div class="rule"><h2>Kunci PIN</h2><p class="hint">${S.pin?'PIN aktif. App terkunci saat dibuka dan setelah ditinggal 1 menit.':'Kunci app dengan PIN 4–6 angka.'} Kalau lupa PIN, data tidak bisa dibuka lagi, jadi simpan backup.</p><div class="actions">${S.pin?'<button class="btn sec" data-a="pinset">Ganti PIN</button><button class="btn dan" data-a="pinoff">Matikan PIN</button>':'<button class="btn sec" data-a="pinset">Aktifkan PIN</button>'}</div></div>
  <div class="rule"><h2>Kategori keluar</h2>${catList('out')}</div><div class="rule"><h2>Kategori masuk</h2>${catList('in')}</div>
  <div class="rule"><h2>Tambah kategori</h2><div class="seg" style="margin-top:10px"><button class="${NC.type==='out'?'on o':''}" data-a="nctype" data-k="out">Keluar</button><button class="${NC.type==='in'?'on i':''}" data-a="nctype" data-k="in">Masuk</button></div>
  <input class="field" id="nc-name" placeholder="Nama kategori" style="margin-top:10px" maxlength="24" autocomplete="off"><div class="palette">${COLORS.map(c=>`<button style="--c:${c}" class="${NC.color===c?'on':''}" data-a="nccolor" data-k="${c}" aria-label="Warna ${c}"></button>`).join('')}</div>
  <div class="actions"><button class="btn sec" data-a="ncadd">Tambah kategori</button></div></div>
  <div class="rule"><h2>Data</h2><p class="hint">Data tersimpan hanya di HP ini. Buat backup rutin (termasuk foto struk) supaya aman.</p>${PERSISTED===true?'<p class="hint"><b>Penyimpanan permanen aktif</b> — data tidak dihapus iPhone saat penyimpanan penuh.</p>':PERSISTED===false?'<p class="hint"><b>Penyimpanan permanen belum aktif.</b> Buka aplikasi dari ikon di Layar Utama (bukan dari Safari atau link WhatsApp) agar data tidak terhapus.</p>':''}<div class="actions"><button class="btn sec" data-a="csv">Export CSV (Excel)</button><button class="btn sec" data-a="backup">Backup data (JSON)</button><label class="btn sec">Restore dari backup<input type="file" id="restore" accept=".json,application/json" hidden></label><button class="btn dan" data-a="wipe">Hapus semua data</button></div></div>`)}
function download(name,text,type){try{const b=new Blob([text],{type}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},800);toast('File '+name+' dibuat')}catch(e){toast('Gagal membuat file')}}
function csv(){const q=v=>{v=String(v??'');return/[",\n;]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
  const L=[['Tanggal','Jenis','Kategori','Dompet','Ke dompet','Total','Bagianku','Biaya admin','Orang','Bagian orang','Catatan','Tag']];
  for(const t of sorted(S.tx).reverse())L.push(t.type==='xfer'?[t.date,'Transfer','',wal(t.from).name,wal(t.to).name,t.amount,'',t.fee||'','','',t.note||'',tagStr(t.tags)]:[t.date,t.type==='out'?'Keluar':'Masuk',cat(t.category).name,wal(t.wallet).name,'',t.amount,mine(t),'',(t.splits||[]).map(x=>x.person).join('; '),(t.splits||[]).map(x=>x.amount).join('; '),t.note||'',tagStr(t.tags)]);
  for(const y of sorted(S.pay).reverse())L.push([y.date,KIND[y.kind],'',wal(y.wallet).name,'',y.amount,'','',y.person,'',y.note||'']);
  for(const g of sorted(S.gtx).reverse())L.push([g.date,g.amount>0?'Setor tabungan':'Ambil tabungan',(S.goals.find(x=>x.id===g.goal)||{}).name||'',wal(g.wallet).name,'',Math.abs(g.amount),'','','','','']);
  download('dompetku-'+today()+'.csv','﻿'+L.map(r=>r.map(q).join(',')).join('\n'),'text/csv')}

/* ---------- PIN ---------- */
async function hashPin(p){const str='dompetku:'+p;try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(str));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){let h=5381;for(const c of str)h=((h<<5)+h+c.charCodeAt(0))>>>0;return 'f'+h.toString(16)}}
let PIN=null;
function showLock(mode){PIN={mode,val:'',first:''};drawLock()}
function drawLock(msg){let el=$('#lock');if(!el){el=document.createElement('div');el.id='lock';document.body.appendChild(el)}
  const t={unlock:'Masukkan PIN',set:PIN.first?'Ulangi PIN baru':'Buat PIN baru (4–6 angka)',off:'Masukkan PIN untuk mematikan'}[PIN.mode];
  el.innerHTML=`<span class="brand" style="color:#fff"><i style="background:rgba(255,255,255,.2)"></i>Dompetku</span><h2>${t}</h2><div class="pdots">${[...Array(PIN.mode==='set'?Math.max(4,Math.min(6,PIN.val.length+1)):(S.pinLen||4))].map((_,i)=>`<i class="${i<PIN.val.length?'f':''}"></i>`).join('')}</div><p>${esc(msg||'')}</p>
  <div class="keys">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-pk="${n}">${n}</button>`).join('')}<button class="t" data-pk="x">${PIN.mode==='unlock'?'':'Batal'}</button><button data-pk="0">0</button><button class="t" data-pk="b">Hapus</button></div>
  ${PIN.mode==='set'?'<button class="mini ghost" data-pk="ok" style="margin-top:4px;min-width:120px">Lanjut</button>':''}`}
async function pinKey(k){const P=PIN;if(!P)return;
  if(k==='x'){if(P.mode!=='unlock'){$('#lock')?.remove();PIN=null}return}
  if(k==='b'){P.val=P.val.slice(0,-1);return drawLock()}
  if(k==='ok'){if(P.val.length<4)return drawLock('PIN minimal 4 angka');if(!P.first){P.first=P.val;P.val='';return drawLock()}if(P.val!==P.first){P.first='';P.val='';return drawLock('PIN tidak sama, ulangi')}S.pin=await hashPin(P.val);S.pinLen=P.val.length;save();$('#lock').remove();PIN=null;toast('PIN aktif');if($('#layer .sheet'))openSettings();return}
  if(P.val.length>=6)return;P.val+=k;drawLock();
  if(P.mode!=='set'&&P.val.length>=(S.pinLen||4)){const h=await hashPin(P.val);if(h===S.pin){$('#lock').remove();PIN=null;if(P.mode==='off'){S.pin=null;S.pinLen=0;save();toast('PIN dimatikan');if($('#layer .sheet'))openSettings()}}else{P.val='';drawLock('PIN salah');const d=$('#lock .pdots');d&&d.classList.add('shake')}}}
let hiddenAt=0;
document.addEventListener('visibilitychange',()=>{if(document.hidden)hiddenAt=Date.now();else{if(S.pin&&!PIN&&Date.now()-hiddenAt>60000)showLock('unlock');if(runRecur())render()}});

/*FEATURES*/
/* ---------- demo ---------- */
function demo(){const d=today(),m=mk(d),day=+d.slice(8),Dd=n=>m+'-'+pad(Math.max(1,Math.min(day,n))),pm=mShift(m,-1),P=n=>pm+'-'+pad(n);let at=1;
  const [cash,bank,ew]=S.wallets.map(w=>w.id);
  S.wallets[0].init+=250000;S.wallets[1].init+=1200000;S.wallets[2].init+=80000;S.wallets.forEach(w=>w.demoInit=(w.demoInit||0)+({[cash]:250000,[bank]:1200000,[ew]:80000}[w.id]||0));
  const T=(type,amount,category,note,date,wallet,split,tags)=>S.tx.push({id:uid(),type,amount,category,note,date,wallet,...(split?{splits:Array.isArray(split)?split:[split]}:{}),...(tags?{tags}:{}),at:at++,demo:true});
  T('in',3500000,'gaji','Gaji bulanan',P(1),bank);T('in',1800000,'komisi','Komisi bulan lalu',P(28),cash);T('out',1000000,'listrik','Token listrik',P(3),bank,{person:'Budi',amount:400000});T('out',1250000,'makan','Makan sebulan',P(20),cash);T('out',450000,'transport','Bensin',P(15),cash);
  T('in',3500000,'gaji','Gaji bulanan',Dd(1),bank);T('in',600000,'komisi','Komisi minggu 1',Dd(2),cash);
  T('out',1000000,'listrik','Bayar listrik kos',Dd(2),bank,{person:'Budi',amount:400000});T('out',28000,'makan','Bakso depan klinik',Dd(day),cash);T('out',15000,'makan','Kopi susu',Dd(day),ew);T('out',50000,'transport','Bensin',Dd(2),cash);T('out',100000,'pulsa','Paket data',Dd(1),ew);T('out',185000,'belanja','Sabun & sampo',Dd(2),bank);T('out',360000,'makan','Makan bareng teman klinik',P(22),bank,[{person:'Rina',amount:90000},{person:'Dewi',amount:90000},{person:'Sari',amount:90000}],['nongkrong']);T('out',250000,'belanja','Kado ulang tahun',P(18),cash,null,['kado']);T('out',120000,'hiburan','Nonton + popcorn',P(25),ew,null,['nongkrong']);
  if(!S.tpl.length){S.tpl.push({id:'tdemo1',name:'Kopi susu',type:'out',amount:15000,category:'makan',wallet:ew,note:'Kopi susu',tags:[],splits:[],demo:true},{id:'tdemo2',name:'Bensin',type:'out',amount:30000,category:'transport',wallet:cash,note:'Bensin',tags:[],splits:[],demo:true},{id:'tdemo3',name:'Makan siang',type:'out',amount:0,category:'makan',wallet:cash,note:'Makan siang',tags:[],splits:[],demo:true})}
  S.tx.push({id:uid(),type:'xfer',amount:200000,from:bank,to:ew,fee:1000,note:'Isi saldo e-wallet',date:Dd(1),at:at++,demo:true});
  S.pay.push({id:uid(),kind:'recv',person:'Budi',amount:400000,date:P(4),wallet:bank,note:'Transfer listrik',at:at++,demo:true});
  S.pay.push({id:uid(),kind:'lend',person:'Rina',amount:150000,date:Dd(1),wallet:cash,note:'Pinjam buat ongkos',due:addDays(d,5),at:at++,demo:true});
  if(!Object.keys(S.budgets).length){S.budgets={makan:1500000,transport:500000,belanja:400000};S.demoBud=true}
  if(!S.recur.length){S.recur.push({id:'rdemo1',type:'out',amount:750000,category:'tagihan',wallet:bank,note:'Kos',day:Math.min(28,day+3),auto:false,start:m,done:[],demo:true},{id:'rdemo2',type:'out',amount:54000,category:'hiburan',wallet:ew,note:'Netflix',day:Math.min(28,day+6),auto:true,start:m,done:[],demo:true})}
  if(!S.goals.length){S.goals.push({id:'gdemo',name:'HP baru',target:4000000,color:'#0f9e7b',deadline:mShift(m,5),demo:true});S.gtx.push({id:uid(),goal:'gdemo',amount:900000,wallet:bank,date:Dd(1),at:at++,demo:true})}
  S.mem.listrik={people:[{person:'Budi',ratio:.4}]};commit();toast('Data contoh dimuat')}
function undemo(){S.tx=S.tx.filter(t=>!t.demo);S.pay=S.pay.filter(p=>!p.demo);S.gtx=S.gtx.filter(g=>!g.demo);S.goals=S.goals.filter(g=>!g.demo);S.recur=S.recur.filter(r=>!r.demo);S.tpl=S.tpl.filter(t=>!t.demo);
  if(S.demoBud){S.budgets={};delete S.demoBud}for(const w of S.wallets){if(w.demoInit){w.init-=w.demoInit;delete w.demoInit}}S.mem={};commit();toast('Data contoh dihapus')}

/* ================= events ================= */
const readAll=()=>{readForm();readMove();readWallet();readGoal();readRecur()};
document.addEventListener('click',async e=>{
  const pk=e.target.closest('[data-pk]');if(pk){pinKey(pk.dataset.pk);return}
  const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
  if(a==='ovclose'){if(e.target===b)close();return}
  if(b.tagName==='A')e.preventDefault();
  readAll();
  switch(a){
  case 'go':{const v=b.dataset.v;if(v==='debt'||v==='wallets')U.back=U.view==='debt'||U.view==='wallets'?U.back:U.view;U.view=v;close();render();const s=b.dataset.s;if(s)setTimeout(()=>$('#s-'+s)?.scrollIntoView({behavior:'smooth',block:'start'}),30);else scrollTo(0,0);break}
  case 'add':openForm();break;
  case 'xfer':openForm(null,{type:'xfer'});break;
  case 'edit':{const t=S.tx.find(x=>x.id===b.dataset.id);if(t){$('#layer').innerHTML='';openForm(t)}break}
  case 'close':close();break;
  case 'mon':{const n=mShift(U.month,+b.dataset.k);if(n<=mk(today())){U.month=n;U.day=''}render();break}
  case 'filter':U.filter=b.dataset.k;render();break;
  case 'hmode':U.mode=b.dataset.k;render();break;
  case 'cday':U.day=U.day===b.dataset.d?'':b.dataset.d;render();break;
  case 'ftype':F.type=b.dataset.k;if(F.type!=='out')F.split=false;drawForm();break;
  case 'spadd':F.splits.push({person:'',amount:0,paid:false});drawForm();document.querySelector(`[data-sp="${F.splits.length-1}"][data-f=person]`)?.focus();break;
  case 'sprm':F.splits.splice(+b.dataset.i,1);F.touched=true;if(!F.splits.length)F.split=false;drawForm();break;
  case 'ftag':F.tags=[...new Set([...F.tags,b.dataset.k])];drawForm();break;
  case 'tuse':useTpl(b.dataset.id);break;
  case 'tnew':openTplEdit();break;
  case 'tedit':openTplEdit(b.dataset.id);break;
  case 'tlist':openTplList();break;
  case 'tdel':{if(!await ask('Hapus template?','Transaksi yang sudah tercatat tidak ikut terhapus.','Hapus',true))break;S.tpl=S.tpl.filter(t=>t.id!==F.tplId);close();commit();break}
  case 'f2tpl':{const p={type:F.type,amount:F.amount,category:F.category,wallet:F.wallet,from:F.from,to:F.to,fee:F.fee,note:F.note,tags:[...F.tags],splits:F.split?F.splits.map(s=>({person:s.person,amount:s.amount,paid:false})):[],touched:true,tpl:true,tname:F.note||(F.type==='xfer'?'Transfer':cat(F.category).name)};$('#layer').innerHTML='';openForm(null,p);break}
  case 'payday':openPayday();break;
  case 'rmode':U.rmode=b.dataset.k;if(U.rmode==='year')U.year=U.month.slice(0,4);render();scrollTo(0,0);break;
  case 'ynav':{const y=String(+U.year+ +b.dataset.k);if(y<=today().slice(0,4))U.year=y;render();break}
  case 'ymonth':{if(b.dataset.k>mk(today()))break;U.month=b.dataset.k;U.rmode='month';render();scrollTo(0,0);break}
  case 'tag':openTag(b.dataset.k);break;
  case 'pdf':exportPdf(U.month);break;
  case 'fcat':F.category=b.dataset.id;memFill();drawForm();break;
  case 'fsplit':F.split=!F.split;if(F.split)memFill();drawForm();if(F.split&&F.splits.length===1&&!F.splits[0].person)document.querySelector('[data-sp="0"][data-f=person]')?.focus();break;
  case 'fq':{const k=b.dataset.k,n=F.splits.length;if(!n)break;let each;if(k==='eqme')each=F.amount/(n+1);else if(k==='eq')each=F.amount/n;else each=F.amount*+k;let a=Math.floor(each);F.splits.forEach((s,i)=>s.amount=a);if(k==='eq'){F.splits[0].amount+=F.amount-a*n}F.touched=true;drawForm();break}
  case 'wpick':{const f=b.dataset.f,id=b.dataset.id;
    if(f==='wallet')F.wallet=id;else if(f==='from'){F.from=id;if(F.to===id)F.to=(S.wallets.find(w=>w.id!==id)||{}).id}else if(f==='to')F.to=id;
    if(f==='wallet'||f==='from'||f==='to')drawForm();else if(f==='mw'){M.wallet=id;drawMove()}else if(f==='gw'){GM.wallet=id;GM.amount=digits($('#gm-amt').value);openGoal(GM.goal)}else if(f==='rw'){R.wallet=id;drawRecur()}break}
  case 'fsave':saveForm();break;
  case 'fdel':{if(!await ask('Hapus transaksi?','Transaksi ini akan dihapus dari catatan.','Hapus',true))break;const i=S.tx.findIndex(x=>x.id===F.id),t=S.tx[i];S.tx.splice(i,1);let ph=null;if(t.photo){ph=await photoGet(t.id);photoDel(t.id)}close();commit();toast('Transaksi dihapus',()=>{S.tx.push(t);if(ph)photoPut(t.id,ph);commit()});break}
  case 'pview':viewPhoto(F.photo);break;
  case 'pdel':F.photo=null;F.photoChanged=true;drawForm();break;
  case 'person':openPerson(b.dataset.n);break;
  case 'move':openMove(b.dataset.k,b.dataset.n);break;
  case 'mkind':M.kind=b.dataset.k;drawMove();break;
  case 'msave':saveMove();break;
  case 'paydel':{if(!await ask('Hapus catatan ini?','Saldo utang dan dompet akan dihitung ulang.','Hapus',true))break;const i=S.pay.findIndex(x=>x.id===b.dataset.id),y=S.pay[i];S.pay.splice(i,1);commit();openPerson(y.person);toast('Dihapus',()=>{S.pay.push(y);commit();openPerson(y.person)});break}
  case 'wedit':openWallet(b.dataset.id);break;
  case 'wkind':W.kind=b.dataset.k;drawWallet();break;
  case 'wcolor':W.color=b.dataset.k;drawWallet();break;
  case 'wsave':saveWallet();break;
  case 'wdel':delWallet();break;
  case 'budget':openBudget();break;
  case 'bsave':saveBudget();break;
  case 'gedit':openGoalEdit(b.dataset.id);break;
  case 'gcolor':G.color=b.dataset.k;drawGoalEdit();break;
  case 'gsave':saveGoal();break;
  case 'gdel':{if(!await ask('Hapus target?','Riwayat setoran ikut dihapus dan uangnya kembali ke saldo dompet.','Hapus',true))break;const id=G.id;S.goals=S.goals.filter(g=>g.id!==id);S.gtx=S.gtx.filter(x=>x.goal!==id);G=null;close();commit();break}
  case 'goal':GM=null;openGoal(b.dataset.id);break;
  case 'gdir':GM.dir=+b.dataset.k;GM.amount=digits($('#gm-amt').value);openGoal(GM.goal);break;
  case 'gmsave':saveGM();break;
  case 'gtdel':{const x=S.gtx.find(y=>y.id===b.dataset.id);S.gtx=S.gtx.filter(y=>y!==x);commit();openGoal(x.goal);toast('Dihapus',()=>{S.gtx.push(x);commit();openGoal(x.goal)});break}
  case 'redit':openRecur(b.dataset.id);break;
  case 'rtype':R.type=b.dataset.k;drawRecur();break;
  case 'rcat':R.category=b.dataset.id;drawRecur();break;
  case 'rauto':R.auto=!R.auto;drawRecur();break;
  case 'rsave':saveRecur();break;
  case 'rskip':{const r=S.recur.find(x=>x.id===R.id),due=nextDue(r);if(due)(r.done=r.done||[]).push(mk(due));R=null;close();commit();toast('Bulan ini dilewati');break}
  case 'rdel':{if(!await ask('Hapus rutin?','Transaksi yang sudah tercatat tidak ikut terhapus.','Hapus',true))break;S.recur=S.recur.filter(x=>x.id!==R.id);R=null;close();commit();break}
  case 'billpay':{const r=S.recur.find(x=>x.id===b.dataset.id),due=nextDue(r);openForm(null,{type:r.type,amount:r.amount,category:r.category,wallet:r.wallet,note:r.note,date:due>today()?today():due,recurId:r.id,recurMonth:mk(due)});break}
  case 'settings':openSettings();break;
  case 'theme':S.theme=b.dataset.k;commit();openSettings();break;
  case 'pinset':showLock('set');break;
  case 'pinoff':showLock('off');break;
  case 'nctype':case 'nccolor':{if(a==='nctype')NC.type=b.dataset.k;else NC.color=b.dataset.k;const v=$('#nc-name').value;openSettings();$('#nc-name').value=v;break}
  case 'ncadd':{const n=$('#nc-name').value.trim();if(!n){$('#nc-name').focus();break}if(S.cats.some(c=>c.type===NC.type&&key(c.name)===key(n))){toast('Kategori sudah ada');break}S.cats.push({id:'c'+uid(),name:n,color:NC.color,type:NC.type});commit();openSettings();toast('Kategori ditambahkan');break}
  case 'catdel':{const i=S.cats.findIndex(c=>c.id===b.dataset.id);if(S.cats.filter(c=>c.type===S.cats[i].type).length<=1){toast('Minimal satu kategori');break}S.cats.splice(i,1);delete S.budgets[b.dataset.id];commit();openSettings();break}
  case 'csv':csv();break;
  case 'backup':{const photos=await idbAll('photos');download('dompetku-backup-'+today()+'.json',JSON.stringify({app:'dompetku',v:2,exportedAt:new Date().toISOString(),data:{...S,pin:null},photos:{...photos,...memPhotos}}),'application/json');break}
  case 'wipe':if(await ask('Hapus semua data?','Semua transaksi, dompet, utang, tabungan, dan foto akan hilang. Buat backup dulu kalau ragu.','Hapus semua',true)){const th=S.theme;S=fresh();S.theme=th;await idbClear('photos');close();commit();toast('Semua data dihapus')}break;
  case 'demo':demo();break;
  case 'undemo':undemo();break;
  }});
document.addEventListener('input',e=>{const el=e.target;
  if(el.classList.contains('money')){const n=digits(el.value);el.value=dots(n);try{el.setSelectionRange(el.value.length,el.value.length)}catch(_){}}
  if(F&&el.dataset.sp!==undefined&&el.dataset.f==='amount')F.touched=true;
  if(el.id==='f-amt'&&F&&F.split&&!F.touched&&memOf(F.category)){F.amount=digits(el.value);const m=memOf(F.category);F.splits.forEach((s,i)=>{const r=m.find(x=>key(x.person)===key(s.person));if(r){s.amount=Math.round(F.amount*r.ratio);const inp=document.querySelector(`[data-sp="${i}"][data-f=amount]`);if(inp)inp.value=dots(s.amount)}})}
  if(F&&(el.id==='f-amt'||el.dataset.sp!==undefined))updCalc();
  if(el.id==='q'){U.q=el.value;const pos=el.selectionStart;render();const q=$('#q');q.focus();try{q.setSelectionRange(pos,pos)}catch(_){}}});
document.addEventListener('change',async e=>{const el=e.target;
  if(el.id==='wf'){U.wallet=el.value;render();return}
  if(el.id==='payday'){S.payday=+el.value;save();render();return}
  if(el.id==='f-photo'){const f=el.files[0];if(!f)return;readForm();try{F.photo=await compress(f);F.photoChanged=true;drawForm()}catch(_){toast('Foto tidak bisa dibaca')}return}
  if(el.id!=='restore')return;const f=el.files[0];if(!f)return;
  try{const j=JSON.parse(await f.text()),d=j.data||j;if(!Array.isArray(d.tx)||!Array.isArray(d.cats))throw 0;
    if(!await ask('Ganti data dengan backup?',`Backup berisi ${d.tx.length} transaksi. Data di HP ini sekarang akan diganti.`,'Restore',false))return;
    const pin=S.pin;S=migrate(d);S.pin=pin;await idbClear('photos');for(const [k,v] of Object.entries(j.photos||{}))await photoPut(k,v);close();commit();toast('Backup dipulihkan')}catch(err){toast('File backup tidak valid')}});
document.addEventListener('keydown',e=>{if(PIN&&/^[0-9]$/.test(e.key)){pinKey(e.key);return}if(PIN&&e.key==='Backspace'){pinKey('b');return}
  if(e.key==='Escape'&&$('#layer').innerHTML)close();
  if(e.key==='Enter'&&e.target.closest?.('.sheet')&&e.target.tagName==='INPUT'){e.preventDefault();if($('#f-amt'))saveForm();else if($('#m-amt'))saveMove();else if($('#w-name'))saveWallet()}});

(async()=>{db=await openDb();const d=await idbGet('kv','state');if(d&&Array.isArray(d.tx))S=migrate(d);
  if(S.pin)showLock('unlock');runRecur();render();
  (async()=>{try{const st=navigator.storage;if(!st?.persist)return;PERSISTED=(await st.persisted?.())||(await st.persist());render()}catch(e){}})();
  if('serviceWorker' in navigator&&location.protocol==='https:'&&/github\.io|localhost/.test(location.hostname)){try{navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}}})();
}
