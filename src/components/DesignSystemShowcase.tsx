import React, { useState } from 'react';
import { 
  LayoutGrid, 
  Sparkles, 
  Check, 
  Copy, 
  Layers, 
  Zap, 
  Sliders, 
  Type, 
  Box, 
  ChevronRight,
  ShieldCheck,
  MousePointer
} from 'lucide-react';

export const DesignSystemShowcase: React.FC = () => {
  const [toggleState, setToggleState] = useState(true);
  const [activeSegment, setActiveSegment] = useState<'all' | 'components' | 'tokens'>('all');
  const [copiedSnippet, setCopiedSnippet] = useState<string | null>(null);

  const handleCopyCode = (code: string, label: string) => {
    navigator.clipboard.writeText(code);
    setCopiedSnippet(label);
    setTimeout(() => setCopiedSnippet(null), 1500);
  };

  return (
    <div className="space-y-8">
      {/* Design System Header */}
      <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <LayoutGrid className="w-5 h-5 text-indigo-400" /> Aura Artistry UI Component Library
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Sophisticated glassmorphic UI components, mathematical spacing scales, and elevation tokens.
            </p>
          </div>

          <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800">
            {(['all', 'components', 'tokens'] as const).map((seg) => (
              <button
                key={seg}
                onClick={() => setActiveSegment(seg)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                  activeSegment === seg
                    ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {seg}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Buttons & Interactive Controls */}
        {(activeSegment === 'all' || activeSegment === 'components') && (
          <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-6 shadow-xl space-y-6">
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
              <MousePointer className="w-4 h-4 text-cyan-400" /> Kinetic Buttons & Interactive Controls
            </h3>

            {/* Button Variants */}
            <div className="space-y-3">
              <span className="text-xs font-medium text-slate-400 block">Button Variants</span>
              <div className="flex flex-wrap items-center gap-3">
                <button className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white text-xs font-semibold shadow-lg shadow-indigo-500/25 flex items-center gap-1.5 transition-all">
                  <Sparkles className="w-3.5 h-3.5" /> Primary Action
                </button>

                <button className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition-colors">
                  Secondary Slate
                </button>

                <button className="px-4 py-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 text-xs font-medium border border-cyan-500/30 transition-colors">
                  Neon Ghost
                </button>

                <button className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700">
                  <Zap className="w-4 h-4 text-amber-400" />
                </button>
              </div>
            </div>

            {/* Interactive Switches & Toggles */}
            <div className="space-y-3 pt-4 border-t border-slate-800">
              <span className="text-xs font-medium text-slate-400 block">Form Controls & Toggles</span>
              <div className="flex items-center gap-6">
                {/* Switch */}
                <label className="flex items-center gap-3 cursor-pointer">
                  <span className="text-xs text-slate-300 font-medium">Render Glow</span>
                  <div
                    onClick={() => setToggleState(!toggleState)}
                    className={`w-11 h-6 rounded-full p-1 transition-colors duration-300 ease-in-out ${
                      toggleState ? 'bg-indigo-600' : 'bg-slate-800'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full bg-white shadow-md transform transition-transform duration-300 ease-in-out ${
                        toggleState ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </div>
                </label>

                {/* Badge Pills */}
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[11px] font-semibold">
                    Online
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-[11px] font-semibold">
                    Aura Glass
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Aura Glass Cards & Elevation */}
        {(activeSegment === 'all' || activeSegment === 'components') && (
          <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-6 shadow-xl space-y-6">
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
              <Box className="w-4 h-4 text-indigo-400" /> Glassmorphism & Surface Elevation
            </h3>

            {/* Glass Card Sample */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-800/60 via-slate-900/80 to-slate-950/90 border border-slate-700/50 backdrop-blur-xl shadow-2xl space-y-3 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-all duration-500" />

              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Aura Glass Surface</span>
                <ChevronRight className="w-4 h-4 text-slate-500" />
              </div>
              <h4 className="text-base font-semibold text-slate-100">Elevated Glass Container</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Multi-layered backdrop blur surface with mathematically nested radii and subtle specular edge highlights.
              </p>
            </div>
          </div>
        )}

        {/* Typography System */}
        {(activeSegment === 'all' || activeSegment === 'tokens') && (
          <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-6 shadow-xl space-y-6">
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
              <Type className="w-4 h-4 text-cyan-400" /> Typographic Scale & Hierarchy
            </h3>

            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-[10px] text-slate-500 font-mono">Display Title (32px / Bold)</span>
                <p className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-100 via-indigo-200 to-cyan-300">
                  Digital Art Horizon
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] text-slate-500 font-mono">Heading 1 (20px / SemiBold)</span>
                <p className="text-lg font-semibold text-slate-100">Generative Spectral Algorithm</p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] text-slate-500 font-mono">Body Text (14px / Regular)</span>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Aura Artistry provides real-time parametric controls for fluid particle emitters and color harmony.
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] text-slate-500 font-mono">Code / Token Mono (12px)</span>
                <p className="text-xs font-mono text-cyan-400 bg-slate-950 p-2 rounded-xl border border-slate-800">
                  const auraToken = { '{' } color: '#3b82f6', blendMode: 'screen' { '}' };
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Spacing & Nested Radius Rules */}
        {(activeSegment === 'all' || activeSegment === 'tokens') && (
          <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-6 shadow-xl space-y-6">
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
              <Layers className="w-4 h-4 text-indigo-400" /> Radius Math & Spacing System
            </h3>

            <div className="space-y-4">
              {/* Radius Demo Box */}
              <div className="p-4 rounded-[24px] bg-slate-950 border border-slate-800 space-y-3">
                <span className="text-[11px] font-mono text-indigo-400 block">
                  Outer Radius: 24px | Padding: 12px → Inner Radius: 12px
                </span>
                <div className="p-3 rounded-[12px] bg-slate-900 border border-slate-800 text-xs text-slate-300">
                  Mathematically nested corner radius calculation avoids visual overlap defects.
                </div>
              </div>

              {/* Code Snippet Copy */}
              <button
                onClick={() =>
                  handleCopyCode(
                    `.aura-glass {\n  background: rgba(15, 23, 42, 0.8);\n  backdrop-filter: blur(16px);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 1rem;\n}`,
                    'Aura Glass CSS'
                  )
                }
                className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 flex items-center justify-between transition-colors"
              >
                <span>Copy Aura Glass CSS Class</span>
                {copiedSnippet === 'Aura Glass CSS' ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4 text-slate-400" />
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
