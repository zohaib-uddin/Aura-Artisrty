/* introduced by prompt twenty */
// Aura Artistry — Owner Mode Engine, Edit Hint Injector & Manual Helper

import { fileMap, SYSTEM_VERSION } from './data.js';
import { showAuraToast } from './utils.js';

export function initDocsEngine() {
  const isOwner = window.location.search.includes('owner=1');

  // 1. Owner Mode Edit Chips Injection across live site pages
  if (isOwner) {
    injectOwnerChips();
  }

  // 2. Setup Docs Page Features if on pages/docs.html
  if (document.getElementById('docs-toc-nav') || document.getElementById('file-map-tree')) {
    renderFileMapTree();
    setupCopyCodeButtons();
    setupTOCScrollHighlight();
  }
}

function injectOwnerChips() {
  // Map of DOM element targets to owner edit instructions
  const chipTargets = [
    { selector: '#rate-menu-grid, .rate-menu-card', text: '✏️ edit in data.js (rateMenu)', targetAnchor: 'pages/docs.html?owner=1#content-editing' },
    { selector: '#team-members-grid, .team-card', text: '✏️ edit in data.js (team)', targetAnchor: 'pages/docs.html?owner=1#content-editing' },
    { selector: '#shop-products-grid, .product-card', text: '✏️ edit in data.js (products)', targetAnchor: 'pages/docs.html?owner=1#content-editing' },
    { selector: '#portfolio-gallery-root, .portfolio-card', text: '✏️ edit in data.js (portfolioData)', targetAnchor: 'pages/docs.html?owner=1#content-editing' },
    { selector: '#help-accordion-container, .faq-item', text: '✏️ edit in data.js (faqsData)', targetAnchor: 'pages/docs.html?owner=1#chatbot' },
    { selector: '#drops-vault-hero, #countdown-timer-display', text: '✏️ edit in data.js (DROP_TARGET_DATE)', targetAnchor: 'pages/docs.html?owner=1#content-editing' },
    { selector: '#stories-testimonials-grid, .testimonial-card', text: '✏️ edit in data.js (testimonials)', targetAnchor: 'pages/docs.html?owner=1#content-editing' },
    { selector: '#footer-contact-info, footer', text: '✏️ edit in data.js (config)', targetAnchor: 'pages/docs.html?owner=1#content-editing' }
  ];

  chipTargets.forEach(item => {
    const el = document.querySelector(item.selector);
    if (el && !el.querySelector('.aura-owner-chip')) {
      // Ensure parent container is relative
      const parent = el.closest('section') || el;
      if (getComputedStyle(parent).position === 'static') {
        parent.style.position = 'relative';
      }

      const chip = document.createElement('a');
      chip.className = 'aura-owner-chip';
      chip.href = item.targetAnchor.startsWith('pages/') && window.location.pathname.includes('pages/') ? item.targetAnchor.replace('pages/', '') : item.targetAnchor;
      chip.title = 'Click to open Owner Manual recipe for this section';
      chip.innerHTML = `${item.text} →`;
      parent.appendChild(chip);
    }
  });
}

function renderFileMapTree() {
  const container = document.getElementById('file-map-tree');
  if (!container || !fileMap) return;

  container.innerHTML = fileMap.map(group => `
    <div class="space-y-2">
      <div class="text-xs font-mono-code font-bold text-purple-300 uppercase tracking-wider flex items-center gap-2 border-b border-purple-500/30 pb-1">
        <span>📁</span>
        <span>${group.group}</span>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-2 pl-3">
        ${group.files.map(f => `
          <div class="p-2 rounded-lg bg-[#0d0718] border border-purple-500/20 text-xs font-mono-code space-y-0.5">
            <div class="text-cyan-300 font-bold flex items-center justify-between">
              <span>${f.path}</span>
              <span class="text-[10px] text-gray-500">ROOT</span>
            </div>
            <p class="text-gray-400 text-[11px] leading-snug">${f.desc}</p>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

function setupCopyCodeButtons() {
  document.querySelectorAll('.copy-code-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const parent = btn.closest('.doc-code-block');
      if (!parent) return;
      const code = parent.querySelector('code, pre');
      if (!code) return;

      const text = code.innerText || code.textContent;
      navigator.clipboard.writeText(text).then(() => {
        const original = btn.innerText;
        btn.innerText = 'Copied! ✓';
        btn.classList.add('bg-emerald-500/40', 'text-emerald-200');
        showAuraToast('Code snippet copied to clipboard', 'success');

        setTimeout(() => {
          btn.innerText = original;
          btn.classList.remove('bg-emerald-500/40', 'text-emerald-200');
        }, 2000);
      }).catch(() => {
        showAuraToast('Failed to copy. Please select manually.', 'warning');
      });
    });
  });
}

function setupTOCScrollHighlight() {
  const tocLinks = document.querySelectorAll('#docs-toc-nav a');
  if (tocLinks.length === 0) return;

  const sections = Array.from(document.querySelectorAll('section[id]'));

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 120;
    sections.forEach(sec => {
      if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
        const id = sec.getAttribute('id');
        tocLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('bg-purple-600/40', 'border-purple-400', 'text-white');
            link.classList.remove('bg-purple-950/40', 'text-gray-400');
          } else {
            link.classList.remove('bg-purple-600/40', 'border-purple-400', 'text-white');
            link.classList.add('bg-purple-950/40', 'text-gray-400');
          }
        });
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', initDocsEngine);
