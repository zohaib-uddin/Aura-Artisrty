/* introduced by prompt thirteen */
// Aura Artistry — Time-Gated Drops & Countdown Engine Logic

import { DROP_TARGET_DATE, dropsData } from './data.js';

// Local storage helper
function getAuraPrefs() {
  try {
    const raw = localStorage.getItem('auraPrefs');
    return raw ? JSON.parse(raw) : { vipPoints: 450, notifiedDrops: [], waitlistVotes: {} };
  } catch (e) {
    return { vipPoints: 450, notifiedDrops: [], waitlistVotes: {} };
  }
}

function saveAuraPrefs(prefs) {
  try {
    localStorage.setItem('auraPrefs', JSON.stringify(prefs));
  } catch (e) {}
}

let lastAnnouncedSecond = 0;

export function initDropsEngine() {
  const featContainer = document.getElementById('featured-drop-card-container');
  const upcomingGrid = document.getElementById('upcoming-drops-grid');
  const archiveGrid = document.getElementById('archive-drops-grid');

  if (!featContainer) return; // Not on drops page

  // Initial render
  renderFeaturedDrop(featContainer);
  renderUpcomingDrops(upcomingGrid);
  renderArchiveDrops(archiveGrid);

  // Check URL hash for #notify
  if (window.location.hash === '#notify') {
    setTimeout(() => {
      toggleNotifyDrop(dropsData.featured.id);
    }, 300);
  }

  // Shared 1-second interval timer driving all countdowns
  setInterval(updateAllCountdowns, 1000);
  updateAllCountdowns(); // Run immediately
}

function toggleNotifyDrop(dropId) {
  const prefs = getAuraPrefs();
  if (!prefs.notifiedDrops) prefs.notifiedDrops = [];

  const index = prefs.notifiedDrops.indexOf(dropId);
  if (index >= 0) {
    prefs.notifiedDrops.splice(index, 1);
    showToast('Notification alert cancelled for this drop.');
  } else {
    prefs.notifiedDrops.push(dropId);
    showToast('🔔 Alert set! We will notify you when this vault opens!');
  }
  saveAuraPrefs(prefs);

  // Re-render UI
  const featContainer = document.getElementById('featured-drop-card-container');
  const upcomingGrid = document.getElementById('upcoming-drops-grid');
  if (featContainer) renderFeaturedDrop(featContainer);
  if (upcomingGrid) renderUpcomingDrops(upcomingGrid);
}

function voteWaitlist(dropId) {
  const prefs = getAuraPrefs();
  if (!prefs.waitlistVotes) prefs.waitlistVotes = {};

  if (prefs.waitlistVotes[dropId]) {
    showToast('You are already registered on the restock waitlist!');
    return;
  }

  prefs.waitlistVotes[dropId] = 1;
  saveAuraPrefs(prefs);
  showToast("✨ Thanks! You're on the restock waitlist for this vault!");

  const archiveGrid = document.getElementById('archive-drops-grid');
  if (archiveGrid) renderArchiveDrops(archiveGrid);
}

function renderFeaturedDrop(container) {
  const feat = dropsData.featured;
  const prefs = getAuraPrefs();
  const isNotified = prefs.notifiedDrops && prefs.notifiedDrops.includes(feat.id);

  container.innerHTML = `
    <div class="aura-glass p-6 sm:p-10 rounded-3xl border border-orange-500/40 relative overflow-hidden shadow-2xl space-y-8">
      
      <!-- Top Badge Row -->
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-center gap-2">
          <span class="px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono-code font-extrabold text-xs tracking-wider">
            ${feat.rarity} DROP
          </span>
          <span class="px-3 py-1 rounded-full bg-orange-500/10 text-orange-300 border border-orange-500/30 font-mono-code font-bold text-xs">
            ${feat.badge}
          </span>
        </div>

        <div class="flex items-center gap-3">
          <span class="text-xs font-mono-code text-orange-200/60 line-through">$${feat.originalPrice}</span>
          <span class="text-2xl font-black text-amber-300 font-mono-code">$${feat.price}</span>
        </div>
      </div>

      <!-- Main Layout: Visual + Details -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        <!-- CSS Art Panel -->
        <div class="lg:col-span-5 h-64 sm:h-80 rounded-2xl bg-gradient-to-br ${feat.bgGradient} border border-orange-500/30 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden group shadow-inner">
          <div class="text-7xl sm:text-8xl transform group-hover:scale-110 transition-transform duration-500 filter drop-shadow-2xl animate-pulse">
            ${feat.glyph}
          </div>
          <div class="mt-4 px-4 py-1.5 rounded-full bg-black/60 border border-orange-400/30 text-amber-300 text-xs font-mono-code font-bold">
            3D Holo Dragon PFP #01
          </div>
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none"></div>
        </div>

        <!-- Details & Countdown Deck -->
        <div class="lg:col-span-7 space-y-6">
          <div>
            <div class="text-xs font-mono-code text-orange-400 font-bold tracking-widest uppercase mb-1">${feat.subtitle}</div>
            <h2 class="text-3xl sm:text-4xl font-black text-white tracking-tight">${feat.title}</h2>
            <p class="text-xs sm:text-sm font-mono-code text-orange-200/80 mt-2 leading-relaxed">
              ${feat.description}
            </p>
          </div>

          <!-- Countdown Timer Box -->
          <div id="feat-countdown-box" class="p-5 rounded-2xl bg-black/70 border border-orange-500/30 space-y-3">
            <div class="flex items-center justify-between text-xs font-mono-code text-orange-300">
              <span class="flex items-center gap-2">
                <span class="inline-block w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
                <span>VAULT CLOSES IN:</span>
              </span>
              <span id="feat-timer-status" class="text-amber-400 font-bold">COUNTDOWN ACTIVE</span>
            </div>

            <!-- Big Monospace Tiles -->
            <div id="feat-countdown-timer" class="flex items-center justify-center gap-2 sm:gap-4 py-2">
              <div class="countdown-tile">
                <span id="feat-dd" class="countdown-tile-digit">00</span>
                <div class="text-[9px] font-mono-code text-orange-400/80 mt-1">DAYS</div>
              </div>
              <span class="colon-blink">:</span>
              <div class="countdown-tile">
                <span id="feat-hh" class="countdown-tile-digit">00</span>
                <div class="text-[9px] font-mono-code text-orange-400/80 mt-1">HOURS</div>
              </div>
              <span class="colon-blink">:</span>
              <div class="countdown-tile">
                <span id="feat-mm" class="countdown-tile-digit">00</span>
                <div class="text-[9px] font-mono-code text-orange-400/80 mt-1">MINS</div>
              </div>
              <span class="colon-blink">:</span>
              <div class="countdown-tile">
                <span id="feat-ss" class="countdown-tile-digit">00</span>
                <div class="text-[9px] font-mono-code text-orange-400/80 mt-1">SECS</div>
              </div>
            </div>
          </div>

          <!-- Stock Bar -->
          <div class="space-y-1.5">
            <div class="flex items-center justify-between text-xs font-mono-code">
              <span class="text-orange-300">CLAIMED UNITS:</span>
              <span class="text-amber-300 font-bold" id="feat-stock-label">${feat.claimedStock} / ${feat.totalStock} Claimed (${Math.round((feat.claimedStock / feat.totalStock) * 100)}%)</span>
            </div>
            <div class="stock-bar-container" title="${feat.totalStock - feat.claimedStock} units remaining in vault">
              <div id="feat-stock-bar-fill" class="stock-bar-fill" style="width: ${(feat.claimedStock / feat.totalStock) * 100}%"></div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-wrap gap-4 pt-2">
            <button id="feat-claim-btn" disabled class="flex-1 px-6 py-3.5 rounded-2xl bg-orange-950/80 text-orange-400/50 border border-orange-500/20 font-mono-code font-bold text-xs tracking-wider cursor-not-allowed transition-all shadow-lg">
              🔒 CLAIM AT LAUNCH
            </button>

            <button id="feat-notify-btn" class="px-6 py-3.5 rounded-2xl ${isNotified ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50' : 'bg-black/60 text-amber-300 border-amber-500/40 hover:bg-amber-500/20'} border font-mono-code font-bold text-xs flex items-center gap-2 transition-all">
              <span>${isNotified ? '✓' : '🔔'}</span>
              <span>${isNotified ? 'NOTIFIED' : 'NOTIFY ME'}</span>
            </button>
          </div>

          <!-- Tags -->
          <div class="flex flex-wrap gap-2 pt-1">
            ${feat.tags.map(t => `<span class="px-2.5 py-1 rounded-lg bg-black/40 border border-orange-500/20 text-[10px] font-mono-code text-orange-300">${t}</span>`).join('')}
          </div>

        </div>

      </div>
    </div>
  `;

  // Attach Notify listener
  const notifyBtn = document.getElementById('feat-notify-btn');
  if (notifyBtn) {
    notifyBtn.onclick = () => toggleNotifyDrop(feat.id);
  }
}

function renderUpcomingDrops(grid) {
  const prefs = getAuraPrefs();
  const hasVipAccess = (prefs.vipPoints || 0) >= 900;

  grid.innerHTML = dropsData.upcoming.map(drop => {
    const isNotified = prefs.notifiedDrops && prefs.notifiedDrops.includes(drop.id);
    return `
      <div class="aura-glass p-6 rounded-2xl border border-orange-500/30 space-y-4 relative flex flex-col justify-between hover:border-orange-400/60 transition-colors shadow-lg">
        
        <div class="space-y-3">
          <!-- Top Tag & VIP Ring -->
          <div class="flex items-center justify-between">
            <span class="px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 text-[10px] font-mono-code font-bold border border-rose-500/30">
              ${drop.rarity}
            </span>
            ${hasVipAccess ? `
              <span class="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-mono-code font-bold border border-amber-400/50 ring-2 ring-amber-400/40">
                ⭐ 1H VIP Early
              </span>
            ` : `
              <span class="px-2 py-0.5 rounded-full bg-black/40 text-orange-400/60 text-[10px] font-mono-code">
                Standard Access
              </span>
            `}
          </div>

          <!-- Art & Title -->
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-xl bg-orange-950/60 border border-orange-500/30 flex items-center justify-center text-2xl">
              ${drop.glyph}
            </div>
            <div>
              <h3 class="font-bold text-white text-base">${drop.title}</h3>
              <div class="text-xs font-mono-code text-amber-300 font-bold">$${drop.price} <span class="text-[10px] text-orange-400/60 line-through">$${drop.originalPrice}</span></div>
            </div>
          </div>

          <!-- Mini Timer -->
          <div class="p-3 rounded-xl bg-black/60 border border-orange-500/20 text-center font-mono-code text-xs space-y-1">
            <div class="text-[10px] text-orange-400">STARTS IN</div>
            <div id="mini-timer-${drop.id}" class="font-bold text-amber-300">00d 00h 00m 00s</div>
          </div>
        </div>

        <!-- Notify Button -->
        <button id="notify-btn-${drop.id}" class="w-full py-2.5 rounded-xl ${isNotified ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40' : 'bg-black/60 text-orange-300 border-orange-500/30 hover:bg-orange-500/20'} border font-mono-code text-xs font-bold transition-colors">
          ${isNotified ? '✓ NOTIFIED' : '🔔 NOTIFY ME'}
        </button>

      </div>
    `;
  }).join('');

  // Attach notify buttons
  dropsData.upcoming.forEach(drop => {
    const btn = document.getElementById(`notify-btn-${drop.id}`);
    if (btn) {
      btn.onclick = () => toggleNotifyDrop(drop.id);
    }
  });
}

function renderArchiveDrops(grid) {
  const prefs = getAuraPrefs();

  grid.innerHTML = dropsData.archive.map(drop => {
    const userVoteCount = (prefs.waitlistVotes && prefs.waitlistVotes[drop.id]) || 0;
    const totalVotes = drop.waitlistCount + userVoteCount;

    return `
      <div class="aura-glass p-5 rounded-2xl border border-orange-500/20 past-drop-card relative overflow-hidden flex flex-col justify-between space-y-4 shadow-lg">
        <div class="sold-out-ribbon">SOLD OUT</div>

        <div class="space-y-3">
          <div class="w-10 h-10 rounded-xl bg-black/60 border border-orange-500/20 flex items-center justify-center text-xl">
            ${drop.glyph}
          </div>
          <div>
            <span class="text-[10px] font-mono-code text-rose-400 font-bold">${drop.rarity}</span>
            <h4 class="font-bold text-white text-sm">${drop.title}</h4>
            <div class="text-xs font-mono-code text-orange-300/80 mt-1">${drop.claimed}</div>
          </div>
        </div>

        <button id="waitlist-btn-${drop.id}" class="w-full py-2 rounded-xl bg-black/60 border border-orange-500/30 hover:bg-orange-500/20 text-amber-300 font-mono-code text-xs font-bold transition-colors flex items-center justify-center gap-2">
          <span>📮 Waitlist: ${totalVotes}</span>
        </button>
      </div>
    `;
  }).join('');

  dropsData.archive.forEach(drop => {
    const btn = document.getElementById(`waitlist-btn-${drop.id}`);
    if (btn) {
      btn.onclick = () => voteWaitlist(drop.id);
    }
  });
}

function updateAllCountdowns() {
  const targetTime = new Date(DROP_TARGET_DATE).getTime();
  const now = Date.now();
  const diff = targetTime - now;

  const prefs = getAuraPrefs();
  const hasVipAccess = (prefs.vipPoints || 0) >= 900;

  // Render Main Featured Timer
  if (diff <= 0) {
    // Vault is OPEN / LAUNCHED!
    setDigit('feat-dd', '00');
    setDigit('feat-hh', '00');
    setDigit('feat-mm', '00');
    setDigit('feat-ss', '00');

    const statusEl = document.getElementById('feat-timer-status');
    if (statusEl) statusEl.textContent = 'VAULT IS NOW LIVE!';

    const claimBtn = document.getElementById('feat-claim-btn');
    if (claimBtn && claimBtn.disabled) {
      claimBtn.disabled = false;
      claimBtn.className = 'flex-1 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-600 hover:from-orange-400 hover:to-rose-500 text-black font-mono-code font-black text-xs tracking-wider transition-all shadow-xl shadow-orange-500/20 animate-bounce';
      claimBtn.innerHTML = '⚡ ADD TO CART — $99';
      claimBtn.onclick = () => {
        showToast('⚡ Holo Dragon PFP added to cart!');
      };
    }
  } else {
    // Ticking down
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    setDigit('feat-dd', String(d).padStart(2, '0'));
    setDigit('feat-hh', String(h).padStart(2, '0'));
    setDigit('feat-mm', String(m).padStart(2, '0'));
    setDigit('feat-ss', String(s).padStart(2, '0'));

    // Urgent Pulse Ring if under 10 seconds
    const countdownBox = document.getElementById('feat-countdown-box');
    if (countdownBox) {
      if (diff < 10000) {
        countdownBox.classList.add('urgent-pulse-ring', 'border-rose-500');
      } else {
        countdownBox.classList.remove('urgent-pulse-ring', 'border-rose-500');
      }
    }

    // Screen Reader Announce every 30 seconds
    if (s % 30 === 0 && s !== lastAnnouncedSecond) {
      lastAnnouncedSecond = s;
      const srEl = document.getElementById('sr-countdown-announcer');
      if (srEl) {
        srEl.textContent = `Vault drop countdown: ${d} days, ${h} hours, ${m} minutes, ${s} seconds remaining.`;
      }
    }
  }

  // Render Upcoming Drop Mini Timers
  dropsData.upcoming.forEach(drop => {
    const el = document.getElementById(`mini-timer-${drop.id}`);
    if (!el) return;

    // VIP early access subtracts 1 hour if eligible
    let dropTime = targetTime;
    if (hasVipAccess && drop.vipAccessHourOffset) {
      dropTime -= drop.vipAccessHourOffset * 60 * 60 * 1000;
    }

    const miniDiff = dropTime - now;
    if (miniDiff <= 0) {
      el.textContent = 'VAULT OPEN!';
      el.className = 'font-bold text-emerald-400';
    } else {
      const md = Math.floor(miniDiff / (1000 * 60 * 60 * 24));
      const mh = Math.floor((miniDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const mm = Math.floor((miniDiff % (1000 * 60 * 60)) / (1000 * 60));
      const ms = Math.floor((miniDiff % (1000 * 60)) / 1000);
      el.textContent = `${md}d ${mh}h ${mm}m ${ms}s`;
    }
  });
}

function setDigit(id, val) {
  const el = document.getElementById(id);
  if (!el) return;
  if (el.textContent !== val) {
    el.textContent = val;
    el.classList.add('digit-flip');
    setTimeout(() => {
      el.classList.remove('digit-flip');
    }, 200);
  }
}

function showToast(msg) {
  const toast = document.createElement('div');
  toast.className = 'fixed bottom-8 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl bg-black/90 border border-orange-500/50 text-amber-300 font-mono-code text-xs shadow-2xl transition-all duration-300 transform translate-y-4 opacity-0';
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
