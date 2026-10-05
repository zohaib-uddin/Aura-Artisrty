import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Cpu, Code2, Globe, Users, Award } from 'lucide-react';

interface ExpertsSectionProps {
  onNavigateToAbout: () => void;
}

export const ExpertsSection: React.FC<ExpertsSectionProps> = ({ onNavigateToAbout }) => {
  const pillars = [
    {
      id: 'p1',
      title: 'WebGL & Spatial Web Engine',
      desc: 'Three.js, WebGL 3D showrooms, interactive product rotators, and 60fps browser experiences.',
      icon: <Globe className="w-6 h-6 text-cyan-300" />,
      badge: 'THREE.JS / GLSL',
      color: 'from-cyan-500/20 to-blue-600/20 border-cyan-500/30'
    },
    {
      id: 'p2',
      title: '3D Character Rigging & VRM',
      desc: 'PhysBone fur dynamics, 52 ARKit facial blendshapes, anime & furry rigs, and VRChat avatars.',
      icon: <Cpu className="w-6 h-6 text-purple-300" />,
      badge: 'UNITY / VRM / BLENDER',
      color: 'from-purple-500/20 to-pink-600/20 border-purple-500/30'
    },
    {
      id: 'p3',
      title: 'Full-Stack App Engineering',
      desc: 'High-speed React, Flutter, and serverless Node architectures built for zero latency.',
      icon: <Code2 className="w-6 h-6 text-emerald-300" />,
      badge: 'REACT / FLUTTER',
      color: 'from-emerald-500/20 to-teal-600/20 border-emerald-500/30'
    },
    {
      id: 'p4',
      title: 'Cyber Broadcast & Brand Systems',
      desc: 'Twitch stream overlays, stinger transitions, commercial brand identity kits, and marketing.',
      icon: <Award className="w-6 h-6 text-amber-300" />,
      badge: 'OBS / BRAND KITS',
      color: 'from-amber-500/20 to-orange-600/20 border-amber-500/30'
    }
  ];

  return (
   <section className="relative pt-6 sm:pt-24 pb-16 sm:pb-24 px-4 sm:px-6 max-w-7xl mx-auto z-10">
      {/* Background Subtle Gradient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-80 bg-purple-600/10 blur-[120px] pointer-events-none rounded-full" />

      {/* Header Container */}
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 mb-16">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono-code mb-4 shadow-md">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>WE ARE EXPERTS</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight">
            We Are Experts In <br />
            <span className="aura-gradient-nebula">Digital, 3D & Brand Engineering</span>
          </h2>

          <p className="text-gray-300 text-sm sm:text-base leading-relaxed mt-4">
            Founded by veteran 3D artists, full-stack engineers, and brand architects. We combine spatial WebGL 3D design with high-performance code to deliver unmatched visual identity for global creators and studios.
          </p>
        </div>

        {/* Prominent READ MORE Button navigating to About */}
        <button
          onClick={onNavigateToAbout}
          className="aura-btn-primary px-8 py-4 rounded-full text-sm font-bold text-white flex items-center gap-3 shadow-2xl group hover:scale-105 active:scale-95 transition-all self-start md:self-end"
        >
          <span>Read More About Our Experts</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {pillars.map((p) => (
          <div
            key={p.id}
            onClick={onNavigateToAbout}
            className={`group aura-glass p-6 rounded-2xl border bg-gradient-to-br ${p.color} hover:border-purple-400 transition-all duration-300 flex flex-col justify-between cursor-pointer hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(168,85,247,0.2)]`}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-xl bg-black/40 border border-white/10 shadow-inner">
                  {p.icon}
                </div>
                <span className="font-mono-code text-[10px] text-purple-300 bg-purple-500/20 px-2.5 py-1 rounded-full border border-purple-500/30 font-bold">
                  {p.badge}
                </span>
              </div>

              <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors">
                {p.title}
              </h3>

              <p className="text-xs text-gray-300 leading-relaxed mt-2">
                {p.desc}
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono-code text-purple-300 group-hover:text-white transition-colors">
              <span>EXPLORE EXPERTISE</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>

      {/* Trust Guarantee Banner */}
      <div className="aura-glass rounded-2xl p-6 border-purple-500/20 flex flex-col sm:flex-row items-center justify-between gap-4 bg-black/40">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-green-500/20 border border-green-500/40 flex items-center justify-center text-green-400 font-bold">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">100% Guaranteed Commercial IP Transfer</h4>
            <p className="text-xs text-gray-400">All source files, Blender models, code repositories, and brand rights belong 100% to you.</p>
          </div>
        </div>

        <button
          onClick={onNavigateToAbout}
          className="px-5 py-2.5 rounded-full text-xs font-bold font-mono-code bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all whitespace-nowrap"
        >
          View Studio Story & Team →
        </button>
      </div>
    </section>
  );
};
