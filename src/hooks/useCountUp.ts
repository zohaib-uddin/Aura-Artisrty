// src/hooks/useCountUp.ts
import { useState, useEffect, useRef } from 'react';

interface UseCountUpOptions {
  target: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
}

export const useCountUp = ({
  target,
  duration = 2000,
  decimals = 0,
  prefix = '',
  suffix = '',
}: UseCountUpOptions) => {
  const [display, setDisplay] = useState(`${prefix}0${decimals > 0 ? '.' + '0'.repeat(decimals) : ''}${suffix}`);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false); // ✅ useRef instead of useState — no re-render issues

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const formatNumber = (num: number): string => {
      const fixed = num.toFixed(decimals);
      const parts = fixed.split('.');
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      return `${prefix}${parts.join('.')}${suffix}`;
    };

    const startAnimation = () => {
      if (hasAnimated.current) return; // ✅ Guard: only once
      hasAnimated.current = true;

      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = eased * target;

        setDisplay(formatNumber(current));

        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          setDisplay(formatNumber(target)); // ✅ Snap to exact final value
        }
      };

      requestAnimationFrame(tick);
    };

    // ✅ Check immediately if already in viewport on mount
    const rect = node.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;

    if (rect.top < windowHeight * 0.85 && rect.bottom > 0) {
      // Already visible — start after a tiny delay so DOM is ready
      const timeout = setTimeout(startAnimation, 100);
      return () => clearTimeout(timeout);
    }

    // Otherwise use IntersectionObserver
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          observer.disconnect();
          startAnimation();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [target, duration, decimals, prefix, suffix]);

  return { display, ref };
};