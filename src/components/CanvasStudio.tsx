import React, { useRef, useEffect, useState, useCallback } from 'react';
import { BrushSettings, BrushType, GenerativeAlgorithmParams, Artwork } from '../types';
import { drawStroke, renderGenerativeAlgorithm, Point } from '../utils/canvasRenderer';
import { PRESET_PALETTES } from '../data/presetPalettes';
import { 
  Paintbrush, 
  RotateCcw, 
  Trash2, 
  Download, 
  Play, 
  Pause, 
  Sliders, 
  Layers, 
  Sparkles, 
  Save, 
  Palette as PaletteIcon,
  Circle,
  Eye,
  Check
} from 'lucide-react';

interface CanvasStudioProps {
  onSaveArtwork: (artwork: Artwork) => void;
  selectedPaletteColors?: string[];
  zenMode?: boolean;
}

export const CanvasStudio: React.FC<CanvasStudioProps> = ({
  onSaveArtwork,
  selectedPaletteColors,
  zenMode = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  // Active palette
  const activePalette = selectedPaletteColors || PRESET_PALETTES[0].colors;

  // Brush settings
  const [brushSettings, setBrushSettings] = useState<BrushSettings>({
    type: 'aura-flow',
    size: 24,
    opacity: 0.8,
    softness: 0.5,
    flowRate: 0.8,
    blendMode: 'source-over',
    color: activePalette[1] || '#3b82f6',
    secondaryColor: activePalette[2] || '#8b5cf6',
    symmetryFolds: 6,
    particleDensity: 12,
    smoothing: true,
  });

  // Background texture
  const [bgTexture, setBgTexture] = useState<'slate' | 'minimal' | 'grid' | 'space'>('space');

  // Drawing state
  const [isDrawing, setIsDrawing] = useState(false);
  const lastPointRef = useRef<Point | null>(null);

  // Undo / Redo stack
  const [history, setHistory] = useState<ImageData[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  // Generative algorithm state
  const [isAnimating, setIsAnimating] = useState(false);
  const [genParams, setGenParams] = useState<GenerativeAlgorithmParams>({
    algorithm: 'aura-waveform',
    speed: 1.0,
    complexity: 6,
    scale: 1.2,
    turbulence: 0.5,
    palette: activePalette,
    particleCount: 1200,
    symmetry: 6,
    seed: 101,
  });

  // Save Modal state
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [artworkTitle, setArtworkTitle] = useState('Cosmic Aura Flow #1');
  const [artworkTags, setArtworkTags] = useState('Aura, Generative, Digital');
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Keep colors updated if prop changes
  useEffect(() => {
    if (selectedPaletteColors && selectedPaletteColors.length > 0) {
      setBrushSettings((prev) => ({
        ...prev,
        color: selectedPaletteColors[1] || prev.color,
        secondaryColor: selectedPaletteColors[2] || prev.secondaryColor,
      }));
      setGenParams((prev) => ({ ...prev, palette: selectedPaletteColors }));
    }
  }, [selectedPaletteColors]);

  // Handle canvas sizing & initial fill
  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const width = parent.clientWidth;
    const height = Math.max(500, Math.min(650, window.innerHeight * 0.65));

    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    fillCanvasBackground(ctx, width, height, bgTexture);

    // Save initial state
    const initialData = ctx.getImageData(0, 0, width, height);
    setHistory([initialData]);
    setHistoryIndex(0);
  }, [bgTexture]);

  useEffect(() => {
    initCanvas();
    const handleResize = () => {
      // Debounce resize or re-init
      initCanvas();
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [initCanvas]);

  const fillCanvasBackground = (
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    texture: 'slate' | 'minimal' | 'grid' | 'space'
  ) => {
    ctx.save();
    if (texture === 'space') {
      const grad = ctx.createRadialGradient(w / 2, h / 2, 50, w / 2, h / 2, Math.max(w, h));
      grad.addColorStop(0, '#0f172a');
      grad.addColorStop(0.7, '#080d1a');
      grad.addColorStop(1, '#020617');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    } else if (texture === 'slate') {
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, 0, w, h);
    } else if (texture === 'minimal') {
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, w, h);
    } else if (texture === 'grid') {
      ctx.fillStyle = '#090d16';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(255,255,255,0.05)';
      ctx.lineWidth = 1;
      const step = 24;
      for (let x = 0; x < w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
    }
    ctx.restore();
  };

  const saveHistoryState = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(snapshot);
    if (newHistory.length > 20) newHistory.shift(); // Limit history stack
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  }, [history, historyIndex]);

  // Pointer Event Handlers for Drawing
  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isAnimating) setIsAnimating(false); // Pause auto animation on manual draw
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setIsDrawing(true);
    lastPointRef.current = { x, y };

    // Initial dot
    const ctx = canvas.getContext('2d');
    if (ctx) {
      drawStroke(ctx, { x, y }, { x, y }, brushSettings, canvas.width, canvas.height);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !lastPointRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const currentPoint = { x, y };
    const ctx = canvas.getContext('2d');
    if (ctx) {
      drawStroke(ctx, lastPointRef.current, currentPoint, brushSettings, canvas.width, canvas.height);
    }
    lastPointRef.current = currentPoint;
  };

  const handlePointerUp = () => {
    if (isDrawing) {
      setIsDrawing(false);
      lastPointRef.current = null;
      saveHistoryState();
    }
  };

  // Undo / Redo
  const handleUndo = () => {
    if (historyIndex > 0) {
      const newIdx = historyIndex - 1;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.putImageData(history[newIdx], 0, 0);
      setHistoryIndex(newIdx);
    }
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    fillCanvasBackground(ctx, canvas.width, canvas.height, bgTexture);
    saveHistoryState();
  };

  // Generative preset render trigger
  const handleRunGenerativePreset = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    renderGenerativeAlgorithm(ctx, canvas.width, canvas.height, genParams, 0);
    saveHistoryState();
  };

  // Animation Loop for Generative Presets
  useEffect(() => {
    let startTime = performance.now();

    const loop = (currentTime: number) => {
      if (!isAnimating) return;
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const elapsed = (currentTime - startTime) / 1000;
          renderGenerativeAlgorithm(ctx, canvas.width, canvas.height, genParams, elapsed * genParams.speed);
        }
      }
      animationFrameRef.current = requestAnimationFrame(loop);
    };

    if (isAnimating) {
      animationFrameRef.current = requestAnimationFrame(loop);
    } else if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [isAnimating, genParams]);

  // Export & Save
  const handleDownloadImage = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `aura-artwork-${Date.now()}.png`;
    a.click();
  };

  const handleSaveToGallery = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');

    const newArt: Artwork = {
      id: `art-${Date.now()}`,
      title: artworkTitle || 'Untitled Aura Piece',
      author: 'Studio Artist',
      createdAt: new Date().toISOString().split('T')[0],
      dataUrl,
      palette: activePalette,
      brushUsed: brushSettings.type,
      likes: 1,
      tags: artworkTags.split(',').map((t) => t.trim()).filter(Boolean),
      description: `Generative piece drawn with ${brushSettings.type} brush.`,
      algorithmParams: genParams,
    };

    onSaveArtwork(newArt);
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
      setShowSaveModal(false);
    }, 1200);
  };

  const brushTypesList: { type: BrushType; label: string; desc: string }[] = [
    { type: 'aura-flow', label: 'Aura Flow', desc: 'Fluid spectral gradients' },
    { type: 'geometric-prism', label: 'Geometric Prism', desc: 'Faceted crystal lattice' },
    { type: 'celestial-stardust', label: 'Celestial Stardust', desc: 'Glowing particle emitter' },
    { type: 'calligraphic-ink', label: 'Calligraphic Ink', desc: 'Pressure-dynamic strokes' },
    { type: 'fluid-marble', label: 'Fluid Marble', desc: 'Viscous color distortion' },
    { type: 'kaleidoscope-symmetry', label: 'Kaleidoscope', desc: 'N-fold symmetry mandala' },
  ];

  return (
    <div className={`space-y-6 ${zenMode ? 'fixed inset-0 z-40 bg-slate-950 p-4 overflow-auto' : ''}`}>
      {/* Top Toolbar */}
      <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-4 shadow-xl backdrop-blur-md flex flex-wrap items-center justify-between gap-4">
        {/* Brush Tools */}
        <div className="flex items-center gap-2 overflow-x-auto py-1">
          {brushTypesList.map((item) => (
            <button
              key={item.type}
              id={`brush-type-${item.type}`}
              onClick={() => setBrushSettings((prev) => ({ ...prev, type: item.type }))}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
                brushSettings.type === item.type
                  ? 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow-lg shadow-indigo-500/25 font-semibold'
                  : 'bg-slate-800/60 hover:bg-slate-800 text-slate-300'
              }`}
            >
              <Paintbrush className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            id="btn-undo-canvas"
            onClick={handleUndo}
            disabled={historyIndex <= 0}
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            title="Undo stroke"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            id="btn-clear-canvas"
            onClick={handleClear}
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-red-500/20 text-slate-300 hover:text-red-400 transition-colors"
            title="Clear canvas"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <button
            id="btn-download-art"
            onClick={handleDownloadImage}
            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-medium flex items-center gap-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-cyan-400" />
            <span>Export PNG</span>
          </button>
          <button
            id="btn-open-save-modal"
            onClick={() => setShowSaveModal(true)}
            className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-indigo-500/20 transition-all"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Artwork</span>
          </button>
        </div>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Interactive Canvas Viewport (Cols 1-3) */}
        <div className="lg:col-span-3 space-y-4">
          <div className="relative bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl group">
            <canvas
              ref={canvasRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              className="w-full h-auto cursor-crosshair touch-none block"
            />

            {/* Floating Canvas Overlay Helpers */}
            <div className="absolute bottom-3 right-3 flex items-center gap-2 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-800 text-[11px] text-slate-400">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span>{brushSettings.type}</span>
              <span className="text-slate-600">|</span>
              <span>Size: {brushSettings.size}px</span>
            </div>
          </div>

          {/* Quick Color Swatches Bar */}
          <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-slate-400 flex items-center gap-1">
                <PaletteIcon className="w-3.5 h-3.5 text-indigo-400" /> Palette Swatches:
              </span>
              <div className="flex items-center gap-1.5">
                {activePalette.map((hex, idx) => (
                  <button
                    key={`${hex}-${idx}`}
                    id={`swatch-color-${idx}`}
                    onClick={() => setBrushSettings((prev) => ({ ...prev, color: hex }))}
                    style={{ backgroundColor: hex }}
                    className={`w-7 h-7 rounded-full border transition-all ${
                      brushSettings.color === hex
                        ? 'ring-2 ring-cyan-400 ring-offset-2 ring-offset-slate-900 scale-110 border-white'
                        : 'border-slate-700/60 hover:scale-105'
                    }`}
                    title={`Select ${hex}`}
                  />
                ))}
              </div>
            </div>

            {/* Custom Color Pickers */}
            <div className="flex items-center gap-3 text-xs">
              <label className="flex items-center gap-1.5 text-slate-300">
                <span>Primary:</span>
                <input
                  type="color"
                  value={brushSettings.color}
                  onChange={(e) => setBrushSettings((prev) => ({ ...prev, color: e.target.value }))}
                  className="w-6 h-6 rounded cursor-pointer border-0 bg-transparent"
                />
              </label>
              <label className="flex items-center gap-1.5 text-slate-300">
                <span>Secondary:</span>
                <input
                  type="color"
                  value={brushSettings.secondaryColor}
                  onChange={(e) => setBrushSettings((prev) => ({ ...prev, secondaryColor: e.target.value }))}
                  className="w-6 h-6 rounded cursor-pointer border-0 bg-transparent"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Right Studio Controls Panel (Col 4) */}
        <div className="space-y-6">
          {/* Brush Fine-Tuning */}
          <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-4 shadow-xl space-y-4">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <Sliders className="w-4 h-4 text-cyan-400" /> Brush Parameters
            </h3>

            {/* Size Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-300 font-medium">
                <span>Stroke Size</span>
                <span className="text-cyan-400">{brushSettings.size}px</span>
              </div>
              <input
                id="slider-brush-size"
                type="range"
                min="2"
                max="100"
                value={brushSettings.size}
                onChange={(e) => setBrushSettings((prev) => ({ ...prev, size: Number(e.target.value) }))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>

            {/* Opacity Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-300 font-medium">
                <span>Opacity</span>
                <span className="text-indigo-400">{Math.round(brushSettings.opacity * 100)}%</span>
              </div>
              <input
                id="slider-brush-opacity"
                type="range"
                min="0.05"
                max="1"
                step="0.05"
                value={brushSettings.opacity}
                onChange={(e) => setBrushSettings((prev) => ({ ...prev, opacity: Number(e.target.value) }))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-400"
              />
            </div>

            {/* Blend Mode Selector */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-300 block">Layer Blend Mode</label>
              <select
                id="select-blend-mode"
                value={brushSettings.blendMode}
                onChange={(e) =>
                  setBrushSettings((prev) => ({
                    ...prev,
                    blendMode: e.target.value as GlobalCompositeOperation,
                  }))
                }
                className="w-full bg-slate-800 border border-slate-700/80 text-slate-200 text-xs rounded-xl p-2 focus:ring-2 focus:ring-cyan-500/50 outline-none"
              >
                <option value="source-over">Normal (Source Over)</option>
                <option value="screen">Screen (Light Glow)</option>
                <option value="overlay">Overlay (Contrast)</option>
                <option value="color-dodge">Color Dodge (Neon Flare)</option>
                <option value="multiply">Multiply (Darken)</option>
                <option value="difference">Difference (Invert Spectral)</option>
              </select>
            </div>

            {/* Symmetry Folds */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-300 font-medium">
                <span>Radial Symmetry Folds</span>
                <span className="text-pink-400">{brushSettings.symmetryFolds}x</span>
              </div>
              <input
                id="slider-symmetry-folds"
                type="range"
                min="1"
                max="12"
                value={brushSettings.symmetryFolds}
                onChange={(e) =>
                  setBrushSettings((prev) => ({
                    ...prev,
                    symmetryFolds: Number(e.target.value),
                  }))
                }
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-pink-400"
              />
            </div>

            {/* Background Texture Selector */}
            <div className="space-y-1.5 pt-2 border-t border-slate-800">
              <label className="text-xs font-medium text-slate-300 block">Canvas Background</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'space', label: 'Dark Space' },
                  { id: 'slate', label: 'Deep Slate' },
                  { id: 'grid', label: 'Cyber Grid' },
                  { id: 'minimal', label: 'Minimal White' },
                ].map((t) => (
                  <button
                    key={t.id}
                    id={`bg-texture-${t.id}`}
                    onClick={() => {
                      setBgTexture(t.id as any);
                    }}
                    className={`px-2.5 py-1.5 rounded-xl text-[11px] font-medium border transition-all ${
                      bgTexture === t.id
                        ? 'bg-slate-800 border-cyan-500 text-cyan-300'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Generative Algorithms Engine */}
          <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-4 shadow-xl space-y-4">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-400" /> Generative Algorithms
            </h3>

            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-300 block">Algorithm Preset</label>
              <select
                id="select-gen-algorithm"
                value={genParams.algorithm}
                onChange={(e) =>
                  setGenParams((prev) => ({
                    ...prev,
                    algorithm: e.target.value as any,
                  }))
                }
                className="w-full bg-slate-800 border border-slate-700/80 text-slate-200 text-xs rounded-xl p-2 focus:ring-2 focus:ring-indigo-500/50 outline-none"
              >
                <option value="aura-waveform">Aura Waveform</option>
                <option value="cosmic-nebula">Cosmic Nebula</option>
                <option value="organic-growth">Organic Growth</option>
                <option value="cyber-grid">Cyber Grid Matrix</option>
                <option value="geometric-harmony">Geometric Harmony</option>
              </select>
            </div>

            {/* Run Once vs Auto Animate */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                id="btn-run-gen-preset"
                onClick={handleRunGenerativePreset}
                className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 flex items-center justify-center gap-1.5 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                <span>Render Static</span>
              </button>
              <button
                id="btn-toggle-animate"
                onClick={() => setIsAnimating(!isAnimating)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                  isAnimating
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 animate-pulse'
                    : 'bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-300 border border-indigo-500/40'
                }`}
              >
                {isAnimating ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isAnimating ? 'Pause Loop' : 'Live Motion'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Save Artwork Modal */}
      {showSaveModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <Save className="w-5 h-5 text-cyan-400" /> Save Artwork to Studio Gallery
            </h3>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-slate-300 block mb-1">Artwork Title</label>
                <input
                  type="text"
                  value={artworkTitle}
                  onChange={(e) => setArtworkTitle(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 text-slate-100 text-sm rounded-xl px-3 py-2 focus:ring-2 focus:ring-cyan-500/50 outline-none"
                  placeholder="e.g., Ethereal Aurora Wave"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-slate-300 block mb-1">Tags (comma separated)</label>
                <input
                  type="text"
                  value={artworkTags}
                  onChange={(e) => setArtworkTags(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 text-slate-100 text-sm rounded-xl px-3 py-2 focus:ring-2 focus:ring-cyan-500/50 outline-none"
                  placeholder="e.g., Aura, Cosmic, Digital"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setShowSaveModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-slate-200"
              >
                Cancel
              </button>
              <button
                id="btn-confirm-save-artwork"
                onClick={handleSaveToGallery}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-indigo-500/20"
              >
                {saveSuccess ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" /> Saved!
                  </>
                ) : (
                  'Confirm & Save'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
