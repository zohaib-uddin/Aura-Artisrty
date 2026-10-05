/* introduced by prompt fourteen */
// Aura Artistry — Client Portal Cockpit Engine

function getAuraPrefs() {
  try {
    const raw = localStorage.getItem('auraPrefs');
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

function saveAuraPrefs(prefs) {
  try {
    localStorage.setItem('auraPrefs', JSON.stringify(prefs));
  } catch (e) {}
}

export function initPortalEngine() {
  const root = document.getElementById('portal-root');
  if (!root) return;

  setupCallsignEditor();
  renderStatCounters();
  renderOrdersList();
  renderDownloadsShelf();
  renderCollectionsRow();
  renderNotificationsPanel();
  setupDemoStatusToggle();
}

function setupCallsignEditor() {
  const prefs = getAuraPrefs();
  const callsign = prefs.callsign || 'GUEST PILOT';

  const titleEl = document.getElementById('callsign-display-title');
  const inputEl = document.getElementById('callsign-input-field');
  const saveBtn = document.getElementById('save-callsign-btn');

  if (titleEl) titleEl.textContent = callsign;
  if (inputEl) inputEl.value = callsign;

  if (saveBtn && inputEl) {
    saveBtn.onclick = () => {
      const val = inputEl.value.trim().toUpperCase() || 'GUEST PILOT';
      prefs.callsign = val;
      saveAuraPrefs(prefs);

      if (titleEl) titleEl.textContent = val;
      showToast(`✎ Callsign saved: ${val}`);
    };
  }
}

function renderStatCounters() {
  const prefs = getAuraPrefs();
  const orders = prefs.savedOrders || [];
  const activeOrders = orders.filter(o => o.status !== 'Delivered').length || orders.length;
  const points = prefs.vipPoints || 0;
  const variants = (prefs.unlockedVariants || []).length;
  const cartCount = (prefs.cartItems || []).length;

  animateStatCount('stat-active-orders-count', activeOrders);
  animateStatCount('stat-lifetime-pts-count', points);
  animateStatCount('stat-collected-variants-count', variants);
  animateStatCount('stat-cart-items-count', cartCount);
}

function animateStatCount(id, endVal) {
  const el = document.getElementById(id);
  if (!el) return;

  let current = 0;
  const duration = 800;
  const stepTime = 20;
  const steps = duration / stepTime;
  const increment = endVal / steps;

  const timer = setInterval(() => {
    current += increment;
    if (current >= endVal) {
      el.textContent = endVal.toLocaleString();
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current).toLocaleString();
    }
  }, stepTime);
}

function renderOrdersList() {
  const container = document.getElementById('portal-orders-list');
  if (!container) return;

  const prefs = getAuraPrefs();
  const orders = prefs.savedOrders || [];

  if (orders.length === 0) {
    container.innerHTML = `
      <div class="p-8 sm:p-12 rounded-3xl bg-black/60 border border-cyan-500/30 text-center space-y-4">
        <div class="text-4xl">🛸</div>
        <h3 class="text-xl font-black text-white">Hangar Currently Empty</h3>
        <p class="text-xs font-mono-code text-cyan-200/70 max-w-md mx-auto">
          No active missions or store orders found in your pilot logs. Launch a custom mission wizard or browse our instant 3D asset vault.
        </p>
        <div class="flex flex-wrap items-center justify-center gap-4 pt-2">
          <a href="custom-order.html" class="px-5 py-2.5 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-black font-mono-code font-bold text-xs transition-colors">
            🔧 Start A Mission
          </a>
          <a href="../index.html#shop" class="px-5 py-2.5 rounded-2xl bg-black/80 border border-cyan-500/40 text-cyan-300 font-mono-code font-bold text-xs hover:bg-cyan-950/40 transition-colors">
            🛒 Browse The Store
          </a>
        </div>
      </div>
    `;
    return;
  }

  const callsign = prefs.callsign || 'GUEST PILOT';

  container.innerHTML = orders.map(ord => {
    const isConcept = ord.status === 'Concept';
    const isDesign = ord.status === 'Design';
    const isDelivery = ord.status === 'Delivery' || ord.status === 'Delivered';

    return `
      <div class="p-6 rounded-3xl bg-black/60 border border-cyan-500/30 space-y-6 shadow-xl">
        
        <!-- Header Row -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-cyan-500/20 pb-4">
          <div class="flex items-center gap-3">
            <span class="px-3 py-1 rounded-xl bg-cyan-950 text-cyan-300 font-mono-code font-bold text-xs border border-cyan-500/40">
              ${ord.id}
            </span>
            <div>
              <div class="font-bold text-white text-sm">${ord.title}</div>
              <div class="text-[10px] font-mono-code text-cyan-300/60">Ordered: ${ord.date} | Bill To: ${callsign}</div>
            </div>
          </div>
          <div class="text-right">
            <div class="text-xs font-mono-code text-cyan-300/70">TOTAL PRICE</div>
            <div class="text-xl font-black text-amber-300 font-mono-code">$${ord.total}</div>
          </div>
        </div>

        <!-- Status Progress Rail -->
        <div class="space-y-2">
          <div class="text-[10px] font-mono-code text-cyan-400 font-bold uppercase">MISSION STATUS TRAIL</div>
          <div class="flex items-center justify-between relative px-2">
            <!-- Connecting Rail Line -->
            <div class="absolute left-6 right-6 top-4 h-0.5 bg-cyan-950 z-0"></div>

            <!-- Node 1: Concept -->
            <div class="flex flex-col items-center gap-1 z-10">
              <div class="status-timeline-node ${isDesign || isDelivery ? 'status-node-completed' : 'status-node-active'}">
                ${isDesign || isDelivery ? '✓' : '01'}
              </div>
              <span class="text-[10px] font-mono-code font-bold ${isConcept ? 'text-cyan-300' : 'text-emerald-400'}">Concept</span>
            </div>

            <!-- Node 2: Design -->
            <div class="flex flex-col items-center gap-1 z-10">
              <div class="status-timeline-node ${isDelivery ? 'status-node-completed' : isDesign ? 'status-node-active' : 'status-node-pending'}">
                ${isDelivery ? '✓' : '02'}
              </div>
              <span class="text-[10px] font-mono-code font-bold ${isDesign ? 'text-cyan-300' : isDelivery ? 'text-emerald-400' : 'text-zinc-500'}">Design</span>
            </div>

            <!-- Node 3: Delivery -->
            <div class="flex flex-col items-center gap-1 z-10">
              <div class="status-timeline-node ${isDelivery ? 'status-node-completed' : 'status-node-pending'}">
                ${isDelivery ? '✓' : '03'}
              </div>
              <span class="text-[10px] font-mono-code font-bold ${isDelivery ? 'text-emerald-400' : 'text-zinc-500'}">Delivery</span>
            </div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="flex flex-wrap items-center justify-end gap-3 pt-2">
          <button data-invoice-id="${ord.id}" class="download-invoice-btn px-4 py-2 rounded-xl bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 font-mono-code text-xs font-bold hover:bg-cyan-900/60 transition-colors flex items-center gap-1.5">
            <span>📄</span>
            <span>View Invoice (.txt)</span>
          </button>
          
          <button data-chat-id="${ord.id}" class="continue-chat-btn px-4 py-2 rounded-xl bg-purple-950/80 border border-purple-500/40 text-purple-300 font-mono-code text-xs font-bold hover:bg-purple-900/60 transition-colors flex items-center gap-1.5">
            <span>🤖</span>
            <span>Continue Chat</span>
          </button>

          <button data-reorder-id="${ord.id}" class="reorder-btn px-4 py-2 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 font-mono-code text-xs font-bold hover:bg-emerald-900/60 transition-colors flex items-center gap-1.5">
            <span>🔄</span>
            <span>Reorder</span>
          </button>
        </div>

      </div>
    `;
  }).join('');

  // Attach handlers
  container.querySelectorAll('.download-invoice-btn').forEach(btn => {
    btn.onclick = () => generateInvoiceDownload(btn.dataset.invoiceId);
  });

  container.querySelectorAll('.continue-chat-btn').forEach(btn => {
    btn.onclick = () => {
      const modal = document.getElementById('chat-modal-shell');
      const input = document.getElementById('chat-input-text');
      if (modal) modal.classList.remove('hidden');
      if (input) {
        input.value = `Status update for order ${btn.dataset.chatId}?`;
        input.focus();
      }
    };
  });

  container.querySelectorAll('.reorder-btn').forEach(btn => {
    btn.onclick = () => {
      const ord = orders.find(o => o.id === btn.dataset.reorderId);
      if (ord) {
        prefs.cartItems = prefs.cartItems || [];
        prefs.cartItems.push({
          id: 'reorder-' + Date.now(),
          title: ord.title,
          price: ord.total,
          imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80'
        });
        saveAuraPrefs(prefs);
        renderStatCounters();
        showToast(`🛒 Reordered ${ord.title} into your cart!`);
      }
    };
  });
}

function setupDemoStatusToggle() {
  const btn = document.getElementById('advance-demo-status-btn');
  if (!btn) return;

  btn.onclick = () => {
    const prefs = getAuraPrefs();
    const orders = prefs.savedOrders || [];
    if (orders.length === 0) {
      showToast('⚠️ No active orders in hangar to advance status.');
      return;
    }

    // Find first non-delivery order
    const pendingOrd = orders.find(o => o.status !== 'Delivery' && o.status !== 'Delivered');
    if (!pendingOrd) {
      showToast('🎉 All orders are already in final Delivery status!');
      return;
    }

    if (pendingOrd.status === 'Concept') {
      pendingOrd.status = 'Design';
    } else if (pendingOrd.status === 'Design') {
      pendingOrd.status = 'Delivery';
    }

    // Add notification
    if (!prefs.notifications) prefs.notifications = [];
    prefs.notifications.unshift({
      id: 'notif-' + Date.now(),
      text: `Order ${pendingOrd.id} advanced to ${pendingOrd.status} node!`,
      time: 'Just now'
    });

    saveAuraPrefs(prefs);
    renderOrdersList();
    renderDownloadsShelf();
    renderNotificationsPanel();
    showToast(`⚡ Order ${pendingOrd.id} advanced to ${pendingOrd.status}!`);
  };
}

function generateInvoiceDownload(orderId) {
  const prefs = getAuraPrefs();
  const orders = prefs.savedOrders || [];
  const ord = orders.find(o => o.id === orderId) || {
    id: orderId,
    title: 'Custom Mission Asset Suite',
    total: 150,
    date: new Date().toLocaleDateString(),
    items: ['Base Service: $150']
  };

  const callsign = prefs.callsign || 'GUEST PILOT';

  const content = `=====================================================
            AURA ARTISTRY INVOICE
=====================================================
Invoice ID:   ${ord.id}
Date:         ${ord.date}
Bill To:      ${callsign}
Status:       PAID / CONFIRMED
=====================================================
ITEMIZED BREAKDOWN:
- ${ord.title}: $${ord.total}
  ${(ord.items || []).join('\n  ')}

-----------------------------------------------------
TOTAL AMOUNT: $${ord.total}.00
=====================================================
THANK YOU FOR CREATING WITH AURA ARTISTRY!
License: Includes Full Commercial Usage IP Rights.
For support: hello@auraartistry.io
=====================================================`;

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `AURA_ARTISTRY_INVOICE_${ord.id}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  showToast(`📄 Downloaded invoice AURA_ARTISTRY_INVOICE_${ord.id}.txt`);
}

function renderDownloadsShelf() {
  const container = document.getElementById('downloads-shelf-grid');
  if (!container) return;

  const prefs = getAuraPrefs();
  const orders = prefs.savedOrders || [];
  const delivered = orders.filter(o => o.status === 'Delivery' || o.status === 'Delivered');

  if (delivered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full p-6 rounded-2xl bg-black/40 border border-cyan-500/20 text-center space-y-2">
        <div class="text-2xl">🔒</div>
        <div class="font-bold text-white text-xs">Delivered Asset Shelf Locked</div>
        <div class="text-[10px] font-mono-code text-cyan-300/60">
          Once an order reaches "Delivery" status, 4K renders, press kits, and licenses will unlock here.
        </div>
      </div>
    `;
    return;
  }

  const files = [
    { name: 'press-kit.txt', title: 'Creator Press Kit & Assets', desc: '4K key art specs & logo PNGs' },
    { name: 'license.txt', title: 'Commercial IP Rights License', desc: 'Full commercial monetization certificate' },
    { name: 'care-guide.txt', title: '3D Rig Care & OBS Guide', desc: 'VSeeFace & Streamlabs setup manual' }
  ];

  container.innerHTML = files.map(f => `
    <div class="download-file-card space-y-2">
      <div class="flex items-center justify-between">
        <span class="text-xl">📦</span>
        <span class="text-[10px] font-mono-code text-emerald-400 font-bold bg-emerald-950 px-2 py-0.5 rounded-full border border-emerald-500/30">READY</span>
      </div>
      <div>
        <div class="font-bold text-white text-xs">${f.title}</div>
        <div class="text-[10px] font-mono-code text-cyan-300/70">${f.desc}</div>
      </div>
      <button data-file-name="${f.name}" class="download-asset-file-btn w-full mt-2 py-2 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 font-mono-code font-bold text-xs rounded-xl border border-cyan-400/40 transition-colors">
        Download ${f.name}
      </button>
    </div>
  `).join('');

  container.querySelectorAll('.download-asset-file-btn').forEach(btn => {
    btn.onclick = () => downloadAssetFile(btn.dataset.fileName);
  });
}

function downloadAssetFile(fileName) {
  let content = `AURA ARTISTRY FILE DELIVERABLE\nFile: ${fileName}\nDownloaded: ${new Date().toLocaleString()}\n\nThank you for choosing Aura Artistry! All assets in this package are licensed for full commercial broadcasting and production.`;

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  showToast(`📥 Downloaded ${fileName}`);
}

function renderCollectionsRow() {
  const container = document.getElementById('collections-chips-row');
  if (!container) return;

  const prefs = getAuraPrefs();
  const variants = prefs.unlockedVariants || ['Gold Foil Cyber', 'Nebula Glow 3D'];
  const rewards = prefs.redeemedRewards || ['VIP Beta Access Pass'];

  container.innerHTML = `
    ${variants.map(v => `
      <a href="../index.html#shop" class="px-3 py-1.5 rounded-full bg-amber-950/60 border border-amber-500/40 text-amber-300 font-mono-code text-xs font-bold hover:bg-amber-900/60 transition-colors flex items-center gap-1">
        <span>✨ Variant:</span>
        <span>${v}</span>
      </a>
    `).join('')}

    ${rewards.map(r => `
      <a href="vip.html" class="px-3 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/40 text-purple-300 font-mono-code text-xs font-bold hover:bg-purple-900/60 transition-colors flex items-center gap-1">
        <span>👑 Reward:</span>
        <span>${r}</span>
      </a>
    `).join('')}
  `;
}

function renderNotificationsPanel() {
  const container = document.getElementById('notifications-panel-list');
  const clearBtn = document.getElementById('clear-notifications-btn');
  if (!container) return;

  const prefs = getAuraPrefs();
  const notifs = prefs.notifications || [
    { id: '1', text: 'Welcome to your Client Portal Mission Control!', time: '10m ago' }
  ];

  container.innerHTML = notifs.map(n => `
    <div class="notification-item-card flex items-center justify-between gap-3 text-xs font-mono-code">
      <div class="text-cyan-200">${n.text}</div>
      <span class="text-[10px] text-cyan-300/50 whitespace-nowrap">${n.time}</span>
    </div>
  `).join('');

  if (clearBtn) {
    clearBtn.onclick = () => {
      prefs.notifications = [];
      saveAuraPrefs(prefs);
      renderNotificationsPanel();
      showToast('System logs cleared');
    };
  }
}

function showToast(msg) {
  const toast = document.createElement('div');
  toast.className = 'fixed bottom-8 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl bg-black/90 border border-cyan-500/50 text-cyan-300 font-mono-code text-xs shadow-2xl transition-all duration-300 transform translate-y-4 opacity-0';
  toast.textContent = msg;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-4', 'opacity-0');
  });

  setTimeout(() => {
    toast.classList.add('opacity-0');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}
