/* introduced by prompt ten */
import React, { useEffect, useRef, useState } from 'react';
import { ShoppingBag, X, Trash2, ArrowRight, Plus, Minus, Coins } from 'lucide-react';
import { CartItem } from '../types';
import { CheckoutModal } from './CheckoutModal';

interface CartDrawerProps {
  cart: CartItem[];
  onRemoveItem: (id: string) => void;
  onUpdateQuantity?: (id: string, newQty: number) => void;
  onConfirmCheckout: (order: any) => void;
  onClose: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  cart,
  onRemoveItem,
  onUpdateQuantity,
  onConfirmCheckout,
  onClose
}) => {
  const drawerRef = useRef<HTMLDivElement>(null);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  // Close on Escape & Focus Trap
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleCompleteOrder = (order: any) => {
    setIsCheckoutModalOpen(false);
    onConfirmCheckout(order);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex justify-end animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        ref={drawerRef}
        className="aura-glass max-w-md w-full h-full p-6 border-l border-purple-500/40 flex flex-col justify-between animate-in slide-in-from-right duration-300 relative shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-4 flex-1 overflow-y-auto pr-1">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-amber-400" />
              <h3 className="font-bold text-white text-base">Shopping Cart ({cart.length})</h3>
            </div>
            <button
              onClick={onClose}
              aria-label="Close Shopping Cart Drawer"
              className="p-1 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Loyalty Preview Chip */}
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 flex items-center justify-between font-mono-code text-xs text-amber-300">
            <div className="flex items-center gap-1.5 font-bold">
              <Coins className="w-4 h-4 text-amber-400" />
              <span>Loyalty Earn Preview:</span>
            </div>
            <span className="font-extrabold text-amber-400">+{subtotal} PTS</span>
          </div>

          {cart.length === 0 ? (
            <div className="text-center py-16 text-gray-400 text-xs font-mono-code space-y-3">
              <p>Your 3D asset cart is currently empty.</p>
              <p className="text-[11px] text-purple-400">Explore the Royalty-Free 3D Store or 3D Kit Builder!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-2xl bg-[#0A0612]/80 border border-white/10 flex items-center justify-between gap-3 shadow-md"
                >
                  <div className="space-y-1 flex-1 min-w-0">
                    <h4 className="font-bold text-white text-xs truncate">{item.title}</h4>
                    <span className="font-mono-code text-xs text-amber-400 font-bold block">
                      ${item.price} USD
                    </span>
                  </div>

                  {/* Quantity Stepper */}
                  <div className="flex items-center gap-2 bg-white/5 px-2 py-1 rounded-lg border border-white/10">
                    <button
                      onClick={() => onUpdateQuantity && onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                      className="text-gray-400 hover:text-white p-0.5"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="font-mono-code text-xs font-bold text-white px-1">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity && onUpdateQuantity(item.id, item.quantity + 1)}
                      className="text-gray-400 hover:text-white p-0.5"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="p-1.5 rounded-lg hover:bg-red-500/20 text-gray-400 hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Subtotal & Checkout Launch */}
        {cart.length > 0 && (
          <div className="border-t border-white/10 pt-4 space-y-3 font-mono-code">
            <div className="flex items-center justify-between font-bold text-sm text-white">
              <span>Subtotal:</span>
              <span className="text-2xl font-extrabold text-amber-400">${subtotal} USD</span>
            </div>

            <button
              onClick={() => setIsCheckoutModalOpen(true)}
              className="w-full aura-btn-primary py-3.5 rounded-2xl text-xs font-extrabold text-white uppercase flex items-center justify-center gap-2 shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
            >
              <span>Complete Instant Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Checkout Modal Integration */}
      {isCheckoutModalOpen && (
        <CheckoutModal
          items={cart.map((item) => ({
            id: item.id,
            title: item.title,
            price: item.price,
            quantity: item.quantity,
            category: item.category
          }))}
          onClose={() => setIsCheckoutModalOpen(false)}
          onConfirmCheckout={handleCompleteOrder}
        />
      )}
    </div>
  );
};

