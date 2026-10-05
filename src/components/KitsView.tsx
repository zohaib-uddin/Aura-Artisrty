/* introduced by prompt ten */
import React, { useState } from 'react';
import {
  Box,
  Sparkles,
  Plus,
  Check,
  X,
  Tv,
  User,
  Smile,
  Zap,
  Disc,
  Bell,
  ArrowRight,
  ShieldCheck,
  Percent,
  Trash2
} from 'lucide-react';
import { KitItem } from '../types';
import { KIT_ITEMS } from '../data/auraData';
import { CheckoutModal } from './CheckoutModal';

interface KitsViewProps {
  kitBox: KitItem[];
  onToggleKitItem: (item: KitItem) => void;
  onClearKitBox: () => void;
  onConfirmBundleCheckout: (order: any) => void;
  addToast: (type: 'success' | 'info' | 'warning' | 'error', title: string, message: string) => void;
  calmMode?: boolean;
}

export const KitsView: React.FC<KitsViewProps> = ({
  kitBox,
  onToggleKitItem,
  onClearKitBox,
  onConfirmBundleCheckout,
  addToast,
  calmMode = false
}) => {
  const [flyingCube, setFlyingCube] = useState<{ id: string; color: string } | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isBoxBouncing, setIsBoxBouncing] = useState(false);

  // Icon Resolver Helper
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'User': return <User className="w-5 h-5" />;
      case 'Tv': return <Tv className="w-5 h-5" />;
      case 'Smile': return <Smile className="w-5 h-5" />;
      case 'Zap': return <Zap className="w-5 h-5" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5" />;
      case 'Disc': return <Disc className="w-5 h-5" />;
      case 'Bell': return <Bell className="w-5 h-5" />;
      default: return <Box className="w-5 h-5" />;
    }
  };

  // Tier Discount Math:
  // 3+ items = 15%
  // 5+ items = 25%
  // 7+ items = 35%
  const itemCount = kitBox.length;
  let discountPercent = 0;
  if (itemCount >= 7) {
    discountPercent = 35;
  } else if (itemCount >= 5) {
    discountPercent = 25;
  } else if (itemCount >= 3) {
    discountPercent = 15;
  }

  const subtotal = kitBox.reduce((acc, item) => acc + item.price, 0);
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const finalPrice = Math.max(0, subtotal - discountAmount);

  // Hint calculation
  let hintText = '';
  if (itemCount === 0) {
    hintText = 'Add 3 items to unlock 15% bundle savings!';
  } else if (itemCount < 3) {
    hintText = `Add ${3 - itemCount} more item${3 - itemCount > 1 ? 's' : ''} to unlock 15% discount!`;
  } else if (itemCount < 5) {
    hintText = `Add ${5 - itemCount} more item${5 - itemCount > 1 ? 's' : ''} to unlock 25% discount!`;
  } else if (itemCount < 7) {
    hintText = `Add ${7 - itemCount} more item${7 - itemCount > 1 ? 's' : ''} to unlock MAX 35% discount!`;
  } else {
    hintText = '🎉 MAX 35% BUNDLE DISCOUNT UNLOCKED!';
  }

  const handleAddItem = (item: KitItem) => {
    const isAlreadyInBox = kitBox.some((i) => i.id === item.id);
    if (!isAlreadyInBox && !calmMode) {
      // Trigger Flying Arc Animation
      setFlyingCube({ id: item.id, color: item.color });
      setTimeout(() => setFlyingCube(null), 650);

      // Trigger Box Bounce
      setTimeout(() => {
        setIsBoxBouncing(true);
        setTimeout(() => setIsBoxBouncing(false), 400);
      }, 500);
    }
    onToggleKitItem(item);
  };

  const handleCompleteKitOrder = (order: any) => {
    setIsCheckoutOpen(false);
    onConfirmBundleCheckout(order);
    onClearKitBox();
    addToast('success', '3D Bundle Purchased!', 'Bundle files & license keys sent to your email.');
  };

  return (
    <div className="pt-24 pb-24 px-4 sm:px-6 max-w-7xl mx-auto space-y-16">
      {/* 1. Kits Hero Section */}
      <section className="relative text-center py-12 md:py-20 overflow-hidden aura-glass rounded-3xl border border-purple-500/20 px-6">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-10 right-10 w-64 h-64 bg-purple-600/15 rounded-full blur-2xl" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono-code uppercase font-bold tracking-widest">
            <Box className="w-3.5 h-3.5" />
            <span>INTERACTIVE 3D BUNDLE BUILDER</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight">
            Build Your Custom <span className="aura-gradient-aurora bg-clip-text text-transparent">Stream Kit</span>
          </h1>

          <p className="text-gray-300 text-sm sm:text-base font-medium max-w-2xl mx-auto leading-relaxed">
            Mix and match overlays, 3D avatars, emotes, and audio packs. Watch them fly into your interactive 3D kit box and unlock up to 35% bundle savings.
          </p>
        </div>
      </section>

      {/* 2. Builder Layout: Grid 2 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: 8 Kit Items List */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2">
              <span className="font-mono-code text-xs text-purple-400 font-bold uppercase tracking-wider">
                Select Items For Your Kit
              </span>
              <span className="font-mono-code text-[10px] text-cyan-300 font-bold px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30">
                8 Assets Available
              </span>
            </div>
            {itemCount > 0 && (
              <button
                onClick={onClearKitBox}
                className="text-xs font-mono-code text-gray-400 hover:text-white flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Reset Box</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {KIT_ITEMS.map((item) => {
              const inBox = kitBox.some((i) => i.id === item.id);

              return (
                <div
                  key={item.id}
                  className={`aura-glass-card rounded-2xl p-4 border transition-all duration-300 flex flex-col justify-between space-y-3 ${
                    inBox
                      ? 'border-cyan-400/60 bg-cyan-950/20 shadow-[0_0_20px_rgba(6,182,212,0.2)]'
                      : 'border-white/10 hover:border-purple-500/40'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-md"
                        style={{ backgroundColor: `${item.color}33`, borderColor: item.color }}
                      >
                        {renderIcon(item.iconName)}
                      </div>
                      <div>
                        <span className="font-mono-code text-[10px] text-gray-400 uppercase font-bold block">
                          {item.category}
                        </span>
                        <h4 className="text-sm font-bold text-white line-clamp-1">{item.title}</h4>
                      </div>
                    </div>

                    {item.popular && (
                      <span className="font-mono-code text-[9px] font-bold text-black bg-amber-400 px-2 py-0.5 rounded-full uppercase">
                        POPULAR
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-gray-300 line-clamp-2">{item.description}</p>

                  <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                    <span className="font-mono-code text-lg font-extrabold text-amber-400">
                      ${item.price} <span className="text-[10px] text-gray-400 font-normal">USD</span>
                    </span>

                    <button
                      onClick={() => handleAddItem(item)}
                      className={`px-3.5 py-1.5 rounded-xl font-mono-code text-xs font-bold transition-all flex items-center gap-1.5 ${
                        inBox
                          ? 'bg-emerald-500 text-black border border-emerald-400'
                          : 'bg-white/10 hover:bg-white/20 text-white border border-white/10'
                      }`}
                    >
                      {inBox ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add to Kit</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Interactive 3D Kit Box & Breakdown */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
          <div className="aura-glass-floating rounded-3xl border border-cyan-500/30 p-6 space-y-6 shadow-2xl relative">
            {/* Box Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-mono-code text-xs text-cyan-300 font-bold uppercase tracking-wider flex items-center gap-2">
                <Box className="w-4 h-4 text-cyan-400" />
                <span>Kit Box ({itemCount} items)</span>
              </span>
              <span className="font-mono-code text-[10px] text-purple-300 px-2 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/20">
                Interactive 3D Stage
              </span>
            </div>

            {/* Pure CSS 3D Box Container */}
            <div className="relative h-56 w-full flex items-center justify-center bg-black/40 rounded-2xl border border-white/5 overflow-hidden perspective-1000">
              {/* Flying Cube Animation Overlay */}
              {flyingCube && (
                <div
                  className="absolute w-6 h-6 rounded-md shadow-lg animate-fly-arc z-30 pointer-events-none"
                  style={{ backgroundColor: flyingCube.color, boxShadow: `0 0 15px ${flyingCube.color}` }}
                />
              )}

              {/* 3D Box Mesh Representation */}
              <div
                className={`relative w-36 h-36 transform-style-3d transition-transform duration-500 ${
                  isBoxBouncing ? 'animate-bounce' : ''
                }`}
                style={{
                  transform: 'rotateX(25deg) rotateY(-35deg)'
                }}
              >
                {/* Lid (Rotates to -70deg when items added) */}
                <div
                  className="absolute inset-0 bg-cyan-600/40 border-2 border-cyan-400 rounded-lg origin-top transition-transform duration-700 backdrop-blur-sm z-20 flex items-center justify-center"
                  style={{
                    transform: itemCount > 0 ? 'rotateX(-70deg)' : 'rotateX(0deg)'
                  }}
                >
                  <span className="font-mono-code text-[10px] text-white font-extrabold uppercase tracking-widest opacity-80">
                    AURA BOX
                  </span>
                </div>

                {/* Box Sides */}
                <div className="absolute inset-0 bg-purple-950/80 border-2 border-purple-500/50 rounded-lg shadow-[0_0_30px_rgba(168,85,247,0.3)] flex items-center justify-center">
                  <div className="flex flex-wrap gap-1 p-2 max-w-full justify-center">
                    {kitBox.map((item) => (
                      <div
                        key={item.id}
                        className="w-5 h-5 rounded bg-cyan-400 border border-white/60 shadow-md animate-pulse"
                        style={{ backgroundColor: item.color }}
                        title={item.title}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bundle Savings Tier Bar */}
            <div className="space-y-3 pt-2 border-t border-white/10">
              <div className="flex items-center justify-between text-xs font-mono-code">
                <span className="text-gray-400 font-bold uppercase">Bundle Savings Tier:</span>
                <span className="text-amber-400 font-extrabold">{discountPercent}% OFF</span>
              </div>

              {/* Tier Progress Track with Notches */}
              <div className="relative h-3 bg-black/60 rounded-full border border-white/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 via-purple-500 to-amber-400 transition-all duration-500"
                  style={{
                    width: `${Math.min(100, (itemCount / 7) * 100)}%`
                  }}
                />
              </div>

              <p className="text-[11px] font-mono-code text-cyan-300 font-bold text-center">
                {hintText}
              </p>
            </div>

            {/* Kit Items Breakdown List */}
            {itemCount > 0 && (
              <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                <span className="font-mono-code text-[10px] text-gray-400 font-bold uppercase block">
                  Kit Contents ({itemCount}):
                </span>
                {kitBox.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between bg-white/5 px-3 py-1.5 rounded-xl text-xs font-mono-code"
                  >
                    <span className="text-white truncate max-w-[200px]">{item.title}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-amber-300 font-bold">${item.price}</span>
                      <button
                        onClick={() => onToggleKitItem(item)}
                        className="text-gray-400 hover:text-red-400"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Price Calculations */}
            <div className="pt-4 border-t border-white/10 space-y-2 font-mono-code text-xs">
              <div className="flex justify-between text-gray-400">
                <span>Kit Subtotal:</span>
                <span>${subtotal} USD</span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Tier Bundle Savings ({discountPercent}%):</span>
                  <span>-${discountAmount} USD</span>
                </div>
              )}

              <div className="flex justify-between items-center pt-2 border-t border-white/10">
                <span className="text-sm font-bold text-white uppercase">Final Bundle Price:</span>
                <span className="text-2xl font-extrabold text-amber-400">
                  ${finalPrice} <span className="text-xs font-normal text-gray-400">USD</span>
                </span>
              </div>
            </div>

            {/* Purchase CTA */}
            <button
              disabled={itemCount === 0}
              onClick={() => setIsCheckoutOpen(true)}
              className={`w-full py-3.5 rounded-2xl font-mono-code text-xs font-extrabold uppercase shadow-xl transition-all flex items-center justify-center gap-2 ${
                itemCount > 0
                  ? 'bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500 hover:from-cyan-400 hover:to-pink-400 text-white cursor-pointer active:scale-95'
                  : 'bg-white/5 text-gray-500 border border-white/5 cursor-not-allowed'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Purchase Kit Bundle (${finalPrice})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Checkout Modal integration for Bundle */}
      {isCheckoutOpen && (
        <CheckoutModal
          items={kitBox.map((item) => ({
            id: item.id,
            title: item.title,
            price: item.price,
            quantity: 1,
            category: item.category
          }))}
          isBundle={true}
          bundleDiscountPercent={discountPercent}
          onClose={() => setIsCheckoutOpen(false)}
          onConfirmCheckout={handleCompleteKitOrder}
        />
      )}
    </div>
  );
};
