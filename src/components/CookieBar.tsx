import React from 'react';
import { Shield, Check, X } from 'lucide-react';

interface CookieBarProps {
  onAcceptAll: () => void;
  onEssentialOnly: () => void;
}

export const CookieBar: React.FC<CookieBarProps> = ({ onAcceptAll, onEssentialOnly }) => {
  return (
    <div className="fixed bottom-4 left-4 z-50 max-w-md w-full aura-glass p-5 rounded-2xl border-purple-500/40 shadow-2xl animate-in slide-in-from-bottom-5 duration-300">
      <div className="flex items-start gap-3">
        <div className="p-2 rounded-xl bg-purple-500/20 text-purple-300 border border-purple-500/30 shrink-0">
          <Shield className="w-5 h-5" />
        </div>

        <div className="flex-1">
          <h4 className="font-bold text-white text-sm">Privacy & Spatial Analytics</h4>
          <p className="text-xs text-gray-300 mt-1 leading-relaxed">
            We use anonymous local preferences to save your 3D canvas settings and voting karma.
          </p>

          <div className="flex items-center gap-2 mt-4">
            <button
              onClick={onAcceptAll}
              className="aura-btn-primary px-4 py-1.5 rounded-xl text-xs font-bold text-white shadow-md"
            >
              Accept All
            </button>

            <button
              onClick={onEssentialOnly}
              className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-mono-code text-gray-300 border border-white/10 transition-colors"
            >
              Essential Only
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
