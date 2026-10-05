import React, { useEffect, useState } from 'react';

interface CustomCursorProps {
  calmMode?: boolean;
}

export const CustomCursor: React.FC<CustomCursorProps> = ({ calmMode = false }) => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trailPos, setTrailPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Check if touch device
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      setIsTouchDevice(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });

      // Check if hovering interactive element
      const target = e.target as HTMLElement | null;
      if (target) {
        const isInteractive = target.closest('button, a, input, select, textarea, [role="button"], .aura-glass');
        setIsHovered(!!isInteractive);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Smooth lerp trailing ring
  useEffect(() => {
    if (isTouchDevice || calmMode) return;
    let animId: number;

    const lerp = () => {
      setTrailPos((prev) => ({
        x: prev.x + (pos.x - prev.x) * 0.18,
        y: prev.y + (pos.y - prev.y) * 0.18,
      }));
      animId = requestAnimationFrame(lerp);
    };

    animId = requestAnimationFrame(lerp);
    return () => cancelAnimationFrame(animId);
  }, [pos, isTouchDevice, calmMode]);

  if (isTouchDevice || calmMode) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999]" aria-hidden="true">
      {/* Central Glowing Dot */}
      <div
        className="fixed w-3 h-3 bg-purple-400 rounded-full shadow-[0_0_12px_#A855F7] -translate-x-1/2 -translate-y-1/2 transition-transform duration-75 ease-out"
        style={{
          left: `${pos.x}px`,
          top: `${pos.y}px`,
          transform: `translate(-50%, -50%) scale(${isHovered ? 1.5 : 1})`,
        }}
      />

      {/* Trailing Ring */}
      <div
        className={`fixed rounded-full border transition-all duration-300 -translate-x-1/2 -translate-y-1/2 ${
          isHovered
            ? 'w-12 h-12 border-pink-500/80 bg-pink-500/10 shadow-[0_0_20px_rgba(236,72,153,0.3)]'
            : 'w-8 h-8 border-purple-400/40 bg-purple-500/5'
        }`}
        style={{
          left: `${trailPos.x}px`,
          top: `${trailPos.y}px`,
        }}
      />
    </div>
  );
};
