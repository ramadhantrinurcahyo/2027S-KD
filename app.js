
/* =====================================================================
   1. REGULASI RESMI — KepmenPAN-RB Nomor 674 Tahun 2026
   ===================================================================== */
const RULES = {
  TWK: {
    total: 30, max: 150, pg: 65,
    subs: ['Nasionalisme','Integritas','Bela Negara','Empat Konsensus Kebangsaan','Bahasa Indonesia']
  },
  TIU: {
    total: 35, max: 175, pg: 80,
    subs: [
      'Silogisme','Penalaran Induktif','Penalaran Analitis',
      'Berhitung','Deret Angka','Perbandingan Kuantitatif','Soal Cerita',
      'Figural Serial','Figural Analogi','Figural Penalaran Matriks'
    ]
  },
  TKP: {
    total: 45, max: 225, pg: 166,
    subs: ['Pelayanan Publik','Jejaring Kerja','Sosial Budaya','Teknologi Informasi dan Komunikasi','Profesionalisme','Anti Radikalisme']
  }
};
const PASS_MODES = {
  umum: { label: 'Kebutuhan Umum', twk: 65, tiu: 80, tkp: 166, totalMin: 311, desc: 'Wajib lolos ketiga ambang batas: TWK ≥ 65, TIU ≥ 80, TKP ≥ 166. Tie-breaker: TKP > TIU > TWK.' },
  cumlaude: { label: 'Cum Laude & Diaspora', twk: 0, tiu: 85, tkp: 0, totalMin: 311, desc: 'Nilai kumulatif ≥ 311 dan TIU ≥ 85. Tie-breaker: TKP > TIU > TWK.' },
  disab: { label: 'Disabilitas & Putra/Putri Papua', twk: 0, tiu: 60, tkp: 0, totalMin: 286, desc: 'Nilai kumulatif ≥ 286 dan TIU ≥ 60. Tie-breaker: TKP > TIU > TWK.' },
  olahraga: { label: 'Olahragawan berprestasi (skor saja)', twk:0, tiu:0, tkp:0, totalMin:0, noAuto:true, desc:'Ambang batas kebutuhan ini bergantung pada nilai pelamar pada kebutuhan khusus tersebut; aplikasi hanya menampilkan skor latihan.' }
};

function mulberry32(a){return function(){let t=a+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Render numeric slash fractions as real stacked numerator/denominator elements.
function renderMathText(value,group){
  const text=String(value??'');
  if(group!=='TIU')return esc(text);
  const operand=String.raw`(?:\([0-9.,√²³⁰¹⁴⁵⁶⁷⁸⁹+−\-×÷*/ \t]+\)|√?\d+(?:[.,]\d+)*(?:[²³⁰¹⁴⁵⁶⁷⁸⁹])?)`;
  const re=new RegExp('('+operand+')\\s*/\\s*('+operand+')','g');
  let cursor=0,out='';
  for(const m of text.matchAll(re)){
    const at=m.index, end=at+m[0].length;
    // Keep chained slashes such as dates and non-mathematical labels as plain text.
    if(/\d[.,]$|[\d/]$/.test(text.slice(0,at))||/^(?:\d|[.,]\d|\s*\/)/.test(text.slice(end))||/\/\s*$/.test(text.slice(0,at)))continue;
    const unwrap=v=>v[0]==='('&&v[v.length-1]===')'?v.slice(1,-1).trim():v;
    const top=unwrap(m[1]),bottom=unwrap(m[2]);
    out+=esc(text.slice(cursor,at));
    out+='<span class="math-frac" role="math" aria-label="'+esc(top+' per '+bottom)+'"><span class="math-num">'+renderMathText(top,'TIU')+'</span><span class="math-den">'+renderMathText(bottom,'TIU')+'</span></span>';
    cursor=end;
  }
  return out+esc(text.slice(cursor));
}
function shuffle(r,arr){const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function polyPts(cx,cy,rad,sides,rotDeg=0){
  const pts=[];
  for(let i=0;i<sides;i++){
    const a=(rotDeg-90+i*360/sides)*Math.PI/180;
    pts.push(`${(cx+rad*Math.cos(a)).toFixed(1)},${(cy+rad*Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(' ');
}
function shapeSvg(spec,sz=64){
  const c=sz/2, scale=spec.scale||1, r=sz*0.31*scale;
  const fill=spec.fill==='solid'?'#1e293b':spec.fill==='stripe'?'url(#st)':'#ffffff';
  const sw=spec.sw||2.3;
  let g='';
  if(spec.kind==='tile'){
    const vals=Array.isArray(spec.cells)?spec.cells.slice(0,9):[];
    const pad=sz*.10, step=sz*.80/3;
    g='<rect x="'+pad+'" y="'+pad+'" width="'+(step*3)+'" height="'+(step*3)+'" rx="2" fill="#fff" stroke="#94a3b8" stroke-width="1"/>';
    for(let i=1;i<3;i++){
      const p=pad+i*step;
      g+='<path d="M'+p+' '+pad+' V'+(pad+3*step)+' M'+pad+' '+p+' H'+(pad+3*step)+'" stroke="#d4dce5" stroke-width="1"/>';
    }
    vals.forEach((v,i)=>{if(v===1||v===2){const x=pad+(i%3+.5)*step,y=pad+(Math.floor(i/3)+.5)*step;
      g+='<circle cx="'+x+'" cy="'+y+'" r="'+step*.30+'" fill="'+(v===1?'#18263f':'#fff')+'" stroke="#18263f" stroke-width="'+Math.max(1.1,sz/42)+'"/>';
    }});
  } else if(spec.kind==='glyph'){
    const cx=sz/2,rad=sz*.29, black='#18263f',stroke=1.6;
    if(spec.outer===0)g='<circle cx="'+cx+'" cy="'+cx+'" r="'+rad+'" fill="#fff" stroke="'+black+'" stroke-width="'+stroke+'"/>';
    else if(spec.outer===1)g='<rect x="'+(cx-rad)+'" y="'+(cx-rad)+'" width="'+(rad*2)+'" height="'+(rad*2)+'" fill="#fff" stroke="'+black+'" stroke-width="'+stroke+'"/>';
    else g='<polygon points="'+polyPts(cx,cx,rad*1.18,3,0)+'" fill="#fff" stroke="'+black+'" stroke-width="'+stroke+'" stroke-linejoin="round"/>';
    const marks=[[.12,.12],[.88,.12],[.88,.88],[.12,.88]],mark=marks[spec.dot%4];
    g+='<circle cx="'+(mark[0]*sz)+'" cy="'+(mark[1]*sz)+'" r="'+(sz*.046)+'" fill="'+black+'"/>';
    const rr=sz*.17, yy=sz*.09, xx=sz*.056;
    g+='<g transform="rotate('+(spec.rot%4*90)+' '+cx+' '+cx+')"><path d="M'+(cx-xx)+' '+(cx+rr)+' L'+(cx-xx)+' '+(cx-yy)+' L'+(cx-rr*.71)+' '+(cx-yy)+' L'+cx+' '+(cx-rr)+' L'+(cx+rr*.71)+' '+(cx-yy)+' L'+(cx+xx)+' '+(cx-yy)+' L'+(cx+xx)+' '+(cx+rr)+' Z" stroke="'+black+'" stroke-width="1.2" stroke-linejoin="round" fill="'+(spec.fill?'#18263f':'#fff')+'"/></g>';
  } else if(spec.kind==='poly'){
    if(spec.sides===0) g=`<circle cx="${c}" cy="${c}" r="${r}" fill="${fill}" stroke="#1e293b" stroke-width="${sw}"/>`;
    else g=`<polygon points="${polyPts(c,c,r,spec.sides,spec.rot||0)}" fill="${fill}" stroke="#1e293b" stroke-width="${sw}" stroke-linejoin="round"/>`;
    if(spec.dot){g+=`<circle cx="${c}" cy="${c}" r="${sz*0.075}" fill="${spec.fill==='solid'?'#ffffff':'#1e293b'}"/>`}
  } else if(spec.kind==='arrow'){
    const a=spec.rot||0;
    const dash=spec.dashed?`stroke-dasharray="4 3"`:'';
    g=`<g transform="rotate(${a} ${c} ${c})">`+
      `<line x1="${c}" y1="${c+sz*0.28}" x2="${c}" y2="${c-sz*0.16}" stroke="#1e293b" stroke-width="3.4" ${dash} stroke-linecap="round"/>`+
      `<polygon points="${c},${c-sz*0.32} ${c-sz*0.15},${c-sz*0.08} ${c+sz*0.15},${c-sz*0.08}" fill="${fill}" stroke="#1e293b" stroke-width="1.8"/>`+
      (spec.dot?`<circle cx="${c}" cy="${c+sz*0.28}" r="${sz*0.065}" fill="#1e293b"/>`:'')+
      `</g>`;
  } else if(spec.kind==='dots'){
    const n=spec.count;
    const pos=[[0.24,0.24],[0.5,0.24],[0.76,0.24],[0.24,0.5],[0.5,0.5],[0.76,0.5],[0.24,0.76],[0.5,0.76],[0.76,0.76]];
    const idxs=({1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8],7:[0,2,3,4,5,6,8],8:[0,1,2,3,5,6,7,8],9:[0,1,2,3,4,5,6,7,8]})[n]||[4];
    const df=spec.fill==='outline'?'#ffffff':'#1e293b';
    g=idxs.map(k=>`<circle cx="${(pos[k][0]*sz).toFixed(1)}" cy="${(pos[k][1]*sz).toFixed(1)}" r="${(sz*0.082).toFixed(1)}" fill="${df}" stroke="#1e293b" stroke-width="1.8"/>`).join('');
  } else if(spec.kind==='orbit'){
    const coords=[[0.25,0.25],[0.75,0.25],[0.75,0.75],[0.25,0.75]];
    const [ox,oy]=coords[(spec.pos%4+4)%4];
    const outer=spec.frame==='ci'?`<circle cx="${c}" cy="${c}" r="${sz*0.36}" fill="none" stroke="#94a3b8" stroke-width="1.8"/>`:`<rect x="${sz*0.14}" y="${sz*0.14}" width="${sz*0.72}" height="${sz*0.72}" rx="6" fill="none" stroke="#94a3b8" stroke-width="1.8"/>`;
    g=outer+`<circle cx="${ox*sz}" cy="${oy*sz}" r="${sz*0.115}" fill="${spec.fill==='solid'?'#1e293b':spec.fill==='stripe'?'url(#st)':'#ffffff'}" stroke="#1e293b" stroke-width="2.1"/>`;
  } else if(spec.kind==='nested'){
    const drawS=(name,rad,fl)=>{
      if(name==='sq')return `<rect x="${c-rad}" y="${c-rad}" width="${rad*2}" height="${rad*2}" fill="${fl}" stroke="#1e293b" stroke-width="2.1"/>`;
      if(name==='ci')return `<circle cx="${c}" cy="${c}" r="${rad}" fill="${fl}" stroke="#1e293b" stroke-width="2.1"/>`;
      if(name==='tr')return `<polygon points="${polyPts(c,c,rad*1.1,3,0)}" fill="${fl}" stroke="#1e293b" stroke-width="2.1"/>`;
      if(name==='dm')return `<polygon points="${polyPts(c,c,rad*1.08,4,45)}" fill="${fl}" stroke="#1e293b" stroke-width="2.1"/>`;
      return `<polygon points="${polyPts(c,c,rad*1.05,6,0)}" fill="${fl}" stroke="#1e293b" stroke-width="2.1"/>`;
    };
    g=drawS(spec.outer,r,'#ffffff')+drawS(spec.inner,r*0.48,fill);
  } else if(spec.kind==='rays'){
    const m=spec.mask;
    g=`<circle cx="${c}" cy="${c}" r="3.6" fill="#1e293b"/>`;
    if(m&1) g+=`<line x1="${c}" y1="${c}" x2="${c}" y2="${sz*0.12}" stroke="#1e293b" stroke-width="3.4" stroke-linecap="round"/>`;
    if(m&2) g+=`<line x1="${c}" y1="${c}" x2="${sz*0.88}" y2="${c}" stroke="#1e293b" stroke-width="3.4" stroke-linecap="round"/>`;
    if(m&4) g+=`<line x1="${c}" y1="${c}" x2="${c}" y2="${sz*0.88}" stroke="#1e293b" stroke-width="3.4" stroke-linecap="round"/>`;
    if(m&8) g+=`<line x1="${c}" y1="${c}" x2="${sz*0.12}" y2="${c}" stroke="#1e293b" stroke-width="3.4" stroke-linecap="round"/>`;
    if(m&16) g+=`<line x1="${c}" y1="${c}" x2="${sz*0.82}" y2="${sz*0.18}" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>`;
  }
  const defs=`<defs><pattern id="st" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="#1e293b" stroke-width="2.2"/></pattern></defs>`;
  return `<svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" xmlns="http://www.w3.org/2000/svg">${spec.fill==='stripe'?defs:''}${g}</svg>`;
}
function renderDrillSources(q){
  if(!q||!Array.isArray(q.sumber)||!q.sumber.length)return '';
  const safe=q.sumber.filter(x=>x&&typeof x.url==='string'&&/^https:\/\/(jdih\.dpr\.go\.id|www\.kemhan\.go\.id|ejaan\.kemendikdasmen\.go\.id)\//.test(x.url));
  return safe.length?'<div class="drill-source muted small">Rujukan: '+safe.map(x=>'<a href="'+esc(x.url)+'" target="_blank" rel="noopener">'+esc(x.judul)+'</a>').join(' · ')+'</div>':'';
}
function renderNumTable(table){
  if(!table||!Array.isArray(table.headers)||!Array.isArray(table.rows))return '';
  const cells=table.rows.map(row=>Array.isArray(row)?'<tr>'+row.map((v,i)=>{
    const unknown=String(v).trim().toLowerCase()==='x';
    const cell=unknown?' <span class="table-unknown">'+esc(v)+'</span>':renderMathText(v,'TIU');
    return (i===0&&table.headers[0]==='Urutan ke-'?'<th scope="row">'+cell+'</th>':'<td>'+cell+'</td>');
  }).join('')+'</tr>':'').join('');
  return '<div class="num-table-wrap" role="region" aria-label="Tabel soal bilangan" tabindex="0"><table class="num-table"><thead><tr>'+table.headers.map(h=>'<th scope="col">'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+cells+'</tbody></table></div>';
}
function renderFigStim(fig){
  if(!fig)return'';
  const cell=it=>`<div class="fig-cell">${it?shapeSvg(it,62):'<span style="font-size:26px;font-weight:800;color:#1d4ed8">?</span>'}</div>`;
  if(fig.mode==='serial'){
    return `<div class="fig-box"><div class="fig-serial">${fig.items.map((it,i)=>cell(it)+(i<fig.items.length-1?'<span style="font-weight:800;color:#64748b">→</span>':'')).join('')}</div></div>`;
  }
  if(fig.mode==='analogi'){
    return `<div class="fig-box"><div class="fig-serial">${cell(fig.a)}<b style="font-size:18px">:</b>${cell(fig.b)}<b style="font-size:20px;color:#1d4ed8;margin:0 4px">::</b>${cell(fig.c)}<b style="font-size:18px">:</b>${cell(null)}</div></div>`;
  }
  if(fig.mode==='matrix'){
    return `<div class="fig-box"><div class="fig-matrix">${fig.grid.map(it=>cell(it)).join('')}</div></div>`;
  }
  return'';
}

const LS_KEY='skd_cpns_2026_v2_state';
const BANK_REV='fixed-2200-v2';
let STATE={
  theme:'light', passMode:'umum', history:[], bookmarks:{}, wrongIds:{}, seenIds:{},
  bestPkg:{}, legacyBestPkg:{}, bankRevision:null, customBank:[], activeSession:null, qSize:16
};
function loadState(){
  try{const s=JSON.parse(localStorage.getItem(LS_KEY)||'null');if(s)STATE=Object.assign(STATE,s)}catch(e){}
  if(STATE.bankRevision!==BANK_REV){
    STATE.legacyBestPkg={...STATE.legacyBestPkg,...STATE.bestPkg};STATE.bestPkg={};STATE.bankRevision=BANK_REV;saveState();
  }
  if(!PASS_MODES[STATE.passMode])STATE.passMode='umum';
  document.documentElement.setAttribute('data-theme',STATE.theme);
}
function saveState(){
  try{localStorage.setItem(LS_KEY,JSON.stringify(STATE));return true}
  catch(e){
    // Jika kuota browser hampir penuh, pertahankan 10 riwayat terbaru beserta detailnya.
    try{STATE.history=STATE.history.slice(0,10);localStorage.setItem(LS_KEY,JSON.stringify(STATE));return true}
    catch(e2){console.error('Gagal menyimpan data SKD ke browser:',e2);if(typeof toast==='function')toast('Penyimpanan browser penuh/tidak tersedia. Ekspor hasil untuk cadangan.');return false}
  }
}

function normalizeSub(group,sub){
  if(group==='TKP'){
    if((sub==='Adaptasi TIK'||sub==='Adaptasi terhadap perkembangan teknologi informasi dan komunikasi'))return 'Teknologi Informasi dan Komunikasi';
    if(sub==='Antiradikalisme')return 'Anti Radikalisme';
  }
  return String(sub||'Umum');
}
// Bank bundled separately. Full packages are deterministic, not assembled by random draw.
const BANK_CACHE={};
function sourceBank(group){
  if(BANK_CACHE[group])return BANK_CACHE[group];
  const src=window['BANK_'+group+'_EXTRA'];
  if(!Array.isArray(src))return [];
  const valid=src.filter(x=>x&&typeof x.q==='string'&&x.q.trim()&&Array.isArray(x.opts)&&x.opts.length===5&&
    (group==='TKP'?x.opts.every(o=>o&&typeof o.t==='string'&&Number.isInteger(o.s))&&[...x.opts.map(o=>o.s)].sort().join()=='1,2,3,4,5':
    Number.isInteger(x.ans)&&x.ans>=0&&x.ans<5&&x.opts.every(o=>typeof o==='string')));
  BANK_CACHE[group]=valid.map((x,i)=>{
    const opts=group==='TKP'?x.opts.map(o=>({text:o.t,score:o.s,ok:o.s>=4})):
      x.opts.map((t,j)=>({text:t,score:j===x.ans?5:0,ok:j===x.ans,...(x.optfigs?.[j]?{fig:x.optfigs[j]}:{})}));
    return {id:x.id||group+'26-'+(i+1),group,sub:normalizeSub(group,x.sub),q:x.q,opts,exp:String(x.exp||''),paket:x.paket,...(x.fig?{fig:x.fig}:{}),...(x.table?{table:x.table}:{}),...(x.referensi?{referensi:x.referensi}:{}),...(x.tingkat?{tingkat:x.tingkat}:{})};
  });
  return BANK_CACHE[group];
}
const DRILL_CACHE={};
function drillBank(group){
  if(DRILL_CACHE[group])return DRILL_CACHE[group];
  const raw=window['BANK_DRILL_'+group];
  if(!Array.isArray(raw)||!['TWK','TIU','TKP'].includes(group))return [];
  DRILL_CACHE[group]=raw.filter(x=>x.group===group&&x.jenis==='drill'&&typeof x.id==='string'&&typeof x.q==='string'&&x.q.trim()&&Array.isArray(x.opts)&&x.opts.length===5&&(group==='TKP'?x.opts.every(o=>o&&typeof o.t==='string'&&o.t.trim()&&Number.isInteger(o.s))&&x.opts.map(o=>o.s).sort((a,b)=>a-b).join()==='1,2,3,4,5':x.opts.every(t=>typeof t==='string')&&Number.isInteger(x.ans)&&x.ans>=0&&x.ans<5)).map(x=>({
    id:x.id,group,jenis:'drill',sub:normalizeSub(group,x.sub),q:x.q,opts:group==='TKP'?x.opts.map(o=>({text:o.t,score:o.s,ok:o.s>=4})):x.opts.map((t,j)=>({text:t,score:j===x.ans?5:0,ok:j===x.ans,...(x.optfigs?.[j]?{fig:x.optfigs[j]}:{})})),exp:x.exp,tingkat:x.tingkat,topik:x.topik,...(x.keluarga?{keluarga:x.keluarga}:{}),
    ...(x.fig?{fig:x.fig}:{}),...(x.table?{table:x.table}:{}),...(x.referensi?{referensi:x.referensi}:{}),...(x.sumber?{sumber:x.sumber}:{})
  }));
  return DRILL_CACHE[group];
}
function drillTIUBank(){return drillBank('TIU')}
function drillTWKBank(){return drillBank('TWK')}
function drillTKPBank(){return drillBank('TKP')}
function externalTWK(){return sourceBank('TWK')}
function externalTIU(){return sourceBank('TIU')}
function externalTKP(){return sourceBank('TKP')}
function signature(q){
  const variant=q.referensi?.startsWith('Berhitung: kesetaraan')?q.opts.map(o=>o.text).sort():null;
  return q.group+'|'+q.q.trim().toLowerCase()+'|'+JSON.stringify([q.fig||null,q.table||null,variant]);
}
function uniqueQuestionPool(items){const seen=new Set();return items.filter(x=>{const k=signature(x);if(seen.has(k))return false;seen.add(k);return true})}
function allPool(group){return uniqueQuestionPool([...drillBank(group),...STATE.customBank.filter(x=>x.group===group)])}
function allTWKPool(){return allPool('TWK')}
function allTIUPool(){return allPool('TIU')}
function allTKPPool(){return allPool('TKP')}
function buildPackage(pkgNo){
  const out=['TWK','TIU','TKP'].map(g=>sourceBank(g).filter(x=>x.paket===pkgNo));
  if(out.some((v,i)=>v.length!==[30,35,45][i]))return [];
  return out.flat();
}
function eligible(group,cfg){
  const subs=cfg.subs[group];return allPool(group).filter(x=>!subs.length||subs.includes(x.sub));
}
// Pick different case families first; preserve priority order inside each round.
function spreadFamilies(pool){
  const groups=new Map();
  for(const q of pool){const k=q.keluarga||q.id;if(!groups.has(k))groups.set(k,[]);groups.get(k).push(q)}
  const out=[];for(let i=0;out.length<pool.length;i++)for(const a of groups.values())if(a[i])out.push(a[i]);
  return out;
}
function buildCustomPool(cfg){
  const r=mulberry32(Date.now()&0xffffffff);
  const out=[];
  for(const g of ['TWK','TIU','TKP']){
    let pool=shuffle(r,eligible(g,cfg));
    if(cfg.prioritize)pool.sort((a,b)=>((STATE.wrongIds[b.id]?2:!STATE.seenIds[b.id]?1:0)-(STATE.wrongIds[a.id]?2:!STATE.seenIds[a.id]?1:0)));
    out.push(...(g==='TKP'?spreadFamilies(pool):pool).slice(0,cfg.counts[g]));
  }
  return cfg.order==='random'?shuffle(r,out):out;
}

/* =====================================================================
   7. UI HELPERS, MODAL KONFIRMASI (TANPA alert/confirm), NAVIGASI
   ===================================================================== */
let VIEW='home', TIMER_INT=null, LAST_RESULT=null, NAV_FILTER='all', NAV_SCROLL=0;
const app=document.getElementById('app');

function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.remove('hide');clearTimeout(toast._t);toast._t=setTimeout(()=>t.classList.add('hide'),2800)}
function showModal(title,bodyHtml,onConfirm,confirmText='Ya, Lanjutkan',confirmCls='primary'){
  const root=document.getElementById('modalRoot');
  root.innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()">
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
      <h2 id="modalTitle" style="margin-bottom:8px">${esc(title)}</h2>
      <div class="muted" style="margin-bottom:16px">${bodyHtml}</div>
      <div class="row" style="justify-content:flex-end">
        <button class="btn sm" onclick="closeModal()">Batal</button>
        <button class="btn sm ${confirmCls}" id="modalOkBtn">${esc(confirmText)}</button>
      </div>
    </div>
  </div>`;
  document.getElementById('modalOkBtn').onclick=()=>{closeModal();onConfirm()};
  document.getElementById('modalOkBtn').focus();
}
function closeModal(){document.getElementById('modalRoot').innerHTML=''}
function toggleDrawer(force){
  const sp=document.getElementById('sidePanel'), bg=document.getElementById('drawerBg');
  if(!sp||!bg)return;
  const open=force!==undefined?force:!sp.classList.contains('open');
  sp.classList.toggle('open',open);
  bg.classList.toggle('open',open);
}
function toggleTheme(){
  STATE.theme=STATE.theme==='light'?'dark':'light';
  document.documentElement.setAttribute('data-theme',STATE.theme);
  document.getElementById('themeBtn').textContent=STATE.theme==='light'?'🌙 Gelap':'☀️ Terang';
  saveState();
}
function go(v){
  if(VIEW==='exam'&&v!=='exam'){stopTimer();NAV_SCROLL=document.getElementById('questionNavScroll')?.scrollTop||0;}
  toggleDrawer(false);
  VIEW=v;
  document.querySelectorAll('#mainNav button').forEach(b=>b.classList.toggle('active',b.dataset.view===v));
  render();
  window.scrollTo({top:0,behavior:'smooth'});
}
function stopTimer(){if(TIMER_INT){clearInterval(TIMER_INT);TIMER_INT=null}}
function fmtTime(sec){const m=Math.floor(sec/60),s=Math.floor(sec%60);return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`}

function startSession(meta,questions){
  if(!questions.length){toast('Bank soal tidak lengkap atau soal tidak tersedia. Periksa file bank.');return}
  const pray=()=>showModal('Sebelum memulai, mari berdoa','<div class="prayer"><div class="prayer-symbol" aria-hidden="true">✦</div><p>Luangkan waktu sejenak untuk berdoa sesuai agama dan keyakinan Anda. Semoga diberi ketenangan, kemudahan, dan hasil terbaik.</p><p class="small">Timer baru dimulai setelah Anda memilih Mulai.</p></div>',()=>beginSession(meta,questions),'Sudah berdoa, mulai');
  if(STATE.activeSession)showModal('Ganti sesi yang sedang berlangsung?','Sesi sebelumnya belum selesai. Jika dilanjutkan, progres sesi tersebut akan diganti.',pray,'Lanjutkan ke sesi baru','warn');
  else pray();
}
function beginSession(meta,questions){

  if(!questions.length){toast('Pilih minimal 1 soal untuk memulai.');return}
  STATE.activeSession={
    title:meta.title,kind:meta.kind,pkgNo:meta.pkgNo||null,mode:meta.mode||'exam',bankRevision:BANK_REV,
    durationSec:meta.durationSec,remainSec:meta.durationSec,paused:false,passMode:STATE.passMode,
    questions,answers:{},ragu:{},checked:{},idx:0,startedAt:Date.now()
  };
  NAV_FILTER='all';NAV_SCROLL=0;REV_FILTER='all';saveState();VIEW='exam';
  document.querySelectorAll('#mainNav button').forEach(b=>b.classList.remove('active'));
  startTimer();render();
}
function startPackage(n,mins=100){
  startSession({title:`Tryout CAT Paket ${String(n).padStart(2,'0')}`,kind:'full',pkgNo:n,mode:'exam',durationSec:mins*60},buildPackage(n));
}
function resumeSession(){if(!STATE.activeSession)return;VIEW='exam';document.querySelectorAll('#mainNav button').forEach(b=>b.classList.remove('active'));startTimer();document.body.classList.add('exam-view');renderExam({ensureCurrent:true,resetQuestion:true})}
function startTimer(){
  stopTimer();
  const s=STATE.activeSession;
  if(!s||!s.durationSec)return;
  let lastTick=Date.now();
  TIMER_INT=setInterval(()=>{
    if(!STATE.activeSession||VIEW!=='exam')return;
    const now=Date.now();if(STATE.activeSession.paused){lastTick=now;return}
    const elapsed=Math.floor((now-lastTick)/1000);if(elapsed<1)return;lastTick+=elapsed*1000;
    const prev=STATE.activeSession.remainSec;STATE.activeSession.remainSec=Math.max(0,prev-elapsed);
    const el=document.getElementById('examTimer');
    if(el){
      const rem=Math.max(0,STATE.activeSession.remainSec);
      el.textContent='⏱ '+fmtTime(rem);
      el.className='timer'+(rem<180?' bad':rem<600?' warn':'');
    }
    if(Math.floor(prev/10)!==Math.floor(STATE.activeSession.remainSec/10))saveState();
    if(STATE.activeSession.remainSec<=0)finishExam(true);
  },1000);
}

/* =====================================================================
   8. EVALUASI, SKOR & HASIL
   ===================================================================== */
function computeResult(s){
  const byGroup={TWK:{n:0,score:0,max:0,ok:0},TIU:{n:0,score:0,max:0,ok:0},TKP:{n:0,score:0,max:0,ok:0}};
  const bySub={};let answered=0;
  s.questions.forEach((q,i)=>{
    const g=byGroup[q.group];if(!g)return;g.n++;g.max+=5;
    if(!bySub[q.sub])bySub[q.sub]={group:q.group,n:0,score:0,max:0,ok:0};
    bySub[q.sub].n++;bySub[q.sub].max+=5;
    const pickIdx=s.answers[i];
    STATE.seenIds[q.id]=true;
    if(pickIdx!==undefined){
      answered++;
      const opt=q.opts[pickIdx], sc=opt?opt.score:0;
      g.score+=sc;bySub[q.sub].score+=sc;
      const isGood=q.group==='TKP'?sc>=4:sc===5;
      if(isGood){g.ok++;bySub[q.sub].ok++;}
      if(q.group==='TKP'&&q.jenis==='drill'?sc===5:isGood)delete STATE.wrongIds[q.id];else STATE.wrongIds[q.id]=true;
    }else STATE.wrongIds[q.id]=true;
  });
  const total=byGroup.TWK.score+byGroup.TIU.score+byGroup.TKP.score;
  const maxTotal=byGroup.TWK.max+byGroup.TIU.max+byGroup.TKP.max;
  const passMode=s.passMode||STATE.passMode;const pm=PASS_MODES[passMode]||PASS_MODES.umum;
  const passed=s.kind==='full'&&!pm.noAuto?(byGroup.TWK.score>=pm.twk&&byGroup.TIU.score>=pm.tiu&&byGroup.TKP.score>=pm.tkp&&total>=pm.totalMin):null;
  return {id:`H-${Date.now()}-${Math.random().toString(36).slice(2,8)}`,title:s.title,kind:s.kind,pkgNo:s.pkgNo,mode:s.mode,total,maxTotal,answered,qCount:s.questions.length,byGroup,bySub,passed,passMode,finishedAt:new Date().toISOString(),usedSec:s.durationSec?Math.max(0,s.durationSec-Math.max(0,s.remainSec)):Math.round((Date.now()-s.startedAt)/1000)};
}
function finishExam(auto=false){
  const s=STATE.activeSession;if(!s)return;
  const doFinish=()=>{
    stopTimer();toggleDrawer(false);
    const res=computeResult(s);
    // Simpan snapshot soal + opsi + jawaban agar tinjauan tetap tersedia setelah refresh.
    res.questions=JSON.parse(JSON.stringify(s.questions));
    res.answers=JSON.parse(JSON.stringify(s.answers||{}));
    STATE.history.unshift(res);
    if(STATE.history.length>20)STATE.history.length=20;
    if(s.pkgNo){const best=s.bankRevision===BANK_REV?STATE.bestPkg:STATE.legacyBestPkg;const prev=best[s.pkgNo];if(!prev||res.total>prev.total)best[s.pkgNo]={total:res.total,passed:res.passed,twk:res.byGroup.TWK.score,tiu:res.byGroup.TIU.score,tkp:res.byGroup.TKP.score}}
    LAST_RESULT={res,questions:s.questions,answers:s.answers};
    STATE.activeSession=null;saveState();VIEW='result';render();window.scrollTo({top:0,behavior:'smooth'});
  };
  if(auto)return doFinish();
  const empty=s.questions.length-Object.keys(s.answers).length;
  showModal('Akhiri Sesi Ujian?',`Anda telah menjawab <b>${Object.keys(s.answers).length} dari ${s.questions.length}</b> soal${empty?` (${empty} soal masih kosong)`:''}. Yakin ingin mengumpulkan dan melihat pembahasan?`,doFinish,'Ya, Selesai & Nilai','ok');
}

/* =====================================================================
   9. RENDERERS
   ===================================================================== */
function render(){
  document.body.classList.toggle('exam-view',VIEW==='exam');
  if(VIEW==='home')return renderHome();
  if(VIEW==='packages')return renderPackages();
  if(VIEW==='custom')return renderCustom();
  if(VIEW==='drill')return renderDrill();
  if(VIEW==='exam')return renderExam();
  if(VIEW==='result')return renderResult();
  if(VIEW==='history')return renderHistory();
  if(VIEW==='bank')return renderBank();
}

const GROUP_LABEL={TWK:'Wawasan Kebangsaan',TIU:'Intelegensia Umum',TKP:'Karakteristik Pribadi'};
function renderHome(){
  const done=Object.keys(STATE.bestPkg).length;
  const full=STATE.history.filter(h=>h.kind==='full');
  const last=full[0], avg=full.length?Math.round(full.reduce((a,b)=>a+b.total,0)/full.length):null;
  const pm=PASS_MODES[STATE.passMode]||PASS_MODES.umum;
  const next=Array.from({length:20},(_,i)=>i+1).find(n=>!STATE.bestPkg[n])||1;
  const total=STATE.history.reduce((a,b)=>a+b.qCount,0), banks=['TWK','TIU','TKP'].map(g=>sourceBank(g).length);
  const ready=banks.join(',')==='600,700,900';
  const drills={TIU:drillTIUBank().length,TWK:drillTWKBank().length,TKP:drillTKPBank().length};
  app.innerHTML=`
    <div class="page-heading"><div><h1>Siap menghadapi SKD?</h1><p class="muted">Latihan terarah, ukur kemampuan, dan perbaiki setiap percobaan.</p></div><span class="sync-status"><i></i> Riwayat tersimpan di perangkat</span></div>
    ${!ready?'<div class="callout error-callout mb">Bank soal belum lengkap. Pastikan ketiga file bank JS berada satu folder dengan index.html.</div>':''}
    <section class="dashboard-hero">
      <div class="hero-main"><div class="hero-tag">TRYOUT CAT · 20 PAKET</div><h2>Simulasi SKD lengkap</h2>
      <p>Simulasi 110 soal dalam 100 menit, dengan TWK, TIU dan TKP dari bank tetap tanpa pengulangan antar-paket.</p>
      <div class="hero-buttons">${STATE.activeSession?'<button class="btn hero-primary" onclick="resumeSession()">Lanjutkan sesi &rarr;</button>':'<button class="btn hero-primary" onclick="startPackage('+next+')">Mulai Paket '+String(next).padStart(2,'0')+' &rarr;</button>'}<button class="btn hero-secondary" onclick="go('packages')">Lihat semua paket</button></div></div>
      <div class="hero-progress"><div class="progress-ring" style="--pct:${done*5}%"><div><strong>${done}<small>/20</small></strong><span>paket selesai</span></div></div><div class="hero-progress-label"><b>${20-done} paket tersisa</b><span>Progres simulasi CAT</span></div></div>
    </section>
    <section class="dashboard-kpis">
      ${[['Soal dilatih',total,'Dari riwayat terakhir'],['Rata-rata CAT',avg??'—','Skor dari 550'],['Soal perlu diulang',Object.keys(STATE.wrongIds).length,'Berdasarkan evaluasi'],['Soal ditandai',Object.keys(STATE.bookmarks).length,'Bookmark tersimpan']].map(([l,v,t])=>`<div class="card metric"><span>${l}</span><strong>${v}</strong><small>${t}</small></div>`).join('')}
    </section>
    <div class="dash-split">
      <section class="card score-panel">
        <div class="row between mb"><div><h2>Performa terakhir</h2><p class="muted small">Skor dibandingkan ambang batas latihan</p></div><select aria-label="Acuan ambang batas" onchange="STATE.passMode=this.value;saveState();render()">${Object.entries(PASS_MODES).map(([k,v])=>`<option value="${k}" ${STATE.passMode===k?'selected':''}>${v.label}</option>`).join('')}</select></div>
        ${['TWK','TIU','TKP'].map(g=>{const r=RULES[g],n=last?.byGroup[g]?.score||0,pg=pm[g.toLowerCase()];return `<div class="score-row"><div class="score-label"><span class="group-icon ${g.toLowerCase()}">${g}</span><div><b>${GROUP_LABEL[g]}</b><small>${r.total} soal ${pg?'· PG '+pg:''}</small></div><strong>${last?n:'—'} <small>/ ${r.max}</small></strong></div><div class="bar"><span style="width:${100*n/r.max}%;background:var(--${g.toLowerCase()})"></span>${pg?`<div class="mark" style="left:${100*pg/r.max}%" title="PG ${pg}"></div>`:''}</div></div>`}).join('')}
        <p class="muted small footnote">${esc(pm.desc)}</p>
      </section>
      <section class="card action-panel"><h2>Latihan fokus</h2><p class="muted small">Pilih materi yang ingin diperkuat.</p>
      ${['TWK','TIU','TKP'].map((g,i)=>`<button class="subject-action" onclick="quickDrill('${g}')"><span class="group-icon ${g.toLowerCase()}">${g}</span><span><b>${GROUP_LABEL[g]}</b><small>${drills[g]+' soal drill khusus'}</small></span><span class="chev">→</span></button>`).join('')}
      <button class="btn block-btn mt" onclick="go('custom')">Atur latihan kustom</button>
      </section>
    </div>
    <div class="row between mt2"><p class="muted small">Acuan: KepmenPANRB 674/2026 · 2.200 soal CAT + ${(drills.TIU+drills.TWK+drills.TKP).toLocaleString('id-ID')} soal drill</p><button class="btn sm" onclick="go('bank')">Lihat bank soal</button></div>`;
}
function quickDrill(g){openDrill(g)}
let PACKAGE_FILTER='all',NETRA=false;
function renderPackages(){
  const done=Object.keys(STATE.bestPkg).length;
  const packages=Array.from({length:20},(_,i)=>i+1).filter(n=>PACKAGE_FILTER==='all'||(PACKAGE_FILTER==='done'?STATE.bestPkg[n]:!STATE.bestPkg[n]));
  app.innerHTML=`
    <div class="page-heading"><div><h1>Tryout CAT</h1><p class="muted">20 paket tetap · 110 soal per paket · 100 menit</p></div><div class="progress-counter"><strong>${done}/20</strong><span>Paket selesai</span></div></div>
    <section class="card package-toolbar"><div class="segmented">${[['all','Semua'],['todo','Belum dikerjakan'],['done','Selesai']].map(([k,t])=>`<button class="${PACKAGE_FILTER===k?'active':''}" onclick="PACKAGE_FILTER='${k}';renderPackages()">${t}</button>`).join('')}</div><label class="duration-toggle"><input type="checkbox" ${NETRA?'checked':''} onchange="NETRA=this.checked;renderPackages()"> 130 menit (disabilitas netra)</label></section>
    ${!packages.length?'<div class="card empty-state">Belum ada paket dengan status ini.</div>':''}
    <div class="grid pkg-grid">${packages.map(n=>{const best=STATE.bestPkg[n],legacy=STATE.legacyBestPkg[n],active=STATE.activeSession?.pkgNo===n&&STATE.activeSession?.bankRevision===BANK_REV;const status=active?'Sedang berlangsung':best?(best.passed===null?'Selesai':best.passed?'Lulus PG':'Belum PG'):'Belum dikerjakan';return `<article class="card package-card"><div class="row between"><span class="pkg-number">${String(n).padStart(2,'0')}</span><span class="pill ${active?'warn':best?(best.passed===null?'':best.passed?'ok':'bad'):''}">${status}</span></div><h2>Paket ${String(n).padStart(2,'0')}</h2><div class="package-parts"><span>30 TWK</span><span>35 TIU</span><span>45 TKP</span></div><div class="package-score"><div><small>${best?'Skor terbaik':'Durasi'}</small><strong>${best?best.total+' / 550':(NETRA?130:100)+' menit'}</strong></div>${best?`<div class="bar"><span style="width:${100*best.total/550}%"></span></div>`:''}</div>${legacy&&!best? "<div class='muted small'>Skor bank sebelumnya: "+legacy.total+"/550</div>":""}<button class="btn ${active||!best?'primary':''} block-btn" onclick="${active?'resumeSession()':'startPackage('+n+','+(NETRA?130:100)+')'}">${active?'Lanjutkan':best?'Kerjakan ulang':'Mulai paket'} <span>→</span></button></article>`}).join('')}</div>`;
}


const defaultDrillConfig=()=>({sub:'all',level:'all',count:20,remedial:false,prioritize:true,timer:'none',customMin:25});
const DRILL_CONFIGS={TWK:defaultDrillConfig(),TIU:defaultDrillConfig(),TKP:defaultDrillConfig()};
let DRILL_GROUP='TIU',DRILL_CFG=DRILL_CONFIGS.TIU;
function openDrill(group){if(!DRILL_CONFIGS[group])return;DRILL_GROUP=group;DRILL_CFG=DRILL_CONFIGS[group];if(VIEW==='drill')renderDrill();else go('drill')}

function drillEligible(cfg=DRILL_CFG){
  return drillBank(DRILL_GROUP).filter(q=>(cfg.sub==='all'||q.sub===cfg.sub)&&(cfg.level==='all'||q.tingkat===cfg.level)&&(!cfg.remedial||STATE.wrongIds[q.id]));
}
function drillPick(cfg=DRILL_CFG){
  const r=mulberry32(Date.now()&0xffffffff);
  const pool=shuffle(r,drillEligible(cfg));
  if(cfg.prioritize&&!cfg.remedial)pool.sort((a,b)=>(STATE.wrongIds[b.id]?2:!STATE.seenIds[b.id]?1:0)-(STATE.wrongIds[a.id]?2:!STATE.seenIds[a.id]?1:0));
  return (DRILL_GROUP==='TKP'?spreadFamilies(pool):pool).slice(0,Math.min(pool.length,cfg.count));
}
function launchDrill(){
  const qs=drillPick();
  const dur=DRILL_CFG.timer==='none'?0:DRILL_CFG.timer==='auto'?qs.length*60:Math.max(1,Math.min(180,DRILL_CFG.customMin||25))*60;
  const label=DRILL_CFG.sub==='all'?'Campuran':DRILL_CFG.sub;
  startSession({title:'Drill '+DRILL_GROUP+' · '+label+(DRILL_CFG.remedial?' · Remedial':''),kind:'drill',mode:'practice',durationSec:dur},qs);
}
function renderDrill(){
  const bank=drillBank(DRILL_GROUP),seen=bank.filter(q=>STATE.seenIds[q.id]).length,wrong=bank.filter(q=>STATE.wrongIds[q.id]).length,available=drillEligible().length;
  const counts=[10,20,30,50,100];
  const total=Math.min(available,DRILL_CFG.count);
  app.innerHTML=`
  <div class="page-heading"><div><h1>Drill ${DRILL_GROUP}</h1><p class="muted">Latihan terarah per kompetensi dari bank independen — bukan soal Paket CAT.</p></div><span class="sync-status"><i></i> Riwayat tersimpan di perangkat</span></div>
  <div class="drill-switch mb" role="group" aria-label="Pilih jenis drill">${['TWK','TIU','TKP'].map(g=>`<button class="drill-switch-btn ${DRILL_GROUP===g?'active':''}" aria-pressed="${DRILL_GROUP===g}" onclick="openDrill('${g}')"><span class="group-icon ${g.toLowerCase()}">${g}</span><span><b>Drill ${g}</b><small>${drillBank(g).length.toLocaleString('id-ID')} soal khusus</small></span></button>`).join('')}</div>
  ${!bank.length?'<div class="callout error-callout mb">File bank-drill-'+DRILL_GROUP.toLowerCase()+'.js tidak ditemukan. Pastikan tersedia di folder yang sama dengan index.html.</div>':''}
  <section class="dashboard-kpis drill-kpis">
    ${[['Bank khusus',bank.length,'Soal drill '+DRILL_GROUP],['Pernah dilatih',seen,'Soal unik'],['Belum dilatih',bank.length-seen,'Soal baru'],['Perlu diulang',wrong,DRILL_GROUP==='TKP'?'Skor di bawah 5 atau kosong':'Salah atau belum dijawab']].map(([l,v,t])=>`<div class="card metric"><span>${l}</span><strong>${v}</strong><small>${t}</small></div>`).join('')}
  </section>
  <div class="custom-layout drill-layout">
    <div class="custom-subjects">
      <section class="card drill-subjects"><div class="row between"><div><h2>Pilih submateri</h2><p class="muted small">Latih campuran atau fokus satu kompetensi.</p></div><button class="chip ${DRILL_CFG.sub==='all'?'on':''}" onclick="DRILL_CFG.sub='all';renderDrill()">Semua</button></div>
      <div class="drill-topic-grid">${RULES[DRILL_GROUP].subs.map((sub,i)=>{const all=bank.filter(q=>q.sub===sub),done=all.filter(q=>STATE.seenIds[q.id]).length,err=all.filter(q=>STATE.wrongIds[q.id]).length;return `<button class="drill-topic ${DRILL_CFG.sub===sub?'selected':''}" aria-pressed="${DRILL_CFG.sub===sub}" onclick="DRILL_CFG.sub='${sub}';renderDrill()"><div class="row between"><b>${esc(sub)}</b><span class="pill">${all.length}</span></div><div class="bar"><span style="width:${all.length?100*done/all.length:0}%"></span></div><div class="row between small muted"><span>${done}/${all.length} dilatih</span><span>${err} perlu ulang</span></div></button>`}).join('')}</div>
      </section>
      <section class="card drill-remedial"><div><h3>Latihan remedial</h3><p class="muted small">${DRILL_GROUP==='TKP'?'Ulangi soal yang belum mencapai skor optimal 5, termasuk yang kosong.':'Ulangi soal drill yang salah atau belum dijawab.'} Soal CAT tetap terpisah.</p></div><label class="check-row"><input type="checkbox" ${DRILL_CFG.remedial?'checked':''} onchange="DRILL_CFG.remedial=this.checked;renderDrill()"> Hanya soal yang perlu diulang</label></section>
    </div>
    <aside class="card custom-summary"><h2>Pengaturan drill</h2><div class="field mt"><label>Level kesulitan</label><select aria-label="Level kesulitan" onchange="DRILL_CFG.level=this.value;renderDrill()"><option value="all" ${DRILL_CFG.level==='all'?'selected':''}>Semua level</option>${['Menengah atas','Sulit','Sangat sulit'].map(l=>`<option value="${l}" ${DRILL_CFG.level===l?'selected':''}>${l}</option>`).join('')}</select></div>
    <div class="field mt"><label>Jumlah soal</label><div class="chip-group">${counts.map(n=>`<button class="chip ${DRILL_CFG.count===n?'on':''}" onclick="DRILL_CFG.count=${n};renderDrill()">${n}</button>`).join('')}</div><p class="muted small">${available} soal sesuai filter${DRILL_CFG.count>available?' · jumlah disesuaikan dengan ketersediaan':''}.</p></div>
    <div class="field mt"><label>Timer</label><select aria-label="Timer drill" onchange="DRILL_CFG.timer=this.value;renderDrill()"><option value="none" ${DRILL_CFG.timer==='none'?'selected':''}>Tanpa timer</option><option value="auto" ${DRILL_CFG.timer==='auto'?'selected':''}>1 menit per soal</option><option value="custom" ${DRILL_CFG.timer==='custom'?'selected':''}>Atur sendiri</option></select>${DRILL_CFG.timer==='custom'?'<input type="number" aria-label="Durasi drill menit" min="1" max="180" value="'+DRILL_CFG.customMin+'" onchange="DRILL_CFG.customMin=Math.max(1,Math.min(180,Number(this.value)||25));renderDrill()">':''}</div>
    <label class="check-row mt"><input type="checkbox" ${DRILL_CFG.prioritize?'checked':''} onchange="DRILL_CFG.prioritize=this.checked"> Prioritaskan soal salah / belum dilatih</label>
    <div class="callout mt small">Pembahasan langsung setelah cek jawaban. Skor drill tidak memengaruhi progres Paket CAT.</div>
    <div class="session-total"><span>Total soal</span><strong>${total}</strong><small>${DRILL_CFG.timer==='none'?'Tanpa batas waktu':(DRILL_CFG.timer==='auto'?total:DRILL_CFG.customMin)+' menit'}</small></div>
    <button class="btn primary block-btn" ${!total?'disabled':''} onclick="launchDrill()">Mulai drill →</button></aside>
  </div>`;
}

let CUSTOM_CFG={counts:{TWK:10,TIU:15,TKP:10},subs:{TWK:[],TIU:[],TKP:[]},mode:'practice',timerMode:'auto',customMin:30,order:'grouped',prioritize:false};
function renderCustom(){
  const groups=['TWK','TIU','TKP'],maxes=Object.fromEntries(groups.map(g=>[g,eligible(g,CUSTOM_CFG).length]));
  groups.forEach(g=>CUSTOM_CFG.counts[g]=Math.min(maxes[g],Math.max(0,Math.floor(CUSTOM_CFG.counts[g]||0))));
  const total=groups.reduce((s,g)=>s+CUSTOM_CFG.counts[g],0),autoMin=Math.max(1,Math.round(total*100/110));
  window.__toggleSub=(g,s)=>{const a=CUSTOM_CFG.subs[g],i=a.indexOf(s);if(i<0)a.push(s);else a.splice(i,1);renderCustom()};
  window.__setPreset=(twk,tiu,tkp)=>{CUSTOM_CFG.subs={TWK:[],TIU:[],TKP:[]};CUSTOM_CFG.counts={TWK:twk,TIU:tiu,TKP:tkp};renderCustom()};
  window.__launchCustom=()=>{
    const qs=buildCustomPool(CUSTOM_CFG);
    const dur=CUSTOM_CFG.timerMode==='none'?0:CUSTOM_CFG.timerMode==='auto'?autoMin*60:Math.max(1,Math.min(300,CUSTOM_CFG.customMin||30))*60;
    if(qs.length!==total){toast('Jumlah soal yang dipilih melebihi kapasitas bank. Sesuaikan jumlah.');return}
    const label=groups.filter(g=>CUSTOM_CFG.counts[g]>0).map(g=>g+' '+CUSTOM_CFG.counts[g]).join(' · ');
    startSession({title:'Latihan Kustom ('+label+')',kind:'custom',mode:CUSTOM_CFG.mode,durationSec:dur},qs);
  };
  app.innerHTML=`
  <div class="page-heading"><div><h1>Latihan Kustom</h1><p class="muted">Sesuaikan materi, jumlah soal, dan tempo belajar. TWK, TIU, dan TKP menggunakan bank drill khusus.</p></div></div>
  <div class="card preset-card mb"><h3>Preset cepat</h3><div class="chip-group mt">${[['Drill TWK',20,0,0],['Drill TIU',0,20,0],['Drill TKP',0,0,20],['Campur 35',10,15,10],['Setengah paket',15,20,15],['110 soal',30,35,45]].map(([l,a,b,c])=>`<button class="chip" onclick="__setPreset(${a},${b},${c})">${l}</button>`).join('')}</div></div>
  <div class="custom-layout"><div class="custom-subjects">${groups.map(g=>{
    const val=CUSTOM_CFG.counts[g],max=maxes[g];return `<div class="card custom-subject"><div class="row between"><div class="row"><span class="group-icon ${g.toLowerCase()}">${g}</span><div><h3>${GROUP_LABEL[g]}</h3><div class="muted small">${max} soal tersedia sesuai filter</div></div></div><div class="stepper"><button aria-label="Kurangi jumlah ${g}" onclick="CUSTOM_CFG.counts.${g}=Math.max(0,CUSTOM_CFG.counts.${g}-5);renderCustom()">−</button><input aria-label="Jumlah soal ${g}" type="number" min="0" max="${max}" value="${val}" onchange="CUSTOM_CFG.counts.${g}=Number(this.value)||0;renderCustom()"><button aria-label="Tambah jumlah ${g}" onclick="CUSTOM_CFG.counts.${g}+=5;renderCustom()">+</button></div></div><div class="custom-range"><input aria-label="Jumlah soal ${g}" type="range" min="0" max="${max}" value="${val}" oninput="this.nextElementSibling.textContent=this.value+' soal'" onchange="CUSTOM_CFG.counts.${g}=Number(this.value);renderCustom()"><span>${val} soal</span></div><div class="muted small mb">Sub-materi (kosong = semua)</div><div class="chip-group">${RULES[g].subs.map(s=>`<button class="chip ${CUSTOM_CFG.subs[g].includes(s)?'on':''}" onclick="__toggleSub('${g}','${s}')">${esc(s)}</button>`).join('')}</div></div>`}).join('')}</div>
  <aside class="card custom-summary"><h2>Pengaturan sesi</h2><div class="field mt"><label>Mode belajar</label><select aria-label="Mode belajar" onchange="CUSTOM_CFG.mode=this.value;renderCustom()"><option value="practice" ${CUSTOM_CFG.mode==='practice'?'selected':''}>Pembahasan langsung</option><option value="exam" ${CUSTOM_CFG.mode==='exam'?'selected':''}>Ujian (skor di akhir)</option></select></div>
  <div class="field mt"><label>Timer</label><select aria-label="Timer" onchange="CUSTOM_CFG.timerMode=this.value;renderCustom()"><option value="auto" ${CUSTOM_CFG.timerMode==='auto'?'selected':''}>Otomatis (${autoMin} menit)</option><option value="none" ${CUSTOM_CFG.timerMode==='none'?'selected':''}>Tanpa timer</option><option value="custom" ${CUSTOM_CFG.timerMode==='custom'?'selected':''}>Atur sendiri</option></select>${CUSTOM_CFG.timerMode==='custom'?'<input type="number" aria-label="Durasi menit" min="1" max="300" value="'+CUSTOM_CFG.customMin+'" onchange="CUSTOM_CFG.customMin=Math.max(1,Math.min(300,Number(this.value)||30));renderCustom()">':''}</div>
  <div class="field mt"><label>Urutan soal</label><select aria-label="Urutan soal" onchange="CUSTOM_CFG.order=this.value"><option value="grouped" ${CUSTOM_CFG.order==='grouped'?'selected':''}>Per subtes</option><option value="random" ${CUSTOM_CFG.order==='random'?'selected':''}>Acak penuh</option></select></div><label class="check-row mt"><input type="checkbox" ${CUSTOM_CFG.prioritize?'checked':''} onchange="CUSTOM_CFG.prioritize=this.checked">Prioritaskan soal salah / belum</label>
  <div class="session-total"><span>Total soal</span><strong>${total}</strong><small>${CUSTOM_CFG.timerMode==='none'?'Tanpa batas waktu':(CUSTOM_CFG.timerMode==='auto'?autoMin:CUSTOM_CFG.customMin)+' menit'}</small></div>
  <button class="btn primary block-btn" ${total===0?'disabled':''} onclick="__launchCustom()">Mulai latihan →</button></aside></div>`;
}

// Render separate paragraphs, keeping both the original question text and TIU math rendering.
function renderQuestionText(q){
  return String(q.q).split(/\n[ \t]*\n+/).map(p=>'<p>'+renderMathText(p,q.group)+'</p>').join('');
}
function setNavFilter(filter){
  NAV_FILTER=filter;
  renderExam({resetNav:true,focusFilter:filter});
}
function goQuestion(i,fromNav=false){
  const s=STATE.activeSession;if(!s||!Number.isInteger(i)||i<0||i>=s.questions.length)return;
  s.idx=i;saveState();
  renderExam({resetQuestion:true,closeDrawer:fromNav,ensureCurrent:!fromNav,focusNumber:fromNav?i:null});
}
// Keep each panel's scroll independent of the rest of the document.
function revealNavQuestion(scroll,i){
  const btn=document.getElementById('navQ-'+i);
  if(!scroll||!btn||typeof btn.getBoundingClientRect!=='function')return;
  const bounds=scroll.getBoundingClientRect(), target=btn.getBoundingClientRect();
  if(target.top<bounds.top+4)scroll.scrollTop+=target.top-bounds.top-4;
  else if(target.bottom>bounds.bottom-4)scroll.scrollTop+=target.bottom-bounds.bottom+4;
}
function renderExam({resetQuestion=false,resetNav=false,closeDrawer=false,ensureCurrent=false,focusNumber=null,focusFilter=null,showExplanation=false}={}){
  const s=STATE.activeSession;if(!s)return go('home');
  const oldNav=document.getElementById('questionNavScroll'), oldBody=document.getElementById('questionScroll');
  const oldPanel=document.getElementById('sidePanel');
  const drawerWasOpen=!!oldPanel?.classList.contains('open');
  const navTop=resetNav?0:(oldNav?.scrollTop??NAV_SCROLL);
  const bodyTop=resetQuestion?0:(oldBody?.scrollTop??0);
  const previousIndex=oldBody?.dataset?.questionIndex;
  const questionChanged=previousIndex!==undefined&&Number(previousIndex)!==s.idx;
  const q=s.questions[s.idx], sel=s.answers[s.idx], isChk=!!s.checked[s.idx], isBmk=!!STATE.bookmarks[q.id];
  const ansCount=Object.keys(s.answers).length, raguCount=Object.keys(s.ragu).filter(k=>s.ragu[k]).length;
  document.documentElement.style.setProperty('--qsize',STATE.qSize+'px');
  const letters=['A','B','C','D','E'];
  const navIndices=s.questions.map((_,i)=>i).filter(i=>{
    if(NAV_FILTER==='ans')return s.answers[i]!==undefined && !s.ragu[i];
    if(NAV_FILTER==='ragu')return !!s.ragu[i];
    if(NAV_FILTER==='empty')return s.answers[i]===undefined;
    return true;
  });
  const navGroups=['TWK','TIU','TKP'].map(group=>{
    const all=s.questions.map((question,i)=>question.group===group?i:-1).filter(i=>i>=0);
    return {group,all,indices:navIndices.filter(i=>s.questions[i].group===group),answered:all.filter(i=>s.answers[i]!==undefined).length};
  }).filter(g=>g.all.length);
  app.innerHTML=`
    <div class="exam-head">
      <div><b>${esc(s.title)}</b> <span class="muted small">· ${ansCount}/${s.questions.length} terisi${raguCount?` · ${raguCount} ragu`:''}</span></div>
      <div class="row">
        <button class="btn sm drawer-toggle" onclick="toggleDrawer(true)">☰ Nomor</button>
        ${s.durationSec?`<span class="timer ${s.remainSec<180?'bad':s.remainSec<600?'warn':''}" id="examTimer">⏱ ${fmtTime(Math.max(0,s.remainSec))}</span>`:`<span class="pill">Tanpa Timer</span>`}
        ${s.durationSec&&s.mode==='practice'?`<button class="btn sm" onclick="STATE.activeSession.paused=!STATE.activeSession.paused;saveState();renderExam()">${s.paused?'▶':'⏸'}</button>`:''}
        <button class="btn sm bad" onclick="finishExam(false)">Selesai</button>
      </div>
    </div>

    <div class="exam-progress" role="progressbar" aria-label="Progres menjawab" aria-valuenow="${ansCount}" aria-valuemin="0" aria-valuemax="${s.questions.length}"><span style="width:${100*ansCount/s.questions.length}%"></span></div>
    <div class="exam-layout">
      <section class="card question-card" aria-label="Soal dan pilihan jawaban">
        <div class="row between question-header">
          <div class="row">
            <span class="pill">No. ${s.idx+1} / ${s.questions.length}</span>
            <span class="pill ${q.group.toLowerCase()}">${q.group}</span>
            <span class="pill">${esc(q.sub)}</span>
          </div>
          <div class="row">
            <button class="btn sm" onclick="STATE.qSize=Math.max(13,STATE.qSize-1);saveState();renderExam()">A-</button>
            <button class="btn sm" onclick="STATE.qSize=Math.min(22,STATE.qSize+1);saveState();renderExam()">A+</button>
            <button class="btn sm ${isBmk?'warn':''}" onclick="toggleBookmark('${q.id}')">${isBmk?'★':'☆'}</button>
          </div>
        </div>
        <div class="question-scroll" id="questionScroll" data-question-index="${s.idx}" tabindex="0" role="region" aria-label="Isi soal nomor ${s.idx+1}">
        <div class="qtext">${renderQuestionText(q)}</div>
        ${renderNumTable(q.table)}
        ${renderFigStim(q.fig)}
        <div class="question-options ${q.opts.every(o=>o.fig)?'fig-option-list':''}">
          ${q.opts.map((o,i)=>{
            let cls='opt';
            if(isChk){
              if(q.group==='TKP'){if(o.score===5)cls+=' right';else if(sel===i&&o.score<=2)cls+=' wrong';else if(sel===i)cls+=' sel'}
              else{if(o.score===5)cls+=' right';else if(sel===i)cls+=' wrong'}
            }else if(sel===i)cls+=' sel';
            return `<button class="${cls}" onclick="pickOpt(${i})" aria-pressed="${sel===i}" aria-label="Opsi ${letters[i]}: ${esc(o.text)}">
              <span class="opt-k">${letters[i]}</span>
              <span style="flex:1">${o.fig?`<span class="opt-fig">${shapeSvg(o.fig,56)}</span>`:renderMathText(o.text,q.group)}${isChk&&q.group==='TKP'?` <span class="pill ${o.score===5?'ok':o.score>=3?'warn':'bad'}">Poin ${o.score}</span>`:''}</span>
            </button>`;
          }).join('')}
        </div>
        ${isChk?`<div class="exp-box" id="liveExplanation"><b>Pembahasan:</b> ${renderMathText(q.exp,q.group)}${renderDrillSources(q)}</div>`:''}
        </div>
        <div class="question-footer desktop-exam-actions">
        <div class="row between">
          <button class="btn" ${s.idx===0?'disabled':''} onclick="moveQ(-1)">← Sebelumnya</button>
          <div class="row">
            <button class="btn ${s.ragu[s.idx]?'warn':''}" onclick="toggleRagu()">${s.ragu[s.idx]?'✓ Ragu-Ragu':'? Ragu-Ragu'}</button>
            ${s.mode==='practice'&&!isChk?`<button class="btn ok" ${sel===undefined?'disabled':''} onclick="checkNow()">Cek Jawaban</button>`:''}
            <button class="btn primary" onclick="${s.idx<s.questions.length-1?'moveQ(1)':'finishExam(false)'}">${s.idx<s.questions.length-1?'Selanjutnya →':'Selesai &amp; Nilai'}</button>
          </div>
        </div>
        <div class="muted small exam-shortcuts">Pintasan: <span class="kbd">A–E</span> pilih · <span class="kbd">←</span>/<span class="kbd">→</span> pindah · <span class="kbd">R</span> ragu · <span class="kbd">Shift+B</span> tandai${s.mode==='practice'?' · <span class="kbd">Enter</span> cek':''}</div>
        </div>
      </section>

      <aside class="card side-panel" id="sidePanel" aria-label="Navigasi soal">
        <div class="row between nav-title"><b>Navigasi Soal (${ansCount}/${s.questions.length})</b><button class="btn sm drawer-toggle" onclick="toggleDrawer(false)">Tutup</button></div>
        <div class="bar nav-progress"><span style="width:${Math.round(ansCount/s.questions.length*100)}%"></span></div>
        <div class="chip-group nav-filters" aria-label="Filter status soal">
          ${[['all','Semua'],['empty','Kosong'],['ans','Terjawab'],['ragu','Ragu']].map(([k,l])=>`<button id="navFilter-${k}" class="chip ${NAV_FILTER===k?'on':''}" aria-pressed="${NAV_FILTER===k}" onclick="setNavFilter('${k}')">${l}</button>`).join('')}
        </div>
        <div class="question-nav-scroll" id="questionNavScroll" tabindex="0" role="region" aria-label="Daftar nomor soal per kategori">
          ${navGroups.filter(g=>g.indices.length).map(({group,indices,all,answered})=>`
          <section class="nav-category" aria-label="${group}" data-nav-group="${group}">
            <div class="nav-category-head">
              <span class="nav-category-name ${group.toLowerCase()}">${group}</span>
              <span>${answered}/${all.length} terisi</span>
            </div>
            <div class="num-grid">
              ${indices.map(i=>{
                const c=['num-btn'];
                if(s.ragu[i])c.push('ragu');else if(s.answers[i]!==undefined)c.push('ans');
                if(i===s.idx)c.push('cur');
                const status=s.ragu[i]?'ragu-ragu':s.answers[i]!==undefined?'terjawab':'kosong';
                return `<button id="navQ-${i}" class="${c.join(' ')}" aria-label="Soal ${i+1}, ${group}, ${status}" ${i===s.idx?'aria-current="step"':''} onclick="goQuestion(${i},true)">${i+1}</button>`;
              }).join('')}
            </div>
          </section>`).join('')}
          ${!navIndices.length?'<p class="nav-empty muted small">Tidak ada soal dengan status ini.</p>':''}
        </div>
      </aside>
    </div>

    <div class="mobile-nav-bar">
      <button class="btn" ${s.idx===0?'disabled':''} onclick="moveQ(-1)">← Sblm</button>
      <button class="btn ${s.ragu[s.idx]?'warn':''}" onclick="toggleRagu()">${s.ragu[s.idx]?'✓ Ragu':'? Ragu'}</button>
      ${s.mode==='practice'&&!isChk?`<button class="btn ok" ${sel===undefined?'disabled':''} onclick="checkNow()">Cek</button>`:''}
      <button class="btn primary" onclick="${s.idx<s.questions.length-1?'moveQ(1)':'finishExam(false)'}">${s.idx<s.questions.length-1?'Lanjut →':'Selesai'}</button>
    </div>
  `;
  const nav=document.getElementById('questionNavScroll'), body=document.getElementById('questionScroll');
  // DOM has been rebuilt, so restore offsets synchronously, before paint.
  if(nav)nav.scrollTop=navTop;
  if(body)body.scrollTop=questionChanged?0:bodyTop;
  if(closeDrawer)toggleDrawer(false);
  else if(drawerWasOpen)toggleDrawer(true);
  if(ensureCurrent||!oldNav)revealNavQuestion(nav,s.idx);
  if(nav)NAV_SCROLL=nav.scrollTop||0;
  if(focusNumber!==null&&!drawerWasOpen)document.getElementById('navQ-'+focusNumber)?.focus({preventScroll:true});
  if(focusFilter)document.getElementById('navFilter-'+focusFilter)?.focus({preventScroll:true});
  if(showExplanation&&body&&typeof body.getBoundingClientRect==='function'){
    const explanation=document.getElementById('liveExplanation');
    if(explanation)body.scrollTop+=explanation.getBoundingClientRect().top-body.getBoundingClientRect().top-8;
  }
}
function pickOpt(i){const s=STATE.activeSession;if(!s||s.checked[s.idx]||!Number.isInteger(i)||i<0||i>=5)return;s.answers[s.idx]=i;saveState();renderExam()}
function moveQ(d){const s=STATE.activeSession;if(!s)return;const i=Math.max(0,Math.min(s.questions.length-1,s.idx+d));if(i!==s.idx)goQuestion(i)}
function toggleRagu(){const s=STATE.activeSession;if(!s)return;s.ragu[s.idx]=!s.ragu[s.idx];saveState();renderExam()}
function toggleBookmark(id){if(STATE.bookmarks[id])delete STATE.bookmarks[id];else STATE.bookmarks[id]=true;saveState();renderExam()}
function checkNow(){const s=STATE.activeSession;if(!s||s.answers[s.idx]===undefined)return;s.checked[s.idx]=true;saveState();renderExam({showExplanation:true})}

document.addEventListener('keydown',e=>{
  if(document.getElementById('modalRoot').innerHTML){if(e.key==='Escape')closeModal();return}
  if(VIEW!=='exam'||!STATE.activeSession)return;
  if(['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName))return;
  const k=e.key.toLowerCase();
  if(k==='b'&&e.shiftKey){toggleBookmark(STATE.activeSession.questions[STATE.activeSession.idx].id);return}
  if(/^[abcde]$/.test(k))pickOpt('abcde'.indexOf(k));
  else if(e.key==='ArrowRight')moveQ(1);
  else if(e.key==='ArrowLeft')moveQ(-1);
  else if(k==='r')toggleRagu();
  else if(e.key==='Enter'&&STATE.activeSession.mode==='practice'&&STATE.activeSession.answers[STATE.activeSession.idx]!==undefined)checkNow();
});

let REV_FILTER='all';
function renderResult(){
  if(!LAST_RESULT)return go('home');
  const {res,questions,answers}=LAST_RESULT;
  const pm=PASS_MODES[res.passMode];
  const subRows=Object.entries(res.bySub).sort((a,b)=>(a[1].score/a[1].max)-(b[1].score/b[1].max));
  const letters=['A','B','C','D','E'];
  const filtered=questions.map((q,i)=>({q,i,pick:answers[i]})).filter(({q,pick})=>{
    const sc=pick!==undefined?q.opts[pick].score:0;
    if(REV_FILTER==='wrong')return q.group==='TKP'&&q.jenis!=='drill'?sc<4:sc<5;
    if(REV_FILTER==='empty')return pick===undefined;
    if(REV_FILTER==='TWK'||REV_FILTER==='TIU'||REV_FILTER==='TKP')return q.group===REV_FILTER;
    return true;
  });
  window.__drillSub=(g,sub)=>{
    CUSTOM_CFG.counts={TWK:0,TIU:0,TKP:0};CUSTOM_CFG.subs={TWK:[],TIU:[],TKP:[]};
    CUSTOM_CFG.counts[g]=12;CUSTOM_CFG.subs[g]=[sub];CUSTOM_CFG.mode='practice';go('custom');
  };
  app.innerHTML=`
    <div class="card mb">
      <div class="row between">
        <div>
          <span class="pill ${res.passed===true?'ok':res.passed===false?'bad':''}">${res.passed===true?'LULUS PASSING GRADE':res.passed===false?'BELUM LOLOS PASSING GRADE':res.kind==='full'?'SELESAI · SKOR SAJA':'SELESAI LATIHAN'}</span>
          <h1 style="margin-top:8px">${esc(res.title)}</h1>
          <div class="muted">${res.answered}/${res.qCount} dijawab · Waktu ${fmtTime(res.usedSec)} · Acuan: ${esc(pm.label)}</div>
        </div>
        <div style="text-align:right">
          <div class="muted small">Skor Total</div>
          <div class="kpi" style="font-size:38px">${res.total} <span class="muted" style="font-size:15px">/ ${res.maxTotal}</span></div>
        </div>
      </div>
      <div class="grid g3 mt">
        ${['TWK','TIU','TKP'].filter(g=>res.byGroup[g].n>0).map(g=>{
          const d=res.byGroup[g], pg=res.kind==='full'?(g==='TWK'?pm.twk:g==='TIU'?pm.tiu:pm.tkp):0;
          const pct=Math.round(d.score/d.max*100);
          return `<div class="card" style="padding:13px">
            <div class="row between"><b>${g}</b><span class="${pg?(d.score>=pg?'pill ok':'pill bad'):'pill'}">${d.score} / ${d.max}</span></div>
            <div class="bar mt"><span style="width:${pct}%;background:var(--${g.toLowerCase()})"></span>${pg?`<div class="mark" style="left:${Math.round(pg/d.max*100)}%"></div>`:''}</div>
            <div class="small muted mt">${d.ok}/${d.n} tepat${g==='TKP'?' (skor ≥4)':''}${pg?` · PG ${pg}`:''}</div>
          </div>`;
        }).join('')}
      </div>
      <div class="row mt">
        <button class="btn primary" onclick="go('packages')">← 20 Paket CAT</button>
        <button class="btn" onclick="go('custom')">Latihan Kustom</button>
        <button class="btn" onclick="exportResultCSV()">⬇ Ekspor CSV</button>
      </div>
    </div>

    <div class="card mb">
      <h2>Analisis Akurasi per Sub-Materi (Terlemah di Atas)</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Sub-Materi</th><th>Subtes</th><th>Skor</th><th>%</th><th>Aksi</th></tr></thead>
        <tbody>${subRows.map(([sub,d])=>{
          const p=Math.round(d.score/d.max*100);
          return `<tr><td><b>${esc(sub)}</b></td><td><span class="pill ${d.group.toLowerCase()}">${d.group}</span></td><td>${d.score}/${d.max}</td><td><b>${p}%</b></td><td><button class="btn sm" data-group="${esc(d.group)}" data-sub="${esc(sub)}" onclick="__drillSub(this.dataset.group,this.dataset.sub)">Latih →</button></td></tr>`;
        }).join('')}</tbody>
      </table></div>
    </div>

    <div class="card">
      <div class="row between mb">
        <h2>Tinjau Pembahasan (${filtered.length} soal)</h2>
        <div class="chip-group">
          ${[['all','Semua'],['wrong','Perlu diulang'],['empty','Kosong'],['TWK','TWK'],['TIU','TIU'],['TKP','TKP']].map(([k,l])=>`<button class="chip ${REV_FILTER===k?'on':''}" onclick="REV_FILTER='${k}';renderResult()">${l}</button>`).join('')}
        </div>
      </div>
      ${filtered.map(({q,i,pick})=>{
        const sc=pick!==undefined?q.opts[pick].score:0;
        return `<div style="border-top:1px solid var(--line);padding:14px 0">
          <div class="row between mb"><div class="row"><b>No. ${i+1}</b><span class="pill ${q.group.toLowerCase()}">${q.group}</span><span class="pill">${esc(q.sub)}</span></div><span class="pill ${sc===5?'ok':sc>=3?'warn':'bad'}">${pick===undefined?'Kosong (0)':`Skor ${sc}/5`}</span></div>
          <div style="white-space:pre-line;margin-bottom:8px">${renderMathText(q.q,q.group)}</div>
          ${renderNumTable(q.table)}
        ${renderFigStim(q.fig)}
          <div class="grid g2" style="gap:7px">
            ${q.opts.map((o,oi)=>{
              const mark=o.score===5?'border-color:var(--ok);background:var(--ok-soft)':(pick===oi?'border-color:var(--bad);background:var(--bad-soft)':'');
              return `<div style="border:1px solid var(--line);border-radius:9px;padding:8px 10px;font-size:13.5px;display:flex;gap:8px;align-items:center;${mark}"><b>${letters[oi]}.</b><span>${o.fig?`<span class="opt-fig">${shapeSvg(o.fig,42)}</span>`:renderMathText(o.text,q.group)} ${q.group==='TKP'?`<span class="muted small">(${o.score}p)</span>`:''}</span></div>`;
            }).join('')}
          </div>
          <div class="exp-box"><b>Pembahasan:</b> ${renderMathText(q.exp,q.group)}${renderDrillSources(q)}</div>
        </div>`;
      }).join('')}
    </div>
  `;
}

function exportResultCSV(){
  if(!LAST_RESULT)return;
  const {questions,answers}=LAST_RESULT;
  const escCsv=v=>`"${String(v??'').replace(/"/g,'""')}"`;
  const rows=[['No','Subtes','Materi','Jawaban','Skor','Ringkasan Soal']];
  questions.forEach((q,i)=>{
    const p=answers[i], sc=p!==undefined?q.opts[p].score:0;
    rows.push([i+1,q.group,q.sub,p!==undefined?['A','B','C','D','E'][p]:'-',sc,q.q.slice(0,120)]);
  });
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.map(escCsv).join(',')).join('\n')],{type:'text/csv;charset=utf-8;'}));
  a.download=`hasil-skd-${Date.now()}.csv`;a.click();toast('CSV hasil diunduh.');
}

function openHistoryResult(index){
  const h=STATE.history[index];
  if(!h||!Array.isArray(h.questions)){toast('Detail soal untuk riwayat lama ini tidak tersedia.');return}
  LAST_RESULT={res:h,questions:h.questions,answers:h.answers||{}};
  REV_FILTER='all';VIEW='result';render();window.scrollTo({top:0,behavior:'smooth'});
}

function renderHistory(){
  app.innerHTML=`
    <div class="row between mb">
      <h1>Riwayat Tryout &amp; Latihan</h1>
      ${STATE.history.length?`<button class="btn sm bad" onclick="showModal('Hapus Riwayat?','Semua catatan riwayat dan skor terbaik paket akan dihapus permanen.',()=>{STATE.history=[];STATE.bestPkg={};STATE.legacyBestPkg={};saveState();renderHistory()},'Hapus','bad')">Hapus Riwayat</button>`:''}
    </div>
    <div class="card">
      ${STATE.history.length?`<div class="table-wrap"><table>
        <thead><tr><th>Tanggal</th><th>Sesi</th><th>TWK</th><th>TIU</th><th>TKP</th><th>Total</th><th>Status</th><th>Detail</th></tr></thead>
        <tbody>${STATE.history.map(h=>`<tr>
          <td class="small muted">${new Date(h.finishedAt).toLocaleString('id-ID')}</td>
          <td><b>${esc(h.title)}</b><div class="small muted">${h.answered}/${h.qCount} terisi · ${fmtTime(h.usedSec)}</div></td>
          <td>${h.byGroup.TWK.n?`${h.byGroup.TWK.score}/${h.byGroup.TWK.max}`:'—'}</td>
          <td>${h.byGroup.TIU.n?`${h.byGroup.TIU.score}/${h.byGroup.TIU.max}`:'—'}</td>
          <td>${h.byGroup.TKP.n?`${h.byGroup.TKP.score}/${h.byGroup.TKP.max}`:'—'}</td>
          <td><b>${h.total}</b>/${h.maxTotal}</td>
          <td>${h.passed===true?'<span class="pill ok">Lulus PG</span>':h.passed===false?'<span class="pill bad">Belum PG</span>':h.kind==='full'?'<span class="pill">Skor saja</span>':h.kind==='drill'?'<span class="pill ok">Drill '+(h.byGroup?.TKP?.n?'TKP':h.byGroup?.TWK?.n?'TWK':'TIU')+'</span>':'<span class="pill">Latihan</span>'}</td>
          <td>${Array.isArray(h.questions)?`<button class="btn sm primary" onclick="openHistoryResult(${STATE.history.indexOf(h)})">Lihat Soal</button>`:'<span class="small muted">Ringkasan saja</span>'}</td>
        </tr>`).join('')}</tbody>
      </table></div>`:'<p class="muted">Belum ada riwayat sesi. Riwayat baru akan menyimpan detail soal dan jawaban secara otomatis.</p>'}
    </div>
  `;
}

function renderBank(){
  const total=['TWK','TIU','TKP'].reduce((a,g)=>a+sourceBank(g).length,0);const drillCount=drillTIUBank().length+drillTWKBank().length+drillTKPBank().length;
  app.innerHTML=`
   <div class="page-heading"><div><h1>Bank soal</h1><p class="muted">${total.toLocaleString('id-ID')} soal CAT · 20 paket tetap · ${drillCount.toLocaleString('id-ID')} soal drill terpisah</p></div></div>
   <div class="grid g3 mb">${['TWK','TIU','TKP'].map(g=>`<section class="card bank-card"><div class="row between"><span class="group-icon ${g.toLowerCase()}">${g}</span><span class="muted small">bank-${g.toLowerCase()}.js</span></div><strong class="bank-total">${sourceBank(g).length}</strong><h3>${GROUP_LABEL[g]}</h3><p class="muted small">${STATE.customBank.filter(q=>q.group===g).length} soal impor · ${sourceBank(g).length===RULES[g].total*20?'Bank lengkap':'Bank belum lengkap'}</p><div class="bank-breakdown">${RULES[g].subs.map(s=>`<div><span>${esc(s)}</span><b>${sourceBank(g).filter(x=>x.sub===s).length}</b></div>`).join('')}</div><button class="btn block-btn mt" onclick="quickDrill('${g}')">Latih ${g} →</button></section>`).join('')}</div>
   ${['TWK','TIU','TKP'].map(g=>`<section class="card mb"><div class="row between"><div><h2>Bank drill ${g}</h2><p class="muted small">Independen dari ${sourceBank(g).length} soal ${g} CAT · ${drillBank(g).length.toLocaleString('id-ID')} soal</p></div><button class="btn primary" onclick="openDrill('${g}')">Buka drill</button></div><div class="drill-bank-breakdown">${RULES[g].subs.map(sub=>`<div><span>${esc(sub)}</span><b>${drillBank(g).filter(q=>q.sub===sub).length}</b></div>`).join('')}</div></section>`).join('')}
   <section class="card mb"><h2>Impor soal tambahan (JSON)</h2><p class="muted small">Soal impor tersedia di latihan kustom. Paket CAT tetap tidak berubah. Duplikat dan skor tidak valid akan dilewati.</p><div class="field mt"><label for="impArea">Tempel JSON</label><textarea id="impArea" rows="5" placeholder='[{"group":"TWK","sub":"Integritas","q":"Pertanyaan","opts":[{"text":"Opsi A","score":5},...],"exp":"Pembahasan"}]'></textarea></div><div class="row mt"><button class="btn primary" onclick="importJSON()">Tambahkan ke bank</button><button class="btn" onclick="downloadTemplate()">Unduh template JSON</button>${STATE.customBank.length?`<button class="btn bad" onclick="showModal('Hapus soal impor?','Hapus seluruh ${STATE.customBank.length} soal tambahan impor?',()=>{STATE.customBank=[];saveState();renderBank()},'Hapus','bad')">Hapus impor (${STATE.customBank.length})</button>`:''}</div></section>
   <section class="card"><h2>Referensi dan ketentuan</h2><p class="muted">Acuan format latihan: KepmenPANRB Nomor 674 Tahun 2026. Bank ini adalah materi latihan, bukan soal resmi BKN. Pembagian sub-materi tiap paket adalah rancangan latihan.</p><div class="row mt"><a href="https://jdih.menpan.go.id/dokumen-hukum/keputusan-menteri-pendayagunaan-aparatur-negara-dan-reformasi-birokrasi-nomor-674-tahun-2026-tentang-2140" target="_blank" rel="noopener">JDIH Kementerian PANRB ↗</a><a href="https://cat.bkn.go.id/simulasi/" target="_blank" rel="noopener">Simulasi CAT BKN ↗</a></div></section>`;
}

function importJSON(){
  try{
    const raw=JSON.parse(document.getElementById('impArea').value);
    if(!Array.isArray(raw))throw new Error('Format harus berupa array JSON.');
    const existing=new Set(["TWK","TIU","TKP"].flatMap(g=>[...sourceBank(g),...allPool(g)]).map(x=>x.group+"|"+x.q.trim().toLowerCase()));
    let add=0,skip=0,invalid=0;
    raw.forEach((x,i)=>{
      if(!x||!['TWK','TIU','TKP'].includes(String(x.group||'').toUpperCase())||typeof x.q!=='string'||!x.q.trim()||!Array.isArray(x.opts)||x.opts.length!==5){invalid++;return}
      const group=String(x.group).toUpperCase();
      let opts;
      if(group!=='TKP'&&x.opts.every(o=>typeof o==='string')&&Number.isInteger(x.ans)&&x.ans>=0&&x.ans<5){
        opts=x.opts.map((t,j)=>({text:t,score:j===x.ans?5:0,ok:j===x.ans}));
      }else if(group==='TKP'&&x.opts.every(o=>o&&typeof o.t==='string'&&Number.isInteger(o.s)&&o.s>=1&&o.s<=5)){
        opts=x.opts.map(o=>({text:o.t,score:o.s,ok:o.s>=4}));
      }else if(x.opts.every(o=>o&&typeof o.text==='string'&&o.text.trim()&&Number.isFinite(Number(o.score)))){
        opts=x.opts.map(o=>({text:o.text.trim(),score:Number(o.score),ok:Number(o.score)>=(group==='TKP'?4:5)}));
      }else{invalid++;return}
      if(opts.some(o=>!o.text.trim())||new Set(opts.map(o=>o.text.trim().toLowerCase())).size!==5){invalid++;return}
      if(group==='TKP'&&opts.map(o=>o.score).sort((a,b)=>a-b).join()!=='1,2,3,4,5'){invalid++;return}
      if(group!=='TKP'&&(opts.some(o=>o.score!==0&&o.score!==5)||opts.filter(o=>o.score===5).length!==1)){invalid++;return}
      const sig=group+'|'+x.q.trim().toLowerCase();if(existing.has(sig)){skip++;return}existing.add(sig);
      STATE.customBank.push({id:`IMP-${Date.now()}-${i}`,group,sub:normalizeSub(group,x.sub),q:x.q.trim(),opts,exp:String(x.exp||'')});add++;
    });
    saveState();renderBank();toast(`Impor: ${add} ditambahkan, ${skip} duplikat dilewati${invalid?`, ${invalid} data tidak valid`:''}.`);
  }catch(e){toast('Gagal impor: '+e.message)}
}
function downloadTemplate(){
  const tpl=[{group:'TWK',sub:'Integritas',q:'Tulis pertanyaan di sini...',opts:[{text:'Opsi A (benar)',score:5},{text:'Opsi B',score:0},{text:'Opsi C',score:0},{text:'Opsi D',score:0},{text:'Opsi E',score:0}],exp:'Tulis pembahasan singkat.'}];
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(tpl,null,2)],{type:'application/json'}));a.download='template-soal-skd.json';a.click();
}


function setWelcomeInert(active){
  document.querySelectorAll('header.topbar, main#app').forEach(el=>{el.inert=active});
}
function bukaWelcome(){
  const modal=document.getElementById('welcome-screen');
  const step1=document.getElementById('welcome-step-1');
  const step2=document.getElementById('welcome-step-2');
  if(!modal)return;
  if(step1)step1.classList.remove('hide');
  if(step2)step2.classList.add('hide');
  modal.classList.remove('is-hidden');
  modal.setAttribute('aria-hidden','false');
  modal.setAttribute('aria-labelledby','welcome-title');
  document.body.classList.add('modal-open');
  setWelcomeInert(true);
  document.getElementById('welcome-yes-1')?.focus();
}
function tutupWelcome(sudahBerdoa){
  const modal=document.getElementById('welcome-screen');
  const step1=document.getElementById('welcome-step-1');
  const step2=document.getElementById('welcome-step-2');
  if(!modal)return;
  if(!sudahBerdoa){
    if(step1)step1.classList.add('hide');
    if(step2)step2.classList.remove('hide');
    modal.setAttribute('aria-labelledby','welcome-title-2');
    document.getElementById('welcome-yes-2')?.focus();
    return;
  }
  modal.classList.add('is-hidden');
  modal.setAttribute('aria-hidden','true');
  document.body.classList.remove('modal-open');
  setWelcomeInert(false);
  document.querySelectorAll('header.topbar .brand')[0]?.focus();
}

window.addEventListener('pagehide',()=>saveState());
loadState();
document.getElementById('themeBtn').textContent=STATE.theme==='light'?'🌙 Gelap':'☀️ Terang';
render();
bukaWelcome();
