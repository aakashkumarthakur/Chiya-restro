/* ═══════════════════════════════════════════════
   Chiya Mantralaya & Restro — app.js
   20 Tables | Full Menu | Quantity Picker
   ═══════════════════════════════════════════════ */

// ── MENU DATA (from menu images) ─────────────────────────────────────────
const MENU = [
  {
    id: 'chicken', name: 'Chicken', emoji: '🍗',
    items: [
      { id: 'ch1',  name: 'Chicken Tass',     price: 250, variants: null },
      { id: 'ch2',  name: 'Chicken Curry',    price: 270, variants: null },
      { id: 'ch3',  name: 'Chicken Fry',      price: 250, variants: null },
      { id: 'ch4',  name: 'Chicken Chily',    price: 290, variants: null },
      { id: 'ch5',  name: 'Chicken Sekuwa',   price: 190, variants: null },
      { id: 'ch6',  name: 'Chicken Crispy',   price: 390, variants: null },
      { id: 'ch7',  name: 'Butter Chicken',   price: 400, variants: null },
      { id: 'ch8',  name: 'Smokey Chicken',   price: 350, variants: null },
      { id: 'ch9',  name: 'Chicken Sadheko',  price: 270, variants: null },
      { id: 'ch10', name: 'Chicken Rost',     price: 300, variants: [
        { label: 'Half Plate', price: 160 }, { label: 'Full Plate', price: 300 }
      ]},
      { id: 'ch11', name: 'Chicken Lolipop',  price: 360, variants: null },
      { id: 'ch12', name: 'Chicken Boneless', price: 300, variants: null },
    ]
  },
  {
    id: 'mutton', name: 'Mutton', emoji: '🥩',
    items: [
      { id: 'mt1', name: 'Mutton Tass',    price: 350, variants: null },
      { id: 'mt2', name: 'Mutton Fry',     price: 350, variants: null },
      { id: 'mt3', name: 'Mutton Curry',   price: 370, variants: null },
      { id: 'mt4', name: 'Mutton Chilly',  price: 390, variants: null },
      { id: 'mt5', name: 'Mutton Sekuwa',  price: 290, variants: null },
      { id: 'mt6', name: 'Mutton Sadheko', price: 370, variants: null },
      { id: 'mt7', name: 'Mutton Bhutan',  price: 390, variants: null },
    ]
  },
  {
    id: 'momo', name: 'Momo', emoji: '🥟',
    items: [
      { id: 'mo1', name: 'Veg Momo (Steam)',    price: 100, variants: [
        { label: 'Steam', price: 100 }, { label: 'Fried', price: 130 }, { label: 'Steam C. Momo', price: 170 }, { label: 'Fried C. Momo', price: 200 }, { label: 'Jhol Momo', price: 150 }, { label: 'Crunchy Momo', price: 200 }
      ]},
      { id: 'mo2', name: 'Chicken Momo',        price: 140, variants: [
        { label: 'Steam', price: 140 }, { label: 'Fried', price: 170 }, { label: 'Steam C. Momo', price: 220 }, { label: 'Fried C. Momo', price: 250 }, { label: 'Jhol Momo', price: 180 }, { label: 'Crunchy Momo', price: 250 }
      ]},
      { id: 'mo3', name: 'Mutton Momo',         price: 200, variants: [
        { label: 'Steam', price: 200 }, { label: 'Fried', price: 240 }, { label: 'Steam C. Momo', price: 250 }, { label: 'Fried C. Momo', price: 300 }, { label: 'Jhol Momo', price: 240 }, { label: 'Crunchy Momo', price: 290 }
      ]},
    ]
  },
  {
    id: 'snacks', name: 'Snacks', emoji: '🍟',
    items: [
      { id: 'sn1',  name: 'Aalu Fry',          price: 100, variants: null },
      { id: 'sn2',  name: 'Aalu Sadheko',      price: 90,  variants: null },
      { id: 'sn3',  name: 'Aalu Pakoda',       price: 50,  variants: null },
      { id: 'sn4',  name: 'Veg Pakoda',        price: 95,  variants: null },
      { id: 'sn5',  name: 'Moong Badi',        price: 145, variants: null },
      { id: 'sn6',  name: 'Jeera Aalu',        price: 90,  variants: null },
      { id: 'sn7',  name: 'French Fry',        price: 140, variants: null },
      { id: 'sn8',  name: 'Corn Fry',          price: 120, variants: null },
      { id: 'sn9',  name: 'Boli Corn',         price: 160, variants: null },
      { id: 'sn10', name: 'Boiled Egg',        price: 25,  variants: null },
      { id: 'sn11', name: 'Omlete',            price: 35,  variants: null },
      { id: 'sn12', name: 'Masala Omlet',      price: 50,  variants: null },
      { id: 'sn13', name: 'Egg Bhujuwa',       price: 60,  variants: null },
      { id: 'sn14', name: 'Kaju Fry',          price: 250, variants: null },
      { id: 'sn15', name: 'Plain Kaju',        price: 200, variants: null },
      { id: 'sn16', name: 'Salted Peanuts',    price: 90,  variants: null },
      { id: 'sn17', name: 'Peanuts Sadheko',   price: 120, variants: null },
      { id: 'sn18', name: 'Bhatmaas Sadheko',  price: 100, variants: null },
      { id: 'sn19', name: 'Bhatmaas Fry',      price: 90,  variants: null },
      { id: 'sn20', name: 'Chauchau Sadheko',  price: 60,  variants: null },
      { id: 'sn21', name: 'Onion Fry',         price: 50,  variants: null },
      { id: 'sn22', name: 'Lasoon Fry',        price: 75,  variants: null },
    ]
  },
  {
    id: 'paneer', name: 'Paneer', emoji: '🧀',
    items: [
      { id: 'pn1', name: 'Paneer Chili',       price: 350, variants: null },
      { id: 'pn2', name: 'Paneer Curry',       price: 350, variants: null },
      { id: 'pn3', name: 'Paneer Fry',         price: 320, variants: null },
      { id: 'pn4', name: 'Paneer Pakoda',      price: 290, variants: null },
      { id: 'pn5', name: 'Mushroom Chilli',    price: 300, variants: null },
      { id: 'pn6', name: 'Mushroom Pakoda',    price: 200, variants: null },
      { id: 'pn7', name: 'Mushroom Sadheko',   price: 190, variants: null },
    ]
  },
  {
    id: 'chaumin', name: 'Chaumin', emoji: '🍜',
    items: [
      { id: 'cm1', name: 'Veg Chaumin',        price: 100, variants: null },
      { id: 'cm2', name: 'Paneer Chaumin',     price: 180, variants: null },
      { id: 'cm3', name: 'Chicken Chaumin',    price: 160, variants: null },
      { id: 'cm4', name: 'Egg Chaumin',        price: 140, variants: null },
      { id: 'cm5', name: 'Mutton Chaumin',     price: 220, variants: null },
      { id: 'cm6', name: 'Mix Veg Chaumin',    price: 150, variants: null },
      { id: 'cm7', name: 'Mix Non Veg Chaumin',price: 200, variants: null },
    ]
  },
  {
    id: 'noodle', name: 'Noodle', emoji: '🍝',
    items: [
      { id: 'nd1', name: 'Noodle Veg',         price: 80,  variants: null },
      { id: 'nd2', name: 'Noodle Non Veg',     price: 160, variants: null },
      { id: 'nd3', name: 'Noodle Egg',         price: 120, variants: null },
    ]
  },
  {
    id: 'tea', name: 'Tea/Coffee', emoji: '☕',
    items: [
      { id: 'tc1', name: 'Milk Tea',           price: 25,  variants: null },
      { id: 'tc2', name: 'Black Tea',          price: 20,  variants: null },
      { id: 'tc3', name: 'Masala Tea',         price: 35,  variants: null },
      { id: 'tc4', name: 'Lemon Tea',          price: 25,  variants: null },
      { id: 'tc5', name: 'Milk Coffee',        price: 70,  variants: null },
      { id: 'tc6', name: 'Black Coffee',       price: 50,  variants: null },
      { id: 'tc7', name: 'Matka Tea',          price: 25,  variants: null },
    ]
  },
  {
    id: 'drinks', name: 'Cold Drinks', emoji: '🥤',
    items: [
      { id: 'dr1',  name: 'Coca Cola',         price: 60,  variants: null },
      { id: 'dr2',  name: 'Sprite',            price: 60,  variants: null },
      { id: 'dr3',  name: 'Mountain Dew',      price: 60,  variants: null },
      { id: 'dr4',  name: 'Fruiti',            price: 30,  variants: null },
      { id: 'dr5',  name: 'Fanta',             price: 60,  variants: null },
      { id: 'dr6',  name: 'Red Bull',          price: 160, variants: null },
      { id: 'dr7',  name: 'Red Bull Blue Can', price: 200, variants: null },
      { id: 'dr8',  name: 'Max Tiger',         price: 140, variants: null },
      { id: 'dr9',  name: 'Xtreme',            price: 140, variants: null },
      { id: 'dr10', name: 'Badam Drink',       price: 100, variants: null },
      { id: 'dr11', name: 'Amul Cool',         price: 60,  variants: null },
      { id: 'dr12', name: 'Lassi',             price: 100, variants: null },
    ]
  },
  {
    id: 'salad', name: 'Salad', emoji: '🥗',
    items: [
      { id: 'sl1', name: 'Fruit Salad',        price: 170, variants: null },
      { id: 'sl2', name: 'Green Salad',        price: 90,  variants: null },
    ]
  },
  {
    id: 'hukkah', name: 'Hukkah', emoji: '💨',
    items: [
      { id: 'hk1', name: 'Double Apple',       price: 325, variants: null },
      { id: 'hk2', name: 'Mint',               price: 325, variants: null },
      { id: 'hk3', name: 'Paan',               price: 325, variants: null },
      { id: 'hk4', name: 'Strawberry',         price: 325, variants: null },
      { id: 'hk5', name: 'Extra Coll',         price: 50,  variants: null },
    ]
  },
];

// ── CONFIG ───────────────────────────────────────────────────────────────
const TOTAL = 20;
const KEY   = 'chiyadesk_v3';

// ── STATE ────────────────────────────────────────────────────────────────
let orders   = {};     // { table_N: { items:[{id,name,variant,qty,price,total}], note, savedAt } }
let current  = null;   // current table key
let curItems = [];     // working order items
let curNote  = '';
let activeCat= MENU[0].id;
let deferredInstall = null;

// qty picker state
let qpItem    = null;
let qpVariant = null;
let qpQty     = 1;

// ── PERSISTENCE ──────────────────────────────────────────────────────────
function load()  { try { orders = JSON.parse(localStorage.getItem(KEY)||'{}'); } catch { orders={}; } }
function save()  { try { localStorage.setItem(KEY, JSON.stringify(orders)); } catch { toast('⚠ Storage full!'); } }

// ── CLOCK ────────────────────────────────────────────────────────────────
function tick() {
  const el = document.getElementById('clock');
  if (el) el.textContent = new Date().toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'});
}

// ── STATS ────────────────────────────────────────────────────────────────
function updateStats() {
  const active = Object.values(orders).filter(o => o.items?.length || o.note?.trim()).length;
  const items  = Object.values(orders).reduce((s,o)=>s+(o.items||[]).reduce((a,i)=>a+i.qty,0),0);
  setNum('sActive', active);
  setNum('sFree',   TOTAL - active);
  setNum('sItems',  items);
}

function setNum(id, v) {
  const el = document.getElementById(id);
  if (!el || el.textContent == v) return;
  el.style.transition = 'none'; el.style.color = 'var(--gold2)'; el.style.transform = 'scale(1.2)';
  setTimeout(() => { el.textContent = v; el.style.transition = 'color .4s, transform .4s'; el.style.color=''; el.style.transform=''; }, 120);
}

// ── TABLE GRID ───────────────────────────────────────────────────────────
function buildGrid() {
  const g = document.getElementById('tableGrid');
  g.innerHTML = '';
  for (let i = 1; i <= TOTAL; i++) g.appendChild(makeCard(i));
}

function makeCard(n) {
  const key = `table_${n}`;
  const ord = orders[key];
  const has = ord && (ord.items?.length || ord.note?.trim());
  const div = document.createElement('div');
  div.className = `tcard ${has ? 'occupied' : ''}`;
  div.id = `card_${key}`;
  const total = has ? calcTotal(ord.items) : 0;
  const preview = has ? buildPreviewText(ord) : '';
  div.innerHTML = `
    <div class="tc-label">Table</div>
    <div class="tc-num">${n < 10 ? '0'+n : n}</div>
    <span class="tc-status ${has?'occ':'free'}">${has?'● Active':'○ Free'}</span>
    ${has ? `<div class="tc-preview">${escHtml(preview)}</div>` : ''}
    <span class="tc-arrow">${has?'●':'→'}</span>
  `;
  div.addEventListener('click', () => openPanel(n));
  div.addEventListener('keydown', e => { if (e.key==='Enter'||e.key===' ') openPanel(n); });
  div.setAttribute('tabindex','0');
  div.setAttribute('role','button');
  div.setAttribute('aria-label',`Table ${n} ${has?'Active':'Free'}`);
  return div;
}

function buildPreviewText(ord) {
  const lines = (ord.items||[]).map(i=>`${i.qty}x ${i.name}${i.variant?' ('+i.variant+')':''}`);
  if (ord.note?.trim()) lines.push('📝 '+ord.note.trim().split('\n')[0]);
  return lines.join('\n');
}

function refreshCard(n) {
  const old = document.getElementById(`card_table_${n}`);
  if (old) old.replaceWith(makeCard(n));
}

function calcTotal(items) {
  return (items||[]).reduce((s,i)=>s+i.total,0);
}

// ── ORDER PANEL ──────────────────────────────────────────────────────────
function openPanel(n) {
  current  = `table_${n}`;
  const ord = orders[current];
  curItems = ord ? JSON.parse(JSON.stringify(ord.items||[])) : [];
  curNote  = ord?.note || '';

  document.getElementById('panelBadge').textContent = `T${n}`;
  document.getElementById('panelTitle').textContent  = `Table ${n}`;
  updatePanelSub();

  document.getElementById('noteArea').value = curNote;
  switchTab('menu', document.querySelector('.tab[data-tab="menu"]'));
  activeCat = MENU[0].id;
  renderCategories();
  renderItems();
  updateOrderBar();

  document.getElementById('mainOverlay').classList.add('active');
  document.getElementById('orderPanel').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closePanel() {
  document.getElementById('mainOverlay').classList.remove('active');
  document.getElementById('orderPanel').classList.remove('active');
  document.body.style.overflow = '';
  current = null;
}

document.getElementById('mainOverlay').addEventListener('click', closePanel);

function updatePanelSub() {
  const ord = orders[current];
  const el  = document.getElementById('panelSub');
  if (ord?.savedAt) el.textContent = `Last saved ${ord.savedAt}`;
  else el.textContent = 'No orders yet';
}

// ── TABS ─────────────────────────────────────────────────────────────────
function switchTab(id, btn) {
  document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(t=>t.classList.remove('active'));
  if (btn) btn.classList.add('active');
  else { const b = document.querySelector(`.tab[data-tab="${id}"]`); if(b) b.classList.add('active'); }
  const tc = document.getElementById(`tab-${id}`);
  if (tc) tc.classList.add('active');
  if (id === 'receipt') renderReceipt();
  if (id === 'note') {
    curNote = document.getElementById('noteArea').value;
  }
}

// ── CATEGORIES ───────────────────────────────────────────────────────────
function renderCategories() {
  const wrap = document.getElementById('catScroll');
  wrap.innerHTML = '';
  MENU.forEach(cat => {
    const pill = document.createElement('div');
    pill.className = `cat-pill ${cat.id === activeCat ? 'active' : ''}`;
    pill.innerHTML = `<span class="cat-emoji">${cat.emoji}</span><span class="cat-name">${cat.name}</span>`;
    pill.addEventListener('click', () => {
      activeCat = cat.id;
      document.querySelectorAll('.cat-pill').forEach(p=>p.classList.remove('active'));
      pill.classList.add('active');
      renderItems();
    });
    wrap.appendChild(pill);
  });
}

// ── ITEMS ────────────────────────────────────────────────────────────────
function renderItems() {
  const cat  = MENU.find(c => c.id === activeCat);
  const list = document.getElementById('itemList');
  if (!cat) { list.innerHTML=''; return; }
  list.innerHTML = '';
  cat.items.forEach(item => {
    const qtyInOrder = curItems.filter(i=>i.id===item.id).reduce((s,i)=>s+i.qty,0);
    const row = document.createElement('div');
    row.className = 'item-row';
    const priceLabel = item.variants
      ? `From Rs. ${Math.min(...item.variants.map(v=>v.price))}`
      : `Rs. ${item.price}`;
    row.innerHTML = `
      <div class="item-info">
        <div class="item-name">${item.name}</div>
        <div class="item-sub">${item.variants ? item.variants.map(v=>v.label).join(' · ') : ''}</div>
      </div>
      <div class="item-right">
        <div class="item-price">${priceLabel}</div>
        ${qtyInOrder > 0 ? `<span class="item-qty-badge">${qtyInOrder}</span>` : ''}
        <button class="add-btn" aria-label="Add ${item.name}">+</button>
      </div>
    `;
    row.querySelector('.add-btn').addEventListener('click', e => { e.stopPropagation(); openQty(item); });
    row.addEventListener('click', () => openQty(item));
    list.appendChild(row);
  });
}

// ── QTY PICKER ───────────────────────────────────────────────────────────
function openQty(item) {
  qpItem    = item;
  qpVariant = item.variants ? null : { label: null, price: item.price };
  qpQty     = 1;

  document.getElementById('qtyItemName').textContent  = item.name;
  document.getElementById('qtyItemPrice').textContent = item.variants
    ? `Rs. ${Math.min(...item.variants.map(v=>v.price))}+`
    : `Rs. ${item.price}`;

  const optsWrap = document.getElementById('qtyOptions');
  optsWrap.innerHTML = '';

  if (item.variants) {
    // Variant options
    const vDiv = document.createElement('div');
    vDiv.innerHTML = `<div class="field-label" style="padding:0 0 6px">Select Type</div>`;
    item.variants.forEach(v => {
      const opt = document.createElement('div');
      opt.className = 'qty-option';
      opt.innerHTML = `<span class="qo-label">${v.label}</span><span class="qo-price">Rs. ${v.price}</span>`;
      opt.addEventListener('click', () => {
        document.querySelectorAll('.qty-option').forEach(o=>o.classList.remove('selected'));
        opt.classList.add('selected');
        qpVariant = v;
      });
      vDiv.appendChild(opt);
    });
    optsWrap.appendChild(vDiv);
  }

  // Quantity stepper
  const stepDiv = document.createElement('div');
  stepDiv.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:14px 16px;background:var(--card);border:1px solid var(--border);border-radius:8px;margin-top:8px;';
  stepDiv.innerHTML = `
    <span style="font-family:'DM Mono',monospace;font-size:10px;color:var(--muted);text-transform:uppercase;letter-spacing:.1em;">Quantity</span>
    <div style="display:flex;align-items:center;gap:16px;">
      <button onclick="changeQty(-1)" style="width:36px;height:36px;background:var(--border);border:none;border-radius:50%;color:var(--ink);font-size:20px;cursor:pointer;display:flex;align-items:center;justify-content:center;">−</button>
      <span id="qtyNum" style="font-family:'Cinzel',serif;font-size:22px;color:var(--gold);min-width:24px;text-align:center;">1</span>
      <button onclick="changeQty(1)"  style="width:36px;height:36px;background:var(--gold);border:none;border-radius:50%;color:#1a1200;font-size:20px;cursor:pointer;display:flex;align-items:center;justify-content:center;">+</button>
    </div>
  `;
  optsWrap.appendChild(stepDiv);

  document.getElementById('qtyOverlay').classList.add('active');
  document.getElementById('qtyModal').classList.add('active');
}

function changeQty(delta) {
  qpQty = Math.max(1, qpQty + delta);
  const el = document.getElementById('qtyNum');
  if (el) el.textContent = qpQty;
}

function confirmQty() {
  if (qpItem.variants && !qpVariant) {
    toast('⚠ Please select a type first'); return;
  }
  const price = qpVariant ? qpVariant.price : qpItem.price;
  curItems.push({
    id:      qpItem.id,
    name:    qpItem.name,
    variant: qpVariant?.label || null,
    qty:     qpQty,
    price:   price,
    total:   price * qpQty,
  });
  closeQty();
  renderItems();
  updateOrderBar();
  toast(`✓ Added ${qpQty}x ${qpItem.name}${qpVariant?.label ? ' ('+qpVariant.label+')' : ''}`);
}

function closeQty() {
  document.getElementById('qtyOverlay').classList.remove('active');
  document.getElementById('qtyModal').classList.remove('active');
  qpItem = null; qpVariant = null; qpQty = 1;
}

document.getElementById('qtyOverlay').addEventListener('click', closeQty);

// ── ORDER BAR ────────────────────────────────────────────────────────────
function updateOrderBar() {
  const totalQty = curItems.reduce((s,i)=>s+i.qty, 0);
  const totalAmt = curItems.reduce((s,i)=>s+i.total, 0);
  document.getElementById('orderCount').textContent = `${totalQty} item${totalQty!==1?'s':''}`;
  document.getElementById('orderTotal').textContent = `Rs. ${totalAmt}`;
}

// ── RECEIPT ──────────────────────────────────────────────────────────────
function renderReceipt() {
  const wrap = document.getElementById('receiptWrap');
  // sync note from textarea
  curNote = document.getElementById('noteArea').value;

  if (!curItems.length && !curNote.trim()) {
    wrap.innerHTML = `<div class="receipt-empty">No items ordered yet.<br>Go to Menu tab to add items.</div>`;
    return;
  }

  const total = curItems.reduce((s,i)=>s+i.total,0);
  const lines = curItems.map(i => `
    <div class="receipt-line">
      <div class="rl-name">${i.name}${i.variant?' <span style="font-size:10px;color:var(--muted)">(${i.variant})</span>':''}</div>
      <div class="rl-qty">×${i.qty}</div>
      <div class="rl-price">Rs. ${i.total}</div>
    </div>
  `).join('');

  const noteHtml = curNote.trim()
    ? `<div class="receipt-note">📝 ${escHtml(curNote)}</div>` : '';

  wrap.innerHTML = `
    <div class="receipt-header">📋 Order Summary</div>
    ${lines}
    ${noteHtml}
    <div class="receipt-total"><span>Total</span><span>Rs. ${total}</span></div>
  `;
}

// ── SAVE / COMPLETE ───────────────────────────────────────────────────────
function saveOrder() {
  if (!current) return;
  curNote = document.getElementById('noteArea').value;
  if (!curItems.length && !curNote.trim()) {
    toast('⚠ Nothing to save'); return;
  }
  const now = new Date().toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'});
  orders[current] = { items: curItems, note: curNote, savedAt: now };
  save();
  updateStats();
  refreshCard(extractNum(current));
  updatePanelSub();
  if (navigator.vibrate) navigator.vibrate(60);
  toast(`✅ Saved — Table ${extractNum(current)}`);
}

function completeOrder() {
  if (!current) return;
  const n = extractNum(current);
  if (!confirm(`Mark Table ${n} as complete and clear all orders?`)) return;
  delete orders[current];
  save();
  curItems = []; curNote = '';
  document.getElementById('noteArea').value = '';
  updateOrderBar();
  updateStats();
  refreshCard(n);
  updatePanelSub();
  renderItems();
  toast(`🎉 Table ${n} cleared — ready for next guest!`);
  closePanel();
}

// ── APK DOWNLOAD ─────────────────────────────────────────────────────────
function downloadAPK() {
  // Generate a TWA-style launcher shortcut HTML wrapped as a downloadable
  // Since we can't compile a real APK here, we provide a WebAPK bookmark
  // and clear instructions, plus download a config file
  const manifest = {
    name: "Chiya Mantralaya & Restro",
    short_name: "ChiyaDesk",
    start_url: window.location.href,
    display: "standalone",
    theme_color: "#1a1200",
    background_color: "#1a1200"
  };

  // Create a helper HTML file that auto-redirects and shows install guide
  const html = `<!DOCTYPE html>
<html><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Install ChiyaDesk</title>
<meta name="theme-color" content="#1a1200"/>
<style>
body{font-family:sans-serif;background:#1a1200;color:#e8b923;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;text-align:center;padding:20px;}
h1{font-size:22px;margin-bottom:8px;}p{color:#9a8e60;font-size:14px;margin-bottom:20px;line-height:1.6;}
.btn{background:#e8b923;color:#1a1200;border:none;padding:14px 28px;border-radius:8px;font-size:15px;font-weight:700;cursor:pointer;margin:6px;display:block;width:100%;max-width:320px;}
.note{font-size:11px;color:#5a4a30;margin-top:12px;}
</style>
</head><body>
<img src="icons/apple-touch-icon.png" style="width:80px;border-radius:50%;border:2px solid #e8b923;margin-bottom:16px;" onerror="this.style.display='none'"/>
<h1>Install ChiyaDesk</h1>
<p>Open this link in your mobile browser and follow these steps to install the app on your device.</p>
<button class="btn" onclick="window.location='${window.location.origin}${window.location.pathname.replace('install.html','')}index.html'">Open App</button>
<p><strong>Android (Chrome):</strong><br>Tap ⋮ menu → "Add to Home screen"<br><br>
<strong>iPhone (Safari):</strong><br>Tap Share ⬆ → "Add to Home Screen"</p>
<p class="note">A native APK requires publishing to Google Play Store.<br>This PWA works identically to a native app when installed.</p>
</body></html>`;

  const blob = new Blob([html], { type: 'text/html' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'ChiyaDesk-Install.html';
  a.click();
  toast('📥 Install guide downloaded!');
}

// ── INSTALL GUIDE ─────────────────────────────────────────────────────────
let installDeferredPrompt = null;

window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  installDeferredPrompt = e;
  const btn = document.getElementById('androidInstallBtn');
  if (btn) { btn.style.background = 'var(--green)'; }
});

window.addEventListener('appinstalled', () => {
  installDeferredPrompt = null;
  hideInstall();
  toast('✅ ChiyaDesk installed!');
});

document.getElementById('androidInstallBtn')?.addEventListener('click', async () => {
  if (installDeferredPrompt) {
    installDeferredPrompt.prompt();
    const { outcome } = await installDeferredPrompt.userChoice;
    if (outcome === 'accepted') { installDeferredPrompt = null; hideInstall(); }
  } else {
    toast('Use Chrome ⋮ → Add to Home screen');
  }
});

function showInstall() {
  const ua = navigator.userAgent;
  const ios = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
  const android = /Android/.test(ua);
  const standalone = window.matchMedia('(display-mode:standalone)').matches || navigator.standalone;

  ['iAndroid','iIos','iDesktop'].forEach(id => document.getElementById(id).classList.remove('show'));
  document.getElementById('alreadyInstalled').classList.remove('show');

  if (standalone) document.getElementById('alreadyInstalled').classList.add('show');
  else if (ios)   document.getElementById('iIos').classList.add('show');
  else if (android) document.getElementById('iAndroid').classList.add('show');
  else { document.getElementById('iAndroid').classList.add('show'); document.getElementById('iDesktop').classList.add('show'); }

  document.getElementById('installOverlay').classList.add('active');
  document.getElementById('installPanel').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function hideInstall() {
  document.getElementById('installOverlay').classList.remove('active');
  document.getElementById('installPanel').classList.remove('active');
  document.body.style.overflow = '';
}

document.getElementById('installOverlay').addEventListener('click', hideInstall);

// ── DRAG DISMISS ──────────────────────────────────────────────────────────
(function () {
  const drag = document.getElementById('panelDrag');
  const panel = document.getElementById('orderPanel');
  let sy = 0, dy = 0, active = false;
  drag.addEventListener('touchstart', e => { sy = e.touches[0].clientY; active = true; panel.style.transition = 'none'; }, { passive: true });
  drag.addEventListener('touchmove', e => {
    if (!active) return;
    dy = e.touches[0].clientY - sy;
    if (dy > 0) panel.style.transform = `translateY(${dy}px)`;
  }, { passive: true });
  drag.addEventListener('touchend', () => {
    active = false; panel.style.transition = '';
    if (dy > 100) { panel.style.transform = ''; closePanel(); }
    else panel.style.transform = '';
    dy = 0;
  });
})();

// ── OFFLINE ───────────────────────────────────────────────────────────────
function onlineStatus() {
  document.getElementById('offlineBar').classList.toggle('show', !navigator.onLine);
}
window.addEventListener('online', onlineStatus);
window.addEventListener('offline', onlineStatus);
onlineStatus();

// ── SERVICE WORKER ────────────────────────────────────────────────────────
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

// ── TOAST ─────────────────────────────────────────────────────────────────
let toastT;
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg; el.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => el.classList.remove('show'), 2800);
}

// ── HELPERS ───────────────────────────────────────────────────────────────
function extractNum(key) { return key.replace('table_',''); }
function escHtml(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

// ── KEYBOARD ──────────────────────────────────────────────────────────────
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closePanel(); closeQty(); hideInstall(); }
  if ((e.ctrlKey||e.metaKey) && e.key === 's') { e.preventDefault(); if (current) saveOrder(); }
});

// ── INIT ──────────────────────────────────────────────────────────────────
(function init() {
  load();
  buildGrid();
  updateStats();
  tick();
  setInterval(tick, 30000);
})();
