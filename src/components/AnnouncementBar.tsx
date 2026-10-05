import React, { useState, useEffect } from 'react';
import { Sparkles, Flame, ShieldCheck, X } from 'lucide-react';

interface AnnouncementBarProps {
  calmMode: boolean;
}

export const AnnouncementBar: React.FC<AnnouncementBarProps> = ({ calmMode }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  const announcements = [
    {
      icon: <Sparkles className="w-3.5 h-3.5 text-amber-400" />,
      text: '🚀 AURA 3D KITS V4.0 JUST DROPPED — 20% OFF ALL UNREAL ENGINE & BLENDER PACKS WITH CODE SAVE5',
      badge: 'SPECIAL RELEASE'
    },
    {
      icon: <Flame className="w-3.5 h-3.5 text-pink-400" />,
      text: '🔥 ACCEPTING NEW CUSTOM COMMISSIONS FOR Q3/Q4 STREAMERS & INDIE GAME STUDIOS',
      badge: 'LIMITED SLOTS'
    },
    {
      icon: <ShieldCheck className="w-3.5 h-3.5 text-green-400" />,
      text: '🛡️ 100% COMMERCIAL LICENSING & SOURCE FILES INCLUDED ON EVERY 3D MESH & OVERLAY',
      badge: 'VERIFIED GUARANTEE'
    }
  ];

  useEffect(() => {
    if (calmMode || isPaused || isDismissed) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % announcements.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [calmMode, isPaused, isDismissed, announcements.length]);

  if (calmMode || isDismissed) return null;

  const current = announcements[currentIndex];

  return (
    <div 
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative z-40 bg-gradient-to-r from-[#120A1E] via-[#170D28] to-[#120A1E] border-b border-purple-500/20 px-4 py-1.5 text-xs text-gray-200"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex-1 flex items-center justify-center gap-2 text-center transition-opacity duration-300">
          <span className="px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-mono-code text-[10px] font-bold border border-purple-500/30">
            {current.badge}
          </span>
          <span className="flex items-center gap-1.5 font-medium">
            {current.icon}
            <span>{current.text}</span>
          </span>
        </div>

        <button
          onClick={() => setIsDismissed(true)}
          className="text-gray-400 hover:text-white p-1 rounded hover:bg-white/10 transition-colors"
          aria-label="Close Announcement"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Animated Progress Underline */}
      <div className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-purple-500 via-pink-500 to-amber-400 transition-all duration-300"
        style={{
          width: isPaused ? '100%' : '100%',
          animation: isPaused ? 'none' : 'auraProgress 4s linear infinite'
        }}
      />
    </div>
  );
};
