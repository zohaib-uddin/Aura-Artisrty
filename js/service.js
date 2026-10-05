/* introduced by prompt seventeen */
// Aura Artistry — Service Page Micro-Interactions, Orbit Chip Sparkles & Viewport Mascot Nods

import { burst } from './fx.js';

export function initServiceEngine() {
  // Orbit Chips Sparkle on Hover
  document.addEventListener('mouseover', (e) => {
    const chip = e.target.closest('.orbit-chip, [data-orbit-chip], .service-hero-chip');
    if (chip && !chip.dataset.sparkledRecently) {
      chip.dataset.sparkledRecently = 'true';
      const rect = chip.getBoundingClientRect();
      burst(rect.left + rect.width / 2, rect.top + rect.height / 2, ['#a855f7', '#06b6d4', '#f59e0b'], 12);
      setTimeout(() => { delete chip.dataset.sparkledRecently; }, 1000);
    }
  });

  // Mascot Bust & Emote Card Viewport Entry Nod Observer
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const card = entry.target;
          if (!card.dataset.nodded) {
            card.dataset.nodded = 'true';
            card.classList.add('animate-bounce');
            setTimeout(() => card.classList.remove('animate-bounce'), 800);
          }
          observer.unobserve(card);
        }
      });
    }, { threshold: 0.3 });

    document.querySelectorAll('.mascot-card, .emote-face-card, [data-mascot]').forEach((el) => {
      observer.observe(el);
    });
  }

  console.log('✨ Aura Artistry Service Page Delights Engine Online');
}
