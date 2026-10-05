/* introduced by prompt ten */
/* introduced by prompt eleven */
/* introduced by prompt twelve */
/* introduced by prompt thirteen */
/* introduced by prompt fourteen */
/* introduced by prompt fifteen */
/* introduced by prompt seventeen */
// Aura Artistry — AI Assistant Chat Shell JS Engine

import { DROP_TARGET_DATE, dropsData } from './data.js';
import { getFoundEggsCount, getNextUnfoundEggHint } from './delight.js';

function getAuraPrefs() {
  try {
    const raw = localStorage.getItem('auraPrefs');
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

// Global Egg Reaction Handler for Chatbot
window.onEggFiredReaction = (egg) => {
  const body = document.getElementById('chat-msg-body');
  const modal = document.getElementById('chat-modal-shell');
  if (body && modal && !modal.classList.contains('hidden')) {
    body.innerHTML += `
      <div class="text-left text-xs font-mono-code text-cyan-300 bg-cyan-900/30 p-2.5 rounded-xl border border-cyan-500/40">
        🤖 Aura Pilot: Cosmic sensor pinged! You triggered secret <strong>"${egg.id}"</strong>! ${egg.toast}
      </div>
    `;
    body.scrollTop = body.scrollHeight;
  }
};

export function initChatbot() {
  const launcher = document.getElementById('chat-launcher-btn');
  const modal = document.getElementById('chat-modal-shell');
  const closeBtn = document.getElementById('close-chat-btn');

  if (launcher && modal) {
    launcher.addEventListener('click', () => modal.classList.remove('hidden'));
  }
  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
  }

  const sendBtn = document.getElementById('send-chat-msg');
  const input = document.getElementById('chat-input-text');
  const body = document.getElementById('chat-msg-body');

  if (sendBtn && input && body) {
    sendBtn.addEventListener('click', () => {
      const text = input.value.trim();
      if (!text) return;

      body.innerHTML += `
        <div class="text-right text-xs font-mono-code text-purple-300 bg-purple-900/40 p-2.5 rounded-xl border border-purple-500/30">
          ${text}
        </div>
      `;
      input.value = '';

      const prefs = getAuraPrefs();
      const callsign = prefs.callsign || 'GUEST PILOT';
      const orders = prefs.savedOrders || [];
      const points = prefs.vipPoints || 0;

      const lower = text.toLowerCase();
      let reply = `🤖 Aura Pilot: Greetings, ${callsign}! Thank you for your transmission regarding "${text}". Our studio directors are on standby.`;
      let chipHtml = '';

      if (lower.includes('easter egg') || lower.includes('secret') || lower.includes('hidden') || lower.includes('secrets')) {
        const found = getFoundEggsCount();
        const hint = getNextUnfoundEggHint();
        reply = `🤖 Aura Pilot: You have discovered ${found} of 7 studio easter eggs! Hint for your next discovery: "${hint}". Note: the studio name itself holds a 4-letter secret word!`;
        chipHtml = `<a href="pages/portal.html#findings" class="inline-block mt-2 px-3 py-1 bg-amber-500/20 border border-amber-400 text-amber-300 text-[11px] font-mono-code font-bold rounded-lg hover:bg-amber-500/30 transition-colors">View Secret Findings (${found}/7) →</a>`;
      } else if (lower.includes('order status') || lower.includes('my status') || lower.includes('track order')) {
        if (orders.length > 0) {
          const latest = orders[0];
          reply = `🤖 Aura Pilot: Greetings ${callsign}! Your latest order ${latest.id} (${latest.title}) is currently in the "${latest.status}" phase.`;
        } else {
          reply = `🤖 Aura Pilot: Greetings ${callsign}! No active orders found in your cockpit logs yet. Start a custom mission or browse the store!`;
        }
        chipHtml = `<a href="pages/portal.html#orders" class="inline-block mt-2 px-3 py-1 bg-cyan-500/20 border border-cyan-400 text-cyan-300 text-[11px] font-mono-code font-bold rounded-lg hover:bg-cyan-500/30 transition-colors">Open Client Portal →</a>`;
      } else if (lower.includes('my points') || lower.includes('my pts') || lower.includes('stardust points')) {
        reply = `🤖 Aura Pilot: Greetings ${callsign}! You currently possess ${points} VIP Stardust Points. Redeem them for 15% discount codes or free emote passes!`;
        chipHtml = `<a href="pages/vip.html" class="inline-block mt-2 px-3 py-1 bg-amber-500/20 border border-amber-400 text-amber-300 text-[11px] font-mono-code font-bold rounded-lg hover:bg-amber-500/30 transition-colors">View VIP Pass →</a>`;
      } else if (lower.includes('my orders') || lower.includes('my missions') || lower.includes('order history')) {
        reply = `🤖 Aura Pilot: Greetings ${callsign}! You have ${orders.length} mission(s) registered in your Client Portal logs.`;
        chipHtml = `<a href="pages/portal.html#orders" class="inline-block mt-2 px-3 py-1 bg-cyan-500/20 border border-cyan-400 text-cyan-300 text-[11px] font-mono-code font-bold rounded-lg hover:bg-cyan-500/30 transition-colors">Open Client Portal →</a>`;
      } else if (lower.includes('custom order') || lower.includes('start order') || lower.includes('quote') || lower.includes('quote wizard') || lower.includes('commission')) {
        reply = `🤖 Aura Pilot: Design your custom mission in our 5-step Quote Wizard with live real-time pricing and delivery date estimates!`;
        chipHtml = `<a href="pages/custom-order.html" class="inline-block mt-2 px-3 py-1 bg-purple-500/20 border border-purple-400 text-purple-300 text-[11px] font-mono-code font-bold rounded-lg hover:bg-purple-500/30 transition-colors">Launch Custom Studio →</a>`;
      } else if (lower.includes('next drop') || lower.includes('drop time') || lower.includes('drop zone') || lower.includes('when is drop')) {
        const feat = dropsData.featured;
        const diff = new Date(DROP_TARGET_DATE).getTime() - Date.now();
        if (diff <= 0) {
          reply = `🤖 Aura Pilot: The featured drop "${feat.title}" is LIVE right now! Vault price is $${feat.price}.`;
        } else {
          const h = Math.floor(diff / (1000 * 60 * 60));
          const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
          reply = `🤖 Aura Pilot: Next featured drop "${feat.title}" opens in approximately ${h}h ${m}m! VIP Gold & Orion members get 1h early access.`;
        }
        chipHtml = `<a href="pages/drops.html" class="inline-block mt-2 px-3 py-1 bg-orange-500/20 border border-orange-400 text-orange-300 text-[11px] font-mono-code font-bold rounded-lg hover:bg-orange-500/30 transition-colors">View Drops Vault →</a>`;
      } else if (lower.includes('drops refundable') || lower.includes('drop refund')) {
        reply = '🤖 Aura Pilot: Time-gated drop purchases are limited-edition digital assets. If a file is corrupted or fails specs, store credit or instant replacement is guaranteed!';
        chipHtml = `<a href="pages/drops.html" class="inline-block mt-2 px-3 py-1 bg-orange-500/20 border border-orange-400 text-orange-300 text-[11px] font-mono-code font-bold rounded-lg hover:bg-orange-500/30 transition-colors">View Drops Vault →</a>`;
      } else if (lower.includes('testimonial') || lower.includes('review') || lower.includes('case study') || lower.includes('client love')) {
        reply = '🤖 Aura Pilot: Check out our 320+ creator transmissions and verified case studies! You can filter by Discord, Reddit, or Twitter.';
        chipHtml = `<a href="pages/stories.html" class="inline-block mt-2 px-3 py-1 bg-pink-500/20 border border-pink-400 text-pink-300 text-[11px] font-mono-code font-bold rounded-lg hover:bg-pink-500/30 transition-colors">Read Stories & Case Studies →</a>`;
      } else if (lower.includes('leave a review') || lower.includes('write review') || lower.includes('send review') || lower.includes('post review')) {
        reply = '🤖 Aura Pilot: We love hearing from creators! Click below to scroll directly to the Public Transmission Portal.';
        chipHtml = `<a href="pages/stories.html#leave" class="inline-block mt-2 px-3 py-1 bg-pink-500/20 border border-pink-400 text-pink-300 text-[11px] font-mono-code font-bold rounded-lg hover:bg-pink-500/30 transition-colors">Leave A Review →</a>`;
      } else if (lower.includes('refund') || lower.includes('return') || lower.includes('cancel')) {
        reply = '🤖 Aura Pilot: Digital asset purchases guarantee immediate replacement or store credit if corrupted or defective.';
        chipHtml = `<a href="pages/help.html#search=refund" class="inline-block mt-2 px-3 py-1 bg-cyan-500/20 border border-cyan-400 text-cyan-300 text-[11px] font-mono-code font-bold rounded-lg hover:bg-cyan-500/30 transition-colors">Open Help Center →</a>`;
      } else if (lower.includes('license') || lower.includes('rights') || lower.includes('commercial')) {
        reply = '🤖 Aura Pilot: All assets from the Aura 3D Store come with 100% commercial usage rights for streaming and monetization.';
        chipHtml = `<a href="pages/help.html#search=license" class="inline-block mt-2 px-3 py-1 bg-cyan-500/20 border border-cyan-400 text-cyan-300 text-[11px] font-mono-code font-bold rounded-lg hover:bg-cyan-500/30 transition-colors">Open Help Center →</a>`;
      } else if (lower.includes('file') || lower.includes('format') || lower.includes('vrm') || lower.includes('fbx')) {
        reply = '🤖 Aura Pilot: Our 3D models ship in .VRM, .FBX, .OBJ, Blender .BLEND, and Unity VRChat PhysBones packages.';
        chipHtml = `<a href="pages/help.html#search=files" class="inline-block mt-2 px-3 py-1 bg-cyan-500/20 border border-cyan-400 text-cyan-300 text-[11px] font-mono-code font-bold rounded-lg hover:bg-cyan-500/30 transition-colors">Open Help Center →</a>`;
      } else if (lower.includes('point') || lower.includes('stardust') || lower.includes('reward') || lower.includes('vip')) {
        reply = '🤖 Aura Pilot: Earn 1 Point per $1 spent! Climb from Rookie to Orion to unlock free emote passes and 15% discount codes.';
        chipHtml = `<a href="pages/vip.html" class="inline-block mt-2 px-3 py-1 bg-amber-500/20 border border-amber-400 text-amber-300 text-[11px] font-mono-code font-bold rounded-lg hover:bg-amber-500/30 transition-colors">View VIP Pass →</a>`;
      } else if (lower.includes('tier') || lower.includes('rookie') || lower.includes('silver') || lower.includes('gold') || lower.includes('orion')) {
        reply = '🤖 Aura Pilot: Our Royalty Rewards tiers (Rookie, Silver, Gold, Orion) unlock priority queues and private Discord channels.';
        chipHtml = `<a href="pages/vip.html" class="inline-block mt-2 px-3 py-1 bg-amber-500/20 border border-amber-400 text-amber-300 text-[11px] font-mono-code font-bold rounded-lg hover:bg-amber-500/30 transition-colors">View VIP Pass →</a>`;
      } else if (lower.includes('affiliate') || lower.includes('partner') || lower.includes('commission') || lower.includes('earn')) {
        reply = '🤖 Aura Pilot: Recommend Aura Artistry to your streaming community and earn 20% to 30% monthly PayPal commission!';
        chipHtml = `<a href="pages/affiliates.html" class="inline-block mt-2 px-3 py-1 bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-[11px] font-mono-code font-bold rounded-lg hover:bg-emerald-500/30 transition-colors">Join Affiliate Hub →</a>`;
      } else if (lower.includes('portfolio') || lower.includes('vault') || lower.includes('showcase') || lower.includes('work') || lower.includes('hall of fame')) {
        reply = '🤖 Aura Pilot: Explore all 36 master works in our Vault! Filter by 16 disciplines, check the Spotlight 3D Wall, or upvote your favorites.';
        chipHtml = `<a href="pages/portfolio.html" class="inline-block mt-2 px-3 py-1 bg-purple-500/20 border border-purple-400 text-purple-300 text-[11px] font-mono-code font-bold rounded-lg hover:bg-purple-500/30 transition-colors">Open The Vault →</a>`;
      } else if (lower.includes('comic') || lower.includes('reader') || lower.includes('story') || lower.includes('book') || lower.includes('issue')) {
        reply = '🤖 Aura Pilot: Read Issue #1: "Aura Artistry: The Journey"! Flip through 8 interactive 3D motion pages and collect foil variant covers.';
        chipHtml = `<a href="pages/comic-reader.html#open" class="inline-block mt-2 px-3 py-1 bg-amber-500/20 border border-amber-400 text-amber-300 text-[11px] font-mono-code font-bold rounded-lg hover:bg-amber-500/30 transition-colors">Read Comic Book →</a>`;
      } else if (lower.includes('privacy') || lower.includes('cookies') || lower.includes('data') || lower.includes('store data')) {
        reply = '🤖 Aura Pilot: Transparent Orbit Privacy Policy: We store cart items, preferences, and callsigns strictly in your browser localStorage. No server databases or tracking cookies!';
        chipHtml = `<a href="pages/privacy.html" class="inline-block mt-2 px-3 py-1 bg-cyan-500/20 border border-cyan-400 text-cyan-300 text-[11px] font-mono-code font-bold rounded-lg hover:bg-cyan-500/30 transition-colors">Read Privacy Policy →</a>`;
      } else if (lower.includes('terms') || lower.includes('rules') || lower.includes('legal') || lower.includes('terms of service')) {
        reply = '🤖 Aura Pilot: Rules of Engagement: You receive 100% commercial usage rights on paid deliverables. Store orders and custom quotes are simulated demos.';
        chipHtml = `<a href="pages/terms.html" class="inline-block mt-2 px-3 py-1 bg-amber-500/20 border border-amber-400 text-amber-300 text-[11px] font-mono-code font-bold rounded-lg hover:bg-amber-500/30 transition-colors">Read Terms of Service →</a>`;
      } else if (lower.includes('find') || lower.includes('search') || lower.includes('command') || lower.includes('palette')) {
        reply = `🤖 Aura Pilot: Opening studio Command Palette for query "${text}"...`;
        chipHtml = `<button type="button" onclick="window.auraOpenPalette && window.auraOpenPalette('${text.replace(/'/g, "\\'")}')" class="inline-block mt-2 px-3 py-1 bg-purple-500/20 border border-purple-400 text-purple-300 text-[11px] font-mono-code font-bold rounded-lg hover:bg-purple-500/30 transition-colors">Launch Command Palette ⌘K →</button>`;
        setTimeout(() => {
          if (window.auraOpenPalette) window.auraOpenPalette(text);
        }, 600);
      }

      setTimeout(() => {
        body.innerHTML += `
          <div class="text-left text-xs font-mono-code text-amber-300 bg-amber-900/20 p-2.5 rounded-xl border border-amber-500/30 space-y-1">
            <div>${reply}</div>
            ${chipHtml}
          </div>
        `;
        body.scrollTop = body.scrollHeight;
      }, 500);
    });
  }
}

document.addEventListener('DOMContentLoaded', initChatbot);
