import React from 'react';
import { X, Play, Sparkles } from 'lucide-react';

interface ShowreelModalProps {
  onClose: () => void;
}

export const ShowreelModal: React.FC<ShowreelModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
      <div className="aura-glass max-w-4xl w-full p-6 rounded-3xl border-purple-500/50 shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h3 className="text-xl font-bold text-white">Aura Artistry Showreel 2026</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-white/10 text-gray-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cinematic Video Showcase Canvas */}
        <div className="relative w-full h-[320px] sm:h-[460px] rounded-2xl bg-[#0A0612] border border-white/10 overflow-hidden flex flex-col items-center justify-center text-center p-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-purple-600 to-pink-500 flex items-center justify-center text-white shadow-[0_0_40px_#A855F7] mb-4 animate-pulse">
            <Play className="w-10 h-10 fill-current ml-1" />
          </div>

          <span className="font-mono-code text-xs text-amber-300 font-bold uppercase tracking-widest bg-black/60 px-3 py-1 rounded-full border border-amber-500/40 mb-2">
            4K 60FPS CINEMATIC HIGHLIGHTS
          </span>

          <h4 className="text-2xl font-extrabold text-white">3D Environments & VTuber Rigs Showcase</h4>
          <p className="text-xs text-gray-400 max-w-md mt-1">
            Demonstrating our raytraced Unreal Engine 5 environments, PhysBone fur rigging, and OBS broadcast overlay suites.
          </p>
        </div>
      </div>
    </div>
  );
};
