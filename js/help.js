/* introduced by prompt eleven */
// Aura Artistry — Help Center & Knowledge Base JS Engine

import { helpKb } from './data.js';

export function initHelpPage() {
  const searchInput = document.getElementById('help-search-input');
  const accordionContainer = document.getElementById('help-accordion-container');
  const emptyState = document.getElementById('help-empty-state');
  const liveAnnouncer = document.getElementById('help-aria-live');

  if (!accordionContainer) return;

  let activeCategory = 'ALL';
  let searchTerm = '';
  let debounceTimer = null;

  function highlightText(text, query) {
    if (!query) return text;
    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return text.replace(regex, '<span class="aura-kb-highlight">$1</span>');
  }

  function renderAccordion() {
    let filtered = helpKb.filter(item => {
      const matchCat = activeCategory === 'ALL' || item.category === activeCategory;
      const matchQuery = !searchTerm ||
        item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchTerm.toLowerCase());
      return matchCat && matchQuery;
    });

    if (liveAnnouncer) {
      liveAnnouncer.textContent = `Showing ${filtered.length} knowledge base articles.`;
    }

    if (filtered.length === 0) {
      accordionContainer.innerHTML = '';
      if (emptyState) emptyState.classList.remove('hidden');
      return;
    }

    if (emptyState) emptyState.classList.add('hidden');

    accordionContainer.innerHTML = filtered.map((item, idx) => {
      const qHigh = highlightText(item.question, searchTerm);
      const aHigh = highlightText(item.answer, searchTerm);

      let chipLink = '';
      if (item.linkChip) {
        let href = '#';
        if (item.linkChip.type === 'shop') href = 'pages/shop.html';
        else if (item.linkChip.type === 'pricing') href = 'index.html#pricing';
        else if (item.linkChip.type === 'contact') href = 'index.html#contact';
        else if (item.linkChip.type === 'discord') href = 'https://discord.gg';
        else if (item.linkChip.type === 'vip') href = 'pages/vip.html';
        else if (item.linkChip.type === 'kits') href = 'pages/kits.html';
        else if (item.linkChip.type === 'email') href = 'mailto:support@auraartistry.com';

        chipLink = `
          <a href="${href}" class="inline-flex items-center gap-1.5 px-3 py-1 bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 text-xs font-mono-code font-bold rounded-lg hover:bg-cyan-500/30 transition-colors mt-3">
            <span>${item.linkChip.label}</span>
            <span>→</span>
          </a>
        `;
      }

      return `
        <div class="kb-item-row aura-glass rounded-2xl border border-purple-500/20 overflow-hidden transition-all duration-300">
          <button
            type="button"
            class="kb-toggle-btn w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
            aria-expanded="false"
            aria-controls="kb-answer-${item.id}"
          >
            <div class="flex items-center gap-3">
              <span class="text-xs font-mono-code font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 shrink-0">
                ${item.category}
              </span>
              <h3 class="text-sm font-bold text-white hover:text-cyan-300 transition-colors">
                ${qHigh}
              </h3>
            </div>
            <span class="kb-icon text-cyan-400 text-lg font-mono-code transition-transform duration-300">
              +
            </span>
          </button>

          <div
            id="kb-answer-${item.id}"
            class="kb-answer-body hidden px-5 pb-5 pt-1 text-xs text-gray-300 leading-relaxed border-t border-white/5 bg-black/20"
          >
            <p>${aHigh}</p>
            ${chipLink}
          </div>
        </div>
      `;
    }).join('');

    // Attach accordion toggles
    accordionContainer.querySelectorAll('.kb-toggle-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', (!expanded).toString());

        const icon = btn.querySelector('.kb-icon');
        const answer = btn.nextElementSibling;

        if (expanded) {
          if (answer) answer.classList.add('hidden');
          if (icon) icon.textContent = '+';
        } else {
          if (answer) answer.classList.remove('hidden');
          if (icon) icon.textContent = '−';
        }
      });
    });
  }

  // Category filter cards
  document.querySelectorAll('.help-cat-card').forEach(card => {
    card.addEventListener('click', () => {
      const cat = card.getAttribute('data-category');
      if (cat) {
        activeCategory = cat;

        // Visual active state
        document.querySelectorAll('.help-cat-card').forEach(c => c.classList.remove('border-cyan-400', 'bg-cyan-500/10'));
        card.classList.add('border-cyan-400', 'bg-cyan-500/10');

        renderAccordion();

        const targetSec = document.getElementById('kb-accordion-section');
        if (targetSec) {
          targetSec.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  // Live search input with debounce
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        searchTerm = e.target.value.trim();
        renderAccordion();
      }, 150);
    });
  }

  // Check URL Hash or Query Params (e.g. #search=refund or ?q=license)
  function checkUrlParams() {
    const hash = window.location.hash;
    if (hash.includes('search=')) {
      const q = decodeURIComponent(hash.split('search=')[1] || '');
      if (q && searchInput) {
        searchInput.value = q;
        searchTerm = q;
      }
    }
  }

  checkUrlParams();
  renderAccordion();

  // "Ask Aura Pilot" chatbot trigger in help footer
  const askPilotBtn = document.getElementById('help-ask-pilot-btn');
  if (askPilotBtn) {
    askPilotBtn.addEventListener('click', () => {
      const modal = document.getElementById('chat-modal-shell');
      const input = document.getElementById('chat-input-text');
      if (modal) {
        modal.classList.remove('hidden');
        if (input) input.focus();
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', initHelpPage);
