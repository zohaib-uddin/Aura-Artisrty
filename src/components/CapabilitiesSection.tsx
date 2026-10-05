import React from 'react';
import { Globe, UserCheck, Tv, Box, ArrowUpRight } from 'lucide-react';

interface CapabilitiesProps {
  onSelectCategory: (category: string) => void;
}

export const CapabilitiesSection: React.FC<CapabilitiesProps> = ({ onSelectCategory }) => {
  const capabilities = [
    {
      id: 'cap-1',
      title: '3D Brand Environments',
      desc: 'Spatial WebGL showcases, virtual showroom pavilions, and interactive Three.js product displays.',
      icon: <Globe className="w-6 h-6 text-purple-300" />,
      gradient: 'from-purple-600 to-indigo-900',
      badge: 'THREE.JS / UNREAL 5'
    },
    {
      id: 'cap-2',
      title: 'Character Rigging & Motion',
      desc: 'VTuber VRM avatars, anime & furry rigs with PhysBone fur/cloth dynamics and ARKit face morphs.',
      icon: <UserCheck className="w-6 h-6 text-pink-300" />,
      gradient: 'from-pink-600 to-purple-900',
      badge: 'UNITY / VRM'
    },
    {
      id: 'cap-3',
      title: 'Cyber HUD & Motion Overlays',
      desc: 'Transparent 60fps OBS broadcast suites, stinger scene transitions, and reactive audio visualizers.',
      icon: <Tv className="w-6 h-6 text-amber-300" />,
      gradient: 'from-amber-500 to-pink-800',
      badge: 'OBS / BROADCAST'
    },
    {
      id: 'cap-4',
      title: 'Marketplace Asset Kits',
      desc: 'Production-ready 3D prop libraries, PBR texture packs, sound FX, and Blender setup files.',
      icon: <Box className="w-6 h-6 text-emerald-300" />,
      gradient: 'from-emerald-600 to-teal-900',
      badge: 'BLENDER / PBR'
    }
  ];

  return (
    <section className="relative py-10 sm:py-16 md:py-20 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-14">
        <span className="font-mono-code text-[10px] sm:text-xs text-purple-400 font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30">
          STUDIO DISCIPLINES
        </span>
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white mt-2 sm:mt-3">
          4 Core <span className="aura-gradient-nebula">Mastery Pillars</span>
        </h2>
        <p className="text-gray-400 text-xs sm:text-sm md:text-base mt-1.5 sm:mt-2">
          From full 3D interactive web experiences to custom avatar rigging and broadcast motion suites.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {capabilities.map((cap) => (
          <div
            key={cap.id}
            onClick={() => onSelectCategory(cap.title)}
            className="group aura-glass p-4 sm:p-6 rounded-2xl border-white/10 hover:border-purple-400/80 transition-all duration-300 flex flex-col justify-between cursor-pointer hover:-translate-y-1.5"
          >
            <div>
              {/* Gradient Icon Tile */}
              <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-tr ${cap.gradient} flex items-center justify-center shadow-lg mb-4 sm:mb-6 group-hover:scale-110 transition-transform`}>
                {cap.icon}
              </div>

              <span className="font-mono-code text-[9px] sm:text-[10px] text-purple-300 bg-purple-500/20 px-2 py-0.5 rounded border border-purple-500/30 uppercase">
                {cap.badge}
              </span>

              <h3 className="text-lg sm:text-xl font-bold text-white mt-2.5 sm:mt-3 group-hover:text-purple-300 transition-colors">
                {cap.title}
              </h3>

              <p className="text-xs text-gray-400 leading-relaxed mt-1.5 sm:mt-2">
                {cap.desc}
              </p>
            </div>

            <div className="pt-4 sm:pt-6 mt-4 sm:mt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono-code text-purple-300 group-hover:text-white transition-colors">
              <span>EXPLORE CAPABILITIES</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
