import React, { useState } from 'react';
import { generateAIPalette, generateAIArtworkConcept, AIPaletteResponse } from '../services/aiService';
import { Sparkles, Paintbrush, Palette as PaletteIcon, Send, Loader2, ArrowRight } from 'lucide-react';

interface AIAssistantModalProps {
  onApplyColors: (colors: string[]) => void;
}

export const AIAssistantModal: React.FC<AIAssistantModalProps> = ({ onApplyColors }) => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [resultPalette, setResultPalette] = useState<AIPaletteResponse | null>(null);
  const [concept, setConcept] = useState<{
    title: string;
    description: string;
    recommendedBrush: string;
  } | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    try {
      const paletteRes = await generateAIPalette(prompt);
      const conceptRes = await generateAIArtworkConcept(prompt);

      setResultPalette(paletteRes);
      setConcept(conceptRes);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const samplePrompts = [
    'Cyberpunk Tokyo rain at dusk with neon reflections',
    'Ethereal sunrise over Nordic fjord with pastel fog',
    'Golden hour terracotta dunes in Sahara desert',
    'Deep cosmic nebula in dark space with quantum dust',
  ];

  return (
    <div className="space-y-8">
      {/* Banner */}
      <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-6 shadow-xl space-y-4">
        <div>
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-400" /> AI Art Direction & Spectrum Inspirator
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Describe a mood, landscape, or artistic concept. Gemini will synthesize a cohesive 5-color palette and generative art parameters.
          </p>
        </div>

        {/* Input Form */}
        <form onSubmit={handleGenerate} className="space-y-3">
          <div className="flex gap-2">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. Cyberpunk Tokyo rain at dusk with neon reflections..."
              className="flex-1 bg-slate-950 border border-slate-800 text-slate-100 text-sm rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-indigo-500/50 outline-none"
            />
            <button
              type="submit"
              disabled={loading || !prompt.trim()}
              className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white text-xs font-semibold rounded-xl shadow-lg shadow-indigo-500/20 flex items-center gap-2 disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              <span>Synthesize</span>
            </button>
          </div>

          {/* Prompt Chips */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-[11px] text-slate-500 font-medium">Quick Inspiration:</span>
            {samplePrompts.map((p, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setPrompt(p)}
                className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-800/60 hover:bg-slate-800 text-slate-300 border border-slate-700/60 transition-colors"
              >
                {p}
              </button>
            ))}
          </div>
        </form>
      </div>

      {/* Generated Result Card */}
      {resultPalette && concept && (
        <div className="bg-slate-900/90 border border-indigo-500/30 rounded-2xl p-6 shadow-2xl space-y-6 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <span className="text-[10px] uppercase tracking-wider font-bold text-indigo-400">
                AI Synthesized Spectrum
              </span>
              <h3 className="text-base font-bold text-slate-100">{resultPalette.name}</h3>
              <p className="text-xs text-slate-400 mt-0.5">{resultPalette.description}</p>
            </div>

            <button
              onClick={() => onApplyColors(resultPalette.colors)}
              className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-cyan-600 text-white text-xs font-semibold rounded-xl shadow-md flex items-center gap-2 self-start sm:self-auto"
            >
              <PaletteIcon className="w-4 h-4" />
              <span>Apply Colors to Studio</span>
            </button>
          </div>

          {/* Color Chips */}
          <div className="grid grid-cols-5 gap-3">
            {resultPalette.colors.map((hex, idx) => (
              <div key={idx} className="space-y-1 text-center">
                <div style={{ backgroundColor: hex }} className="h-16 rounded-xl border border-slate-700/60 shadow-md" />
                <span className="text-xs font-mono font-bold text-slate-300 block">{hex}</span>
              </div>
            ))}
          </div>

          {/* Concept Specs */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Art Concept Rationale</h4>
            <p className="text-xs text-slate-300 leading-relaxed">{concept.description}</p>
            <div className="flex items-center gap-2 pt-1 text-xs text-indigo-400 font-semibold">
              <Paintbrush className="w-3.5 h-3.5" />
              <span>Recommended Brush Engine: {concept.recommendedBrush}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
