import React, { useEffect, useRef } from 'react';
import { X, Check, Minus, Sparkles } from 'lucide-react';
import { WEBSITE_TIERS } from '../data/auraData';

interface TierComparisonModalProps {
  onClose: () => void;
  onSelectTier: (tierName: string, price: number) => void;
}

export const TierComparisonModal: React.FC<TierComparisonModalProps> = ({
  onClose,
  onSelectTier
}) => {
  const modalRef = useRef<HTMLDivElement | null>(null);

  // Focus trap and ESC key listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const COMPARISON_ROWS = [
    { feature: 'Pages Custom Layout', silver: '2 Pages', bronze: '4 Pages', diamond: '6 Pages' },
    { feature: 'Logo Design Inclusion', silver: 'Logo Included', bronze: 'Logo & Brand Guide', diamond: 'Full Brand Asset Bundle' },
    { feature: 'Stock Royalty-Free Images', silver: 'Included', bronze: '4 Royalty-Free', diamond: '6 Royalty-Free' },
    { feature: 'Banner jQuery Sliders', silver: '1 Banner', bronze: '3 Banners', diamond: '3 Banners' },
    { feature: 'Contact / Lead Form', silver: '1 Form', bronze: 'Lead Capturing', diamond: 'Lead Capturing' },
    { feature: 'W3C Certified HTML5', silver: 'Yes', bronze: 'Yes', diamond: 'Yes' },
    { feature: 'Deployment & DNS Setup', silver: 'Yes', bronze: 'Yes', diamond: 'Yes' },
    { feature: 'Custom Icon Design', silver: 'No', bronze: 'No', diamond: 'Free Custom Set' },
    { feature: 'Google Sitemap XML', silver: 'No', bronze: 'No', diamond: 'Free Automated' },
    { feature: 'Post-Launch Tweaks', silver: '2 Revisions', bronze: 'Unlimited Minor', diamond: 'Priority Unlimited' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tier-modal-title"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="w-full max-w-4xl aura-glass-floating rounded-3xl border border-cyan-500/40 p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <span className="font-mono-code text-[10px] text-amber-300 bg-amber-400/10 px-2.5 py-1 rounded border border-amber-400/30 uppercase tracking-widest font-bold">
              TRANSPARENT TIER COMPARISON
            </span>
            <h2 id="tier-modal-title" className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Website Voyage <span className="aura-gradient-text">Matrix</span>
            </h2>
          </div>

          <button
            onClick={onClose}
            aria-label="Close comparison matrix"
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-gray-300 border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-white font-mono-code text-xs">
                <th className="py-3 px-4 font-bold text-gray-400">FEATURE MATRIX</th>
                {WEBSITE_TIERS.map((tier) => (
                  <th key={tier.id} className="py-3 px-4 text-center">
                    <div className="font-bold text-sm text-cyan-300">{tier.name}</div>
                    <div className="text-amber-400 font-extrabold text-base">${tier.price} USD</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {COMPARISON_ROWS.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 px-4 font-mono-code font-bold text-gray-200">{row.feature}</td>
                  <td className="py-3 px-4 text-center font-mono-code">
                    {row.silver === 'No' ? <Minus className="w-4 h-4 text-gray-600 mx-auto" /> : <span className="text-gray-300">{row.silver}</span>}
                  </td>
                  <td className="py-3 px-4 text-center font-mono-code">
                    {row.bronze === 'No' ? <Minus className="w-4 h-4 text-gray-600 mx-auto" /> : <span className="text-orange-300 font-bold">{row.bronze}</span>}
                  </td>
                  <td className="py-3 px-4 text-center font-mono-code">
                    {row.diamond === 'No' ? <Minus className="w-4 h-4 text-gray-600 mx-auto" /> : <span className="text-purple-300 font-bold">{row.diamond}</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Action Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/10">
          {WEBSITE_TIERS.map((tier) => (
            <button
              key={tier.id}
              onClick={() => {
                onClose();
                onSelectTier(tier.name, tier.price);
              }}
              className="w-full py-3 rounded-2xl font-mono-code text-xs font-bold text-white uppercase bg-white/10 hover:bg-cyan-500/20 border border-white/15 hover:border-cyan-400 transition-all"
            >
              SELECT {tier.name.toUpperCase()} (${tier.price})
            </button>
          ))}
        </div>

      </div>
    </div>
  );
};
