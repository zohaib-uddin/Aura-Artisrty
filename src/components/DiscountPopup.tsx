import React, { useState } from 'react';
import { Gift, Copy, Check, X, Sparkles } from 'lucide-react';

interface DiscountPopupProps {
  onClose: () => void;
  onCopyCode: (code: string) => void;
}

export const DiscountPopup: React.FC<DiscountPopupProps> = ({ onClose, onCopyCode }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText('SAVE5');
    setCopied(true);
    onCopyCode('SAVE5');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative aura-glass max-w-md w-full p-8 rounded-3xl border-amber-500/50 shadow-[0_0_50px_rgba(245,158,11,0.3)] text-center animate-in zoom-in-95 duration-300">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-400 to-pink-500 mx-auto flex items-center justify-center shadow-lg mb-4">
          <Gift className="w-8 h-8 text-black" />
        </div>

        <span className="font-mono-code text-xs text-amber-300 font-bold tracking-widest uppercase bg-amber-500/20 px-3 py-1 rounded-full border border-amber-500/40">
          AURA EXCLUSIVE BONUS
        </span>

        <h3 className="text-2xl font-extrabold text-white mt-3">
          Exclusive 5% Off Bonus!
        </h3>

        <p className="text-xs text-gray-300 mt-2 leading-relaxed">
          Unlock 5% instant discount on your first custom 3D commission or instant asset kit purchase.
        </p>

        {/* Promo Code Box */}
        <div className="mt-6 p-3 rounded-2xl bg-[#0A0612] border border-amber-500/40 flex items-center justify-between">
          <div className="font-mono-code text-lg font-black text-amber-400 tracking-wider pl-2">
            SAVE5
          </div>

          <button
            onClick={handleCopy}
            className="aura-btn-primary px-4 py-2 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 shadow-md"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'COPIED!' : 'COPY CODE'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
