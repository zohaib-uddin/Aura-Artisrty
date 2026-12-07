import React, { useState, useEffect } from 'react';
import { PORTFOLIO_SPOTLIGHT } from '../data/auraData';
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight, Eye } from 'lucide-react';

interface SpotlightCarouselProps {
  onCommissionArt: () => void;
  onBrowsePortfolio: () => void;
}

export const SpotlightCarousel: React.FC<SpotlightCarouselProps> = ({
  onCommissionArt,
  onBrowsePortfolio
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalItems = PORTFOLIO_SPOTLIGHT.length;

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % totalItems);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + totalItems) % totalItems);
  };

  // Autoplay loop
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused, activeIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const currentItem = PORTFOLIO_SPOTLIGHT[activeIndex];

  return (
    <section className="relative py-20 px-4 sm:px-6 max-w-7xl mx-auto overflow-hidden">
      {/* Section Header & CTAs */}
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
        <div>
          <span className="font-mono-code text-xs text-amber-400 font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30">
            HAND-CRAFTED ARTISTRY
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white mt-3">
            Hand-Crafted <span className="aura-gradient-gold">Anime & Furry Art</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base mt-2 max-w-xl">
            Cinematic key art, high-poly cel-shaded renders, and custom avatar designs built for collectors and creators.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={onCommissionArt}
            className="aura-btn-primary px-6 py-3 rounded-full text-xs font-bold text-white shadow-xl flex items-center gap-2"
          >
            <span>Commission Art Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onBrowsePortfolio}
            className="aura-glass px-6 py-3 rounded-full text-xs font-bold text-gray-200 hover:text-white border-purple-500/30 transition-all"
          >
            Browse Portfolio Showcase
          </button>
        </div>
      </div>

      {/* 3D Fanned Carousel Stage */}
      <div 
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative min-h-[460px] sm:min-h-[520px] flex items-center justify-center py-6"
        style={{ perspective: '1000px' }}
      >
        <div className="relative w-full max-w-4xl h-[380px] sm:h-[440px] flex items-center justify-center">
          {PORTFOLIO_SPOTLIGHT.map((item, index) => {
            // Calculate relative offset position
            let offset = index - activeIndex;
            if (offset < -2) offset += totalItems;
            if (offset > 2) offset -= totalItems;

            const isCenter = offset === 0;
            const isLeft = offset === -1 || (activeIndex === 0 && index === totalItems - 1);
            const isRight = offset === 1 || (activeIndex === totalItems - 1 && index === 0);

            // Hide cards further than 1 position
            if (Math.abs(offset) > 1) return null;

            let transform = 'translate3d(0, 0, 0) scale(1) rotateY(0deg)';
            let opacity = 1;
            let zIndex = 30;

            if (offset === -1) {
              transform = 'translate3d(-55%, 0, -120px) scale(0.82) rotateY(15deg)';
              opacity = 0.45;
              zIndex = 10;
            } else if (offset === 1) {
              transform = 'translate3d(55%, 0, -120px) scale(0.82) rotateY(-15deg)';
              opacity = 0.45;
              zIndex = 10;
            }

            return (
              <div
                key={item.id}
                onClick={() => setActiveIndex(index)}
                onContextMenu={(e) => e.preventDefault()}
                onDragStart={(e) => e.preventDefault()}
                className={`aura-protected-wrap absolute w-[85%] sm:w-[620px] h-full rounded-3xl overflow-hidden aura-glass border-purple-500/40 transition-all duration-700 ease-out cursor-pointer shadow-[0_25px_60px_rgba(0,0,0,0.9)] ${
                  isCenter ? 'ring-2 ring-purple-500/60 shadow-[0_0_40px_rgba(168,85,247,0.3)]' : ''
                }`}
                style={{
                  transform,
                  opacity,
                  zIndex
                }}
              >
                {/* Artwork Background Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  draggable={false}
                  className="w-full h-full object-cover aura-protected-img"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0612] via-[#0A0612]/40 to-transparent" />

                {/* Card Content Overlay */}
                <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 flex flex-col justify-end">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono-code text-[11px] text-amber-300 font-bold uppercase tracking-wider bg-black/60 px-2.5 py-1 rounded border border-amber-500/30">
                      {item.category} • {item.year}
                    </span>
                    <span className="font-mono-code text-xs text-purple-300">
                      {item.stats}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-300 line-clamp-2 mt-2">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Carousel Navigation Bar */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-6 z-40 bg-[#0A0612]/90 px-6 py-2 rounded-full border border-purple-500/30 backdrop-blur-md">
          <button
            onClick={prevSlide}
            className="p-2 rounded-full hover:bg-white/10 text-gray-300 hover:text-white transition-colors"
            aria-label="Previous Slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Monospace Fraction Counter */}
          <span className="font-mono-code text-xs font-bold text-purple-300 tracking-wider">
            0{activeIndex + 1} / 0{totalItems}
          </span>

          <button
            onClick={nextSlide}
            className="p-2 rounded-full hover:bg-white/10 text-gray-300 hover:text-white transition-colors"
            aria-label="Next Slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};
