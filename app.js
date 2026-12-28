'use strict';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nf=new Intl.NumberFormat('vi-VN');
const vnd=n=>nf.format(Math.round(n))+' ₫';
const short=n=>{const a=Math.abs(n),s=n<0?'-':'';return s+(a>=1e9?(a/1e9).toFixed(1).replace('.',',').replace(',0','')+' tỷ':a>=1e6?(a/1e6).toFixed(1).replace('.',',').replace(',0','')+'tr':a>=1e3?Math.round(a/1e3)+'k':String(Math.round(a)))};
const INC=['Lương','Thưởng','Làm thêm','Đầu tư','Khác'];
const EXP=['Ăn uống','Nhà ở','Đi lại','Hóa đơn','Giải trí','Mua sắm','Sức khỏe','Du lịch','Quà tặng','Khác'];
const KINDS=[['cash','Tiền mặt'],['bank','Ngân hàng'],['wallet','Ví điện tử'],['save','Tiết kiệm'],['debt','Khoản nợ']];
const COLS=['entries','goals','accounts'];
const LS='olf-v1',CFG='olf-cfg';
const pad=n=>String(n).padStart(2,'0');
const ymOf=d=>d.getFullYear()+'-'+pad(d.getMonth()+1);
const today=()=>{const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const WD=['CN','Th 2','Th 3','Th 4','Th 5','Th 6','Th 7'];

/* ---------- hand-drawn style icons (48x48), drawn for this app ---------- */
const ICONS={
 burger:'<path d="M9 21c0-8 7-12 15-12s15 4 15 12z" fill="#f4b860"/><circle class="nf" cx="17" cy="15" r="1.2" fill="#fff3d6"/><circle class="nf" cx="26" cy="13" r="1.2" fill="#fff3d6"/><circle class="nf" cx="31" cy="17" r="1.2" fill="#fff3d6"/><path d="M8 25c3 3 5-2 8 1s5-2 8 1 5-2 8 1 5-1 8 0v-3H8z" fill="#8fd27a"/><rect x="8" y="27" width="32" height="6" rx="3" fill="#a8644a"/><path d="M9 35h30c0 5-4 7-8 7H17c-4 0-8-2-8-7z" fill="#f4b860"/>',
 house:'<path d="M9 23 24 9l15 14z" fill="#ec6a80"/><rect x="12" y="23" width="24" height="17" rx="2" fill="#ffd9c0"/><rect x="21" y="29" width="7" height="11" rx="2" fill="#a8644a"/><rect x="14" y="26" width="5" height="5" rx="1" fill="#b8e4f5"/><rect x="31" y="26" width="3" height="5" rx="1" fill="#b8e4f5"/>',
 bus:'<rect x="9" y="8" width="30" height="28" rx="7" fill="#8fd0e8"/><rect x="13" y="12" width="22" height="10" rx="3" fill="#fff"/><path d="M24 12v10" fill="none"/><circle cx="16" cy="29" r="2" fill="#ffd76a"/><circle cx="32" cy="29" r="2" fill="#ffd76a"/><rect x="12" y="36" width="6" height="6" rx="2" fill="#65508a"/><rect x="30" y="36" width="6" height="6" rx="2" fill="#65508a"/>',
 receipt:'<path d="M12 6h24v36l-4-3-4 3-4-3-4 3-4-3-4 3z" fill="#fff6d6"/><path d="M18 15h12M18 22h12M18 29h7" fill="none"/><circle class="nf" cx="31" cy="30" r="3" fill="#ec6a80"/>',
 glasses:'<path d="M5 20h6M37 20h6" fill="none"/><rect x="7" y="17" width="15" height="14" rx="6" fill="#7ec8e3"/><rect x="26" y="17" width="15" height="14" rx="6" fill="#f59ab8"/><path d="M22 22h4" fill="none"/>',
 shirt:'<path d="M17 7c2 4 12 4 14 0l11 6-4 9-5-2v22H15V20l-5 2-4-9z" fill="#c7a3f0"/><path d="M17 7c2 4 12 4 14 0" fill="none"/>',
 medic:'<rect x="6" y="14" width="36" height="26" rx="6" fill="#ee6a77"/><path d="M17 14v-3a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3" fill="none"/><path d="M24 20v14M17 27h14" fill="none" style="stroke:#fff;stroke-width:4"/>',
 suitcase:'<rect x="6" y="14" width="36" height="26" rx="6" fill="#f4b860"/><path d="M17 14v-4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4M16 14v26M32 14v26" fill="none"/><circle class="nf" cx="24" cy="27" r="3" fill="#fff3d6"/>',
 gift:'<rect x="7" y="19" width="34" height="22" rx="4" fill="#9fcdf5"/><rect x="5" y="13" width="38" height="8" rx="3" fill="#ec6a80"/><path d="M24 13v28" fill="none"/><path d="M24 13c-3-7-10-5-8-1 1 2 5 1 8 1zM24 13c3-7 10-5 8-1-1 2-5 1-8 1z" fill="#ec6a80"/><path class="nf" d="M16 31c0-3 4-3 4 0 0-3 4-3 4 0 0 3-4 5-4 5s-4-2-4-5z" fill="#fff"/>',
 dots:'<rect x="6" y="10" width="36" height="28" rx="10" fill="#e8d5f5"/><circle class="nf" cx="15" cy="24" r="3" fill="#65508a"/><circle class="nf" cx="24" cy="24" r="3" fill="#65508a"/><circle class="nf" cx="33" cy="24" r="3" fill="#65508a"/>',
 coin:'<circle cx="24" cy="24" r="17" fill="#ffd76a"/><circle cx="24" cy="24" r="12" fill="#ffe9a0"/><path d="M28 18c-1-2-8-2-8 2s8 3 8 7-7 4-8 1M24 14v20" fill="none"/>',
 star:'<path d="m24 6 5.5 11.5 12.5 1.7-9.1 8.7 2.3 12.4L24 34.3 12.8 40.3l2.3-12.4L6 19.2l12.5-1.7z" fill="#ffd76a"/>',
 brief:'<rect x="6" y="15" width="36" height="25" rx="6" fill="#c7a3f0"/><path d="M17 15v-3a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M6 26h36" fill="none"/><rect x="21" y="23" width="6" height="6" rx="2" fill="#fff"/>',
 chart:'<rect x="6" y="8" width="36" height="32" rx="7" fill="#d4f0e0"/><path d="m11 31 9-9 6 5 11-12" fill="none" style="stroke:#37a368;stroke-width:3"/><path d="M33 15h4v4" fill="none" style="stroke:#37a368;stroke-width:3"/>',
 flag:'<path d="m4 40 14-22 8 11 5-7 13 18z" fill="#b9cdf0"/><path d="M18 18V6l10 4-10 4" fill="#ec6a80"/>',
 gear:'<circle cx="24" cy="24" r="14" fill="#cfe3fb"/><circle cx="24" cy="24" r="5" fill="#fff"/><path d="M24 6v6M24 36v6M6 24h6M36 24h6M11 11l4 4M33 33l4 4M37 11l-4 4M15 33l-4 4" fill="none"/>',
 spark:'<path d="M20 6c1 9 4 12 13 14-9 2-12 5-13 14-1-9-4-12-13-14 9-2 12-5 13-14z" fill="#ffd76a"/><path d="M36 28c.5 4 1.5 5 6 6-4.5 1-5.5 2-6 6-.5-4-1.5-5-6-6 4.5-1 5.5-2 6-6z" fill="#f59ab8"/>',
 cloud:'<path d="M14 36a8 8 0 0 1-1-16 11 11 0 0 1 21-2 8 8 0 0 1 1 18z" fill="#b8e4f5"/><path d="M24 32V21m-5 5 5-5 5 5" fill="none"/>',
 sheet:'<rect x="9" y="5" width="30" height="38" rx="5" fill="#d4f0e0"/><path d="M9 16h30M9 26h30M9 35h30M21 16v27" fill="none"/><rect class="nf" x="12" y="18" width="7" height="6" fill="#8fd27a"/>',
 pencil:'<path d="m8 40 3-10 22-22 7 7-22 22z" fill="#ffd76a"/><path d="m33 8 7 7M11 30l7 7" fill="none"/><path d="m8 40 3-10 7 7z" fill="#ffd9c0"/>',
 book:'<path d="M7 11c6-2 12-1 17 3 5-4 11-5 17-3v26c-6-2-12-1-17 3-5-4-11-5-17-3z" fill="#fff6d6"/><path d="M24 14v26" fill="none"/><path d="M12 18c3-1 6 0 8 1M12 25c3-1 6 0 8 1" fill="none"/>',
 wallet:'<rect x="6" y="10" width="36" height="9" rx="4" fill="#9fcdf5"/><rect x="6" y="16" width="36" height="9" rx="4" fill="#ffd76a"/><rect x="6" y="22" width="36" height="9" rx="4" fill="#f59ab8"/><path d="M6 28c0 8 3 12 8 12h20c5 0 8-4 8-12-4 4-8 4-12 4h-12c-4 0-8 0-12-4z" fill="#fff0f6"/>',
 pie:'<circle cx="24" cy="24" r="17" fill="#ffd76a"/><path d="M24 24V7a17 17 0 0 1 14.7 8.5z" fill="#ec6a80"/><path d="M24 24 38.7 15.5A17 17 0 0 1 24 41z" fill="#8fd0e8"/><circle cx="24" cy="24" r="6" fill="#fff"/>',
 search:'<circle cx="21" cy="21" r="12" fill="#b8e4f5"/><path d="m30 30 11 11" fill="none" style="stroke-width:4"/>',
 x:'<path d="M12 12l24 24M36 12 12 36" fill="none" style="stroke-width:4"/>',
 trash:'<path d="M10 14h28l-2 26H12z" fill="#f4c6d0"/><path d="M8 14h32M18 14V9h12v5M20 21v13M28 21v13" fill="none"/>',
 cal:'<rect x="6" y="9" width="36" height="31" rx="7" fill="#fff"/><path d="M6 19h36M15 5v8M33 5v8" fill="none"/><rect class="nf" x="13" y="24" width="6" height="5" rx="1.5" fill="#ec6a80"/><rect class="nf" x="21" y="24" width="6" height="5" rx="1.5" fill="#8fd0e8"/><rect class="nf" x="29" y="24" width="6" height="5" rx="1.5" fill="#ffd76a"/><rect class="nf" x="13" y="32" width="6" height="5" rx="1.5" fill="#8fd27a"/>',
 basket:'<path d="M8 20h32l-3 18a4 4 0 0 1-4 3H15a4 4 0 0 1-4-3z" fill="#f59ab8"/><path d="M14 20l5-10M34 20l-5-10M17 27v8M24 27v8M31 27v8" fill="none"/>',
 card:'<rect x="5" y="10" width="38" height="28" rx="6" fill="#8fc7f2"/><path d="M5 18h38" fill="none" style="stroke-width:6"/><path d="M11 28h12M11 33h7" fill="none"/><circle class="nf" cx="35" cy="31" r="3.5" fill="#ffd76a"/><circle class="nf" cx="31" cy="31" r="3.5" fill="#f59ab8" opacity=".9"/>',
 bag:'<path d="M17 9l3 5h8l3-5z" fill="#ffe9a0"/><path d="M19 14c-8 6-11 12-11 18 0 6 6 9 16 9s16-3 16-9c0-6-3-12-11-18z" fill="#fff0c8"/><path d="M27 23c-1-2-7-2-7 1s7 2 7 5-6 3-7 1M24 19v14" fill="none"/>',
 person:'<circle cx="24" cy="16" r="8" fill="#ffd9c0"/><path d="M8 42c1-9 7-14 16-14s15 5 16 14z" fill="#8fc7f2"/><circle class="nf" cx="21" cy="16" r="1.2" fill="#65508a"/><circle class="nf" cx="27" cy="16" r="1.2" fill="#65508a"/>',
 people:'<circle cx="15" cy="13" r="6" fill="#ffd9c0"/><path d="M4 38c0-8 4-13 11-13s11 5 11 13z" fill="#8fc7f2"/><circle cx="33" cy="15" r="6" fill="#ffd9c0"/><path d="M24 40c0-8 4-13 9-13s11 5 11 13z" fill="#f59ab8"/>',
 file:'<path d="M11 5h18l9 9v29H11z" fill="#fff"/><path d="M29 5v9h9" fill="none"/><rect x="6" y="22" width="26" height="12" rx="3" fill="#8fc7f2"/><text class="nf" x="19" y="31.5" text-anchor="middle" font-size="9" font-weight="800" fill="#fff" font-family="Nunito,sans-serif">CSV</text>',
 check:'<path d="m10 25 9 9 20-21" fill="none" style="stroke:#3fb68a;stroke-width:5"/>',
 face:'<circle cx="24" cy="24" r="18" fill="#ffe9a0"/><path d="M14 19l6 2-6 2M34 19l-6 2 6 2" fill="none"/><path d="M15 29c3 8 15 8 18 0z" fill="#fff"/>',
 sun:'<circle cx="24" cy="24" r="9" fill="#ffd76a"/><path d="M24 6v5M24 37v5M6 24h5M37 24h5M11 11l3 3M34 34l3 3M37 11l-3 3M14 34l-3 3" fill="none"/>',
 arrow:'<path d="M8 24h30M28 14l10 10-10 10" fill="none" style="stroke:#ee6b9e;stroke-width:4"/>',
 swap:'<rect x="5" y="9" width="24" height="17" rx="4" fill="#8fc7f2"/><path d="M5 14h24" fill="none" style="stroke-width:4"/><rect x="19" y="22" width="24" height="17" rx="4" fill="#ffe3a0"/><path d="m34 13 5 4-5 4M14 35l-5-4 5-4" fill="none" style="stroke:#ee6b9e;stroke-width:3"/>'
};
const CATICON={'Ăn uống':'burger','Nhà ở':'house','Đi lại':'bus','Hóa đơn':'receipt','Giải trí':'glasses','Mua sắm':'shirt','Sức khỏe':'medic','Du lịch':'suitcase','Quà tặng':'gift','Lương':'coin','Thưởng':'star','Làm thêm':'brief','Đầu tư':'chart','Khác':'dots'};
const ic=(n,sz=32)=>'<svg class="ic" viewBox="0 0 48 48" width="'+sz+'" height="'+sz+'" aria-hidden="true">'+(ICONS[n]||ICONS.dots)+'</svg>';
const cic=(c,sz)=>ic(CATICON[c]||'dots',sz);

/* ---------- state ---------- */
const S={settings:{a:'Quýt',b:'Pyn',split:'equal',ts:0},entries:[],goals:[],accounts:[],del:[],synced:0,
  month:ymOf(new Date()),nav:'book',sub:null,view:'list',calF:'all',selDay:null,who:'all',
  statTab:'expense',statGroup:'cat',accId:null,accTab:'ana',query:''};
let statusText='';

function loadLocal(){
  try{const o=JSON.parse(localStorage.getItem(LS)||'{}');
    if(o.settings)S.settings={...S.settings,...o.settings};
    for(const k of COLS)if(Array.isArray(o[k]))S[k]=o[k];
    if(Array.isArray(o.del))S.del=o.del;
    S.synced=+o.synced||0;}catch(e){}
  try{const t=localStorage.getItem('olf-theme');if(t)document.documentElement.dataset.theme=t}catch(e){}
}
function saveLocal(){try{localStorage.setItem(LS,JSON.stringify({settings:S.settings,entries:S.entries,goals:S.goals,accounts:S.accounts,del:S.del,synced:S.synced}))}catch(e){}}
function put(col,item){
  item.ts=Date.now();
  const list=S[col],i=list.findIndex(x=>x.id===item.id);
  if(i>=0)list[i]=item;else list.push(item);
  saveLocal();render();schedule();
}
function del(col,id){
  S[col]=S[col].filter(x=>x.id!==id);
  S.del.push({col,id,ts:Date.now()});
  saveLocal();render();schedule();
}
function saveSettings(){S.settings.ts=Date.now();saveLocal();render();schedule()}
function setStatus(t){statusText=t;const el=$('#status');if(el)el.textContent=t}

/* ---------- Google Sheet sync (Apps Script web app; link and password stay on each phone) ---------- */
const getCfg=()=>{try{return JSON.parse(localStorage.getItem(CFG)||'{}')}catch(e){return{}}};
let syncing=false,syncTimer=null;
function schedule(){clearTimeout(syncTimer);syncTimer=setTimeout(()=>sync(),1500)}
async function call(c,payload){
  const r=await fetch(c.url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({token:c.token,...payload}),redirect:'follow'});
  const j=await r.json();
  if(!j.ok)throw new Error(j.error||'Sheet trả về lỗi');
  return j;
}
async function sync(){
  const c=getCfg();
  if(!c.url||!c.token){setStatus('Chưa nối Google Sheet. Vào Khác > Cài đặt > Nối Google Sheet.');return}
  if(syncing){schedule();return}
  syncing=true;setStatus('Đang đồng bộ…');
  const started=Date.now(),changes=[];
  for(const col of COLS)for(const it of S[col])if((it.ts||0)>S.synced)changes.push({col,id:it.id,ts:it.ts,data:it});
  S.del.forEach(d=>changes.push({col:d.col,id:d.id,ts:d.ts,deleted:true}));
  if((S.settings.ts||0)>S.synced)changes.push({col:'settings',id:'main',ts:S.settings.ts,data:S.settings});
  try{
    const j=await call(c,{action:'sync',changes});
    merge(j.rows||[]);
    S.synced=started;S.del=S.del.filter(d=>d.ts>started);
    saveLocal();render();
    const d=new Date();setStatus('Đã đồng bộ lúc '+pad(d.getHours())+':'+pad(d.getMinutes())+', hai đứa cùng thấy dữ liệu này.');
  }catch(e){setStatus('Chưa đồng bộ được: '+(e.message||e)+'. Dữ liệu vẫn lưu trên máy này.')}
  syncing=false;
}
function merge(rows){
  const pend=new Set(S.del.map(d=>d.col+'/'+d.id));
  for(const r of rows){
    let data=null;if(!r.deleted){try{data=JSON.parse(r.json)}catch(e){continue}}
    if(r.col==='settings'){if(data&&r.ts>(S.settings.ts||0))S.settings={...S.settings,...data,ts:r.ts};continue}
    if(!COLS.includes(r.col))continue;
    const list=S[r.col],i=list.findIndex(x=>x.id===r.id),local=list[i];
    if(r.deleted){if(local&&(local.ts||0)<=r.ts)list.splice(i,1);continue}
    if(pend.has(r.col+'/'+r.id))continue;
    if(!local)list.push({...data,id:r.id,ts:r.ts});
    else if(r.ts>(local.ts||0))list[i]={...data,id:r.id,ts:r.ts};
  }
}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')sync()});
setInterval(()=>{if(document.visibilityState==='visible'&&!A)sync()},30000);

/* ---------- calculations ---------- */
const inMonth=(e,m)=>(e.date||'').startsWith(m);
const monthLabel=m=>{const[y,mo]=m.split('-');return (+mo)+'/'+y};
const shiftMonth=(m,d)=>{const[y,mo]=m.split('-').map(Number);return ymOf(new Date(y,mo-1+d,1))};
const nm=w=>esc(w==='a'?S.settings.a:S.settings.b);
const wk=ds=>{const[y,m,d]=ds.split('-').map(Number);return WD[new Date(y,m-1,d).getDay()]+', '+d+'/'+m};
const accOf=id=>S.accounts.find(a=>a.id===id);
function totals(m,who){
  const t={ia:0,ib:0,ea:0,eb:0,shared:0,pa:0,pb:0,cats:{},icats:{},accs:{},iaccs:{},days:{}};
  for(const e of S.entries){
    if(!inMonth(e,m)||(e.type!=='income'&&e.type!=='expense'))continue;
    if(who&&who!=='all'&&e.who!==who)continue;
    const v=+e.amount||0,d=+(e.date||'').slice(8)||0,an=(accOf(e.acc)||{}).name||'Chưa gán';
    const day=t.days[d]||(t.days[d]={inc:0,exp:0});
    if(e.type==='income'){e.who==='a'?t.ia+=v:t.ib+=v;t.icats[e.cat]=(t.icats[e.cat]||0)+v;t.iaccs[an]=(t.iaccs[an]||0)+v;day.inc+=v}
    else{
      e.who==='a'?t.ea+=v:t.eb+=v;t.cats[e.cat]=(t.cats[e.cat]||0)+v;t.accs[an]=(t.accs[an]||0)+v;day.exp+=v;
      if(e.shared){t.shared+=v;e.who==='a'?t.pa+=v:t.pb+=v}
    }
  }
  t.inc=t.ia+t.ib;t.exp=t.ea+t.eb;t.net=t.inc-t.exp;
  return t;
}
function delta(e,id){
  const v=+e.amount||0;
  if(e.type==='income'&&e.acc===id)return v;
  if(e.type==='expense'&&e.acc===id)return -v;
  if(e.type==='transfer')return (e.from===id?-v:0)+(e.to===id?v:0);
  return 0;
}
const accBalance=(a,before)=>(a.kind==='debt'?0:(+a.opening||0))+S.entries.reduce((s,e)=>(!before||e.date<before)?s+delta(e,a.id):s,0);
function worth(){
  let asset=0,debt=0;
  S.accounts.forEach(a=>{if(a.kind==='debt')debt+=Math.abs(+a.opening||0);else asset+=accBalance(a)});
  return{asset,debt,net:asset-debt};
}

/* ---------- header ---------- */
const avatar=(w,sz)=>'<div class="av" style="background:var(--'+w+');'+(sz?'width:'+sz+'px;height:'+sz+'px;flex-basis:'+sz+'px;':'')+'">'+esc((w==='a'?S.settings.a:S.settings.b).trim().charAt(0).toUpperCase())+'</div>';
const mnav=()=>'<div class="mnav"><button class="arrow" id="prev" aria-label="Tháng trước">‹</button><b>'+monthLabel(S.month)+'</b><button class="arrow" id="next" aria-label="Tháng sau">›</button></div>';
const backBtn=()=>'<button class="hbtn l" data-back="1" aria-label="Quay lại"><span style="font-size:26px;line-height:1">‹</span></button>';
function topHtml(){
  if(S.sub==='acc')return '<div class="toprow c"><button class="hbtn l" data-back="1" aria-label="Đóng">'+ic('x',22)+'</button><span class="htitle">Chi tiết tài khoản</span><button class="hbtn r" data-editacc="'+esc(S.accId)+'" aria-label="Sửa">'+ic('pencil',22)+'</button></div>';
  if(S.sub==='goals')return '<div class="toprow c">'+backBtn()+'<span class="htitle">Mục tiêu tiết kiệm</span><button class="hbtn r" data-addgoal="1" aria-label="Thêm mục tiêu"><span style="font-size:26px;line-height:1">+</span></button></div>';
  if(S.sub==='settings')return '<div class="toprow c">'+backBtn()+'<span class="htitle">Cài đặt</span></div>';
  if(S.sub==='search')return '<div class="toprow c">'+backBtn()+'<span class="htitle">Tìm kiếm giao dịch</span></div>';
  if(S.nav==='book'){
    return '<div class="toprow"><button class="hbtn" data-more="search" aria-label="Tìm kiếm">'+ic('search',22)+'</button>'+
      '<div class="seg"><button data-view="list" aria-pressed="'+(S.view==='list')+'">'+ic('basket',20)+'Chi tiết</button><button data-view="cal" aria-pressed="'+(S.view==='cal')+'">'+ic('cal',20)+'Lịch</button></div></div>'+
      '<div class="title">'+esc(S.settings.a)+' &amp; '+esc(S.settings.b)+'</div><div class="who2">Our Little Fortune ♡</div>'+
      '<div class="members">'+
        '<button class="mem" data-who="all" aria-pressed="'+(S.who==='all')+'">'+ic('book',40)+'Cả hai</button>'+
        '<button class="mem" data-who="a" aria-pressed="'+(S.who==='a')+'">'+avatar('a')+esc(S.settings.a)+'</button>'+
        '<button class="mem" data-who="b" aria-pressed="'+(S.who==='b')+'">'+avatar('b')+esc(S.settings.b)+'</button>'+
      '</div>';
  }
  if(S.nav==='wallet'){
    const w=worth();
    return '<div class="toprow"><span style="width:38px"></span><span></span><button class="hbtn" data-addacc="1" aria-label="Thêm tài khoản"><span style="font-size:26px;line-height:1">+</span></button></div>'+
      '<div class="title">Ví tiền</div><div class="who2" style="margin-top:14px">Tài sản ròng</div><div style="font:800 34px/1.1 var(--font-display)">'+esc(vnd(w.net))+'</div>'+
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px"><div><div class="who2">Tài sản</div><b style="font:800 18px var(--font-display)">'+esc(vnd(w.asset))+'</b></div><div><div class="who2">Món nợ</div><b style="font:800 18px var(--font-display)">'+esc(vnd(w.debt))+'</b></div></div>';
  }
  if(S.nav==='stats'){
    const tabs=[['expense','Chi tiêu'],['income','Thu nhập'],['trend','Xu hướng'],['split','Chia chung']];
    return '<div class="toprow c"><span class="htitle">Phân tích</span></div><div style="margin-top:8px">'+mnav()+'</div>'+
      '<div class="stabs">'+tabs.map(([k,l])=>'<button data-stat="'+k+'" aria-pressed="'+(S.statTab===k)+'">'+l+'</button>').join('')+'</div>';
  }
  return '<div class="toprow c"><span class="htitle">Khác</span><button class="hbtn r" data-more="settings" aria-label="Cài đặt">'+ic('gear',22)+'</button></div>';
}

/* ---------- Thu chi ---------- */
function summaryCard(t){
  const good=t.net>=0;
  const days=new Date(+S.month.slice(0,4),+S.month.slice(5),0).getDate();
  let cum=0;const pts=[];
  for(let d=1;d<=days;d++){const x=t.days[d];if(x)cum+=x.inc-x.exp;pts.push(cum)}
  const mn=Math.min(0,...pts),mx=Math.max(1,...pts);
  const sp=pts.map((v,i)=>(i/(days-1)*120).toFixed(1)+','+(34-(v-mn)/(mx-mn||1)*30).toFixed(1)).join(' ');
  return '<div class="card">'+mnav()+'<div class="sum"><div><span class="pill'+(good?'':' bad')+'">'+(good?'Tích lũy tốt':'Chi vượt thu')+'</span>'+
    '<div class="big '+(good?'good':'bad')+'">'+esc(vnd(t.net))+'</div><div class="small">Chi <b class="bad">'+esc(vnd(t.exp))+'</b></div></div>'+
    '<div><svg viewBox="0 0 120 38" width="100%" height="44" aria-hidden="true"><polyline points="'+sp+'" fill="none" stroke="var(--blue)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'+
    '<div class="small" style="text-align:right">Thu nhập <b class="good">'+esc(vnd(t.inc))+'</b></div></div></div></div>';
}
function rowHtml(e){
  if(e.type==='transfer'){
    const f=(accOf(e.from)||{}).name||'?',to=(accOf(e.to)||{}).name||'?';
    return '<button class="row" data-edit="'+esc(e.id)+'"><span class="ico">'+ic('swap',34)+'</span><span class="mid"><b>Chuyển khoản</b><span>'+esc(f)+' → '+esc(to)+(e.note?' · '+esc(e.note):'')+'</span></span><span class="amt" style="color:var(--blue-d)">'+esc(vnd(e.amount))+'</span></button>';
  }
  const inc=e.type==='income',a=accOf(e.acc);
  return '<button class="row" data-edit="'+esc(e.id)+'"><span class="ico">'+cic(e.cat,34)+'</span><span class="mid"><b>'+esc(e.cat)+'</b><span>'+nm(e.who)+(e.note?' · '+esc(e.note):'')+(e.shared?' · <span class="tag" style="display:inline">#chung</span>':'')+'</span></span><span class="amt '+(inc?'good':'bad')+'">'+(inc?'+':'-')+esc(vnd(e.amount))+(a?'<small>'+esc(a.name)+'</small>':'')+'</span></button>';
}
function dayList(rows,emptyBtn){
  if(!rows.length)return '<div class="empty">'+ic('face',54)+'<br>Chưa có giao dịch trong kỳ này!'+(emptyBtn?'<br><button class="btn" data-more="sample" style="margin-top:12px">Nạp dữ liệu mẫu để xem thử</button>':'')+'</div>';
  const by={};rows.forEach(e=>(by[e.date]||(by[e.date]=[])).push(e));
  return Object.keys(by).sort().reverse().map(d=>{
    const ex=by[d].filter(e=>e.type==='expense').reduce((s,e)=>s+(+e.amount||0),0);
    const inn=by[d].filter(e=>e.type==='income').reduce((s,e)=>s+(+e.amount||0),0);
    return '<div class="day"><div class="dayh"><span>'+wk(d)+'</span><span>'+(ex?'Chi tiêu: '+short(ex):'')+(ex&&inn?' · ':'')+(inn?'Thu nhập: '+short(inn):'')+'</span></div>'+by[d].map(rowHtml).join('')+'</div>';
  }).join('');
}
function calendar(t){
  const[y,m]=S.month.split('-').map(Number);
  const first=new Date(y,m-1,1).getDay(),days=new Date(y,m,0).getDate();
  let h='<div class="cal">'+WD.map(w=>'<div class="wd">'+w+'</div>').join('');
  for(let i=0;i<first;i++)h+='<div></div>';
  for(let d=1;d<=days;d++){
    const x=t.days[d]||{inc:0,exp:0},ds=S.month+'-'+pad(d),dow=(first+d-1)%7;
    h+='<button class="d'+(S.selDay===ds?' sel':'')+(ds===today()?' today':'')+(dow===0?' sun':'')+'" data-day="'+ds+'"><span>'+d+'</span>'+
      (S.calF!=='inc'&&x.exp?'<span class="t e">-'+short(x.exp)+'</span>':'')+(S.calF!=='exp'&&x.inc?'<span class="t i">+'+short(x.inc)+'</span>':'')+'</button>';
  }
  return h+'</div>';
}
function monthRows(){
  return S.entries.filter(e=>inMonth(e,S.month)&&(S.who==='all'||e.who===S.who)).sort((a,b)=>(b.date||'').localeCompare(a.date||''));
}
function viewBook(){
  const t=totals(S.month,S.who),rows=monthRows();
  if(S.view==='cal'){
    const sel=S.selDay&&S.selDay.startsWith(S.month)?S.selDay:null;
    const list=sel?rows.filter(e=>e.date===sel):rows;
    return '<div class="card">'+mnav()+'<div style="margin-top:8px">'+calendar(t)+'</div><div class="chips" style="margin:10px 0"><button data-calf="exp" aria-pressed="'+(S.calF==='exp')+'">Chi phí</button><button data-calf="inc" aria-pressed="'+(S.calF==='inc')+'">Thu nhập</button><button data-calf="all" aria-pressed="'+(S.calF==='all')+'">Toàn bộ</button></div>'+
      '<div class="tri"><div><b class="'+(t.net>=0?'good':'bad')+'">'+short(t.net)+'</b><span class="small">Toàn bộ</span></div><div><b class="good">'+short(t.inc)+'</b><span class="small">Thu nhập</span></div><div><b class="bad">'+short(t.exp)+'</b><span class="small">Chi tiêu</span></div></div></div>'+
      (sel?'<div class="small" style="text-align:center">Đang xem '+wk(sel)+'. <button class="tag" data-day="">Xem cả tháng</button></div>':'')+dayList(list,!S.entries.length);
  }
  return summaryCard(t)+dayList(rows,!S.entries.length);
}

/* ---------- Ví tiền ---------- */
function viewWallet(){
  if(!S.accounts.length)return '<div class="empty">'+ic('card',54)+'<br>Chưa có tài khoản nào.<br><span class="small">Thêm ví tiền mặt, thẻ ngân hàng hoặc ví điện tử của từng người.</span><br><button class="btn" data-addacc="1" style="margin-top:12px">Thêm tài khoản</button> <button class="btn ghost" data-more="sample" style="margin-top:12px">Nạp dữ liệu mẫu</button></div>';
  return KINDS.map(([k,l])=>{
    const list=S.accounts.filter(a=>a.kind===k);if(!list.length)return '';
    const sum=list.reduce((s,a)=>s+(k==='debt'?Math.abs(+a.opening||0):accBalance(a)),0);
    return '<div class="accg"><div class="gh"><span>'+l+'</span><span>'+(k==='debt'?'Món nợ':'Tài sản')+': '+esc(vnd(sum))+'</span></div>'+
      list.map(a=>'<button class="row" data-acc="'+esc(a.id)+'" style="border-top:0;border-bottom:1px solid var(--line)"><span class="ico" style="background:none;flex-basis:56px;height:40px">'+ic('card',44)+'</span><span class="mid"><b>'+esc(a.name)+'</b><span>'+(a.who==='both'?'Chung hai đứa':nm(a.who))+'</span></span><span class="amt">'+esc(vnd(k==='debt'?Math.abs(+a.opening||0):accBalance(a)))+'</span></button>').join('')+'</div>';
  }).join('');
}
function viewAcc(){
  const a=accOf(S.accId);
  if(!a)return '<div class="empty">Không tìm thấy tài khoản.</div>';
  const mine=S.entries.filter(e=>(e.type==='transfer'?(e.from===a.id||e.to===a.id):e.acc===a.id)&&inMonth(e,S.month)).sort((x,y)=>(y.date||'').localeCompare(x.date||''));
  let inc=0,exp=0;mine.forEach(e=>{const d=delta(e,a.id);d>0?inc+=d:exp-=d});
  const mx=Math.max(inc,exp,1);
  const bar=(l,v,col)=>'<div class="bgrow"><span>'+l+'</span><div class="p"><i style="width:'+Math.max(2,v/mx*100)+'%;background:'+col+';opacity:.35"></i><span><b>'+esc(vnd(v))+'</b><b>'+Math.round(v/mx*100)+'%</b></span></div></div>';
  const days=new Date(+S.month.slice(0,4),+S.month.slice(5),0).getDate();
  let bal=accBalance(a,S.month+'-01');const pts=[];
  for(let d=1;d<=days;d++){mine.filter(e=>+e.date.slice(8)===d).forEach(e=>bal+=delta(e,a.id));pts.push(bal)}
  const mn=Math.min(...pts),mxp=Math.max(...pts);
  const W=360,H=150,L=44,B=22,T=10,cw=W-L-8,ch=H-B-T;
  const X=i=>L+i/(days-1)*cw,Y=v=>T+ch-(v-mn)/((mxp-mn)||1)*ch;
  let g='';for(let i=0;i<=3;i++){const v=mn+(mxp-mn)*i/3,y=Y(v);g+='<line x1="'+L+'" x2="'+(W-8)+'" y1="'+y+'" y2="'+y+'" stroke="var(--line)"/><text x="'+(L-5)+'" y="'+(y+4)+'" text-anchor="end">'+short(v)+'</text>'}
  [1,6,11,16,21,26,days].forEach(d=>{g+='<text x="'+X(d-1)+'" y="'+(H-6)+'" text-anchor="middle">'+d+'/'+(+S.month.slice(5))+'</text>'});
  const line='<polyline points="'+pts.map((v,i)=>X(i).toFixed(1)+','+Y(v).toFixed(1)).join(' ')+'" fill="none" stroke="var(--good)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="'+X(0)+'" cy="'+Y(pts[0])+'" r="4" fill="var(--good)"/><circle cx="'+X(days-1)+'" cy="'+Y(pts[days-1])+'" r="4" fill="var(--good)"/>';
  const flows=pts.map((v,i)=>({d:i+1,v,flow:mine.filter(e=>+e.date.slice(8)===i+1).reduce((s,e)=>s+delta(e,a.id),0)})).filter(r=>r.flow!==0).reverse();
  const tbl='<table><thead><tr><th>Ngày</th><th>Thu nhập và chi tiêu</th><th class="n">Số dư</th></tr></thead><tbody>'+
    flows.map(r=>'<tr><td>'+r.d+'/'+(+S.month.slice(5))+'</td><td class="'+(r.flow>0?'good':'bad')+'">'+(r.flow>0?'+':'-')+esc(vnd(Math.abs(r.flow)))+'</td><td class="n">'+esc(vnd(r.v))+'</td></tr>').join('')+'</tbody></table>';
  const ana='<div class="card"><div class="small" style="font-weight:800;margin-bottom:6px">Số dư trong tháng</div><svg class="chart" viewBox="0 0 '+W+' '+H+'" width="100%" role="img" aria-label="Số dư tài khoản theo ngày">'+g+line+'</svg>'+(mine.length?tbl:'<div class="empty">Chưa có giao dịch trong kỳ này!</div>')+'</div>';
  return '<div class="accg"><div class="gh"><span>'+(KINDS.find(k=>k[0]===a.kind)||[0,''])[1]+'</span><span>'+(a.who==='both'?'Chung hai đứa':nm(a.who))+'</span></div>'+
    '<div class="row" style="border-top:0"><span class="ico" style="background:none;flex-basis:56px;height:40px">'+ic('card',44)+'</span><span class="mid"><b>'+esc(a.name)+'</b></span><span class="amt">'+esc(vnd(a.kind==='debt'?Math.abs(+a.opening||0):accBalance(a)))+'<small>VND</small></span></div>'+
    '<div style="padding:4px 16px 14px">'+mnav()+bar('Thu nhập',inc,'var(--good)')+bar('Chi',exp,'var(--bad)')+'</div></div>'+
    '<div class="subtabs"><button data-acctab="ana" aria-pressed="'+(S.accTab==='ana')+'">Phân tích</button><button data-acctab="det" aria-pressed="'+(S.accTab==='det')+'">Chi tiết</button></div>'+
    (S.accTab==='ana'?ana:dayList(mine));
}

/* ---------- Phân tích ---------- */
const PAL=['#ee6b9e','#5b9be8','#f4a259','#8fd27a','#a77bd8','#5bc0be','#e4505f','#ffd76a','#6ba8ff','#9aa5b1'];
function viewStats(){
  if(S.statTab==='trend')return trendView();
  if(S.statTab==='split')return splitView();
  const t=totals(S.month),isE=S.statTab==='expense',grp=S.statGroup;
  let src;
  if(grp==='cat')src=isE?t.cats:t.icats;
  else if(grp==='acc')src=isE?t.accs:t.iaccs;
  else{src={};src[S.settings.a]=isE?t.ea:t.ia;src[S.settings.b]=isE?t.eb:t.ib;Object.keys(src).forEach(k=>{if(!src[k])delete src[k]})}
  const total=Object.values(src).reduce((s,v)=>s+v,0);
  const rows=Object.entries(src).sort((a,b)=>b[1]-a[1]);
  const R=62,C=2*Math.PI*R;let off=0,arcs='';
  rows.forEach(([c,v],i)=>{const len=v/total*C;arcs+='<circle r="'+R+'" cx="90" cy="90" fill="none" stroke="'+PAL[i%PAL.length]+'" stroke-width="30" stroke-dasharray="'+Math.max(0,len-1.5)+' '+C+'" stroke-dashoffset="'+(-off)+'" transform="rotate(-90 90 90)"/>';off+=len});
  const donut='<svg class="donut" viewBox="0 0 180 180" width="220" height="220" role="img" aria-label="Biểu đồ vòng">'+(rows.length?arcs:'<circle r="'+R+'" cx="90" cy="90" fill="none" stroke="var(--blue-m)" stroke-width="30"/>')+'<text x="90" y="85" text-anchor="middle" style="fill:var(--muted);font:700 11px var(--font-body)">'+(isE?'Tổng chi phí':'Tổng thu nhập')+'</text><text x="90" y="105" text-anchor="middle" style="fill:var(--ink);font:800 16px var(--font-display)">'+esc(short(total))+'</text></svg>';
  const iconFor=c=>grp==='cat'?cic(c,40):grp==='acc'?ic('card',40):(c===S.settings.a?avatar('a',38):avatar('b',38));
  const list=rows.map(([c,v],i)=>{const p=Math.round(v/total*100);
    return '<div class="catr"><span>'+iconFor(c)+'</span><div><div class="bar"><i style="width:'+p+'%;background:'+PAL[i%PAL.length]+';opacity:.5"></i><span>'+esc(c)+' · '+p+'%</span></div></div><span class="num">'+esc(short(v))+'</span></div>'}).join('');
  return '<div class="subtabs">'+[['cat','Danh mục'],['acc','Tài khoản'],['mem','Thành viên']].map(([k,l])=>'<button data-group="'+k+'" aria-pressed="'+(grp===k)+'">'+l+'</button>').join('')+'</div>'+
    (rows.length?'<div>'+donut+'</div><div>'+list+'</div>':'<div class="empty">'+ic('face',54)+'<br>Chưa có giao dịch trong kỳ này!</div>');
}
function trendView(){
  const months=[];for(let i=5;i>=0;i--)months.push(shiftMonth(S.month,-i));
  const data=months.map(m=>{const t=totals(m);return{m,inc:t.inc,exp:t.exp}});
  const max=Math.max(1,...data.flatMap(d=>[d.inc,d.exp]));
  const W=400,H=200,L=38,B=26,T=10,ch=H-B-T,gw=(W-L)/6,y=v=>T+ch-v/max*ch;
  let g='';
  for(let i=0;i<=3;i++){const v=max*i/3,yy=y(v);g+='<line x1="'+L+'" x2="'+W+'" y1="'+yy+'" y2="'+yy+'" stroke="var(--line)"/><text x="'+(L-5)+'" y="'+(yy+4)+'" text-anchor="end">'+short(v)+'</text>'}
  data.forEach((d,i)=>{const x0=L+i*gw+gw*0.17,bw=gw*0.3;
    g+='<rect x="'+x0+'" y="'+y(d.inc)+'" width="'+bw+'" height="'+(T+ch-y(d.inc))+'" rx="5" fill="var(--good)"><title>'+esc(monthLabel(d.m))+' thu '+esc(vnd(d.inc))+'</title></rect>'+
       '<rect x="'+(x0+bw+3)+'" y="'+y(d.exp)+'" width="'+bw+'" height="'+(T+ch-y(d.exp))+'" rx="5" fill="var(--pink)"><title>'+esc(monthLabel(d.m))+' chi '+esc(vnd(d.exp))+'</title></rect>'+
       '<text x="'+(L+i*gw+gw/2)+'" y="'+(H-7)+'" text-anchor="middle" style="'+(d.m===S.month?'font-weight:800;fill:var(--ink)':'')+'">T'+(+d.m.slice(5))+'</text>'});
  return '<div class="card"><div class="h">Thu và chi 6 tháng</div><div class="legend" style="margin-bottom:4px"><span><span class="dot" style="background:var(--good)"></span>Thu nhập</span><span><span class="dot" style="background:var(--pink)"></span>Chi tiêu</span></div><svg class="chart" viewBox="0 0 '+W+' '+H+'" width="100%" role="img" aria-label="Biểu đồ thu và chi 6 tháng">'+g+'</svg></div>'+
    '<div class="card"><table><thead><tr><th>Tháng</th><th class="n">Thu</th><th class="n">Chi</th><th class="n">Còn lại</th></tr></thead><tbody>'+data.slice().reverse().map(d=>'<tr><td>'+monthLabel(d.m)+'</td><td class="n good">'+short(d.inc)+'</td><td class="n bad">'+short(d.exp)+'</td><td class="n">'+short(d.inc-d.exp)+'</td></tr>').join('')+'</tbody></table></div>';
}
function splitView(){
  const t=totals(S.month);
  const sum=t.inc,pa=sum?t.ia/sum*100:50;
  const ratioA=S.settings.split==='income'&&sum>0?t.ia/sum:0.5;
  const net=t.pa-t.shared*ratioA;
  let msg;
  if(t.shared===0)msg='Chưa có khoản chi chung nào trong tháng này.';
  else if(Math.abs(net)<1)msg='Hai đứa chia đều rồi, không ai nợ ai.';
  else msg=(net>0?S.settings.b:S.settings.a)+' chuyển cho '+(net>0?S.settings.a:S.settings.b)+' '+vnd(Math.abs(net));
  const rule=S.settings.split==='income'?'chia theo thu nhập '+Math.round(ratioA*100)+'/'+Math.round((1-ratioA)*100):'chia đôi 50/50';
  const person=(w,inc,exp,paid)=>'<div class="card person">'+avatar(w)+'<div style="flex:1;min-width:0"><b>'+nm(w)+'</b><div class="small">Thu <b class="good">'+short(inc)+'</b> · Chi <b class="bad">'+short(exp)+'</b> · Đã trả chung '+short(paid)+'</div></div></div>';
  return person('a',t.ia,t.ea,t.pa)+person('b',t.ib,t.eb,t.pb)+
    '<div class="card"><div class="h">Đóng góp thu nhập</div><div class="split"><i style="width:'+pa+'%;background:var(--a)"></i><i style="width:'+(100-pa)+'%;background:var(--b)"></i></div>'+
    '<div class="legend"><span><span class="dot" style="background:var(--a)"></span>'+esc(S.settings.a)+' '+Math.round(pa)+'%</span><span><span class="dot" style="background:var(--b)"></span>'+esc(S.settings.b)+' '+Math.round(100-pa)+'%</span></div></div>'+
    '<div class="bubble">'+ic('coin',24)+' '+esc(msg)+'<small>Chi chung '+esc(vnd(t.shared))+', '+rule+'. Đổi cách chia trong Cài đặt.</small></div>';
}

/* ---------- Khác và màn con ---------- */
function viewMore(){
  const items=[['goals','flag','Mục tiêu tiết kiệm'],['split','people','Chia tiền chung'],['accounts','card','Quản lý tài khoản'],['members','person','Thành viên'],['search','search','Tìm kiếm giao dịch'],['csv','file','Nhập/xuất bảng'],['sheet','sheet','Nối Google Sheet'],['sample','spark','Nạp dữ liệu mẫu'],['settings','gear','Cài đặt']];
  return '<div class="grid">'+items.map(([k,i,l])=>'<button class="tile" data-more="'+k+'">'+ic(i,54)+l+'</button>').join('')+'</div>'+
    '<div class="bubble">'+ic('sheet',24)+' Dữ liệu lưu trên máy bạn và đồng bộ với Google Sheet của hai đứa khi đã nối.</div>';
}
function viewGoals(){
  const goals=S.goals.map(g=>{const pc=Math.min(100,g.target>0?g.saved/g.target*100:0);
    return '<div class="card"><div class="h" style="margin:0">'+ic('flag',34)+'<span style="flex:1">'+esc(g.name)+'</span><span><button class="btn sm" data-contrib="'+esc(g.id)+'">Góp thêm</button> <button class="btn ghost sm" data-editgoal="'+esc(g.id)+'">Sửa</button></span></div><div class="meter'+(pc>=100?' g':'')+'" style="margin:8px 0 4px"><i style="width:'+pc+'%"></i></div><div class="small">'+esc(vnd(g.saved))+' / '+esc(vnd(g.target))+' ('+Math.round(pc)+'%)'+(g.deadline?' · hạn '+esc(g.deadline):'')+'</div></div>'}).join('');
  return goals||'<div class="empty">'+ic('flag',54)+'<br>Chưa có mục tiêu nào.<br><span class="small">Thử thêm quỹ du lịch hoặc quỹ khẩn cấp.</span><br><button class="btn" data-addgoal="1" style="margin-top:12px">Thêm mục tiêu</button></div>';
}
const searchRows=()=>{const q=S.query.trim().toLowerCase();return q?S.entries.filter(e=>[e.cat,e.note,(accOf(e.acc)||{}).name,e.date].join(' ').toLowerCase().includes(q)).sort((a,b)=>(b.date||'').localeCompare(a.date||'')):null};
function viewSearch(){
  const rows=searchRows();
  return '<input id="q" type="search" placeholder="Tìm theo nhóm, ghi chú, tài khoản" value="'+esc(S.query)+'" autocomplete="off"><div id="qres">'+(rows?dayList(rows):'<div class="empty">Gõ để tìm giao dịch.</div>')+'</div>';
}
const THEMES={'':'Theo máy',light:'Chế độ sáng',dark:'Chế độ tối'};
function viewSettings(){
  const s=S.settings,th=document.documentElement.dataset.theme||'',c=getCfg();
  const li=(i,t,sub,v,k)=>'<button class="li" data-set="'+k+'">'+ic(i,40)+'<span class="t">'+t+(sub?'<small>'+sub+'</small>':'')+'</span>'+(v?'<span class="v">'+v+'</span>':'')+'<span class="chev">▶</span></button>';
  return '<div class="lsec">Hai đứa</div><div class="list">'+
    li('people','Tên hai người','','','names')+
    li('coin','Cách chia chi tiêu chung','',s.split==='income'?'Theo thu nhập':'Chia đôi 50/50','split')+
    li('flag','Mục tiêu tiết kiệm','','','goals')+'</div>'+
    '<div class="lsec">Đồng bộ</div><div class="list">'+
    li('sheet','Nối Google Sheet','Link và mật khẩu chỉ lưu trên máy này',c.url?'Đã nối':'Chưa nối','sheet')+
    li('cloud','Đồng bộ ngay','','','syncnow')+'</div>'+
    '<div class="lsec">Hiển thị</div><div class="list">'+
    li('sun','Chế độ hiển thị','',THEMES[th],'theme')+
    '<div class="li">'+ic('receipt',40)+'<span class="t">Màu chi tiêu</span><span class="v bad">-888.888 ₫</span></div>'+
    '<div class="li">'+ic('bag',40)+'<span class="t">Màu thu nhập</span><span class="v good">+888.888 ₫</span></div></div>'+
    '<div class="lsec">Dữ liệu</div><div class="list">'+
    li('file','Xuất bảng CSV','Sao chép bảng giao dịch vào bộ nhớ tạm','','csv')+
    li('cloud','Sao chép dữ liệu dự phòng','Toàn bộ dữ liệu dạng JSON','','backup')+
    li('trash','Xóa hết dữ liệu','Xóa cả trên Google Sheet khi đã nối','','wipe')+'</div>';
}
function render(){
  $('#top').innerHTML=topHtml();
  let v;
  if(S.sub==='acc')v=viewAcc();
  else if(S.sub==='goals')v=viewGoals();
  else if(S.sub==='settings')v=viewSettings();
  else if(S.sub==='search')v=viewSearch();
  else v={book:viewBook,wallet:viewWallet,stats:viewStats,more:viewMore}[S.nav]();
  const hadQ=document.activeElement&&document.activeElement.id==='q';
  $('#sheet').innerHTML=v+'<div class="status" id="status">'+esc(statusText)+'</div>';
  if(hadQ||(S.sub==='search'&&!S._qf)){const q=$('#q');if(q){q.focus();q.setSelectionRange(q.value.length,q.value.length)}S._qf=true}
  $('#fab').innerHTML=ic('pencil',34);
  $('#fab').style.display=(S.nav==='more'||S.nav==='stats'||S.sub==='settings'||S.sub==='search')?'none':'grid';
  const tabs=[['book','book','Thu chi'],['wallet','wallet','Ví tiền'],['stats','pie','Phân tích'],['more','dots','Khác']];
  $('#nav').innerHTML=tabs.map(([k,i,l])=>'<button data-nav="'+k+'"'+(S.nav===k?' aria-current="page"':'')+'>'+ic(i,30)+l+'</button>').join('');
}

/* ---------- add / edit sheet (calculator) ---------- */
let A=null;
const defaultDate=()=>{const t=today();return t.startsWith(S.month)?t:S.month+'-01'};
function openAdd(e){
  const acc=S.accounts.filter(a=>a.kind!=='debt');
  if(e)A={...e,expr:String(e.amount||'')};
  else A={id:null,type:'expense',who:S.who==='b'?'b':'a',cat:'Ăn uống',expr:'',note:'',date:S.selDay&&S.selDay.startsWith(S.month)?S.selDay:defaultDate(),shared:false,acc:S.sub==='acc'?S.accId:'',from:(acc[0]||{}).id||'',to:(acc[1]||{}).id||''};
  A.acc=A.acc||'';A.from=A.from||(acc[0]||{}).id||'';A.to=A.to||(acc[1]||{}).id||'';
  drawAdd();$('#bg').className='bg open';
}
const fmtExpr=x=>x.replace(/\d+(\.\d*)?/g,n=>nf.format(+n)).replace(/\*/g,'×').replace(/\//g,'÷');
function evalExpr(s){
  s=s.replace(/[+\-*/.]+$/,'');if(!s||!/^[0-9+\-*/.]+$/.test(s))return NaN;
  try{const v=Function('"use strict";return ('+s+')')();return Number.isFinite(v)?Math.round(v):NaN}catch(e){return NaN}
}
function drawAdd(){
  const isT=A.type==='transfer',cats=A.type==='income'?INC:EXP;
  if(!isT&&!CATICON[A.cat])A.cat=cats[0];
  const pop=$('#pop');pop.className='pop';pop.style.height='94vh';
  const types=[['expense','person','Chi tiêu'],['income','bag','Thu nhập'],['transfer','card','Chuyển']];
  const real=S.accounts.filter(a=>a.kind!=='debt');
  const opts=sel=>real.map(a=>'<option value="'+esc(a.id)+'"'+(sel===a.id?' selected':'')+'>'+esc(a.name)+'</option>').join('');
  const accName=(accOf(A.acc)||{}).name||'Chưa gán';
  let body;
  if(isT){
    body=real.length<2?'<div class="empty" style="flex:1">Cần ít nhất hai tài khoản để chuyển khoản.<br><button class="btn" data-addacc="1" style="margin-top:10px">Thêm tài khoản</button></div>':
      '<div class="trf"><label>'+ic('card',54)+'Từ<select id="afrom">'+opts(A.from)+'</select></label><span>'+ic('arrow',30)+'</span><label>'+ic('swap',54)+'Đến<select id="ato">'+opts(A.to)+'</select></label></div><div style="flex:1"></div>';
  }else body='<div class="cgrid">'+cats.map(c=>'<button data-acat="'+esc(c)+'" aria-pressed="'+(A.cat===c)+'">'+cic(c,42)+esc(c)+'</button>').join('')+'</div>';
  const kb=['7','8','9','*','4','5','6','/','1','2','3','-','000','0','.','+'];
  pop.innerHTML='<div class="atop"><button class="xb" data-x="1" aria-label="Đóng">'+ic('x',24)+'</button><div class="types">'+types.map(([k,i,l])=>'<button data-atype="'+k+'" aria-pressed="'+(A.type===k)+'" aria-label="'+l+'">'+ic(i,28)+'<span>'+l+'</span></button>').join('')+'</div>'+
    (A.id?'<button class="xb" data-adel="1" aria-label="Xóa">'+ic('trash',24)+'</button>':'<button class="xb" data-key="ok" aria-label="Lưu">'+ic('check',26)+'</button>')+'</div>'+
    (!isT?'<div class="chips" style="padding:0 14px 4px"><button data-awho="a" aria-pressed="'+(A.who==='a')+'">'+esc(S.settings.a)+'</button><button data-awho="b" aria-pressed="'+(A.who==='b')+'">'+esc(S.settings.b)+'</button>'+(A.type==='expense'?'<button data-ashared="1" aria-pressed="'+(!!A.shared)+'">Chi chung</button>':'')+'</div>':'')+
    body+
    '<div class="keys">'+
      '<div class="kd"><input id="anote" type="text" maxlength="120" placeholder="Viết gì ..." value="'+esc(A.note)+'"><span class="r"><small id="aaccn">'+(isT?'Chuyển khoản':esc(accName))+'</small><b id="adisp">'+esc(A.expr?fmtExpr(A.expr):'0')+'</b></span></div>'+
      (isT?'<span></span>':'<span class="kb f">'+ic('card',30)+'<select class="sel" id="aacc" aria-label="Tài khoản"><option value="">Chưa gán</option>'+opts(A.acc)+'</select></span>')+
      '<span class="kb f" style="font-size:13px">'+(A.date===today()?'HÔM NAY':A.date.slice(8)+'/'+A.date.slice(5,7))+'<input class="sel" id="adate" type="date" value="'+esc(A.date)+'" aria-label="Ngày"></span>'+
      '<button class="f" data-key="C" aria-label="Xóa hết" style="font-size:16px">AC</button>'+
      '<button class="f on" data-key="ok" aria-label="Lưu">'+ic('check',28)+'</button>'+
      kb.map(k=>'<button'+('*/-+'.includes(k)?' class="f"':'')+' data-key="'+k+'">'+(k==='*'?'×':k==='/'?'÷':k)+'</button>').join('')+
      '<button class="del" data-key="b" aria-label="Xóa một số">'+ic('x',22)+'</button>'+
    '</div>';
}
function saveAdd(){
  const amount=evalExpr(A.expr);
  if(!(amount>0)){const d=$('#adisp');if(d)d.style.color='var(--bad)';return}
  if(A.type==='transfer'){
    if(!A.from||!A.to||A.from===A.to){return}
    put('entries',{id:A.id||uid(),type:'transfer',who:A.who||'a',amount,from:A.from,to:A.to,date:A.date||defaultDate(),note:(A.note||'').trim()});
  }else put('entries',{id:A.id||uid(),type:A.type,who:A.who,amount,cat:A.cat,date:A.date||defaultDate(),note:(A.note||'').trim(),shared:A.type==='expense'&&!!A.shared,acc:A.acc||''});
  closePop();
}
function closePop(){$('#bg').className='bg';const p=$('#pop');p.innerHTML='';p.style.height='';A=null}

/* ---------- small forms ---------- */
function openForm(title,body,onSubmit,extra,okLabel){
  const pop=$('#pop');pop.className='pop mid';pop.style.height='';$('#bg').className='bg open center';
  pop.innerHTML='<div class="h" style="margin:0">'+esc(title)+'</div><form id="mform">'+body+'<div class="acts">'+(extra||'')+'<button type="button" class="btn ghost" data-x="1">Hủy</button>'+(onSubmit?'<button type="submit" class="btn">'+(okLabel||'Lưu')+'</button>':'')+'</div></form>';
  const f=pop.querySelector('input,select');if(f)f.focus();
  $('#mform').onsubmit=ev=>{ev.preventDefault();if(onSubmit&&onSubmit(new FormData(ev.target))!==false)closePop()};
}
function goalForm(g){
  g=g||{};
  openForm(g.id?'Sửa mục tiêu':'Thêm mục tiêu',
    '<label>Tên mục tiêu<input name="name" required maxlength="60" value="'+esc(g.name||'')+'" placeholder="vd. Chuyến đi Đà Lạt"></label>'+
    '<label>Số tiền cần (₫)<input name="target" type="number" inputmode="numeric" min="1" step="1000" required value="'+esc(g.target||'')+'"></label>'+
    '<label>Đã có (₫)<input name="saved" type="number" inputmode="numeric" min="0" step="1000" value="'+esc(g.saved||0)+'"></label>'+
    '<label>Hạn (không bắt buộc)<input name="deadline" type="month" value="'+esc(g.deadline||'')+'"></label>',
    fd=>put('goals',{id:g.id||uid(),name:fd.get('name').trim(),target:+fd.get('target'),saved:+fd.get('saved')||0,deadline:fd.get('deadline')||''}),
    g.id?'<button type="button" class="btn danger sp" id="gdel">Xóa</button>':'');
  const d=$('#gdel');if(d)d.onclick=()=>{del('goals',g.id);closePop()};
}
function contribForm(g){
  openForm('Góp vào “'+g.name+'”','<label>Số tiền góp (₫)<input name="amt" type="number" inputmode="numeric" min="1" step="1000" required placeholder="vd. 2000000"></label>',
    fd=>{const v=+fd.get('amt');if(!(v>0))return false;put('goals',{...g,saved:(+g.saved||0)+v})},
    '<button type="button" class="btn ghost sp" id="gedit">Sửa</button>');
  $('#gedit').onclick=()=>goalForm(g);
}
function accForm(a){
  a=a||{};
  openForm(a.id?'Sửa tài khoản':'Thêm tài khoản',
    '<label>Tên tài khoản<input name="name" required maxlength="40" value="'+esc(a.name||'')+'" placeholder="vd. Vietcombank của '+esc(S.settings.a)+'"></label>'+
    '<label>Loại<select name="kind">'+KINDS.map(([k,l])=>'<option value="'+k+'"'+(a.kind===k?' selected':'')+'>'+l+'</option>').join('')+'</select></label>'+
    '<label>Của ai<select name="who"><option value="a"'+(a.who==='a'?' selected':'')+'>'+esc(S.settings.a)+'</option><option value="b"'+(a.who==='b'?' selected':'')+'>'+esc(S.settings.b)+'</option><option value="both"'+(a.who==='both'?' selected':'')+'>Chung hai đứa</option></select></label>'+
    '<label>Số dư ban đầu, hoặc số tiền còn nợ (₫)<input name="opening" type="number" inputmode="numeric" min="0" step="1000" value="'+esc(a.opening||0)+'"></label>',
    fd=>put('accounts',{id:a.id||uid(),name:fd.get('name').trim(),kind:fd.get('kind'),who:fd.get('who'),opening:+fd.get('opening')||0}),
    a.id?'<button type="button" class="btn danger sp" id="adel2">Xóa</button>':'');
  const d=$('#adel2');if(d)d.onclick=()=>{del('accounts',a.id);closePop();S.sub=null;S.accId=null;render()};
}
function namesForm(){
  const s=S.settings;
  openForm('Tên hai người','<label>Người thứ nhất<input name="a" required maxlength="24" value="'+esc(s.a)+'"></label><label>Người thứ hai<input name="b" required maxlength="24" value="'+esc(s.b)+'"></label>',
    fd=>{S.settings={...S.settings,a:fd.get('a').trim()||'Mình',b:fd.get('b').trim()||'Người ấy'};saveSettings()});
}
function splitForm(){
  openForm('Cách chia chi tiêu chung','<label>Cách chia<select name="split"><option value="equal"'+(S.settings.split==='equal'?' selected':'')+'>Chia đôi 50/50</option><option value="income"'+(S.settings.split==='income'?' selected':'')+'>Theo tỷ lệ thu nhập</option></select></label>',
    fd=>{S.settings={...S.settings,split:fd.get('split')};saveSettings()});
}
function themeForm(){
  const th=document.documentElement.dataset.theme||'';
  openForm('Chế độ hiển thị','<label>Giao diện<select name="th">'+Object.entries(THEMES).map(([k,l])=>'<option value="'+k+'"'+(th===k?' selected':'')+'>'+l+'</option>').join('')+'</select></label>',
    fd=>{const v=fd.get('th');if(v)document.documentElement.dataset.theme=v;else delete document.documentElement.dataset.theme;try{localStorage.setItem('olf-theme',v)}catch(e){}render()});
}
function sheetForm(){
  const c=getCfg();
  openForm('Nối Google Sheet',
    '<label>Link web app (Apps Script)<input name="url" type="url" inputmode="url" placeholder="https://script.google.com/macros/s/.../exec" value="'+esc(c.url||'')+'" autocomplete="off"></label>'+
    '<label>Mật khẩu chung của hai đứa<input name="token" type="password" value="'+esc(c.token||'')+'" autocomplete="off"></label>'+
    '<div class="small" id="sheetmsg">Cả hai điện thoại nhập cùng link và cùng mật khẩu. Hai thứ này chỉ lưu trên máy bạn.</div>',
    fd=>{const url=(fd.get('url')||'').trim(),token=(fd.get('token')||'').trim();
      try{if(url)localStorage.setItem(CFG,JSON.stringify({url,token}));else localStorage.removeItem(CFG)}catch(e){}
      S.synced=0;saveLocal();render();sync()},
    '<button type="button" class="btn ghost sp" id="stest">Thử kết nối</button>');
  $('#stest').onclick=async()=>{
    const f=$('#mform'),url=f.url.value.trim(),token=f.token.value.trim(),m=$('#sheetmsg');
    if(!url||!token){m.textContent='Nhập link và mật khẩu trước.';return}
    m.textContent='Đang thử…';
    try{await call({url,token},{action:'ping'});m.textContent='Kết nối được. Bấm Lưu để bắt đầu đồng bộ.'}catch(e){m.textContent='Chưa kết nối được: '+(e.message||e)}
  };
}
function wipeForm(){
  openForm('Xóa hết dữ liệu?','<div>Toàn bộ giao dịch, tài khoản và mục tiêu sẽ bị xóa, kể cả trên Google Sheet khi đã nối. Không khôi phục được.</div>',()=>{
    S.entries.slice().forEach(e=>del('entries',e.id));S.goals.slice().forEach(g=>del('goals',g.id));S.accounts.slice().forEach(a=>del('accounts',a.id))},'','Xóa hết');
}
function loadSample(){
  if(!S.accounts.length){
    put('accounts',{id:uid(),name:'Tiền mặt của '+S.settings.a,kind:'cash',who:'a',opening:1500000});
    put('accounts',{id:uid(),name:'Vietcombank',kind:'bank',who:'a',opening:12000000});
    put('accounts',{id:uid(),name:'Techcombank',kind:'bank',who:'b',opening:18000000});
    put('accounts',{id:uid(),name:'MoMo chung',kind:'wallet',who:'both',opening:2000000});
    put('accounts',{id:uid(),name:'Vay mua xe',kind:'debt',who:'b',opening:15000000});
  }
  const acc=S.accounts.filter(a=>a.kind!=='debt'),pick=w=>(acc.find(a=>a.who===w&&a.kind==='bank')||acc[0]||{}).id||'';
  const mk=(m,d,type,who,amount,cat,note,shared)=>put('entries',{id:uid(),type,who,amount,cat,date:m+'-'+pad(d),note,shared:!!shared,acc:pick(who)});
  for(let i=0;i>=-2;i--){
    const m=shiftMonth(S.month,i);
    mk(m,5,'income','a',16500000,'Lương','Lương tháng');
    mk(m,5,'income','b',21000000,'Lương','Lương tháng');
    if(i===0)mk(m,15,'income','a',2500000,'Làm thêm','Dự án nhỏ');
    mk(m,1,'expense','b',6500000,'Nhà ở','Tiền thuê nhà',1);
    mk(m,8,'expense','a',1350000,'Hóa đơn','Điện nước, internet',1);
    mk(m,12,'expense','a',2800000-i*250000,'Ăn uống','Đi chợ, siêu thị',1);
    mk(m,18,'expense','b',900000,'Giải trí','Xem phim, cà phê',1);
    mk(m,20,'expense','a',1200000,'Mua sắm','Quần áo');
    mk(m,22,'expense','b',650000,'Đi lại','Xăng xe');
    mk(m,25,'expense','a',480000,'Quà tặng','Quà sinh nhật');
  }
  if(acc.length>1)put('entries',{id:uid(),type:'transfer',who:'a',amount:3000000,from:acc[1].id,to:acc[0].id,date:S.month+'-10',note:'Rút tiền mặt'});
  if(!S.goals.length){put('goals',{id:uid(),name:'Quỹ khẩn cấp',target:80000000,saved:32000000,deadline:''});put('goals',{id:uid(),name:'Chuyến đi Nhật',target:60000000,saved:18500000,deadline:''})}
}
async function copyText(txt,ok){try{await navigator.clipboard.writeText(txt);setStatus(ok)}catch(e){setStatus('Trình duyệt chưa cho sao chép.')}}
function csv(){
  const q=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
  const rows=[['Ngày','Loại','Ai','Nhóm','Số tiền','Tài khoản','Ghi chú','Chung']];
  S.entries.slice().sort((a,b)=>a.date.localeCompare(b.date)).forEach(e=>rows.push([e.date,e.type==='income'?'Thu nhập':e.type==='expense'?'Chi tiêu':'Chuyển khoản',e.who==='a'?S.settings.a:S.settings.b,e.cat||'',e.amount,e.type==='transfer'?((accOf(e.from)||{}).name||'')+' → '+((accOf(e.to)||{}).name||''):(accOf(e.acc)||{}).name||'',e.note||'',e.shared?'x':'']));
  return rows.map(r=>r.map(q).join(',')).join('\n');
}
function moreAction(k){
  const go=(nav,sub)=>{S.nav=nav;S.sub=sub||null;render();scrollTo(0,0)};
  ({goals:()=>go('more','goals'),split:()=>{S.statTab='split';go('stats')},accounts:()=>go('wallet'),members:namesForm,search:()=>{S._qf=false;go(S.nav,'search')},
    settings:()=>go('more','settings'),sample:()=>{loadSample();go('book')},sheet:sheetForm,
    csv:()=>copyText(csv(),'Đã sao chép bảng CSV vào bộ nhớ tạm.'),
    backup:()=>copyText(JSON.stringify({settings:S.settings,entries:S.entries,goals:S.goals,accounts:S.accounts},null,1),'Đã sao chép dữ liệu vào bộ nhớ tạm.'),
    wipe:wipeForm})[k]();
}

/* ---------- events ---------- */
document.addEventListener('click',ev=>{
  const t=ev.target.closest('button');if(!t)return;
  const d=t.dataset;
  if(t.id==='prev'){S.month=shiftMonth(S.month,-1);S.selDay=null;render()}
  else if(t.id==='next'){S.month=shiftMonth(S.month,1);S.selDay=null;render()}
  else if(t.id==='fab')openAdd();
  else if(d.back){S.sub=null;if(S.nav==='wallet')S.accId=null;render();scrollTo(0,0)}
  else if(d.nav){S.nav=d.nav;S.sub=null;S.accId=null;render();scrollTo(0,0)}
  else if(d.view){S.view=d.view;render()}
  else if(d.who){S.who=d.who;render()}
  else if(d.calf){S.calF=d.calf;render()}
  else if(d.stat){S.statTab=d.stat;render()}
  else if(d.group){S.statGroup=d.group;render()}
  else if(d.acctab){S.accTab=d.acctab;render()}
  else if('day' in d){S.selDay=d.day||null;render()}
  else if(d.acc){S.accId=d.acc;S.sub='acc';S.accTab='ana';render();scrollTo(0,0)}
  else if(d.editacc)accForm(accOf(d.editacc));
  else if(d.addacc){if(A)closePop();accForm()}
  else if(d.edit)openAdd(S.entries.find(e=>e.id===d.edit));
  else if(d.addgoal)goalForm();
  else if(d.editgoal)goalForm(S.goals.find(g=>g.id===d.editgoal));
  else if(d.contrib)contribForm(S.goals.find(g=>g.id===d.contrib));
  else if(d.more)moreAction(d.more);
  else if(d.set){({names:namesForm,split:splitForm,goals:()=>{S.sub='goals';render()},theme:themeForm,csv:()=>moreAction('csv'),backup:()=>moreAction('backup'),wipe:wipeForm,sheet:sheetForm,syncnow:()=>sync()})[d.set]()}
  else if(d.x)closePop();
  else if(d.atype){A.type=d.atype;if(d.atype==='income')A.cat=INC[0];else if(d.atype==='expense')A.cat=EXP[0];drawAdd()}
  else if(d.awho){A.who=d.awho;drawAdd()}
  else if(d.ashared){A.shared=!A.shared;drawAdd()}
  else if(d.acat){A.cat=d.acat;drawAdd()}
  else if(d.adel){del('entries',A.id);closePop()}
  else if(d.key){
    const k=d.key;
    if(k==='ok')return saveAdd();
    if(k==='C')A.expr='';
    else if(k==='b')A.expr=A.expr.slice(0,-1);
    else if('+-*/'.includes(k)){if(A.expr&&!'+-*/'.includes(A.expr.slice(-1)))A.expr+=k;else if(A.expr)A.expr=A.expr.slice(0,-1)+k}
    else if(k==='.'){if(/\d$/.test(A.expr)&&!/\.\d*$/.test(A.expr))A.expr+='.'}
    else if(A.expr.length<24&&!(A.expr===''&&(k==='0'||k==='000'))&&!/(^|[+\-*/])0$/.test(A.expr))A.expr+=k;
    const disp=$('#adisp');disp.style.color='';disp.textContent=A.expr?fmtExpr(A.expr):'0';
  }
});
document.addEventListener('input',ev=>{
  const id=ev.target.id;
  if(id==='q'){S.query=ev.target.value;const rows=searchRows();$('#qres').innerHTML=rows?dayList(rows):'<div class="empty">Gõ để tìm giao dịch.</div>';return}
  if(!A)return;
  if(id==='anote')A.note=ev.target.value;
  if(id==='adate'&&ev.target.value){A.date=ev.target.value;drawAdd()}
  if(id==='aacc'){A.acc=ev.target.value;const n=$('#aaccn');if(n)n.textContent=(accOf(A.acc)||{}).name||'Chưa gán'}
  if(id==='afrom')A.from=ev.target.value;
  if(id==='ato')A.to=ev.target.value;
});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape')closePop()});
$('#bg').addEventListener('mousedown',ev=>{if(ev.target.id==='bg')closePop()});

loadLocal();render();sync();
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
