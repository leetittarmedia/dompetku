/* ---------- transaction form (also used to edit templates) ---------- */
let F=null;
const parseTags=s=>[...new Set(String(s||'').toLowerCase().split(/[\s,]+/).map(x=>x.replace(/^#+/,'').replace(/[^\p{L}\p{N}_-]/gu,'')).filter(Boolean))].slice(0,8);
const tagStr=a=>(a||[]).map(x=>'#'+x).join(' ');
function allTags(){const c={};for(const t of S.tx)for(const g of t.tags||[])c[g]=(c[g]||0)+1;return Object.entries(c).sort((a,b)=>b[1]-a[1]).map(x=>x[0])}
const memOf=id=>{const m=S.mem[id];if(!m)return null;return m.people||(m.person?[{person:m.person,ratio:m.ratio}]:null)};
function openForm(t,preset){const e=!!t;
  if(e)F={id:t.id,type:t.type,amount:t.amount,category:t.category,note:t.note||'',date:t.date,wallet:t.wallet||S.lastWallet,from:t.from||S.lastWallet,to:t.to||'',fee:t.fee||0,split:!!(t.splits&&t.splits.length),splits:(t.splits||[]).map(s=>({...s,paid:false})),touched:true,edit:true,photo:null,photoChanged:false,tags:[...(t.tags||[])]};
  else F={type:'out',amount:0,category:'makan',note:'',date:today(),wallet:S.lastWallet,from:S.lastWallet,to:'',fee:0,split:false,splits:[],touched:false,edit:false,photo:null,photoChanged:false,tags:[],...(preset||{})};
  if(F.splits.length)F.split=true;
  if(!F.to||F.to===F.from)F.to=(S.wallets.find(w=>w.id!==F.from)||{}).id||'';
  if(preset&&!preset.tpl&&!preset.touched&&!F.splits.length&&preset.category&&memOf(preset.category)&&preset.type==='out'){F.split=true;memFill()}
  drawForm();if(e&&t.photo)photoGet(t.id).then(p=>{if(F&&F.id===t.id&&!F.photoChanged){F.photo=p;drawForm()}});
  setTimeout(()=>{if(!e&&!preset)$('#f-amt')?.focus()},60)}
function splitTotals(){const o=sum(F.splits,s=>s.amount||0);return{o,my:F.amount-o}}
function drawForm(){const x=F.type==='xfer',cs=S.cats.filter(c=>c.type===F.type),tp=!!F.tpl;if(!x&&!cs.some(c=>c.id===F.category))F.category=cs[0]?.id;
  const {o,my}=splitTotals(),tags=allTags().filter(g=>!F.tags.includes(g)).slice(0,8);
  const title=tp?(F.tplId?'Ubah template':'Template baru'):F.edit?'Ubah transaksi':F.recurId?'Catat tagihan':'Catat transaksi';
  sheet(head(title)+(tp?`<span class="lbl" style="margin-top:0">Nama template</span><input class="field" id="f-tname" value="${esc(F.tname||'')}" placeholder="Contoh: Kopi pagi, Bensin, Isi GoPay" maxlength="24" autocomplete="off"><span class="lbl">Jenis</span>`:'')
  +`<div class="seg s3"><button class="${F.type==='out'?'on o':''}" data-a="ftype" data-k="out">Keluar</button><button class="${F.type==='in'?'on i':''}" data-a="ftype" data-k="in">Masuk</button><button class="${x?'on x':''}" data-a="ftype" data-k="xfer">Transfer</button></div>
  ${amtIn('f-amt',F.amount)}${tp?'<p class="sub">Kosongkan jumlah kalau nominalnya beda-beda. Template tanpa jumlah akan membuka form ini dengan isian lain sudah terisi.</p>':''}
  ${x?`<span class="lbl">Dari dompet</span>${wchips('from',F.from)}<div class="xarrow">${ARR_IN}</div><span class="lbl" style="margin-top:0">Ke dompet</span>${wchips('to',F.to,F.from)}
    <span class="lbl">Biaya admin (opsional)</span><input class="field money" id="f-fee" inputmode="numeric" placeholder="0" value="${dots(F.fee)}" autocomplete="off"><p class="sub">Biaya admin dicatat sebagai pengeluaran "Biaya Admin". Transfernya sendiri tidak dihitung.</p>`
  :`<span class="lbl">${F.type==='out'?'Bayar pakai':'Masuk ke'}</span>${wchips('wallet',F.wallet)}
  <span class="lbl">Kategori</span><div class="cgrid">${cs.map(c=>`<button class="cbtn ${c.id===F.category?'on':''}" style="--c:${esc(c.color)}" data-a="fcat" data-id="${esc(c.id)}">${mono(c)}${esc(c.name)}</button>`).join('')}</div>
  ${F.type==='out'?`<button class="sw" data-a="fsplit" aria-pressed="${F.split}"><span><b>Patungan</b><small>Dibayar bareng satu orang atau lebih, misalnya teman</small></span><span class="tog ${F.split?'on':''}"></span></button>
  ${F.split?`<div class="splitbox"><datalist id="f-people">${names().map(n=>`<option value="${esc(n)}">`).join('')}</datalist>
  ${F.splits.map((s,i)=>`<div class="sprow"><input class="field" data-sp="${i}" data-f="person" list="f-people" value="${esc(s.person)}" placeholder="Nama orang ${i+1}" autocomplete="off"><input class="field money" data-sp="${i}" data-f="amount" inputmode="numeric" value="${dots(s.amount)}" placeholder="Bagiannya" autocomplete="off"><button class="x" data-a="sprm" data-i="${i}" aria-label="Hapus orang ${i+1}">${sv('close')}</button></div>${F.edit||tp?'':`<label class="chk sm"><input type="checkbox" data-sp="${i}" data-f="paid" ${s.paid?'checked':''}> ${esc(s.person||'Dia')} sudah transfer (ke dompet ini)</label>`}`).join('')}
  <button class="link" data-a="spadd" style="min-height:40px">+ Tambah orang</button>
  <div class="qs">${F.splits.length>1?`<button data-a="fq" data-k="eqme">Bagi rata ${F.splits.length+1} (aku ikut)</button><button data-a="fq" data-k="eq">Bagi rata ${F.splits.length} (tanpa aku)</button>`:`<button data-a="fq" data-k="eqme">Bagi 2</button><button data-a="fq" data-k="0.4">Dia 40%</button><button data-a="fq" data-k="0.6">Dia 60%</button><button data-a="fq" data-k="eq">Dia semua</button>`}</div>
  <div class="calc"><span class="mut">Bagian orang lain</span><b id="f-others">${rp(o)}</b></div><div class="calc" style="border:0;padding-top:4px;margin-top:4px"><span class="mut">Bagianmu (masuk pengeluaran)</span><b id="f-my" style="color:${my<0?'var(--red)':'inherit'}">${my<0?'−':''}${rp(my)}</b></div></div>`:''}`:''}`}
  <span class="lbl">Catatan</span><input class="field" id="f-note" value="${esc(F.note)}" placeholder="${x?'Contoh: isi saldo GoPay':F.type==='out'?'Contoh: bakso depan klinik':'Contoh: gaji Desember'}" autocomplete="off" maxlength="80">
  <span class="lbl">Tag (opsional)</span><input class="field" id="f-tag" value="${esc(tagStr(F.tags))}" placeholder="#mudik #kado" autocomplete="off" autocapitalize="none">
  ${tags.length?`<div class="qs">${tags.map(g=>`<button data-a="ftag" data-k="${esc(g)}">#${esc(g)}</button>`).join('')}</div>`:''}
  ${tp?'':`<span class="lbl">Tanggal</span><input class="field" id="f-date" type="date" value="${esc(F.date)}" max="${today()}">`}
  ${x||tp?'':`<span class="lbl">Foto struk / nota</span><div class="photo">${F.photo?`<img src="${F.photo}" alt="Foto struk" data-a="pview">`:''}<label class="mini ghost" style="display:inline-flex;align-items:center;gap:6px"><svg viewBox="0 0 24 24" width="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICON.camera}</svg>${F.photo?'Ganti':'Tambah foto'}<input type="file" id="f-photo" accept="image/*" hidden></label>${F.photo?'<button class="del" data-a="pdel">Hapus foto</button>':''}</div>`}
  <p class="err" id="f-err"></p>
  <div class="actions"><button class="btn pri" data-a="fsave">${tp?'Simpan template':F.edit?'Simpan perubahan':'Simpan'}</button>${tp&&F.tplId?'<button class="btn dan" data-a="tdel">Hapus template</button>':''}${F.edit?'<button class="btn sec" data-a="f2tpl">Jadikan template</button><button class="btn dan" data-a="fdel">Hapus transaksi</button>':''}</div>`)}
function readForm(){if(!F||!$('#f-amt'))return;const v=id=>$(id)?.value;F.amount=digits(v('#f-amt'));F.note=(v('#f-note')||'').trim();if($('#f-date'))F.date=v('#f-date')||today();if($('#f-fee'))F.fee=digits(v('#f-fee'));if($('#f-tname'))F.tname=v('#f-tname');
  if($('#f-tag'))F.tags=parseTags(v('#f-tag'));
  document.querySelectorAll('[data-sp]').forEach(el=>{const s=F.splits[+el.dataset.sp];if(!s)return;const f=el.dataset.f;if(f==='person')s.person=el.value;else if(f==='amount')s.amount=digits(el.value);else if(f==='paid')s.paid=el.checked})}
function memFill(){const m=memOf(F.category);if(!F.split)return;if(m&&!F.touched){F.splits=m.map(p=>({person:p.person,amount:Math.round(F.amount*p.ratio),paid:false}))}if(!F.splits.length)F.splits=[{person:'',amount:0,paid:false}]}
function updCalc(){if(!$('#f-my'))return;readForm();const {o,my}=splitTotals();$('#f-others').textContent=rp(o);const m=$('#f-my');m.textContent=(my<0?'−':'')+rp(my);m.style.color=my<0?'var(--red)':''}
let lastSig='',lastAt=0;const dup=sig=>{const d=sig===lastSig&&Date.now()-lastAt<2000;lastSig=sig;lastAt=Date.now();return d};
function normSplits(){const out=[];for(const s of F.splits){const n=s.person.trim();if(!n&&!s.amount)continue;const ex=people().find(p=>key(p.name)===key(n));const nm=ex?ex.name:n;const d=out.find(o=>key(o.person)===key(nm));if(d){d.amount+=s.amount;d.paid=d.paid||s.paid}else out.push({person:nm,amount:s.amount,paid:s.paid})}return out}
async function saveForm(){readForm();const err=m=>{$('#f-err').textContent=m};const x=F.type==='xfer',tp=!!F.tpl;
  if(tp&&!(F.tname||'').trim())return err('Isi nama template.');
  if(!F.amount&&!tp)return err('Isi jumlahnya dulu.');
  if(x){if(!F.from||!F.to)return err('Pilih dompet asal dan tujuan.');if(F.from===F.to)return err('Dompet asal dan tujuan harus beda.')}
  else if(!F.wallet)return err('Pilih dompet.');
  let splits=[];
  if(!x&&F.type==='out'&&F.split){splits=normSplits();if(!splits.length)return err('Isi nama orang yang ikut patungan.');
    if(splits.some(s=>!s.person))return err('Ada bagian yang belum diisi namanya.');if(splits.some(s=>!s.amount)&&F.amount)return err('Isi bagian tiap orang.');
    if(F.amount&&sum(splits,s=>s.amount)>F.amount)return err('Total bagian orang lain lebih besar dari total.')}
  if(tp){const t={id:F.tplId||'t'+uid(),name:F.tname.trim(),type:F.type,amount:F.amount,category:x?null:F.category,wallet:x?null:F.wallet,from:x?F.from:null,to:x?F.to:null,fee:x?F.fee:0,note:F.note,tags:F.tags,splits:splits.map(s=>({person:s.person,amount:s.amount}))};
    if(F.tplId)Object.assign(S.tpl.find(y=>y.id===F.tplId),t);else S.tpl.push(t);close();commit();toast('Template disimpan');return}
  if(!F.edit&&dup([F.type,F.amount,F.category,F.note,F.date,F.wallet,JSON.stringify(splits)].join('|')))return close();
  const sp=splits.map(s=>({person:s.person,amount:s.amount}));
  const base=x?{type:'xfer',amount:F.amount,from:F.from,to:F.to,fee:F.fee||0,note:F.note,date:F.date,category:null,wallet:null,splits:undefined,tags:F.tags}:{type:F.type,amount:F.amount,category:F.category,note:F.note,date:F.date,wallet:F.wallet,splits:sp.length?sp:undefined,from:undefined,to:undefined,fee:undefined,tags:F.tags};
  if(!base.tags.length)base.tags=undefined;
  let t;
  if(F.edit){t=S.tx.find(y=>y.id===F.id);Object.assign(t,base);delete t.demo;delete t.split}
  else{t={id:uid(),...base,at:Date.now()};if(F.recurId){t.recur=F.recurId;const r=S.recur.find(r=>r.id===F.recurId);if(r&&F.recurMonth&&!(r.done||[]).includes(F.recurMonth))(r.done=r.done||[]).push(F.recurMonth)}S.tx.push(t);
    for(const s of splits)if(s.paid)S.pay.push({id:uid(),kind:'recv',person:s.person,amount:s.amount,date:F.date,wallet:F.wallet,note:'Bagian '+(F.note||cat(F.category).name),at:Date.now()})}
  for(const k of Object.keys(t))if(t[k]===undefined)delete t[k];
  if(!x&&F.photoChanged){if(F.photo){await photoPut(t.id,F.photo);t.photo=true}else{await photoDel(t.id);delete t.photo}}
  if(x)S.lastWallet=F.from;else S.lastWallet=F.wallet;
  if(sp.length)S.mem[F.category]={people:sp.map(s=>({person:s.person,ratio:s.amount/F.amount}))};
  const ed=F.edit;close();commit();toast(ed?'Perubahan disimpan':'Tersimpan')}
