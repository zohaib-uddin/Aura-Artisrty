import React, { useState, useEffect } from 'react';
import { AURA_SERVICES } from '../data/auraData';
import { 
  ChevronDown, Menu, X, 
  Sparkles, Globe, Layout, Shield, Smile, Shirt, Box, 
  Tv, Megaphone, Film, Zap, Video, Share2, BookOpen, 
  Disc, Gamepad2, Flame, Bot, Mic, Smartphone
} from 'lucide-react';

// ─── Logo Image Import ─────────────────────────────────────────────────────────
import logoImg from '../assets/logo.png';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onSelectService?: (slug: string) => void;
  calmMode: boolean;
  onToggleCalmMode: () => void;
  cartCount: number;
  loyaltyPoints?: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onOpenCustomOrder: () => void;
  onOpenNotifications: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onSelectService,
  calmMode,
  onToggleCalmMode,
  cartCount,
  loyaltyPoints = 300,
  onOpenCart,
  onOpenSearch,
  onOpenCustomOrder,
  onOpenNotifications
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  
  // ✅ NEW: Ref for click-outside detection
  const servicesDropdownRef = React.useRef<HTMLDivElement>(null);

  // ✅ NEW: Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (servicesDropdownRef.current && !servicesDropdownRef.current.contains(event.target as Node)) {
        setIsServicesOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Scroll listener
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const iconMap: Record<string, React.ReactNode> = {
    Globe: <Globe className="w-4 h-4 text-purple-400" />,
    Smartphone: <Smartphone className="w-4 h-4 text-blue-400" />,
    Shield: <Shield className="w-4 h-4 text-pink-400" />,
    Smile: <Smile className="w-4 h-4 text-amber-400" />,
    Shirt: <Shirt className="w-4 h-4 text-cyan-400" />,
    Box: <Box className="w-4 h-4 text-violet-400" />,
    Tv: <Tv className="w-4 h-4 text-indigo-400" />,
    Megaphone: <Megaphone className="w-4 h-4 text-orange-400" />,
    Film: <Film className="w-4 h-4 text-blue-400" />,
    Zap: <Zap className="w-4 h-4 text-yellow-400" />,
    Video: <Video className="w-4 h-4 text-fuchsia-400" />,
    Share2: <Share2 className="w-4 h-4 text-rose-400" />,
    Sparkles: <Sparkles className="w-4 h-4 text-purple-300" />,
    BookOpen: <BookOpen className="w-4 h-4 text-teal-400" />,
    Disc: <Disc className="w-4 h-4 text-amber-300" />,
    Gamepad2: <Gamepad2 className="w-4 h-4 text-green-400" />,
    Bot: <Bot className="w-4 h-4 text-indigo-300" />,
    Mic: <Mic className="w-4 h-4 text-emerald-300" />,
    Layout: <Layout className="w-4 h-4 text-emerald-400" />,
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services', hasDropdown: true },
    { id: 'pricing', label: 'Pricing' },
    { id: 'contact', label: 'Contact' },
  ];

  const navbarStyles = `
    @keyframes logo-twinkle {
      0%, 100% { opacity: 1; filter: brightness(1); }
      50% { opacity: 0.7; filter: brightness(0.85); }
    }
    .animate-logo-twinkle {
      animation: logo-twinkle 2.5s ease-in-out infinite;
    }
  `;

  return (
    <>
      <style>{navbarStyles}</style>
      <header className="fixed top-3 inset-x-0 z-50 px-4 sm:px-8 w-full max-w-none transition-all duration-300">
        
        {/* ── Main Navbar Bar ── */}
        <div 
          className={`w-full flex items-center justify-between transition-all duration-300 rounded-2xl sm:rounded-full px-3 sm:px-5 py-2 relative`}
          style={{ minHeight: '52px' }}
        >

          {/* ── LEFT: Logo ── */}
          <div className="flex items-center shrink-0 relative z-10 ml-0 sm:ml-4 md:ml-12 lg:ml-28">
            <button 
              onClick={() => {
                setActiveTab('home');
                setIsMobileMenuOpen(false);
              }} 
              className="flex flex-col items-center group cursor-pointer relative"
              style={{ marginTop: '-40px', marginBottom: '-10px' }}
            >
              <img 
                src={logoImg} 
                alt="Aura Artistry" 
                className="w-16 h-16 sm:w-20 sm:h-20 object-contain group-hover:scale-110 transition-transform duration-300 drop-shadow-[0_0_15px_rgba(168,85,247,0.7)] animate-logo-twinkle"
                draggable={false}
              />
              <span 
                className="text-[8px] sm:text-[9px] font-extrabold text-white tracking-[0.2em] uppercase leading-none group-hover:text-purple-300 transition-colors whitespace-nowrap"
                style={{ marginTop: '-10px' }}
              >
                AURA <span className="text-purple-400">ARTISTRY</span>
              </span>
            </button>
          </div>

          {/* ── CENTER: Navigation Links ── */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#0A0612]/70 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 relative mx-auto shadow-lg">
            {navLinks.map((link) => {
              const isActive = activeTab === link.id;

              if (link.hasDropdown) {
                return (
                  <div key={link.id} className="relative">
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        // ✅ Sirf dropdown toggle karega, page navigate nahi karega
                        setIsServicesOpen(!isServicesOpen);
                      }}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1 transition-all duration-200 cursor-pointer ${
                        isActive || isServicesOpen
                          ? 'text-white bg-purple-600/30 border border-purple-500/40 shadow-[0_0_12px_rgba(168,85,247,0.3)]'
                          : 'text-gray-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {/* Services Dropdown */}
                    {isServicesOpen && (
                      <div 
                        ref={servicesDropdownRef} // ✅ Click-outside detection ke liye ref
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-2 pt-2 w-[680px] z-50 before:absolute before:-top-4 before:left-0 before:right-0 before:h-4"
                      >
                        <div className="aura-glass-floating rounded-2xl p-4 grid grid-cols-2 gap-2 border border-purple-500/30 shadow-[0_20px_50px_rgba(0,0,0,0.9)] max-h-[75vh] overflow-y-auto custom-scrollbar animate-in fade-in slide-in-from-top-2 duration-200">
                          <div className="col-span-2 px-3 py-1.5 border-b border-white/10 flex items-center justify-between mb-1 sticky top-0 bg-[#120A1E]/95 backdrop-blur-md z-10 rounded-t-xl">
                            <span className="font-mono-code text-[10px] tracking-wider text-purple-300 uppercase font-bold flex items-center gap-1.5">
                              <Flame className="w-3.5 h-3.5 text-pink-400" />
                              AURA ARTISTRY SERVICES
                            </span>
                            <span className="text-[10px] text-gray-400 font-mono-code">Select Any Category</span>
                          </div>

                          {AURA_SERVICES.map((srv) => (
                            <div
                              key={srv.id}
                              onClick={() => {
                                if (onSelectService) onSelectService(srv.slug); // ✅ Yahan click karne par hi page change hoga
                                else setActiveTab('services');
                                setIsServicesOpen(false); // Dropdown band karega
                              }}
                              className="group p-2.5 rounded-xl hover:bg-purple-600/20 border border-transparent hover:border-purple-500/30 transition-all duration-200 cursor-pointer flex items-start gap-3"
                            >
                              <div className="w-8 h-8 rounded-lg bg-[#0A0612] border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                                {iconMap[srv.iconName] || <Sparkles className="w-4 h-4 text-purple-400" />}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-xs font-bold text-white group-hover:text-purple-300 truncate">
                                    {srv.title}
                                  </span>
                                </div>
                                <p className="text-[10px] text-gray-400 truncate mt-0.5">
                                  {srv.description}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={link.id}
                  onClick={() => setActiveTab(link.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'text-white bg-purple-600/30 border border-purple-500/40 shadow-[0_0_12px_rgba(168,85,247,0.3)]'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* ── RIGHT: Custom Order Button & Mobile Toggle ── */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onOpenCustomOrder}
              className="hidden md:flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-bold text-white cursor-pointer transition-all duration-300 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 border border-purple-400/30 shadow-[0_0_15px_rgba(168,85,247,0.4)] hover:shadow-[0_0_25px_rgba(236,72,153,0.5)] hover:scale-105 active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Custom Order</span>
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-full text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Toggle Mobile Menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* ── Mobile Drawer ── */}
        {isMobileMenuOpen && (
          <div className="lg:hidden fixed inset-x-0 top-[60px] z-40 bg-[#050008]/98 backdrop-blur-2xl p-4 sm:p-6 flex flex-col justify-between animate-in fade-in duration-200 border-t border-purple-500/20 overflow-y-auto max-h-[calc(100dvh-4.5rem)] custom-scrollbar shadow-2xl">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => {
                const isActive = activeTab === link.id;

                if (link.hasDropdown) {
                  return (
                    <div key={link.id} className="flex flex-col">
                      <button
                        onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl font-bold text-base flex items-center justify-between transition-colors ${
                          isActive || isMobileServicesOpen
                            ? 'bg-purple-600/30 text-white border border-purple-500/40'
                            : 'text-gray-200 hover:bg-white/5'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span>{link.label}</span>
                          <span className="text-[10px] font-mono-code text-purple-300 bg-purple-950/60 px-2 py-0.5 rounded-full border border-purple-500/30">
                            {AURA_SERVICES.length}
                          </span>
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-purple-400 transition-transform duration-200 ${
                            isMobileServicesOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isMobileServicesOpen && (
                        <div className="mt-2 ml-1 pl-2 border-l-2 border-purple-500/30 grid grid-cols-1 gap-1.5 py-1">
                          {AURA_SERVICES.map((srv) => (
                            <div
                              key={srv.id}
                              onClick={() => {
                                if (onSelectService) onSelectService(srv.slug);
                                else setActiveTab('services');
                                setIsMobileMenuOpen(false);
                                setIsMobileServicesOpen(false);
                              }}
                              className="p-2 rounded-xl bg-purple-950/20 hover:bg-purple-600/20 border border-white/5 hover:border-purple-500/30 flex items-center gap-2.5 cursor-pointer active:scale-98 transition-all"
                            >
                              <div className="w-7 h-7 rounded-lg bg-[#0A0612] border border-white/10 flex items-center justify-center shrink-0">
                                {iconMap[srv.iconName] || <Sparkles className="w-3.5 h-3.5 text-purple-400" />}
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="text-xs font-bold text-white truncate">{srv.title}</div>
                                <div className="text-[10px] text-gray-400 truncate">{srv.description}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <button
                    key={link.id}
                    onClick={() => {
                      setActiveTab(link.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`text-left px-3.5 py-2.5 rounded-xl font-bold text-base flex items-center justify-between transition-colors ${
                      isActive
                        ? 'bg-purple-600/30 text-white border border-purple-500/40'
                        : 'text-gray-200 hover:bg-white/5'
                    }`}
                  >
                    <span>{link.label}</span>
                  </button>
                );
              })}

              <button
                onClick={() => {
                  onOpenCustomOrder();
                  setIsMobileMenuOpen(false);
                }}
                className="mt-2 w-full py-3 px-4 rounded-xl font-bold text-sm text-center text-white bg-gradient-to-r from-purple-600 to-pink-600 border border-purple-400/30 shadow-lg active:scale-98 transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Start Custom Project</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};