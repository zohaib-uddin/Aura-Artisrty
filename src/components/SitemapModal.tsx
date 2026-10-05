import React from 'react';
import { X, Network, ExternalLink, ShieldCheck, Sparkles, Layers, Box, Bot, Gamepad2, Mic, FileText, ShoppingBag } from 'lucide-react';
import { AURA_SERVICES } from '../data/auraData';

interface SitemapModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateService: (slug: string) => void;
  onNavigateTab: (tab: string) => void;
}

export const SitemapModal: React.FC<SitemapModalProps> = ({
  isOpen,
  onClose,
  onNavigateService,
  onNavigateTab
}) => {
  if (!isOpen) return null;

  const siteArchitecture = [
    {
      title: 'Studio Hub Sections',
      icon: <Layers className="w-4 h-4 text-purple-400" />,
      links: [
        { label: '✨ Home Base', id: 'home', route: '/' },
        { label: '🎨 About Studio & Tech Stack', id: 'about', route: '/about' },
        { label: '⚡ Studio Services Directory', id: 'services', route: '/services' },
        { label: '💎 Transparent Rate Map', id: 'pricing', route: '/pricing' },
        { label: '🛒 3D Store & Asset Vault', id: 'shop', route: '/shop' },
        { label: '📦 All-In-One Bundle Kits', id: 'kits', route: '/kits' },
        { label: '📩 Commission Studio Brief', id: 'contact', route: '/contact' }
      ]
    },
    {
      title: 'Subpages & Client Portals',
      icon: <Box className="w-4 h-4 text-pink-400" />,
      links: [
        { label: '🔧 Custom Studio Wizard', href: 'pages/custom-order.html' },
        { label: '🚀 Client Pilot Portal', href: 'pages/portal.html' },
        { label: '🔥 Limited Drops Vault', href: 'pages/drops.html' },
        { label: '👑 VIP Royalty Rewards Pass', href: 'pages/vip.html' },
        { label: '🛡️ Help Center & KB Docs', href: 'pages/help.html' },
        { label: '🤝 Affiliate Partner Hub', href: 'pages/affiliates.html' },
        { label: '🔒 Privacy Policy', href: 'pages/privacy.html' },
        { label: '📜 Terms of Service', href: 'pages/terms.html' }
      ]
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-[#0F081D] border border-purple-500/40 rounded-3xl p-6 sm:p-8 flex flex-col shadow-[0_25px_60px_rgba(0,0,0,0.9)] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-600/30 border border-purple-500/40 flex items-center justify-center text-purple-300">
              <Network className="w-5 h-5 text-pink-400 animate-pulse" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
                Aura Studio Site Architecture & Sitemap
                <span className="font-mono-code text-[10px] px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  XML 1.0 & SEO
                </span>
              </h3>
              <p className="text-xs text-gray-400">
                Complete indexed hierarchy of all studio services, products, subpages, and API routes.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2.5 rounded-xl hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto space-y-8 pr-2 custom-scrollbar">
          {/* Main Architecture Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {siteArchitecture.map((cat, i) => (
              <div key={i} className="bg-[#140C27] border border-white/10 rounded-2xl p-5 hover:border-purple-500/30 transition-all">
                <h4 className="font-mono-code text-xs font-bold text-purple-300 uppercase tracking-widest flex items-center gap-2 mb-4">
                  {cat.icon}
                  <span>{cat.title}</span>
                </h4>
                <div className="grid grid-cols-1 gap-2">
                  {cat.links.map((link, j) => (
                    <div key={j}>
                      {link.id ? (
                        <button
                          onClick={() => {
                            onNavigateTab(link.id!);
                            onClose();
                          }}
                          className="w-full text-left px-3.5 py-2 rounded-xl bg-white/5 hover:bg-purple-600/20 text-xs text-gray-200 hover:text-white border border-transparent hover:border-purple-500/30 transition-all flex items-center justify-between cursor-pointer"
                        >
                          <span>{link.label}</span>
                          <span className="font-mono-code text-[10px] text-purple-400">{link.hash}</span>
                        </button>
                      ) : (
                        <a
                          href={link.href}
                          className="w-full text-left px-3.5 py-2 rounded-xl bg-white/5 hover:bg-pink-600/20 text-xs text-gray-200 hover:text-white border border-transparent hover:border-pink-500/30 transition-all flex items-center justify-between"
                        >
                          <span>{link.label}</span>
                          <ExternalLink className="w-3 h-3 text-pink-400" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* All Indexed Studio Services Grid */}
          <div className="bg-[#140C27] border border-white/10 rounded-2xl p-5">
            <h4 className="font-mono-code text-xs font-bold text-amber-300 uppercase tracking-widest flex items-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>INDEXED STUDIO SERVICES CATALOG ({AURA_SERVICES.length})</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {AURA_SERVICES.map((srv) => (
                <button
                  key={srv.id}
                  onClick={() => {
                    onNavigateService(srv.slug);
                    onClose();
                  }}
                  className="p-3 rounded-xl bg-white/5 hover:bg-purple-600/25 border border-white/5 hover:border-purple-500/40 text-left transition-all cursor-pointer group"
                >
                  <div className="text-xs font-bold text-white group-hover:text-purple-300 transition-colors flex items-center justify-between">
                    <span>{srv.title}</span>
                    <span className="text-[10px] font-mono-code text-pink-400">{srv.priceRange}</span>
                  </div>
                  <div className="text-[10px] text-gray-400 mt-1 line-clamp-1">
                    {srv.description}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Technical SEO Metadata Specs */}
          <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-500/30 flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-2 text-purple-200">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                100% Validated XML Sitemap with Google Search Console Schema, Canonical Head tags, and OpenGraph social cards.
              </span>
            </div>
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-mono-code text-[11px] font-bold flex items-center gap-1.5 transition-colors"
            >
              <span>View Raw XML</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
