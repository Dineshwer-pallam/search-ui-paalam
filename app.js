/* ═══════════════════════════════════════════════════
   JF CRM — Search Feature — Application Logic
   ═══════════════════════════════════════════════════ */

// ─── MOCK DATA ───
const CONTACTS = [
  { id:'c1', firstName:'James', lastName:'Whitfield', phone:'07700900123', email:'j.whitfield@email.com', branchId:'1', activeTxCount:2 },
  { id:'c2', firstName:'Sarah', lastName:'Mitchell', phone:'07700900456', email:'s.mitchell@email.com', branchId:'2', activeTxCount:0 },
  { id:'c3', firstName:'David', lastName:'Chen', phone:'07700900789', email:'d.chen@mail.com', branchId:'1', activeTxCount:1 },
  { id:'c4', firstName:'Emily', lastName:'Thornton', phone:'07700901234', email:'emily.t@mail.com', branchId:'3', activeTxCount:3 },
  { id:'c5', firstName:'Robert', lastName:'Hargreaves', phone:'07700901567', email:'r.hargreaves@corp.com', branchId:'2', activeTxCount:0 },
  { id:'c6', firstName:'Anna', lastName:'Kowalski', phone:'07700901890', email:'anna.k@mail.com', branchId:'4', activeTxCount:1 },
  { id:'c7', firstName:'Marcus', lastName:'Reid', phone:'07700902123', email:'m.reid@outlook.com', branchId:'1', activeTxCount:0 },
  { id:'c8', firstName:'Catherine', lastName:'Blake', phone:'07700902456', email:'c.blake@live.com', branchId:'3', activeTxCount:2 },
  { id:'c9', firstName:'Thomas', lastName:'Archer', phone:'07700902789', email:'t.archer@email.com', branchId:'2', activeTxCount:1 },
  { id:'c10', firstName:'Jessica', lastName:'Patel', phone:'07700903012', email:'j.patel@mail.com', branchId:'4', activeTxCount:0 },
  { id:'c11', firstName:'Oliver', lastName:'Grant', phone:'07700903345', email:'o.grant@email.com', branchId:'1', activeTxCount:1 },
  { id:'c12', firstName:'Sophia', lastName:'Brennan', phone:'07700903678', email:'s.brennan@mail.com', branchId:'2', activeTxCount:0 },
];
const PROPERTIES = [
  { id:'p1', addressLine1:'42 Victoria Road', city:'Manchester', postcode:'M20 3FJ', listingType:'FOR_SALE', listingStatus:'LIVE', price:285000, propertyType:'House', bedrooms:3, branchId:'1' },
  { id:'p2', addressLine1:'15 Oak Lane', city:'Didsbury', postcode:'M20 6RT', listingType:'TO_LET', listingStatus:'LIVE', price:1200, propertyType:'Flat', bedrooms:2, branchId:'2' },
  { id:'p3', addressLine1:'8 Church Street', city:'Stockport', postcode:'SK1 3AY', listingType:'FOR_SALE', listingStatus:'UNDER_OFFER', price:195000, propertyType:'Flat', bedrooms:1, branchId:'3' },
  { id:'p4', addressLine1:'27 Buxton Road', city:'Macclesfield', postcode:'SK10 1JB', listingType:'FOR_SALE', listingStatus:'PRE_LISTING', price:450000, propertyType:'House', bedrooms:4, branchId:'4' },
  { id:'p5', addressLine1:'3 Mill Lane', city:'Stockport', postcode:'SK3 8AL', listingType:'TO_LET', listingStatus:'LIVE', price:850, propertyType:'Flat', bedrooms:1, branchId:'3' },
  { id:'p6', addressLine1:'11 Park Avenue', city:'Manchester', postcode:'M14 5QH', listingType:'FOR_SALE', listingStatus:'SOLD', price:320000, propertyType:'House', bedrooms:3, branchId:'1' },
  { id:'p7', addressLine1:'56 Wilmslow Road', city:'Didsbury', postcode:'M20 2RW', listingType:'FOR_SALE', listingStatus:'LIVE', price:525000, propertyType:'House', bedrooms:5, branchId:'2' },
  { id:'p8', addressLine1:'9 Bridge Street', city:'Macclesfield', postcode:'SK11 6EG', listingType:'TO_LET', listingStatus:'LET_AGREED', price:950, propertyType:'Bungalow', bedrooms:2, branchId:'4' },
];
const TRANSACTIONS = [
  { id:'t1', type:'SELL', status:'MATCHING', contactName:'James Whitfield', propertyAddress:'42 Victoria Road', assignedAgent:'Sarah Reynolds', branchId:'1', createdAt:'2026-04-01' },
  { id:'t2', type:'BUY', status:'VIEWING', contactName:'Emily Thornton', propertyAddress:'27 Buxton Road', assignedAgent:'Tom Bennett', branchId:'3', createdAt:'2026-03-28' },
  { id:'t3', type:'LET', status:'OFFER', contactName:'David Chen', propertyAddress:'15 Oak Lane', assignedAgent:'James Wilson', branchId:'2', createdAt:'2026-03-25' },
  { id:'t4', type:'BUY', status:'COMPLETED', contactName:'Robert Hargreaves', propertyAddress:'11 Park Avenue', assignedAgent:'Sarah Reynolds', branchId:'1', createdAt:'2026-03-15' },
  { id:'t5', type:'SELL', status:'MATCHING', contactName:'Catherine Blake', propertyAddress:'8 Church Street', assignedAgent:'Emily Chen', branchId:'3', createdAt:'2026-04-03' },
  { id:'t6', type:'RENT', status:'VIEWING', contactName:'Anna Kowalski', propertyAddress:'3 Mill Lane', assignedAgent:'Tom Bennett', branchId:'4', createdAt:'2026-04-02' },
  { id:'t7', type:'BUY', status:'ON_HOLD', contactName:'Thomas Archer', propertyAddress:'56 Wilmslow Road', assignedAgent:'James Wilson', branchId:'2', createdAt:'2026-03-20' },
];
const ACTIVITIES = [
  { id:'a1', type:'EMAIL', summary:'Sent viewing confirmation to James Whitfield', date:'2026-04-05', contactId:'c1', transactionId:'t1', contactName:'James Whitfield' },
  { id:'a2', type:'CALL', summary:'Follow-up call with Emily Thornton re: Buxton Road', date:'2026-04-04', contactId:'c4', transactionId:'t2', contactName:'Emily Thornton' },
  { id:'a3', type:'NOTE', summary:'Vendor accepted offer — awaiting solicitor details', date:'2026-04-03', contactId:'c3', transactionId:'t3', contactName:'David Chen' },
  { id:'a4', type:'SYSTEM', summary:'Transaction t4 marked as COMPLETED', date:'2026-03-15', contactId:'c5', transactionId:'t4', contactName:'Robert Hargreaves' },
  { id:'a5', type:'EMAIL', summary:'New listing brochure sent to Catherine Blake', date:'2026-04-05', contactId:'c8', transactionId:'t5', contactName:'Catherine Blake' },
  { id:'a6', type:'CALL', summary:'Arranged second viewing for Anna Kowalski', date:'2026-04-04', contactId:'c6', transactionId:'t6', contactName:'Anna Kowalski' },
  { id:'a7', type:'NOTE', summary:'Price reduction agreed — update listing to £510,000', date:'2026-04-02', contactId:'c9', transactionId:'t7', contactName:'Thomas Archer' },
  { id:'a8', type:'EMAIL', summary:'Monthly market update newsletter sent', date:'2026-04-01', contactId:null, transactionId:null, contactName:'Bulk' },
];

// ─── ICONS ───
const I = {
  contact:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  property:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
  transaction:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
  activity:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
  email:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
  call:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 01-2.18 2A19.79 19.79 0 013.09 5.18 2 2 0 015.11 3h3a2 2 0 012 1.72c.12.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 11.91a16 16 0 006 6l2.27-2.27a2 2 0 012.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0122 16.92z"/></svg>',
  note:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
  system:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>',
  right:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
};

const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
const like=(s,q)=>s&&s.toLowerCase().includes(q.toLowerCase());
const fmtPrice=(v,t)=>t==='TO_LET'?`£${v.toLocaleString()} pcm`:`£${v.toLocaleString()}`;
const statusLbl=s=>({PRE_LISTING:'Pre-listing',LIVE:'Live',UNDER_OFFER:'Under Offer',SOLD:'Sold',LET_AGREED:'Let Agreed',MATCHING:'Matching',VIEWING:'Viewing',OFFER:'Offer',COMPLETED:'Completed',ON_HOLD:'On Hold'}[s]||s);
const badgeCls=s=>'badge-'+s.toLowerCase().replace(/_/g,'');
const actCls=t=>'activity-'+t.toLowerCase();
function hl(text,q){if(!q||q.length<2)return text;const r=new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')})`,'gi');return text.replace(r,'<span class="highlight">$1</span>');}

// ─── GLOBAL SEARCH ───
const gInput=$('#globalSearchInput'), gDrop=$('#globalSearchDropdown'), gSpin=$('#globalSearchSpinner'), gClear=$('#globalSearchClear'), gKbd=$('.search-kbd'), gPills=$('#entityFilterPills');
let gTimer=null, activeEF='ALL';

gInput.addEventListener('input',()=>{
  const q=gInput.value.trim();
  gClear.classList.toggle('visible',q.length>0);
  if(gKbd) gKbd.style.display=q.length>0?'none':'';
  gPills.classList.toggle('visible',q.length>0);
  clearTimeout(gTimer);
  if(q.length<2){gDrop.classList.remove('visible');if(q.length>0){gDrop.innerHTML='<div class="dropdown-hint">Enter at least 2 characters to search.</div>';gDrop.classList.add('visible');}return;}
  gSpin.classList.add('visible');
  gTimer=setTimeout(()=>globalSearch(q),300);
});
gInput.addEventListener('focus',()=>{const q=gInput.value.trim();if(q.length>=2)gDrop.classList.add('visible');else if(q.length>0){gDrop.innerHTML='<div class="dropdown-hint">Enter at least 2 characters to search.</div>';gDrop.classList.add('visible');}gPills.classList.toggle('visible',q.length>0);});
gClear.addEventListener('click',()=>{gInput.value='';gDrop.classList.remove('visible');gClear.classList.remove('visible');if(gKbd)gKbd.style.display='';gPills.classList.remove('visible');gInput.focus();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){gDrop.classList.remove('visible');gInput.blur();}if((e.metaKey||e.ctrlKey)&&e.key==='k'){e.preventDefault();gInput.focus();gInput.select();}});
document.addEventListener('click',e=>{if(!e.target.closest('.global-search-container'))gDrop.classList.remove('visible');});

$$('.entity-pill').forEach(p=>p.addEventListener('click',()=>{$$('.entity-pill').forEach(x=>x.classList.remove('active'));p.classList.add('active');activeEF=p.dataset.entity;const q=gInput.value.trim();if(q.length>=2)globalSearch(q);}));

function globalSearch(q){
  const t0=performance.now(), f=activeEF;
  let c=[],p=[],t=[],a=[];
  if(f==='ALL'||f==='CONTACT') c=CONTACTS.filter(x=>like(x.firstName+' '+x.lastName,q)||like(x.phone,q)||like(x.email,q)).slice(0,5);
  if(f==='ALL'||f==='PROPERTY') p=PROPERTIES.filter(x=>like(x.addressLine1,q)||like(x.city,q)||like(x.postcode.replace(/\s/g,''),q.replace(/\s/g,''))).slice(0,5);
  if(f==='ALL'||f==='TRANSACTION') t=TRANSACTIONS.filter(x=>like(x.contactName,q)||like(x.propertyAddress,q)||like(x.assignedAgent,q)).slice(0,5);
  if(f==='ALL'||f==='ACTIVITY') a=ACTIVITIES.filter(x=>like(x.summary,q)||like(x.contactName,q)).slice(0,5);
  const total=c.length+p.length+t.length+a.length, ms=Math.round(performance.now()-t0);
  gSpin.classList.remove('visible');
  if(!total){gDrop.innerHTML=`<div class="dropdown-empty"><div class="dropdown-empty-icon">${I.search}</div><div class="dropdown-empty-text">No results found</div><div class="dropdown-empty-hint">Try adjusting your search or filters.</div></div>`;gDrop.classList.add('visible');return;}
  let h='';
  if(c.length){h+=`<div class="dropdown-group"><div class="dropdown-group-header">${I.contact} Contacts</div>`;c.forEach(x=>{h+=`<div class="dropdown-item"><div class="dropdown-item-icon contact">${I.contact}</div><div class="dropdown-item-content"><div class="dropdown-item-primary">${hl(x.firstName+' '+x.lastName,q)}</div><div class="dropdown-item-secondary">${x.phone} · ${x.email}</div></div>${x.activeTxCount?`<span class="active-tx-indicator"><span class="dot"></span>${x.activeTxCount} active</span>`:''}</div>`;});h+=`<div class="dropdown-view-all">View all contacts ${I.right}</div></div>`;}
  if(p.length){h+=`<div class="dropdown-group"><div class="dropdown-group-header">${I.property} Properties</div>`;p.forEach(x=>{h+=`<div class="dropdown-item"><div class="dropdown-item-icon property">${I.property}</div><div class="dropdown-item-content"><div class="dropdown-item-primary">${hl(x.addressLine1,q)}</div><div class="dropdown-item-secondary">${x.city} · ${x.postcode}</div></div><span class="dropdown-item-badge ${badgeCls(x.listingStatus)}">${statusLbl(x.listingStatus)}</span></div>`;});h+=`<div class="dropdown-view-all">View all properties ${I.right}</div></div>`;}
  if(t.length){h+=`<div class="dropdown-group"><div class="dropdown-group-header">${I.transaction} Transactions</div>`;t.forEach(x=>{h+=`<div class="dropdown-item"><div class="dropdown-item-icon transaction">${I.transaction}</div><div class="dropdown-item-content"><div class="dropdown-item-primary">${hl(x.contactName,q)}</div><div class="dropdown-item-secondary">${x.type} · ${x.propertyAddress}</div></div><span class="dropdown-item-badge ${badgeCls(x.status)}">${statusLbl(x.status)}</span></div>`;});h+=`<div class="dropdown-view-all">View all transactions ${I.right}</div></div>`;}
  if(a.length){h+=`<div class="dropdown-group"><div class="dropdown-group-header">${I.activity} Activities</div>`;a.forEach(x=>{const ic=x.type==='EMAIL'?I.email:x.type==='CALL'?I.call:x.type==='NOTE'?I.note:I.system;h+=`<div class="dropdown-item"><div class="dropdown-item-icon ${actCls(x.type)}">${ic}</div><div class="dropdown-item-content"><div class="dropdown-item-primary">${hl(x.summary,q)}</div><div class="dropdown-item-secondary">${x.contactName} · ${x.date}</div></div></div>`;});h+=`<div class="dropdown-view-all">View all activities ${I.right}</div></div>`;}
  h+=`<div class="dropdown-query-time">${total} results · ${ms}ms</div>`;
  gDrop.innerHTML=h;gDrop.classList.add('visible');
}

// ─── MODULE TABS ───
$$('.module-tab').forEach(tab=>tab.addEventListener('click',()=>{$$('.module-tab').forEach(t=>t.classList.remove('active'));tab.classList.add('active');$$('.module-panel').forEach(p=>p.classList.remove('active'));$(`.module-panel[data-module="${tab.dataset.module}"]`).classList.add('active');}));

// Stat cards also switch tabs
$$('.stat-card').forEach(card=>card.addEventListener('click',()=>{const mod=card.dataset.module;$$('.module-tab').forEach(t=>t.classList.remove('active'));$(`.module-tab[data-module="${mod}"]`).classList.add('active');$$('.module-panel').forEach(p=>p.classList.remove('active'));$(`.module-panel[data-module="${mod}"]`).classList.add('active');}));

// ─── CONTACTS ───
function renderContacts(list){
  const el=$('#contactsResultsList'), q=$('#contactFilterName').value;
  if(!list.length){el.innerHTML=`<div class="empty-state"><div class="empty-state-icon">${I.contact}</div><div class="empty-state-title">No contacts found</div><div class="empty-state-text">No contacts match your current filters.</div><button class="empty-state-action" onclick="$('#contactsClearFilters').click()">Clear filters</button></div>`;$('#contactsResultsCount').innerHTML=`<span class="count-number">0</span> contacts found`;return;}
  el.innerHTML=list.map(c=>`<div class="result-card" data-entity="contact"><div class="result-card-icon contact">${I.contact}</div><div class="result-card-body"><div class="result-card-title">${hl(c.firstName+' '+c.lastName,q)}</div><div class="result-card-subtitle">${c.phone} · ${c.email}</div></div><div class="result-card-meta">${c.activeTxCount?`<span class="active-tx-indicator"><span class="dot"></span>${c.activeTxCount} active tx</span>`:`<span class="result-card-date">No active tx</span>`}</div></div>`).join('');
  $('#contactsResultsCount').innerHTML=`<span class="count-number">${list.length}</span> contacts found`;
}
function filterContacts(){
  const n=$('#contactFilterName').value.trim(),ph=$('#contactFilterPhone').value.trim(),em=$('#contactFilterEmail').value.trim(),at=$('#contactFilterActiveTx').checked,br=$('#contactFilterBranch').value;
  let r=CONTACTS.filter(c=>{if(n&&!like(c.firstName+' '+c.lastName,n))return false;if(ph&&ph.length>=5&&!like(c.phone,ph))return false;if(em&&!like(c.email,em))return false;if(at&&c.activeTxCount===0)return false;if(br&&c.branchId!==br)return false;return true;});
  const s=$('#contactSortBy').value;
  if(s==='NAME_ASC')r.sort((a,b)=>(a.firstName+a.lastName).localeCompare(b.firstName+b.lastName));
  else if(s==='NAME_DESC')r.sort((a,b)=>(b.firstName+b.lastName).localeCompare(a.firstName+a.lastName));
  renderContacts(r);
}
['contactFilterName','contactFilterPhone','contactFilterEmail'].forEach(id=>$('#'+id).addEventListener('input',filterContacts));
$('#contactFilterActiveTx').addEventListener('change',filterContacts);
$('#contactFilterBranch').addEventListener('change',filterContacts);
$('#contactSortBy').addEventListener('change',filterContacts);
$('#contactsClearFilters').addEventListener('click',()=>{$('#contactFilterName').value='';$('#contactFilterPhone').value='';$('#contactFilterEmail').value='';$('#contactFilterActiveTx').checked=false;$('#contactFilterBranch').value='';$('#contactSortBy').value='RECENT';filterContacts();});

// ─── PROPERTIES ───
function renderProperties(list){
  const el=$('#propertiesResultsList'),q=$('#propFilterAddress').value;
  if(!list.length){el.innerHTML=`<div class="empty-state"><div class="empty-state-icon">${I.property}</div><div class="empty-state-title">No properties found</div><div class="empty-state-text">No properties match your current filters.</div><button class="empty-state-action" onclick="$('#propertiesClearFilters').click()">Clear filters</button></div>`;$('#propertiesResultsCount').innerHTML=`<span class="count-number">0</span> properties found`;return;}
  el.innerHTML=list.map(p=>`<div class="result-card" data-entity="property"><div class="result-card-icon property">${I.property}</div><div class="result-card-body"><div class="result-card-title">${hl(p.addressLine1,q)}, ${p.city}</div><div class="result-card-subtitle">${p.postcode} · ${p.propertyType} · ${p.bedrooms} bed</div></div><div class="result-card-meta"><span class="result-card-detail">${fmtPrice(p.price,p.listingType)}</span><span class="result-card-badge ${badgeCls(p.listingStatus)}">${statusLbl(p.listingStatus)}</span></div></div>`).join('');
  $('#propertiesResultsCount').innerHTML=`<span class="count-number">${list.length}</span> properties found`;
}
const chips=id=>[...$$(`#${id} .chip.active`)].map(c=>c.dataset.value);
function filterProperties(){
  const addr=$('#propFilterAddress').value.trim(),pc=$('#propFilterPostcode').value.trim().replace(/\s/g,'').toUpperCase();
  let lt='';$$('#propListingType .toggle-btn').forEach(b=>{if(b.classList.contains('active'))lt=b.dataset.value;});
  const st=chips('propListingStatus'),pt=$('#propFilterType').value,bMin=parseInt($('#propBedroomsMin').value)||0,bMax=parseInt($('#propBedroomsMax').value)||999,pMin=parseInt($('#propPriceMin').value)||0,pMax=parseInt($('#propPriceMax').value)||999999999,br=$('#propFilterBranch').value;
  let r=PROPERTIES.filter(p=>{if(addr&&!like(p.addressLine1,addr)&&!like(p.city,addr))return false;if(pc&&!p.postcode.replace(/\s/g,'').startsWith(pc))return false;if(lt&&p.listingType!==lt)return false;if(st.length&&!st.includes(p.listingStatus))return false;if(pt&&p.propertyType!==pt)return false;if(p.bedrooms<bMin||p.bedrooms>bMax)return false;if(p.price<pMin||p.price>pMax)return false;if(br&&p.branchId!==br)return false;return true;});
  renderProperties(r);
}
['propFilterAddress','propFilterPostcode','propBedroomsMin','propBedroomsMax','propPriceMin','propPriceMax'].forEach(id=>$('#'+id).addEventListener('input',filterProperties));
['propFilterType','propFilterBranch','propSortBy'].forEach(id=>$('#'+id).addEventListener('change',filterProperties));
$$('#propListingType .toggle-btn').forEach(btn=>btn.addEventListener('click',()=>{$$('#propListingType .toggle-btn').forEach(b=>b.classList.remove('active'));btn.classList.add('active');$('#propPriceLabel').textContent=btn.dataset.value==='TO_LET'?'Rent (£ pcm)':'Price (£)';filterProperties();}));
$$('#propListingStatus .chip').forEach(c=>c.addEventListener('click',()=>{c.classList.toggle('active');filterProperties();}));
$('#propertiesClearFilters').addEventListener('click',()=>{$('#propFilterAddress').value='';$('#propFilterPostcode').value='';$$('#propListingType .toggle-btn').forEach(b=>b.classList.remove('active'));$$('#propListingType .toggle-btn')[0].classList.add('active');$$('#propListingStatus .chip').forEach((c,i)=>c.classList.toggle('active',i<3));$('#propFilterType').value='';$('#propBedroomsMin').value='';$('#propBedroomsMax').value='';$('#propPriceMin').value='';$('#propPriceMax').value='';$('#propFilterBranch').value='';$('#propSortBy').value='RECENT';$('#propPriceLabel').textContent='Price (£)';filterProperties();});

// ─── TRANSACTIONS ───
function renderTransactions(list){
  const el=$('#transactionsResultsList');
  if(!list.length){el.innerHTML=`<div class="empty-state"><div class="empty-state-icon">${I.transaction}</div><div class="empty-state-title">No transactions found</div><div class="empty-state-text">No transactions match your current filters.</div><button class="empty-state-action" onclick="$('#transactionsClearFilters').click()">Clear filters</button></div>`;$('#transactionsResultsCount').innerHTML=`<span class="count-number">0</span> transactions found`;return;}
  el.innerHTML=list.map(t=>`<div class="result-card" data-entity="transaction"><div class="result-card-icon transaction">${I.transaction}</div><div class="result-card-body"><div class="result-card-title">${t.contactName} — ${t.type}</div><div class="result-card-subtitle">${t.propertyAddress}</div></div><div class="result-card-meta"><span class="result-card-agent"><span class="agent-dot"></span>${t.assignedAgent}</span><span class="result-card-badge ${badgeCls(t.status)}">${statusLbl(t.status)}</span><span class="result-card-date">${t.createdAt}</span></div></div>`).join('');
  $('#transactionsResultsCount').innerHTML=`<span class="count-number">${list.length}</span> transactions found`;
}
function filterTransactions(){
  const cn=$('#txFilterContact').value.trim(),pr=$('#txFilterProperty').value.trim(),ty=chips('txTypeChips'),st=chips('txStatusChips'),ag=$('#txFilterAgent').value,br=$('#txFilterBranch').value;
  let r=TRANSACTIONS.filter(t=>{if(cn&&!like(t.contactName,cn))return false;if(pr&&!like(t.propertyAddress,pr))return false;if(ty.length&&!ty.includes(t.type))return false;if(st.length&&!st.includes(t.status))return false;if(ag&&t.assignedAgent!==$('#txFilterAgent').selectedOptions[0]?.text)return false;if(br&&t.branchId!==br)return false;return true;});
  renderTransactions(r);
}
['txFilterContact','txFilterProperty'].forEach(id=>$('#'+id).addEventListener('input',filterTransactions));
['txFilterAgent','txFilterBranch','txSortBy'].forEach(id=>$('#'+id).addEventListener('change',filterTransactions));
$$('#txTypeChips .chip,#txStatusChips .chip').forEach(c=>c.addEventListener('click',()=>{c.classList.toggle('active');filterTransactions();}));
$$('#txDatePresets .date-preset-btn').forEach(b=>b.addEventListener('click',()=>{$$('#txDatePresets .date-preset-btn').forEach(x=>x.classList.remove('active'));b.classList.add('active');$('#txCustomDateRange').classList.toggle('hidden',b.dataset.range!=='custom');filterTransactions();}));
$('#transactionsClearFilters').addEventListener('click',()=>{$('#txFilterContact').value='';$('#txFilterProperty').value='';$$('#txTypeChips .chip').forEach(c=>c.classList.remove('active'));$$('#txStatusChips .chip').forEach(c=>c.classList.toggle('active',c.dataset.value!=='COMPLETED'));$('#txFilterAgent').value='';$('#txFilterBranch').value='';$('#txSortBy').value='RECENT';$$('#txDatePresets .date-preset-btn').forEach(b=>b.classList.remove('active'));$('#txCustomDateRange').classList.add('hidden');filterTransactions();});

// ─── ACTIVITIES ───
function renderActivities(list){
  const el=$('#activitiesResultsList'),q=$('#actFilterKeyword').value;
  if(!list.length){el.innerHTML=`<div class="empty-state"><div class="empty-state-icon">${I.activity}</div><div class="empty-state-title">No activities found</div><div class="empty-state-text">No activities match your current filters.</div><button class="empty-state-action" onclick="$('#activitiesClearFilters').click()">Clear filters</button></div>`;$('#activitiesResultsCount').innerHTML=`<span class="count-number">0</span> activities found`;return;}
  el.innerHTML=list.map(a=>{const ic=a.type==='EMAIL'?I.email:a.type==='CALL'?I.call:a.type==='NOTE'?I.note:I.system;return`<div class="result-card" data-entity="activity"><div class="result-card-icon ${actCls(a.type)}">${ic}</div><div class="result-card-body"><div class="result-card-title">${hl(a.summary,q)}</div><div class="result-card-subtitle">${a.contactName} · ${a.type}</div></div><div class="result-card-meta"><span class="result-card-date">${a.date}</span></div></div>`;}).join('');
  $('#activitiesResultsCount').innerHTML=`<span class="count-number">${list.length}</span> activities found`;
}
function filterActivities(){
  const kw=$('#actFilterKeyword').value.trim(),ty=chips('actTypeChips'),cn=$('#actFilterContact').value.trim();
  let r=ACTIVITIES.filter(a=>{if(kw&&!like(a.summary,kw))return false;if(ty.length&&!ty.includes(a.type))return false;if(cn&&!like(a.contactName,cn))return false;return true;});
  renderActivities(r);
}
['actFilterKeyword','actFilterContact','actFilterTransaction'].forEach(id=>$('#'+id).addEventListener('input',filterActivities));
$$('#actTypeChips .chip').forEach(c=>c.addEventListener('click',()=>{c.classList.toggle('active');filterActivities();}));
$$('#actDatePresets .date-preset-btn').forEach(b=>b.addEventListener('click',()=>{$$('#actDatePresets .date-preset-btn').forEach(x=>x.classList.remove('active'));b.classList.add('active');$('#actCustomDateRange').classList.toggle('hidden',b.dataset.range!=='custom');filterActivities();}));
$('#activitiesClearFilters').addEventListener('click',()=>{$('#actFilterKeyword').value='';$('#actFilterContact').value='';$('#actFilterTransaction').value='';$$('#actTypeChips .chip').forEach(c=>c.classList.add('active'));$$('#actDatePresets .date-preset-btn').forEach(b=>b.classList.remove('active'));$('#actCustomDateRange').classList.add('hidden');filterActivities();});

// ─── INIT ───
filterContacts();filterProperties();filterTransactions();filterActivities();
