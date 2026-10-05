import React from 'react';
import { Sparkles, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';

interface CTASectionProps {
  onActivateQuote: () => void;
  onOpenPortal: () => void;
}

export const CTASection: React.FC<CTASectionProps> = ({
  onActivateQuote,
  onOpenPortal
}) => {
  return (
    <section className="relative py-20 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="relative aura-glass p-8 sm:p-14 rounded-3xl border-purple-500/40 overflow-hidden text-center flex flex-col items-center justify-center shadow-[0_25px_60px_rgba(0,0,0,0.9)]">
        {/* Background Radial Glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/30 via-pink-900/20 to-indigo-900/30 pointer-events-none" />
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-pink-600/20 rounded-full blur-3xl pointer-events-none" />

        {/* Content */}
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono-code font-bold mb-6">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>READY TO ELEVATE YOUR PRESENCE?</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight uppercase leading-tight mb-6">
            Begin Your <br />
            <span className="aura-gradient-nebula font-heading">
              Transformation Today
            </span>
          </h2>

          <p className="text-gray-300 text-base sm:text-lg mb-8 leading-relaxed max-w-2xl mx-auto">
            Join over 12,000 creators, streamers, and game developers leveraging Aura Artistry’s 3D cinematic assets.
          </p>

          {/* Check Chips */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-10 text-xs sm:text-sm font-mono-code font-bold text-purple-200">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 border border-purple-500/30">
              <CheckCircle2 className="w-4 h-4 text-green-400" />
              <span>Superfast Concept Speed</span>
            </div>

            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 border border-purple-500/30">
              <CheckCircle2 className="w-4 h-4 text-green-400" />
              <span>Full Source Assets</span>
            </div>

            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 border border-purple-500/30">
              <CheckCircle2 className="w-4 h-4 text-green-400" />
              <span>Dedicated Studio Art Director</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onActivateQuote}
              className="aura-btn-primary px-8 py-4 rounded-full text-base font-bold text-white shadow-2xl flex items-center gap-2"
            >
              <span>Activate Project Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenPortal}
              className="aura-glass px-8 py-4 rounded-full text-base font-bold text-gray-200 hover:text-white border-purple-500/30 transition-all"
            >
              Access Client Portal
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
