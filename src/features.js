/* ---------- jatah aman ---------- */
function payInfo(){const t=today(),ym=mk(t),d=+t.slice(8),p=S.payday||0;let end;
  if(!p)end=mShift(ym,1)+'-01';
  else if(d<p)end=ym+'-'+pad(Math.min(p,daysIn(ym)));
  else{const nm=mShift(ym,1);end=nm+'-'+pad(Math.min(p,daysIn(nm)))}
  return{end,days:Math.max(1,diffDays(end,t))}}
function safe(){const t=today(),{end,days}=payInfo();
  const bl=S.recur.filter(r=>r.type==='out').map(r=>({r,due:nextDue(r)})).filter(x=>x.due&&x.due<end);
  const billSum=sum(bl,x=>x.r.amount);
  const outToday=sum(S.tx.filter(x=>x.date===t),x=>x.type==='out'?x.amount:x.type==='xfer'?(x.fee||0):0);
  const pool=total()-billSum+outToday,daily=Math.max(0,pool/days),left=daily-outToday;
  return{end,days,billSum,outToday,daily,left,pool}}
function safeCard(){const s=safe(),endLbl=S.payday?'gajian '+dShort(s.end):'akhir bulan';
  if(s.pool<=0)return `<div class="card safe"><div class="safe-h"><div><span class="lab2">Jatah aman hari ini</span><b class="sbig neg">Rp0</b><small>Saldo belum cukup untuk tagihan sampai ${endLbl}${s.pool<0?', kurang '+rp(s.pool):''}.</small></div>${ico('warn','#e8433a')}</div><button class="link" data-a="payday" style="min-height:36px">Atur tanggal gajian</button></div>`;
  const pc=s.daily?Math.min(100,s.outToday/s.daily*100):100,over=s.left<0;
  return `<div class="card safe"><div class="safe-h"><div><span class="lab2">Jatah aman hari ini</span><b class="sbig ${over?'neg':''}">${over?'−':''}${rp(s.left)}</b><small>${over?'sudah lewat dari jatah hari ini':'masih aman dipakai hari ini'}</small></div><button data-a="payday" aria-label="Atur tanggal gajian">${ico('cash','#0f9e7b')}</button></div>
  <div class="track"><i style="width:${Math.max(2,pc)}%;background:${over?'var(--red)':pc>=80?'linear-gradient(90deg,#ffc15c,#f08c00)':'linear-gradient(90deg,#2fd3a3,var(--grn))'}"></i></div>
  <p class="sub">Terpakai ${rp(s.outToday)} dari jatah ${rp(s.daily)}/hari · ${s.days} hari lagi sampai ${endLbl}${s.billSum?` · tagihan ${rp(s.billSum)} sudah disisihkan`:''}</p></div>`}
function openPayday(){sheet(head('Jatah aman hari ini')+`<p class="sub" style="margin-top:0">Cara hitung: total saldo semua dompet, dikurangi tagihan rutin yang jatuh tempo sebelum gajian, lalu dibagi sisa hari sampai gajian.</p>
  <span class="lbl">Tanggal gajian</span><select class="field" id="payday"><option value="0" ${!S.payday?'selected':''}>Akhir bulan (hitung sampai tanggal terakhir)</option>${[...Array(28)].map((_,i)=>`<option value="${i+1}" ${S.payday===i+1?'selected':''}>Tanggal ${i+1}</option>`).join('')}</select>
  <div class="actions"><button class="btn pri" data-a="close">Selesai</button></div>`)}

/* ---------- templates ---------- */
const tplIcon=t=>t.type==='xfer'?ico('xfer','#5b6b8c'):mono(cat(t.category));
function tplChips(){return `<div class="rule"><div class="rule-h"><h2>Catat cepat</h2>${S.tpl.length?'<button class="link" data-a="tlist">Atur</button>':''}</div><div class="tchips">${S.tpl.map(t=>`<button class="tchip" data-a="tuse" data-id="${esc(t.id)}">${tplIcon(t)}<span><b>${esc(t.name)}</b><small>${t.amount?(t.type==='in'?'+':'')+rp(t.amount):'isi jumlah'}</small></span></button>`).join('')}<button class="tchip add" data-a="tnew">+ Template</button></div>${S.tpl.length?'':'<p class="sub">Buat template untuk transaksi yang sering, misalnya "Kopi Rp15.000 · GoPay". Sekali ketuk langsung tercatat.</p>'}</div>`}
function tplPreset(t){return{type:t.type,amount:t.amount||0,category:t.category||'makan',wallet:S.wallets.some(w=>w.id===t.wallet)?t.wallet:S.lastWallet,from:S.wallets.some(w=>w.id===t.from)?t.from:S.lastWallet,to:t.to||'',fee:t.fee||0,note:t.note||'',tags:[...(t.tags||[])],splits:(t.splits||[]).map(s=>({...s,paid:false})),touched:true}}
function useTpl(id){const t=S.tpl.find(x=>x.id===id);if(!t)return;const p=tplPreset(t);
  if(!t.amount){openForm(null,{...p,note:t.note||t.name});return}
  if(t.splits?.length&&sum(t.splits,s=>s.amount)>t.amount){openForm(null,{...p,note:t.note||t.name});return}
  const tx={id:uid(),type:t.type,amount:t.amount,date:today(),note:t.note||t.name,at:Date.now()};
  if(t.type==='xfer'){if(p.from===p.to||!S.wallets.some(w=>w.id===p.to)){openForm(null,p);return}Object.assign(tx,{from:p.from,to:p.to,fee:p.fee})}else Object.assign(tx,{category:p.category,wallet:p.wallet});
  if(t.splits?.length&&t.type==='out')tx.splits=t.splits.map(s=>({person:s.person,amount:s.amount}));if(t.tags?.length)tx.tags=[...t.tags];
  S.tx.push(tx);commit();toast(`Tercatat: ${t.name} ${rp(t.amount)}`,()=>{S.tx=S.tx.filter(x=>x!==tx);commit()})}
function openTplEdit(id){const t=id?S.tpl.find(x=>x.id===id):null;$('#layer').innerHTML='';
  openForm(null,t?{...tplPreset(t),tpl:true,tplId:t.id,tname:t.name,note:t.note||''}:{tpl:true,touched:true,category:'makan'})}
function openTplList(){sheet(head('Template catat cepat')+`<p class="sub" style="margin-top:0">Ketuk template untuk mengubah. Template dengan jumlah langsung tercatat sekali ketuk dari Beranda.</p>
  <div class="list">${S.tpl.map(t=>`<button class="row" data-a="tedit" data-id="${esc(t.id)}">${tplIcon(t)}<span class="mid"><b>${esc(t.name)}</b><small>${t.type==='xfer'?esc(wal(t.from).name)+' → '+esc(wal(t.to).name):esc(cat(t.category).name)+' · '+esc(wal(t.wallet).name)}${t.splits?.length?' · patungan':''}${t.tags?.length?' · '+esc(tagStr(t.tags)):''}</small></span><span class="amt">${t.amount?rp(t.amount):'—'}</span></button>`).join('')}</div>
  <div class="actions"><button class="btn pri" data-a="tnew">+ Template baru</button></div>`)}

/* ---------- insights ---------- */
function insights(m){const ym=mk(today()),cur=m===ym,dm=daysIn(m),cd=cur?+today().slice(8):dm,out=[];
  const spendTo=(mm,lim)=>{const by={};let tot=0;for(const t of S.tx)if(mk(t.date)===mm&&+t.date.slice(8)<=lim){const c=t.type==='out'?t.category:t.type==='xfer'&&t.fee?'admin':null;if(c){const v=mine(t);by[c]=(by[c]||0)+v;tot+=v}}return{by,tot}};
  const now=spendTo(m,cd),per=cur?' di periode yang sama':'';
  const prevs=[1,2,3].map(k=>mShift(m,-k)).filter(pm=>S.tx.some(t=>mk(t.date)===pm));
  if(prevs.length){const ps=prevs.map(pm=>spendTo(pm,Math.min(cd,daysIn(pm)))),avg=id=>sum(ps,p=>p.by[id]||0)/ps.length,avgT=sum(ps,p=>p.tot)/ps.length,lab=prevs.length>1?`rata-rata ${prevs.length} bulan sebelumnya`:'bulan lalu';
    if(avgT>0){const r=now.tot/avgT;if(r>=1.2&&now.tot-avgT>=100000)out.push({tone:'warn',icon:'avg',text:`Total pengeluaran ${rp(now.tot)}, ${Math.round((r-1)*100)}% lebih tinggi dari ${lab}${per}.`});else if(r<=.85&&avgT-now.tot>=100000)out.push({tone:'good',icon:'ok',text:`Pengeluaran ${Math.round((1-r)*100)}% lebih hemat dari ${lab}${per}. Mantap!`})}
    for(const id of new Set([...Object.keys(now.by),...ps.flatMap(p=>Object.keys(p.by))])){const a=avg(id),v=now.by[id]||0,c=cat(id);
      if(a>0&&v/a>=1.3&&v-a>=50000)out.push({tone:'warn',cat:id,text:`${c.name} sudah ${rp(v)}, naik ${Math.round((v/a-1)*100)}% dibanding ${lab}${per}.`});
      else if(a>=100000&&v/a<=.7&&a-v>=50000)out.push({tone:'good',cat:id,text:`${c.name} turun ${Math.round((1-v/a)*100)}% dibanding ${lab}${per}.`})}}
  if(cur)for(const [id,b] of Object.entries(S.budgets)){if(!b)continue;const v=now.by[id]||0;
    if(v>=b)out.push({tone:'warn',cat:id,text:`Budget ${cat(id).name} sudah habis: ${rp(v)} dari ${rp(b)}.`});
    else if(v>0&&cd<dm){const day=Math.ceil(b/(v/cd));if(day<dm)out.push({tone:'warn',cat:id,text:`Dengan pola ini, budget ${cat(id).name} habis sekitar tanggal ${day}.`})}}
  const s=stats(m);
  if(s.inn>0){const r=s.net/s.inn;if(r>=.2)out.push({tone:'good',icon:'goal',text:`Kamu menyisakan ${Math.round(r*100)}% dari pemasukan ${cur?'bulan ini':'bulan itu'}.`});else if(r<0)out.push({tone:'warn',icon:'warn',text:`Pengeluaran melebihi pemasukan sebesar ${rp(-s.net)}.`})}
  const rec=sum(S.recur.filter(r=>r.type==='out'),r=>r.amount);if(rec)out.push({tone:'info',icon:'repeat',text:`Tagihan & langganan rutin kamu ${rp(rec)}/bulan${s.inn?` (${Math.round(rec/s.inn*100)}% dari pemasukan)`:''}.`});
  const big=S.tx.filter(t=>mk(t.date)===m&&t.type==='out').sort((a,b)=>mine(b)-mine(a))[0];if(big&&mine(big)>0)out.push({tone:'info',cat:big.category,text:`Pengeluaran terbesar: ${big.note||cat(big.category).name} ${rp(mine(big))} (${dShort(big.date)}).`});
  let we=0,wd=0,wen=0,wdn=0;for(let i=1;i<=cd;i++){const d=m+'-'+pad(i),dow=D(d).getUTCDay(),v=sum(S.tx.filter(t=>t.date===d&&t.type!=='in'),mine);if(dow===0||dow===6){we+=v;wen++}else{wd+=v;wdn++}}
  if(wen>=2&&wdn>=4&&wd>0){const a=we/wen,b=wd/wdn;if(a>=1.5*b&&a-b>=30000)out.push({tone:'info',icon:'cal',text:`Akhir pekan rata-rata keluar ${rp(a)}/hari, ${(a/b).toFixed(1).replace('.',',')}x lipat hari kerja.`})}
  if(cur)for(const p of people())if(p.bal>0){const last=p.items[p.items.length-1]?.date;if(last&&diffDays(today(),last)>=7)out.push({tone:'info',icon:'debt',text:`${p.name} masih punya utang ${rp(p.bal)} ke kamu (sejak ${dShort(last)}).`})}
  const tg={};for(const t of S.tx)if(mk(t.date)===m&&t.type!=='in')for(const g of t.tags||[])tg[g]=(tg[g]||0)+mine(t);const tt=Object.entries(tg).sort((a,b)=>b[1]-a[1])[0];if(tt&&tt[1]>0)out.push({tone:'info',icon:'tag',text:`Tag dengan pengeluaran terbesar: #${tt[0]} ${rp(tt[1])}.`});
  const ord={warn:0,good:1,info:2};return out.sort((a,b)=>ord[a.tone]-ord[b.tone])}
const TONE={warn:'#e8433a',good:'#0f9e7b',info:'#3b6ef5'};
const insRow=i=>`<div class="ins" style="--t:${TONE[i.tone]}">${i.cat?mono(cat(i.cat)):ico(i.icon||'avg',TONE[i.tone])}<p>${esc(i.text)}</p></div>`;

/* ---------- tags ---------- */
function tagTotals(filter){const tg={};for(const t of S.tx)if(filter(t))for(const g of t.tags||[]){const x=tg[g]=tg[g]||{o:0,i:0,n:0};if(t.type==='in')x.i+=t.amount;else x.o+=mine(t);x.n++}return Object.entries(tg).sort((a,b)=>b[1].o-a[1].o)}
const tagRows=rows=>rows.map(([g,x])=>`<button class="setrow tagrow" data-a="tag" data-k="${esc(g)}"><span><b>#${esc(g)}</b><small class="mut" style="display:block">${x.n} transaksi</small></span><span style="text-align:right;white-space:nowrap">${x.o?`<b>−${rp(x.o)}</b>`:''}${x.i?`<b style="color:var(--grn);display:block">+${rp(x.i)}</b>`:''}</span></button>`).join('');
function openTag(g){const list=sorted(S.tx.filter(t=>(t.tags||[]).includes(g))),o=sum(list.filter(t=>t.type!=='in'),mine),i=sum(list.filter(t=>t.type==='in'),t=>t.amount);
  const span=list.length?`${dShort(list[list.length-1].date)} ${list[list.length-1].date.slice(0,4)} – ${dShort(list[0].date)} ${list[0].date.slice(0,4)}`:'';
  sheet(head('#'+esc(g))+`<p class="lab">Total pengeluaran (semua waktu)</p><p class="big" style="font-size:38px">${rp(o)}</p><p class="sub">${list.length} transaksi${span?' · '+span:''}${i?' · pemasukan '+rp(i):''}</p><div class="rule"><div class="list">${list.map(row).join('')}</div></div>`)}

/* ---------- reports ---------- */
const rtoggle=()=>`<div class="toggle2"><button class="${U.rmode!=='year'?'on':''}" data-a="rmode" data-k="month">Bulanan</button><button class="${U.rmode==='year'?'on':''}" data-a="rmode" data-k="year">Tahunan</button></div>`;
function donutBlock(rows,tot){const R=60,C=2*Math.PI*R,gap=rows.length>1?3:0;let off=0;
  const segs=rows.map(([id,v])=>{const len=v/tot*C,o=off;off+=len;return `<circle cx="80" cy="80" r="${R}" fill="none" stroke="${esc(cat(id).color)}" stroke-width="24" stroke-dasharray="${Math.max(.5,len-gap).toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${(-o).toFixed(2)}"/>`}).join('');
  return `<div class="donut"><div class="dn"><svg viewBox="0 0 160 160"><circle cx="80" cy="80" r="${R}" fill="none" stroke="var(--card2)" stroke-width="24"/>${segs}</svg><div><span>Total keluar</span><b>Rp${rpS(tot)}</b></div></div>
  <div class="dleg">${rows.slice(0,5).map(([id,v])=>`<div><i class="dot" style="background:${esc(cat(id).color)}"></i><span>${esc(cat(id).name)}</span><b>${Math.round(v/tot*100)}%</b></div>`).join('')}${rows.length>5?`<div class="mut"><i class="dot" style="background:var(--card2)"></i><span>+${rows.length-5} lainnya</span></div>`:''}</div></div>`}
function repExtra(m){const ins=insights(m),tg=tagTotals(t=>mk(t.date)===m);
  return `${ins.length?`<div class="rule"><div class="rule-h"><h2>Insight</h2></div>${ins.map(insRow).join('')}</div>`:''}
  ${tg.length?`<div class="rule"><div class="rule-h"><h2>Tag ${mName(m)}</h2></div>${tagRows(tg)}</div>`:''}
  <div class="actions" style="margin-top:14px"><button class="btn pri" data-a="pdf">${ico('pie','#fff').replace('class="ic"','class="ic" style="background:rgba(255,255,255,.18);width:30px;height:30px;border-radius:9px"')}Export laporan ${mName(m)} (PDF)</button></div>`}
function vYear(){const y=U.year,cy=today().slice(0,4),ms=[...Array(12)].map((_,i)=>y+'-'+pad(i+1)),ss=ms.map(stats),cur=mk(today());
  const inn=sum(ss,s=>s.inn),out=sum(ss,s=>s.out),net=inn-out,act=ms.map((m,i)=>({m,s:ss[i]})).filter(x=>(x.s.inn||x.s.out)&&x.m<=cur);
  const by={};for(const m of ms){const b=spentBy(m);for(const k in b)by[k]=(by[k]||0)+b[k]}
  const rows=Object.entries(by).filter(([,v])=>v>0).sort((a,b)=>b[1]-a[1]),max=rows[0]?.[1]||1,t12=Math.max(1,...ss.map(x=>Math.max(x.inn,x.out)));
  const boros=[...act].sort((a,b)=>b.s.out-a.s.out)[0],hemat=[...act].sort((a,b)=>b.s.net-a.s.net)[0];
  const top5=S.tx.filter(t=>t.date.startsWith(y)&&t.type==='out').sort((a,b)=>mine(b)-mine(a)).slice(0,5),tg=tagTotals(t=>t.date.startsWith(y));
  const nav=`<div class="mnav"><button class="iconbtn" data-a="ynav" data-k="-1" aria-label="Tahun sebelumnya">${CHEV}</button><b>Tahun ${y}</b><button class="iconbtn" data-a="ynav" data-k="1" aria-label="Tahun berikutnya" ${y>=cy?'disabled style="opacity:.3"':''}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="m9 5 7 7-7 7"/></svg></button></div>`;
  if(!act.length)return top()+`<h1>Laporan</h1>${rtoggle()}${nav}<div class="card empty"><h2>Belum ada data</h2><p>Tidak ada transaksi di tahun ${y}.</p></div>`;
  return top()+`<h1>Laporan</h1>${rtoggle()}${nav}
  <section class="note">${guil()}<div class="note-in"><p class="lab">Sisa uang tahun ${y}</p><p class="big ${net<0?'neg':''}">${rps(net)}</p>
  <div class="io"><div><span>${ARR_IN}Masuk</span><b>${rp(inn)}</b></div><div><span>${ARR_OUT}Keluar</span><b>${rp(out)}</b></div></div>
  <div class="serial"><span>RATA-RATA KELUAR ${rp(out/act.length).toUpperCase()}/BLN</span><span>${inn?Math.round(net/inn*100)+'% DITABUNG':''}</span></div></div></section>
  <div class="facts">${boros?`<div class="fact">${ico('warn','#e8433a')}<div><span>Bulan paling boros</span><b>${mName(boros.m)}</b><span>${rp(boros.s.out)}</span></div></div>`:''}${hemat?`<div class="fact">${ico('ok','#0f9e7b')}<div><span>Bulan paling hemat</span><b>${mName(hemat.m)}</b><span>sisa ${rps(hemat.s.net)}</span></div></div>`:''}</div>
  <div class="rule"><div class="rule-h"><h2>Per bulan</h2></div><div class="cols cols12">${ms.map((x,i)=>`<button class="col ${x===cur?'cur':''} ${x>cur?'fut':''}" data-a="ymonth" data-k="${x}"><em></em><div class="pair"><i class="in" style="height:${ss[i].inn/t12*100}%"></i><i class="out" style="height:${ss[i].out/t12*100}%"></i></div><small>${MSH[i].slice(0,3)}</small></button>`).join('')}</div>
  <div class="legend"><span><i class="dot" style="background:var(--grn)"></i>Masuk</span><span><i class="dot" style="background:var(--red)"></i>Keluar</span><span>Ketuk bulan untuk detail</span></div></div>
  ${rows.length?`<div class="rule"><div class="rule-h"><h2>Kategori setahun</h2></div>${donutBlock(rows,out)}<div class="bars" style="margin-top:12px">${rows.map(([id,v])=>{const c=cat(id);return `<div class="br">${mono(c)}<div><div class="br-t"><span>${esc(c.name)}</span><b>${rp(v)}</b></div><div class="track"><i style="--c:${esc(c.color)};width:${Math.max(3,v/max*100)}%"></i></div><small class="mut">rata-rata ${rp(v/act.length)}/bulan</small></div></div>`}).join('')}</div></div>`:''}
  ${top5.length?`<div class="rule"><div class="rule-h"><h2>5 pengeluaran terbesar</h2></div><div class="list">${top5.map(row).join('')}</div></div>`:''}
  ${tg.length?`<div class="rule"><div class="rule-h"><h2>Tag ${y}</h2></div>${tagRows(tg)}</div>`:''}`}

/* ---------- PDF ---------- */
async function loadPdfLib(){if(window.PDFLib)return window.PDFLib;await new Promise((res,rej)=>{const s=document.createElement('script');s.src='pdf-lib.min.js';s.onload=res;s.onerror=rej;document.head.appendChild(s)});if(!window.PDFLib)throw 0;return window.PDFLib}
const pdfT=s=>String(s??'').replace(/[−–—]/g,'-').replace(/→/g,'->').replace(/[“”]/g,'"').replace(/[‘’]/g,"'").replace(/[^\x20-\x7E\xA0-\xFF]/g,'');
function walletsAt(end){const f={};const add=(w,v)=>{f[w]=(f[w]||0)+v};
  for(const t of S.tx)if(t.date<=end){if(t.type==='in')add(t.wallet,t.amount);else if(t.type==='out')add(t.wallet,-t.amount);else if(t.type==='xfer'){add(t.from,-t.amount-(t.fee||0));add(t.to,t.amount)}}
  for(const p of S.pay)if(p.date<=end)add(p.wallet,DELTA[p.kind][1]*p.amount);for(const g of S.gtx)if(g.date<=end)add(g.wallet,-g.amount);
  return S.wallets.map(w=>({...w,bal:(w.init||0)+(f[w.id]||0)}))}
async function exportPdf(m){toast('Membuat PDF…');let L;try{L=await loadPdfLib()}catch(e){toast('Gagal memuat pembuat PDF. Coba lagi saat online.');return}
  const {PDFDocument,StandardFonts,rgb}=L,doc=await PDFDocument.create(),fR=await doc.embedFont(StandardFonts.Helvetica),fB=await doc.embedFont(StandardFonts.HelveticaBold);
  doc.setTitle(pdfT('Laporan Keuangan '+mLabel(m)));doc.setAuthor('Dompetku');
  const hex=h=>{h=String(h).replace('#','');if(h.length!==6)h='8a8f98';return rgb(parseInt(h.slice(0,2),16)/255,parseInt(h.slice(2,4),16)/255,parseInt(h.slice(4,6),16)/255)};
  const INK=hex('#1d1418'),MUT=hex('#857a7e'),LINE=hex('#e9e2de'),RED=hex('#e8433a'),GRN=hex('#0f9e7b'),CR=hex('#a8123f'),BG2=hex('#f6f2ef'),BLUE=hex('#3557e0'),WHITE=rgb(1,1,1);
  const W=595.28,H=841.89,M=40,CW=W-2*M;let page,y;
  const newPage=()=>{page=doc.addPage([W,H]);y=H-M};
  const fit=(t,f,size,max)=>{if(!max||f.widthOfTextAtSize(t,size)<=max)return t;while(t.length>1&&f.widthOfTextAtSize(t+'...',size)>max)t=t.slice(0,-1);return t+'...'};
  const txt=(s,x,yy,o={})=>{const f=o.bold?fB:fR,size=o.size||10;const t=fit(pdfT(s),f,size,o.max);let xx=x;if(o.align==='right')xx=x-f.widthOfTextAtSize(t,size);else if(o.align==='center')xx=x-f.widthOfTextAtSize(t,size)/2;page.drawText(t,{x:xx,y:yy,size,font:f,color:o.color||INK,opacity:o.op??1})};
  const need=h=>{if(y-h<M+24)newPage()};
  const section=t=>{need(60);y-=22;txt(t,M,y,{bold:true,size:13});y-=8;page.drawRectangle({x:M,y,width:CW,height:2,color:INK});y-=16};
  const s=stats(m),prev=stats(mShift(m,-1)),end=m+'-'+pad(daysIn(m)),ws=walletsAt(end),tot=sum(ws,w=>w.bal),by=spentBy(m),rows=Object.entries(by).filter(([,v])=>v>0).sort((a,b)=>b[1]-a[1]);
  newPage();
  // header band
  page.drawRectangle({x:0,y:H-150,width:W,height:150,color:CR});
  page.drawRectangle({x:W*.55,y:H-150,width:W*.45,height:150,color:hex('#c41a48'),opacity:.55});
  for(let k=0;k<12;k++){let d='M -10 '+(12+k*12);for(let x=0;x<=W+20;x+=14)d+=' L '+x+' '+(12+k*12+6*Math.sin(x/40+k*.6)).toFixed(1);page.drawSvgPath(d,{x:0,y:H,borderColor:WHITE,borderWidth:.5,borderOpacity:.13})}
  for(const r of [70,54,38])page.drawCircle({x:W-70,y:H-110,size:r,borderColor:WHITE,borderWidth:.7,borderOpacity:.18,opacity:0});
  txt('LAPORAN KEUANGAN',M,H-50,{bold:true,size:10,color:WHITE,op:.85});
  txt(mLabel(m),M,H-84,{bold:true,size:30,color:WHITE});
  txt('Dompetku  ·  dibuat '+dLong(today())+' '+today().slice(0,4),M,H-108,{size:10,color:WHITE,op:.85});
  txt((s.net<0?'-':'+')+rp(s.net),W-M,H-84,{bold:true,size:16,color:WHITE,align:'right'});txt('sisa bulan ini',W-M,H-100,{size:9,color:WHITE,align:'right',op:.85});
  y=H-150-24;
  // summary boxes
  const bw=(CW-30)/4,boxes=[['Pemasukan',rp(s.inn),GRN],['Pengeluaran',rp(s.out),RED],['Sisa',(s.net<0?'-':'')+rp(s.net),s.net<0?RED:INK],['Saldo akhir bulan',(tot<0?'-':'')+rp(tot),BLUE]];
  boxes.forEach(([l,v,c],i)=>{const x=M+i*(bw+10);page.drawRectangle({x,y:y-56,width:bw,height:56,color:BG2});page.drawRectangle({x,y:y-56,width:3,height:56,color:c});txt(l,x+12,y-20,{size:8.5,color:MUT});txt(v,x+12,y-40,{bold:true,size:12.5,color:c,max:bw-18})});
  y-=72;
  const lines=[];if(s.inn)lines.push(`Tingkat tabungan: ${Math.round(s.net/s.inn*100)}% dari pemasukan.`);
  if(prev.out){const ch=Math.round((s.out-prev.out)/prev.out*100);lines.push(`Pengeluaran ${ch>0?'naik '+ch+'%':ch<0?'turun '+(-ch)+'%':'sama'} dibanding ${mLabel(mShift(m,-1))} (${rp(prev.out)}).`)}
  const dd=m===mk(today())?+today().slice(8):daysIn(m);if(s.out)lines.push(`Rata-rata pengeluaran ${rp(s.out/dd)} per hari.`);
  for(const l of lines){txt('•  '+l,M,y,{size:10});y-=15}
  // categories
  section('Pengeluaran per kategori');
  if(!rows.length){txt('Belum ada pengeluaran.',M,y,{color:MUT});y-=16}
  const scale=Math.max(1,...rows.map(([id,v])=>Math.max(v,S.budgets[id]||0)));
  for(const [id,v] of rows){need(30);const c=cat(id),b=S.budgets[id];const bx=M+140,bwid=CW-140-120;
    page.drawRectangle({x:M,y:y-1,width:8,height:8,color:hex(c.color)});txt(c.name,M+14,y,{size:10,max:120});
    page.drawRectangle({x:bx,y:y-1,width:bwid,height:8,color:BG2});page.drawRectangle({x:bx,y:y-1,width:Math.max(2,bwid*v/scale),height:8,color:hex(c.color)});
    if(b){const bxp=bx+bwid*b/scale;page.drawRectangle({x:bxp-.75,y:y-4,width:1.5,height:14,color:INK})}
    txt(rp(v),W-M-40,y,{bold:true,size:10,align:'right'});txt(Math.round(v/s.out*100)+'%',W-M,y,{size:9,color:MUT,align:'right'});
    y-=13;if(b){txt(`budget ${rp(b)} · ${v>b?'lebih '+rp(v-b):'sisa '+rp(b-v)}`,bx,y,{size:8,color:v>b?RED:MUT});y-=11}y-=5}
  if(Object.keys(S.budgets).length)txt('Garis hitam = batas budget.',M,y,{size:8,color:MUT}),y-=12;
  // income
  const inc={};for(const t of S.tx)if(mk(t.date)===m&&t.type==='in')inc[t.category]=(inc[t.category]||0)+t.amount;const irows=Object.entries(inc).sort((a,b)=>b[1]-a[1]);
  if(irows.length){section('Sumber pemasukan');for(const [id,v] of irows){need(18);const c=cat(id);page.drawRectangle({x:M,y:y-1,width:8,height:8,color:hex(c.color)});txt(c.name,M+14,y,{size:10});txt(rp(v),W-M,y,{bold:true,color:GRN,align:'right'});y-=17}}
  // wallets
  section('Saldo dompet per '+dShort(end)+' '+end.slice(0,4));
  for(const w of ws){need(18);page.drawRectangle({x:M,y:y-1,width:8,height:8,color:hex(w.color)});txt(w.name,M+14,y,{size:10});txt((w.bal<0?'-':'')+rp(w.bal),W-M,y,{bold:true,align:'right',color:w.bal<0?RED:INK});y-=17}
  page.drawRectangle({x:M,y:y+8,width:CW,height:.8,color:LINE});txt('Total',M+14,y-4,{bold:true});txt((tot<0?'-':'')+rp(tot),W-M,y-4,{bold:true,align:'right'});y-=22;
  // insights
  const ins=insights(m);if(ins.length){section('Insight');for(const i of ins){need(30);const col=i.tone==='warn'?RED:i.tone==='good'?GRN:BLUE;page.drawCircle({x:M+4,y:y+3,size:3,color:col});
    const words=pdfT(i.text).split(' ');let line='';const out=[];for(const w of words){const t=line?line+' '+w:w;if(fR.widthOfTextAtSize(t,10)>CW-16){out.push(line);line=w}else line=t}out.push(line);for(const l of out){txt(l,M+14,y,{size:10});y-=13}y-=4}}
  // people
  const pp=people().filter(p=>p.bal!==0);if(pp.length){section('Utang & patungan (saat ini)');for(const p of pp){need(18);txt(p.name,M,y,{size:10});txt(p.bal>0?'utang ke kamu':'kamu utang',M+200,y,{size:9,color:MUT});txt(rp(p.bal),W-M,y,{bold:true,align:'right',color:p.bal>0?BLUE:RED});y-=17}}
  // goals
  if(S.goals.length){section('Target tabungan');for(const g of S.goals){need(24);const sv_=saved(g),pc=g.target?Math.min(1,sv_/g.target):0;txt(g.name,M,y,{size:10,max:140});const bx=M+150,bwid=CW-150-150;page.drawRectangle({x:bx,y:y-1,width:bwid,height:8,color:BG2});page.drawRectangle({x:bx,y:y-1,width:Math.max(2,bwid*pc),height:8,color:hex(g.color)});txt(`${rp(sv_)} / ${rp(g.target)} (${Math.round(pc*100)}%)`,W-M,y,{size:9.5,align:'right'});y-=19}}
  // transactions
  const list=S.tx.filter(t=>mk(t.date)===m).sort((a,b)=>a.date.localeCompare(b.date)||(a.at||0)-(b.at||0));
  need(110);section(`Daftar transaksi (${list.length})`);
  const col=[M,M+44,M+230,M+335,W-M];
  const th=()=>{txt('Tgl',col[0]+4,y,{bold:true,size:8.5,color:MUT});txt('Keterangan',col[1],y,{bold:true,size:8.5,color:MUT});txt('Kategori',col[2],y,{bold:true,size:8.5,color:MUT});txt('Dompet',col[3],y,{bold:true,size:8.5,color:MUT});txt('Jumlah',col[4]-4,y,{bold:true,size:8.5,color:MUT,align:'right'});y-=6;page.drawRectangle({x:M,y,width:CW,height:.8,color:LINE});y-=12};
  th();let zi=0;
  for(const t of list){if(y-16<M+24){newPage();th()}
    if(zi++%2===0)page.drawRectangle({x:M,y:y-4.5,width:CW,height:15,color:BG2});
    const x=t.type==='xfer',sp=t.splits||[];let desc=t.note||(x?'Transfer':cat(t.category).name);if(sp.length)desc+=' (patungan '+sp.map(s=>s.person).join(', ')+')';if(t.tags?.length)desc+=' '+tagStr(t.tags);
    txt(+t.date.slice(8)+' '+MSH[+t.date.slice(5,7)-1],col[0]+4,y,{size:8.5});txt(desc,col[1],y,{size:8.5,max:col[2]-col[1]-8});
    txt(x?'Transfer':cat(t.category).name,col[2],y,{size:8.5,max:col[3]-col[2]-8,color:MUT});txt(x?wal(t.from).name+' -> '+wal(t.to).name:wal(t.wallet).name,col[3],y,{size:8.5,max:col[4]-col[3]-70,color:MUT});
    const amt=x?rp(t.amount)+(t.fee?' (+'+rpS(t.fee)+')':''):(t.type==='in'?'+':'-')+rp(mine(t));txt(amt,col[4]-4,y,{size:8.5,bold:true,align:'right',color:x?MUT:t.type==='in'?GRN:INK});y-=15}
  if(!list.length){txt('Tidak ada transaksi.',M,y,{color:MUT});y-=14}
  const pays=S.pay.filter(p=>mk(p.date)===m);if(pays.length){y-=6;need(30);txt('Utang & pembayaran bulan ini (tidak dihitung pemasukan/pengeluaran):',M,y,{size:8.5,color:MUT,bold:true});y-=14;
    for(const p of pays){need(16);txt(+p.date.slice(8)+' '+MSH[+p.date.slice(5,7)-1],col[0]+4,y,{size:8.5});txt(KIND[p.kind]+' · '+p.person+(p.note?' · '+p.note:''),col[1],y,{size:8.5,max:col[3]-col[1]-8});txt(wal(p.wallet).name,col[3],y,{size:8.5,color:MUT});txt(rp(p.amount),col[4]-4,y,{size:8.5,align:'right'});y-=14}}
  // footer
  const pages=doc.getPages();pages.forEach((pg,i)=>{page=pg;txt('Dompetku · Laporan '+mLabel(m),M,22,{size:8,color:MUT});txt(`Halaman ${i+1} dari ${pages.length}`,W-M,22,{size:8,color:MUT,align:'right'})});
  const bytes=await doc.save(),name=`Laporan-Dompetku-${m}.pdf`;
  try{const file=new File([bytes],name,{type:'application/pdf'});if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:name});return}}catch(e){if(e&&e.name==='AbortError')return}
  download(name,bytes,'application/pdf');window.__lastPdf=bytes}
