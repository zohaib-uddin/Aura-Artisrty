/* introduced by prompt thirteen */
// Aura Artistry — Mood Shader & Atmospheric Effects Manager

export function initMoodEngine(currentMood = 'default') {
  const root = document.documentElement;
  if (!root) return;

  // Cleanup existing mood classes
  root.classList.remove('mood-urge', 'mood-love', 'mood-calm');

  // Check for mobile reduction or prefers-reduced-motion
  const isMobile = window.innerWidth < 768;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    root.classList.add('mood-calm');
    return;
  }

  if (currentMood === 'urge') {
    root.classList.add('mood-urge');
  } else if (currentMood === 'love') {
    root.classList.add('mood-love');
  } else if (currentMood === 'calm') {
    root.classList.add('mood-calm');
  }
}
