import React from 'react';
import { Sparkles, ShieldCheck, Globe, Cpu, Zap, Flame, Award } from 'lucide-react';

export const ClientsSection: React.FC = () => {
  const clients = [
    { name: 'CyberSphere Labs', category: '3D WebGL', icon: '⚡' },
    { name: 'Kitsune Gaming', category: 'Esports & Rigs', icon: '🦊' },
    { name: 'Valkyrie Stream', category: 'Twitch Channel', icon: '🎧' },
    { name: 'Mecha Techwear', category: 'Clothing Brand', icon: '👕' },
    { name: 'Hyperion Interactive', category: 'Indie GameDev', icon: '🎮' },
    { name: 'CryptoAura DAO', category: 'Web3 & NFT', icon: '🪙' },
    { name: 'Tokyo Manga House', category: 'Comics & Media', icon: '🦸' },
    { name: 'Solaria Tech', category: 'SaaS Platform', icon: '🚀' },
    { name: 'Aetheria Sound', category: 'Audio & Synth', icon: '🎵' },
    { name: 'Nebula Esports', category: 'Competitive Gaming', icon: '⚔️' },
    { name: 'Zenith Clothing', category: 'Apparel & Streetwear', icon: '🧥' },
    { name: 'Starlight Interactive', category: 'VRChat & VTubers', icon: '✨' }
  ];

  return (
    <section className="relative py-16 px-4 sm:px-6 max-w-7xl mx-auto z-10 overflow-hidden">
      <div className="bg-[#180826] border border-purple-900/60 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-pink-500/10 blur-[90px] pointer-events-none rounded-full" />

        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono-code mb-3">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>GLOBAL PARTNERS & STUDIOS</span>
          </div>

          <h3 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Our <span className="aura-gradient-aurora">Trusted Clients</span>
          </h3>
          <p className="text-xs sm:text-sm text-gray-400 mt-2 font-mono-code">
            Partnered with leading creators, esports organizations, and production houses worldwide.
          </p>
        </div>

        {/* Continuous Slow Loop Brand Marquee */}
        <div className="relative w-full overflow-hidden mask-radial-fade py-2">
          <div className="animate-marquee-left gap-4">
            {[...clients, ...clients, ...clients].map((client, idx) => (
              <div
                key={idx}
                className="w-48 shrink-0 bg-[#220d36] hover:bg-[#2b1044] border border-purple-900/40 hover:border-pink-500/50 rounded-xl p-4 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1 group"
              >
                <span className="text-3xl mb-2 group-hover:scale-125 transition-transform">
                  {client.icon}
                </span>
                <span className="text-xs font-bold text-white group-hover:text-pink-300 transition-colors truncate w-full">
                  {client.name}
                </span>
                <span className="text-[10px] text-gray-400 font-mono-code truncate w-full mt-0.5">
                  {client.category}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
