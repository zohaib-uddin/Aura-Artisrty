import React, { useState } from 'react';
import { Send, Sparkles } from 'lucide-react';

// ─── Logo Image Import (same as navbar) ────────────────────────────────────────
import logoImg from '../assets/logo.png';

interface FooterProps {
  onNavigate: (tab: string) => void;
  onSubscribeNewsletter: (email: string) => void;
  onOpenSitemap?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onSubscribeNewsletter }) => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    onSubscribeNewsletter(email);
    setEmail('');
  };

  const currentYear = new Date().getFullYear();

  // ─── Social Links (same as Contact page — TikTok, Threads, Facebook added) ───
  const socialLinks = [
    {
      name: 'Discord',
      href: 'https://discord.com/users/751613643136827512',
      hoverColor: '#5865F2',
      glowColor: 'rgba(88,101,242,0.4)',
      icon: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
        </svg>
      ),
    },
    // {
    //   name: 'Twitter / X',
    //   href: 'https://x.com/auraartistry',
    //   hoverColor: '#1DA1F2',
    //   glowColor: 'rgba(29,161,242,0.4)',
    //   icon: (
    //     <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
    //       <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    //     </svg>
    //   ),
    // },
    // {
    //   name: 'Instagram',
    //   href: 'https://instagram.com/auraartistry',
    //   hoverColor: '#E1306C',
    //   glowColor: 'rgba(225,48,108,0.4)',
    //   icon: (
    //     <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
    //       <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
    //     </svg>
    //   ),
    // },
    // {
    //   name: 'TikTok',
    //   href: 'https://tiktok.com/@auraartistry',
    //   hoverColor: '#00F2EA',
    //   glowColor: 'rgba(0,242,234,0.4)',
    //   icon: (
    //     <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
    //       <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.16z"/>
    //     </svg>
    //   ),
    // },
    // {
    //   name: 'Threads',
    //   href: 'https://threads.net/@auraartistry',
    //   hoverColor: '#FFFFFF',
    //   glowColor: 'rgba(255,255,255,0.25)',
    //   icon: (
    //     <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
    //       <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017C1.5 8.417 2.35 5.566 3.995 3.516 5.845 1.214 8.598.033 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.59 12c.025 3.086.716 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.187.408-2.26 1.33-3.022.88-.728 2.108-1.156 3.553-1.238.984-.056 1.897.028 2.757.228-.09-.738-.327-1.327-.71-1.758-.507-.57-1.29-.863-2.328-.872h-.055c-.826 0-1.56.256-2.12.686l-1.2-1.532c.906-.71 2.04-1.078 3.34-1.078h.07c1.594.017 2.85.548 3.733 1.578.77.903 1.19 2.093 1.273 3.558.778.39 1.44.878 1.97 1.46.907.998 1.4 2.283 1.4 3.622 0 .04 0 .08-.002.12.002.04.002.08.002.12 0 1.878-.72 3.54-2.14 4.94-1.82 1.79-4.06 2.57-7.22 2.594z"/>
    //     </svg>
    //   ),
    // },
    // {
    //   name: 'Facebook',
    //   href: 'https://facebook.com/auraartistry',
    //   hoverColor: '#1877F2',
    //   glowColor: 'rgba(24,119,242,0.4)',
    //   icon: (
    //     <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
    //       <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    //     </svg>
    //   ),
    // },
    // {
    //   name: 'Reddit',
    //   href: 'https://reddit.com/r/auraartistry',
    //   hoverColor: '#FF4500',
    //   glowColor: 'rgba(255,69,0,0.4)',
    //   icon: (
    //     <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
    //       <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-6.991 4.87-3.86 0-6.991-2.176-6.991-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/>
    //     </svg>
    //   ),
    // },
    // {
    //   name: 'ArtStation',
    //   href: 'https://artstation.com/auraartistry',
    //   hoverColor: '#13AADE',
    //   glowColor: 'rgba(19,170,222,0.4)',
    //   icon: (
    //     <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
    //       <path d="M0 17.723l2.027 3.505h.001a2.424 2.424 0 0 0 2.164 1.333h13.457l-2.792-4.838H0zm24-2.219a2.408 2.408 0 0 0-.495-1.453L14.995 1.44A2.424 2.424 0 0 0 12.833.117h-4.07l10.56 18.294 3.182-5.507a2.424 2.424 0 0 0 .495-1.399zM6.575 17.723l5.42-9.39 5.421 9.39H6.575z"/>
    //     </svg>
    //   ),
    // },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-[#0A0612] to-[#050008] border-t border-purple-500/20 pt-12 pb-8 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">

        {/* ── Main Grid — Compact 4 Columns ─────────────────────────── */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-8 mb-10">

          {/* Col 1: Logo + Tagline + Socials (spans 4) */}
          <div className="col-span-2 md:col-span-2 lg:col-span-4 flex flex-col gap-4">
            {/* Logo — same style as navbar (image + text below) */}
            <button
              onClick={() => onNavigate('home')}
              className="flex flex-col items-start gap-1 group cursor-pointer w-fit"
            >
              <img
                src={logoImg}
                alt="Aura Artistry"
                className="w-20 h-20 sm:w-20 sm:h-20 object-contain group-hover:scale-110 transition-transform duration-300 drop-shadow-[0_0_12px_rgba(168,85,247,0.6)]"
                draggable={false}
              />
              <span className="text-[9px] sm:text-[10px] font-extrabold text-white tracking-[0.2em] uppercase leading-none group-hover:text-purple-300 transition-colors whitespace-nowrap"
                            style={{ marginTop: '-15px' }}>
                AURA <span className="text-purple-400">ARTISTRY</span>
              </span>
            </button>

            <p className="text-xs text-gray-400 leading-relaxed max-w-xs">
              Pioneering WebGL 3D sites, 3D mascot logos, VTuber character rigging, stream overlays, and custom digital identities for global creators and studios.
            </p>

            {/* Social Icons — compact row with hover glow */}
            <div className="flex flex-wrap items-center gap-1.5">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 transition-all duration-200 hover:text-white"
                  style={{ boxShadow: '0 0 0px transparent' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = s.hoverColor;
                    e.currentTarget.style.boxShadow = `0 0 12px ${s.glowColor}`;
                    e.currentTarget.style.color = s.hoverColor;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.color = '';
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Studio Nav (spans 2) */}
          <div className="lg:col-span-2">
            <h4 className="font-mono-code text-[10px] font-bold text-purple-300 uppercase tracking-widest mb-3">
              STUDIO NAV
            </h4>
            <ul className="space-y text-xs text-gray-400">
              {[
                { label: 'Home', key: 'home' },
                { label: 'About', key: 'about' },
                { label: 'Services', key: 'services' },
                { label: 'Pricing', key: 'pricing' },
                { label: 'Contact', key: 'contact' },
              ].map((nav) => (
                <li key={nav.key}>
                  <button
                    onClick={() => onNavigate(nav.key)}
                    className="hover:text-white cursor-pointer transition-colors"
                  >
                    {nav.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: 3D Disciplines (spans 3) */}
          <div className="lg:col-span-3">
            <h4 className="font-mono-code text-[10px] font-bold text-purple-300 uppercase tracking-widest mb-3">
              3D DISCIPLINES
            </h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>WebGL 3D Websites</li>
              <li>VTuber VRM Rigging</li>
              <li>Stream HUD Overlays</li>
              <li>3D Mascot & Logo</li>
              <li>Digital Comics & eBooks</li>
              <li>Indie Game Asset Kits</li>
              <li>NFT Collections</li>
              <li>AI SaaS & Voice Agents</li>
            </ul>
          </div>

          {/* Col 4: Newsletter (spans 3) */}
          <div className="col-span-2 md:col-span-2 lg:col-span-3">
            <h4 className="font-mono-code text-[10px] font-bold text-amber-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
              <Sparkles className="w-3 h-3" />
              <span>DROP VIP NEWSLETTER</span>
            </h4>
            <p className="text-xs text-gray-400 mb-3 leading-relaxed">
              Exclusive 3D asset drops, discount codes, and studio updates.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#120A1E] border border-purple-500/30 rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-400 transition-colors"
                required
              />
              <button
                type="submit"
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 px-3 py-2 rounded-xl text-xs font-bold text-white shrink-0 transition-all shadow-lg"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

        </div>

        {/* ── Bottom Bar — Compact ──────────────────────────────────── */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-gray-500">
          <span>© {currentYear} Aura Artistry Studio. All rights reserved.</span>
          <div className="flex items-center gap-4 font-mono-code">
            <button
              onClick={() => onNavigate('privacy')}
              className="text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => onNavigate('terms')}
              className="text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};