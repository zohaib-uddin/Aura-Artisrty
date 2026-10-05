/* introduced by prompt eleven */
// Aura Artistry — Royalty Rewards VIP Pass JS Engine

import { vipRewards } from './data.js';

export function getVIPPrefs() {
  const saved = localStorage.getItem('auraPrefs_v1');
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.warn('Failed to parse auraPrefs_v1', e);
    }
  }
  return { points: 0, receipts: [], tier: 'Rookie' };
}

export function saveVIPPrefs(prefs) {
  localStorage.setItem('auraPrefs_v1', JSON.stringify(prefs));
}

export function calculateTier(pts) {
  if (pts >= 2000) return { name: 'Orion', nextPts: 2000, max: true, class: 'tier-medal-orion', color: '#ec4899' };
  if (pts >= 900) return { name: 'Gold', nextPts: 2000, needed: 2000 - pts, class: 'tier-medal-gold', color: '#f59e0b' };
  if (pts >= 300) return { name: 'Silver', nextPts: 900, needed: 900 - pts, class: 'tier-medal-silver', color: '#a855f7' };
  return { name: 'Rookie', nextPts: 300, needed: 300 - pts, class: 'tier-medal-rookie', color: '#06b6d4' };
}

export function initVIPPage() {
  const pointsCounter = document.getElementById('vip-points-count');
  if (!pointsCounter) return;

  let prefs = getVIPPrefs();
  let currentPoints = prefs.points || 0;

  function showToast(type, title, msg) {
    const toastContainer = document.getElementById('vip-toast-container');
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `p-4 rounded-xl aura-glass text-xs font-mono-code flex items-start gap-3 shadow-2xl border ${
      type === 'success' ? 'border-amber-500/50 text-amber-200' : 'border-red-500/50 text-red-200'
    } transition-all duration-300 transform translate-y-2 opacity-0`;

    toast.innerHTML = `
      <span class="text-base">${type === 'success' ? '✨' : '⚠️'}</span>
      <div>
        <div class="font-bold uppercase tracking-wider text-white">${title}</div>
        <div class="text-[11px] opacity-80">${msg}</div>
      </div>
    `;

    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.classList.remove('translate-y-2', 'opacity-0');
    }, 50);

    setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-y-2');
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }

  function updateDashboard(animate = false) {
    const tierInfo = calculateTier(currentPoints);
    prefs.tier = tierInfo.name;
    prefs.points = currentPoints;
    saveVIPPrefs(prefs);

    // Points display with count-up/down animation
    if (animate) {
      const prevVal = parseInt(pointsCounter.textContent || '0', 10);
      const diff = currentPoints - prevVal;
      let start = prevVal;
      const step = diff / 20;
      let frame = 0;
      const interval = setInterval(() => {
        frame++;
        start += step;
        pointsCounter.textContent = Math.round(start).toLocaleString();
        if (frame >= 20) {
          clearInterval(interval);
          pointsCounter.textContent = currentPoints.toLocaleString();
        }
      }, 25);
    } else {
      pointsCounter.textContent = currentPoints.toLocaleString();
    }

    // Tier badge & medal update
    const tierBadge = document.getElementById('vip-current-tier-badge');
    const medalEl = document.getElementById('vip-tier-medal');
    if (tierBadge) tierBadge.textContent = tierInfo.name.toUpperCase();
    if (medalEl) {
      medalEl.className = `tier-medal-hex ${tierInfo.class} animate-pulse`;
    }

    // Next tier chip & Comet bar
    const nextChip = document.getElementById('vip-next-tier-chip');
    const cometBar = document.getElementById('vip-comet-bar');
    const cometTooltip = document.getElementById('vip-comet-tooltip');

    let percent = Math.min(100, Math.max(0, (currentPoints / 2000) * 100));
    if (cometBar) cometBar.style.width = `${percent}%`;

    if (tierInfo.max) {
      if (nextChip) nextChip.textContent = 'MAX TIER REACHED (ORION CITIZEN)';
      if (cometTooltip) cometTooltip.textContent = 'Highest cosmic honor achieved!';
    } else {
      if (nextChip) nextChip.textContent = `${tierInfo.needed} PTS TO NEXT TIER (${tierInfo.nextPts} PTS)`;
      if (cometTooltip) cometTooltip.textContent = `${currentPoints} / ${tierInfo.nextPts} PTS to reach next tier`;
    }

    // Live ARIA announcement
    const liveAnnouncer = document.getElementById('vip-aria-live');
    if (liveAnnouncer) {
      liveAnnouncer.textContent = `Balance updated: ${currentPoints} points. Current tier: ${tierInfo.name}.`;
    }

    renderRewards();
  }

  function renderRewards() {
    const container = document.getElementById('vip-rewards-grid');
    if (!container) return;

    container.innerHTML = vipRewards.map(rew => {
      const canAfford = currentPoints >= rew.points;
      return `
        <div class="aura-glass p-5 rounded-2xl flex flex-col justify-between border border-purple-500/20 hover:border-amber-500/40 transition-all group">
          <div>
            <div class="flex items-center justify-between gap-2 mb-2">
              <span class="text-[10px] font-mono-code font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                ${rew.tag}
              </span>
              <span class="text-sm font-mono-code font-extrabold text-amber-400">
                ${rew.points} PTS
              </span>
            </div>
            <h4 class="text-sm font-bold text-white group-hover:text-amber-300 transition-colors mb-1">
              ${rew.name}
            </h4>
            <p class="text-xs text-gray-400 mb-4 leading-relaxed">
              ${rew.description}
            </p>
          </div>

          <button
            data-reward-id="${rew.id}"
            data-reward-cost="${rew.points}"
            data-reward-name="${rew.name}"
            class="vip-redeem-btn w-full py-2.5 rounded-xl text-xs font-mono-code font-bold uppercase tracking-wider transition-all duration-300 ${
              canAfford
                ? 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black shadow-[0_0_15px_rgba(245,158,11,0.4)] cursor-pointer'
                : 'bg-white/5 text-gray-500 border border-white/10 cursor-not-allowed opacity-60'
            }"
            ${!canAfford ? 'aria-disabled="true"' : ''}
          >
            ${canAfford ? 'Redeem Reward ✨' : `Need ${rew.points - currentPoints} More PTS`}
          </button>
        </div>
      `;
    }).join('');

    // Attach listeners
    container.querySelectorAll('.vip-redeem-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const cost = parseInt(btn.getAttribute('data-reward-cost') || '0', 10);
        const name = btn.getAttribute('data-reward-name') || 'Reward';

        if (currentPoints < cost) {
          btn.classList.add('animate-shake');
          setTimeout(() => btn.classList.remove('animate-shake'), 500);
          showToast('error', 'Insufficient Stardust', `You need ${cost - currentPoints} additional points to redeem ${name}.`);
          return;
        }

        // Deduct points
        currentPoints -= cost;
        const receipt = {
          id: 'RCP-' + Math.random().toString(36).substr(2, 6).toUpperCase(),
          reward: name,
          cost: cost,
          date: new Date().toLocaleDateString()
        };
        prefs.receipts = prefs.receipts || [];
        prefs.receipts.push(receipt);

        // Sparkle burst visual
        const card = btn.closest('.aura-glass');
        if (card) {
          const spark = document.createElement('div');
          spark.className = 'spark-burst absolute inset-0 bg-amber-400/20 rounded-2xl pointer-events-none';
          card.classList.add('relative');
          card.appendChild(spark);
          setTimeout(() => spark.remove(), 700);
        }

        showToast('success', 'Reward Claimed!', `Successfully redeemed ${name}! Receipt persisted.`);
        updateDashboard(true);
      });
    });
  }

  // Mine the Stars Earn Cards listeners
  document.querySelectorAll('.vip-earn-card').forEach(card => {
    card.addEventListener('click', () => {
      const ptsEarned = parseInt(card.getAttribute('data-earn-pts') || '10', 10);
      const title = card.getAttribute('data-earn-title') || 'Task Complete';

      currentPoints += ptsEarned;
      showToast('success', `+${ptsEarned} PTS Accrued!`, `Completed: ${title}`);

      // Visual pulse
      card.classList.add('scale-95', 'border-amber-400');
      setTimeout(() => card.classList.remove('scale-95', 'border-amber-400'), 200);

      updateDashboard(true);
    });
  });

  // Initial render
  updateDashboard(false);
}

document.addEventListener('DOMContentLoaded', initVIPPage);
