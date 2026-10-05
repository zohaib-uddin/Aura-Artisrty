import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Sparkles, Sliders, Volume2, VolumeX, Check, ShoppingBag } from 'lucide-react';
import { ConfiguratorState } from '../types';

interface ConfiguratorSectionProps {
  onSubmitOrder: (configuredPrice: number, configSummary: string) => void;
}

export const ConfiguratorSection: React.FC<ConfiguratorSectionProps> = ({ onSubmitOrder }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  const [config, setConfig] = useState<ConfiguratorState>({
    shape: 'torus',
    color: '#A855F7',
    speed: 1.5,
    qualityTier: 'pro',
    spatialSound: true,
    wireframe: false
  });

  const swatches = [
    { name: 'Nebula Purple', hex: '#A855F7', price: 0 },
    { name: 'Aurora Emerald', hex: '#22C55E', price: 40 },
    { name: 'Cosmic Gold', hex: '#F59E0B', price: 65 },
    { name: 'Cyber Pink', hex: '#EC4899', price: 50 },
    { name: 'Blurple', hex: '#5865F2', price: 30 }
  ];

  // Calculate live quote
  const basePrices = {
    standard: 300,
    pro: 900,
    custom: 2000
  };

  const selectedSwatch = swatches.find((s) => s.hex === config.color) || swatches[0];
  const speedBonus = Math.floor(config.speed * 25);
  const soundBonus = config.spatialSound ? 50 : 0;
  const wireframeBonus = config.wireframe ? 30 : 0;

  const totalQuote = basePrices[config.qualityTier] + selectedSwatch.price + speedBonus + soundBonus + wireframeBonus;

  // Animated ticking display quote
  const [displayQuote, setDisplayQuote] = useState(totalQuote);

  useEffect(() => {
    const diff = totalQuote - displayQuote;
    if (diff === 0) return;
    const step = Math.sign(diff) * Math.max(1, Math.abs(Math.floor(diff / 5)));
    const timer = setTimeout(() => {
      setDisplayQuote((prev) => prev + step);
    }, 20);
    return () => clearTimeout(timer);
  }, [totalQuote, displayQuote]);

  // Three.js Live 3D Scene Initialization
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(config.color, 3, 100);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    const pointLight2 = new THREE.PointLight(0xec4899, 2, 100);
    pointLight2.position.set(-5, -5, -5);
    scene.add(pointLight2);

    // Geometry selection
    let geometry: THREE.BufferGeometry;
    switch (config.shape) {
      case 'sphere':
        geometry = new THREE.SphereGeometry(1.4, 32, 32);
        break;
      case 'icosahedron':
        geometry = new THREE.IcosahedronGeometry(1.5, 1);
        break;
      case 'crystal':
        geometry = new THREE.OctahedronGeometry(1.6, 0);
        break;
      case 'torus':
      default:
        geometry = new THREE.TorusKnotGeometry(1.1, 0.35, 100, 16);
        break;
    }

    const material = new THREE.MeshStandardMaterial({
      color: new THREE.Color(config.color),
      roughness: 0.2,
      metalness: 0.8,
      wireframe: config.wireframe,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    let animationFrameId: number;

    const animate = () => {
      mesh.rotation.x += 0.005 * config.speed;
      mesh.rotation.y += 0.008 * config.speed;
      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
    };
  }, [config]);

  const handleSubmit = () => {
    const summary = `${config.qualityTier.toUpperCase()} Tier 3D ${config.shape.toUpperCase()} in ${selectedSwatch.name}`;
    onSubmitOrder(totalQuote, summary);
  };

  return (
    <section className="relative py-20 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="font-mono-code text-xs text-purple-400 font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30">
          REAL-TIME 3D CANVAS
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white mt-3">
          Design Your Custom <span className="aura-gradient-nebula">3D Aura</span>
        </h2>
        <p className="text-gray-400 text-sm sm:text-base mt-2">
          Interact with the live WebGL viewport on the left while configuring quality tiers, speed, and spatial audio controls.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center aura-glass p-6 sm:p-8 rounded-3xl border-purple-500/30 shadow-2xl">
        {/* Left: Three.js Live Viewport */}
        <div className="lg:col-span-6 relative w-full h-[360px] sm:h-[460px] rounded-2xl bg-[#0A0612] border border-purple-500/30 overflow-hidden flex items-center justify-center">
          <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

          {/* Viewport Overlay Controls */}
          <div className="absolute top-4 left-4 font-mono-code text-[10px] text-purple-300 bg-black/60 px-3 py-1 rounded-full border border-purple-500/40">
            WEBGL THREE.JS REALTIME
          </div>

          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono-code text-gray-300 bg-black/60 backdrop-blur-md p-3 rounded-xl border border-white/10">
            <span>Mesh: {config.shape.toUpperCase()}</span>
            <span>Speed: {config.speed.toFixed(1)}x</span>
            <span>{config.wireframe ? 'WIREFRAME' : 'SOLID SHADER'}</span>
          </div>
        </div>

        {/* Right: Controls Panel */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-6">
          {/* 1. Shape Selection */}
          <div>
            <label className="font-mono-code text-xs text-purple-300 font-bold uppercase tracking-wider block mb-2">
              1. Select Geometry Primitive
            </label>
            <div className="grid grid-cols-4 gap-2">
              {(['torus', 'sphere', 'icosahedron', 'crystal'] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setConfig({ ...config, shape: s })}
                  className={`py-2 px-3 rounded-xl font-mono-code text-xs uppercase font-bold transition-all ${
                    config.shape === s
                      ? 'bg-purple-600 text-white border border-purple-400 shadow-md'
                      : 'bg-[#120A1E] text-gray-400 hover:bg-white/5 border border-white/10'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Color Swatches */}
          <div>
            <label className="font-mono-code text-xs text-purple-300 font-bold uppercase tracking-wider block mb-2">
              2. Aura Material Color
            </label>
            <div className="flex flex-wrap gap-3">
              {swatches.map((swatch) => (
                <button
                  key={swatch.hex}
                  onClick={() => setConfig({ ...config, color: swatch.hex })}
                  className={`w-9 h-9 rounded-full relative flex items-center justify-center transition-transform ${
                    config.color === swatch.hex ? 'scale-125 ring-2 ring-white shadow-lg' : 'hover:scale-110'
                  }`}
                  style={{ backgroundColor: swatch.hex }}
                  title={`${swatch.name} (+${swatch.price}$)`}
                >
                  {config.color === swatch.hex && <Check className="w-4 h-4 text-white drop-shadow-md" />}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Speed & Wireframe Toggle */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center justify-between text-xs font-mono-code text-purple-300 mb-2">
                <span>Orbit Speed</span>
                <span>{config.speed.toFixed(1)}x</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="3.0"
                step="0.1"
                value={config.speed}
                onChange={(e) => setConfig({ ...config, speed: parseFloat(e.target.value) })}
                className="w-full accent-purple-500 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-[#120A1E] border border-white/10">
              <span className="text-xs font-mono-code text-gray-300">Spatial Audio</span>
              <button
                onClick={() => setConfig({ ...config, spatialSound: !config.spatialSound })}
                className={`p-1.5 rounded-lg transition-colors ${
                  config.spatialSound ? 'bg-amber-500 text-black' : 'bg-white/10 text-gray-400'
                }`}
              >
                {config.spatialSound ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* 4. Quality Tiers */}
          <div>
            <label className="font-mono-code text-xs text-purple-300 font-bold uppercase tracking-wider block mb-2">
              4. Quality Tier
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'standard', name: 'Standard', price: '$300' },
                { id: 'pro', name: 'Pro Cinema', price: '$900' },
                { id: 'custom', name: 'Enterprise', price: '$2000' }
              ].map((tier) => (
                <button
                  key={tier.id}
                  onClick={() => setConfig({ ...config, qualityTier: tier.id as any })}
                  className={`p-3 rounded-xl text-left border transition-all ${
                    config.qualityTier === tier.id
                      ? 'bg-purple-600/30 border-purple-400 text-white shadow-lg'
                      : 'bg-[#120A1E] border-white/10 text-gray-400 hover:border-white/20'
                  }`}
                >
                  <div className="font-bold text-xs text-white">{tier.name}</div>
                  <div className="font-mono-code text-[11px] text-amber-300 mt-1">{tier.price}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Quote Display & Submit Button */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-mono-code text-gray-400 uppercase">
                ESTIMATED REALTIME QUOTE
              </span>
              <div className="font-mono-code text-3xl font-extrabold text-amber-400 flex items-center gap-1">
                <span>🪙</span>
                <span>${displayQuote}</span>
              </div>
            </div>

            <button
              onClick={handleSubmit}
              className="aura-btn-primary px-8 py-4 rounded-full text-sm font-bold text-white shadow-xl flex items-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Submit Custom Order</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
