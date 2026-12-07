import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/auraData';
import { GalleryItem } from '../types';
import { Heart, Sparkles, Tag, Eye } from 'lucide-react';

interface GallerySectionProps {
  likedItems: Record<string, boolean>;
  onToggleLike: (itemId: string) => void;
  onPreviewItem: (item: GalleryItem) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({
  likedItems,
  onToggleLike,
  onPreviewItem
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Avatar PFP', 'Furry Overlay', 'Twitch HUD', 'Stream Gear', 'Cyber Avatar'];

  const filteredItems = activeCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section className="relative py-10 sm:py-16 md:py-20 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-10">
        <div>
          <span className="font-mono-code text-[10px] sm:text-xs text-purple-400 font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30">
            PFP & BROADCAST SHOWCASE
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white mt-2 sm:mt-3">
            PFP & Stream <span className="aura-gradient-aurora">Overlays Gallery</span>
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm md:text-base mt-1.5 sm:mt-2">
            Explore high-poly avatars, transparent Twitch broadcast overlays, and interactive stream gear.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-mono-code font-semibold transition-all ${
                activeCategory === cat
                  ? 'bg-purple-600 text-white border border-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.4)]'
                  : 'bg-[#120A1E] text-gray-400 hover:text-white border border-white/10 hover:border-white/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {filteredItems.map((item) => {
          const isLiked = !!likedItems[item.id];
          const likeCount = item.likes + (isLiked ? 1 : 0);

          return (
            <div
              key={item.id}
              className="group aura-glass rounded-2xl overflow-hidden border-white/10 hover:border-purple-400/80 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image & Overlay Area */}
              <div
                className="relative h-48 sm:h-64 overflow-hidden bg-[#0A0612] aura-protected-wrap"
                onContextMenu={(e) => e.preventDefault()}
                onDragStart={(e) => e.preventDefault()}
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  draggable={false}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 aura-protected-img"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120A1E] via-transparent to-black/40 opacity-70" />

                {/* Top Rarity Badge */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded text-[10px] font-mono-code font-bold bg-black/80 text-amber-300 border border-amber-500/40 shadow-md">
                  {item.rarity}
                </div>

                {/* Heart Burst Button */}
                <button
                  onClick={() => onToggleLike(item.id)}
                  className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all ${
                    isLiked
                      ? 'bg-pink-500 text-white shadow-[0_0_15px_#EC4899] scale-110'
                      : 'bg-black/60 text-gray-300 hover:text-pink-400 border border-white/10'
                  }`}
                  aria-label="Like item"
                >
                  <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                </button>

                {/* Hover Quick Preview Trigger */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-xs">
                  <button
                    onClick={() => onPreviewItem(item)}
                    className="px-4 py-2 rounded-full bg-white text-black font-bold text-xs flex items-center gap-1.5 shadow-xl hover:bg-gray-100 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Quick Preview</span>
                  </button>
                </div>
              </div>

              {/* Content Footer */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                    <span className="font-mono-code text-[10px] sm:text-[11px] text-purple-400 font-bold uppercase tracking-wider">
                      {item.format}
                    </span>
                    <span className="font-mono-code text-xs sm:text-sm font-bold text-green-400">
                      {item.price}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-purple-300 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs text-gray-400 line-clamp-2 mt-1">
                    {item.description}
                  </p>
                </div>

                {/* Tags & Likes Row */}
                <div className="mt-3 sm:mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded text-[9px] font-mono-code bg-purple-500/10 text-purple-300 border border-purple-500/20"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <span className="font-mono-code text-xs text-pink-400 flex items-center gap-1">
                    <Heart className="w-3 h-3 fill-current" />
                    <span>{likeCount}</span>
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
