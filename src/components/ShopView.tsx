/* introduced by prompt ten */
import React, { useState, useEffect } from 'react';
import {
  Search,
  Sparkles,
  Star,
  Layers,
  SlidersHorizontal,
  Plus,
  Check,
  Eye,
  X,
  RotateCcw,
  ArrowRight,
  ShieldCheck,
  Box,
  ShoppingBag
} from 'lucide-react';
import { ShopItem, CartItem } from '../types';
import { SHOP_ITEMS } from '../data/auraData';

interface ShopViewProps {
  onAddToCart: (item: ShopItem) => void;
  compareList: ShopItem[];
  onToggleCompare: (item: ShopItem) => void;
  onClearCompare: () => void;
  recentlyViewed: ShopItem[];
  onAddRecentlyViewed: (item: ShopItem) => void;
  onClearRecentlyViewed: () => void;
  addToast: (type: 'success' | 'info' | 'warning' | 'error', title: string, message: string) => void;
  calmMode?: boolean;
}

export const ShopView: React.FC<ShopViewProps> = ({
  onAddToCart,
  compareList,
  onToggleCompare,
  onClearCompare,
  recentlyViewed,
  onAddRecentlyViewed,
  onClearRecentlyViewed,
  addToast,
  calmMode = false
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All Assets');
  const [sortBy, setSortBy] = useState<'Featured' | 'Price Low-High' | 'Price High-Low' | 'Top Rated'>('Featured');
  const [selectedProductForQuickView, setSelectedProductForQuickView] = useState<ShopItem | null>(null);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);

  const filterCategories = [
    'All Assets',
    '3D PFPs & Avatars',
    'Stream Overlays',
    'VTuber Rigs',
    'Motion Graphics',
    'Brand Kits'
  ];

  // Filter & Sort Logic
  const filteredProducts = SHOP_ITEMS.filter((item) => {
    const matchesCategory =
      selectedCategory === 'All Assets' || item.category === selectedCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'Price Low-High') return a.price - b.price;
    if (sortBy === 'Price High-Low') return b.price - a.price;
    if (sortBy === 'Top Rated') return b.rating - a.rating;
    return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
  });

  const handleOpenQuickView = (product: ShopItem) => {
    setSelectedProductForQuickView(product);
    onAddRecentlyViewed(product);
  };

  const handleCompareClick = (product: ShopItem, e: React.MouseEvent) => {
    e.stopPropagation();
    const isAlready = compareList.some((c) => c.id === product.id);
    if (!isAlready && compareList.length >= 3) {
      addToast('warning', 'Compare limit reached', 'Maximum 3 items allowed in compare tray.');
      return;
    }
    onToggleCompare(product);
  };

  return (
    <div className="pt-24 pb-24 px-4 sm:px-6 max-w-7xl mx-auto space-y-16">
      {/* 1. Shop Hero Section */}
      <section className="relative text-center py-12 md:py-20 overflow-hidden aura-glass rounded-3xl border border-purple-500/20 px-6">
        {/* Floating Halo Shards Background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-1/3 -left-12 w-48 h-48 bg-purple-600/20 rounded-full blur-2xl" />
          <div className="absolute bottom-10 -right-12 w-64 h-64 bg-pink-500/15 rounded-full blur-2xl" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono-code uppercase font-bold tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>DIGITAL 3D ASSET MARKETPLACE</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight">
            Royalty-Free <span className="aura-gradient-nebula bg-clip-text text-transparent">3D Store</span>
          </h1>

          <p className="text-gray-300 text-sm sm:text-base font-medium max-w-2xl mx-auto leading-relaxed">
            Instant digital downloads for creators, streamers, and motion designers. High-density VRM models, stream overlays, VTuber rigs, and brand kits with 100% commercial IP rights.
          </p>
        </div>
      </section>

      {/* 2. Toolbar & Controls */}
      <section className="aura-glass rounded-2xl p-4 sm:p-6 border border-white/10 space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-purple-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="search 3D avatars, overlays..."
              className="w-full pl-10 pr-4 py-2.5 bg-black/50 border border-white/15 rounded-full text-xs text-white placeholder-gray-400 font-mono-code focus:outline-none focus:border-purple-400 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Sort Select & Result Count Chip */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
            <span className="font-mono-code text-xs text-purple-300 font-bold px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30">
              {sortedProducts.length} / {SHOP_ITEMS.length} ASSETS
            </span>

            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-3.5 h-3.5 text-gray-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-black/60 border border-white/15 text-xs text-white font-mono-code px-3 py-2 rounded-full focus:outline-none focus:border-purple-400"
              >
                <option value="Featured">Featured First</option>
                <option value="Price Low-High">Price: Low to High</option>
                <option value="Price High-Low">Price: High to Low</option>
                <option value="Top Rated">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Filter Tabs Radiogroup */}
        <div role="radiogroup" aria-label="Asset Categories" className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {filterCategories.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                role="radio"
                aria-checked={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-xs font-mono-code font-bold whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg border border-purple-400/40'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/5'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Product Grid */}
      {sortedProducts.length === 0 ? (
        <div className="text-center py-20 aura-glass rounded-3xl border border-white/10 space-y-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-purple-500/10 flex items-center justify-center border border-purple-500/30 text-purple-300 text-2xl font-mono-code">
            🪐
          </div>
          <h3 className="text-2xl font-bold text-white">No Stardust Found</h3>
          <p className="text-gray-400 text-xs font-mono-code max-w-sm mx-auto">
            No 3D assets match your active search or filter tags.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All Assets');
            }}
            className="px-4 py-2 rounded-full bg-purple-600/30 text-purple-200 border border-purple-400/30 text-xs font-mono-code font-bold hover:bg-purple-600/50"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedProducts.map((product) => {
            const isCompared = compareList.some((c) => c.id === product.id);

            return (
              <div
                key={product.id}
                className="group relative aura-glass-card rounded-2xl border border-white/10 p-5 space-y-4 hover:border-purple-500/50 transition-all duration-300 hover:shadow-[0_15px_35px_rgba(168,85,247,0.2)] flex flex-col justify-between"
              >
                {/* Ribbon Tag */}
                {product.ribbon && (
                  <div className="absolute top-3 right-3 z-10 font-mono-code text-[10px] text-black font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-amber-400 shadow-md">
                    {product.ribbon}
                  </div>
                )}

                {/* 3D Orbit Skin Preview Container */}
                <div
                  onClick={() => handleOpenQuickView(product)}
                  className="relative h-48 rounded-xl overflow-hidden cursor-pointer bg-black/40 border border-white/5 group/image"
                >
                  <img
                    src={product.imageUrl}
                    alt={product.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover/image:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />

                  {/* 3D Orbit Hover Chip */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                    <span className="font-mono-code text-[10px] text-purple-200 bg-purple-900/80 px-2.5 py-1 rounded-full border border-purple-400/40 flex items-center gap-1 backdrop-blur-sm">
                      <Box className="w-3 h-3 text-cyan-400 animate-spin-slow" />
                      <span>3D Orbit View</span>
                    </span>
                    <span className="font-mono-code text-[10px] text-amber-300 font-bold bg-black/60 px-2 py-1 rounded-md border border-amber-500/30 flex items-center gap-1">
                      <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                      {product.rating} ({product.reviewsCount})
                    </span>
                  </div>
                </div>

                {/* Info Block */}
                <div className="space-y-2 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-code text-[10px] text-purple-400 font-bold uppercase tracking-wider">
                      {product.category}
                    </span>
                    <span className="font-mono-code text-[10px] text-emerald-400 font-bold uppercase px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                      Digital Asset
                    </span>
                  </div>

                  <h3
                    onClick={() => handleOpenQuickView(product)}
                    className="text-lg font-bold text-white hover:text-purple-300 cursor-pointer line-clamp-1 transition-colors"
                  >
                    {product.title}
                  </h3>

                  <p className="text-xs text-gray-400 line-clamp-2">
                    {product.specs.join(' • ')}
                  </p>
                </div>

                {/* Bottom Actions */}
                <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                  <span className="font-mono-code text-xl font-extrabold text-amber-400">
                    ${product.price} <span className="text-[10px] text-gray-400 font-normal">USD</span>
                  </span>

                  <div className="flex items-center gap-2">
                    {/* Compare Button */}
                    <button
                      onClick={(e) => handleCompareClick(product, e)}
                      title={isCompared ? 'Remove from compare' : 'Add to compare'}
                      className={`p-2 rounded-xl text-xs font-mono-code transition-colors border ${
                        isCompared
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                          : 'bg-white/5 text-gray-300 hover:bg-white/10 border-white/10'
                      }`}
                    >
                      <Layers className="w-3.5 h-3.5" />
                    </button>

                    {/* Get Button */}
                    <button
                      onClick={() => onAddToCart(product)}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-mono-code text-xs font-bold border border-purple-400/30 flex items-center gap-1.5 shadow-md transition-all active:scale-95"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Get</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 4. Recently Viewed Strip */}
      {recentlyViewed.length > 0 && (
        <section className="aura-glass rounded-2xl p-6 border border-white/10 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="font-mono-code text-xs text-purple-300 font-bold uppercase tracking-wider flex items-center gap-2">
              <Eye className="w-4 h-4 text-cyan-400" />
              <span>RECENTLY VIEWED HISTORY ({recentlyViewed.length})</span>
            </span>
            <button
              onClick={onClearRecentlyViewed}
              className="text-xs font-mono-code text-gray-400 hover:text-white flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Clear History</span>
            </button>
          </div>

          <div className="flex items-center gap-4 overflow-x-auto pb-2 scrollbar-none">
            {recentlyViewed.map((item) => (
              <div
                key={item.id}
                onClick={() => handleOpenQuickView(item)}
                className="flex-none w-48 aura-glass-card rounded-xl p-3 border border-white/5 cursor-pointer hover:border-purple-500/40 transition-all space-y-2"
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-24 object-cover rounded-lg"
                />
                <span className="font-bold text-xs text-white block truncate">{item.title}</span>
                <span className="font-mono-code text-xs text-amber-400 font-bold block">${item.price} USD</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. Bottom-Left Compare Tray */}
      {compareList.length > 0 && (
        <div className="fixed bottom-6 left-6 z-40 aura-glass-floating rounded-2xl p-4 border border-amber-500/40 shadow-2xl flex items-center gap-4 animate-in slide-in-from-bottom-4 duration-300 max-w-md">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-amber-400" />
            <div>
              <span className="font-mono-code text-xs font-bold text-white block">
                COMPARE TRAY ({compareList.length}/3)
              </span>
              <span className="text-[10px] text-gray-400">Side-by-side asset spec matrix</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsCompareModalOpen(true)}
              className="px-3 py-1.5 rounded-xl bg-amber-500 text-black font-mono-code text-xs font-extrabold uppercase shadow-md hover:bg-amber-400 transition-colors"
            >
              Compare Now
            </button>
            <button
              onClick={onClearCompare}
              className="p-1 rounded-full text-gray-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 6. Quick View Modal */}
      {selectedProductForQuickView && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in"
          onClick={() => setSelectedProductForQuickView(null)}
        >
          <div
            className="w-full max-w-2xl aura-glass-floating rounded-3xl border border-purple-500/40 p-6 space-y-6 shadow-2xl relative overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-mono-code text-xs text-purple-300 font-bold uppercase tracking-wider">
                {selectedProductForQuickView.category} • QUICK VIEW
              </span>
              <button
                onClick={() => setSelectedProductForQuickView(null)}
                className="p-1.5 rounded-full text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <img
                src={selectedProductForQuickView.imageUrl}
                alt={selectedProductForQuickView.title}
                className="w-full h-64 object-cover rounded-2xl border border-white/10"
              />

              <div className="space-y-4">
                <h3 className="text-2xl font-extrabold text-white">
                  {selectedProductForQuickView.title}
                </h3>

                <div className="flex items-center gap-2 text-amber-400 font-mono-code text-xs">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <span>{selectedProductForQuickView.rating} rating</span>
                  <span className="text-gray-400">({selectedProductForQuickView.reviewsCount} reviews)</span>
                </div>

                <div className="space-y-2">
                  <span className="font-mono-code text-xs text-gray-400 font-bold block uppercase">
                    Deliverable Specs:
                  </span>
                  <ul className="space-y-1 text-xs text-gray-300 font-mono-code">
                    {selectedProductForQuickView.specs.map((s, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="font-mono-code text-2xl font-extrabold text-amber-400">
                    ${selectedProductForQuickView.price} USD
                  </span>
                  <button
                    onClick={() => {
                      onAddToCart(selectedProductForQuickView);
                      setSelectedProductForQuickView(null);
                    }}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-mono-code text-xs font-bold shadow-lg"
                  >
                    Get Asset Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 7. Compare Table Modal */}
      {isCompareModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in"
          onClick={() => setIsCompareModalOpen(false)}
        >
          <div
            className="w-full max-w-4xl aura-glass-floating rounded-3xl border border-amber-500/40 p-6 space-y-6 shadow-2xl relative overflow-x-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-mono-code text-xs text-amber-400 font-bold uppercase tracking-wider">
                SIDE-BY-SIDE ASSET COMPARISON MATRIX
              </span>
              <button
                onClick={() => setIsCompareModalOpen(false)}
                className="p-1.5 rounded-full text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <table className="w-full text-left text-xs text-gray-300 font-mono-code border-collapse">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="p-3 text-purple-400 font-bold uppercase">Feature</th>
                  {compareList.map((item) => (
                    <th key={item.id} className="p-3 text-white font-bold text-sm">
                      {item.title}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-white/5">
                  <td className="p-3 text-gray-400 font-bold">Price</td>
                  {compareList.map((item) => {
                    const minPrice = Math.min(...compareList.map((c) => c.price));
                    const isBest = item.price === minPrice;
                    return (
                      <td key={item.id} className="p-3 text-amber-400 font-bold">
                        ${item.price} USD {isBest && '⭐'}
                      </td>
                    );
                  })}
                </tr>

                <tr className="border-b border-white/5">
                  <td className="p-3 text-gray-400 font-bold">Rating</td>
                  {compareList.map((item) => {
                    const maxRating = Math.max(...compareList.map((c) => c.rating));
                    const isBest = item.rating === maxRating;
                    return (
                      <td key={item.id} className="p-3 text-white">
                        {item.rating} ({item.reviewsCount}) {isBest && '⭐'}
                      </td>
                    );
                  })}
                </tr>

                <tr className="border-b border-white/5">
                  <td className="p-3 text-gray-400 font-bold">Category</td>
                  {compareList.map((item) => (
                    <td key={item.id} className="p-3 text-purple-300">
                      {item.category}
                    </td>
                  ))}
                </tr>

                <tr className="border-b border-white/5">
                  <td className="p-3 text-gray-400 font-bold">Deliverables</td>
                  {compareList.map((item) => (
                    <td key={item.id} className="p-3 text-gray-300">
                      {item.specs.join(', ')}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="p-3 text-gray-400 font-bold">Commercial License</td>
                  {compareList.map((item) => (
                    <td key={item.id} className="p-3 text-emerald-400 font-bold">
                      100% Commercial IP ⭐
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
