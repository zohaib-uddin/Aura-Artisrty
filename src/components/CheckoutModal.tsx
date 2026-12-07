/* introduced by prompt ten */
import React, { useState } from 'react';
import { X, Check, Sparkles, CreditCard, Mail, ExternalLink, ShieldCheck } from 'lucide-react';
import { CartItem, ShopItem } from '../types';

interface CheckoutModalProps {
  items: { id: string; title: string; price: number; quantity: number; category?: string }[];
  isBundle?: boolean;
  bundleDiscountPercent?: number;
  onClose: () => void;
  onConfirmCheckout: (order: {
    items: { title: string; price: number; quantity: number }[];
    subtotal: number;
    discountAmount: number;
    total: number;
    couponCode?: string;
    loyaltyEarned: number;
    isBundle?: boolean;
  }) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  items,
  isBundle = false,
  bundleDiscountPercent = 0,
  onClose,
  onConfirmCheckout
}) => {
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState(false);
  const [isConfettiActive, setIsConfettiActive] = useState(false);

  // Calculate Subtotal
  const rawSubtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  // Bundle Discount if applicable
  const bundleDiscountAmount = isBundle && bundleDiscountPercent > 0
    ? Math.round((rawSubtotal * bundleDiscountPercent) / 100)
    : 0;

  const subtotalAfterBundle = rawSubtotal - bundleDiscountAmount;

  // Coupon Discount (SAVE5 = 5% off)
  const promoDiscountAmount = appliedCoupon === 'SAVE5'
    ? Math.round((subtotalAfterBundle * 5) / 100)
    : 0;

  const totalDiscount = bundleDiscountAmount + promoDiscountAmount;
  const finalTotal = Math.max(0, rawSubtotal - totalDiscount);
  const pointsEarned = finalTotal;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = couponInput.trim().toUpperCase();
    if (clean === 'SAVE5') {
      setAppliedCoupon('SAVE5');
      setCouponError(false);
    } else {
      setCouponError(true);
      setTimeout(() => setCouponError(false), 800);
    }
  };

  const handleConfirm = () => {
    setIsConfettiActive(true);

    setTimeout(() => {
      onConfirmCheckout({
        items,
        subtotal: rawSubtotal,
        discountAmount: totalDiscount,
        total: finalTotal,
        couponCode: appliedCoupon || undefined,
        loyaltyEarned: pointsEarned,
        isBundle
      });
    }, 600);
  };

  const emailSubject = encodeURIComponent(`Aura Order: ${items.length} 3D Asset(s)`);
  const emailBody = encodeURIComponent(
    `Order Summary:\n` +
    items.map(i => `• ${i.title} (${i.quantity}x) - $${i.price * i.quantity}`).join('\n') +
    `\n\nSubtotal: $${rawSubtotal}` +
    (totalDiscount > 0 ? `\nDiscount Savings: -$${totalDiscount}` : '') +
    `\nTotal Due: $${finalTotal} USD\nLoyalty Points Earned: +${pointsEarned} PTS\n\nPlease process files and send download link.`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      {/* Spark Confetti Burst Simulation Overlay */}
      {isConfettiActive && (
        <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden flex items-center justify-center">
          <div className="animate-ping w-96 h-96 rounded-full bg-gradient-to-tr from-amber-400 via-purple-500 to-pink-500 opacity-75 blur-3xl" />
          <div className="text-amber-300 font-extrabold text-2xl font-mono-code animate-bounce">
            ✨ SPARK CONFETTI BURST! ✨
          </div>
        </div>
      )}

      <div
        className="w-full max-w-lg aura-glass-floating rounded-3xl border border-purple-500/40 p-6 space-y-6 shadow-2xl relative overflow-hidden max-h-[90vh] flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <span className="font-mono-code text-xs text-amber-400 font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30">
              CHECKOUT DECK
            </span>
            {isBundle && (
              <span className="font-mono-code text-[10px] text-green-400 font-bold uppercase px-2 py-0.5 rounded-full bg-green-500/10 border border-green-500/30">
                BUNDLE SAVINGS ({bundleDiscountPercent}%)
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            aria-label="Close Checkout Modal"
            className="p-1.5 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Order Items Summary */}
        <div className="space-y-3 overflow-y-auto max-h-48 pr-1">
          <span className="font-mono-code text-xs text-gray-400 font-bold uppercase block">
            Order Items ({items.length})
          </span>
          {items.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between bg-white/5 p-3 rounded-xl border border-white/5 text-xs"
            >
              <div>
                <span className="font-bold text-white block">{item.title}</span>
                <span className="text-[11px] text-gray-400 font-mono-code">Qty: {item.quantity}</span>
              </div>
              <span className="font-mono-code text-amber-300 font-bold">
                ${item.price * item.quantity}
              </span>
            </div>
          ))}
        </div>

        {/* Coupon Code Input */}
        <div className="bg-white/5 p-3.5 rounded-2xl border border-white/10 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono-code text-xs text-gray-300 font-bold">PROMO CODE (Use SAVE5):</span>
            {appliedCoupon && (
              <span className="font-mono-code text-[10px] text-green-400 font-bold px-2 py-0.5 rounded bg-green-500/20 border border-green-500/40">
                Code applied (5% OFF)
              </span>
            )}
          </div>

          <form onSubmit={handleApplyCoupon} className="flex gap-2">
            <input
              type="text"
              value={couponInput}
              onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
              placeholder="Enter SAVE5"
              className={`flex-1 bg-black/50 border ${
                couponError ? 'border-red-500 animate-shake' : 'border-white/20'
              } rounded-xl px-3 py-2 text-xs text-white font-mono-code uppercase focus:outline-none focus:border-purple-400`}
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-purple-600/50 hover:bg-purple-600 text-white font-mono-code text-xs font-bold border border-purple-400/40 transition-colors"
            >
              Apply
            </button>
          </form>
          {couponError && (
            <p className="text-[10px] text-red-400 font-mono-code">Invalid code. Try SAVE5 for 5% off!</p>
          )}
        </div>

        {/* Pricing Calculation Breakdown */}
        <div className="space-y-2 pt-2 border-t border-white/10 text-xs">
          <div className="flex justify-between text-gray-400 font-mono-code">
            <span>Subtotal:</span>
            <span>${rawSubtotal} USD</span>
          </div>

          {bundleDiscountAmount > 0 && (
            <div className="flex justify-between text-green-400 font-mono-code">
              <span>Bundle Savings ({bundleDiscountPercent}%):</span>
              <span>-${bundleDiscountAmount} USD</span>
            </div>
          )}

          {promoDiscountAmount > 0 && (
            <div className="flex justify-between text-green-400 font-mono-code">
              <span>Promo SAVE5 (5%):</span>
              <span>-${promoDiscountAmount} USD</span>
            </div>
          )}

          <div className="flex justify-between text-amber-300 font-mono-code">
            <span>Loyalty Points Earned:</span>
            <span>+{pointsEarned} PTS</span>
          </div>

          <div className="flex justify-between items-center pt-2 border-t border-white/10 font-mono-code">
            <span className="text-sm font-bold text-white uppercase">Total Due:</span>
            <span className="text-2xl font-extrabold text-amber-400 transition-all duration-300">
              ${finalTotal} <span className="text-xs font-normal text-gray-400">USD</span>
            </span>
          </div>
        </div>

        {/* Payment Buttons */}
        <div className="space-y-3 pt-2">
          <div className="grid grid-cols-2 gap-3">
            <a
              href="https://www.paypal.com"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleConfirm}
              className="py-3 rounded-xl bg-blue-600/80 hover:bg-blue-600 text-white font-mono-code text-xs font-bold flex items-center justify-center gap-1.5 border border-blue-400/40 shadow-lg transition-all text-center"
            >
              <CreditCard className="w-4 h-4" />
              <span>Pay With PayPal</span>
              <ExternalLink className="w-3 h-3 text-blue-200" />
            </a>

            <a
              href={`mailto:support.auraartistry@gmail.com?subject=${emailSubject}&body=${emailBody}`}
              onClick={handleConfirm}
              className="py-3 rounded-xl bg-purple-600/80 hover:bg-purple-600 text-white font-mono-code text-xs font-bold flex items-center justify-center gap-1.5 border border-purple-400/40 shadow-lg transition-all text-center"
            >
              <Mail className="w-4 h-4" />
              <span>Order Via Email</span>
            </a>
          </div>

          <button
            onClick={handleConfirm}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 via-purple-600 to-pink-500 hover:from-amber-400 hover:to-pink-400 text-black font-mono-code text-xs font-extrabold uppercase shadow-xl transition-all"
          >
            Confirm & Complete Order (${finalTotal})
          </button>

          <p className="text-[10px] text-gray-400 text-center font-mono-code flex items-center justify-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-green-400 inline" />
            <span>Files arrive by email immediately upon confirmation. 100% Commercial IP Rights.</span>
          </p>
        </div>
      </div>
    </div>
  );
};
