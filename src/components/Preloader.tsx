import React, { useEffect, useState, useRef } from 'react';

// ─── Logo Image Import (same as navbar) ────────────────────────────────────────
import logoImg from '../assets/logo.png';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const [phase, setPhase] = useState<'loading' | 'reveal' | 'done'>('loading');
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const duration = 1800; // Fast & smooth — under 2 seconds
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const raw = Math.min(elapsed / duration, 1);
      
      // Smooth ease-out cubic for premium feel
      const eased = 1 - Math.pow(1 - raw, 3);
      const currentProgress = Math.floor(eased * 100);
      
      setProgress(currentProgress);

      if (raw < 1) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        // Loading complete → reveal phase
        setPhase('reveal');
        setTimeout(() => {
          setPhase('done');
          setIsFading(true);
          setTimeout(onComplete, 600);
        }, 400);
      }
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[10000] bg-[#050008] flex flex-col items-center justify-center transition-all duration-600 ${
        isFading ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* ─── Premium Preloader Styles ─────────────────────────────────── */}
      <style>{`
        @keyframes preloader-logo-in {
          0% { opacity: 0; transform: scale(0.8) translateY(10px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes preloader-text-in {
          0% { opacity: 0; letter-spacing: 0.5em; }
          100% { opacity: 1; letter-spacing: 0.25em; }
        }
        @keyframes preloader-bar-glow {
          0%, 100% { box-shadow: 0 0 8px rgba(168,85,247,0.4), 0 0 20px rgba(236,72,153,0.2); }
          50% { box-shadow: 0 0 15px rgba(168,85,247,0.7), 0 0 35px rgba(236,72,153,0.4); }
        }
        @keyframes preloader-reveal {
          0% { opacity: 1; }
          100% { opacity: 0; transform: scale(1.02); }
        }
        @keyframes preloader-percent-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }
        .preloader-logo {
          animation: preloader-logo-in 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .preloader-text {
          animation: preloader-text-in 1s cubic-bezier(0.16, 1, 0.3, 1) 0.3s forwards;
          opacity: 0;
        }
        .preloader-bar-track {
          animation: preloader-bar-glow 2s ease-in-out infinite;
        }
        .preloader-done {
          animation: preloader-reveal 0.6s ease-in forwards;
        }
      `}</style>

      <div className={`relative flex flex-col items-center ${phase === 'done' ? 'preloader-done' : ''}`}>

        {/* ─── Logo Image (same as navbar) ─────────────────────────────── */}
        <div className="preloader-logo">
          <img
            src={logoImg}
            alt="Aura Artistry"
            className="w-54 h-54 sm:w-58 sm:h-58 object-contain drop-shadow-[0_0_30px_rgba(168,85,247,0.5)]"
            draggable={false}
          />
        </div>

        {/* ─── AURA ARTISTRY Text ──────────────────────────────────────── */}
        <div className="preloader-text flex flex-col items-center gap-1">
          <span className="text-lg sm:text-xl font-extrabold text-white tracking-[0.25em] uppercase">
            AURA <span className="text-purple-400">ARTISTRY</span>
          </span>
          <span className="text-[9px] sm:text-[10px] font-mono-code text-gray-500 tracking-[0.3em] uppercase">
            Digital Dimensions Studio
          </span>
        </div>

        {/* ─── Loading Bar — Premium Netflix Style ─────────────────────── */}
        <div className="w-72 sm:w-80 flex flex-col items-center gap-3">
          
          {/* Bar Track */}
          <div className="preloader-bar-track w-full h-[3px] bg-[#1a0e2e] rounded-full overflow-hidden relative">
            {/* Progress Fill */}
            <div
              className="h-full rounded-full transition-none relative"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(90deg, #7c3aed, #ec4899, #f59e0b)',
              }}
            >
              {/* Leading edge glow dot */}
              {progress > 0 && progress < 100 && (
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
              )}
            </div>
          </div>

          {/* Percentage Counter */}
          <div className="flex items-center justify-between w-full">
            <span className="text-[10px] font-mono-code text-gray-600 tracking-wider uppercase">
              {progress < 100 ? 'Loading' : 'Ready'}
            </span>
            <span 
              className="text-sm font-mono-code font-bold tabular-nums"
              style={{
                color: progress < 50 ? '#a78bfa' : progress < 100 ? '#ec4899' : '#f59e0b',
                animation: progress >= 100 ? 'preloader-percent-pulse 0.5s ease-in-out 2' : 'none',
              }}
            >
              {progress}%
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};