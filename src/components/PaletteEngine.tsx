import React, { useState } from 'react';
import { Palette } from '../types';
import { PRESET_PALETTES } from '../data/presetPalettes';
import { 
  generateHarmony, 
  getContrastRatio, 
  simulateColorBlindness, 
  buildGradientCss,
  hexToHsl,
  hexToRgb
} from '../utils/colorUtils';
import { 
  Palette as PaletteIcon, 
  Copy, 
  Check, 
  Plus, 
  Trash2, 
  ShieldCheck, 
  Eye, 
  Code2, 
  Paintbrush, 
  Sparkles,
  Sliders
} from 'lucide-react';

interface PaletteEngineProps {
  onApplyPaletteToStudio: (colors: string[]) => void;
}

export const PaletteEngine: React.FC<PaletteEngineProps> = ({ onApplyPaletteToStudio }) => {
  const [activeColors, setActiveColors] = useState<string[]>([
    '#0f172a',
    '#3b82f6',
    '#8b5cf6',
    '#ec4899',
    '#06b6d4',
  ]);
  const [paletteName, setPaletteName] = useState('Custom Aura Spectrum');
  const [copiedFormat, setCopiedFormat] = useState<string | null>(null);

  // Gradient Builder Settings
  const [gradientType, setGradientType] = useState<'linear' | 'radial' | 'conic'>('linear');
  const [gradientAngle, setGradientAngle] = useState(135);

  // Contrast Tester
  const [fgColor, setFgColor] = useState('#ffffff');
  const [bgColor, setBgColor] = useState('#0f172a');

  // Copy helper
  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedFormat(label);
    setTimeout(() => setCopiedFormat(null), 1500);
  };

  // Swatch manipulation
  const handleColorChange = (index: number, newHex: string) => {
    const updated = [...activeColors];
    updated[index] = newHex;
    setActiveColors(updated);
  };

  const handleAddColor = () => {
    if (activeColors.length < 8) {
      setActiveColors([...activeColors, '#f59e0b']);
    }
  };

  const handleRemoveColor = (index: number) => {
    if (activeColors.length > 2) {
      setActiveColors(activeColors.filter((_, i) => i !== index));
    }
  };

  const handleApplyHarmony = (type: 'analogous' | 'complementary' | 'triadic' | 'split' | 'monochromatic') => {
    const base = activeColors[0] || '#3b82f6';
    const harmony = generateHarmony(base, type);
    setActiveColors(harmony);
  };

  const handleLoadPreset = (preset: Palette) => {
    setActiveColors(preset.colors);
    setPaletteName(preset.name);
    setBgColor(preset.colors[0]);
    setFgColor(preset.colors[1] || '#ffffff');
  };

  const cssGradient = buildGradientCss(gradientType, activeColors, gradientAngle);
  const contrastResult = getContrastRatio(fgColor, bgColor);

  // CSS Export Code
  const cssVariablesCode = `:root {\n` +
    activeColors.map((c, i) => `  --aura-color-${i + 1}: ${c};`).join('\n') +
    `\n  --aura-gradient: ${cssGradient};\n}`;

  const tailwindSnippet = `// tailwind.config.js\ncolors: {\n  aura: {\n` +
    activeColors.map((c, i) => `    ${(i + 1) * 100}: '${c}',`).join('\n') +
    `\n  }\n}`;

  return (
    <div className="space-y-8">
      {/* Top Banner & Quick Presets */}
      <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <PaletteIcon className="w-5 h-5 text-cyan-400" /> Palette Studio & Aura Gradient Generator
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Architect custom color tokens, verify accessibility, test colorblindness, and export design tokens.
            </p>
          </div>

          <button
            id="btn-apply-palette-to-canvas"
            onClick={() => onApplyPaletteToStudio(activeColors)}
            className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white text-xs font-semibold rounded-xl shadow-lg shadow-indigo-500/20 flex items-center gap-2 self-start md:self-auto transition-all"
          >
            <Paintbrush className="w-4 h-4" />
            <span>Send Palette to Art Canvas</span>
          </button>
        </div>

        {/* Preset Selector */}
        <div className="pt-2 border-t border-slate-800">
          <span className="text-xs font-medium text-slate-400 block mb-2">Preset Artist Palettes:</span>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
            {PRESET_PALETTES.map((preset) => (
              <button
                key={preset.id}
                id={`preset-palette-${preset.id}`}
                onClick={() => handleLoadPreset(preset)}
                className="p-2 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 transition-all text-left group"
              >
                <div className="flex h-3 rounded-md overflow-hidden mb-1.5">
                  {preset.colors.map((c, idx) => (
                    <div key={idx} style={{ backgroundColor: c }} className="flex-1" />
                  ))}
                </div>
                <span className="text-[11px] font-semibold text-slate-300 group-hover:text-cyan-300 block truncate">
                  {preset.name}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Interactive Swatches & Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Swatch Editor (Cols 1-2) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-6 shadow-xl space-y-6">
            <div className="flex items-center justify-between">
              <input
                type="text"
                value={paletteName}
                onChange={(e) => setPaletteName(e.target.value)}
                className="text-base font-bold text-slate-100 bg-transparent border-b border-slate-700 focus:border-cyan-400 outline-none pb-0.5"
              />
              <button
                id="btn-add-color-swatch"
                onClick={handleAddColor}
                disabled={activeColors.length >= 8}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 flex items-center gap-1 disabled:opacity-40"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Color</span>
              </button>
            </div>

            {/* Color Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3">
              {activeColors.map((hex, index) => {
                const rgb = hexToRgb(hex);
                const hsl = hexToHsl(hex);
                return (
                  <div
                    key={index}
                    className="bg-slate-950 border border-slate-800/80 rounded-xl p-3 space-y-3 relative group"
                  >
                    {/* Color Preview Block */}
                    <div
                      style={{ backgroundColor: hex }}
                      className="w-full h-20 rounded-lg shadow-inner relative flex items-end justify-between p-2"
                    >
                      <input
                        type="color"
                        value={hex}
                        onChange={(e) => handleColorChange(index, e.target.value)}
                        className="opacity-0 absolute inset-0 w-full h-full cursor-pointer"
                      />
                      <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-black/60 text-white backdrop-blur-sm">
                        #{index + 1}
                      </span>
                    </div>

                    {/* Color Specs */}
                    <div className="space-y-1 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-bold text-slate-200">{hex.toUpperCase()}</span>
                        {activeColors.length > 2 && (
                          <button
                            onClick={() => handleRemoveColor(index)}
                            className="text-slate-500 hover:text-red-400 transition-colors"
                            title="Remove color"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono">
                        RGB: {rgb.r}, {rgb.g}, {rgb.b}
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono">
                        HSL: {hsl.h}°, {hsl.s}%, {hsl.l}%
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Harmony Generator Rules */}
            <div className="pt-4 border-t border-slate-800 space-y-2">
              <span className="text-xs font-medium text-slate-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> Apply Color Harmony Rules:
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'analogous', label: 'Analogous' },
                  { id: 'complementary', label: 'Complementary' },
                  { id: 'triadic', label: 'Triadic' },
                  { id: 'split', label: 'Split-Complementary' },
                  { id: 'monochromatic', label: 'Monochromatic' },
                ].map((rule) => (
                  <button
                    key={rule.id}
                    id={`btn-harmony-${rule.id}`}
                    onClick={() => handleApplyHarmony(rule.id as any)}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium border border-slate-700/80 transition-colors"
                  >
                    {rule.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Aura Gradient Preview & Customizer */}
          <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <Sliders className="w-4 h-4 text-cyan-400" /> Aura Gradient Builder
            </h3>

            {/* Live Gradient Stage */}
            <div
              style={{ background: cssGradient }}
              className="w-full h-36 rounded-xl shadow-2xl border border-slate-700/50 flex items-center justify-center relative overflow-hidden group"
            >
              <div className="bg-slate-950/70 backdrop-blur-md px-4 py-2 rounded-xl text-xs font-mono font-semibold text-slate-200 border border-slate-800 shadow-lg">
                {cssGradient}
              </div>
            </div>

            {/* Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-300 block">Gradient Mode</label>
                <div className="flex bg-slate-800 p-1 rounded-xl border border-slate-700/80">
                  {(['linear', 'radial', 'conic'] as const).map((m) => (
                    <button
                      key={m}
                      onClick={() => setGradientType(m)}
                      className={`flex-1 py-1 rounded-lg text-xs font-medium capitalize transition-all ${
                        gradientType === m ? 'bg-indigo-600 text-white font-semibold' : 'text-slate-400'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              {gradientType !== 'radial' && (
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-slate-300 font-medium">
                    <span>Angle</span>
                    <span className="text-cyan-400">{gradientAngle}°</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="360"
                    value={gradientAngle}
                    onChange={(e) => setGradientAngle(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400 mt-2"
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Accessibility & Export Sidebar (Col 3) */}
        <div className="space-y-6">
          {/* WCAG Contrast Evaluator */}
          <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> WCAG 2.1 Contrast Evaluator
            </h3>

            {/* Test Colors Picker */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Text Color</label>
                <div className="flex items-center gap-2 bg-slate-800 p-1.5 rounded-xl border border-slate-700">
                  <input
                    type="color"
                    value={fgColor}
                    onChange={(e) => setFgColor(e.target.value)}
                    className="w-6 h-6 rounded cursor-pointer border-0 bg-transparent"
                  />
                  <span className="font-mono text-slate-200">{fgColor}</span>
                </div>
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Background</label>
                <div className="flex items-center gap-2 bg-slate-800 p-1.5 rounded-xl border border-slate-700">
                  <input
                    type="color"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="w-6 h-6 rounded cursor-pointer border-0 bg-transparent"
                  />
                  <span className="font-mono text-slate-200">{bgColor}</span>
                </div>
              </div>
            </div>

            {/* Live Text Preview Box */}
            <div
              style={{ backgroundColor: bgColor, color: fgColor }}
              className="p-4 rounded-xl border border-slate-700/50 shadow-inner space-y-1"
            >
              <p className="text-sm font-bold">Aura Design System Text</p>
              <p className="text-xs opacity-90">Sample body paragraph for checking legibility contrast ratios.</p>
            </div>

            {/* Contrast Metrics */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Contrast Ratio:</span>
                <span className="text-sm font-bold text-cyan-400 font-mono">{contrastResult.contrastRatio}:1</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div
                  className={`p-2 rounded-xl font-semibold flex items-center gap-1.5 border ${
                    contrastResult.passAA
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                      : 'bg-red-500/10 border-red-500/30 text-red-300'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" /> Normal Text (AA)
                </div>
                <div
                  className={`p-2 rounded-xl font-semibold flex items-center gap-1.5 border ${
                    contrastResult.passAAA
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                      : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" /> Normal Text (AAA)
                </div>
              </div>
              <p className="text-[11px] text-slate-400 italic">{contrastResult.suggestion}</p>
            </div>
          </div>

          {/* Colorblindness Simulator */}
          <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <Eye className="w-4 h-4 text-indigo-400" /> Colorblindness Vision Matrix
            </h3>

            <div className="space-y-3">
              {activeColors.slice(0, 3).map((hex, idx) => {
                const sims = simulateColorBlindness(hex);
                return (
                  <div key={idx} className="space-y-1 text-xs">
                    <span className="text-slate-400 font-medium">Color #{idx + 1} ({hex})</span>
                    <div className="grid grid-cols-4 gap-1">
                      {sims.map((sim) => (
                        <div
                          key={sim.type}
                          style={{ backgroundColor: sim.hexOutput }}
                          className="h-7 rounded-md border border-slate-800 flex items-end p-0.5"
                          title={`${sim.name}: ${sim.hexOutput}`}
                        >
                          <span className="text-[8px] font-mono font-bold bg-black/60 text-white px-1 rounded">
                            {sim.type.slice(0, 4)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Export Code Snippets */}
          <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <Code2 className="w-4 h-4 text-cyan-400" /> Export Design Tokens
            </h3>

            <div className="space-y-3">
              <button
                id="btn-copy-css-vars"
                onClick={() => handleCopy(cssVariablesCode, 'CSS Variables')}
                className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 flex items-center justify-between transition-colors"
              >
                <span>CSS Variables</span>
                {copiedFormat === 'CSS Variables' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                )}
              </button>

              <button
                id="btn-copy-tailwind"
                onClick={() => handleCopy(tailwindSnippet, 'Tailwind Config')}
                className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 flex items-center justify-between transition-colors"
              >
                <span>Tailwind Config Snippet</span>
                {copiedFormat === 'Tailwind Config' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
