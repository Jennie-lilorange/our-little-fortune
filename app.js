'use strict';
/* Hũ chi tiêu hai đứa: multi-page jar-limit budget app. State is one object S (null = untouched sample). */
const KEY='olf-hu-v2';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fm=n=>{n=Math.round(n);return (n<0?'-':'')+String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.')+'đ'};
const num=v=>Number(String(v??'').replace(/\D/g,''))||0;
const pad=n=>String(n).padStart(2,'0');
const TODAY=(()=>{const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())})();
const CUR=TODAY.slice(0,7);
const dim=ym=>new Date(+ym.slice(0,4),+ym.slice(5,7),0).getDate();
const addM=(ym,k)=>{let y=+ym.slice(0,4),m=+ym.slice(5,7)-1+k;y+=Math.floor(m/12);m=((m%12)+12)%12;return y+'-'+pad(m+1)};
const mLabel=ym=>'Tháng '+(+ym.slice(5,7))+'/'+ym.slice(0,4);
const dLabel=d=>(+d.slice(8,10))+'/'+(+d.slice(5,7));
const daysBetween=(a,b)=>Math.round((new Date(b+'T00:00:00')-new Date(a+'T00:00:00'))/864e5);
const uid=()=>Math.random().toString(36).slice(2,9);
const sum=(arr,f)=>arr.reduce((s,x)=>s+f(x),0);
const clone=o=>JSON.parse(JSON.stringify(o));

/* ---------- icons (own drawings) ---------- */
const IC={
home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
bolt:'<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
fuel:'<path d="M5 20V5a1 1 0 011-1h7a1 1 0 011 1v15"/><path d="M4 20h11"/><path d="M14 9h2a2 2 0 012 2v5a1.5 1.5 0 003 0V8l-3-3"/><path d="M7 8h5"/>',
card:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18M7 15h3"/>',
bag:'<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 016 0v2"/>',
bowl:'<path d="M4 11h16a8 8 0 01-16 0z"/><path d="M9 8c0-1.5 1.5-1.5 1.5-3M14 8c0-1.5 1.5-1.5 1.5-3"/>',
ticket:'<path d="M3 9a2 2 0 002-2h14a2 2 0 002 2v6a2 2 0 00-2 2H5a2 2 0 00-2-2z"/><path d="M13 8v8"/>',
gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12"/><path d="M12 8C10 3 6 4 7.5 7M12 8c2-5 6-4 4.5-1"/>',
heart:'<path d="M12 20s-8-4.5-8-10a4.5 4.5 0 018-2.5A4.5 4.5 0 0120 10c0 5.5-8 10-8 10z"/>',
plane:'<path d="M3 13l18-8-6 15-3-6z"/><path d="M12 14l4-5"/>',
piggy:'<path d="M5 12a7 6 0 0114 0 6 6 0 01-2 4.5V19h-3v-1.5h-4V19H7v-2.5A6 6 0 015 12z"/><path d="M19 11h2M14 8.5l1-2"/>',
star:'<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8z"/>',
jar:'<path d="M8 3h8M7 6h10v2a3 3 0 011 2v8a3 3 0 01-3 3H9a3 3 0 01-3-3v-8a3 3 0 011-2z"/>',
list:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
receipt:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
more:'<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
back:'<path d="M15 5l-7 7 7 7"/>',
chev:'<path d="M9 5l7 7-7 7"/>',
x:'<path d="M6 6l12 12M18 6L6 18"/>',
swap:'<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
users:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6"/><path d="M16 5a3 3 0 010 6M18 14c2 .8 3 3 3 6"/>',
flag:'<path d="M5 21V4M5 5h12l-2 4 2 4H5"/>',
chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
alert:'<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17h.01"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
up:'<path d="M12 19V5M6 11l6-6 6 6"/>',
down:'<path d="M12 5v14M6 13l6 6 6-6"/>'
};
const I=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[n]||''}</svg>`;
const ICOCOL={home:'#ff8fb1',bolt:'#f0a812',fuel:'#4aa8f0',card:'#8b6ff0',bag:'#f26fa3',bowl:'#2fb88a',ticket:'#ff9a62',gift:'#e56fd1',heart:'#ee5a6e',plane:'#3d7cf0',piggy:'#2fb8c9',star:'#e0a010'};
const JICONS=['home','bolt','fuel','card','bag','bowl','ticket','gift','heart','plane','piggy','star'];
const PC={a:'var(--a)',b:'var(--b)',both:'#8b6ff0'},PB={a:'var(--abg)',b:'var(--bbg)',both:'#ece7fd'};

/* ---------- loans ---------- */
function loanSched(L){
  let b=L.balance,r=(L.rate||0)/1200,rows=[],m=L.start,tot=0,g=0,stuck=false;
  while(b>0.5&&g++<600){
    const i=b*r;
    if(L.pay<=i+1){stuck=true;break}
    const pay=Math.min(L.pay,b+i);b=b+i-pay;tot+=i;rows.push({m,pay,int:i,bal:b});m=addM(m,1);
  }
  return{rows,interest:tot,stuck,months:rows.length,end:rows.length?rows[rows.length-1].m:L.start};
}
const MONTHS27=(()=>{const r=[];for(let i=1;i<=12;i++)r.push('2027-'+pad(i));return r})();
function applyLoanPlan(s){
  s.plan=s.plan||{};
  (s.loans||[]).forEach(L=>{
    const sc=loanSched(L);
    MONTHS27.forEach(m=>{const row=sc.rows.find(x=>x.m===m);(s.plan[m]=s.plan[m]||{})[L.jar]=row?Math.round(row.pay/1000)*1000:0});
  });
}
const satCount=ym=>{let n=0;for(let d=1;d<=dim(ym);d++)if(new Date(+ym.slice(0,4),+ym.slice(5,7)-1,d).getDay()===6)n++;return n};
function buildPlan(s){s.plan={};applyLoanPlan(s)}
/* ---------- sample data (lives only in this private page) ---------- */
let mkSeed=function(){
  return {
    people:{a:'Bạn A',b:'Bạn B'},
    custody:{name:'Ghi chú riêng',total:0,hide:true,loans:[]},
    loans:[],
    settings:{split:'half',incomePlan:[
      {id:'p1',name:'Lương bạn A',who:'a',amount:10000000},{id:'p2',name:'Lương bạn B',who:'b',amount:10000000}
    ]},
    jars:[
      {id:'nha',name:'Nhà ở',ico:'home',owner:'both',cap:4000000,kind:'fixed'},
      {id:'dien',name:'Điện nước',ico:'bolt',owner:'both',cap:600000,kind:'fixed'},
      {id:'xang',name:'Xăng xe',ico:'fuel',owner:'both',cap:800000,kind:'spend'},
      {id:'an',name:'Ăn uống hằng ngày',ico:'bowl',owner:'both',cap:3000000,kind:'spend'},
      {id:'ngoai',name:'Ăn ngoài cuối tuần',ico:'burger',owner:'both',cap:800000,kind:'spend'},
      {id:'qua',name:'Quà cáp',ico:'gift',owner:'both',cap:300000,kind:'spend'},
      {id:'gt',name:'Giải trí',ico:'ticket',owner:'both',cap:700000,kind:'spend'},
      {id:'sub',name:'Gói đăng ký',ico:'phone',owner:'both',cap:200000,kind:'fixed'},
      {id:'tk',name:'Tiết kiệm',ico:'piggy',owner:'both',cap:2000000,kind:'fixed',saving:true}
    ],
    v:5,plan:{},fund:{},done:{},txs:[],bills:[],debts:[],goals:[]
  };
};
const _mk=mkSeed;mkSeed=function(){const o=_mk();buildPlan(o);return o};
const SEED=mkSeed();
let S=null;
try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o&&o.jars)S=o}catch(e){}
function ensure(o){if(o){o.settings=o.settings||{split:'half',incomePlan:[]};o.settings.incomePlan=o.settings.incomePlan||[];o.settings.split=o.settings.split||'half';o.fund=o.fund||{};o.done=o.done||{};o.plan=o.plan||{};o.txs=o.txs||[];o.bills=o.bills||[];o.debts=o.debts||[];o.goals=o.goals||[];o.loans=o.loans||[]}return o}
ensure(S);
/* ---------- Gộp dữ liệu hai máy, lịch sử chỉnh sửa, hoàn tác ---------- */
const ARRS=[['jars'],['txs'],['bills'],['debts'],['goals'],['loans'],['recur'],['recurSkip'],['settings','incomePlan'],['custody','loans']];
const MAPS=['plan','fund','done'];
const SKIPK=new Set(['at','_t','_x','hist']);
const ARRTOP=new Set(ARRS.filter(p=>p.length===1).map(p=>p[0]));
const getP=(o,p)=>p.reduce((a,k)=>a==null?a:a[k],o);
const idOf=it=>it&&typeof it==='object'?it.id:it;
function entriesOf(st){
  const E=new Map();
  ARRS.forEach(p=>{const a=getP(st,p);if(Array.isArray(a))a.forEach(it=>{const id=idOf(it);if(id==null)return;E.set('a:'+p.join('.')+':'+id,JSON.stringify(it))})});
  MAPS.forEach(k=>{const m=st[k]||{};Object.keys(m).forEach(ym=>{const v=m[ym];if(v&&typeof v==='object')Object.keys(v).forEach(id=>E.set('m:'+k+':'+ym+':'+id,JSON.stringify(v[id])))})});
  Object.keys(st).forEach(k=>{
    if(SKIPK.has(k)||ARRTOP.has(k)||MAPS.includes(k))return;
    let v=st[k];
    if(v&&typeof v==='object'&&!Array.isArray(v)){v=Object.assign({},v);ARRS.forEach(p=>{if(p.length===2&&p[0]===k)delete v[p[1]]})}
    E.set('k:'+k,JSON.stringify(v));
  });
  return E;
}
function rebuildSt(out,base,other){
  const st={};
  out.forEach((v,k)=>{if(k.startsWith('k:'))st[k.slice(2)]=JSON.parse(v)});
  ARRS.forEach(p=>{
    const pre='a:'+p.join('.')+':',seen=new Set(),keys=[];
    [base,other].forEach(src=>{const a=getP(src,p);if(Array.isArray(a))a.forEach(it=>{const id=idOf(it);if(id==null)return;const key=pre+id;if(!seen.has(key)&&out.has(key)){seen.add(key);keys.push(key)}})});
    out.forEach((v,k)=>{if(k.startsWith(pre)&&!seen.has(k)){seen.add(k);keys.push(k)}});
    const arr=keys.map(k=>JSON.parse(out.get(k)));
    if(p.length===1)st[p[0]]=arr;else{const par=st[p[0]]=st[p[0]]||{};par[p[1]]=arr}
  });
  MAPS.forEach(m=>{st[m]={};out.forEach((v,k)=>{if(k.startsWith('m:'+m+':')){const pp=k.split(':'),ym=pp[2],id=pp.slice(3).join(':');(st[m][ym]=st[m][ym]||{})[id]=JSON.parse(v)}})});
  return st;
}
function mergeHist(a,b){
  const m=new Map();
  [...(a||[]),...(b||[])].forEach(h=>{const o=m.get(h.id);if(!o)m.set(h.id,Object.assign({},h));else if(h.undone)o.undone=true});
  return [...m.values()].sort((x,y)=>y.t-x.t).slice(0,60);
}
function mergeSt(L,R){
  const el=entriesOf(L),er=entriesOf(R),lt=L._t||{},rt=R._t||{},lx=L._x||{},rx=R._x||{};
  const keys=new Set([...el.keys(),...er.keys(),...Object.keys(lx),...Object.keys(rx)]);
  const base=(R.at||0)>(L.at||0)?R:L,other=base===R?L:R;
  const out=new Map(),T={},X={},old=Date.now()-60*864e5;
  keys.forEach(k=>{
    const hl=el.has(k),hr=er.has(k),tl=hl?(lt[k]||0):0,tr=hr?(rt[k]||0):0,dead=Math.max(lx[k]||0,rx[k]||0);
    if(hl&&hr){
      const live=Math.max(tl,tr);
      if(dead>live){X[k]=dead;return}
      const v=el.get(k)===er.get(k)?el.get(k):((tr>tl||(tr===tl&&base===R))?er.get(k):el.get(k));
      out.set(k,v);T[k]=live;
    }else if(hl||hr){
      const ts=hl?tl:tr,v=hl?el.get(k):er.get(k);
      if(dead>ts){if(dead>old)X[k]=dead;return}
      out.set(k,v);if(ts)T[k]=ts;
    }else if(dead>old)X[k]=dead;
  });
  const st=rebuildSt(out,base,other);
  st._t=T;st._x=X;st.at=Math.max(L.at||0,R.at||0);st.hist=mergeHist(L.hist,R.hist);
  return st;
}
const entSig=st=>[...entriesOf(st)].sort((a,b)=>a[0]<b[0]?-1:1).map(e=>e[0]+'='+e[1]).join('\n')+'|'+(st.hist||[]).map(h=>h.id+(h.undone?'u':'')).join();
let PREV=null,UNDO_NEXT=null;
try{if(S)PREV=entriesOf(S)}catch(e){}
const meNow=()=>{try{return localStorage.getItem('olf-me')||''}catch(e){return''}};
function track(user){
  if(!S)return null;
  const cur=entriesOf(S);
  if(!PREV){PREV=cur;return null}
  const now=Date.now(),ch=[];
  S._t=S._t||{};S._x=S._x||{};
  cur.forEach((v,k)=>{const p=PREV.get(k);if(p!==v){S._t[k]=now;delete S._x[k];ch.push({k,b:p===undefined?null:p,a:v})}});
  PREV.forEach((p,k)=>{if(!cur.has(k)){delete S._t[k];S._x[k]=now;ch.push({k,b:p,a:null})}});
  PREV=cur;
  if(!(user&&ch.length))return null;
  const h={id:'h'+now.toString(36)+Math.random().toString(36).slice(2,5),t:now,u:meNow(),n:ch.length,c:ch.length>25?null:ch};
  if(UNDO_NEXT){h.ud=UNDO_NEXT;UNDO_NEXT=null}
  S.hist=[h].concat(S.hist||[]).slice(0,60);
  return h;
}
function setEntry(st,k,json){
  const p=k.split(':');
  if(p[0]==='a'){
    const path=p[1].split('.'),id=p.slice(2).join(':');
    let arr=getP(st,path);
    if(!Array.isArray(arr)){arr=[];if(path.length===1)st[path[0]]=arr;else{st[path[0]]=st[path[0]]||{};st[path[0]][path[1]]=arr}}
    const i=arr.findIndex(it=>String(idOf(it))===id);
    if(json===null){if(i>=0)arr.splice(i,1)}else{const v=JSON.parse(json);if(i>=0)arr[i]=v;else arr.push(v)}
  }else if(p[0]==='m'){
    const m=p[1],ym=p[2],id=p.slice(3).join(':');st[m]=st[m]||{};
    if(json===null){if(st[m][ym]){delete st[m][ym][id];if(!Object.keys(st[m][ym]).length)delete st[m][ym]}}
    else{st[m][ym]=st[m][ym]||{};st[m][ym][id]=JSON.parse(json)}
  }else if(p[0]==='k'&&json!==null){
    const key=p.slice(1).join(':'),v=JSON.parse(json),cur=st[key];
    if(v&&typeof v==='object'&&!Array.isArray(v)){const keep={};ARRS.forEach(q=>{if(q.length===2&&q[0]===key&&cur)keep[q[1]]=cur[q[1]]});st[key]=Object.assign({},v,keep)}else st[key]=v;
  }
}
function descCh(c){
  let v;try{v=JSON.parse(c.a!==null?c.a:c.b)}catch(e){v=null}
  const add=c.b===null,del=c.a===null,verb=add?'Thêm':del?'Xóa':'Sửa',p=c.k.split(':');
  if(p[0]==='a'){
    const what={txs:v&&v.type==='in'?'khoản thu':'khoản chi',jars:'hũ',bills:'hóa đơn',debts:'khoản nợ',goals:'mục tiêu','settings.incomePlan':'khoản thu dự kiến','custody.loans':'ghi chú riêng',recur:'khoản lặp',loans:'khoản vay',recurSkip:'khoản lặp'}[p[1]]||'mục';
    const name=p[1]==='custody.loans'?'':(v&&(v.name||v.note))||'',amt=p[1]!=='custody.loans'&&v&&typeof v==='object'&&v.amount!=null?' '+fm(v.amount):'';
    return verb+' '+what+(name?' "'+String(name).slice(0,28)+'"':'')+amt;
  }
  if(p[0]==='m'){
    const j=(S&&S.jars||[]).find(x=>x.id===p.slice(3).join(':'));
    const what={plan:'hạn mức',fund:'tiền bỏ vào hũ',done:'đánh dấu hoàn thành'}[p[1]]||'số liệu';
    return verb+' '+what+(j?' '+String(j.name).replace(/\s*\(.*$/,''):'')+' ('+mLabel(p[2]).toLowerCase()+')';
  }
  return 'Sửa '+({people:'tên hai người',settings:'cài đặt',custody:'ghi chú riêng',love:'thẻ ngày yêu',v:'phiên bản dữ liệu'}[p[1]]||'cài đặt');
}
const histWho=h=>h.u==='a'?nm('a'):h.u==='b'?nm('b'):'Ai đó';
function histText(h){
  if(!h.c)return h.n+' thay đổi cùng lúc';
  const d=h.c.map(descCh);
  return d.slice(0,3).join('; ')+(d.length>3?' và '+(d.length-3)+' thay đổi khác':'');
}
function undoHist(id){
  const h=(S&&S.hist||[]).find(x=>x.id===id);
  if(!h||h.undone||!h.c)return false;
  UNDO_NEXT=id;
  mut(s=>{const hh=(s.hist||[]).find(x=>x.id===id);if(hh)hh.undone=true;h.c.slice().reverse().forEach(c=>setEntry(s,c.k,c.b))});
  UNDO_NEXT=null;
  return true;
}
let undoT=0;
function offerUndo(h){
  if(!h||!h.c||h.c.length>3||!h.c.some(c=>c.k.startsWith('a:txs:')))return;
  let t=document.getElementById('utoast');if(!t){t=document.createElement('div');t.id='utoast';document.body.appendChild(t)}
  t.innerHTML='<span>'+esc(descCh(h.c.find(c=>c.k.startsWith('a:txs:'))))+'</span><button type="button" data-act="undo" data-id="'+h.id+'">Hoàn tác</button>';
  t.classList.add('on');clearTimeout(undoT);undoT=setTimeout(()=>t.classList.remove('on'),6500);
}
function pgHist(){
  const me=meNow(),hs=(D().hist||[]);
  return`<div class="card stack"><h2>Máy này là của ai?</h2><div class="muted">Để ghi đúng tên người sửa trong lịch sử. Chỉ lưu trên máy này.</div>
   <div class="seg"><button data-act="setme" data-v="a" aria-pressed="${me==='a'}">${esc(nm('a'))}</button><button data-act="setme" data-v="b" aria-pressed="${me==='b'}">${esc(nm('b'))}</button></div></div>
  <div class="card stack"><h2>Lịch sử chỉnh sửa</h2>
   ${hs.length?hs.map(h=>{const d=new Date(h.t),ts=pad(d.getDate())+'/'+pad(d.getMonth()+1)+' '+pad(d.getHours())+':'+pad(d.getMinutes());
    return`<div class="hrow"><div class="hh"><b>${esc(histWho(h))}</b><span>${ts}</span></div><div class="ht">${esc(histText(h))}</div>
     ${h.undone?'<span class="pill">Đã hoàn tác</span>':h.ud?'<span class="pill">Là một lần hoàn tác</span>':h.c?`<button class="btn sm" data-act="undo" data-id="${h.id}">Hoàn tác</button>`:'<span class="muted">Thay đổi lớn, không hoàn tác được</span>'}</div>`}).join(''):'<div class="empty">Chưa có chỉnh sửa nào được ghi lại.</div>'}
   <div class="muted">Lưu 60 lần sửa gần nhất, đồng bộ giữa hai máy. Hoàn tác chỉ trả lại đúng khoản vừa sửa, không đụng tới việc khác.</div></div>`;
}

const D=()=>S||SEED;
const nm=k=>k==='both'?'Chung':D().people[k];
let db=null;
function save(){
  try{track(false)}catch(e){}
  if(S)S.at=Date.now();
  try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
  if(db&&S)db.doc('app/main').set({json:JSON.stringify(S),at:Date.now()}).catch(()=>{});
  try{scheduleSheet()}catch(e){}
}
const mut=fn=>{if(!S){S=mkSeed();try{PREV=entriesOf(S)}catch(e){}}fn(S);let h=null;try{h=track(true)}catch(e){}save();render();try{offerUndo(h)}catch(e){}};
(async()=>{
  try{db=await claude.use('db')}catch(e){db=null}
  if(!db)return;
  try{db.doc('app/main').onSnapshot(s=>{
    if(s.exists){try{S=ensure(JSON.parse(s.data().json));localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}render()}
  })}catch(e){}
})();

/* ---------- Đồng bộ qua Google Sheet (Apps Script của bạn; link và mật khẩu chỉ nằm trên máy, không nằm trong code) ---------- */
const GS_KEY='olf-gs';
const gsCfg=()=>{try{return JSON.parse(localStorage.getItem(GS_KEY)||'null')}catch(e){return null}};
let gsSt={busy:false,ok:null,msg:'',at:0},gsTimer=null,gsRemoteAt=0;
const serialD=ds=>{const m=/^(\d{4})-(\d{2})-(\d{2})/.exec(ds||'');return m?Math.round(Date.UTC(+m[1],+m[2]-1,+m[3])/86400000)+25569:''};
function sheetPayload(){
  const d=D();
  const kind=j=>j.saving?'Tiết kiệm':jarKind(j)==='fixed'?'Cố định':'Chi tiêu';
  const jars=d.jars.slice(0,25),jr=[],cap=[];
  for(let i=0;i<25;i++){const j=jars[i];jr.push(j?[j.name,kind(j),nm(j.owner),j.dueDay||'']:['','','','']);cap.push(MONTHS27.map(m=>j?jarCap(j,m):''))}
  const inc=[];for(let i=0;i<6;i++){const x=(d.settings.incomePlan||[])[i];inc.push(x?[x.name,nm(x.who),x.amount]:['','',''])}
  const txs=d.txs.filter(t=>t.date>='2027-01').sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:0).slice(0,990).map(t=>{
    const out=t.type==='out',j=out?jarOf(t.jar):null;
    return[serialD(t.date),out?'Chi':'Thu',out?(j?j.name:'Khác'):(t.note||'Khoản thu'),nm(t.who),t.amount,out?(t.note||''):'']});
  const bills=[],paid=[];for(let i=0;i<20;i++){const b=d.bills[i];bills.push(b?[b.name,serialD(b.due),b.amount,b.shareB||0]:['','','','']);paid.push([b?(b.paid?'Đã trả':'Chưa'):''])}
  const debts=[];for(let i=0;i<12;i++){const x=d.debts[i];debts.push(x?[x.note,serialD((x.showFrom||'2027-01')+'-01'),x.amount,x.to==='a'?nm('b')+' nợ '+nm('a'):nm('a')+' nợ '+nm('b'),x.paid||0]:['','','','',''])}
  const loans=[];for(let i=0;i<2;i++){const l=(d.loans||[])[i];loans.push(l?[l.name,nm(l.owner),l.balance,l.pay,(l.rate||0)/100,serialD((l.start||'2027-01')+'-01')]:['','','','','',''])}
  return{jr,cap,inc,txs,bills,paid,debts,loans};
}

async function gsCall(body){
  const c=gsCfg();if(!c)throw new Error('Chưa nhập link và mật khẩu');
  const r=await fetch(c.url,{method:'POST',body:JSON.stringify(Object.assign({token:c.token},body))});
  const j=await r.json();
  if(!j.ok)throw new Error(j.error==='token'?'Mật khẩu chưa đúng':(j.error||'Lỗi không rõ'));
  return j;
}
function gsBatch(){
  const p=sheetPayload(),w=[],cl=["'Thu chi'!A5:F1000"],P=(range,values)=>w.push({range,values});
  P("'Danh mục'!A4:D28",p.jr);P("'Kế hoạch hũ'!D5:O29",p.cap);P("'Tổng quan'!A6:C11",p.inc);
  if(p.txs.length)P("'Thu chi'!A5:F"+(4+p.txs.length),p.txs);
  P("'Hóa đơn và nợ'!A5:D24",p.bills);P("'Hóa đơn và nợ'!F5:F24",p.paid);P("'Hóa đơn và nợ'!A29:E40",p.debts);P("'Hóa đơn và nợ'!A46:F47",p.loans);
  return{writes:w,clears:cl};
}
const gsTime=()=>{const t=new Date();return pad(t.getHours())+':'+pad(t.getMinutes())};
function scheduleSheet(){if(!gsCfg())return;clearTimeout(gsTimer);gsTimer=setTimeout(()=>gsPush(true),3000)}
async function gsPush(quiet,depth){
  if(!gsCfg()||gsSt.busy||!S)return;
  gsSt={busy:true,ok:null,msg:'Đang lưu lên Sheet…',at:Date.now()};if(!quiet)render();
  try{
    const at=S.at||Date.now();
    const r=await gsCall(Object.assign({action:'save',json:JSON.stringify(S),at,baseAt:gsRemoteAt},gsBatch()));
    if(r.conflict){
      const Rm=ensure(JSON.parse(r.json));gsRemoteAt=r.at;
      S=ensure(mergeSt(S,Rm));S.at=Math.max(Date.now(),(Rm.at||0)+1);PREV=entriesOf(S);try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
      gsSt={busy:false,ok:true,msg:'Đã gộp thay đổi của hai máy lúc '+gsTime(),at:Date.now()};
      if((depth||0)<2){render();return gsPush(true,(depth||0)+1)}
    }else{gsRemoteAt=at;gsSt={busy:false,ok:true,msg:'Đã lưu lên Sheet lúc '+gsTime(),at:Date.now()}}
  }catch(e){gsSt={busy:false,ok:false,msg:'Chưa lưu được: '+String((e&&e.message)||e).slice(0,120),at:Date.now()}}
  render();
}
async function gsPull(quiet){
  if(!gsCfg()||gsSt.busy)return;
  try{
    const r=await gsCall({action:'get'});
    if(!r.json){if(S)await gsPush(true);else{gsSt={busy:false,ok:true,msg:'Đã kết nối lúc '+gsTime()+'. Sheet đang trống, bạn nhập dữ liệu để bắt đầu.',at:Date.now()};render()}return}
    gsRemoteAt=r.at||0;
    const Rm=ensure(JSON.parse(r.json));
    if(!S){S=Rm;PREV=entriesOf(S);try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
      gsSt={busy:false,ok:true,msg:'Đã tải bản mới nhất lúc '+gsTime(),at:Date.now()};render();return}
    const M=ensure(mergeSt(S,Rm)),sM=entSig(M),toLocal=sM!==entSig(S),toRemote=sM!==entSig(Rm);
    if(toLocal){S=M;PREV=entriesOf(S);try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
      gsSt={busy:false,ok:true,msg:'Đã gộp với bản của bạn kia lúc '+gsTime(),at:Date.now()};render()}
    if(toRemote){S.at=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}await gsPush(true)}
    else if(!quiet&&!toLocal){gsSt={busy:false,ok:true,msg:'Đã khớp với Sheet lúc '+gsTime(),at:Date.now()};render()}
  }catch(e){if(!quiet){gsSt={busy:false,ok:false,msg:'Chưa kết nối được: '+String((e&&e.message)||e).slice(0,120),at:Date.now()};render()}}
}
setTimeout(()=>gsPull(true),400);
setInterval(()=>{if(!document.hidden)gsPull(true)},60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)gsPull(true)});
const sheetCard=()=>{const c=gsCfg();return`<div class="card stack"><h2>Đồng bộ Google Sheet</h2>
   <div class="muted">${c?'Đang kết nối. Mỗi thay đổi tự lưu lên Sheet sau vài giây, và máy của bạn kia sẽ tự lấy số mới.':'Dán link và mật khẩu từ Apps Script để hai máy dùng chung số liệu và có bản sao lưu trên Sheet.'}</div>
   ${c?'':`<label>Link Apps Script<input id="gsurl" placeholder="https://script.google.com/macros/s/.../exec" autocomplete="off"></label>
   <label>Mật khẩu<input id="gstok" type="password" autocomplete="off"></label>
   <button class="btn pri" data-act="gsconnect">Kết nối</button>`}
   ${c?`<button class="btn pri" data-act="gssync"${gsSt.busy?' disabled':''}>Đồng bộ ngay</button><button class="btn danger" data-act="gsoff">Ngắt kết nối trên máy này</button>`:''}
   ${gsSt.msg?`<div class="muted" style="color:${gsSt.ok===false?'var(--bad)':'var(--ok)'}">${esc(gsSt.msg)}</div>`:''}</div>`};

/* ---------- calculations ---------- */
const START='2027-01';
let viewYm=CUR<START?START:CUR;
const monthTx=ym=>D().txs.filter(t=>t.date.startsWith(ym));
const doneOf=(id,ym)=>{const d=D().done;return d&&d[ym]&&d[ym][id]||null};
const fundOf=(id,ym)=>{const f=D().fund;return f&&f[ym]&&f[ym][id]||0};
const fundTot=ym=>{const f=D().fund;return f&&f[ym]?sum(Object.values(f[ym]),x=>x):0};
const jarKind=j=>j.kind||({xang:'spend',an:'spend',gt:'spend',spa:'spend',spb:'spend'}[j.id]||'fixed');
const billJars=(b,st)=>{const m=b.due.slice(0,7);return['spa','spb'].filter(id=>{const j=(st.jars||[]).find(x=>x.id===id);return j&&(st.plan&&st.plan[m]&&st.plan[m][id]!=null?st.plan[m][id]:j.cap)>0})};
const jarKindM=(j,ym)=>jarKind(j);
function syncBills(st){return;
  st.bills.forEach(b=>{const m=b.due.slice(0,7),ids=billJars(b,st);if(!ids.length)return;
    const dn=ids.map(id=>st.done&&st.done[m]&&st.done[m][id]);
    const all=dn.every(Boolean);b.paid=all;b.paidOn=all?dn.map(x=>x.on).sort().pop():''});
}
function allTx(ym){
  const d=D().done&&D().done[ym]||{};
  const syn=Object.keys(d).map(id=>{const x=d[id],j=D().jars.find(q=>q.id===id);return{id:'d:'+id,type:'out',date:x.on,amount:x.amount,who:j?j.owner:'both',jar:id,paidBy:x.paidBy||'',note:'Hoàn thành: '+(j?j.name:''),billId:'',synth:true}});
  return monthTx(ym).concat(syn);
}
const incReal=ym=>sum(monthTx(ym).filter(t=>t.type==='in'),t=>t.amount);
const cash=ym=>incReal(ym)-sum(allTx(ym).filter(t=>t.type==='out'),t=>t.amount);
const unalloc=ym=>incReal(ym)-fundTot(ym);
const monthsFrom=ym=>{const r=[];let m=ym;const end=ym>'2027-12'?ym:'2027-12';while(m<=end){r.push(m);m=addM(m,1)}return r};
const jarCap=(j,ym)=>{const p=D().plan;return p&&p[ym]&&p[ym][j.id]!=null?p[ym][j.id]:j.cap};
function spentJar(id,ym){
  return sum(allTx(ym).filter(t=>t.type==='out'&&t.jar===id),t=>t.amount);
}
function setCap(s,id,ym,val,scope){
  s.plan=s.plan||{};
  const j=s.jars.find(x=>x.id===id);
  if(scope==='def'){j.cap=val;if(ym&&s.plan[ym])delete s.plan[ym][id];return}
  (scope==='fwd'?monthsFrom(ym):[ym]).forEach(m=>{const o=(s.plan[m]=s.plan[m]||{});if(val===j.cap)delete o[id];else o[id]=val});
}
const isDiff=(j,ym)=>jarCap(j,ym)!==j.cap;
const diffTxt=(j,ym)=>{const c=jarCap(j,ym),d=c-j.cap;return `mặc định ${fm(j.cap)}, tháng này ${fm(c)} (${d>0?'tăng':'giảm'} ${fm(Math.abs(d))})`};
function totals(ym){const m=allTx(ym);const inc=sum(m.filter(t=>t.type==='in'),t=>t.amount),out=sum(m.filter(t=>t.type==='out'),t=>t.amount);return{inc,out,left:inc-out}}
function ratioA(ym){
  if(D().settings.split==='half')return .5;
  const m=allTx(ym).filter(t=>t.type==='in');const ia=sum(m.filter(t=>t.who==='a'),t=>t.amount),ib=sum(m.filter(t=>t.who==='b'),t=>t.amount);
  return ia+ib?ia/(ia+ib):.5;
}
function person(ym,p){
  const m=allTx(ym),r=ratioA(ym),sh=p==='a'?r:1-r;
  const inc=sum(m.filter(t=>t.type==='in'&&t.who===p),t=>t.amount);
  const out=sum(m.filter(t=>t.type==='out'&&t.who===p),t=>t.amount)+sh*sum(m.filter(t=>t.type==='out'&&t.who==='both'),t=>t.amount);
  return{inc,out,left:inc-out};
}
function jarState(j,ym){
  const cap=jarCap(j,ym),fund=fundOf(j.id,ym),spent=spentJar(j.id,ym),kind=jarKindM(j,ym);
  let st='idle',done=false;
  if(kind==='fixed'){done=cap===0||spent>=cap;st=done?'ok':(fund>=cap?'full':'idle')}
  else st=spent>cap?'bad':(cap>0&&fund>=cap?'full':'idle');
  return{spent,cap,fund,left:cap-spent,held:fund-spent,kind,st,done};
}
function monthSum(ym){
  const d=D(),all=d.jars.map(j=>({j,s:jarState(j,ym)})),st=all.filter(x=>!x.j.saving).map(x=>x.s),sv=all.filter(x=>x.j.saving).map(x=>x.s);
  const need=sum(st,x=>x.cap),paid=sum(st,x=>x.spent),remain=sum(st,x=>Math.max(0,x.cap-x.spent)),c=cash(ym);
  const sh=all.filter(x=>x.j.id==='spa'||x.j.id==='spb'),oth=all.filter(x=>!x.j.saving&&!sh.includes(x));
  const pend=sum(D().bills.filter(b=>!b.paid&&b.due.slice(0,7)===ym),b=>b.amount);
  const shCap=sum(sh,x=>x.s.cap),shSp=sum(sh,x=>x.s.spent),shReal=Math.max(shCap,shSp+pend);
  const pred=sum(oth,x=>Math.max(x.s.cap,x.s.spent))+shReal,inc=incReal(ym),exp=Math.max(expInc(),inc),shExtra=shReal-shCap;
  return{need,paid,remain,cash:c,unalloc:unalloc(ym),inc,short:Math.max(0,remain-c),save:sum(sv,x=>x.cap),saved:sum(sv,x=>x.spent),pred,exp,left:exp-pred,shExtra,cashAfter:c-remain};
}
const rem=d=>d.amount-d.paid;
const vDebts=()=>D().debts.filter(d=>!d.showFrom||d.showFrom<=CUR);
const netA=()=>sum(vDebts().filter(d=>rem(d)>0),d=>d.to==='a'?rem(d):-rem(d));
function shareCalc(ym){
  const m=allTx(ym).filter(t=>t.type==='out'&&t.who==='both');
  const mm=m.filter(t=>t.paidBy==='a'||t.paidBy==='b');
  const T=sum(mm,t=>t.amount),ra=ratioA(ym),pa=sum(mm.filter(t=>t.paidBy==='a'),t=>t.amount);
  return{T,ra,pa,pb:T-pa,na:pa-ra*T};
}
function billSt(b){
  if(b.paid)return{t:'Đã trả '+dLabel(b.paidOn||b.due),c:'ok'};
  const d=daysBetween(TODAY,b.due);
  if(d<0)return{t:'Quá hạn '+(-d)+' ngày',c:'bad'};
  if(d===0)return{t:'Hạn hôm nay',c:'bad'};
  if(d<=7)return{t:'Còn '+d+' ngày',c:'warn'};
  return{t:'Còn '+d+' ngày',c:''};
}
function billNeed(b){
  const m=b.due.slice(0,7),reserved=jarCap(jarOf('spa')||{id:'spa',cap:0},m)+jarCap(jarOf('spb')||{id:'spb',cap:0},m);
  return{reserved,gap:b.amount-reserved,m};
}
const billMsg=b=>{const sb=b.shareB||0,qa=b.amount-sb,m=b.due.slice(0,7);
  const ca=jarCap(jarOf('spa')||{id:'spa',cap:0},m),cb=jarCap(jarOf('spb')||{id:'spb',cap:0},m);
  const ex=[];if(qa>ca)ex.push(nm('a')+' vượt '+fm(qa-ca));if(sb>cb)ex.push(nm('b')+' vượt '+fm(sb-cb));
  return ex.length?`Hạn mức Shopee là ${fm(ca)} mỗi người, hóa đơn vượt (${ex.join(', ')}). Khi trả, phần vượt ghi âm trong hũ.`:`Nằm trong hạn mức Shopee ${fm(ca)} mỗi người.`};
function dueDate(j,m){return j.dueDay?m+'-'+pad(Math.min(j.dueDay,dim(m))):''}
function nextDue(j){
  if(!j.dueDay)return null;
  for(let k=0;k<3;k++){const m=addM(CUR,k),ds=dueDate(j,m);
    if(ds>=TODAY&&jarCap(j,m)>0&&!(jarKind(j)==='fixed'&&jarState(j,m).done))return ds}
  return null;
}
function shopeeOver(ym){
  const tot=sum(D().bills.filter(b=>!b.paid&&b.due.slice(0,7)===ym),b=>b.amount);
  const ca=jarOf('spa')?jarCap(jarOf('spa'),ym):0,cb=jarOf('spb')?jarCap(jarOf('spb'),ym):0;
  return Math.max(0,tot-ca-cb);
}
const nextBill=()=>D().bills.filter(b=>!b.paid).sort((x,y)=>x.due.localeCompare(y.due))[0];
const jarOf=id=>D().jars.find(j=>j.id===id);

/* ---------- ui helpers ---------- */

/* ---------- cute stickers (own drawings, kawaii faces) ---------- */
const CU='#7b6bdc';
const face=(x,y,w=1)=>`<circle cx="${x-4*w}" cy="${y}" r="1.4" fill="${CU}" stroke="none"/><circle cx="${x+4*w}" cy="${y}" r="1.4" fill="${CU}" stroke="none"/><path d="M${x-2} ${y+2.6}q2 2 4 0" fill="none" stroke="${CU}" stroke-width="1.4" stroke-linecap="round"/><circle cx="${x-6.5*w}" cy="${y+2.6}" r="1.7" fill="#ff9ec4" opacity=".75" stroke="none"/><circle cx="${x+6.5*w}" cy="${y+2.6}" r="1.7" fill="#ff9ec4" opacity=".75" stroke="none"/>`;
const CUTE={
home:`<path d="M5 19L20 6l15 13z" fill="#ff9ec4"/><rect x="8" y="19" width="24" height="15" rx="3" fill="#fff6d9"/>${face(20,26)}`,
bolt:`<path d="M23 4L9 22h9l-3 14 16-20h-9z" fill="#ffd95a"/><circle cx="19" cy="22" r="0"/>${face(20,23,.8)}`,
fuel:`<rect x="8" y="6" width="18" height="29" rx="4" fill="#9fd0ff"/><rect x="11" y="9" width="12" height="7" rx="2" fill="#fff"/><path d="M26 14h3a3 3 0 013 3v9a2 2 0 004 0V13l-4-4" fill="none" stroke="${CU}" stroke-width="2" stroke-linecap="round"/>${face(17,24,.8)}`,
card:`<rect x="4" y="9" width="32" height="22" rx="5" fill="#c9bcff"/><rect x="4" y="14" width="32" height="5" fill="${CU}" opacity=".35"/>${face(20,26,1)}`,
bag:`<path d="M9 14h22l-2 21H11z" fill="#ff9ec4"/><path d="M14 14v-3a6 6 0 0112 0v3" fill="none" stroke="${CU}" stroke-width="2" stroke-linecap="round"/>${face(20,25)}`,
bowl:`<path d="M5 18h30a15 15 0 01-30 0z" fill="#b8f0d6"/><path d="M14 13c0-3 3-3 3-6M23 13c0-3 3-3 3-6" fill="none" stroke="${CU}" stroke-width="2" stroke-linecap="round"/>${face(20,24)}`,
ticket:`<path d="M4 12a3 3 0 003-3h26a3 3 0 003 3v16a3 3 0 00-3 3H7a3 3 0 00-3-3z" fill="#ffc48a"/>${face(18,22,.9)}<path d="M29 12v4M29 20v2M29 26v4" stroke="${CU}" stroke-width="1.6" stroke-linecap="round"/>`,
gift:`<rect x="5" y="15" width="30" height="8" rx="3" fill="#ffb3dd"/><rect x="7" y="23" width="26" height="13" rx="3" fill="#e9c7ff"/><path d="M20 15v21" stroke="${CU}" stroke-width="2"/><path d="M20 15c-6-9-12-3-7 0M20 15c6-9 12-3 7 0" fill="none" stroke="${CU}" stroke-width="2" stroke-linecap="round"/>${face(13,30,.6)}`,
heart:`<path d="M20 35S5 26 5 15a8 8 0 0115-4 8 8 0 0115 4c0 11-15 20-15 20z" fill="#ff9ec4"/>${face(20,20)}`,
plane:`<path d="M4 19L36 5 29 34 20 25z" fill="#9fd0ff"/><path d="M20 25l16-20" stroke="${CU}" stroke-width="1.6"/>${face(17,19,.55)}`,
piggy:`<ellipse cx="20" cy="22" rx="15" ry="12" fill="#ffb3d1"/><path d="M10 12l3 5M30 12l-3 5" stroke="${CU}" stroke-width="2" stroke-linecap="round"/><ellipse cx="20" cy="25" rx="5" ry="3.5" fill="#ff8fb8"/><circle cx="18.2" cy="25" r=".9" fill="${CU}"/><circle cx="21.8" cy="25" r=".9" fill="${CU}"/><circle cx="13" cy="19" r="1.4" fill="${CU}" stroke="none"/><circle cx="27" cy="19" r="1.4" fill="${CU}" stroke="none"/><path d="M17 7h6" stroke="${CU}" stroke-width="2.2" stroke-linecap="round"/>`,
star:`<path d="M20 4l5 10.5 11 1.5-8 7.7 2 11.3L20 29.6 10 35l2-11.3L4 16l11-1.5z" fill="#ffe27a"/>${face(20,22,.8)}`,
jar:`<rect x="10" y="4" width="20" height="6" rx="2" fill="#c9bcff"/><path d="M11 10h18v4a5 5 0 012 4v14a4 4 0 01-4 4H13a4 4 0 01-4-4V18a5 5 0 012-4z" fill="#d6ecff"/>${face(20,26)}`
};
const cute=(k)=>FL[k]||`<svg viewBox="0 0 40 40" width="46" height="46" aria-hidden="true" fill="none" stroke="${CU}" stroke-width="2" stroke-linejoin="round">${CUTE[k]||CUTE.star}</svg>`;
const own=o=>`<span class="pill" style="background:${PB[o]};color:${o==='both'?'#6a4fd0':PC[o]}">${esc(nm(o))}</span>`;
const jico=j=>`<span class="ico cute">${cute(j&&CUTE[j.ico]?j.ico:'star')}</span>`;
const monthNav=()=>`<div class="mn"><button data-act="mprev" aria-label="Tháng trước">${I('back')}</button><b>${mLabel(viewYm)}</b><button data-act="mnext" aria-label="Tháng sau">${I('chev')}</button></div>`;
const chips=(k,opts,cur)=>`<div class="chips">${opts.map(o=>`<button type="button" data-act="pick" data-k="${k}" data-v="${esc(o.v)}" aria-pressed="${String(cur)===String(o.v)}">${o.l}</button>`).join('')}</div>`;
const whoOpts=(both)=>[{v:'a',l:esc(nm('a'))},{v:'b',l:esc(nm('b'))}].concat(both?[{v:'both',l:'Chung'}]:[]);

/* ---------- pages ---------- */
function jarCard(j,ym){
  const s=jarState(j,ym),col=ICOCOL[j.ico]||'#3d7cf0';
  let pct=0,bc='idle';
  if(s.cap>0){
    if(s.kind==='fixed'){pct=Math.min(100,Math.max(s.fund,s.spent)/s.cap*100);bc=s.done?'ok':(s.fund>=s.cap?'full':(pct>0?'warn':'idle'))}
    else{pct=Math.min(100,s.spent/s.cap*100);const u=s.spent/s.cap;bc=u>1?'bad':(u>=.8?'warn':(u>0?'ok':'idle'))}
  }
  let pill,pc='';
  if(j.saving&&s.cap>0&&!s.done)pill='Để dành nếu dư';
  else if(s.cap===0){pill='Tháng này không cần trả'}
  else if(s.kind==='fixed'){if(s.done){pill='Đã hoàn thành';pc='ok'}else if(s.st==='full')pill='Đủ tiền, chờ trả';else pill=s.fund>0?'Đang gom':'Chưa bỏ tiền'}
  else if(s.st==='bad'){pill='Lố';pc='bad'}
  else pill=s.spent>0?'Đang xài':(s.fund>0?'Đã bỏ tiền':'Chưa bỏ tiền');
  const r=s.kind==='fixed'?(s.done?`Đã trả <b>${fm(s.spent)}</b>`:`Còn thiếu <b>${fm(Math.max(0,s.cap-s.fund))}</b>`):`Đã chi <b>${fm(s.spent)}</b> · còn <b class="${s.cap-s.spent<0?'badc':''}">${fm(s.cap-s.spent)}</b>`;
  const so=j.id==='tk'?shopeeOver(ym):0;
  const tkNote=so>0?`<div class="note" style="background:var(--warnbg);color:#8a5a00"><span>Hóa đơn Shopee tháng này vượt định mức ${fm(so)}. Nên chừa ${fm(so)} cho phần lố, để dành thật khoảng <b>${fm(Math.max(0,s.cap-so))}</b>.</span></div>`:'';
  const note=tkNote||(s.st==='bad'?`<div class="note"><span>Đã chi lố hạn mức ${fm(s.spent-s.cap)}</span><button class="link" data-act="xfer" data-id="${j.id}">Chuyển hạn mức</button></div>`:'');
  const btns=s.cap===0?`<button class="btn sm" data-act="jar" data-id="${j.id}">Đặt hạn mức</button>`:s.kind==='fixed'
    ?`<button class="btn sm" data-act="fund" data-id="${j.id}">Bỏ tiền vào</button>${s.done&&doneOf(j.id,ym)?`<button class="btn sm danger" data-act="undone" data-id="${j.id}">Hoàn tác</button>`:(s.done?'':`<button class="btn pri sm" data-act="done" data-id="${j.id}">Đã hoàn thành</button>`)}`
    :`<button class="btn sm" data-act="fund" data-id="${j.id}">Bỏ tiền vào</button><button class="btn pri sm" data-act="addtxjar" data-id="${j.id}">Ghi khoản chi</button>`;
  return`<div class="card jar ${bc}">
  <button class="jmain" data-act="jar" data-id="${j.id}" aria-label="Mở hũ ${esc(j.name)}">
    <div class="jtop"><div style="display:flex;gap:10px;align-items:center">${jico(j)}<div><div class="jname">${jnm(j)}</div>${own(j.owner)}</div></div><span class="pill ${pc}" style="white-space:nowrap;flex:0 0 auto">${pill}</span></div>
    ${j.dueDay&&s.cap>0&&!s.done?`<div class="muted" style="margin-top:8px">Hạn trả: ngày <b>${j.dueDay}</b> hàng tháng${ym===CUR?' · '+(()=>{const dd=daysBetween(TODAY,dueDate(j,ym));return dd<0?'đã qua '+(-dd)+' ngày':dd===0?'hôm nay':'còn '+dd+' ngày'})():''}</div>`:''}${j.note?`<div class="muted" style="margin-top:4px">Ghi chú: ${esc(j.note)}</div>`:''}
    ${isDiff(j,ym)?`<div class="muted" style="margin-top:8px;color:#8a5a00;background:var(--warnbg);border-radius:10px;padding:5px 10px">Khác mặc định: ${diffTxt(j,ym)}</div>`:''}
    <div class="track"><div class="fill" style="width:${pct}%"></div></div>
    <div class="jfoot"><div class="l">Đã bỏ vào <b>${fm(s.fund)}</b> / ${fm(s.cap)}</div><div class="r">${r}</div></div>
  </button>${note}<div class="acts" style="margin-top:10px">${btns}</div></div>`;
}
function needCard(ym){
  const M=monthSum(ym),need=M.need,got=M.inc,left=Math.max(0,need-got),pct=need>0?Math.min(100,got/need*100):0,extra=Math.max(0,got-need);
  return`<div class="card"><div class="muted">Cần thu ${mLabel(ym).toLowerCase()} (theo định mức)</div>
   <button class="jmain" data-act="needlist" aria-label="Xem từng khoản cộng lại"><div class="bigv" style="font-size:28px">${fm(got)} <span style="color:var(--muted);font-weight:700;font-size:18px">/ ${fm(need)}</span></div></button>
   <div class="bigbar"><i style="width:${pct}%"></i></div>
   <div class="pr"><span>${left>0?'Còn cần thu':'Đã thu đủ định mức'}</span><b class="${left>0?'':'good'}">${left>0?fm(left):'✓'}</b></div>
   <button class="link" data-act="needlist" style="margin-top:6px">Xem từng khoản cộng lại</button>
   <div class="three"><div>Tổng tiền hiện có<b class="${M.cash<0?'badc':''}">${fm(M.cash)}</b></div><div>Đã trả<b>${fm(M.paid)}</b></div><div>Còn phải trả<b>${fm(M.remain)}</b></div></div>
   <div class="pr" style="margin-top:10px"><span>Chưa chia vào hũ nào</span><b>${fm(M.unalloc)}</b></div>
   <div class="pr"><span>Để dành nếu còn dư (không tính vào cần thu)</span><b>${extra>0?'đã dư '+fm(extra)+' · ':''}dự kiến ${fm(M.save)}</b></div></div>`;
}
function payCard(ym){
  const M=monthSum(ym),over=sum(D().jars.filter(j=>!j.saving),j=>Math.max(0,jarState(j,ym).spent-jarState(j,ym).cap));
  return`<div class="card"><h2>Trả thật và dự đoán còn dư</h2>
   <div class="pr" style="margin-top:8px"><span>Đã trả thật đến giờ</span><b>${fm(M.paid)}</b></div>
   <div class="pr"><span>Còn phải trả (đúng định mức)</span><b>${fm(M.remain)}</b></div>
   ${over>0?`<div class="pr"><span>Đã chi lố định mức</span><b class="badc">${fm(over)}</b></div>`:''}
   <div class="pr"><span>Dự đoán tổng phải trả cả tháng</span><b>${fm(M.pred)}</b></div>
   <div class="pr"><span>Thu ${M.inc>=expInc()?'thật':'dự kiến'}</span><b>${fm(M.exp)}</b></div>
   <div class="hint ${M.left>=0?'ok':'warn'}" style="margin-top:10px">Dự đoán cuối tháng còn dư <b>${fm(M.left)}</b> (tính từ thu ${M.inc>=expInc()?'thật':'dự kiến'} trừ tổng phải trả). Phần dư này là tiền để dành nếu mọi thứ đúng như dự kiến.</div>
   <div class="pr" style="margin-top:8px"><span>Nếu trả hết ngay, theo tiền đã nhận</span><b class="${M.cashAfter<0?'badc':'good'}">${fm(M.cashAfter)}</b></div>
   <div class="muted" style="margin-top:6px">Dòng cuối âm nghĩa là tiền đã nhận chưa đủ trả hết, cần thu thêm ${fm(Math.max(0,-M.cashAfter))}.</div></div>`;
}
function topCard(ym){
  const M=monthSum(ym);
  return`<div class="card"><div class="muted">Tổng tiền hiện có</div><div class="bigv ${M.cash<0?'badc':''}">${fm(M.cash)}</div>
   <div class="three" style="grid-template-columns:1fr 1fr"><div>Phải chi trả ${mLabel(ym).toLowerCase()}<b>${fm(M.pred)}</b></div><div>Túi còn bao nhiêu (dự đoán)<b class="${M.left>=0?'good':'badc'}">${fm(M.left)}</b></div></div>
   <button class="link" data-act="needlist" style="margin-top:8px">Xem từng khoản cộng lại</button></div>`;
}
function detailCard(ym){
  const M=monthSum(ym),real=M.inc>=expInc(),need=M.need,pct=need>0?Math.min(100,M.inc/need*100):0;
  return`<div class="card"><h2>Chi tiết ${mLabel(ym).toLowerCase()}</h2>
   <div class="pr" style="margin-top:8px"><span>Đã trả thật</span><b>${fm(M.paid)}</b></div>
   <div class="pr"><span>Tiền đã nhận</span><b>${fm(M.inc)}</b></div>
   <div class="pr"><span>Chưa chia vào hũ nào</span><b>${fm(M.unalloc)}</b></div>
   <div class="pr"><span>Để dành nếu còn dư</span><b>dự kiến ${fm(M.save)}</b></div>
   <div class="muted" style="margin-top:8px">Còn dư = thu ${real?'thật':'dự kiến'} ${fm(M.exp)} trừ phải chi trả ${fm(M.pred)}.${M.shExtra>0?' Đã tính phần trả sau thật cao hơn hạn mức là '+fm(M.shExtra)+'.':''}</div>
   ${M.cashAfter<0?`<div class="hint warn" style="margin-top:8px">Nếu trả hết ngay thì còn thiếu ${fm(-M.cashAfter)} vì tiền đã nhận chưa đủ.</div>`:''}</div>`;
}
function heroCard(ym,M){
  const pct=M.need>0?Math.min(100,Math.round(M.paid/M.need*100)):0;
  const ds=D().jars.filter(j=>j.dueDay).map(j=>({j,nd:nextDue(j)})).filter(x=>x.nd).sort((x,y)=>x.nd.localeCompare(y.nd));
  const nx=ds[0],dd=nx?daysBetween(TODAY,nx.nd):null;
  const hr=new Date().getHours();
  return loveCard()+`<div class="hero"><div class="ht"><div class="hs">${hr<11?'Chào buổi sáng':hr<18?'Chào buổi chiều':'Chào buổi tối'}</div><div class="hn">${esc(nm('a'))} và ${esc(nm('b'))}</div>
    <div class="hp"><i style="width:${pct}%"></i></div><div class="hm">${mLabel(ym)}: đã trả ${pct}% kế hoạch</div>
    ${nx?`<div class="hd">${FL.cal}<span>${esc(nx.j.name)} ${dd===0?'hôm nay':'còn '+dd+' ngày'} (ngày ${nx.j.dueDay})</span></div>`:''}</div>
   <div class="hi"><img src="icons/welcome-chick.webp" alt=""></div></div>`;
}
function homeAnalysis(ym){
  const d=D();
  let rows=d.jars.map(j=>({j,v:spentJar(j.id,ym),c:ICOCOL[j.ico]||'#3d7cf0'})).filter(x=>x.v>0),real=true;
  if(!rows.length){real=false;rows=d.jars.filter(j=>!j.saving).map(j=>({j,v:jarCap(j,ym),c:ICOCOL[j.ico]||'#3d7cf0'})).filter(x=>x.v>0)}
  const tot=sum(rows,x=>x.v)||1;let cum=0;
  const seg=rows.map(x=>{const q=x.v/tot*100,e=`<circle cx="21" cy="21" r="15.9155" fill="none" stroke="${x.c}" stroke-width="6" stroke-dasharray="${q} ${100-q}" stroke-dashoffset="${25-cum}"/>`;cum+=q;return e}).join('');
  const top=rows.slice().sort((a,b)=>b.v-a.v).slice(0,3);
  const ms=MONTHS27,plan=ms.map(m=>sum(d.jars.filter(j=>!j.saving),j=>jarCap(j,m))),out=ms.map(m=>sum(allTx(m).filter(t=>t.type==='out'),t=>t.amount));
  const mx=Math.max(1,...plan,...out),W=300,H=46,x=i=>4+i*(W-8)/11,y=v=>H-4-(H-8)*v/mx;
  const ln=a=>a.map((v,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(v).toFixed(1)).join(' ');
  return`<button class="card" data-act="go" data-to="phan-tich" style="display:block;width:100%;text-align:left">
   <div class="sec"><h2>Phân tích</h2><span class="muted">Xem chi tiết ›</span></div>
   <div style="display:flex;gap:14px;align-items:center;margin-top:8px">
    <div class="donut" style="flex:0 0 112px;position:relative"><svg viewBox="0 0 42 42" style="width:112px;height:112px;transform:none" aria-hidden="true"><circle cx="21" cy="21" r="15.9155" fill="none" stroke="#f6e7ef" stroke-width="6"/><g>${seg}</g></svg></div>
    <div style="flex:1;min-width:0"><div class="muted">${real?'Đã chi':'Kế hoạch chi'} ${mLabel(ym).toLowerCase()}</div><div class="bigv" style="font-size:20px">${fm(real?sum(rows,x=>x.v):sum(rows,x=>x.v))}</div>
     ${top.map(t=>`<div class="pr" style="gap:6px"><span style="display:flex;align-items:center;gap:6px;min-width:0"><span class="dotw" style="background:${t.c};margin:0"></span>${esc(t.j.name)}</span><b>${Math.round(t.v/tot*100)}%</b></div>`).join('')}</div></div>
   <div class="muted" style="margin-top:10px;font-size:12px">Cả năm 2027</div>
   <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto" aria-hidden="true"><path d="${ln(plan)}" fill="none" stroke="#e8648f" stroke-width="2" stroke-dasharray="4 3"/><path d="${ln(out)}" fill="none" stroke="#5aa7f0" stroke-width="2.2" stroke-linecap="round"/></svg></button>`;
}
function groupSum(ym){
  const d=D();
  return GORDER.map(g=>{const ls=d.jars.filter(j=>(JGRP[j.id]||0)===g);if(!ls.length)return'';
    const G=JGRP_OF(g);let cap=0,spent=0,bad=0,done=0;
    ls.forEach(j=>{const st=jarState(j,ym);cap+=st.cap;spent+=st.spent;if(st.st==='bad')bad++;if(st.done)done++});
    const pct=cap>0?Math.min(100,Math.round(spent/cap*100)):0;
    return`<button class="gcard" style="--gc:${G.c}" data-act="go" data-to="hu"><div class="gt"><b>${esc(G.n)}</b><span>${ls.length} hũ</span></div>
     <div class="gtrack"><i style="width:${pct}%"></i></div>
     <div class="gnum"><span>Đã chi <b>${fm(spent)}</b></span><span>Hạn mức <b>${fm(cap)}</b></span></div>
     ${bad?`<div class="gbad">${bad} hũ chi lố</div>`:''}</button>`}).join('')}
function pgHome(){
  const ym=viewYm,d=D(),M=monthSum(ym),jars=d.jars.map(j=>({j,s:jarState(j,ym)}));
  const al=[];
  jars.filter(x=>x.s.st==='bad').forEach(x=>al.push(`<button class="alert" data-act="go" data-to="hu">${FL.cal}<span><b>${esc(x.j.name)}</b> đã chi lố ${fm(x.s.spent-x.s.cap)} so với hạn mức</span></button>`));
  const nb=nextBill();
  if(nb){const st=billSt(nb),nd={gap:nb.amount-(nb.shareB||0)>jarCap(jarOf('spa'),nb.due.slice(0,7))?1:0};
    al.push(`<button class="alert ${nd.gap>0?'':'info'}" data-act="go" data-to="hoa-don">${FL.receipt}<span><b>${esc(nb.name)}</b> ${fm(nb.amount)}, hạn ${dLabel(nb.due)} (${st.t.toLowerCase()}). ${billMsg(nb)}</span></button>`)}
  d.jars.filter(j=>j.dueDay).forEach(j=>{const nd=nextDue(j);if(!nd)return;const dd=daysBetween(TODAY,nd);if(dd<=7)al.push(`<button class="alert warn" data-act="go" data-to="hoa-don">${FL.cal}<span>${esc(j.name)} đến hạn ngày ${j.dueDay} (${dd===0?'hôm nay':'còn '+dd+' ngày'})</span></button>`)});
  const plan=d.settings.incomePlan||[],txs=allTx(ym);
  const recvd=p=>sum(txs.filter(t=>t.type==='in'&&t.planId===p.id),t=>t.amount);
  const pp=['a','b'].map(p=>{const x=person(ym,p);return`<div class="card"><div class="pc"><span class="dotw" style="background:${PC[p]}"></span>${esc(nm(p))}</div>
   <div class="pr"><span>Đã nhận</span><b>${fm(x.inc)}</b></div><div class="pr"><span>Đã chi</span><b>${fm(x.out)}</b></div><div class="pr"><span>Còn</span><b class="${x.left<0?'badc':'good'}">${fm(x.left)}</b></div></div>`}).join('');
  const tight=jars.filter(x=>!x.j.saving&&!x.s.done&&x.s.cap>0).sort((x,y)=>(y.s.cap-y.s.spent)-(x.s.cap-x.s.spent)).slice(0,3);
  return`${monthNav()}
  ${heroCard(ym,M)}
  ${topCard(ym)}
  ${al.length?`<div class="stack">${al.join('')}</div>`:''}
  ${homeAnalysis(ym)}
  ${detailCard(ym)}
  <div class="card"><div class="sec"><h2>Thu dự kiến ${mLabel(ym).toLowerCase()}</h2><span class="muted">${fm(sum(plan,x=>x.amount))} dự kiến</span></div>
   ${plan.map(x=>{const r=recvd(x);return`<div class="it"><span class="ico" style="background:${PB[x.who]};color:${PC[x.who]}">${I('up')}</span><div class="mid"><b>${esc(x.name)}</b><span>${esc(nm(x.who))} · ${r?'Còn đầy rồi ( đã nhận ) '+fm(r):'dự kiến '+fm(x.amount)}</span></div>${r?`<span class="pill ok">Mana 🔋</span>`:`<button class="pill tap" data-act="recv" data-id="${x.id}">Restore Mana🫶🏻</button>`}</div>`}).join('')||'<div class="empty">Chưa có khoản thu dự kiến</div>'}
   <div class="muted" style="margin-top:6px">Bấm "Restore Mana" để ghi tiền đã nhận.</div></div>
  <div class="row2">${pp}</div>
  <div class="sec"><h2>Các hũ theo nhóm</h2><button class="link" data-act="go" data-to="hu">Mở Kho báu</button></div>
  <div class="gsum">${groupSum(ym)}</div>
  <div class="mascot"><img src="icons/mas-${document.body.dataset.season||'mac'}.webp" alt=""><span>Hôm nay cũng cố lên nha ${esc(nm('a'))} và ${esc(nm('b'))} ♡</span></div>`;
}
let jarFilter='all';
function pgJars(){
  const ym=viewYm,d=D(),M=monthSum(ym);
  const list=d.jars.filter(j=>jarFilter==='all'||j.owner===jarFilter);
  return`${monthNav()}
  ${topCard(ym)}
  ${detailCard(ym)}
  <button class="btn block" data-act="go" data-to="ke-hoach">Định mức mặc định và kế hoạch 2027</button>
  ${chips('jf',[{v:'all',l:'Tất cả'},{v:'both',l:'Chung'},{v:'a',l:esc(nm('a'))},{v:'b',l:esc(nm('b'))}],jarFilter)}
  ${list.length?GORDER.map(g=>{const op=!!gOpen()[g];const ls=list.filter(j=>(JGRP[j.id]||0)===g);if(!ls.length)return'';const G=JGRP_OF(g),tot=ls.reduce((a,j)=>a+jarState(j,ym).cap,0);
    return`<section class="gsec${op?'':' shut'}" style="--gc:${G.c}"><button class="gh" data-act="gtoggle" data-g="${g}" aria-expanded="${op}"><b>${esc(G.n)}</b><em>${ls.length} hũ · ${fm(tot)}</em><span>${esc(G.t)}</span><i>${op?'▲':'▼'}</i></button>${op?ls.map(j=>jarCard(j,ym)).join(''):''}</section>`}).join(''):'<div class="card empty">Chưa có hũ nào ở nhóm này</div>'}
  <button class="btn pri block" data-act="newjar">+ Thêm hũ mới</button>`;
}
let txType='all',txWho='all';
function txRow(t){
  const j=t.type==='out'?jarOf(t.jar):null;
  const sub=t.type==='out'?`${esc(j?j.name:'Không hũ')} · ${esc(nm(t.who))}${t.paidBy&&t.paidBy!==t.who&&t.who!=='both'?' · '+esc(nm(t.paidBy))+' trả hộ':(t.who==='both'&&t.paidBy?' · '+esc(nm(t.paidBy))+' trả':'')}`:esc(nm(t.who));
  const ic=t.type==='out'?jico(j):`<span class="ico" style="background:var(--okbg);color:var(--ok)">${I('up')}</span>`;
  return`<button class="it" data-act="tx" data-id="${t.id}">${ic}<div class="mid"><b>${esc(t.note||(t.type==='out'?'Khoản chi':'Khoản thu'))}</b><span>${sub}</span></div><div class="amt ${t.type==='in'?'good':'bad'}">${t.type==='in'?'+':'-'}${fm(t.amount)}</div></button>`;
}
let txQ='',txJar='all',txAllM=false;
const noAcc=x=>String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'d').toLowerCase();
const txSearching=()=>!!(txQ.trim()||txJar!=='all'||txAllM);
function txResultsHtml(){
  const ym=viewYm,sr=txSearching();
  let m=sr?D().txs.slice():allTx(ym);
  m=m.filter(t=>(txType==='all'||t.type===txType)&&(txWho==='all'||t.who===txWho)&&(txJar==='all'||t.jar===txJar));
  const q=noAcc(txQ).trim();
  if(q){const jn=id=>{const j=D().jars.find(x=>x.id===id);return j?j.name:''};
    m=m.filter(t=>noAcc([t.note,jn(t.jar),nm(t.who),t.paidBy?nm(t.paidBy):'',String(t.amount),fm(t.amount),t.date,dLabel(t.date)].join(' ')).includes(q))}
  m.sort((x,y)=>y.date.localeCompare(x.date));
  const days=[...new Set(m.map(t=>t.date))];
  const inc=sum(m.filter(t=>t.type==='in'),t=>t.amount),out=sum(m.filter(t=>t.type==='out'),t=>t.amount);
  const T=sr?{inc,out,left:inc-out}:totals(ym);
  return`<div class="card"><div class="muted" style="margin-bottom:6px">${sr?`Tìm thấy ${m.length} khoản, trong ${txAllM||q||txJar!=='all'?'tất cả các tháng':mLabel(ym).toLowerCase()}`:'Tháng này'}</div>
   <div class="three" style="margin-top:0"><div>Thu<b class="good">${fm(T.inc)}</b></div><div>Chi<b>${fm(T.out)}</b></div><div>${sr?'Chênh':'Còn'}<b class="${T.left<0?'badc':''}">${fm(T.left)}</b></div></div></div>
  <div class="card">${days.length?days.map(d=>{const dt=m.filter(t=>t.date===d);const net=sum(dt,t=>t.type==='in'?t.amount:-t.amount);
    return`<div class="dh"><span>${sr?d.slice(8,10)+'/'+d.slice(5,7)+'/'+d.slice(0,4):dLabel(d)}</span><span>${fm(net)}</span></div>`+dt.map(txRow).join('')}).join(''):`<div class="empty">${sr?'Không tìm thấy khoản nào khớp.':'Chưa có khoản nào. Bấm nút + để ghi.'}</div>`}</div>`;
}
function pgTx(){
  const d=D();
  return`${txSearching()?'':monthNav()}
  <div class="card stack"><div class="srch"><input id="txq" type="search" inputmode="search" enterkeyhint="search" placeholder="Tìm: cà phê, 50k, Pyn, ngày 5..." value="${esc(txQ)}" autocomplete="off">${txQ?'<button type="button" class="link" data-act="txclr">Xóa</button>':''}</div>
   <label class="f">Lọc theo hũ<select id="txjar"><option value="all">Tất cả các hũ</option>${d.jars.map(j=>`<option value="${esc(j.id)}"${txJar===j.id?' selected':''}>${esc(String(j.name).replace(/\s*\(.*$/,''))}</option>`).join('')}</select></label>
   <div class="chips"><button type="button" data-act="txall" aria-pressed="${txAllM}">Tìm cả năm</button></div></div>
  <div class="seg">${[['all','Tất cả'],['out','Chi'],['in','Thu']].map(x=>`<button data-act="pick" data-k="tt" data-v="${x[0]}" aria-pressed="${txType===x[0]}">${x[1]}</button>`).join('')}</div>
  ${chips('tw',[{v:'all',l:'Cả hai'},{v:'a',l:esc(nm('a'))},{v:'b',l:esc(nm('b'))},{v:'both',l:'Chung'}],txWho)}
  <div id="txres" class="stack">${txResultsHtml()}</div>`;
}
let calYm='2027-01';
function pgBills(){
  const bills=[...D().bills].sort((x,y)=>x.due.localeCompare(y.due));
  const un=bills.filter(b=>!b.paid),tot=sum(un,b=>b.amount),nb=nextBill();
  let prep='';
  if(nb){
    const nd={gap:nb.amount-(nb.shareB||0)>jarCap(jarOf('spa'),nb.due.slice(0,7))?1:0};
    prep=`<div class="hint ${nd.gap>0?'warn':'ok'}">Hóa đơn gần nhất ${fm(nb.amount)}, hạn ${dLabel(nb.due)}. ${billMsg(nb)}</div>`;
  }
  const y=+calYm.slice(0,4),mo=+calYm.slice(5,7),lead=(new Date(y,mo-1,1).getDay()+6)%7,n=dim(calYm);
  let cells=['T2','T3','T4','T5','T6','T7','CN'].map(w=>`<div class="wd">${w}</div>`).join('')+'<span></span>'.repeat(lead);
  for(let i=1;i<=n;i++){
    const ds=calYm+'-'+pad(i),bs=bills.filter(b=>b.due===ds),today=ds===TODAY?' today':'';
    const jd=D().jars.filter(j=>j.dueDay&&dueDate(j,calYm)===ds&&jarCap(j,calYm)>0);
    cells+=bs.length?`<button class="${today.trim()}" data-act="bill" data-id="${bs[0].id}" aria-label="Hóa đơn hạn ngày ${i}">${i}<i class="${bs.every(b=>b.paid)?'p':''}"></i></button>`:(jd.length?`<button class="${today.trim()}" data-act="jar" data-id="${jd[0].id}" aria-label="Nhắc trả ${esc(jd[0].name)} ngày ${i}">${i}<i style="background:var(--warn)"></i></button>`:`<span class="d${today}">${i}</span>`);
  }
  return`<div class="card"><div class="muted">Chưa trả</div><div class="bigv">${fm(tot)}</div><div class="muted">${un.length} hóa đơn${nb?' · gần nhất hạn '+dLabel(nb.due):''}</div></div>
  ${prep}
  <div class="card"><div class="sec"><h2>Danh sách</h2><button class="link" data-act="newbill">+ Thêm hóa đơn</button></div>
  ${bills.map(b=>{const st=billSt(b);return`<button class="it" data-act="bill" data-id="${b.id}"><span class="ico" style="background:var(--warnbg);color:#c98600">${I('receipt')}</span><div class="mid"><b>${esc(b.name)}</b><span>Hạn ${dLabel(b.due)}/${b.due.slice(0,4)}</span>${b.shareB?`<span class="bsplit"><i class="bs a"><small>${esc(nm('a'))}</small><b>${fm(b.amount-b.shareB+(b.debtIn||0))}</b>${b.debtIn?`<em>${fm(b.amount-b.shareB)} + ${fm(b.debtIn)} ${esc(nm('b'))} nợ</em>`:''}</i><i class="bs b"><small>${esc(nm('b'))}</small><b>${fm(b.shareB)}</b></i></span>`:''}</div><div class="amt">${fm(b.amount)}<br><span class="pill ${st.c}">${st.t}</span></div></button>`}).join('')||'<div class="empty">Chưa có hóa đơn</div>'}</div>
  <div class="card"><h2>Nhắc trả hằng tháng</h2>
   ${D().jars.filter(j=>j.dueDay).sort((x,y)=>x.dueDay-y.dueDay).map(j=>{const nd=nextDue(j),dd=nd?daysBetween(TODAY,nd):null;return`<button class="it" data-act="jar" data-id="${j.id}">${jico(j)}<div class="mid"><b>${esc(j.name)}</b><span>Ngày ${j.dueDay} hàng tháng${j.note?' · '+esc(j.note):''}</span></div><div class="amt">${nd?(dd===0?'Hôm nay':'Còn '+dd+' ngày'):'-'}<br><span class="muted">${nd?dLabel(nd):''}</span></div></button>`}).join('')||'<div class="empty">Chưa đặt hạn trả nào</div>'}
   <div class="muted" style="margin-top:6px">Chấm vàng trên lịch là ngày nhắc trả. Bấm vào hũ để sửa ngày hoặc ghi chú.</div></div>
  <div class="card"><div class="calhead"><h2>Lịch đến hạn</h2><div class="mn"><button data-act="cprev" aria-label="Tháng trước">${I('back')}</button><b>${mLabel(calYm)}</b><button data-act="cnext" aria-label="Tháng sau">${I('chev')}</button></div></div><div class="cal">${cells}</div>
  <div class="muted" style="margin-top:8px"><span class="dotw" style="background:var(--bad)"></span>chưa trả <span class="dotw" style="background:var(--ok);margin-left:10px"></span>đã trả</div></div>`;
}
function pgMore(){
  const n=netA(),open=vDebts().filter(d=>rem(d)>0).length;
  const t=(to,ic,l,badge)=>`<button class="mtile" data-act="go" data-to="${to}">${badge?`<span class="badge">${badge}</span>`:''}<span class="mi">${FL[ic]}</span><span>${l}</span></button>`;
  return`<div class="mgrid">
   ${t('no','shake','Nợ nhau',open||'')}${t('ke-hoach','cal','Kế hoạch 2027')}${t('tra-no','wings','Trả nợ vay')}
   ${t('muc-tieu','target','Mục tiêu tiết kiệm')}${t('phan-tich','pie','Phân tích')}
   ${t('cai-dat','gear','Cài đặt')}</div>
  <div class="card" style="margin-top:14px"><div class="muted">${Math.abs(n)>=1?esc(nm(n>0?'b':'a'))+' nợ '+esc(nm(n>0?'a':'b'))+' '+fm(Math.abs(n)):'Hai đứa không nợ nhau'}</div></div>`;
}
function pgDebts(){
  const d=D(),n=netA(),open=vDebts().filter(x=>rem(x)>0),done=vDebts().filter(x=>rem(x)<=0);
  const sc=shareCalc(viewYm),sd=d.debts.find(x=>x.ref==='share-'+viewYm),ra=Math.abs(sc.na)>=1;
  const who=sc.na>0?['b','a']:['a','b'];
  return`<div class="card"><div class="muted">Tổng hợp các khoản chưa trả</div>
   <div class="bigv ${Math.abs(n)<1?'good':''}">${Math.abs(n)<1?'Không ai nợ ai':fm(Math.abs(n))}</div>
   ${Math.abs(n)>=1?`<div class="muted"><b style="color:${PC[n>0?'b':'a']}">${esc(nm(n>0?'b':'a'))}</b> nợ <b style="color:${PC[n>0?'a':'b']}">${esc(nm(n>0?'a':'b'))}</b></div>`:''}</div>
  <div class="card"><div class="sec"><h2>Chia tiền chung</h2></div>${monthNav()}
   ${sc.T?`<div class="pr"><span>Tổng chi chung</span><b>${fm(sc.T)}</b></div>
   <div class="pr"><span>${esc(nm('a'))} trả / phần phải chịu</span><b>${fm(sc.pa)} / ${fm(sc.ra*sc.T)}</b></div>
   <div class="pr"><span>${esc(nm('b'))} trả / phần phải chịu</span><b>${fm(sc.pb)} / ${fm((1-sc.ra)*sc.T)}</b></div>
   <div class="hint ${ra?'warn':'ok'}" style="margin-top:10px">${ra?`<b>${esc(nm(who[0]))}</b> chuyển cho <b>${esc(nm(who[1]))}</b> ${fm(Math.abs(sc.na))}`:'Hai đứa đã cân nhau, không ai phải chuyển'}</div>
   ${ra&&!sd?`<button class="btn block" style="margin-top:10px" data-act="shareDebt">Ghi thành khoản nợ</button>`:(sd?'<div class="muted" style="margin-top:8px">Đã ghi thành khoản nợ ở danh sách dưới.</div>':'')}`:'<div class="empty">Tháng này chưa có khoản chi chung</div>'}</div>
  <div class="card"><div class="sec"><h2>Đang nợ</h2><button class="link" data-act="newdebt">+ Ghi nợ</button></div>
   ${open.map(x=>`<button class="it" data-act="debt" data-id="${x.id}"><span class="ico" style="background:${PB[x.from]};color:${PC[x.from]}">${I('swap')}</span><div class="mid"><b>${esc(nm(x.from))} nợ ${esc(nm(x.to))}</b><span>${esc(x.note||'')} · ${dLabel(x.date)}</span></div><div class="amt">${fm(rem(x))}${x.paid?`<br><span class="muted">đã trả ${fm(x.paid)}</span>`:''}</div></button>`).join('')||'<div class="empty">Không có khoản nợ nào</div>'}</div>
  ${done.length?`<div class="card"><h2>Đã trả xong</h2>${done.map(x=>`<button class="it" data-act="debt" data-id="${x.id}"><span class="ico" style="background:var(--okbg);color:var(--ok)">${I('check')}</span><div class="mid"><b>${esc(nm(x.from))} đã trả ${esc(nm(x.to))}</b><span>${esc(x.note||'')}</span></div><div class="amt">${fm(x.amount)}</div></button>`).join('')}</div>`:''}`;
}
function pgGoals(){
  const g=D().goals;
  return`${g.map(x=>{const p=Math.min(100,x.saved/Math.max(1,x.target)*100);
    const months=Math.max(1,(+x.deadline.slice(0,4)-(+CUR.slice(0,4)))*12+(+x.deadline.slice(5,7))-(+CUR.slice(5,7)));
    const need=Math.max(0,x.target-x.saved);
    return`<div class="card"><div class="sec"><h2>${esc(x.name)}</h2><span class="pill ${p>=100?'ok':''}">${Math.round(p)}%</span></div>
    <div class="gtrack"><div class="bigbar"><i style="width:${p}%"></i></div><span class="gchick" style="left:calc(${Math.min(94,Math.max(2,p))}% - 14px)">${FL.chick}</span><span class="gflag">${p>=100?FL.heart:FL.sparkle}</span></div>
    <div class="jfoot" style="margin-top:0"><div class="l"><b>${fm(x.saved)}</b> / ${fm(x.target)}</div><div class="r">Hạn ${dLabel(x.deadline)}/${x.deadline.slice(0,4)}</div></div>
    ${need>0&&x.deadline?`<div class="muted" style="margin-top:6px">Còn thiếu ${fm(need)}, mỗi tháng góp khoảng ${fm(need/months)} để kịp hạn.</div>`:'<div class="muted" style="margin-top:6px">Đã đủ mục tiêu.</div>'}
    <div class="acts" style="margin-top:10px"><button class="btn sm" data-act="goal" data-id="${x.id}">Sửa</button><button class="btn pri sm" data-act="contrib" data-id="${x.id}">Góp thêm</button></div></div>`}).join('')||'<div class="card empty">Chưa có mục tiêu nào</div>'}
  <button class="btn pri block" data-act="newgoal">+ Thêm mục tiêu</button>`;
}
let statMode='month';
function yearChart(){
  const d=D(),ms=MONTHS27;
  const plan=ms.map(m=>sum(d.jars.filter(j=>!j.saving),j=>jarCap(j,m)));
  const out=ms.map(m=>sum(allTx(m).filter(t=>t.type==='out'),t=>t.amount));
  const inc=ms.map(m=>incReal(m));
  const W=340,H=190,L=46,R=10,T=12,B=26,mx=Math.max(1,...plan,...out,...inc)*1.1;
  const x=i=>L+i*(W-L-R)/11,y=v=>T+(H-T-B)*(1-v/mx);
  const line=a=>a.map((v,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(v).toFixed(1)).join(' ');
  const dots=(a,c)=>a.map((v,i)=>v>0?`<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="3.2" fill="#fff" stroke="${c}" stroke-width="2"/>`:'').join('');
  const grid=[0,.25,.5,.75,1].map(f=>{const v=mx/1.1*f,yy=y(v);return`<line x1="${L}" x2="${W-R}" y1="${yy}" y2="${yy}" stroke="#f3e3ec"/><text x="${L-6}" y="${yy+3}" text-anchor="end" font-size="9" fill="#8a82a3">${v>=1e6?Math.round(v/1e6)+'tr':Math.round(v/1000)+'k'}</text>`}).join('');
  const lab=ms.map((m,i)=>`<text x="${x(i)}" y="${H-8}" text-anchor="middle" font-size="9" fill="#8a82a3">T${i+1}</text>`).join('');
  const cur=ms.indexOf(viewYm);
  return`<div class="card"><h2>Biểu đồ đường năm 2027</h2>
   <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Biểu đồ đường thu chi 12 tháng" style="width:100%;height:auto;margin-top:8px">${grid}${cur>=0?`<rect x="${x(cur)-12}" y="${T}" width="24" height="${H-T-B}" fill="#fdeff5" opacity=".8" rx="8"/>`:''}${lab}
    <path d="${line(plan)}" fill="none" stroke="#e8648f" stroke-width="2.4" stroke-dasharray="5 4" stroke-linecap="round"/>
    <path d="${line(out)}" fill="none" stroke="#5aa7f0" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${line(inc)}" fill="none" stroke="#2fb88a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>${dots(out,'#5aa7f0')}${dots(inc,'#2fb88a')}${dots(plan,'#e8648f')}</svg>
   <div class="leg" style="margin-top:6px"><div><span class="dotw" style="background:#e8648f;margin:0"></span>Phải chi trả (kế hoạch)</div><div><span class="dotw" style="background:#5aa7f0;margin:0"></span>Đã chi thật</div><div><span class="dotw" style="background:#2fb88a;margin:0"></span>Đã nhận thật</div></div>
   <div class="muted" style="margin-top:6px">Đường hồng nét đứt là số phải chi trả mỗi tháng theo hạn mức. Hai đường còn lại sẽ lên dần khi bạn ghi thu chi thật.</div></div>
  <div class="card"><h2>Từng tháng trong năm</h2>${ms.map((m,i)=>`<div class="it" style="padding:8px 0"><div class="mid"><b>Tháng ${i+1}</b><span>Chi ${fm(out[i])}</span></div><div class="amt">${fm(plan[i])}<br><span class="muted">kế hoạch</span></div></div>`).join('')}</div>`;
}
function pgStats(){
  const seg=`<div class="seg" style="margin-bottom:12px"><button data-act="statmode" data-v="month" aria-pressed="${statMode==='month'}">Theo tháng</button><button data-act="statmode" data-v="year" aria-pressed="${statMode==='year'}">Cả năm</button><button data-act="statmode" data-v="cmp" aria-pressed="${statMode==='cmp'}">So sánh</button></div>`;
  if(statMode==='cmp')return seg+pgCompare();
  if(statMode==='year')return seg+yearChart();
  return seg+pgStatsMonth();
}

function donutCallout(rows,tot){
  const W=400,cx=200,R=44,SW=24,RO=R+SW/2,LX=86;
  const pt=(a,r)=>[cx+r*Math.sin(a),0+r*-Math.cos(a)];
  let H=220;const L=[],Rt=[];let a0=0;
  const items=rows.map(x=>{const f=x.v/tot,a1=a0+f*2*Math.PI,m=(a0+a1)/2;const o={x,f,a0,a1,m};a0=a1;return o});
  items.forEach(o=>{(Math.sin(o.m)>=0?Rt:L).push(o)});
  const GAP=26;H=Math.max(H,Math.max(L.length,Rt.length)*GAP+24);
  const cy=H/2;
  const place=side=>{
    side.forEach(o=>{o.py=cy-(RO+10)*Math.cos(o.m)});
    side.sort((a,b)=>a.py-b.py);
    side.forEach((o,i)=>{o.ly=Math.max(14+i*0,o.py);if(i>0)o.ly=Math.max(o.ly,side[i-1].ly+GAP)});
    const over=(side.length?side[side.length-1].ly:0)-(H-14);
    if(over>0)for(let i=side.length-1;i>=0;i--){side[i].ly=Math.min(side[i].ly,H-14-(side.length-1-i)*GAP)}
  };
  place(L);place(Rt);
  const short=n=>n.length>18?n.slice(0,17)+'…':n;
  let ring='',lines='',txt='';
  items.forEach(o=>{
    const full=o.f>0.9995;
    if(full)ring+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${o.x.c}" stroke-width="${SW}"/>`;
    else{
      const g=o.f>0.03?0.012:0,b=o.a0+g,e=o.a1-g,[x0,y0]=pt(b,R),[x1,y1]=pt(e,R);
      ring+=`<path d="M${x0.toFixed(2)} ${(cy+y0).toFixed(2)}A${R} ${R} 0 ${(e-b)>Math.PI?1:0} 1 ${x1.toFixed(2)} ${(cy+y1).toFixed(2)}" fill="none" stroke="${o.x.c}" stroke-width="${SW}"/>`;
    }
    const right=Math.sin(o.m)>=0,[sx,sy]=pt(o.m,RO+1),[ex,ey]=pt(o.m,RO+10);
    const lx=cx+(right?90:-90);
    const tx=lx+(right?4:-4),an=right?'start':'end';
    lines+=`<path d="M${sx.toFixed(1)} ${(cy+sy).toFixed(1)}L${ex.toFixed(1)} ${(cy+ey).toFixed(1)}L${lx.toFixed(1)} ${o.ly.toFixed(1)}" fill="none" stroke="${o.x.c}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${sx.toFixed(1)}" cy="${(cy+sy).toFixed(1)}" r="1.9" fill="${o.x.c}"/>`;
    txt+=`<text x="${tx.toFixed(1)}" y="${(o.ly-1).toFixed(1)}" text-anchor="${an}" font-size="10" font-weight="800" fill="#4a3f8f">${esc(short(o.x.j.name))}</text><text x="${tx.toFixed(1)}" y="${(o.ly+11).toFixed(1)}" text-anchor="${an}" font-size="9" fill="#6b6590">${Math.round(o.f*100)}% · ${fm(o.x.v)}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:none!important;height:auto;display:block" role="img" aria-label="Biểu đồ vòng chi theo hũ, có ghi chú từng phần">${ring}${lines}${txt}<text x="${cx}" y="${cy-3}" text-anchor="middle" font-size="8.5" fill="#6b6590">Tổng chi</text><text x="${cx}" y="${cy+10}" text-anchor="middle" font-size="9" font-weight="800" fill="#4a3f8f">${fm(tot)}</text></svg>`;
}

function pgCompare(){
  const ym=viewYm,d=D(),i=MONTHS27.indexOf(ym),pv=i>0?MONTHS27[i-1]:(()=>{const y=+ym.slice(0,4),m=+ym.slice(5,7);return m===1?(y-1)+'-12':y+'-'+pad(m-1)})();
  const outOf=k=>sum(allTx(k).filter(t=>t.type==='out'),t=>t.amount),inOf=k=>incReal(k);
  const o1=outOf(ym),o0=outOf(pv),df=o1-o0,pc=o0>0?Math.round(df/o0*100):null;
  const verdict=o0===0&&o1===0?'Chưa có khoản chi nào để so sánh.':o0===0?'Tháng trước chưa ghi khoản chi nào.':df>0?`Tháng này chi <b class="badc">nhiều hơn ${fm(df)}</b> (${pc}%) so với ${mLabel(pv).toLowerCase()}.`:df<0?`Tháng này chi <b class="good">ít hơn ${fm(-df)}</b> (${Math.abs(pc)}%) so với ${mLabel(pv).toLowerCase()}. Giỏi quá!`:'Chi y hệt tháng trước.';
  const rows=d.jars.map(j=>({j,a:spentJar(j.id,ym),b:spentJar(j.id,pv)})).map(x=>({...x,df:x.a-x.b})).filter(x=>x.a||x.b).sort((p,q)=>Math.abs(q.df)-Math.abs(p.df)).slice(0,6);
  const mxr=Math.max(1,...rows.map(x=>Math.max(x.a,x.b)));
  const jr=rows.map(x=>`<div class="cmpr"><div class="cn">${jico(x.j)}<span>${esc(String(x.j.name).replace(/\s*\([^)]*\)/,'').trim())}</span><b class="${x.df>0?'badc':x.df<0?'good':''}">${x.df>0?'▲ ':x.df<0?'▼ ':''}${fm(Math.abs(x.df))}</b></div><div class="cb"><i style="width:${x.a/mxr*100}%" class="n"></i><small>${mLabel(ym).replace('Tháng ','T')}: ${fm(x.a)}</small></div><div class="cb"><i style="width:${x.b/mxr*100}%" class="o"></i><small>${mLabel(pv).replace('Tháng ','T')}: ${fm(x.b)}</small></div></div>`).join('')||'<div class="empty">Chưa có dữ liệu</div>';
  const outs=MONTHS27.map(outOf),ins=MONTHS27.map(inOf),mx=Math.max(1,...outs,...ins);
  const bars=MONTHS27.map((k,n)=>`<div class="mc ${k===ym?'cur':''}"><div class="mcb"><i class="in" style="height:${ins[n]/mx*100}%"></i><i class="out" style="height:${outs[n]/mx*100}%"></i></div><small>${n+1}</small></div>`).join('');
  return`${monthNav()}
  <div class="card"><h2>${mLabel(ym)} so với ${mLabel(pv).toLowerCase()}</h2><div class="three"><div>Chi tháng này<b>${fm(o1)}</b></div><div>Chi tháng trước<b>${fm(o0)}</b></div><div>Chênh<b class="${df>0?'badc':df<0?'good':''}">${df>0?'+':''}${fm(df)}</b></div></div><div class="muted" style="margin-top:8px">${verdict}</div></div>
  <div class="card"><h2>Hũ thay đổi nhiều nhất</h2><div class="cmp">${jr}</div></div>
  <div class="card"><h2>Thu và chi 12 tháng</h2><div class="mchart">${bars}</div><div class="muted" style="margin-top:6px"><span class="lg in"></span> Thu thật &nbsp; <span class="lg out"></span> Chi</div></div>`;
}
function pgStatsMonth(){
  const ym=viewYm,d=D(),m=allTx(ym).filter(t=>t.type==='out');
  const need=sum(d.jars.filter(j=>!j.saving),j=>jarCap(j,ym)),ex=expInc(),df=ex-need;
  const rows=d.jars.map(j=>({j,v:spentJar(j.id,ym),c:ICOCOL[j.ico]||'#3d7cf0'})).filter(x=>x.v>0);
  const other=sum(m.filter(t=>!jarOf(t.jar)),t=>t.amount);
  if(other>0)rows.push({j:{name:'Khác',cap:0},v:other,c:'#9aa7bd'});
  const tot=sum(rows,x=>x.v);let cum=0;
  const seg=rows.map(x=>{const p=x.v/tot*100;const s=`<circle cx="21" cy="21" r="15.9155" fill="none" stroke="${x.c}" stroke-width="6" stroke-dasharray="${p} ${100-p}" stroke-dashoffset="${25-cum}"/>`;cum+=p;return s}).join('');
  const mx=Math.max(1,...['a','b'].map(p=>Math.max(person(ym,p).inc,person(ym,p).out)));
  const byDue={};d.bills.filter(b=>!b.paid).forEach(b=>{const k=b.due.slice(0,7);byDue[k]=(byDue[k]||0)+b.amount});
  const ks=Object.keys(byDue).sort(),bm=Math.max(1,...ks.map(k=>byDue[k]));
  return`${monthNav()}
  <div class="card"><h2>So với thu dự kiến</h2><div class="three"><div>Tổng cần thu<b>${fm(need)}</b></div><div>Thu dự kiến<b>${fm(ex)}</b></div><div>${df>=0?'Dư dự kiến (để dành)':'Thiếu dự kiến'}<b class="${df>=0?'good':'badc'}">${fm(Math.abs(df))}</b></div></div>
   <div class="muted" style="margin-top:8px">Đây là so sánh với số thu dự kiến, không phải tiền đã nhận. Tiền đã thu thật: ${fm(incReal(ym))}.</div></div>
  <div class="card"><h2>Chi theo hũ</h2>${tot?`<div class="donut" style="margin-top:10px;display:block">${donutCallout(rows,tot)}
   <div class="stack" style="margin-top:10px">${rows.slice().sort((a,b)=>b.v-a.v).map(x=>`<div class="it" style="padding:6px 0">${x.j.ico?jico(x.j):'<span class="ico cute"></span>'}<div class="mid"><b>${esc(x.j.name)}</b><span>${Math.round(x.v/tot*100)}%</span></div><div class="amt"><span class="dotw" style="background:${x.c};margin:0 6px 0 0"></span>${fm(x.v)}</div></div>`).join('')}</div></div>`:'<div class="empty">Tháng này chưa có khoản chi</div>'}</div>
  <div class="card"><h2>Hạn mức và thực chi</h2>${d.jars.map(j=>{const s=jarState(j,ym),w=Math.min(100,s.spent/Math.max(s.cap,s.spent,1)*100);
   return`<div class="hbar"><span>${jnm(j)}</span><div class="t"><i style="width:${w}%;background:${s.st==='bad'?'var(--bad)':s.done?'var(--ok)':'var(--accent)'}"></i></div><b class="num" style="font-size:12px">${Math.round(s.cap?s.spent/s.cap*100:0)}%</b></div>`}).join('')}</div>
  <div class="card"><h2>${esc(nm('a'))} và ${esc(nm('b'))}</h2>${['a','b'].map(p=>{const x=person(ym,p);return`<div style="margin-top:10px"><div class="pc"><span class="dotw" style="background:${PC[p]}"></span>${esc(nm(p))}</div>
   <div class="hbar"><span>Thu</span><div class="t"><i style="width:${x.inc/mx*100}%;background:var(--ok)"></i></div><b style="font-size:12px">${fm(x.inc)}</b></div>
   <div class="hbar"><span>Chi</span><div class="t"><i style="width:${x.out/mx*100}%;background:${PC[p]}"></i></div><b style="font-size:12px">${fm(x.out)}</b></div></div>`}).join('')}</div>
  <div class="card"><h2>Giấy báo mất tiền sắp tới</h2>${ks.length?`<div class="bars" style="margin-top:10px">${ks.map(k=>`<div><span class="num">${(byDue[k]/1e6).toFixed(1).replace('.',',')}tr</span><i style="height:${byDue[k]/bm*80}%;background:var(--warn)"></i>T${+k.slice(5)}/${k.slice(2,4)}</div>`).join('')}</div>`:'<div class="empty">Không có hóa đơn chưa trả</div>'}</div>`;
}
function setRow(to,ic,label,sub,badge){return`<button class="srow" data-act="go" data-to="${to}"><span class="si">${FL[ic]}</span><span class="st"><b>${label}</b>${sub?`<small>${sub}</small>`:''}</span>${badge?`<span class="badge2">${badge}</span>`:''}<span class="chev">›</span></button>`}
const UPDATE_NO=73;/* tăng 1 sau mỗi lần cập nhật */
function pgSettings(){
  const n=netA(),open=vDebts().filter(x=>rem(x)>0).length;
  const t=(to,ic,l,badge)=>`<button class="mtile" data-act="go" data-to="${to}">${badge?`<span class="badge">${badge}</span>`:''}<span class="mi">${FL[ic]}</span><span>${l}</span></button>`;
  const sh=x=>`<div class="sech"><span>${x}</span></div>`;
  return`${sh('Cài đặt')}<div class="mgrid">${t('cd-chung','gear2','Cài đặt chung')}${t('cd-giao-dien','palette','Giao diện')}${t('cd-dong-bo','cloud','Đồng bộ Google Sheet')}${t('cd-lap','loop','Khoản lặp hàng tháng')}${t('lich-su','diary','Lịch sử chỉnh sửa')}${t('cd-du-lieu','box','Dữ liệu')}</div>
  ${sh('Tiện ích')}<div class="mgrid">${t('yeu','heart','Ngày yêu nhau')}${t('no','shake','Nợ nhau',open||'')}${t('ke-hoach','cal','Kế hoạch 2027')}${t('tra-no','wings','Trả nợ vay')}${t('muc-tieu','target','Mục tiêu tiết kiệm')}${t('phan-tich','pie','Phân tích')}${t('bao-cao','report','Báo cáo tháng')}${t('ghi-chu','diary','Ghi chú riêng')}</div>
  <div class="muted ctr" style="margin-top:10px;font-size:12px">Cập nhật ${UPDATE_NO}</div>`;
}
function pgSetGeneral(){const d=D();return`<div class="card stack"><h2>Hai người</h2>
   <label class="f">Người thứ nhất<input type="text" data-name="a" value="${esc(d.people.a)}" maxlength="20"></label>
   <label class="f">Người thứ hai<input type="text" data-name="b" value="${esc(d.people.b)}" maxlength="20"></label></div>
  <div class="card stack"><h2>Cách chia tiền chung</h2>
   <div class="seg"><button data-act="split" data-v="half" aria-pressed="${d.settings.split==='half'}">Chia đôi</button><button data-act="split" data-v="income" aria-pressed="${d.settings.split==='income'}">Theo thu nhập</button></div>
   <div class="muted">Ảnh hưởng tới phần chi chung của mỗi người và số tiền cần chuyển cho nhau.</div></div>
  ${titleCard()}`}
function pgSetLook(){return seasonCard()+`<div class="card stack"><h2>Màn mở đầu</h2><div class="muted">Mỗi ngày mở app lần đầu sẽ có màn chào và một từ tiếng Anh.</div><button class="btn" data-act="splashnow">Xem lại màn mở đầu</button></div>`}
function pgSetSync(){return sheetCard()}
function pgSetData(){return`${pinCard()}${bkCard()}<div class="card stack"><h2>Dữ liệu</h2>
   <button class="btn" data-act="resetcaps">Đặt lại hạn mức theo đề xuất</button>
   <button class="btn" data-act="export">Sao chép dữ liệu (JSON)</button>
   <button class="btn" data-act="import">Nhập dữ liệu (JSON)</button>
   <button class="btn" data-act="resetsample">Nạp lại dữ liệu tháng 12</button>
   <button class="btn danger" data-act="clearall">Xóa hết khoản thu chi, hóa đơn, nợ</button>
   <div class="muted">Dữ liệu lưu trong trang riêng tư này và trên máy bạn.</div></div>`}

let planYm='default';
const expInc=()=>{const l=D().settings.incomePlan;return l&&l.length?sum(l,x=>x.amount):(D().settings.expectInc||23000000)};
function pgPlan(){
  const d=D(),ym=planYm,def=ym==='default';
  const capOf=(j,m)=>m==='default'?j.cap:jarCap(j,m);
  const tot=m=>sum(d.jars.filter(j=>!j.saving),j=>capOf(j,m));
  const sav=m=>sum(d.jars.filter(j=>j.saving),j=>capOf(j,m));
  const diffN=m=>m==='default'?0:d.jars.filter(j=>jarCap(j,m)!==j.cap).length;
  const over=def?[]:d.jars.filter(j=>j.limit&&jarCap(j,ym)>j.limit).map(j=>({j,x:jarCap(j,ym)-j.limit}));
  const exp=expInc();
  return`<div class="chips" style="flex-wrap:nowrap;overflow-x:auto;padding-bottom:4px"><button data-act="pick" data-k="pm" data-v="default" aria-pressed="${def}">Mặc định</button>${MONTHS27.map(m=>`<button data-act="pick" data-k="pm" data-v="${m}" aria-pressed="${m===ym}">T${+m.slice(5)}</button>`).join('')}</div>
  <div class="card"><div class="sec"><h2>${def?'Định mức mặc định':mLabel(ym)}</h2>${def?'':`<span class="pill ${diffN(ym)?'warn':'ok'}">${diffN(ym)?diffN(ym)+' hũ khác mặc định':'Đúng mặc định'}</span>`}</div>
   <div class="muted" style="margin-top:6px">Tổng cần thu ${def?'mỗi tháng theo định mức. Sửa ở đây thì mọi tháng chưa sửa riêng đổi theo.':'trong tháng này'}</div>
   <div class="bigv">${fm(tot(ym))}</div>
   <div class="muted">Để dành nếu còn dư: ${fm(sav(ym))} (không tính vào cần thu)</div>
   ${def?'':`<div class="muted">Định mức mặc định: ${fm(tot('default'))}${tot(ym)!==tot('default')?' · chênh '+(tot(ym)>tot('default')?'+':'')+fm(tot(ym)-tot('default')):''}</div>`}
   ${over.map(o=>`<div class="hint bad" style="margin-top:8px">Hũ ${esc(o.j.name)} đang chừa trả hóa đơn đã có, vượt mức ${fm(o.j.limit)} bạn chốt là ${fm(o.x)}.</div>`).join('')}
   ${def?'':`<div class="acts" style="margin-top:10px"><button class="btn sm" data-act="applyfwd">Áp dụng cho các tháng sau</button></div>`}</div>
  <div class="card"><h2>Hạn mức từng hũ</h2>${d.jars.map(j=>{const c=capOf(j,ym),df=!def&&c!==j.cap;return`<button class="it" data-act="capedit" data-id="${j.id}">${jico(j)}<div class="mid"><b>${esc(j.name)}</b><span>${esc(nm(j.owner))}${df?' · khác mặc định: '+diffTxt(j,ym):''}${j.id==='tk'&&!def&&shopeeOver(ym)>0?' · chừa '+fm(shopeeOver(ym))+' cho Shopee lố':''}</span></div><div class="amt">${fm(c)}</div></button>`}).join('')}</div>
  <div class="card"><div class="sec"><h2>Tiền cập bến dự kiến mỗi tháng</h2><button class="link" data-act="newinc">+ Thêm</button></div>
   ${(d.settings.incomePlan||[]).map(x=>`<button class="it" data-act="inc" data-id="${x.id}"><span class="ico" style="background:${PB[x.who]};color:${PC[x.who]}">${I('up')}</span><div class="mid"><b>${esc(x.name)}</b><span>${esc(nm(x.who))}</span></div><div class="amt good">+${fm(x.amount)}</div></button>`).join('')}
   <div class="pr" style="margin-top:8px"><span>Tổng dự kiến</span><b>${fm(exp)}</b></div>
   <div class="muted" style="margin-top:6px">Chỉ để tham khảo. Số thật nhập khi nhận tiền.</div></div>
  <div class="card"><h2>Cả năm 2027</h2>${MONTHS27.map(m=>{const t=tot(m);return`<button class="hbar" style="width:100%;text-align:left;grid-template-columns:54px 1fr auto" data-act="pick" data-k="pm" data-v="${m}"><span>T${+m.slice(5)}</span><div class="t"><i style="width:${Math.min(100,t/Math.max(1,Math.max(...MONTHS27.map(tot)))*100)}%;background:${diffN(m)?'var(--warn)':'var(--accent)'}"></i></div><b style="font-size:12px">${fm(t)}</b></button>`}).join('')}
   <div class="muted">Thanh vàng là tháng có hũ khác định mức mặc định (hóa đơn trả sau, khoản nợ...).</div></div>`;
}
function loanCard(L){
  const sc=loanSched(L),own=L.owner;
  const opts=[500000,1000000,2000000,3000000].map(pay=>{const x=loanSched({...L,pay});return`<div class="pr"><span>Trả ${fm(pay)}/tháng</span><b>${x.stuck?'không hết nợ':x.months+' tháng · lãi ~'+fm(x.interest)}</b></div>`}).join('');
  return`<div class="card"><div class="sec"><div class="pc" style="margin:0"><span class="dotw" style="background:${PC[own]}"></span>${esc(L.name)}</div><button class="link" data-act="loan" data-id="${L.id}">Sửa</button></div>
   <div class="bigv">${fm(L.balance)}</div>
   <div class="muted">${esc(nm(own))} · trả ${fm(L.pay)}/tháng từ ${mLabel(L.start).toLowerCase()} · lãi ${L.rate}%/năm</div>
   ${(()=>{const i1=L.balance*(L.rate||0)/1200;
     if(sc.stuck)return`<div class="hint bad" style="margin-top:8px">Tiền lãi tháng đầu khoảng <b>${fm(i1)}</b> mà mỗi tháng chỉ trả ${fm(L.pay)}, nên <b>nợ không giảm</b>, còn tăng thêm. Cần trả hơn ${fm(i1)} mỗi tháng.</div>`;
     return`<div class="hint ${i1>L.pay*0.5?'warn':'ok'}" style="margin-top:8px">Tiền lãi tháng đầu khoảng <b>${fm(i1)}</b>, trả ${fm(L.pay)} thì gốc chỉ giảm ${fm(L.pay-i1)}. Hết nợ sau ${sc.months} tháng (${sc.months>=12?Math.floor(sc.months/12)+' năm '+(sc.months%12?sc.months%12+' tháng':''):''}), khoảng ${mLabel(sc.end).toLowerCase()}. Tổng tiền lãi ước tính ${fm(sc.interest)}.</div>`})()}
   ${L.rate>0?`<div style="margin-top:8px">${opts}</div><div class="muted" style="margin-top:6px">Ước tính theo lãi cố định, giả định không quẹt thêm và trả đúng hạn. Lãi thật tùy thẻ, bạn xem sao kê rồi sửa lại.</div>`:''}</div>`;
}
function pgLoans(){
  const L=D().loans||[];
  return`${L.map(loanCard).join('')||'<div class="card empty">Chưa có khoản vay nào</div>'}<button class="btn pri block" data-act="newloan">+ Thêm khoản vay</button>`;
}
const cust=()=>D().custody||{name:'Ghi chú riêng',total:0,hide:true,loans:[]};
const MASK='•••';
function pgCustody(){
  const c=cust(),h=c.hide,un=sum(c.loans.filter(l=>!l.paid),l=>l.amount),inAcc=c.total-un;
  return`<div class="card"><div class="sec"><h2>${esc(c.name)}</h2><span class="pill">Chỉ là ghi chú</span></div>
   <div class="muted" style="margin-top:6px">Tiền ${esc(nm('a'))} giữ giùm Mẹ, ghi lại để nhớ. Không liên quan quỹ hai đứa và không nằm trong bất kỳ tổng nào ở trang khác.</div>
   <div class="three"><div>Tổng tiền của Mẹ<b>${fm(c.total)}</b></div><div>Đang cho mượn<b>${h?MASK:fm(un)}</b></div><div>Trong tài khoản<b class="${!h&&inAcc<0?'badc':''}">${h?MASK:fm(inAcc)}</b></div></div>
   <div class="acts" style="margin-top:10px"><button class="btn sm" data-act="custtotal">Sửa tổng tiền</button><button class="btn sm" data-act="custhide">${h?'Hiện khoản bí mật':'Ẩn khoản bí mật'}</button></div>
   <div class="hint" style="margin-top:10px">Ẩn chỉ là che trên màn hình. Ai mở được trang này đều bấm Hiện được, nên đừng coi đây là khóa.</div></div>
  <div class="card"><div class="sec"><h2>Cho mượn</h2><button class="link" data-act="newcl">+ Thêm</button></div>
   ${c.loans.map(l=>`<button class="it" data-act="cl" data-id="${l.id}"><span class="ico" style="background:${l.paid?'var(--okbg)':'var(--accbg)'};color:${l.paid?'var(--ok)':'var(--accent)'}">${I(l.paid?'check':'users')}</span><div class="mid"><b>${esc(l.name)}</b><span>${l.paid?'Đã trả '+dLabel(l.paidOn||TODAY):'Chưa trả'}${l.note&&!(l.secret&&h)?' · '+esc(l.note):''}</span></div><div class="amt">${l.secret&&h?MASK:fm(l.amount)}</div></button>`).join('')||'<div class="empty">Chưa cho ai mượn</div>'}</div>
  <div class="muted">Tổng tiền của Mẹ gồm cả phần đang cho mượn. Nếu số bạn nhập là số đang nằm trong tài khoản thì bấm Sửa tổng tiền và nhập lại cho đúng.</div>`;
}
/* ---------- router ---------- */
/* ---------- Thẻ đếm ngày yêu nhau (dữ liệu nằm trong S.love, chỉ trên máy và Sheet của bạn) ---------- */
const ZS={mk:['Ma Kết','♑'],bb:['Bảo Bình','♒'],sn:['Song Ngư','♓'],bd:['Bạch Dương','♈'],kn:['Kim Ngưu','♉'],st:['Song Tử','♊'],cg:['Cự Giải','♋'],su:['Sư Tử','♌'],xn:['Xử Nữ','♍'],tb:['Thiên Bình','♎'],ty:['Thiên Yết','♏'],nm:['Nhân Mã','♐']};
const ZOD=[[20,'bb','mk'],[19,'sn','bb'],[21,'bd','sn'],[20,'kn','bd'],[21,'st','kn'],[21,'cg','st'],[23,'su','cg'],[23,'xn','su'],[23,'tb','xn'],[23,'ty','tb'],[22,'nm','ty'],[22,'mk','nm']];
function zodiac(b){const m=/^\d{4}-(\d{2})-(\d{2})/.exec(b||'');if(!m)return null;const z=ZOD[+m[1]-1];if(!z)return null;const k=ZS[+m[2]>=z[0]?z[1]:z[2]];return{n:k[0],s:k[1]}}
const ageOf=b=>{const m=/^(\d{4})-(\d{2})-(\d{2})/.exec(b||'');if(!m)return null;const n=new Date();let a=n.getFullYear()-(+m[1]);if(n.getMonth()+1<+m[2]||(n.getMonth()+1===+m[2]&&n.getDate()<+m[3]))a--;return a>=0&&a<130?a:null};
function loveCalc(start){
  const s=new Date(start+'T00:00:00'),n=new Date(),t=new Date(n.getFullYear(),n.getMonth(),n.getDate());
  if(isNaN(s)||s>t)return{days:0,y:0,m:0,w:0,d:0,future:!isNaN(s)&&s>t};
  const days=Math.round((t-s)/864e5)+1;
  let y=t.getFullYear()-s.getFullYear(),m=t.getMonth()-s.getMonth(),dd=t.getDate()-s.getDate();
  if(dd<0){m--;dd+=new Date(t.getFullYear(),t.getMonth(),0).getDate()}
  if(m<0){y--;m+=12}
  return{days,y,m,w:Math.floor(dd/7),d:dd%7};
}
const LV=()=>{const l=D().love;return l&&l.start?l:null};
const GSVG={f:'<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="8" cy="6" r="3.600"/><path d="M8 9.600V15M5.200 12.600h5.600"/></svg>',m:'<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6.400" cy="9.600" r="3.600"/><path d="M9 7l4.600-4.600M9.600 2.400h4v4"/></svg>'};
const lvTags=p=>{const a=ageOf(p.birth),z=zodiac(p.birth);const g='';const t=[g,a!=null?a+' tuổi':''].filter(Boolean).join(' · ');return(t?`<span class="lt ${p.g==='m'?'lm':'lf'}">${p.g==='m'?GSVG.m:p.g==='f'?GSVG.f:''}${t}</span>`:'')+(z?`<span class="lt lz">${z.n}</span>`:'')};
const lvAv=(p,cls='')=>{const L=D().love||{},who=p&&L.b===p?'b':'a';return`<span class="lav ${cls}">${p&&p.photo?`<img src="${p.photo}" alt="">`:'<i><img src="icons/'+(who==='b'?'melon':'quyt')+'.webp" alt=""></i>'}</span>`};
function loveCard(){
  const l=LV();
  if(!l)return`<button class="lcard lempty" data-act="go" data-to="yeu"><span class="lh pulse">${FL.heart}</span><span><b>Đếm ngày yêu nhau</b><br><small>Bấm để thêm ngày bắt đầu, ảnh và tên hai bạn</small></span></button>`;
  const c=loveCalc(l.start),a=l.a||{},b=l.b||{};
  return`<button class="lcard" data-act="go" data-to="yeu" aria-label="Xem chi tiết ngày yêu nhau">
   <span class="lp">${lvAv(a)}<span class="ln">${esc(a.name||'Bạn A')}</span><span class="ltg">${lvTags(a)}</span></span>
   <span class="lm2"><span class="lh pulse">${FL.heart}</span><b>${c.days.toLocaleString('vi-VN')}</b><small>ngày</small></span>
   <span class="lp">${lvAv(b)}<span class="ln">${esc(b.name||'Bạn B')}</span><span class="ltg">${lvTags(b)}</span></span></button>`;
}
function pgLove(){
  const l=LV();
  if(!l)return`<div class="card stack"><h2>Đếm ngày yêu nhau</h2><div class="muted">Thêm ngày hai bạn bắt đầu yêu, ảnh và tên, app sẽ đếm số ngày, tuần, tháng, năm và nhắc các mốc đẹp.</div><button class="btn pri" data-act="loveedit">Thêm ngay</button></div>`;
  const c=loveCalc(l.start),a=l.a||{},b=l.b||{},ph=(l.photos||[]).slice(0,4);
  const slots=[0,1,2,3].map(i=>ph[i]?`<span class="lsl"><img src="${ph[i]}" alt=""></span>`:`<button class="lsl lslp" data-act="lovepick" data-k="p${i}" aria-label="Thêm ảnh">＋</button>`).join('');
  const nextM=[100,200,300,365,500,600,700,730,800,900,1000,1095,1200,1300,1400,1461,1500,1600,1700,1800,1826,1900,2000,2191,2500,3000,3652,4000,5000].find(x=>x>c.days);
  const ann=(()=>{const s=new Date(l.start+'T00:00:00'),n=new Date(),t=new Date(n.getFullYear(),n.getMonth(),n.getDate());let y=t.getFullYear();let d=new Date(y,s.getMonth(),s.getDate());if(d<t)d=new Date(y+1,s.getMonth(),s.getDate());return{n:d.getFullYear()-s.getFullYear(),left:Math.round((d-t)/864e5)}})();
  const mil=[100,365,500,1000,1500,2000,2500,3000].map(x=>`<span class="ms ${c.days>=x?'on':''}">${c.days>=x?'✓ ':''}${x} ngày</span>`).join('');
  const today=loveToday(),alb=l.album||[];
  return`<div class="lv">
   ${today?`<div class="card lbanner">🎆 ${esc(today)}</div>`:''}
   <div class="lcol"><div class="lgrid">${slots}</div>
    <div class="lcirc"><div class="lmsg">${esc(l.m1||'Yêu nhau được')}</div><div class="lbig">${c.days.toLocaleString('vi-VN')}</div><div class="lmsg">${esc(l.m2||'ngày rồi')}</div></div></div>
   <div class="lpeople"><div class="lpp">${lvAv(a,'big')}<b>${esc(a.name||'Bạn A')}</b><span class="ltg">${lvTags(a)}</span></div><span class="lh pulse">${FL.heart}</span><div class="lpp">${lvAv(b,'big')}<b>${esc(b.name||'Bạn B')}</b><span class="ltg">${lvTags(b)}</span></div></div>
   <div class="lt4"><div><b>${c.y}</b><span>Năm</span></div><div><b>${c.m}</b><span>Tháng</span></div><div><b>${c.w}</b><span>Tuần</span></div><div><b>${c.d}</b><span>Ngày</span></div></div>
   <div class="lrow"><span class="ldate">${l.start.split('-').reverse().join('-')}</span><span class="lclock" id="lvclock">${lvClock()}</span></div>
   <div class="card stack"><h2>Mốc sắp tới</h2>
    ${nextM?`<div class="pr"><span>Ngày thứ ${nextM.toLocaleString('vi-VN')}</span><b>còn ${(nextM-c.days).toLocaleString('vi-VN')} ngày</b></div>`:''}
    <div class="pr"><span>Kỷ niệm ${ann.n} năm</span><b>${ann.left===0?'là hôm nay ❤️':'còn '+ann.left+' ngày'}</b></div>
    <div class="mss">${mil}</div></div>
   <div class="card stack"><h2>Album kỷ niệm</h2><div class="alb">${alb.map((u,i)=>`<span class="ai"><img src="${u}" alt=""><button data-act="albdel" data-i="${i}" aria-label="Xóa ảnh">×</button></span>`).join('')}${alb.length<12?'<button class="ai addp" data-act="lovepick" data-k="alb" aria-label="Thêm ảnh">＋</button>':''}</div><div class="muted">Tối đa 12 ảnh, ảnh được thu nhỏ để lưu trên máy.</div></div>
   <div class="acts"><button class="btn" data-act="fwnow">🎆 Bắn pháo hoa</button><button class="btn pri" data-act="loveedit">Chỉnh sửa</button></div></div>`;
}
const lvClock=()=>{const n=new Date();return pad(n.getHours())+' : '+pad(n.getMinutes())+' : '+pad(n.getSeconds())};
setInterval(()=>{const e=document.getElementById('lvclock');if(e&&!document.hidden)e.textContent=lvClock()},1000);
function lvResize(file,max,q){return new Promise((res,rej)=>{const r=new FileReader();r.onerror=rej;r.onload=()=>{const im=new Image();im.onerror=rej;im.onload=()=>{
  let w=im.width,h=im.height;const k=Math.min(1,max/Math.max(w,h));w=Math.round(w*k);h=Math.round(h*k);
  const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);res(c.toDataURL('image/jpeg',q))};im.src=r.result};r.readAsDataURL(file)})}
function lvPick(k){
  const f=document.createElement('input');f.type='file';f.accept='image/*';
  f.onchange=async()=>{const file=f.files&&f.files[0];if(!file)return;
    try{const isAv=k==='a'||k==='b';const url=await lvResize(file,isAv?220:560,isAv?.85:(k==='alb'?.7:.78));
      mut(s=>{s.love=s.love||{start:'',photos:[]};s.love.photos=s.love.photos||[];
        if(k==='alb'){s.love.album=(s.love.album||[]).concat(url).slice(-12)}else if(isAv){s.love[k]=s.love[k]||{};s.love[k].photo=url}else{s.love.photos[+k.slice(1)]=url}})
    }catch(e){form.err='Chưa đọc được ảnh này, bạn thử ảnh khác nhé.';render()}};
  f.click();
}
function openLoveEdit(){
  const l=D().love||{};
  form={start:l.start||'',m1:l.m1||'',m2:l.m2||'',na:(l.a||{}).name||'',nb:(l.b||{}).name||'',ba:(l.a||{}).birth||'',bb:(l.b||{}).birth||'',ga:(l.a||{}).g||'',gb:(l.b||{}).g||''};
  openSheet('Ngày yêu nhau',loveForm);
}
function loveForm(){
  const l=D().love||{},a=l.a||{},b=l.b||{},ph=l.photos||[];
  const gs=(k)=>`<select data-f="${k}"><option value="" ${!form[k]?'selected':''}>Không ghi</option><option value="f" ${form[k]==='f'?'selected':''}>Nữ ♀</option><option value="m" ${form[k]==='m'?'selected':''}>Nam ♂</option></select>`;
  return`<div class="stack">
   ${inp('start','Ngày bắt đầu yêu','date')}
   <div class="lfr"><div>${lvAv(a)}<button class="btn" data-act="lovepick" data-k="a">Ảnh bạn 1</button></div><div>${lvAv(b)}<button class="btn" data-act="lovepick" data-k="b">Ảnh bạn 2</button></div></div>
   ${inp('na','Tên bạn 1')}${inp('ba','Ngày sinh bạn 1 (để tính tuổi và cung hoàng đạo)','date')}<label class="f">Giới tính bạn 1${gs('ga')}</label>
   ${inp('nb','Tên bạn 2')}${inp('bb','Ngày sinh bạn 2','date')}<label class="f">Giới tính bạn 2${gs('gb')}</label>
   ${inp('m1','Dòng chữ trên số ngày','text','placeholder="Yêu nhau được"')}${inp('m2','Dòng chữ dưới số ngày','text','placeholder="ngày rồi"')}
   <div class="muted">Ảnh ghép: bấm dấu + ở trang Ngày yêu nhau, hoặc chọn ảnh dưới đây.</div>
   <div class="lfr">${[0,1,2,3].map(i=>`<div><span class="lav">${ph[i]?`<img src="${ph[i]}" alt="">`:'<i>＋</i>'}</span><button class="btn" data-act="lovepick" data-k="p${i}">Ảnh ${i+1}</button></div>`).join('')}</div>
   ${errLine()}
   <div class="acts"><button class="btn pri" data-act="lovesave">Lưu</button></div></div>`;
}
const DEF_TITLE='Our little fortune - PQunyt⛅️';
const appTitle=()=>(((D().settings||{}).title)||'').trim()||DEF_TITLE;
/* ---------- Giao diện theo mùa (lưu trên từng máy) ---------- */
const SEASONS={mac:'Mặc định',qp:'Quít x Pyn',aq:'Aqua x Luminous 2027',xuan:'Xuân',he:'Hè',thu:'Thu',dong:'Đông'};
const seasonPref=()=>{try{return localStorage.getItem('olf-season')||'mac'}catch(e){return'mac'}};
const seasonAuto=()=>{const m=new Date().getMonth()+1;return m<=3?'xuan':m<=6?'he':m<=9?'thu':'dong'};
const seasonNow=()=>{const p=seasonPref();return SEASONS[p]?p:seasonAuto()};
const FXN={mac:3,qp:3,aq:2,xuan:1,he:2,thu:1,dong:2};
function applySeason(){
  const s=seasonNow(),p=seasonPref();
  document.body.dataset.season=s;document.documentElement.dataset.season=s;if(typeof sbSkin==='function')sbSkin();document.body.dataset.sak=sakuraSide();
  {const tc={qp:'#7be3bd',mac:'#ffd95a',xuan:'#f8a5c5',he:'#78d2f3',aq:'#4fa3ff',thu:'#fbb76f',dong:'#9fb1f6'}[s],m=document.querySelector('meta[name=theme-color]');if(m&&tc)m.setAttribute('content',tc)}
  let fx=document.getElementById('fx');
  if(p==='off'){if(fx)fx.remove();return}
  if(!fx){fx=document.createElement('div');fx.id='fx';fx.setAttribute('aria-hidden','true');document.body.appendChild(fx)}
  fx.className='';
  const nk=FXN[s]||1;
  let h='';const n=s==='he'?16:s==='xuan'?22:s==='dong'?28:s==='mac'?14:s==='qp'?16:18;
  for(let i=0;i<n;i++){
    const sz=s==='dong'?10+Math.random()*12:s==='he'?10+Math.random()*10:s==='xuan'?16+Math.random()*14:16+Math.random()*12;
    const dur=(s==='he'?9:10)+Math.random()*9,dl=-Math.random()*dur;
    h+=`<i style="left:${(Math.random()*100).toFixed(1)}%;width:${sz.toFixed(0)}px;height:${sz.toFixed(0)}px;background-image:url(icons/fx-${s}-${1+Math.floor(Math.random()*nk)}.webp);animation-duration:${dur.toFixed(1)}s;animation-delay:${dl.toFixed(1)}s;--sx:${(Math.random()*60-30).toFixed(0)}px;--rot:${(120+Math.random()*200).toFixed(0)}deg"></i>`;
  }
  fx.innerHTML=h;
}
const titleCard=()=>`<div class="card stack"><h2>Tên ở đầu trang</h2><div class="muted">Chữ hiện ở đầu trang Tổng quan. Để trống thì dùng chữ mặc định.</div>
  <label class="f">Tên<input type="text" id="sfx" value="${esc(((D().settings||{}).title)||DEF_TITLE)}" maxlength="40" autocomplete="off"></label>
  <button class="btn pri" data-act="savetitle">Lưu</button></div>`;
const sakuraSide=()=>{try{return localStorage.getItem('olf-sakura')==='r'?'r':'l'}catch(e){return'l'}};
const seasonCard=()=>{const p=seasonPref(),cur=seasonNow(),sd=sakuraSide();
  const o=[['mac','Mặc định'],['qp','Quít x Pyn'],['aq','Aqua x Luminous 2027'],['auto','Tự động'],['xuan','Xuân'],['he','Hè'],['thu','Thu'],['dong','Đông'],['off','Tắt hiệu ứng']];
  return`<div class="card stack"><h2>Giao diện theo mùa</h2><div class="muted">${cur==='mac'?'Đang dùng giao diện mặc định (vàng, gà con, dưa hấu, quả quýt).':'Đang là mùa '+SEASONS[cur]+'.'} Tự động: tháng 1 đến 3 là xuân (hoa anh đào rơi), 4 đến 6 là hè, 7 đến 9 là thu, 10 đến 12 là đông. Chọn riêng trên từng máy.</div>
  <div class="chips">${o.map(x=>`<button data-act="season" data-v="${x[0]}" aria-pressed="${p===x[0]}">${x[1]}</button>`).join('')}</div>
  <div class="muted">Cành hoa anh đào nằm ở:</div><div class="chips"><button data-act="sakside" data-v="r" aria-pressed="${sd==='r'}">Góc phải</button><button data-act="sakside" data-v="l" aria-pressed="${sd==='l'}">Góc trái</button></div></div>`};
/* ---------- Thanh cuộn có hình theo mùa ---------- */
const SB={el:null,img:null,drag:null,t:0};
function sbInit(){
  if(SB.el)return;
  const e=document.createElement('div');e.id='sbar';e.setAttribute('aria-hidden','true');e.innerHTML='<img alt="">';document.body.appendChild(e);
  SB.el=e;SB.img=e.firstChild;sbSkin();
  const upd=()=>{
    const de=document.documentElement,max=de.scrollHeight-innerHeight;
    if(max<40){e.classList.remove('on');return}
    const th=e.clientHeight-34,y=(scrollY/max)*th;
    SB.img.style.transform='translateY('+Math.max(0,Math.min(th,y))+'px)';
    e.classList.add('on');e.classList.remove('idle');clearTimeout(SB.t);SB.t=setTimeout(()=>e.classList.add('idle'),1200)};
  SB.upd=upd;
  addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);
  try{new ResizeObserver(upd).observe(document.body)}catch(x){}
  SB.img.addEventListener('pointerdown',ev=>{SB.drag={y:ev.clientY,s:scrollY};SB.img.setPointerCapture(ev.pointerId);SB.img.style.cursor='grabbing'});
  SB.img.addEventListener('pointermove',ev=>{if(!SB.drag)return;const de=document.documentElement,max=de.scrollHeight-innerHeight,th=e.clientHeight-34;scrollTo(0,SB.drag.s+(ev.clientY-SB.drag.y)/th*max)});
  const end=()=>{SB.drag=null;SB.img.style.cursor='grab'};
  SB.img.addEventListener('pointerup',end);SB.img.addEventListener('pointercancel',end);
  upd();
}
function sbSkin(){if(!SB.img)return;SB.img.src='icons/sb-'+(document.body.dataset.season||'mac')+'.webp';if(SB.upd)setTimeout(SB.upd,50)}

applySeason();sbInit();

/* ---------- Khoản lặp hàng tháng ---------- */
const NAME_MAP={'Mẹ Quýt cho tiền nhà':'Mẹ tiếp tế 🍊','Ba Quýt cho':'Ba tài trợ','Mẹ Pyn cho tiền nhà':'Mẹ bơm ngân sách','Ba Pyn cho':'Ba viện trợ','Lương Pyn':'Công sức của Pyn','Quýt đi dạy':'Tiền bán chất xám','Tiền thưởng':'Lộc bất ngờ','Tiền tiết kiệm':'Của để dành','Tiền làm thêm':'Tiền cày cuốc'};
function applyNames(){
  if(!S||S.mig4)return;
  const f=n=>NAME_MAP[String(n||'').trim()]||n;
  ((S.settings||{}).incomePlan||[]).forEach(p=>{p.name=f(p.name)});
  (S.txs||[]).forEach(t=>{if(t.type==='in')t.note=f(t.note)});
  S.mig4=1;save();
}
/* ---------- nhóm hũ + tên mới (Quít chọn 31/12) ---------- */
const JNEW={nha:'Tổ ấm nhỏ 🏠',an:'Nuôi hai cái bụng 🍚',dien:'Giữ Chuỗi ⚡',cc:'Lệ phí làm cư dân 🏢',xang:'Tiếp Nhiên Liệu 🛵',suk:'Hệ Thống Bảo Trì "Body" 🩺',momo:'Trả tự do cho MoMo 🕊️',sac:'Hẹn ngày xa em... 💔',shbm:'Hoàn vốn cho Mẹ 💗',khc:'Phao cứu sinh 🛟',tk:'Tích Tiểu Thành Đại 🐣 (Hũ Không Được Đụng 🔒)',hoc:'Đầu tư chất xám 🧠',sub:'Cuộc Sống Có Bản Quyền 🎟️',hh:'Tinh thần Ngoại giao (Hiếu hỷ & Gia đình) 💌',ngoai:'Đổi Khẩu Vị 🍱 (Đổi Gió Weekend 🌿)',cf:'Trạm sạc tâm hồn 🧋',dl:'Đi đâu cũng được, miễn hai đứa không cự lộn 🧳',qua:'Duy trì Ngoại Giao 🎁',dep:'Update Version ✨',gt:'Bao nhiêu tiền đổi lấy "HAHAHAHA" 😂',spa:'Quýt lại gây án 🛍️',spb:'Pyn cũng không vừa 🛒'};
const JORDER=['nha','an','dien','cc','xang','suk','meo','ngoai','cf','dl','qua','dep','gt','spa','spb','hoc','sub','hh','momo','sac','shbm','khc','tk'];
const GORDER=[1,5,4,2,3,0];
const jnm=j=>{const m=String(j.name||'').match(/^(.*?)\s*\(([^)]+)\)\s*(.*)$/);return m?esc((m[1]+' '+m[3]).trim())+'<small class="jsub">'+esc(m[2])+'</small>':esc(j.name)};
const gOpen=()=>{try{return JSON.parse(localStorage.getItem('olf-gopen')||'{}')}catch(e){return{}}};
const JGRP={meo:1,nha:1,an:1,dien:1,cc:1,xang:1,suk:1,momo:2,sac:2,shbm:2,khc:3,tk:3,hoc:4,sub:4,hh:4,ngoai:5,cf:5,dl:5,qua:5,dep:5,gt:5,spa:5,spb:5};
const JGRP_OF=g=>JGRPS[g]||{n:'Hũ khác',c:'#9aa3b5',t:'Hũ bạn thêm sau'};
const JGRPS=[null,{n:'Thiết yếu',c:'#FF7777',t:'Tổ ấm, ăn uống, điện nước, sức khỏe'},{n:'Nghĩa vụ',c:'#FFB52E',t:'Các khoản phải trả đúng hẹn'},{n:'An toàn',c:'#45C99A',t:'Phao cứu sinh và tiền để dành'},{n:'Phát triển',c:'#4DABF7',t:'Học tập, cuộc sống, tình cảm gia đình'},{n:'Tận hưởng',c:'#B17CF5',t:'Ăn chơi, du lịch, mua sắm, làm đẹp'}];
function applyMig7(){
  if(!S||S.mig7)return;
  if(!S.jars.some(j=>j.id==='meo')){
    const j={id:'meo',name:'Nuôi sen nuôi mèo 🐱',ico:'bowl',owner:'both',cap:0,kind:'spend',saving:false};
    const i=S.jars.findIndex(x=>x.id==='suk');
    if(i>=0)S.jars.splice(i+1,0,j);else S.jars.push(j);
  }
  S.mig7=1;save();
}
function applyMig5(){
  if(!S||S.mig6)return;
  S.jars.forEach(j=>{if(JNEW[j.id])j.name=JNEW[j.id]});
  const rank=j=>{const i=JORDER.indexOf(j.id);return i<0?999:i};
  S.jars=S.jars.map((j,i)=>[j,i]).sort((a,b)=>rank(a[0])-rank(b[0])||a[1]-b[1]).map(x=>x[0]);
  S.mig5=1;S.mig6=1;save();
}
function applyMig(){
  if(!S||S.mig3)return;
  const keep=[['suk','Sức khỏe và thuốc men','heart','both','spend',0],['khc','Quỹ khẩn cấp','piggy','both','fixed',1],['cf','Cafe và trà sữa','bowl','both','spend',0],['dep','Làm đẹp và chăm sóc','star','both','spend',0],['dl','Du lịch và hẹn hò','plane','both','fixed',1],['hoc','Học tập và tiếng Anh','card','a','spend',0],['hh','Hiếu hỷ và gia đình','gift','both','spend',0]];
  keep.forEach(a=>{if(!S.jars.some(j=>j.id===a[0]))S.jars.push({id:a[0],name:a[1],ico:a[2],owner:a[3],cap:0,kind:a[4],saving:!!a[5]})});
  S.jars=S.jars.filter(j=>!(['cn3','sdg'].includes(j.id)&&j.cap===0&&!S.txs.some(t=>t.jar===j.id)));
  S.mig3=1;save();
}
function applyRecur(){
  if(!S||!S.recur||!S.recur.length)return;
  const td=+TODAY.slice(8,10);let ch=false;S.recurSkip=S.recurSkip||[];
  S.recur.forEach(r=>{for(const ym of MONTHS27){
    if(ym<START)continue;if(ym>CUR)break;
    const id='rc-'+r.id+'-'+ym;
    if(S.txs.some(t=>t.id===id)||S.recurSkip.includes(id))continue;
    if(ym===CUR&&r.day>td)continue;
    S.txs.push({id,type:'out',date:ym+'-'+pad(r.day),amount:r.amount,who:r.who,jar:r.jar,paidBy:r.paidBy||(r.who==='both'?'a':r.who),note:r.name+' (lặp hàng tháng)',billId:'',planId:''});ch=true}});
  if(ch)save();
}
const jarPicker=()=>{const js=D().jars,cur=js.find(j=>j.id===form.jar)||js[0];return`<div class="f">Hũ<button type="button" class="pick" data-act="jaropen">${jico(cur)}<span class="pn">${esc(cur.name)}</span><span class="pc">${form._jo?'▴':'▾'}</span></button>${form._jo?`<div class="plist">${js.map(j=>`<button type="button" class="pit ${j.id===cur.id?'on':''}" data-act="jarsel" data-id="${j.id}">${jico(j)}<span>${esc(j.name)}</span>${j.id===cur.id?'<b>✓</b>':''}</button>`).join('')}</div>`:''}</div>`};
function pgSetRecur(){
  const d=D();
  return`<div class="card stack"><h2>Khoản lặp hàng tháng</h2><div class="muted">Tới ngày đã chọn, app tự ghi khoản chi này vào hũ giúp bạn. Dùng cho tiền nhà, điện, gói đăng ký... Bắt đầu từ tháng 1/2027.</div>
  ${(d.recur||[]).map(r=>{const j=d.jars.find(x=>x.id===r.jar);return`<button class="it" data-act="recuredit" data-id="${r.id}">${j?jico(j):''}<div class="mid"><b>${esc(r.name)}</b><div class="muted">Ngày ${r.day} hằng tháng · ${esc(nm(r.who))}</div></div><b>${fm(r.amount)}</b></button>`}).join('')||'<div class="muted ctr">Chưa có khoản nào.</div>'}
  <button class="btn pri" data-act="recuradd">Thêm khoản lặp</button></div>`;
}
function openRecur(id){
  const r=(D().recur||[]).find(x=>x.id===id);
  form=r?{rid:r.id,name:r.name,amount:String(r.amount),day:String(r.day),who:r.who,jar:r.jar,paidBy:r.paidBy||''}:{rid:'',name:'',amount:'',day:'1',who:'both',jar:D().jars[0].id,paidBy:'a'};
  openSheet(r?'Sửa khoản lặp':'Thêm khoản lặp',recurForm);
}
function recurForm(){
  return`<div class="stack">${inp('name','Tên khoản','text','placeholder="Ví dụ: Tiền nhà"')}${moneyInp('amount','Số tiền')}${inp('day','Ngày trong tháng (1 đến 28)','number','min="1" max="28" inputmode="numeric"')}
  <div class="stack"><span class="muted">Của ai</span>${chips('who',whoOpts(true),form.who)}</div>${jarPicker()}
  <div class="stack"><span class="muted">Ai trả tiền</span>${chips('paidBy',whoOpts(false),form.paidBy||'a')}</div>${errLine()}
  <div class="acts">${form.rid?'<button class="btn danger" data-act="recurdel">Xóa</button>':''}<button class="btn pri" data-act="recursave">Lưu</button></div></div>`;
}

/* ---------- Sao lưu hằng tuần trong máy ---------- */
const BK_KEY='olf-bk';
const bkList=()=>{try{return JSON.parse(localStorage.getItem(BK_KEY)||'[]')}catch(e){return[]}};
function bkSnap(force){
  if(!S)return;const l=bkList(),last=l.length?l[0].at:0;
  if(!force&&Date.now()-last<7*864e5)return;
  const json=JSON.stringify(S,(k,v)=>(k==='photos'||k==='album'||k==='photo')?undefined:v);
  l.unshift({at:Date.now(),json});
  try{localStorage.setItem(BK_KEY,JSON.stringify(l.slice(0,4)))}catch(e){try{localStorage.setItem(BK_KEY,JSON.stringify(l.slice(0,2)))}catch(e2){}}
}
const bkDate=t=>{const d=new Date(t);return pad(d.getDate())+'/'+pad(d.getMonth()+1)+'/'+d.getFullYear()+' lúc '+pad(d.getHours())+':'+pad(d.getMinutes())};
const bkCard=()=>{const l=bkList();return`<div class="card stack"><h2>Bản sao lưu trong máy</h2><div class="muted">App tự lưu một bản mỗi tuần (giữ 4 bản gần nhất, không kèm ảnh). Lỡ xóa nhầm thì khôi phục lại ở đây. Chọn riêng trên từng máy.</div>
  ${l.map((b,i)=>`<div class="pr"><span>${bkDate(b.at)}</span><button class="btn" data-act="bkrestore" data-i="${i}">${window._bkc===i?'Bấm lần nữa để khôi phục':'Khôi phục'}</button></div>`).join('')||'<div class="muted ctr">Chưa có bản nào.</div>'}
  <button class="btn" data-act="bknow">Sao lưu ngay</button></div>`};
try{bkSnap(false)}catch(e){}

/* ---------- Pháo hoa và hiệu ứng ---------- */
function burst(x,y,n,cols,big){
  let h='';for(let i=0;i<n;i++){const a=Math.random()*6.283,r=(big?70:40)+Math.random()*(big?90:50);
    h+=`<i class="fwp" style="left:${x}px;top:${y}px;background:${cols[i%cols.length]};--dx:${(Math.cos(a)*r).toFixed(0)}px;--dy:${(Math.sin(a)*r+(big?30:10)).toFixed(0)}px"></i>`}
  const w=document.createElement('div');w.className='fwl';w.innerHTML=h;document.body.appendChild(w);setTimeout(()=>w.remove(),1500);
}
function fireworks(){
  const cols=['#ff7eb3','#ffd95a','#7fd3f3','#b79cff','#7fe3b5','#ffa56b'];
  for(let i=0;i<6;i++)setTimeout(()=>burst(innerWidth*(0.15+Math.random()*0.7),innerHeight*(0.18+Math.random()*0.4),22,cols,true),i*320);
}
function toast(msg){
  let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';document.body.appendChild(t)}
  t.textContent=msg;t.classList.remove('on');void t.offsetWidth;t.classList.add('on');
  clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),1900);
}
function celebrate(msg){
  burst(innerWidth/2,innerHeight-120,16,['#ffd95a','#ff9fc4','#9fd8ff','#b9f0c9'],false);toast(msg);
}
const LV_MILES=[100,200,300,365,500,730,1000,1111,1500,2000,2500,3000,3652,4000,5000];
function loveToday(){
  const l=D().love;if(!l||!l.start)return null;const c=loveCalc(l.start);
  const s=new Date(l.start+'T00:00:00'),n=new Date();
  if(LV_MILES.includes(c.days))return'Hôm nay là ngày thứ '+c.days.toLocaleString('vi-VN')+' của hai bạn';
  if(n.getMonth()===s.getMonth()&&n.getDate()===s.getDate()&&n.getFullYear()>s.getFullYear())return'Hôm nay kỷ niệm '+(n.getFullYear()-s.getFullYear())+' năm yêu nhau';
  return null;
}
function maybeFireworks(){
  const m=loveToday();if(!m)return;
  const k='olf-fw-'+TODAY;try{if(sessionStorage.getItem(k))return;sessionStorage.setItem(k,'1')}catch(e){}
  setTimeout(()=>{fireworks();toast('🎆 '+m)},500);
}

/* ---------- Báo cáo tháng ---------- */
function pgReport(){
  const d=D(),ym=viewYm,m=monthSum(ym),all=d.jars.map(j=>({j,s:jarState(j,ym)}));
  const txN=allTx(ym).length;
  const over=all.filter(x=>!x.j.saving&&x.s.st==='bad');
  const top=all.filter(x=>!x.j.saving&&x.s.spent>0).sort((a,b)=>b.s.spent-a.s.spent).slice(0,3);
  const left=m.inc-m.paid;
  let say='';
  if(!txN)say='Tháng này chưa có khoản nào, mình ghi khoản đầu tiên nhé 🌸';
  else if(over.length)say='Có '+over.length+' hũ chi lố ('+over.map(x=>x.j.name).join(', ')+'). Tháng sau mình bớt một xíu nha 🥺';
  else if(m.inc>0&&left<0)say='Chi nhiều hơn thu một chút rồi, mình cùng cân lại nhé 🐥';
  else say='Giỏi quá, hai đứa chi trong hạn mức! 🎉';
  if(m.save>0&&m.saved>=m.save)say+=' Tiết kiệm đủ chỉ tiêu luôn, đỉnh!';
  return`${monthNav()}
  <div class="card rp"><h2>${mLabel(ym)}</h2>
   <div class="rp3"><div><span>Thu</span><b>${fm(m.inc)}</b></div><div><span>Chi</span><b>${fm(m.paid)}</b></div><div><span>${left>=0?'Còn lại':'Âm'}</span><b class="${left>=0?'good':'badc'}">${fm(Math.abs(left))}</b></div></div>
   <div class="pr"><span>Hạn mức cả tháng</span><b>${fm(m.need)}</b></div>
   <div class="pr"><span>Tiết kiệm</span><b>${fm(m.saved)} / ${fm(m.save)}</b></div></div>
  ${(()=>{const o=allTx(ym).filter(t=>t.type==='out'),tot=sum(o,t=>t.amount),g=sum(o.filter(t=>t.green),t=>t.amount);return`<div class="card stack"><h2>Chi xanh 🌱</h2><div class="pr"><span>Tháng này chi xanh</span><b>${tot?Math.round(g/tot*100):0}% (${fm(g)})</b></div><div class="muted">Gắn nhãn khi ghi khoản. Gợi ý SDG 12 (tiêu dùng có trách nhiệm) và SDG 13 (hành động vì khí hậu).</div></div>`})()}
  <div class="card stack"><h2>Hũ chi nhiều nhất</h2>${top.map(x=>`<div class="it" style="cursor:default">${jico(x.j)}<div class="mid"><b>${esc(x.j.name)}</b><div class="muted">${x.s.cap?Math.round(x.s.spent/x.s.cap*100):0}% hạn mức</div></div><b>${fm(x.s.spent)}</b></div>`).join('')||'<div class="muted ctr">Chưa có khoản chi.</div>'}</div>
  <div class="card stack"><h2>Hũ chi lố</h2>${over.map(x=>`<div class="pr"><span>${esc(x.j.name)}</span><b class="badc">lố ${fm(x.s.spent-x.s.cap)}</b></div>`).join('')||'<div class="muted ctr">Không hũ nào lố 🎉</div>'}</div>
  <div class="card rpsay"><span class="rpi">${FL.chick}</span><div>${esc(say)}</div></div>`;
}

/* ---------- Ghi nhanh một câu ---------- */
function qkParse(t){
  const raw=String(t||'').trim();if(!raw)return null;
  const lw=raw.toLowerCase().replace(/(\d+)\s*(tr|triệu|trieu)\s*(\d)(?!\d)/,(x,a,u,b)=>a+'.'+b+' '+u);
  const m=lw.match(/(\d+(?:[.,]\d+)?)\s*(triệu|trieu|tr|nghìn|nghin|ngàn|ngan|k|đ|d)?(?=\s|$|[^\d])/);
  let amt=0,note=raw;
  if(m){let v=parseFloat(m[1].replace(',','.'));const u=m[2]||'';
    if(/^(tr|triệu|trieu)$/.test(u))v*=1e6;else if(/^(k|nghìn|nghin|ngàn|ngan)$/.test(u))v*=1e3;else if(v<1000)v*=1e3;
    amt=Math.round(v);note=lw.replace(m[0],'').replace(/\s+/g,' ').trim()||raw}
  const low=raw.toLowerCase(),jars=D().jars.filter(j=>!j.saving);
  const rules=[[/xăng|xang|đổ xăng|gửi xe/,'xăng'],[/điện|nước|wifi|internet/,'điện'],[/tiền nhà|thuê nhà|nhà trọ/,'nhà'],[/cuối tuần|nhà hàng|đi chơi|buffet|lẩu|nướng/,'ngoài'],[/quà|sinh nhật/,'quà'],[/phim|game|vé|karaoke/,'giải trí'],[/netflix|spotify|đăng ký|youtube|icloud/,'đăng ký'],[/ăn|cơm|phở|bún|cafe|cà phê|trà sữa|chợ|siêu thị|đồ ăn/,'ăn uống']];
  let jar=jars[0];
  for(const [re,kw] of rules){if(re.test(low)){const f=jars.find(j=>j.name.toLowerCase().includes(kw));if(f){jar=f;break}}}
  return{amt,note,jar};
}
/* ---------- Khóa app bằng mã số ---------- */
const PIN_KEY='olf-pin';
async function pinHash(p){const b=new TextEncoder().encode('olf|'+p);const h=await crypto.subtle.digest('SHA-256',b);return Array.from(new Uint8Array(h)).map(x=>x.toString(16).padStart(2,'0')).join('')}
const pinOn=()=>{try{return!!localStorage.getItem(PIN_KEY)}catch(e){return false}};
let pinHiddenAt=0;
function lockScreen(){
  if(!pinOn()||document.getElementById('lockscr'))return;
  const d=document.createElement('div');d.id='lockscr';
  d.innerHTML=`<div class="lkbox"><div class="lkchick">${FL.chick}</div><h2>Nhập mã số</h2><div class="lkdots"><i></i><i></i><i></i><i></i></div><div class="lkmsg"></div><div class="lkpad">${[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map(k=>k===''?'<span></span>':`<button data-k="${k}">${k}</button>`).join('')}</div></div>`;
  document.body.appendChild(d);let buf='';
  const dots=d.querySelectorAll('.lkdots i'),msg=d.querySelector('.lkmsg');
  d.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;
    if(k==='⌫')buf=buf.slice(0,-1);else if(buf.length<4)buf+=k;
    dots.forEach((x,i)=>x.classList.toggle('on',i<buf.length));
    if(buf.length===4){const ok=(await pinHash(buf))===localStorage.getItem(PIN_KEY);
      if(ok){d.remove()}else{msg.textContent='Sai mã rồi, thử lại nhé';buf='';d.classList.add('shake');setTimeout(()=>{d.classList.remove('shake');dots.forEach(x=>x.classList.remove('on'))},350)}}});
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pinHiddenAt=Date.now();else if(pinOn()&&pinHiddenAt&&Date.now()-pinHiddenAt>30000)lockScreen()});
const pinCard=()=>`<div class="card stack"><h2>Khóa app</h2><div class="muted">Đặt mã 4 số. Mở lại app sau 30 giây sẽ hỏi mã. Mã chỉ lưu trên máy này. Nếu quên mã, xóa icon app và thêm lại, dữ liệu vẫn còn trong Google Sheet.</div>
  ${pinOn()?`<div class="pr"><span>Đang bật</span><button class="btn" data-act="pinoff">Tắt khóa</button></div>`:`<label class="f">Mã mới (4 số)<input type="password" inputmode="numeric" maxlength="4" id="pinnew" placeholder="••••"></label><button class="btn pri" data-act="pinset">Bật khóa</button>`}</div>`;

/* ---------- Màn mở đầu và từ vựng mỗi ngày ---------- */
const WORDS=[["Lời yêu hôm nay", "{a} ơi, tiền có thể hết chứ tình yêu của {b} thì không."], ["Gen Z hôm nay", "Ví tui như tình cũ: nhìn vào là thấy trống rỗng."], ["Quote hôm nay", "Đừng tiết kiệm những gì còn lại sau khi chi tiêu, hãy chi tiêu những gì còn lại sau khi tiết kiệm. (Warren Buffett)"], ["Lời yêu hôm nay", "Giàu hay nghèo cũng được, miễn là cạnh {b}."], ["Gen Z hôm nay", "Tiền đến như gió, tiền đi như bão."], ["Quote hôm nay", "Tiền nhỏ không tích, tiền lớn không về."], ["Lời yêu hôm nay", "Hôm nay {a} đã đủ tốt rồi, tối về {b} ôm một cái."], ["Gen Z hôm nay", "Tui không tiêu tiền, tui chỉ cho tiền đi du lịch dài ngày."], ["Quote hôm nay", "Kiên nhẫn là chìa khóa của người biết giữ tiền."], ["Lời yêu hôm nay", "Ví mỏng cũng không sao, vì có người ôm {a} dày lắm."], ["Gen Z hôm nay", "Cuối tháng là lúc ví hỏi: ê, còn sống không?"], ["Quote hôm nay", "Một chút mỗi ngày, rồi sẽ thành rất nhiều."], ["Lời yêu hôm nay", "Mỗi đồng tiết kiệm hôm nay là một viên gạch cho tổ ấm của hai đứa."], ["Gen Z hôm nay", "Giỏ hàng Shopee của {a}: 99+ món, hy vọng thì còn 1."], ["Quote hôm nay", "Không phải kiếm được bao nhiêu, mà là giữ lại được bao nhiêu."], ["Lời yêu hôm nay", "Yêu {b} là khoản đầu tư lời nhất mà {a} từng làm."], ["Gen Z hôm nay", "Ăn mì tôm cuối tháng cũng là một cách yêu bản thân."], ["Quote hôm nay", "Mục tiêu không có kế hoạch chỉ là mơ ước."], ["Lời yêu hôm nay", "Cuối ngày, nhà là nơi có {a} và {b}."], ["Gen Z hôm nay", "Lương về chưa kịp ấm đã đi nhà người ta."], ["Quote hôm nay", "Chậm mà chắc, giàu cũng sẽ tới."], ["Lời yêu hôm nay", "{b} ơi, mình cùng nhau giàu từ từ nha."], ["Gen Z hôm nay", "Mua đồ giảm giá là tiết kiệm, tui nói vậy đó."], ["Quote hôm nay", "Ngày hôm nay tiết kiệm là món quà cho chính mình của tương lai."], ["Lời yêu hôm nay", "Cảm ơn {a} vì đã chịu cực cùng mình."], ["Gen Z hôm nay", "Không phải {a} tiêu nhiều, do giá cả nó cứ chạy theo mình."], ["Quote hôm nay", "Biết đủ là đủ, biết dư là dư."], ["Lời yêu hôm nay", "Có {b} ở đây, tháng nào cũng là tháng may mắn."], ["Gen Z hôm nay", "Số dư tài khoản: đang ở chế độ máy bay."], ["Quote hôm nay", "Tiền là đầy tớ tốt nhưng là ông chủ tồi."], ["Lời yêu hôm nay", "Tình yêu lớn nhất là cùng nhau lo cho ngày mai."], ["Gen Z hôm nay", "Hũ không được đụng: nhìn thôi, đừng sờ."], ["Quote hôm nay", "Thói quen nhỏ tạo nên kết quả lớn."], ["Lời yêu hôm nay", "Hai đứa góp một ít, thành cả một tương lai."], ["Gen Z hôm nay", "Cà phê sáng là khoản chi bắt buộc để đi làm, ai cấm được."], ["Quote hôm nay", "Đầu tư vào bản thân là khoản đầu tư không bao giờ lỗ."], ["Lời yêu hôm nay", "Hôm nay nhớ uống nước, ăn cơm và nhớ thương {b}."], ["Gen Z hôm nay", "Tiền không mua được hạnh phúc, nhưng mua được trà sữa, mà trà sữa thì gần giống hạnh phúc."], ["Quote hôm nay", "Mỗi lần nói không với món không cần, là một lần nói có với giấc mơ."], ["Lời yêu hôm nay", "Đi đâu cũng được, miễn là về chung một nhà."], ["Gen Z hôm nay", "Pyn muốn mua đồ thì hỏi ví trước, hỏi {a} sau."], ["Quote hôm nay", "Đừng so sánh, hãy so với chính mình của hôm qua."], ["Lời yêu hôm nay", "Nắm tay {b} qua hết mấy cái hóa đơn."], ["Gen Z hôm nay", "Đơn hàng nào cũng là đơn cuối cùng. Cho tới đơn kế tiếp."], ["Quote hôm nay", "Cẩn thận từng đồng nhỏ, đồng lớn sẽ tự lo cho mình."], ["Lời yêu hôm nay", "{a} cười lên là {b} thấy đáng đi làm rồi."], ["Gen Z hôm nay", "Tiết kiệm không khó, khó là nhịn không bấm Mua ngay."], ["Quote hôm nay", "Làm chủ chiếc ví là bước đầu làm chủ cuộc sống."], ["Lời yêu hôm nay", "Mình nghèo cái ví nhưng giàu cái tình nha."], ["Gen Z hôm nay", "Hai đứa hợp nhau ở chỗ: cùng nghèo vào ngày 28."], ["Quote hôm nay", "Đi chậm không sao, miễn là đừng dừng lại."], ["Lời yêu hôm nay", "Hạnh phúc là có người cùng lên kế hoạch chi tiêu với mình."], ["Gen Z hôm nay", "Tháng này nhất định ăn ít thôi. À thôi mai bắt đầu."], ["Quote hôm nay", "Việc hôm nay chớ để ngày mai, tiền hôm nay chớ tiêu hết ngày mai."], ["Lời yêu hôm nay", "Một ngày nữa bên nhau là một ngày lời."], ["Gen Z hôm nay", "Ví mỏng nhưng ý chí dày."], ["Quote hôm nay", "Người khôn ghi sổ, người giàu cũng ghi sổ."], ["Lời yêu hôm nay", "Thương {a} nhiều hơn số dư tài khoản luôn."], ["Gen Z hôm nay", "Xin chào buổi sáng, hôm nay cũng chưa giàu."], ["Quote hôm nay", "Bình tĩnh, mọi hóa đơn rồi cũng sẽ qua."], ["Lời yêu hôm nay", "Quỹ chung của hai đứa, quỹ hạnh phúc mỗi ngày."], ["Gen Z hôm nay", "Giữ chuỗi đi chị, đừng để chuỗi đứt giữa chừng."], ["Lời yêu hôm nay", "Ai rồi cũng cần một người nhắc mình đừng chốt đơn."], ["Gen Z hôm nay", "Ví của chúng ta cần một cái ôm, và một khoản nạp."], ["Lời yêu hôm nay", "{b} là lý do {a} muốn tiết kiệm."], ["Gen Z hôm nay", "Tui đang cố tiết kiệm, nhưng deal sốc lại ghét tui."], ["Lời yêu hôm nay", "Không cần giàu bằng ai, chỉ cần vui bằng hai đứa."], ["Gen Z hôm nay", "Đừng lo, mỗi ngày bình thường cũng đang góp vào kế hoạch lớn."], ["Lời yêu hôm nay", "Có nhau là có tất cả, trừ tiền, cái đó mình đang gom."], ["Gen Z hôm nay", "Nếu tiền biết nói, nó sẽ nói: Chào nhé, em đi đây."], ["Gen Z hôm nay", "Ghi sổ xong mà ví vẫn mỏng, nhưng ít ra mình biết nó mỏng ở đâu."], ["Gen Z hôm nay", "Đã chi lố thì thôi, mai mình tiết kiệm bù nha."], ["Gen Z hôm nay", "Hôm nay tui sẽ ăn cơm nhà. (Chưa chắc.)"], ["Gen Z hôm nay", "Chị đại tài chính của năm: {a}. Em út luôn ủng hộ: {b}."], ["Gen Z hôm nay", "Làm việc chăm chỉ, tiêu tiền có kế hoạch, ngủ đủ giấc, vậy là thắng."]];
function dayNo(){const d=new Date();return Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(d.getFullYear(),0,0))/864e5)}
function showSplash(force){
  try{if(!force&&localStorage.getItem('olf-splash')===TODAY)return}catch(e){}
  if(document.getElementById('splash')||document.getElementById('lockscr'))return;
  const w0=WORDS[dayNo()%WORDS.length],w=[w0[0],w0[1].replace(/\{a\}/g,nm('a')).replace(/\{b\}/g,nm('b'))],hr=new Date().getHours(),g=hr<11?'Chào buổi sáng':hr<18?'Chào buổi chiều':'Chào buổi tối';
  const d=document.createElement('div');d.id='splash';
  d.innerHTML=`<div class="spbox"><div class="spjump"><img class="spchick" src="icons/welcome-chick.webp" alt=""><i class="spshadow"></i></div>
  <div class="spttl">${esc(appTitle())}</div><div class="spgr">${g}, ${esc(nm('a'))} và ${esc(nm('b'))} 🌸</div>
  <div class="spword"><div class="spw">${esc(w[0])}</div><b>${esc(w[1])}</b></div><div class="sptap">Chạm để vào</div></div>`;
  document.body.appendChild(d);
  const go=()=>{d.classList.add('out');setTimeout(()=>d.remove(),450);try{localStorage.setItem('olf-splash',TODAY)}catch(e){}};
  d.addEventListener('click',go);setTimeout(go,7000);
}
const PAGES={'tong-quan':[pgHome,'Our Little'],'hu':[pgJars,'Kho báu hạn mức'],'thu-chi':[pgTx,'Dòng tiền nhà mình'],'hoa-don':[pgBills,'Giấy báo mất tiền'],'them':[pgSettings,'Cài đặt'],'cd-chung':[pgSetGeneral,'Cài đặt chung'],'cd-giao-dien':[pgSetLook,'Giao diện'],'cd-dong-bo':[pgSetSync,'Đồng bộ Google Sheet'],'cd-du-lieu':[pgSetData,'Dữ liệu'],'cd-lap':[pgSetRecur,'Khoản lặp hàng tháng'],'bao-cao':[pgReport,'Báo cáo tháng'],'ghi-chu':[pgCustody,'Ghi chú riêng'],'lich-su':[pgHist,'Lịch sử chỉnh sửa'],'no':[pgDebts,'Nợ nhau'],'muc-tieu':[pgGoals,'Mục tiêu tiết kiệm'],'phan-tich':[pgStats,'Phân tích'],'cai-dat':[pgSettings,'Cài đặt'],'ke-hoach':[pgPlan,'Kế hoạch hạn mức'],'tra-no':[pgLoans,'Trả nợ vay'],'yeu':[pgLove,'Ngày yêu nhau'],};
const SUB=['lich-su','cd-lap','bao-cao','ghi-chu','cd-chung','cd-giao-dien','cd-dong-bo','cd-du-lieu','yeu','no','muc-tieu','phan-tich','ke-hoach','tra-no'];
const TABS=[['tong-quan','chart','Bức tranh'],['hu','jar','Kho báu'],['thu-chi','memo','Dòng tiền'],['hoa-don','receipt','Giấy báo'],['them','gear','Cài đặt']];
const route=()=>{const r=location.hash.slice(1);return PAGES[r]?r:'tong-quan'};
let lastRoute='';
function render(){
  try{applyMig();applyNames();applyMig5();applyMig7();applyRecur()}catch(e){}
  const r=route(),pg=PAGES[r];
  const sub=SUB.includes(r);
  const home=r==='tong-quan',ttl=home?esc(appTitle()):pg[1];
  $('#bar').className='bar'+(home?'':' ctr');
  const cd=(document.body.dataset.season==='thu'?'<img class="garl" src="icons/garland-thu.webp" alt="">':'')+(['he','thu','dong'].includes(document.body.dataset.season)?`<img class="cdeco" src="icons/deco-${document.body.dataset.season}.webp" alt="">`:'');
  $('#bar').innerHTML=cd+(home?`<div><h1>${ttl}</h1><div class="sub">Hôm nay ${dLabel(TODAY)}/${TODAY.slice(0,4)}</div></div>`:`${sub?`<button class="ib bk" data-act="go" data-to="them" aria-label="Quay lại">${I('back')}</button>`:''}<div class="bc"><span class="bs"><img src="icons/fx-${document.body.dataset.season||'mac'}-1.webp" alt=""></span><h1>${ttl}</h1><span class="bs"><img src="icons/fx-${document.body.dataset.season||'mac'}-${FXN[document.body.dataset.season]>1?2:1}.webp" alt=""></span></div>`);
  $('#page').innerHTML=pg[0]()+(home?'':`<div class="scene"><img src="icons/ft-${document.body.dataset.season||'mac'}.webp" alt=""></div>`);
  const tab=(sub||r==='cai-dat')?'them':r;
  $('#tabs').innerHTML=TABS.map(t=>`<button data-act="go" data-to="${t[0]}" ${t[0]===tab?'aria-current="page"':''}><span class="ti">${FL[t[1]]}</span>${t[2]}</button>`).join('');
  const f=$('#fab');f.hidden=!['hu','thu-chi'].includes(r);f.innerHTML=I('plus');
  if(r!==lastRoute){window.scrollTo(0,0);lastRoute=r}
  if(sheetFn)drawSheet(false);
  if(r==='yeu'||r==='tong-quan'){try{maybeFireworks()}catch(e){}}
}

/* ---------- bottom sheet ---------- */
let sheetFn=null,sheetTitle='',form={},live=null;
function openSheet(title,fn,lv){sheetTitle=title;sheetFn=fn;live=lv||null;drawSheet(true);$('#ov').classList.add('open')}
function closeSheet(){sheetFn=null;live=null;$('#ov').classList.remove('open');$('#sheet').innerHTML=''}
function syncForm(){document.querySelectorAll('#sheet [data-f]').forEach(el=>{form[el.dataset.f]=el.value})}
function drawSheet(first){
  if(!sheetFn)return;
  if(!first)syncForm();
  $('#sheet').innerHTML=`<div class="sec"><h2>${sheetTitle}</h2><button class="ib" data-act="close" aria-label="Đóng">${I('x')}</button></div>${sheetFn()}`;
}
const inp=(k,label,type='text',extra='')=>`<label class="f">${label}<input type="${type}" data-f="${k}" value="${esc(form[k]??'')}" ${extra}></label>`;
const moneyInp=(k,label)=>`<label class="f">${label}<input type="text" inputmode="numeric" autocomplete="off" data-f="${k}" value="${esc(form[k]??'')}" placeholder="0"><span id="prev-${k}" style="color:var(--accent);font-weight:600">${num(form[k])?fm(num(form[k])):''}</span></label>`;
const errLine=()=>form.err?`<div class="err">${esc(form.err)}</div>`:'';

/* transaction sheet */
function txHint(){
  if(form.type!=='out'||!form.jar)return'';
  const j=jarOf(form.jar);if(!j)return'';
  const ym=(form.date||TODAY).slice(0,7),amt=num(form.amount);
  const cap0=jarCap(j,ym);
  const prev=form.id?sum(D().txs.filter(t=>t.id===form.id&&t.jar===j.id&&t.date.startsWith(ym)),t=>t.amount):0;
  const spent=spentJar(j.id,ym)-prev,after=spent+amt;
  if(!amt)return`<div class="hint">Hũ ${esc(j.name)} còn ${fm(jarCap(j,ym)-spent)} trong hạn mức ${fm(jarCap(j,ym))}.</div>`;
  if(after>cap0)return`<div class="hint bad">Khoản này làm hũ ${esc(j.name)} lố ${fm(after-cap0)} so với hạn mức.</div>`;
  if(after>=cap0*.9)return`<div class="hint warn">Sau khoản này hũ ${esc(j.name)} chỉ còn ${fm(cap0-after)}.</div>`;
  return`<div class="hint ok">Sau khoản này hũ ${esc(j.name)} còn ${fm(cap0-after)}.</div>`;
}
function txBody(){
  const out=form.type==='out';
  return`<div class="seg"><button data-act="pick" data-k="type" data-v="out" aria-pressed="${out}">Tiền ra đi</button><button data-act="pick" data-k="type" data-v="in" aria-pressed="${!out}">Tiền cập bến</button></div>
  ${moneyInp('amount','Số tiền')}
  <div class="stack"><span class="muted">${out?'Cho ai':'Của ai'}</span>${chips('who',whoOpts(out),form.who)}</div>
  ${out?`<div class="f">Hũ${(()=>{const js=D().jars,cur=js.find(j=>j.id===form.jar)||js[0];return`<button type="button" class="pick" data-act="jaropen">${jico(cur)}<span class="pn">${esc(cur.name)}</span><span class="pc">${form._jo?'▴':'▾'}</span></button>${form._jo?`<div class="plist">${js.map(j=>`<button type="button" class="pit ${j.id===cur.id?'on':''}" data-act="jarsel" data-id="${j.id}">${jico(j)}<span>${esc(j.name)}</span>${j.id===cur.id?'<b>✓</b>':''}</button>`).join('')}</div>`:''}`})()}</div>
  <div class="stack"><span class="muted">Ai trả tiền</span>${chips('paidBy',whoOpts(false),form.paidBy)}</div>
  ${out?`<div class="stack"><span class="muted">Chi xanh 🌱 (xe buýt, đồ cũ, ăn chay, tái chế, hàng bền vững)</span>${chips('green',[{v:'0',l:'Không'},{v:'1',l:'Có, chi xanh 🌱'}],form.green?'1':'0')}</div>`:''}
  <label class="f">Gắn vào hóa đơn trả sau (nếu có)<select data-f="billId"><option value="">Không gắn</option>${D().bills.map(b=>`<option value="${b.id}" ${b.id===form.billId?'selected':''}>${esc(b.name)}</option>`).join('')}</select></label>`:''}
  ${inp('date','Ngày','date')}${inp('note','Ghi chú','text','maxlength="60"')}
  <div id="hint">${txHint()}</div>${errLine()}
  <div class="acts">${form.id?'<button class="btn danger" data-act="deltx">Xóa</button>':''}<button class="btn pri" data-act="savetx">Lưu</button></div>`;
}
function openTx(o){
  const t=o.id?D().txs.find(x=>x.id===o.id):null;
  const pl=o.plan?(D().settings.incomePlan||[]).find(x=>x.id===o.plan):null;
  if(t)form={...t,amount:String(t.amount)};
  else if(pl)form={id:null,type:'in',amount:String(pl.amount),who:pl.who,jar:'',paidBy:'',date:viewYm===CUR?TODAY:viewYm+'-05',note:pl.name,billId:'',planId:pl.id};
  else{const j=o.jar?jarOf(o.jar):null;form={id:null,type:o.type||'out',amount:'',who:j?(j.owner):'a',jar:o.jar||D().jars[0]?.id||'',paidBy:j&&j.owner!=='both'?j.owner:'a',date:viewYm===CUR?TODAY:viewYm+'-01',note:'',billId:''}}
  openSheet(t?'Sửa khoản':'Ghi khoản mới',txBody,()=>{const h=$('#hint');if(h)h.innerHTML=txHint();const p=$('#prev-amount');if(p)p.textContent=num(form.amount)?fm(num(form.amount)):''});
}
function jarBody(){
  const used=form.id?D().txs.some(t=>t.jar===form.id):false;
  const ym=viewYm,list=form.id?allTx(ym).filter(t=>t.jar===form.id).sort((x,y)=>y.date.localeCompare(x.date)):[];
  return`${inp('name','Tên hũ','text','maxlength="24"')}
  <div class="stack"><span class="muted">Của ai</span>${chips('owner',whoOpts(true),form.owner)}</div>
  ${inp('dueDay','Hạn trả mỗi tháng (ngày, để trống nếu không có)','number','min="1" max="31" inputmode="numeric"')}
  ${inp('note','Ghi chú (hiện trên hũ)','text','maxlength="80"')}
  <div class="stack"><span class="muted">Tính vào cần thu?</span>${chips('saving',[{v:'0',l:'Có, khoản phải chi'},{v:'1',l:'Không, để dành nếu còn dư'}],form.saving||'0')}</div>
  <div class="stack"><span class="muted">Kiểu hũ</span>${chips('kind',[{v:'fixed',l:'Trả một lần (nhà, điện...)'},{v:'spend',l:'Xài dần (ăn uống, xăng...)'}],form.kind)}</div>
  ${form.id?`<div class="stack"><span class="muted">Áp dụng hạn mức cho</span>${chips('scope',[{v:'this',l:'Chỉ '+mLabel(viewYm).toLowerCase()},{v:'fwd',l:'Từ tháng này trở đi'},{v:'def',l:'Đặt làm mặc định'}],form.scope)}</div>`:''}
  <label class="f">Hạn mức ${mLabel(viewYm).toLowerCase()}
   <div class="stepper"><button type="button" data-act="capstep" data-d="-100000" aria-label="Giảm 100 nghìn">−</button><input type="text" inputmode="numeric" data-f="cap" value="${esc(form.cap)}"><button type="button" data-act="capstep" data-d="100000" aria-label="Tăng 100 nghìn">+</button></div>
   <span id="prev-cap" style="color:var(--accent);font-weight:600">${fm(num(form.cap))}</span></label>
  <div class="stack"><span class="muted">Biểu tượng</span><div class="chips">${JICONS.map(k=>`<button type="button" data-act="pick" data-k="ico" data-v="${k}" aria-pressed="${form.ico===k}" aria-label="${k}"><span style="color:${ICOCOL[k]}">${I(k)}</span></button>`).join('')}</div></div>
  ${form.id?`<div><div class="muted">Khoản chi ${mLabel(ym).toLowerCase()}</div>${list.map(txRow).join('')||'<div class="muted" style="padding:8px 0">Chưa có khoản nào</div>'}</div>`:''}
  ${errLine()}
  <div class="acts">${form.id?`<button class="btn" data-act="addtxjar" data-id="${form.id}">Ghi khoản chi</button>`:''}${form.id&&!used?'<button class="btn danger" data-act="deljar">Xóa hũ</button>':''}<button class="btn pri" data-act="savejar">Lưu</button></div>
  ${form.id&&used?'<div class="muted">Hũ đã có khoản chi nên không xóa được.</div>':''}`;
}
function openJar(id){
  const j=id?jarOf(id):null;
  form=j?{...j,cap:String(jarCap(j,viewYm)),scope:'this',kind:jarKind(j),saving:j.saving?'1':'0',dueDay:j.dueDay?String(j.dueDay):'',note:j.note||''}:{id:null,name:'',owner:'both',cap:'1000000',ico:'star',scope:'this',kind:'spend',dueDay:'',note:''};
  openSheet(j?'Hũ '+esc(j.name):'Hũ mới',jarBody,()=>{const p=$('#prev-cap');if(p)p.textContent=fm(num(form.cap))});
}
function xferBody(){
  const to=jarOf(form.to),ym=viewYm;
  const c=D().jars.filter(j=>j.id!==form.to&&jarKindM(j,viewYm)==='spend').map(j=>({j,s:jarState(j,ym)})).filter(x=>x.s.left>0);
  if(!c.length)return`<div class="hint warn">Không còn hũ nào dư hạn mức để lấy sang hũ ${esc(to.name)}.</div>`;
  const src=c.find(x=>x.j.id===form.from);
  return`<div class="hint">Lấy bớt hạn mức từ hũ khác sang hũ <b>${esc(to.name)}</b>. Tổng hạn mức không đổi.</div>
  <div class="stack"><span class="muted">Lấy từ hũ</span><div class="chips">${c.map(x=>`<button type="button" data-act="pick" data-k="from" data-v="${x.j.id}" aria-pressed="${form.from===x.j.id}">${esc(x.j.name)} · dư ${fm(x.s.left)}</button>`).join('')}</div></div>
  ${moneyInp('amount','Số tiền chuyển')}
  <div id="hint">${src&&num(form.amount)>src.s.left?`<div class="hint bad">Hũ ${esc(src.j.name)} chỉ còn dư ${fm(src.s.left)}.</div>`:''}</div>${errLine()}
  <div class="acts"><button class="btn pri" data-act="savexfer">Chuyển hạn mức</button></div>`;
}
function openXfer(id){
  const c=D().jars.filter(j=>j.id!==id&&jarKindM(j,viewYm)==='spend').map(j=>({j,s:jarState(j,viewYm)})).filter(x=>x.s.left>0).sort((a,b)=>b.s.left-a.s.left);
  const to=jarState(jarOf(id),viewYm);
  form={to:id,from:c[0]?c[0].j.id:'',amount:c[0]?String(Math.min(-to.left,c[0].s.left)):''};
  openSheet('Chuyển hạn mức',xferBody,()=>{const h=$('#hint');if(h){const s=c.find(x=>x.j.id===form.from);h.innerHTML=s&&num(form.amount)>s.s.left?`<div class="hint bad">Hũ ${esc(s.j.name)} chỉ còn dư ${fm(s.s.left)}.</div>`:''}const p=$('#prev-amount');if(p)p.textContent=num(form.amount)?fm(num(form.amount)):''});
}
function billBody(){
  const b=form.id?D().bills.find(x=>x.id===form.id):null;
  const linked=b?D().txs.filter(t=>t.billId===b.id):[];
  const bShare=b?(b.shareB||sum(linked.filter(t=>t.who!==t.paidBy&&t.who!=='both'),t=>t.amount)):0;
  return`${inp('name','Tên hóa đơn','text','maxlength="40"')}${moneyInp('amount','Tổng số tiền của cả hai')}${moneyInp('shareB','Trong đó là phần của '+nm('b')+' (để trống nếu không có)')}${moneyInp('debtIn',''+nm('b')+' nợ '+nm('a')+' (cộng thêm vào phần của '+nm('a')+')')}${inp('issued','Ngày chốt hóa đơn','date')}${inp('due','Hạn trả muộn nhất','date')}
  ${b?`<div class="hint ${billSt(b).c||''}">${billSt(b).t}${bShare?` · trong đó ${fm(bShare)} là phần của ${esc(nm('b'))}`:''}</div>`:''}${errLine()}
  <div class="acts">${b?'<button class="btn danger" data-act="delbill">Xóa</button>':''}${b?`<button class="btn ${b.paid?'':'pri'}" data-act="paybill">${b.paid?'Bỏ đánh dấu đã trả':'Đánh dấu đã trả'}</button>`:''}<button class="btn ${b?'':'pri'}" data-act="savebill">Lưu</button></div>`;
}
function openBill(id){
  const b=id?D().bills.find(x=>x.id===id):null;
  form=b?{...b,amount:String(b.amount),shareB:b.shareB?String(b.shareB):'',debtIn:b.debtIn?String(b.debtIn):''}:{id:null,name:'',amount:'',shareB:'',debtIn:'',issued:TODAY,due:TODAY};
  openSheet(b?'Hóa đơn':'Hóa đơn mới',billBody,()=>{const p=$('#prev-amount');if(p)p.textContent=num(form.amount)?fm(num(form.amount)):''});
}
function debtBody(){
  const d=form.id?D().debts.find(x=>x.id===form.id):null;
  if(!d)return`<div class="stack"><span class="muted">Ai nợ</span>${chips('from',whoOpts(false),form.from)}</div>${moneyInp('amount','Số tiền')}${inp('note','Ghi chú','text','maxlength="60"')}${errLine()}<div class="acts"><button class="btn pri" data-act="savedebt">Lưu</button></div>`;
  const r=rem(d);
  return`<div class="hint"><b>${esc(nm(d.from))}</b> nợ <b>${esc(nm(d.to))}</b> ${fm(d.amount)} · ${esc(d.note||'')}<br>Đã trả ${fm(d.paid)}, còn ${fm(r)}</div>
  ${d.hist.length?`<div>${d.hist.map(h=>`<div class="pr"><span>${dLabel(h.date)}</span><b>${fm(h.amount)}</b></div>`).join('')}</div>`:''}
  ${r>0?moneyInp('amount','Số tiền vừa trả'):''}${errLine()}
  <div class="acts"><button class="btn danger" data-act="deldebt">Xóa</button>${r>0?'<button class="btn" data-act="repayall">Trả hết</button><button class="btn pri" data-act="repay">Ghi đã trả</button>':''}</div>`;
}
function openDebt(id){
  const d=id?D().debts.find(x=>x.id===id):null;
  form=d?{id:d.id,amount:String(rem(d))}:{id:null,from:'b',amount:'',note:''};
  openSheet(d?'Khoản nợ':'Ghi nợ mới',debtBody,()=>{const p=$('#prev-amount');if(p)p.textContent=num(form.amount)?fm(num(form.amount)):''});
}
function goalBody(){
  return`${inp('name','Tên mục tiêu','text','maxlength="40"')}${moneyInp('target','Số tiền cần có')}${moneyInp('saved','Đã có')}${inp('deadline','Hạn','date')}${errLine()}
  <div class="acts">${form.id?'<button class="btn danger" data-act="delgoal">Xóa</button>':''}<button class="btn pri" data-act="savegoal">Lưu</button></div>`;
}
function openGoal(id){
  const g=id?D().goals.find(x=>x.id===id):null;
  form=g?{...g,target:String(g.target),saved:String(g.saved)}:{id:null,name:'',target:'',saved:'0',deadline:addM(CUR,3)+'-01'};
  openSheet(g?'Sửa mục tiêu':'Mục tiêu mới',goalBody,()=>{['target','saved'].forEach(k=>{const p=$('#prev-'+k);if(p)p.textContent=num(form[k])?fm(num(form[k])):''})});
}
function openLoan(id){
  const L=id?D().loans.find(x=>x.id===id):null;
  form=L?{...L,balance:String(L.balance),pay:String(L.pay),rate:String(L.rate)}:{id:null,name:'',owner:'a',balance:'',pay:'',rate:'0',start:addM(CUR,1)};
  openSheet(L?'Sửa khoản vay':'Khoản vay mới',()=>{
    const x=loanSched({balance:num(form.balance),pay:num(form.pay),rate:Number(String(form.rate).replace(',','.'))||0,start:form.start||addM(CUR,1)});
    return`${inp('name','Tên khoản vay','text','maxlength="30"')}<div class="stack"><span class="muted">Của ai</span>${chips('owner',whoOpts(false),form.owner)}</div>
    ${moneyInp('balance','Số nợ còn lại')}
    <label class="f">Trả mỗi tháng<div class="stepper"><button type="button" data-act="paystep" data-d="-500000" aria-label="Giảm 500 nghìn">−</button><input type="text" inputmode="numeric" data-f="pay" value="${esc(form.pay)}"><button type="button" data-act="paystep" data-d="500000" aria-label="Tăng 500 nghìn">+</button></div><span id="prev-pay" style="color:var(--accent);font-weight:600">${num(form.pay)?fm(num(form.pay)):''}</span></label>
    ${inp('rate','Lãi suất (%/năm)','text','inputmode="decimal"')}${inp('start','Bắt đầu trả từ tháng','month')}
    <div id="hint">${num(form.balance)&&num(form.pay)?(x.stuck?'<div class="hint bad">Mức trả không đủ trả lãi.</div>':`<div class="hint ok">Hết nợ sau ${x.months} tháng, lãi ước tính ${fm(x.interest)}.</div>`):''}</div>${errLine()}
    <div class="acts">${L?'<button class="btn danger" data-act="delloan">Xóa</button>':''}<button class="btn pri" data-act="saveloan">Lưu</button></div>`},
    ()=>{const h=$('#hint');if(h){const x=loanSched({balance:num(form.balance),pay:num(form.pay),rate:Number(String(form.rate).replace(',','.'))||0,start:form.start||addM(CUR,1)});h.innerHTML=num(form.balance)&&num(form.pay)?(x.stuck?'<div class="hint bad">Mức trả không đủ trả lãi.</div>':`<div class="hint ok">Hết nợ sau ${x.months} tháng, lãi ước tính ${fm(x.interest)}.</div>`):''}['balance','pay'].forEach(k=>{const p=$('#prev-'+k);if(p)p.textContent=num(form[k])?fm(num(form[k])):''})});
}
function openInc(id){
  const x=id?D().settings.incomePlan.find(i=>i.id===id):null;
  form=x?{...x,amount:String(x.amount)}:{id:null,name:'',who:'a',amount:''};
  openSheet(x?'Sửa khoản thu dự kiến':'Khoản thu dự kiến mới',()=>`${inp('name','Tên khoản','text','maxlength="40"')}<div class="stack"><span class="muted">Của ai</span>${chips('who',whoOpts(false),form.who)}</div>${moneyInp('amount','Số tiền mỗi tháng')}${errLine()}<div class="acts">${x?'<button class="btn danger" data-act="delinc">Xóa</button>':''}<button class="btn pri" data-act="saveinc">Lưu</button></div>`,()=>{const p=$('#prev-amount');if(p)p.textContent=num(form.amount)?fm(num(form.amount)):''});
}
function openFund(id){
  const j=jarOf(id),s=jarState(j,viewYm);
  form={id,mode:'in',amount:String(Math.max(0,Math.min(s.cap-s.fund,unalloc(viewYm))))};
  openSheet('Bỏ tiền vào '+esc(j.name),()=>`<div class="hint">${mLabel(viewYm)}: cần trả ${fm(s.cap)}, đã bỏ vào ${fm(fundOf(id,viewYm))}. Chưa chia vào hũ nào: <b>${fm(Math.max(0,unalloc(viewYm)))}</b>.</div>
   <div class="seg"><button data-act="pick" data-k="mode" data-v="in" aria-pressed="${form.mode==='in'}">Bỏ vào</button><button data-act="pick" data-k="mode" data-v="out" aria-pressed="${form.mode==='out'}">Lấy ra</button></div>
   ${moneyInp('amount','Số tiền')}${form.mode==='in'?'<button class="btn sm" data-act="fundfill">Bỏ đủ phần còn thiếu</button>':''}${errLine()}
   <div class="muted">Bỏ tiền vào hũ chỉ chia tiền đã nhận, tổng tiền hiện có không đổi.</div>
   <div class="acts"><button class="btn pri" data-act="savefund">Lưu</button></div>`,()=>{const p=$('#prev-amount');if(p)p.textContent=num(form.amount)?fm(num(form.amount)):''});
}
function openDone(id){
  const j=jarOf(id),ym=viewYm,s=jarState(j,ym);
  const outs=sum(monthTx(ym).filter(t=>t.type==='out'&&t.jar===id),t=>t.amount);
  const amt=Math.max(0,s.cap-outs),c=cash(ym);
  form={id,amount:amt,paidBy:j.owner==='both'?'':''};
  openSheet('Hoàn thành '+esc(j.name),()=>`<div class="hint">Đánh dấu đã trả xong <b>${esc(j.name)}</b> ${mLabel(ym).toLowerCase()}. Tổng tiền hiện có sẽ trừ <b>${fm(amt)}</b>, từ ${fm(c)} còn ${fm(c-amt)}.</div>
   ${c-amt<0?`<div class="hint warn">Tiền hiện có chưa đủ, tổng sẽ âm ${fm(amt-c)}. Bạn nhớ ghi khoản thu đã nhận trước.</div>`:''}
   ${s.fund<amt?`<div class="hint">Hũ mới bỏ vào ${fm(s.fund)}, phần còn lại lấy từ tiền chưa chia.</div>`:''}
   ${j.owner==='both'?`<div class="stack"><span class="muted">Ai trả tiền</span>${chips('paidBy',[{v:'',l:'Không rõ'}].concat(whoOpts(false)),form.paidBy)}</div>`:''}
   <div class="acts"><button class="btn" data-act="close">Hủy</button><button class="btn pri" data-act="savedone">Đã hoàn thành</button></div>`);
}
function openCl(id){
  const c=cust(),l=id?c.loans.find(x=>x.id===id):null;
  if(l&&l.secret&&c.hide){form={};openSheet('Khoản bí mật',()=>`<div class="hint">Khoản này đang ẩn trên màn hình. Bấm Hiện để xem hoặc sửa.</div><div class="acts"><button class="btn pri" data-act="custhide">Hiện</button></div>`);return}
  form=l?{...l,amount:String(l.amount),secret:l.secret?'1':'0'}:{id:null,name:'',amount:'',secret:'0',note:''};
  openSheet(l?'Khoản cho mượn':'Cho mượn mới',()=>`${inp('name','Người mượn','text','maxlength="30"')}${moneyInp('amount','Số tiền')}${inp('note','Ghi chú','text','maxlength="60"')}
   <div class="stack"><span class="muted">Hiển thị</span>${chips('secret',[{v:'0',l:'Ghi đúng tên'},{v:'1',l:'Ghi là "Bí mật"'}],form.secret)}</div>${errLine()}
   <div class="acts">${l?'<button class="btn danger" data-act="delcl">Xóa</button>':''}${l?`<button class="btn ${l.paid?'':'pri'}" data-act="paycl">${l.paid?'Bỏ đánh dấu đã trả':'Đã trả, tiền về SHB'}</button>`:''}<button class="btn ${l?'':'pri'}" data-act="savecl">Lưu</button></div>`,()=>{const p=$('#prev-amount');if(p)p.textContent=num(form.amount)?fm(num(form.amount)):''});
}
function confirmSheet(msg,yes){
  form={};
  openSheet('Bạn chắc chứ?',()=>`<div class="hint warn">${msg}</div><div class="acts"><button class="btn" data-act="close">Không</button><button class="btn danger" data-act="yes">Đồng ý</button></div>`);
  A.yes=()=>{yes();closeSheet()};
}

/* ---------- actions ---------- */
const A={
  go:el=>{closeSheet();location.hash=el.dataset.to},
  loveedit:()=>openLoveEdit(),
  lovepick:el=>lvPick(el.dataset.k),
  lovesave:()=>{syncForm();const st=(form.start||'').trim();
    if(!/^\d{4}-\d{2}-\d{2}$/.test(st)){form.err='Bạn chọn ngày bắt đầu yêu nhé.';render();return}
    if(new Date(st+'T00:00:00')>new Date()){form.err='Ngày bắt đầu chưa tới, bạn kiểm tra lại nhé.';render();return}
    mut(s=>{const o=s.love||{photos:[]};s.love={start:st,m1:(form.m1||'').trim(),m2:(form.m2||'').trim(),photos:o.photos||[],
      a:{photo:(o.a||{}).photo,name:(form.na||'').trim(),birth:form.ba||'',g:form.ga||''},b:{photo:(o.b||{}).photo,name:(form.nb||'').trim(),birth:form.bb||'',g:form.gb||''}}});
    closeSheet();render()},
  jaropen:()=>{form._jo=!form._jo;drawSheet(true)},
  jarsel:el=>{form.jar=el.dataset.id;form._jo=false;drawSheet(true)},
  recuradd:()=>openRecur(''),
  recuredit:el=>openRecur(el.dataset.id),
  recursave:()=>{
    syncForm();const amt=num(form.amount),day=Math.min(28,Math.max(1,num(form.day)||1));
    if(!(form.name||'').trim()){form.err='Nhập tên khoản';return drawSheet(true)}
    if(!amt){form.err='Nhập số tiền lớn hơn 0';return drawSheet(true)}
    mut(s=>{s.recur=s.recur||[];const rec={id:form.rid||uid(),name:form.name.trim(),amount:amt,day,who:form.who||'both',jar:form.jar||s.jars[0].id,paidBy:form.paidBy||(form.who==='both'?'a':form.who)};
      const i=s.recur.findIndex(x=>x.id===rec.id);if(i>=0)s.recur[i]=rec;else s.recur.push(rec)});
    closeSheet();
  },
  recurdel:()=>{const id=form.rid;mut(s=>{s.recur=(s.recur||[]).filter(x=>x.id!==id)});closeSheet()},
  bknow:()=>{bkSnap(true);toast('Đã sao lưu 🐥');render()},
  bkrestore:el=>{const i=+el.dataset.i;if(window._bkc!==i){window._bkc=i;return render()}
    const b=bkList()[i];window._bkc=null;if(!b)return;
    try{const o=JSON.parse(b.json),keep=(S&&S.love)||null;if(keep&&!o.love)o.love=keep;else if(keep&&o.love){o.love.photos=keep.photos;o.love.album=keep.album;if(o.love.a&&keep.a)o.love.a.photo=keep.a.photo;if(o.love.b&&keep.b)o.love.b.photo=keep.b.photo}
      S=ensure(o);save();toast('Đã khôi phục 🌸');render()}catch(e){toast('Chưa khôi phục được')}},
  fwnow:()=>fireworks(),
  splashnow:()=>showSplash(true),
  albdel:el=>{const i=+el.dataset.i;mut(s=>{if(s.love&&s.love.album)s.love.album.splice(i,1)})},
  qkgo:()=>{const el=document.getElementById('qkin');const p=qkParse(el&&el.value);if(!p){toast('Gõ một câu, ví dụ: ăn trưa 50k');return}
    openTx({type:'out',jar:p.jar.id});form.amount=p.amt?String(p.amt):'';form.note=p.note;drawSheet(true)},
  pinset:async()=>{const v=(document.getElementById('pinnew')||{}).value||'';if(!/^\d{4}$/.test(v)){toast('Mã gồm đúng 4 số');return}
    localStorage.setItem(PIN_KEY,await pinHash(v));toast('Đã bật khóa 🔒');render()},
  pinoff:()=>{localStorage.removeItem(PIN_KEY);toast('Đã tắt khóa');render()},
  sakside:el=>{try{localStorage.setItem('olf-sakura',el.dataset.v)}catch(e){}applySeason();render()},
  season:el=>{try{localStorage.setItem('olf-season',el.dataset.v)}catch(e){}applySeason();render()},
  savetitle:()=>{const v=($('#sfx').value||'').trim().slice(0,40);mut(s=>{s.settings=s.settings||{};s.settings.title=v===DEF_TITLE?'':v})},
  gtoggle:el=>{const o=gOpen();o[el.dataset.g]=!o[el.dataset.g];try{localStorage.setItem('olf-gopen',JSON.stringify(o))}catch(e){}render()},
  undo:el=>{const ok=undoHist(el.dataset.id);const t=document.getElementById('utoast');if(t)t.classList.remove('on');toast(ok?'Đã hoàn tác ↩️':'Không hoàn tác được')},
  setme:el=>{try{localStorage.setItem('olf-me',el.dataset.v)}catch(e){}render()},
  txall:()=>{txAllM=!txAllM;render()},
  txclr:()=>{txQ='';render()},
  close:()=>closeSheet(),
  mprev:()=>{viewYm=addM(viewYm,-1);render()},
  mnext:()=>{viewYm=addM(viewYm,1);render()},
  cprev:()=>{calYm=addM(calYm,-1);render()},
  cnext:()=>{calYm=addM(calYm,1);render()},
  pick:el=>{
    const k=el.dataset.k,v=el.dataset.v;
    if(k==='jf'){jarFilter=v;return render()}
    if(k==='pm'){planYm=v;return render()}
    if(k==='tt'){txType=v;return render()}
    if(k==='tw'){txWho=v;return render()}
    syncForm();form[k]=v;
    if(k==='who'&&form.type==='out'&&v!=='both')form.paidBy=v;
    if(k==='type'&&v==='in'&&form.who==='both')form.who='a';
    drawSheet(true);
  },
  addtx:el=>openTx({type:el.dataset.type}),
  needlist:()=>{
    const ym=viewYm,d=D(),M=monthSum(ym),rows=d.jars.filter(j=>!j.saving).map(j=>({j,c:jarCap(j,ym)})).filter(x=>x.c>0),sv=d.jars.filter(j=>j.saving);
    form={};openSheet('Phải trả '+mLabel(ym).toLowerCase(),()=>`<div class="muted">Các khoản cộng lại:</div>
     <div>${rows.map(x=>`<div class="pr"><span>${esc(x.j.name)}</span><b>${fm(x.c)}</b></div>${isDiff(x.j,ym)?`<div class="muted" style="margin:-2px 0 4px 8px">Khác mặc định: ${diffTxt(x.j,ym)}</div>`:''}`).join('')}</div>
     ${M.shExtra>0?`<div class="pr"><span>Shopee thật cao hơn mức 2tr mỗi người</span><b>${fm(M.shExtra)}</b></div>`:''}
     <div class="pr" style="border-top:1px solid var(--line);padding-top:8px;font-size:15px"><span><b>Phải trả tháng này</b></span><b>${fm(M.pred)}</b></div>
     ${sv.map(j=>`<div class="hint">Để dành nếu còn dư: ${esc(j.name)} ${fm(jarCap(j,ym))}. Khoản này không cộng vào phải trả.</div>`).join('')}
     <div class="acts"><button class="btn" data-act="close">Đóng</button><button class="btn pri" data-act="go" data-to="ke-hoach">Sửa định mức</button></div>`);
  },
  recv:el=>openTx({plan:el.dataset.id}),
  fund:el=>openFund(el.dataset.id),
  fundfill:()=>{syncForm();const j=jarOf(form.id),s=jarState(j,viewYm);form.mode='in';form.amount=String(Math.max(0,Math.min(s.cap-s.fund,unalloc(viewYm))));drawSheet(true)},
  savefund:()=>{
    syncForm();const amt=num(form.amount),id=form.id,ym=viewYm,cur=fundOf(id,ym);
    if(!amt){form.err='Nhập số tiền';return drawSheet(true)}
    if(form.mode==='in'&&amt>unalloc(ym)){form.err='Chỉ còn '+fm(Math.max(0,unalloc(ym)))+' chưa chia vào hũ nào';return drawSheet(true)}
    if(form.mode==='out'&&amt>cur){form.err='Trong hũ mới bỏ vào '+fm(cur)+'';return drawSheet(true)}
    mut(s=>{s.fund=s.fund||{};const f=(s.fund[ym]=s.fund[ym]||{});f[id]=cur+(form.mode==='in'?amt:-amt)});closeSheet();
  },
  done:el=>openDone(el.dataset.id),
  savedone:()=>{
    syncForm();const id=form.id,ym=viewYm,amt=form.amount;
    mut(s=>{s.done=s.done||{};(s.done[ym]=s.done[ym]||{})[id]={on:ym===CUR?TODAY:ym+'-01',amount:amt,paidBy:form.paidBy||''};if(id==='shbm'&&s.custody)s.custody.total=(s.custody.total||0)+amt;syncBills(s)});closeSheet();
  },
  undone:el=>{const id=el.dataset.id,ym=viewYm;mut(s=>{if(s.done&&s.done[ym]){if(id==='shbm'&&s.custody&&s.done[ym][id])s.custody.total=Math.max(0,(s.custody.total||0)-(s.done[ym][id].amount||0));delete s.done[ym][id]}syncBills(s)})},
  tx:el=>{const id=el.dataset.id;if(id.startsWith('d:')){closeSheet();return openJar(id.slice(2))}openTx({id})},
  savetx:()=>{
    syncForm();const amt=num(form.amount);
    if(!amt){form.err='Nhập số tiền lớn hơn 0';return drawSheet(true)}
    if(!form.date){form.err='Chọn ngày';return drawSheet(true)}
    const out=form.type==='out';
    mut(s=>{
      const rec={id:form.id||uid(),type:form.type,date:form.date,amount:amt,who:form.who,jar:out?form.jar:'',paidBy:out?(form.paidBy||(form.who==='both'?'a':form.who)):'',note:(form.note||'').trim(),billId:out?(form.billId||''):'',planId:form.planId||'',green:out&&String(form.green)==='1'?1:0};
      const i=s.txs.findIndex(t=>t.id===rec.id);if(i>=0)s.txs[i]=rec;else s.txs.push(rec);
      const old=s.debts.find(d=>d.ref==='tx:'+rec.id);s.debts=s.debts.filter(d=>d!==old);
      if(out&&rec.who!=='both'&&rec.paidBy&&rec.paidBy!==rec.who)s.debts.push({id:old?old.id:uid(),from:rec.who,to:rec.paidBy,amount:amt,paid:old?Math.min(old.paid,amt):0,hist:old?old.hist:[],note:rec.note||'Chi hộ',date:rec.date,ref:'tx:'+rec.id});
    });
    viewYm=form.date.slice(0,7);closeSheet();render();celebrate(out?'Đã ghi khoản chi 🐥':'Đã ghi khoản thu 🍉');
  },
  deltx:()=>{const id=form.id;mut(s=>{if(String(id).startsWith('rc-')){s.recurSkip=s.recurSkip||[];s.recurSkip.push(id)}s.txs=s.txs.filter(t=>t.id!==id);s.debts=s.debts.filter(d=>d.ref!=='tx:'+id)});closeSheet()},
  jar:el=>openJar(el.dataset.id),
  newjar:()=>openJar(null),
  addtxjar:el=>{closeSheet();openTx({jar:el.dataset.id,type:'out'})},
  paystep:el=>{syncForm();form.pay=String(Math.max(0,num(form.pay)+Number(el.dataset.d)));drawSheet(true)},
  capstep:el=>{syncForm();form.cap=String(Math.max(0,num(form.cap)+Number(el.dataset.d)));drawSheet(true)},
  savejar:()=>{
    syncForm();
    if(!(form.name||'').trim()){form.err='Nhập tên hũ';return drawSheet(true)}
    mut(s=>{const old=s.jars.find(j=>j.id===form.id);const rec={id:form.id||uid(),name:form.name.trim(),ico:form.ico,owner:form.owner,kind:form.kind||'spend',saving:form.saving==='1',dueDay:Math.min(31,num(form.dueDay))||null,note:(form.note||'').trim(),cap:old?old.cap:num(form.cap)};const i=s.jars.findIndex(j=>j.id===rec.id);if(i>=0){s.jars[i]=rec;setCap(s,rec.id,viewYm,num(form.cap),form.scope)}else s.jars.push(rec)});
    closeSheet();
  },
  deljar:()=>{const id=form.id;mut(s=>{s.jars=s.jars.filter(j=>j.id!==id)});closeSheet()},
  xfer:el=>openXfer(el.dataset.id),
  savexfer:()=>{
    syncForm();const amt=num(form.amount),src=jarOf(form.from);
    if(!src||!amt){form.err='Chọn hũ và nhập số tiền';return drawSheet(true)}
    if(amt>jarState(src,viewYm).left){form.err='Số tiền lớn hơn phần còn dư của hũ nguồn';return drawSheet(true)}
    const to=form.to,from=form.from;
    const ym=viewYm;mut(s=>{const f=s.jars.find(j=>j.id===from),t=s.jars.find(j=>j.id===to);setCap(s,from,ym,jarCap(f,ym)-amt,'this');setCap(s,to,ym,jarCap(t,ym)+amt,'this')});closeSheet();
  },
  bill:el=>openBill(el.dataset.id),
  newbill:()=>openBill(null),
  savebill:()=>{
    syncForm();const amt=num(form.amount);
    if(!(form.name||'').trim()||!amt||!form.due){form.err='Nhập tên, số tiền và hạn trả';return drawSheet(true)}
    mut(s=>{const old=s.bills.find(b=>b.id===form.id);const rec={id:form.id||uid(),name:form.name.trim(),issued:form.issued,due:form.due,amount:amt,paid:old?old.paid:false,paidOn:old?old.paidOn:'',shareB:Math.min(amt,num(form.shareB)||0),debtIn:num(form.debtIn)||0};const i=s.bills.findIndex(b=>b.id===rec.id);if(i>=0)s.bills[i]=rec;else s.bills.push(rec)});
    closeSheet();
  },
  paybill:()=>{const id=form.id;mut(s=>{
    const b=s.bills.find(x=>x.id===id),pre='bp-'+b.id+'-';
    if(b.paid){s.txs=s.txs.filter(t=>!t.id.startsWith(pre));b.paid=false;b.paidOn='';return}
    const m=b.due.slice(0,7),date=m===CUR?TODAY:b.due,sb=b.shareB||0;
    if(!s.txs.some(t=>t.id.startsWith(pre))){
      if(b.amount-sb>0)s.txs.push({id:pre+'a',type:'out',date,amount:b.amount-sb,who:'a',jar:'spa',paidBy:'a',note:'Trả '+b.name+' (phần '+s.people.a+')',billId:b.id});
      if(sb>0)s.txs.push({id:pre+'b',type:'out',date,amount:sb,who:'b',jar:'spb',paidBy:'a',note:'Trả '+b.name+' (phần '+s.people.b+', '+s.people.a+' trả hộ)',billId:b.id});
    }
    b.paid=true;b.paidOn=date})
    closeSheet()},
  debt:el=>openDebt(el.dataset.id),
  newdebt:()=>openDebt(null),
  savedebt:()=>{
    syncForm();const amt=num(form.amount);
    if(!amt){form.err='Nhập số tiền';return drawSheet(true)}
    mut(s=>s.debts.push({id:uid(),from:form.from,to:form.from==='a'?'b':'a',amount:amt,paid:0,hist:[],note:(form.note||'').trim()||'Nợ',date:TODAY,ref:''}));closeSheet();
  },
  repay:()=>{
    syncForm();const amt=num(form.amount),id=form.id;
    if(!amt){form.err='Nhập số tiền đã trả';return drawSheet(true)}
    mut(s=>{const d=s.debts.find(x=>x.id===id);const x=Math.min(amt,rem(d));d.paid+=x;d.hist.push({date:TODAY,amount:x})});closeSheet();
  },
  repayall:()=>{const id=form.id;mut(s=>{const d=s.debts.find(x=>x.id===id);const x=rem(d);d.paid+=x;d.hist.push({date:TODAY,amount:x})});closeSheet()},
  deldebt:()=>{const id=form.id;mut(s=>{s.debts=s.debts.filter(d=>d.id!==id)});closeSheet()},
  shareDebt:()=>{
    const sc=shareCalc(viewYm),ym=viewYm;if(Math.abs(sc.na)<1)return;
    mut(s=>{if(s.debts.some(d=>d.ref==='share-'+ym))return;const from=sc.na>0?'b':'a';s.debts.push({id:uid(),from,to:from==='a'?'b':'a',amount:Math.round(Math.abs(sc.na)),paid:0,hist:[],note:'Chia tiền chung '+mLabel(ym).toLowerCase(),date:TODAY,ref:'share-'+ym})});
  },
  goal:el=>openGoal(el.dataset.id),
  newgoal:()=>openGoal(null),
  savegoal:()=>{
    syncForm();const t=num(form.target);
    if(!(form.name||'').trim()||!t){form.err='Nhập tên và số tiền cần có';return drawSheet(true)}
    mut(s=>{const rec={id:form.id||uid(),name:form.name.trim(),target:t,saved:num(form.saved),deadline:form.deadline||''};const i=s.goals.findIndex(g=>g.id===rec.id);if(i>=0)s.goals[i]=rec;else s.goals.push(rec)});closeSheet();
  },
  delgoal:()=>{const id=form.id;mut(s=>{s.goals=s.goals.filter(g=>g.id!==id)});closeSheet()},
  contrib:el=>{
    const g=D().goals.find(x=>x.id===el.dataset.id);form={id:g.id,amount:''};
    openSheet('Góp vào '+esc(g.name),()=>`${moneyInp('amount','Số tiền góp')}${errLine()}<div class="acts"><button class="btn pri" data-act="savecontrib">Góp</button></div>`,()=>{const p=$('#prev-amount');if(p)p.textContent=num(form.amount)?fm(num(form.amount)):''});
  },
  savecontrib:()=>{
    syncForm();const amt=num(form.amount),id=form.id;
    if(!amt){form.err='Nhập số tiền';return drawSheet(true)}
    mut(s=>{s.goals.find(g=>g.id===id).saved+=amt});closeSheet();
  },
  capedit:el=>{
    const j=jarOf(el.dataset.id),def=planYm==='default';form={id:j.id,ym:planYm,cap:String(def?j.cap:jarCap(j,planYm)),scope:def?'def':'this'};
    openSheet('Hạn mức '+esc(j.name),()=>`<div class="muted">${def?'Định mức mặc định mọi tháng':mLabel(form.ym)}</div>
     <label class="f">Số tiền cần thu<div class="stepper"><button type="button" data-act="capstep" data-d="-100000" aria-label="Giảm 100 nghìn">−</button><input type="text" inputmode="numeric" data-f="cap" value="${esc(form.cap)}"><button type="button" data-act="capstep" data-d="100000" aria-label="Tăng 100 nghìn">+</button></div><span id="prev-cap" style="color:var(--accent);font-weight:600">${fm(num(form.cap))}</span></label>
     ${def?'':`<div class="stack"><span class="muted">Áp dụng cho</span>${chips('scope',[{v:'this',l:'Chỉ '+mLabel(form.ym).toLowerCase()},{v:'fwd',l:'Từ tháng này đến T12/2027'},{v:'def',l:'Đặt làm mặc định'}],form.scope)}</div>
     ${jarCap(j,form.ym)!==j.cap?`<button class="btn sm" data-act="cap2def">Về mặc định (${fm(j.cap)})</button>`:''}`}
     <div class="acts"><button class="btn pri" data-act="savecap">Lưu</button></div>`,()=>{const p=$('#prev-cap');if(p)p.textContent=fm(num(form.cap))});
  },
  cap2def:()=>{const id=form.id,ym=form.ym;mut(s=>{if(s.plan[ym])delete s.plan[ym][id]});closeSheet()},
  savecap:()=>{syncForm();const id=form.id,ym=form.ym,v=num(form.cap),sc=form.scope;mut(s=>setCap(s,id,ym==='default'?null:ym,v,ym==='default'?'def':sc));closeSheet()},
  inc:el=>openInc(el.dataset.id),
  newinc:()=>openInc(null),
  saveinc:()=>{
    syncForm();const amt=num(form.amount);
    if(!(form.name||'').trim()||!amt){form.err='Nhập tên khoản và số tiền';return drawSheet(true)}
    mut(s=>{s.settings.incomePlan=s.settings.incomePlan||[];const rec={id:form.id||uid(),name:form.name.trim(),who:form.who,amount:amt};const i=s.settings.incomePlan.findIndex(x=>x.id===rec.id);if(i>=0)s.settings.incomePlan[i]=rec;else s.settings.incomePlan.push(rec)});closeSheet();
  },
  delinc:()=>{const id=form.id;mut(s=>{s.settings.incomePlan=s.settings.incomePlan.filter(x=>x.id!==id)});closeSheet()},
  expedit:()=>{form={amount:String(D().settings.expectInc||23000000)};openSheet('Dự kiến thu mỗi tháng',()=>`${moneyInp('amount','Tổng thu nhập dự kiến')}<div class="acts"><button class="btn pri" data-act="saveexp">Lưu</button></div>`,()=>{const p=$('#prev-amount');if(p)p.textContent=fm(num(form.amount))})},
  saveexp:()=>{syncForm();const v=num(form.amount);if(!v)return;mut(s=>{s.settings.expectInc=v});closeSheet()},
  applyfwd:()=>confirmSheet('Chép toàn bộ hạn mức của '+mLabel(planYm).toLowerCase()+' sang các tháng sau đến T12/2027?',()=>{const src=planYm;mut(s=>{s.jars.forEach(j=>setCap(s,j.id,addM(src,1),jarCap(j,src),'fwd'))})}),
  loan:el=>openLoan(el.dataset.id),
  newloan:()=>openLoan(null),
  saveloan:()=>{
    syncForm();const b=num(form.balance),pay=num(form.pay);
    if(!(form.name||'').trim()||!b||!pay){form.err='Nhập tên, số nợ và mức trả mỗi tháng';return drawSheet(true)}
    const rate=Math.max(0,Number(String(form.rate).replace(',','.'))||0);
    mut(s=>{s.loans=s.loans||[];const old=s.loans.find(l=>l.id===form.id);
      let jar=old?old.jar:null;
      if(!jar){jar='l'+uid();s.jars.push({id:jar,name:'Trả '+form.name.trim(),ico:'card',owner:form.owner,cap:0,kind:'fixed'})}
      const rec={id:form.id||uid(),name:form.name.trim(),owner:form.owner,balance:b,pay,rate,start:form.start||addM(CUR,1),jar};
      const i=s.loans.findIndex(l=>l.id===rec.id);if(i>=0)s.loans[i]=rec;else s.loans.push(rec);
      applyLoanPlan(s);});
    closeSheet();
  },
  delloan:()=>{const id=form.id;mut(s=>{s.loans=s.loans.filter(l=>l.id!==id)});closeSheet()},
  custhide:()=>mut(s=>{s.custody=s.custody||cust();s.custody.hide=!s.custody.hide}),
  custtotal:()=>{form={amount:String(cust().total)};openSheet('Tổng tiền của Mẹ',()=>`${moneyInp('amount','Tổng tiền của Mẹ (gồm cả phần cho mượn)')}<div class="acts"><button class="btn pri" data-act="savecusttotal">Lưu</button></div>`,()=>{const p=$('#prev-amount');if(p)p.textContent=fm(num(form.amount))})},
  savecusttotal:()=>{syncForm();const v=num(form.amount);mut(s=>{s.custody=s.custody||cust();s.custody.total=v});closeSheet()},
  newcl:()=>openCl(null),
  cl:el=>openCl(el.dataset.id),
  savecl:()=>{
    syncForm();const amt=num(form.amount);
    if(!(form.name||'').trim()||!amt){form.err='Nhập tên người mượn và số tiền';return drawSheet(true)}
    mut(s=>{s.custody=s.custody||cust();const old=s.custody.loans.find(l=>l.id===form.id);const rec={id:form.id||uid(),name:form.secret==='1'?'Bí mật':form.name.trim(),amount:amt,paid:old?old.paid:false,paidOn:old?old.paidOn:'',secret:form.secret==='1',note:(form.note||'').trim()};const i=s.custody.loans.findIndex(l=>l.id===rec.id);if(i>=0)s.custody.loans[i]=rec;else s.custody.loans.push(rec)});closeSheet();
  },
  paycl:()=>{const id=form.id;mut(s=>{const l=s.custody.loans.find(x=>x.id===id);l.paid=!l.paid;l.paidOn=l.paid?TODAY:''});closeSheet()},
  delcl:()=>{const id=form.id;mut(s=>{s.custody.loans=s.custody.loans.filter(l=>l.id!==id)});closeSheet()},
  statmode:el=>{statMode=el.dataset.v;render()},
  split:el=>mut(s=>{s.settings.split=el.dataset.v}),
  resetcaps:()=>confirmSheet('Đặt lại hạn mức các hũ về mức đề xuất ban đầu?',()=>mut(s=>{const sd=mkSeed();s.jars.forEach(j=>{const o=sd.jars.find(x=>x.id===j.id);if(o)j.cap=o.cap});s.plan=sd.plan})),
  resetsample:()=>confirmSheet('Nạp lại dữ liệu tháng 12 sẽ thay toàn bộ dữ liệu đang có. Tiếp tục?',()=>{S=mkSeed();save();render()}),
  clearall:()=>confirmSheet('Xóa hết khoản thu chi, hóa đơn, nợ và mục tiêu? Hũ và hạn mức được giữ lại.',()=>mut(s=>{s.txs=[];s.bills=[];s.debts=[];s.goals=[];s.fund={};s.done={}})),
  gsconnect:async()=>{const u=($('#gsurl').value||'').trim(),t=($('#gstok').value||'').trim();
    if(!/^https:\/\/script\.google\.com\//.test(u)||!t){gsSt={busy:false,ok:false,msg:'Link phải bắt đầu bằng https://script.google.com/ và cần có mật khẩu.',at:Date.now()};render();return}
    try{localStorage.setItem(GS_KEY,JSON.stringify({url:u,token:t}))}catch(e){}
    gsSt={busy:false,ok:null,msg:'Đang kết nối…',at:Date.now()};render();await gsPull(false);if(gsSt.ok===false){try{localStorage.removeItem(GS_KEY)}catch(e){}render()}},
  gssync:()=>{gsPull(false).then(()=>gsPush(false))},
  gsoff:()=>{try{localStorage.removeItem(GS_KEY)}catch(e){}gsSt={busy:false,ok:null,msg:'',at:0};render()},
  import:()=>{form={};openSheet('Nhập dữ liệu',()=>`<div class="muted">Dán dữ liệu đã sao chép từ bản cũ vào ô dưới, rồi bấm Nhập. Dữ liệu hiện tại sẽ được thay thế.</div><textarea id="impta" placeholder="Dán JSON ở đây"></textarea><div class="acts"><button class="btn pri" data-act="doimport">Nhập</button></div><div id="impstat" class="muted"></div>`)},
  doimport:()=>{const st=$('#impstat');try{const o=JSON.parse($('#impta').value);if(!o||!o.jars||!o.people)throw 0;S=ensure(o);save();closeSheet();location.hash='tong-quan';render()}catch(e){st.style.color='var(--bad)';st.textContent='Dữ liệu này chưa đúng định dạng, bạn thử sao chép lại từ bản cũ nhé.'}},
  export:()=>{
    const json=JSON.stringify(D());form={};
    openSheet('Sao chép dữ liệu',()=>`<textarea readonly id="expta">${esc(json)}</textarea><div class="acts"><button class="btn pri" data-act="copyjson">Sao chép</button></div><div id="copystat" class="muted"></div>`);
  },
  copyjson:async()=>{
    const ta=$('#expta'),st=$('#copystat');
    try{await navigator.clipboard.writeText(ta.value);st.textContent='Đã sao chép.'}catch(e){ta.select();st.textContent='Chưa tự sao chép được, bạn giữ vào ô trên để chọn và sao chép.'}
  }
};
document.addEventListener('click',e=>{
  const ov=$('#ov');
  if(e.target===ov){closeSheet();return}
  const el=e.target.closest('[data-act]');
  if(el&&A[el.dataset.act])A[el.dataset.act](el);
});
$('#fab').addEventListener('click',()=>openTx({type:'out',jar:route()==='hu'?undefined:undefined}));
document.addEventListener('input',e=>{
  const t=e.target;
  if(t&&t.id==='txq'){txQ=t.value;const r=document.getElementById('txres');if(r)r.innerHTML=txResultsHtml();return}
  if(t.dataset&&t.dataset.f){form[t.dataset.f]=t.value;if(live)live()}
});
document.addEventListener('change',e=>{
  const t=e.target;
  if(t&&t.id==='txjar'){txJar=t.value;render();return}
  if(t.dataset&&t.dataset.name){const k=t.dataset.name,v=t.value.trim();if(v)mut(s=>{s.people[k]=v.slice(0,20)});else render()}
  else if(t.dataset&&t.dataset.f&&t.tagName==='SELECT'){form[t.dataset.f]=t.value;if(live)live()}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet();if(e.key==='Enter'&&e.target&&e.target.id==='qkin')A.qkgo()});
window.addEventListener('hashchange',()=>{closeSheet();render()});
render();
lockScreen();
showSplash(false);



