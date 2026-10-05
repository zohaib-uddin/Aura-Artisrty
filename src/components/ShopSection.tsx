import React, { useState } from 'react';
import { SHOP_ITEMS } from '../data/auraData';
import { ShopItem } from '../types';
import { Star, ShoppingBag, RotateCw, Check, Scale, X, Sparkles } from 'lucide-react';

interface ShopSectionProps {
  onAddToCart: (item: ShopItem) => void;
}

export const ShopSection: React.FC<ShopSectionProps> = ({ onAddToCart }) => {
  const [compareList, setCompareList] = useState<ShopItem[]>([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [hoveredOrbitId, setHoveredOrbitId] = useState<string | null>(null);

  const toggleCompare = (item: ShopItem) => {
    if (compareList.some((c) => c.id === item.id)) {
      setCompareList(compareList.filter((c) => c.id !== item.id));
    } else {
      if (compareList.length >= 3) return; // Limit to 3 items
      setCompareList([...compareList, item]);
    }
  };

  return (
    <section className="relative py-20 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
        <div>
          <span className="font-mono-code text-xs text-green-400 font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-green-500/10 border border-green-500/30">
            INSTANT ASSET DOWNLOADS
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white mt-3">
            Instant 3D Assets <span className="aura-gradient-aurora">& Kits</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base mt-2">
            Buy pre-built Blender assets, OBS stream overlays, and royalty-free audio packs ready for instant download.
          </p>
        </div>

        {/* Compare Tray Trigger */}
        {compareList.length > 0 && (
          <button
            onClick={() => setIsCompareModalOpen(true)}
            className="aura-glass px-5 py-2.5 rounded-full text-xs font-mono-code font-bold text-amber-300 border-amber-500/40 flex items-center gap-2 shadow-xl hover:bg-amber-500/20 transition-all"
          >
            <Scale className="w-4 h-4 text-amber-400" />
            <span>COMPARE TRAY ({compareList.length}/3)</span>
          </button>
        )}
      </div>

      {/* Shop Products Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {SHOP_ITEMS.map((item) => {
          const isComparing = compareList.some((c) => c.id === item.id);
          const isOrbiting = hoveredOrbitId === item.id;

          return (
            <div
              key={item.id}
              className="group aura-glass rounded-2xl overflow-hidden border-white/10 hover:border-purple-400/80 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Product Thumbnail with 3D Orbit Spin hover */}
              <div
                onMouseEnter={() => setHoveredOrbitId(item.id)}
                onMouseLeave={() => setHoveredOrbitId(null)}
                className="relative h-52 overflow-hidden bg-[#0A0612]"
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className={`w-full h-full object-cover transition-transform duration-700 ${
                    isOrbiting ? 'rotate-180 scale-110' : 'group-hover:scale-105'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120A1E] via-transparent to-black/30" />

                {/* Ribbon Tag */}
                {item.ribbon && (
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded text-[10px] font-mono-code font-bold bg-purple-600 text-white shadow-md">
                    {item.ribbon}
                  </div>
                )}

                {/* 3D Orbit Spin Chip Badge */}
                <div className="absolute top-3 right-3 px-2 py-1 rounded-full bg-black/60 backdrop-blur-md text-purple-300 text-[10px] font-mono-code flex items-center gap-1 border border-white/10">
                  <RotateCw className={`w-3 h-3 ${isOrbiting ? 'animate-spin' : ''}`} />
                  <span>3D Orbit</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono-code text-[10px] text-purple-400 uppercase font-bold">
                      {item.category}
                    </span>
                    <div className="flex items-center gap-1 text-xs font-mono-code text-amber-400 font-bold">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span>{item.rating}</span>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors">
                    {item.title}
                  </h3>

                  <ul className="mt-2 space-y-1">
                    {item.specs.map((spec) => (
                      <li key={spec} className="text-[11px] text-gray-400 flex items-center gap-1.5">
                        <Check className="w-3 h-3 text-green-400 shrink-0" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Actions & Price Row */}
                <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                  <span className="font-mono-code text-xl font-extrabold text-white">
                    ${item.price}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleCompare(item)}
                      className={`p-2 rounded-xl transition-colors ${
                        isComparing
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          : 'bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white border border-white/10'
                      }`}
                      title="Compare asset"
                    >
                      <Scale className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => onAddToCart(item)}
                      className="aura-btn-primary px-3.5 py-2 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 shadow-md"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Get</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Compare Tray Side-by-Side Modal */}
      {isCompareModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="aura-glass max-w-4xl w-full p-6 sm:p-8 rounded-3xl border-amber-500/40 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <div className="flex items-center gap-2">
                <Scale className="w-5 h-5 text-amber-400" />
                <h3 className="text-xl font-bold text-white">Asset Comparison Tray</h3>
              </div>
              <button
                onClick={() => setIsCompareModalOpen(false)}
                className="p-1 rounded-full hover:bg-white/10 text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {compareList.map((comp) => (
                <div key={comp.id} className="bg-[#0A0612] p-4 rounded-2xl border border-white/10 flex flex-col justify-between">
                  <div>
                    <img src={comp.imageUrl} alt={comp.title} className="w-full h-32 object-cover rounded-xl mb-3" />
                    <span className="font-mono-code text-[10px] text-purple-400 uppercase font-bold">{comp.category}</span>
                    <h4 className="font-bold text-white text-sm mt-1">{comp.title}</h4>
                    <span className="font-mono-code text-lg font-bold text-amber-400 block mt-2">${comp.price}</span>

                    <ul className="mt-3 space-y-1 border-t border-white/10 pt-3 text-xs text-gray-300">
                      {comp.specs.map((s) => (
                        <li key={s} className="flex items-center gap-1">
                          <Check className="w-3 h-3 text-green-400" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => {
                      onAddToCart(comp);
                      setIsCompareModalOpen(false);
                    }}
                    className="mt-4 w-full aura-btn-primary py-2 rounded-xl text-xs font-bold text-white text-center"
                  >
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
