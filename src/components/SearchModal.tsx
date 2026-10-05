/* introduced by prompt nine */
import React, { useState } from 'react';
import { Search, X, Sparkles, ArrowRight } from 'lucide-react';
import { AURA_SERVICES, SHOP_ITEMS } from '../data/auraData';

interface SearchModalProps {
  onClose: () => void;
  onSelectResult: (title: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ onClose, onSelectResult }) => {
  const [query, setQuery] = useState('');

  const filteredServices = AURA_SERVICES.filter(
    (s) => s.title.toLowerCase().includes(query.toLowerCase()) || s.description.toLowerCase().includes(query.toLowerCase())
  );

  const filteredShop = SHOP_ITEMS.filter(
    (i) => i.title.toLowerCase().includes(query.toLowerCase()) || i.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-start justify-center pt-20 p-4">
      <div className="aura-glass max-w-2xl w-full p-6 rounded-3xl border-purple-500/40 shadow-2xl animate-in slide-in-from-top-4 duration-200">
        {/* Search Bar Input */}
        <div className="flex items-center gap-3 border-b border-white/10 pb-4 mb-4">
          <Search className="w-5 h-5 text-purple-400" />
          <input
            type="text"
            placeholder="Search 16 studio services, VRM models, stream overlays, kits..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="flex-1 bg-transparent text-white placeholder-gray-500 font-medium text-sm focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-white/10 text-gray-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Feed */}
        <div className="max-h-[380px] overflow-y-auto space-y-4 pr-1">
          {query && (
            <div>
              <span className="font-mono-code text-[10px] text-purple-300 font-bold uppercase tracking-wider block mb-2">
                STUDIO SERVICES ({filteredServices.length})
              </span>
              <div className="space-y-1.5">
                {filteredServices.map((srv) => (
                  <div
                    key={srv.id}
                    onClick={() => {
                      onSelectResult(srv.title);
                      onClose();
                    }}
                    className="p-3 rounded-xl hover:bg-purple-600/20 border border-transparent hover:border-purple-500/30 cursor-pointer flex items-center justify-between text-xs transition-colors"
                  >
                    <div>
                      <span className="font-bold text-white block">{srv.title}</span>
                      <span className="text-gray-400 text-[11px]">{srv.description}</span>
                    </div>
                    <span className="font-mono-code text-amber-300 font-bold">{srv.priceRange}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {query && (
            <div>
              <span className="font-mono-code text-[10px] text-green-400 font-bold uppercase tracking-wider block mb-2">
                INSTANT ASSET KITS ({filteredShop.length})
              </span>
              <div className="space-y-1.5">
                {filteredShop.map((shop) => (
                  <div
                    key={shop.id}
                    onClick={() => {
                      onSelectResult(shop.title);
                      onClose();
                    }}
                    className="p-3 rounded-xl hover:bg-purple-600/20 border border-transparent hover:border-purple-500/30 cursor-pointer flex items-center justify-between text-xs transition-colors"
                  >
                    <div>
                      <span className="font-bold text-white block">{shop.title}</span>
                      <span className="text-purple-400 font-mono-code text-[10px]">{shop.category}</span>
                    </div>
                    <span className="font-mono-code text-white font-bold">${shop.price}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {!query && (
            <div className="text-center py-8 text-xs text-gray-400">
              <Sparkles className="w-8 h-8 text-purple-400 mx-auto mb-2 opacity-60" />
              <span>Type keywords like "VTuber", "Overlay", "Logo", or "Blender" to search.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
