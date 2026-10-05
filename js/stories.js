/* introduced by prompt thirteen */
// Aura Artistry — Testimonials & Case Studies Logic

import { expandedTestimonials, caseStudies } from './data.js';

// Local storage helper
function getAuraPrefs() {
  try {
    const raw = localStorage.getItem('auraPrefs');
    return raw ? JSON.parse(raw) : { pendingTestimonials: [], upvotedTestimonials: {} };
  } catch (e) {
    return { pendingTestimonials: [], upvotedTestimonials: {} };
  }
}

function saveAuraPrefs(prefs) {
  try {
    localStorage.setItem('auraPrefs', JSON.stringify(prefs));
  } catch (e) {}
}

let activePlatformFilter = 'All';
let currentTypewriterInterval = null;
let currentFullTranscriptText = '';

export function initStoriesEngine() {
  const caseContainer = document.getElementById('case-studies-list');
  const videoGrid = document.getElementById('video-testimonials-grid');
  const masonryContainer = document.getElementById('testimonial-masonry-container');

  if (!masonryContainer) return; // Not on stories page

  renderCaseStudies(caseContainer);
  renderVideoTestimonials(videoGrid);
  renderTestimonialWall(masonryContainer);

  setupStarRatingGroup();
  setupTransmissionForm();
  setupFilterTabs();

  // Handle deep link #leave
  if (window.location.hash === '#leave') {
    setTimeout(() => {
      const section = document.getElementById('leave-transmission-section');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
        const nameInput = document.getElementById('form-author-name');
        if (nameInput) nameInput.focus();
      }
    }, 300);
  }
}

function renderCaseStudies(container) {
  if (!container) return;

  container.innerHTML = caseStudies.map(cs => `
    <div class="aura-glass p-6 sm:p-8 rounded-3xl border border-pink-500/30 space-y-6 shadow-xl relative overflow-hidden">
      
      <div class="flex flex-wrap items-center justify-between gap-4 border-b border-pink-500/20 pb-4">
        <div>
          <span class="px-3 py-1 rounded-full bg-pink-950/80 text-pink-300 font-mono-code font-bold text-[10px] border border-pink-500/30">
            ${cs.badge}
          </span>
          <h3 class="text-xl sm:text-2xl font-black text-white mt-2">${cs.title}</h3>
          <div class="text-xs font-mono-code text-pink-300/80">${cs.subtitle}</div>
        </div>

        <div class="text-right">
          <div class="text-2xl font-black text-amber-300 font-mono-code">${cs.highlightStat}</div>
          <div class="text-[10px] font-mono-code text-pink-300/70">${cs.highlightPeriod}</div>
        </div>
      </div>

      <!-- Before/After Stat Bars -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 bg-black/40 p-5 rounded-2xl border border-pink-500/20 font-mono-code text-xs">
        <div class="space-y-2">
          <div class="flex justify-between text-pink-300/80">
            <span>${cs.beforeStatLabel}:</span>
            <span class="font-bold text-white">${cs.beforeStatVal}</span>
          </div>
          <div class="case-bar-bg">
            <div class="case-bar-before"></div>
          </div>
        </div>

        <div class="space-y-2">
          <div class="flex justify-between text-pink-300/80">
            <span>${cs.afterStatLabel}:</span>
            <span class="font-bold text-amber-300">${cs.afterStatVal} (+${cs.increasePct}%)</span>
          </div>
          <div class="case-bar-bg">
            <div class="case-bar-after" style="width: 85%;"></div>
          </div>
        </div>
      </div>

      <!-- Quote & Platform Chips -->
      <div class="space-y-4">
        <p class="text-xs sm:text-sm italic font-mono-code text-pink-200/90 leading-relaxed pl-4 border-l-2 border-pink-500">
          ${cs.quote}
        </p>

        <div class="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div class="flex flex-wrap gap-2">
            ${cs.platformChips.map(chip => `<span class="px-2.5 py-1 rounded-lg bg-pink-950/60 border border-pink-500/30 text-[10px] font-mono-code text-pink-300">${chip}</span>`).join('')}
          </div>

          <button id="read-case-btn-${cs.id}" class="px-5 py-2.5 rounded-xl bg-pink-600/80 hover:bg-pink-500 text-white font-mono-code text-xs font-bold transition-all flex items-center gap-2">
            <span>📖 Read Case Study</span>
          </button>
        </div>
      </div>

    </div>
  `).join('');

  caseStudies.forEach(cs => {
    const btn = document.getElementById(`read-case-btn-${cs.id}`);
    if (btn) {
      btn.onclick = () => openCaseModal(cs);
    }
  });
}

function openCaseModal(cs) {
  const overlay = document.getElementById('case-modal-overlay');
  const body = document.getElementById('case-modal-body');
  const closeBtn = document.getElementById('close-case-modal-btn');
  if (!overlay || !body) return;

  body.innerHTML = `
    <div class="space-y-6">
      <div>
        <span class="px-3 py-1 rounded-full bg-pink-950 text-pink-300 font-mono-code font-bold text-[10px] border border-pink-500/40">
          ${cs.badge}
        </span>
        <h2 class="text-2xl sm:text-3xl font-black text-white mt-2">${cs.title}</h2>
        <div class="text-xs font-mono-code text-amber-300 font-bold mt-1">${cs.subtitle} — ${cs.author}</div>
      </div>

      <div class="p-4 rounded-2xl bg-black/60 border border-pink-500/30 font-mono-code text-xs text-pink-200 leading-relaxed">
        ${cs.transcriptText}
      </div>

      <div class="space-y-2">
        <div class="text-xs font-mono-code text-pink-300 font-bold">DELIVERABLES INCLUDED:</div>
        <div class="flex flex-wrap gap-2">
          ${cs.deliverables.map(d => `<span class="px-3 py-1 rounded-xl bg-pink-950/80 border border-pink-500/30 text-xs font-mono-code text-amber-300">✓ ${d}</span>`).join('')}
        </div>
      </div>
    </div>
  `;

  overlay.classList.remove('hidden');
  overlay.classList.add('flex');

  closeBtn.onclick = () => {
    overlay.classList.add('hidden');
    overlay.classList.remove('flex');
  };
}

function renderVideoTestimonials(grid) {
  if (!grid) return;

  const sampleVideos = [
    {
      id: 'vid-1',
      author: 'AstraValkyrie (Twitch)',
      title: '3D VTuber Debut Stream Reaction',
      glyph: '📹',
      duration: '01:45',
      transcript: "Hey everyone! I just completed my debut stream with Aura Artistry's 3D Cyber Valkyrie avatar rig! The ARKit face tracking in VSeeFace was instant. My chat was literally hyperventilating when the gold crown halo particle shader triggered. Best commission decision of my creative career!"
    },
    {
      id: 'vid-2',
      author: 'Solaris Interactive',
      title: 'Steam Game Launch Trailer Breakdown',
      glyph: '🎬',
      duration: '02:10',
      transcript: "When we posted our Steam page trailer featuring Aura's 60fps motion graphics and 3D vehicle models, our wishlist velocity increased by 10x overnight. The studio delivered high-res 4K renders that made our indie title rival AAA studio budgets."
    },
    {
      id: 'vid-3',
      author: 'QuantumKitsune',
      title: '5-Day Custom Rigging Speedrun Review',
      glyph: '⚡',
      duration: '01:15',
      transcript: "Aura Pilot in the Discord server guided me through every milestone render at 25%, 50%, and 75% stage. The blendshapes are clean, Blender source files were fully formatted, and Warudo integration took less than two minutes."
    }
  ];

  grid.innerHTML = sampleVideos.map(vid => `
    <div class="aura-glass p-5 rounded-2xl border border-purple-500/30 space-y-4 shadow-lg hover:border-purple-400/60 transition-colors relative group">
      
      <!-- Video Thumbnail CSS Art -->
      <div class="h-40 rounded-xl bg-gradient-to-br from-purple-950 via-pink-950 to-black border border-purple-500/30 flex flex-col items-center justify-center relative overflow-hidden group-hover:scale-[1.02] transition-transform">
        <div class="w-12 h-12 rounded-full bg-pink-500/80 text-white flex items-center justify-center font-bold text-xl shadow-xl group-hover:scale-125 transition-transform">
          ▶
        </div>
        <div class="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono-code text-pink-300">
          ${vid.duration}
        </div>
      </div>

      <div>
        <div class="text-[10px] font-mono-code text-pink-400 font-bold">${vid.author}</div>
        <h4 class="font-bold text-white text-sm mt-1">${vid.title}</h4>
      </div>

      <button id="play-vid-btn-${vid.id}" class="w-full py-2 rounded-xl bg-purple-950/80 border border-purple-500/40 text-pink-300 font-mono-code text-xs font-bold hover:bg-purple-900/60 transition-colors flex items-center justify-center gap-2">
        <span>🎬 Play Transcript</span>
      </button>

    </div>
  `).join('');

  sampleVideos.forEach(vid => {
    const btn = document.getElementById(`play-vid-btn-${vid.id}`);
    if (btn) {
      btn.onclick = () => openTypewriterTranscript(vid);
    }
  });
}

function openTypewriterTranscript(vid) {
  const overlay = document.getElementById('transcript-modal-overlay');
  const titleEl = document.getElementById('transcript-title');
  const authorEl = document.getElementById('transcript-author');
  const outputEl = document.getElementById('transcript-text-output');
  const skipBtn = document.getElementById('skip-transcript-btn');
  const copyBtn = document.getElementById('copy-transcript-btn');
  const closeBtn = document.getElementById('close-transcript-modal-btn');

  if (!overlay || !outputEl) return;

  if (currentTypewriterInterval) clearInterval(currentTypewriterInterval);

  titleEl.textContent = vid.title;
  authorEl.textContent = vid.author;
  outputEl.textContent = '';
  currentFullTranscriptText = vid.transcript;

  overlay.classList.remove('hidden');
  overlay.classList.add('flex');

  let idx = 0;
  currentTypewriterInterval = setInterval(() => {
    if (idx < vid.transcript.length) {
      outputEl.textContent += vid.transcript.charAt(idx);
      idx++;
    } else {
      clearInterval(currentTypewriterInterval);
    }
  }, 25);

  skipBtn.onclick = () => {
    if (currentTypewriterInterval) clearInterval(currentTypewriterInterval);
    outputEl.textContent = vid.transcript;
  };

  copyBtn.onclick = () => {
    navigator.clipboard.writeText(vid.transcript).then(() => {
      showToast('📋 Transcript copied to clipboard!');
    }).catch(() => {
      showToast('Transcript copied!');
    });
  };

  closeBtn.onclick = () => {
    if (currentTypewriterInterval) clearInterval(currentTypewriterInterval);
    overlay.classList.add('hidden');
    overlay.classList.remove('flex');
  };
}

function renderTestimonialWall(container) {
  const prefs = getAuraPrefs();
  const pending = prefs.pendingTestimonials || [];

  // Combine static and pending testimonials
  const allCards = [
    ...pending.map(p => ({ ...p, isPending: true })),
    ...expandedTestimonials
  ];

  // Apply active platform filter
  const filteredCards = allCards.filter(card => {
    if (activePlatformFilter === 'All') return true;
    return card.platform.toLowerCase() === activePlatformFilter.toLowerCase();
  });

  container.innerHTML = filteredCards.map(card => {
    const isUpvoted = prefs.upvotedTestimonials && prefs.upvotedTestimonials[card.id];
    const upvoteCount = card.upvotes + (isUpvoted ? 1 : 0);

    return `
      <div class="testimonial-masonry-item">
        <div class="aura-glass p-6 rounded-2xl border border-pink-500/30 space-y-4 shadow-xl relative ${card.isPending ? 'pending-transmission-card' : ''}">
          
          <!-- Card Header -->
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="relative">
                <img src="${card.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}" alt="${card.author}" class="w-10 h-10 rounded-full object-cover border border-pink-500/40" />
                <span class="w-3 h-3 rounded-full ${card.statusDot === 'online' ? 'bg-emerald-400' : card.statusDot === 'idle' ? 'bg-amber-400' : 'bg-zinc-500'} absolute bottom-0 right-0 border-2 border-black"></span>
              </div>
              <div>
                <div class="font-bold text-white text-sm bg-clip-text text-transparent bg-gradient-to-r from-pink-300 to-indigo-200">${card.author}</div>
                <div class="text-[10px] font-mono-code text-pink-300/60">${card.handle || '@creator'}</div>
              </div>
            </div>

            <span class="px-2.5 py-1 rounded-full bg-pink-950/80 border border-pink-500/30 text-[10px] font-mono-code text-pink-300 font-bold">
              ${card.platform}
            </span>
          </div>

          ${card.isPending ? `
            <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/40 font-mono-code text-[10px] font-bold">
              <span>⏳ PENDING MODERATION</span>
              <span class="text-[9px] font-normal text-amber-200/60">(Simulated on this device)</span>
            </div>
          ` : ''}

          <!-- Message Body -->
          <p class="text-xs font-mono-code text-pink-100 leading-relaxed">
            "${card.message}"
          </p>

          <!-- Stars & Upvote Row -->
          <div class="flex items-center justify-between pt-2 border-t border-pink-500/20">
            <div class="text-amber-400 text-xs">
              ${'★'.repeat(card.rating)}${'☆'.repeat(5 - card.rating)}
            </div>

            <button id="upvote-btn-${card.id}" class="px-3 py-1 rounded-xl ${isUpvoted ? 'bg-pink-500 text-black font-bold' : 'bg-black/60 text-pink-300 border border-pink-500/30'} text-[10px] font-mono-code transition-colors flex items-center gap-1.5">
              <span>▲</span>
              <span>${upvoteCount}</span>
            </button>
          </div>

          <!-- Emoji Reactions -->
          ${card.reactions && card.reactions.length > 0 ? `
            <div class="flex flex-wrap gap-1.5 pt-1">
              ${card.reactions.map(r => `
                <span class="px-2 py-0.5 rounded-lg bg-black/40 border border-pink-500/20 text-[10px] font-mono-code text-pink-200">
                  ${r.emoji} ${r.count}
                </span>
              `).join('')}
            </div>
          ` : ''}

        </div>
      </div>
    `;
  }).join('');

  // Attach upvote buttons
  allCards.forEach(card => {
    const btn = document.getElementById(`upvote-btn-${card.id}`);
    if (btn) {
      btn.onclick = () => toggleUpvote(card.id);
    }
  });
}

function toggleUpvote(cardId) {
  const prefs = getAuraPrefs();
  if (!prefs.upvotedTestimonials) prefs.upvotedTestimonials = {};

  if (prefs.upvotedTestimonials[cardId]) {
    delete prefs.upvotedTestimonials[cardId];
  } else {
    prefs.upvotedTestimonials[cardId] = true;
    showToast('▲ Upvote registered!');
  }

  saveAuraPrefs(prefs);
  const container = document.getElementById('testimonial-masonry-container');
  if (container) renderTestimonialWall(container);
}

function setupFilterTabs() {
  const pillsContainer = document.getElementById('platform-filter-pills');
  if (!pillsContainer) return;

  const btns = pillsContainer.querySelectorAll('.filter-tab-btn');
  btns.forEach(btn => {
    btn.onclick = () => {
      btns.forEach(b => {
        b.className = 'filter-tab-btn px-3.5 py-1.5 rounded-full text-xs font-mono-code bg-black/60 text-pink-300 border border-pink-500/30 hover:bg-pink-500/20 transition-all';
      });
      btn.className = 'filter-tab-btn active px-3.5 py-1.5 rounded-full text-xs font-mono-code font-bold bg-pink-500 text-black border border-pink-400 transition-all';

      activePlatformFilter = btn.dataset.filter || 'All';
      const container = document.getElementById('testimonial-masonry-container');
      if (container) renderTestimonialWall(container);
    };
  });
}

function setupStarRatingGroup() {
  const ratingBox = document.getElementById('star-rating-radiogroup');
  const ratingInput = document.getElementById('form-rating-val');
  if (!ratingBox || !ratingInput) return;

  const stars = ratingBox.querySelectorAll('.star-btn');

  stars.forEach(star => {
    star.onclick = () => {
      const val = parseInt(star.dataset.star, 10);
      ratingInput.value = val;

      stars.forEach(s => {
        const sVal = parseInt(s.dataset.star, 10);
        if (sVal <= val) {
          s.className = 'star-btn text-2xl text-amber-400 hover:scale-125 transition-transform';
          s.setAttribute('aria-checked', sVal === val ? 'true' : 'false');
        } else {
          s.className = 'star-btn text-2xl text-zinc-600 hover:scale-125 transition-transform';
          s.setAttribute('aria-checked', 'false');
        }
      });
    };
  });
}

function setupTransmissionForm() {
  const form = document.getElementById('transmission-form');
  if (!form) return;

  form.onsubmit = (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('form-author-name');
    const platformSelect = document.getElementById('form-platform-select');
    const msgInput = document.getElementById('form-message-text');
    const ratingInput = document.getElementById('form-rating-val');

    if (!nameInput.value.trim() || !msgInput.value.trim()) return;

    const newEntry = {
      id: 'trans-' + Date.now(),
      author: nameInput.value.trim(),
      handle: '@' + nameInput.value.trim().toLowerCase().replace(/\s+/g, ''),
      avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
      statusDot: 'online',
      platform: platformSelect.value,
      timestamp: 'Just now',
      rating: parseInt(ratingInput.value, 10) || 5,
      message: msgInput.value.trim(),
      upvotes: 1,
      reactions: [{ emoji: '📡', count: 1 }]
    };

    const prefs = getAuraPrefs();
    if (!prefs.pendingTestimonials) prefs.pendingTestimonials = [];
    prefs.pendingTestimonials.unshift(newEntry);
    saveAuraPrefs(prefs);

    form.reset();
    showToast('📡 Transmission received! Added to review wall.');

    const container = document.getElementById('testimonial-masonry-container');
    if (container) renderTestimonialWall(container);
  };
}

function showToast(msg) {
  const toast = document.createElement('div');
  toast.className = 'fixed bottom-8 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl bg-black/90 border border-pink-500/50 text-pink-300 font-mono-code text-xs shadow-2xl transition-all duration-300 transform translate-y-4 opacity-0';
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
