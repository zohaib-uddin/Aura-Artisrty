/* introduced by prompt fourteen */
// Aura Artistry — Custom Order Studio Logic Engine

import { rateMenu, orderOptionsCatalog, DROP_TARGET_DATE } from './data.js';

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

let wizardState = {
  step: 1,
  highestCompletedStep: 1,
  serviceId: 'logo-design',
  scopeOptions: {},
  swatch: 'nebula',
  vibe: 'Cinematic',
  mascot: false,
  references: '',
  timeline: 'standard',
  discountCode: '',
  pilotName: '',
  pilotEmail: '',
  pilotDiscord: '',
  pilotNotes: ''
};

let currentDisplayedTotal = 0;

export function initOrderEngine() {
  const root = document.getElementById('custom-order-root');
  if (!root) return;

  // Load draft from local storage
  const prefs = getAuraPrefs();
  if (prefs.orderDraft) {
    wizardState = { ...wizardState, ...prefs.orderDraft };
  }

  // Handle URL slug parameter e.g. ?slug=vtuber-rig
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug');
  if (slug) {
    const matched = rateMenu.find(s => s.slug === slug || s.id === slug);
    if (matched) {
      wizardState.serviceId = matched.id;
    }
  }

  renderServicesGrid();
  renderScopeOptions();
  setupStyleStep();
  setupTimelineStep();
  setupFormFields();
  setupWizardNavigation();
  setupDiscountInput();

  updateTimelineDates();
  recalculateQuote();
  goToStep(wizardState.step || 1);
}

function renderServicesGrid() {
  const grid = document.getElementById('service-cards-grid');
  if (!grid) return;

  grid.innerHTML = rateMenu.map(svc => {
    const isSelected = svc.id === wizardState.serviceId;
    return `
      <button type="button" data-svc-id="${svc.id}" class="service-card-btn text-left p-4 rounded-2xl bg-black/60 border ${isSelected ? 'border-cyan-400 ring-2 ring-cyan-500/50 bg-cyan-950/20' : 'border-cyan-500/20 hover:border-cyan-400/50'} transition-all space-y-2">
        <div class="flex items-center justify-between">
          <span class="text-2xl">${svc.icon}</span>
          <span class="text-xs font-mono-code font-bold text-amber-300">$${svc.basePrice}</span>
        </div>
        <div>
          <div class="font-bold text-white text-xs">${svc.name}</div>
          <div class="text-[10px] font-mono-code text-cyan-300/70 line-clamp-1">${svc.desc}</div>
        </div>
      </button>
    `;
  }).join('');

  grid.querySelectorAll('.service-card-btn').forEach(btn => {
    btn.onclick = () => {
      wizardState.serviceId = btn.dataset.svcId;
      wizardState.scopeOptions = {}; // Reset scope on service change
      renderServicesGrid();
      renderScopeOptions();
      recalculateQuote();
      saveDraftToPrefs();
    };
  });
}

function renderScopeOptions() {
  const container = document.getElementById('scope-options-container');
  if (!container) return;

  const catalog = orderOptionsCatalog[wizardState.serviceId] || orderOptionsCatalog['defaultOptions'];

  container.innerHTML = catalog.map(opt => {
    if (opt.type === 'select') {
      const selectedVal = wizardState.scopeOptions[opt.id] || 0;
      return `
        <div class="p-4 rounded-2xl bg-black/40 border border-cyan-500/20 space-y-2">
          <div class="flex justify-between text-xs font-mono-code font-bold text-cyan-300">
            <span>${opt.label}</span>
          </div>
          <select data-opt-id="${opt.id}" class="scope-select-input w-full bg-black/80 border border-cyan-500/30 rounded-xl px-3 py-2 text-xs text-white font-mono-code focus:outline-none focus:border-cyan-400">
            ${opt.options.map((o, idx) => `<option value="${o.price}" ${idx === selectedVal ? 'selected' : ''}>${o.label}</option>`).join('')}
          </select>
        </div>
      `;
    } else {
      const isChecked = !!wizardState.scopeOptions[opt.id];
      return `
        <label class="flex items-center justify-between p-4 rounded-2xl bg-black/40 border border-cyan-500/20 cursor-pointer hover:border-cyan-400/40 transition-colors">
          <div class="flex items-center gap-3">
            <input type="checkbox" data-opt-id="${opt.id}" data-opt-price="${opt.price}" ${isChecked ? 'checked' : ''} class="scope-checkbox-input accent-cyan-400 w-4 h-4">
            <div>
              <div class="font-bold text-white text-xs">${opt.label}</div>
              <div class="text-[10px] font-mono-code text-cyan-300/70">Optional add-on</div>
            </div>
          </div>
          <span class="text-xs font-mono-code font-bold text-amber-300">+ $${opt.price}</span>
        </label>
      `;
    }
  }).join('');

  // Attach handlers
  container.querySelectorAll('.scope-checkbox-input').forEach(chk => {
    chk.onchange = () => {
      wizardState.scopeOptions[chk.dataset.optId] = chk.checked ? parseInt(chk.dataset.optPrice, 10) : 0;
      recalculateQuote();
      saveDraftToPrefs();
    };
  });

  container.querySelectorAll('.scope-select-input').forEach(sel => {
    sel.onchange = () => {
      wizardState.scopeOptions[sel.dataset.optId] = parseInt(sel.value, 10) || 0;
      recalculateQuote();
      saveDraftToPrefs();
    };
  });
}

function setupStyleStep() {
  // Swatches
  const swatchBtns = document.querySelectorAll('.swatch-btn');
  const sidebar = document.getElementById('quote-summary-sidebar');
  const badge = document.getElementById('summary-swatch-badge');

  swatchBtns.forEach(btn => {
    btn.onclick = () => {
      const swatchName = btn.dataset.swatch;
      wizardState.swatch = swatchName;

      swatchBtns.forEach(b => {
        b.className = 'swatch-btn p-3 rounded-2xl bg-black/60 border border-cyan-500/30 text-left space-y-1 hover:border-cyan-400';
      });
      btn.className = `swatch-btn active p-3 rounded-2xl bg-black/60 border-2 border-${swatchName === 'aurora' ? 'emerald' : swatchName === 'sunset' ? 'rose' : swatchName === 'noir' ? 'zinc' : 'purple'}-500 text-left space-y-1`;

      if (sidebar) {
        sidebar.className = `aura-glass p-6 sm:p-8 rounded-3xl border border-cyan-500/30 space-y-6 sticky top-28 shadow-2xl theme-swatch-${swatchName}`;
      }
      if (badge) {
        badge.textContent = `${swatchName.toUpperCase()} Theme`;
      }

      saveDraftToPrefs();
    };
  });

  // Vibes
  const vibeBtns = document.querySelectorAll('.vibe-btn');
  vibeBtns.forEach(btn => {
    btn.onclick = () => {
      wizardState.vibe = btn.dataset.vibe;
      vibeBtns.forEach(b => {
        b.className = 'vibe-btn px-3.5 py-1.5 rounded-full text-xs font-mono-code bg-black/60 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/20';
      });
      btn.className = 'vibe-btn active px-3.5 py-1.5 rounded-full text-xs font-mono-code bg-cyan-500 text-black font-bold border border-cyan-400';
      saveDraftToPrefs();
    };
  });

  // Mascot toggle
  const mascotChk = document.getElementById('mascot-toggle-checkbox');
  if (mascotChk) {
    mascotChk.checked = wizardState.mascot;
    mascotChk.onchange = () => {
      wizardState.mascot = mascotChk.checked;
      recalculateQuote();
      saveDraftToPrefs();
    };
  }

  // References
  const refArea = document.getElementById('reference-links-text');
  if (refArea) {
    refArea.value = wizardState.references || '';
    refArea.oninput = () => {
      wizardState.references = refArea.value;
      saveDraftToPrefs();
    };
  }
}

function setupTimelineStep() {
  const radios = document.querySelectorAll('input[name="timeline-tier"]');
  radios.forEach(radio => {
    if (radio.value === wizardState.timeline) radio.checked = true;
    radio.onchange = () => {
      wizardState.timeline = radio.value;
      recalculateQuote();
      saveDraftToPrefs();
    };
  });
}

function updateTimelineDates() {
  const now = new Date();
  
  const formatDate = (days) => {
    const d = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const stdEl = document.getElementById('date-est-standard');
  const priEl = document.getElementById('date-est-priority');
  const rshEl = document.getElementById('date-est-rush');

  if (stdEl) stdEl.textContent = `Est: ${formatDate(10)}`;
  if (priEl) priEl.textContent = `Est: ${formatDate(5)}`;
  if (rshEl) rshEl.textContent = `Est: ${formatDate(2)}`;
}

function setupFormFields() {
  const nameEl = document.getElementById('pilot-name-input');
  const emailEl = document.getElementById('pilot-email-input');
  const discEl = document.getElementById('pilot-discord-input');
  const notesEl = document.getElementById('pilot-notes-input');

  if (nameEl) {
    nameEl.value = wizardState.pilotName || '';
    nameEl.oninput = () => { wizardState.pilotName = nameEl.value; saveDraftToPrefs(); };
  }
  if (emailEl) {
    emailEl.value = wizardState.pilotEmail || '';
    emailEl.oninput = () => { wizardState.pilotEmail = emailEl.value; saveDraftToPrefs(); };
  }
  if (discEl) {
    discEl.value = wizardState.pilotDiscord || '';
    discEl.oninput = () => { wizardState.pilotDiscord = discEl.value; saveDraftToPrefs(); };
  }
  if (notesEl) {
    notesEl.value = wizardState.pilotNotes || '';
    notesEl.oninput = () => { wizardState.pilotNotes = notesEl.value; saveDraftToPrefs(); };
  }

  const saveBtn = document.getElementById('save-draft-btn');
  if (saveBtn) {
    saveBtn.onclick = () => {
      saveDraftToPrefs();
      showToast('💾 Mission Draft Saved to Cockpit memory!');
    };
  }

  const sendBtn = document.getElementById('send-mission-btn');
  if (sendBtn) {
    sendBtn.onclick = submitMissionOrder;
  }
}

function setupDiscountInput() {
  const input = document.getElementById('order-discount-input');
  const applyBtn = document.getElementById('apply-code-btn');
  const feedback = document.getElementById('discount-feedback-msg');

  if (!applyBtn || !input) return;

  applyBtn.onclick = () => {
    const code = input.value.trim().toUpperCase();
    if (code === 'SAVE5') {
      wizardState.discountCode = 'SAVE5';
      feedback.textContent = '✓ SAVE5 Applied ($5 Discount)';
      feedback.className = 'text-[10px] font-mono-code text-emerald-400 font-bold';
      feedback.classList.remove('hidden');
    } else if (code === 'DROP10') {
      const diff = new Date(DROP_TARGET_DATE).getTime() - Date.now();
      if (diff > -86400000 * 7) { // Active drop period
        wizardState.discountCode = 'DROP10';
        feedback.textContent = '✓ DROP10 Applied ($10 Drop Pass Discount)';
        feedback.className = 'text-[10px] font-mono-code text-amber-300 font-bold';
        feedback.classList.remove('hidden');
      } else {
        feedback.textContent = '✕ DROP10 is only valid during live drop windows!';
        feedback.className = 'text-[10px] font-mono-code text-rose-400';
        feedback.classList.remove('hidden');
      }
    } else {
      wizardState.discountCode = '';
      feedback.textContent = '✕ Invalid promo code. Try SAVE5 or DROP10.';
      feedback.className = 'text-[10px] font-mono-code text-rose-400';
      feedback.classList.remove('hidden');
    }

    recalculateQuote();
    saveDraftToPrefs();
  };
}

function recalculateQuote() {
  const service = rateMenu.find(s => s.id === wizardState.serviceId) || rateMenu[0];
  const basePrice = service.basePrice;

  let optionsTotal = 0;
  Object.values(wizardState.scopeOptions).forEach(val => {
    if (typeof val === 'number') optionsTotal += val;
  });

  if (wizardState.mascot) optionsTotal += 50;

  let multiplier = 1.0;
  if (wizardState.timeline === 'priority') multiplier = 1.25;
  if (wizardState.timeline === 'rush') multiplier = 1.5;

  const subtotal = (basePrice + optionsTotal) * multiplier;

  let discount = 0;
  if (wizardState.discountCode === 'SAVE5') discount = 5;
  if (wizardState.discountCode === 'DROP10') discount = 10;

  const finalTotal = Math.max(0, Math.round(subtotal - discount));

  // Update Sidebar DOM
  const baseEl = document.getElementById('summary-base-val');
  const scopeEl = document.getElementById('summary-scope-val');
  const lineEl = document.getElementById('summary-timeline-val');
  const discRow = document.getElementById('summary-discount-row');
  const discVal = document.getElementById('summary-discount-val');
  const ptsEl = document.getElementById('summary-points-preview');

  if (baseEl) baseEl.textContent = `$${basePrice}`;
  if (scopeEl) scopeEl.textContent = `$${optionsTotal}`;
  if (lineEl) lineEl.textContent = `x${multiplier.toFixed(2)}`;

  if (discount > 0 && discRow && discVal) {
    discRow.classList.remove('hidden');
    discVal.textContent = `-$${discount}`;
  } else if (discRow) {
    discRow.classList.add('hidden');
  }

  if (ptsEl) ptsEl.textContent = `+${finalTotal} VIP PTS Preview`;

  // Animate total ticker over 300ms
  const totalEl = document.getElementById('summary-total-price');
  if (totalEl) {
    animateValue(totalEl, currentDisplayedTotal, finalTotal, 300);
    currentDisplayedTotal = finalTotal;
  }
}

function animateValue(obj, start, end, duration) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const current = Math.floor(progress * (end - start) + start);
    obj.textContent = `$${current}`;
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}

function setupWizardNavigation() {
  const tabs = document.querySelectorAll('#wizard-progress-rail button');

  tabs.forEach(tab => {
    tab.onclick = () => {
      const stepNum = parseInt(tab.dataset.step, 10);
      if (stepNum <= wizardState.highestCompletedStep || stepNum === 1) {
        goToStep(stepNum);
      }
    };
  });

  // Next / Prev buttons
  const bindNav = (btnId, targetStep) => {
    const btn = document.getElementById(btnId);
    if (btn) btn.onclick = () => goToStep(targetStep);
  };

  bindNav('next-step-btn-1', 2);
  bindNav('prev-step-btn-2', 1);
  bindNav('next-step-btn-2', 3);
  bindNav('prev-step-btn-3', 2);
  bindNav('next-step-btn-3', 4);
  bindNav('prev-step-btn-4', 3);
  bindNav('next-step-btn-4', 5);
  bindNav('prev-step-btn-5', 4);
}

function goToStep(stepNum) {
  wizardState.step = stepNum;
  if (stepNum > wizardState.highestCompletedStep) {
    wizardState.highestCompletedStep = stepNum;
  }

  // Update panels
  for (let i = 1; i <= 5; i++) {
    const panel = document.getElementById(`step-panel-${i}`);
    if (panel) {
      if (i === stepNum) {
        panel.classList.remove('wizard-step-hidden');
      } else {
        panel.classList.add('wizard-step-hidden');
      }
    }
  }

  // Update tabs
  const tabs = document.querySelectorAll('#wizard-progress-rail button');
  tabs.forEach(tab => {
    const s = parseInt(tab.dataset.step, 10);
    tab.className = `step-rail-item text-left p-3 rounded-2xl transition-all min-w-[130px] lg:min-w-0 ${
      s === stepNum
        ? 'step-active bg-black/60 border border-cyan-500/40'
        : s < wizardState.highestCompletedStep || s === 1
        ? 'step-completed bg-black/50 border border-emerald-500/30'
        : 'step-locked bg-black/40 border border-zinc-800'
    }`;
  });

  // Focus heading
  const heading = document.getElementById(`step-heading-${stepNum}`);
  if (heading) heading.focus();

  saveDraftToPrefs();
}

function submitMissionOrder() {
  const nameEl = document.getElementById('pilot-name-input');
  const emailEl = document.getElementById('pilot-email-input');

  if (!nameEl.value.trim() || !emailEl.value.trim()) {
    showToast('⚠️ Please enter your Callsign Name and Email!');
    goToStep(5);
    return;
  }

  const service = rateMenu.find(s => s.id === wizardState.serviceId) || rateMenu[0];
  const orderId = `AUR-${Math.floor(1000 + Math.random() * 9000)}`;
  const total = currentDisplayedTotal;

  // Save new order to auraPrefs
  const prefs = getAuraPrefs();
  if (!prefs.savedOrders) prefs.savedOrders = [];

  const newOrder = {
    id: orderId,
    title: service.name,
    total: total,
    status: 'Concept',
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    items: [
      `Base: ${service.name} ($${service.basePrice})`,
      `Pacing: ${wizardState.timeline.toUpperCase()}`,
      `Vibe: ${wizardState.vibe}`,
      `Theme: ${wizardState.swatch.toUpperCase()}`
    ],
    pilotName: nameEl.value.trim(),
    pilotEmail: emailEl.value.trim()
  };

  prefs.savedOrders.unshift(newOrder);

  // Add VIP points
  prefs.vipPoints = (prefs.vipPoints || 0) + total;

  // Add notification
  if (!prefs.notifications) prefs.notifications = [];
  prefs.notifications.unshift({
    id: 'notif-' + Date.now(),
    text: `New Mission request submitted: ${orderId} (${service.name})`,
    time: 'Just now'
  });

  // Clear draft
  delete prefs.orderDraft;
  saveAuraPrefs(prefs);

  // Build mailto breakdown
  const body = `AURA ARTISTRY MISSION REQUEST\n\nOrder ID: ${orderId}\nCallsign: ${nameEl.value}\nEmail: ${emailEl.value}\nService: ${service.name}\nTotal Quote: $${total}\nPacing: ${wizardState.timeline}\nVibe: ${wizardState.vibe}\nNotes: ${wizardState.pilotNotes || 'None'}\n\nGenerated via Custom Order Studio Wizard.`;

  const mailtoUrl = `mailto:hello@auraartistry.io?subject=${encodeURIComponent(`Mission Request ${orderId} - ${service.name}`)}&body=${encodeURIComponent(body)}`;

  window.location.href = mailtoUrl;

  showToast(`🚀 Mission ${orderId} dispatched! Redirecting to Portal...`);
  setTimeout(() => {
    window.location.href = 'portal.html#orders';
  }, 1200);
}

function saveDraftToPrefs() {
  const prefs = getAuraPrefs();
  prefs.orderDraft = wizardState;
  saveAuraPrefs(prefs);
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
