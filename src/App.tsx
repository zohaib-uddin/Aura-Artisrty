/* introduced by prompt six */
/* introduced by prompt nine */
import React, { useState, useEffect, useCallback } from 'react';
import { BackgroundEngine } from './components/BackgroundEngine';
import { CustomCursor } from './components/CustomCursor';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ExpertsSection } from './components/ExpertsSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectStatsBanner } from './components/ProjectStatsBanner';
import { PortfolioSection } from './components/PortfolioSection';
import { ClientsSection } from './components/ClientsSection';
import { ContactComboSection } from './components/ContactComboSection';
import { PolaroidsSection } from './components/PolaroidsSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ComicReaderSection } from './components/ComicReaderSection';
import { GallerySection } from './components/GallerySection';
import { SpotlightCarousel } from './components/SpotlightCarousel';
import { ConfiguratorSection } from './components/ConfiguratorSection';
import { ShopSection } from './components/ShopSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { CTASection } from './components/CTASection';
import { AboutView } from './components/AboutView';
import { PricingView } from './components/PricingView';
import { ContactView } from './components/ContactView';
import { ServiceView } from './components/ServiceView';
import { TierComparisonModal } from './components/TierComparisonModal';
import { Footer } from './components/Footer';

import { CookieBar } from './components/CookieBar';
import { DiscountPopup } from './components/DiscountPopup';
import { ChatShell } from './components/ChatShell';
import { SearchModal } from './components/SearchModal';
import { CustomOrderModal } from './components/CustomOrderModal';
import { ShowreelModal } from './components/ShowreelModal';
import { NotificationsDrawer } from './components/NotificationsDrawer';
import { CartDrawer } from './components/CartDrawer';
import { ToastContainer } from './components/ToastContainer';
import { ShopView } from './components/ShopView';
import { KitsView } from './components/KitsView';
import { SEOHead } from './components/SEOHead';
import { SitemapModal } from './components/SitemapModal';
import { PrivacyPolicy } from './components/PrivacyPolicy';
import { TermsOfService } from './components/TermsOfService';
import { VideoShowcaseSection } from './components/VideoShowcaseSection';

import { AuraPreferences, CartItem, GalleryItem, ShopItem, KitItem, ToastMessage } from './types';

// Declare global window debug object for AURA
declare global {
  interface Window {
    AURA?: any;
  }
}



// Clean URL Route Extractor (No Hashtags)
function getRouteFromPath(): { tab: string; slug: string } {
  if (typeof window === 'undefined') return { tab: 'home', slug: 'web-design' };

  try {
    const rawPath = window.location.pathname.toLowerCase().trim();
    // Normalize path by stripping trailing slash
    const pathname = rawPath.length > 1 && rawPath.endsWith('/') ? rawPath.slice(0, -1) : rawPath;
    const hash = window.location.hash.toLowerCase().trim();

    // Check if user has navigated during session
    const hasNavigatedInSession = typeof sessionStorage !== 'undefined' && sessionStorage.getItem('aura_navigated') === 'true';

    // If pathname is stale emote-banner on cold launch without user navigation, force default to home
    if (pathname.includes('emote-banner') && !hasNavigatedInSession) {
      if (typeof window !== 'undefined' && window.history) {
        try { window.history.replaceState({ tab: 'home', slug: 'web-design' }, '', '/'); } catch (e) {}
      }
      return { tab: 'home', slug: 'web-design' };
    }

    // Direct clean route match on refresh or direct URL access
    if (pathname === '/about') return { tab: 'about', slug: 'web-design' };
    if (pathname === '/pricing') return { tab: 'pricing', slug: 'web-design' };
    if (pathname === '/shop') return { tab: 'shop', slug: 'web-design' };
    if (pathname === '/kits' || pathname === '/3dkits') return { tab: 'kits', slug: 'web-design' };
    if (pathname === '/contact') return { tab: 'contact', slug: 'web-design' };
    if (pathname === '/services' || pathname === '/service') return { tab: 'services', slug: 'web-design' };
    if (pathname === '/privacy') return { tab: 'privacy', slug: 'web-design' };
if (pathname === '/terms') return { tab: 'terms', slug: 'web-design' };

    if (pathname.startsWith('/services/') || pathname.startsWith('/service/')) {
      const parts = pathname.split('/').filter(Boolean);
      const slug = parts[1] || 'web-design';
      return { tab: 'services', slug };
    }

    // Hash fallback for legacy links
    if (hash) {
      if (hash.startsWith('#services/') || hash.startsWith('#service/')) {
        const parts = hash.split('/');
        const slug = parts[1]?.split('?')[0] || 'web-design';
        return { tab: 'services', slug };
      } else if (hash.includes('slug=')) {
        const slug = hash.split('slug=')[1]?.split('&')[0] || 'web-design';
        return { tab: 'services', slug };
      } else if (hash.startsWith('#')) {
        const cleanHashRoute = hash.replace('#', '');
        if (['about', 'services', 'pricing', 'shop', 'kits', 'contact', 'privacy', 'terms'].includes(cleanHashRoute)) {
          return { tab: cleanHashRoute, slug: 'web-design' };
        }
      }
    }
  } catch (err) {
    console.warn('Error reading route path:', err);
  }

  // Default initial page on launch is HOME (/)
  return { tab: 'home', slug: 'web-design' };
}

export function App() {
  const [loading, setLoading] = useState(true);
  
  // Initial activeTab & serviceSlug state
  const initialRoute = getRouteFromPath();
  const [activeTab, setActiveTabState] = useState<string>(initialRoute.tab);
  const [currentServiceSlug, setCurrentServiceSlugState] = useState<string>(initialRoute.slug);

  // Master Navigation Handler: Updates route URL cleanly without '#' and SCROLLS TO TOP
  const navigateTo = useCallback((tab: string, slug?: string) => {
    const targetTab = tab === 'service' ? 'services' : (tab === '3dkits' ? 'kits' : tab);
    const targetSlug = slug || (targetTab === 'services' ? (currentServiceSlug || 'web-design') : 'web-design');

    if (typeof sessionStorage !== 'undefined') {
      try { sessionStorage.setItem('aura_navigated', 'true'); } catch (e) {}
    }

    let newPath = '/';
    if (targetTab === 'services') {
      newPath = targetSlug ? `/services/${targetSlug}` : '/services';
} else if (['about', 'pricing', 'shop', 'kits', 'contact', 'privacy', 'terms'].includes(targetTab)) {      newPath = `/${targetTab}`;
    } else {
      newPath = '/';
    }

    if (typeof window !== 'undefined') {
      try {
        if (window.location.pathname !== newPath || window.location.hash !== '') {
          window.history.pushState({ tab: targetTab, slug: targetSlug }, '', newPath);
        }
      } catch (e) {
        console.warn('pushState error ignored:', e);
      }
      // Scroll to top immediately on navigation
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }

    setActiveTabState(targetTab);
    if (slug || targetTab === 'services') {
      setCurrentServiceSlugState(targetSlug);
    }
  }, [currentServiceSlug]);

  const setActiveTab = useCallback((tab: string) => {
    navigateTo(tab);
  }, [navigateTo]);

  const handleSelectService = useCallback((slug: string) => {
    navigateTo('services', slug);
  }, [navigateTo]);

  // Clean legacy hash URLs if present on initial mount inside useEffect
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const route = getRouteFromPath();
      let targetPath = '/';
      if (route.tab === 'services') targetPath = `/services/${route.slug}`;
      else if (route.tab !== 'home') targetPath = `/${route.tab}`;

      try {
        window.history.replaceState({ tab: route.tab, slug: route.slug }, '', targetPath);
      } catch (e) {
        console.warn('replaceState error ignored:', e);
      }
    }
  }, []);

  // Location Sync Listener for Back/Forward Browser Buttons
  useEffect(() => {
    const handlePopState = (e?: any) => {
      const route = getRouteFromPath();
      if (e?.detail?.slug) {
        route.tab = 'services';
        route.slug = e.detail.slug;
      }
      setActiveTabState(route.tab);
      setCurrentServiceSlugState(route.slug);
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('auraSlugChange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('auraSlugChange', handlePopState);
    };
  }, []);

  // Automatic Scroll to Top when tab or service slug changes
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [activeTab, currentServiceSlug]);

  // Load versioned auraPrefs from localStorage with try/catch guard
  const [prefs, setPrefs] = useState<AuraPreferences>(() => {
    try {
      const saved = localStorage.getItem('auraPrefs_v1');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('LocalStorage disabled or error:', e);
    }
    return {
      calmMode: false,
      reducedMotion: false,
      soundEnabled: true,
      karmaVotes: {},
      likedGalleryItems: {},
      cart: [],
      cookieConsent: null,
      hasSeenDiscount: false,
      loyaltyPoints: 300
    };
  });

  // Save auraPrefs when updated
  useEffect(() => {
    try {
      localStorage.setItem('auraPrefs_v1', JSON.stringify(prefs));
    } catch (e) {
      console.warn('LocalStorage save failed:', e);
    }
  }, [prefs]);

  // Modals & Floating Shells state
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isCustomOrderOpen, setIsCustomOrderOpen] = useState(false);
  const [isShowreelOpen, setIsShowreelOpen] = useState(false);
  const [isDiscountOpen, setIsDiscountOpen] = useState(false);
  const [isTierModalOpen, setIsTierModalOpen] = useState(false);
  const [isSitemapOpen, setIsSitemapOpen] = useState(false);
  const [customOrderInitial, setCustomOrderInitial] = useState<{ summary?: string; price?: number }>({});

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (type: 'success' | 'info' | 'warning' | 'error', title: string, message: string) => {
    const newToast: ToastMessage = {
      id: Date.now().toString(),
      type,
      title,
      message
    };
    setToasts((prev) => [...prev, newToast]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
    }, 4000);
  };

  // Keyboard shortcut listener ⌘K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Discount Popup trigger after 8s once per session
  useEffect(() => {
    if (prefs.hasSeenDiscount) return;
    const timer = setTimeout(() => {
      setIsDiscountOpen(true);
      setPrefs((prev) => ({ ...prev, hasSeenDiscount: true }));
    }, 8000);
    return () => clearTimeout(timer);
  }, [prefs.hasSeenDiscount]);

  // Expose window.AURA debug object
  useEffect(() => {
    window.AURA = {
      version: '1.0.0',
      prefs,
      toggleCalmMode: () => setPrefs((p) => ({ ...p, calmMode: !p.calmMode })),
      addToast,
      setTab: (tab: string) => setActiveTab(tab)
    };
  }, [prefs]);

  // Action handlers
  const handleToggleCalmMode = () => {
    setPrefs((prev) => ({ ...prev, calmMode: !prev.calmMode }));
    addToast('info', 'Theme Preference Updated', !prefs.calmMode ? 'Calm Mode enabled (reduced FX)' : 'Full FX enabled');
  };

  const handleToggleLikeGallery = (itemId: string) => {
    setPrefs((prev) => {
      const isLiked = !!prev.likedGalleryItems[itemId];
      const updated = { ...prev.likedGalleryItems, [itemId]: !isLiked };
      addToast('success', !isLiked ? 'Artwork Favorited' : 'Removed Favorite', !isLiked ? 'Saved to your aura favorites!' : 'Item removed');
      return { ...prev, likedGalleryItems: updated };
    });
  };

  const handleToggleUpvoteTestimonial = (testimonialId: string) => {
    setPrefs((prev) => {
      const isUpvoted = !!prev.karmaVotes[testimonialId];
      const updated = { ...prev.karmaVotes, [testimonialId]: !isUpvoted };
      addToast('info', !isUpvoted ? 'Upvote Recorded' : 'Upvote Removed', !isUpvoted ? '+1 Karma added to author' : 'Upvote cancelled');
      return { ...prev, karmaVotes: updated };
    });
  };

  const handleAddToCart = (item: ShopItem) => {
    setPrefs((prev) => {
      const existing = prev.cart.find((c) => c.shopItemId === item.id);
      let updatedCart: CartItem[];
      if (existing) {
        updatedCart = prev.cart.map((c) =>
          c.shopItemId === item.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      } else {
        updatedCart = [
          ...prev.cart,
          {
            id: Date.now().toString(),
            shopItemId: item.id,
            title: item.title,
            price: item.price,
            quantity: 1,
            category: item.category,
            imageUrl: item.imageUrl
          }
        ];
      }
      addToast('success', 'Asset Added to Cart', `${item.title} added!`);
      return { ...prev, cart: updatedCart };
    });
  };

  const handleRemoveFromCart = (cartId: string) => {
    setPrefs((prev) => ({
      ...prev,
      cart: prev.cart.filter((c) => c.id !== cartId)
    }));
    addToast('info', 'Item Removed', 'Cart updated');
  };

  // Prompt 10 States
  const [compareList, setCompareList] = useState<ShopItem[]>(() => {
    try {
      const saved = localStorage.getItem('auraCompareList_v1');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [kitBox, setKitBox] = useState<KitItem[]>(() => {
    try {
      const saved = localStorage.getItem('auraKitBox_v1');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [recentlyViewed, setRecentlyViewed] = useState<ShopItem[]>(() => {
    try {
      const saved = localStorage.getItem('auraRecentlyViewed_v1');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Save Compare, KitBox, RecentlyViewed
  useEffect(() => {
    try {
      localStorage.setItem('auraCompareList_v1', JSON.stringify(compareList));
    } catch (e) {}
  }, [compareList]);

  useEffect(() => {
    try {
      localStorage.setItem('auraKitBox_v1', JSON.stringify(kitBox));
    } catch (e) {}
  }, [kitBox]);

  useEffect(() => {
    try {
      localStorage.setItem('auraRecentlyViewed_v1', JSON.stringify(recentlyViewed));
    } catch (e) {}
  }, [recentlyViewed]);

  const handleToggleCompare = (item: ShopItem) => {
    setCompareList((prev) => {
      const exists = prev.some((c) => c.id === item.id);
      if (exists) {
        addToast('info', 'Removed from Compare', `${item.title} removed.`);
        return prev.filter((c) => c.id !== item.id);
      }
      if (prev.length >= 3) {
        addToast('warning', 'Compare Limit Reached', 'Maximum 3 items allowed in compare tray.');
        return prev;
      }
      addToast('success', 'Added to Compare Tray', `${item.title} pinned!`);
      return [...prev, item];
    });
  };

  const handleToggleKitItem = (item: KitItem) => {
    setKitBox((prev) => {
      const exists = prev.some((i) => i.id === item.id);
      if (exists) {
        addToast('info', 'Removed from Kit', `${item.title} removed from box.`);
        return prev.filter((i) => i.id !== item.id);
      }
      addToast('success', 'Flying into 3D Kit Box!', `${item.title} added to kit.`);
      return [...prev, item];
    });
  };

  const handleAddRecentlyViewed = (item: ShopItem) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((r) => r.id !== item.id);
      return [item, ...filtered].slice(0, 10);
    });
  };

  const handleUpdateCartQuantity = (cartId: string, newQty: number) => {
    setPrefs((prev) => ({
      ...prev,
      cart: prev.cart.map((c) => (c.id === cartId ? { ...c, quantity: newQty } : c))
    }));
  };

  const handleConfirmCheckout = (order: any) => {
    const pointsEarned = order.loyaltyEarned || order.total || 0;
    setPrefs((prev) => ({
      ...prev,
      cart: [],
      loyaltyPoints: (prev.loyaltyPoints || 300) + pointsEarned
    }));
    addToast('success', 'Order Complete!', `Order processed! +${pointsEarned} Loyalty Points added to your account.`);
  };

  const handleCustomOrderSubmit = (details: any) => {
    setIsCustomOrderOpen(false);
    addToast('success', 'Project Quote Submitted!', `Thank you ${details.name}. A Studio Art Director will reach out shortly.`);
  };

  return (
    <div className="relative min-h-screen bg-[#050008] text-white selection:bg-purple-600/40 selection:text-purple-200">
      {/* Dynamic SEO Head Manager */}
      <SEOHead activeTab={activeTab} serviceSlug={currentServiceSlug} />

      {/* 1. Preloader */}
      {loading && <Preloader onComplete={() => setLoading(false)} />}

      {/* 2. Fixed Background Engine */}
      <BackgroundEngine calmMode={prefs.calmMode} />

      {/* 3. Custom Cursor */}
      <CustomCursor calmMode={prefs.calmMode} />

      {/* 5. Floating Glass Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onSelectService={handleSelectService}
        calmMode={prefs.calmMode}
        onToggleCalmMode={handleToggleCalmMode}
        cartCount={prefs.cart.reduce((acc, c) => acc + c.quantity, 0)}
        loyaltyPoints={prefs.loyaltyPoints || 300}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenCustomOrder={() => {
          setCustomOrderInitial({});
          setIsCustomOrderOpen(true);
        }}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
      />

      {/* Main Page Content */}
      <main className="relative z-10 pt-4">
        {/* Home Page Sections */}
        {activeTab === 'home' && (
          <>
            <HeroSection
              onStartProject={() => setIsCustomOrderOpen(true)}
              onOpenShowreel={() => setIsShowreelOpen(true)}
              onScrollToServices={() => {
                const el = document.getElementById('services-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            />

            <ExpertsSection
              onNavigateToAbout={() => setActiveTab('about')}
            />

            <ServicesSection
              onSelectService={handleSelectService}
              onCustomOrder={(summary) => {
                setCustomOrderInitial({ summary });
                setIsCustomOrderOpen(true);
              }}
            />

            <VideoShowcaseSection/>

            <ProjectStatsBanner />

            <PortfolioSection />

            <TestimonialsSection />

            <ClientsSection />

            <ContactComboSection
              onCustomOrderSubmit={(summary) => {
                setCustomOrderInitial({ summary });
                addToast('success', 'Custom Combo Quote Received', 'Our creative team will contact you shortly!');
              }}
            />
          </>
        )}

        {/* About Page View */}
        {activeTab === 'about' && (
          <AboutView
            onStartCustomProject={() => setIsCustomOrderOpen(true)}
            onOpenDiscord={() => {
              addToast('info', 'Discord Guild Link', 'Redirecting to Aura Artistry Discord Guild...');
            }}
            karmaVotes={prefs.karmaVotes}
            onToggleUpvoteValue={handleToggleUpvoteTestimonial}
            calmMode={prefs.calmMode}
          />
        )}

        {/* Pricing Page View */}
        {activeTab === 'pricing' && (
          <PricingView
            onStartCustomProject={(prefillBrief?: string) => {
              if (prefillBrief) {
                setCustomOrderInitial({ summary: prefillBrief });
              }
              setIsCustomOrderOpen(true);
            }}
            onAddToCart={(item) => {
              handleAddToCart({
                id: item.id,
                title: item.name,
                category: 'Rate Map Service',
                price: item.price,
                rating: 5.0,
                reviewsCount: 42,
                imageUrl: item.image || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80',
                tags: ['Rate Map', 'Custom Order'],
                specs: ['100% Commercial IP', '60 FPS Engine']
              });
            }}
            addToast={(type, title, message) => addToast(type === 'purple' ? 'info' : type, title, message || '')}
            calmMode={prefs.calmMode}
          />
        )}

        {/* Service System Page View */}
        {(activeTab === 'service' || activeTab === 'services') && (
          <ServiceView
            initialSlug={currentServiceSlug}
            onNavigateTab={(tab) => setActiveTab(tab)}
            onPrefillContact={(text) => {
              setCustomOrderInitial({ summary: text });
            }}
            addToast={(type, title, message) => addToast(type === 'purple' ? 'info' : type, title, message || '')}
            calmMode={prefs.calmMode}
            onOpenTierModal={() => setIsTierModalOpen(true)}
          />
        )}

      {/* Contact Page View */}
{activeTab === 'contact' && (
  <ContactView
    prefillService={customOrderInitial?.summary}
    addToast={(type, title, message) => addToast(type === 'purple' ? 'info' : type, title, message || '')}
    calmMode={prefs.calmMode}
  />
)}

{/* ✅ Privacy Policy Page View */}
{activeTab === 'privacy' && (
  <PrivacyPolicy onBack={() => setActiveTab('home')} />
)}

{/* ✅ Terms of Service Page View */}
{activeTab === 'terms' && (
  <TermsOfService onBack={() => setActiveTab('home')} />
)}

        

        {/* Royalty-Free 3D Shop View */}
        {activeTab === 'shop' && (
          <ShopView
            onAddToCart={handleAddToCart}
            compareList={compareList}
            onToggleCompare={handleToggleCompare}
            onClearCompare={() => setCompareList([])}
            recentlyViewed={recentlyViewed}
            onAddRecentlyViewed={handleAddRecentlyViewed}
            onClearRecentlyViewed={() => setRecentlyViewed([])}
            addToast={addToast}
            calmMode={prefs.calmMode}
          />
        )}

        {/* Interactive 3D Bundle Kits View */}
        {activeTab === 'kits' && (
          <KitsView
            kitBox={kitBox}
            onToggleKitItem={handleToggleKitItem}
            onClearKitBox={() => setKitBox([])}
            onConfirmBundleCheckout={handleConfirmCheckout}
            addToast={addToast}
            calmMode={prefs.calmMode}
          />
        )}

        {/* Other Tab Fallback Views */}
        {activeTab !== 'home' && activeTab !== 'about' && activeTab !== 'pricing' && activeTab !== 'contact' && activeTab !== 'service' && activeTab !== 'services' && activeTab !== 'shop' && activeTab !== 'kits' && activeTab !== 'privacy' && activeTab !== 'terms' && (
          <div className="py-32 px-4 text-center max-w-3xl mx-auto min-h-[60vh] flex flex-col items-center justify-center">
            <span className="font-mono-code text-xs text-purple-400 font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 mb-4">
              AURA ARTISTRY • {activeTab.toUpperCase()}
            </span>
            <h2 className="text-4xl font-extrabold text-white mb-4 capitalize">
              {activeTab} Module
            </h2>
            <p className="text-gray-400 text-sm mb-8">
              Explore our full studio services, shop assets, and custom 3D configurator on the home view.
            </p>
            <button
              onClick={() => setActiveTab('home')}
              className="aura-btn-primary px-6 py-3 rounded-full text-xs font-bold text-white shadow-xl"
            >
              Return to Home
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={(tab) => setActiveTab(tab)}
        onSubscribeNewsletter={(email) => {
          addToast('success', 'Subscribed to VIP Drops!', `Welcome ${email}. Promo code SAVE5 activated.`);
        }}
        onOpenSitemap={() => setIsSitemapOpen(true)}
      />

      {/* Interactive Sitemap Architecture Modal */}
      <SitemapModal
        isOpen={isSitemapOpen}
        onClose={() => setIsSitemapOpen(false)}
        onNavigateTab={(tab) => setActiveTab(tab)}
        onNavigateService={(slug) => {
          handleSelectService(slug);
        }}
      />

      {/* Cookie Bar */}
      {prefs.cookieConsent === null && (
        <CookieBar
          onAcceptAll={() => {
            setPrefs((prev) => ({ ...prev, cookieConsent: 'all' }));
            addToast('success', 'Preferences Saved', 'All spatial analytics accepted.');
          }}
          onEssentialOnly={() => {
            setPrefs((prev) => ({ ...prev, cookieConsent: 'essential' }));
            addToast('info', 'Preferences Saved', 'Essential cookies active.');
          }}
        />
      )}

      {/* Discount Popup */}
      {isDiscountOpen && (
        <DiscountPopup
          onClose={() => setIsDiscountOpen(false)}
          onCopyCode={(code) => {
            addToast('success', 'Promo Code Copied!', `Code ${code} copied to clipboard.`);
            setIsDiscountOpen(false);
          }}
        />
      )}

      {/* Chat Launcher Shell */}
      <ChatShell
        onNavigateTab={(tab) => setActiveTab(tab)}
        onPrefillContact={(text) => {
          setCustomOrderInitial({ summary: text });
        }}
        addToast={(type, title, message) => addToast(type === 'purple' ? 'info' : type, title, message || '')}
      />

      {/* Modals & Drawers */}
      {isSearchOpen && (
        <SearchModal
          onClose={() => setIsSearchOpen(false)}
          onSelectResult={(title) => {
            addToast('info', 'Selected Result', title);
          }}
        />
      )}

      {isCustomOrderOpen && (
        <CustomOrderModal
          initialSummary={customOrderInitial.summary}
          initialPrice={customOrderInitial.price}
          onClose={() => setIsCustomOrderOpen(false)}
          onSubmit={handleCustomOrderSubmit}
        />
      )}

      {isShowreelOpen && <ShowreelModal onClose={() => setIsShowreelOpen(false)} />}

      {isNotificationsOpen && <NotificationsDrawer onClose={() => setIsNotificationsOpen(false)} />}

      {isTierModalOpen && (
        <TierComparisonModal
          onClose={() => setIsTierModalOpen(false)}
          onSelectTier={(tierName, price) => {
            setCustomOrderInitial({ summary: `Selected Tier: ${tierName} ($${price} USD)` });
            setActiveTab('contact');
          }}
        />
      )}

      {isCartOpen && (
        <CartDrawer
          cart={prefs.cart}
          onRemoveItem={handleRemoveFromCart}
          onCheckout={() => {
            setIsCartOpen(false);
            addToast('success', 'Checkout Complete!', 'Asset download links sent to your email.');
            setPrefs((p) => ({ ...p, cart: [] }));
          }}
          onClose={() => setIsCartOpen(false)}
        />
      )}

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))} />
    </div>
  );
}

export default App;
