/* introduced by prompt eighteen */
// Aura Artistry — Mobile Touch Carousel Engine (Momentum Drag, Touch Autoplay Chip & Thumb-Safe Counter)

import { enableDrag } from './touch.js';

export function initCarouselEngine() {
  document.querySelectorAll('.aura-carousel, [data-carousel]').forEach(carousel => {
    const track = carousel.querySelector('.carousel-track, [data-carousel-track]');
    if (!track) return;

    let isTouch = document.documentElement.classList.contains('touch');
    let autoPlayTimer = null;
    let isPlaying = !isTouch; // Disabled by default on touch

    // 1. Momentum Drag Setup
    enableDrag(track, {
      lockAxis: 'x',
      onDragMove: ({ deltaX }) => {
        track.scrollLeft -= deltaX;
      },
      onDragEnd: ({ velocityX }) => {
        // Momentum scroll
        const scrollAmount = velocityX * 300;
        track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      }
    });

    // 2. Touch Autoplay Opt-In Chip
    if (isTouch) {
      const playChip = document.createElement('button');
      playChip.className = 'carousel-autoplay-chip text-[10px] font-mono-code px-3 py-1 rounded-full bg-purple-900/80 text-purple-200 border border-purple-500/40 absolute bottom-3 right-3 z-10 flex items-center gap-1';
      playChip.innerHTML = '▶ Autoplay';

      playChip.addEventListener('click', () => {
        isPlaying = !isPlaying;
        playChip.innerHTML = isPlaying ? '⏸ Pause' : '▶ Autoplay';
        if (isPlaying) startAutoplay(); else stopAutoplay();
      });

      carousel.style.position = 'relative';
      carousel.appendChild(playChip);
    }

    function startAutoplay() {
      if (autoPlayTimer) clearInterval(autoPlayTimer);
      autoPlayTimer = setInterval(() => {
        if (!isPlaying) return;
        const maxScroll = track.scrollWidth - track.clientWidth;
        if (track.scrollLeft >= maxScroll - 10) {
          track.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          track.scrollBy({ left: track.clientWidth * 0.8, behavior: 'smooth' });
        }
      }, 4000);
    }

    function stopAutoplay() {
      if (autoPlayTimer) {
        clearInterval(autoPlayTimer);
        autoPlayTimer = null;
      }
    }

    if (isPlaying) startAutoplay();

    // 3. Move Counter to Top-Right Corner on Mobile (Out of Thumb Zone)
    const counter = carousel.querySelector('.carousel-counter');
    if (counter && isTouch) {
      counter.classList.remove('bottom-4', 'left-1/2', '-translate-x-1/2');
      counter.classList.add('top-3', 'right-3', 'bottom-auto', 'left-auto', 'translate-x-0');
    }
  });

  console.log('🎡 Aura Artistry Carousel Touch Engine Online');
}
