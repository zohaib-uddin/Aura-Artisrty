import React, { useState, useEffect, useRef, useMemo } from 'react';
import * as THREE from 'three';
import {
  RATE_MENU,
  FAQ_ITEMS
} from '../data/auraData';
import {
  RateCategory,
} from '../types';
import {
Sparkles, DollarSign, Shield, Award, Plus, Search, X,
CheckCircle2, Flame, Star, ArrowRight,
Calculator, Layers, Radio, Zap, ExternalLink,
BookOpen, Globe, Smartphone, Bot, Palette, Gamepad2,
Mic, Film, Music, PenTool, Monitor,
Smile, Shirt, TrendingUp, Video, Share2
} from 'lucide-react';

import { SERVICE_PRICING, getServicePricing } from '../data/serviceTiers';


// ─── Orbit Images ──────────────────────────────────────────────────────────────
import orbitImg1 from '../assets/characters/cyber-samurai.png';
import orbitImg2 from '../assets/characters/chibi-ninja.png';
import orbitImg3 from '../assets/characters/mythic-valkyrie.png';
import orbitImg4 from '../assets/characters/wizard-sorcerer.png';
import orbitImg5 from '../assets/characters/flame-demon.png';
import orbitImg6 from '../assets/characters/pixel-knight.png';

const ORBIT_IMAGES = [orbitImg1, orbitImg2, orbitImg3, orbitImg4];

// ─── Google Sheets API Endpoint ────────────────────────────────────────────────
// ⚠️ REPLACE with your actual Google Apps Script Web App URL
const COMMISSION_API_URL = 'https://script.google.com/macros/s/AKfycbw55UX_xkj4-IojjyBrh91JUP9LnwMk2b3l25w68JsK9YWqPJJ4AZcikY8L4-lFKsZjJg/exec';

// ─── Props ────────────────────────────────────────────────────────────────────
interface PricingViewProps {
  onStartCustomProject: (prefillBrief?: string) => void;
  onAddToCart: (item: { id: string; name: string; price: number; image?: string }) => void;
  addToast: (type: 'success' | 'info' | 'purple', title: string, message?: string) => void;
  calmMode: boolean;
}



// ─── Service Voyage Packages Data ──────────────────────────────────────────────
interface FeatureItem { text: string; included: boolean; }
interface TierData { name: string; price: number; color: string; isPopular?: boolean; features: FeatureItem[]; }
interface VoyagePackage { id: string; title: string; icon: React.ReactNode; tiers: TierData[]; }



// ─── Silver/Glass/Diamond = Basic/Classic/Premium (single source) ──────────────
const ALL_SERVICE_TIERS = SERVICE_PRICING.map(s => ({
  id: s.slug,
  title: s.title,
  badge: s.badge,
  silver: `$${s.tiers[0].price.toLocaleString()}${s.tiers[0].priceNote ? ' ' + s.tiers[0].priceNote : ''}`,
  glass: `$${s.tiers[1].price.toLocaleString()}${s.tiers[1].priceNote ? ' ' + s.tiers[1].priceNote : ''}`,
  diamond: `$${s.tiers[2].price.toLocaleString()}${s.tiers[2].priceNote ? ' ' + s.tiers[2].priceNote : ''}`,
  desc: s.desc,
}));

// ─── Voyage Packages (Basic/Classic/Premium) from same source ─────────────────
const iconFor: Record<string, React.ReactNode> = {
  'web-design': <Globe className="w-5 h-5" />, 'app-development': <Smartphone className="w-5 h-5" />,
  'logo-mascot': <Palette className="w-5 h-5" />, 'emote-banner': <Smile className="w-5 h-5" />,
  'tattoo-clothing': <Shirt className="w-5 h-5" />, 'nft': <Sparkles className="w-5 h-5" />,
  'stream-overlays': <Film className="w-5 h-5" />, 'digital-marketing': <TrendingUp className="w-5 h-5" />,
  'video-animation': <Film className="w-5 h-5" />, 'seo-optimization': <Globe className="w-5 h-5" />,
  'content-creation': <Video className="w-5 h-5" />, 'social-branding': <Share2 className="w-5 h-5" />,
  'furry-art': <PenTool className="w-5 h-5" />, 'comic-books': <BookOpen className="w-5 h-5" />,
  'e-books': <BookOpen className="w-5 h-5" />, 'indie-game': <Gamepad2 className="w-5 h-5" />,
  'discord-bot': <Bot className="w-5 h-5" />, 'ai-saas': <Bot className="w-5 h-5" />,
  'ai-voice-agent': <Mic className="w-5 h-5" />, 'game-dev': <Gamepad2 className="w-5 h-5" />,
};

// ─── MOST POPULAR Logic: High-priced services → Premium, Low-priced → Classic ──
// Threshold: agar Basic tier >= $500 hai to high-priced (Premium gets badge), else low-priced (Classic gets badge)
const HIGH_PRICE_THRESHOLD = 500;

const SERVICE_VOYAGE_PACKAGES = SERVICE_PRICING.map(s => {
  const isHighPriced = s.tiers[0].price >= HIGH_PRICE_THRESHOLD;
  return {
    id: 'vp-' + s.slug,
    title: s.title,
    icon: iconFor[s.slug] || <Sparkles className="w-5 h-5" />,
    tiers: [
      { name: 'Basic', price: s.tiers[0].price, color: 'slate', features: s.tiers[0].features },
      { 
        name: 'Classic', 
        price: s.tiers[1].price, 
        color: 'purple', 
        isPopular: !isHighPriced,  // ✅ Low-priced services pe Classic ko MOST POPULAR
        features: s.tiers[1].features 
      },
      { 
        name: 'Premium', 
        price: s.tiers[2].price, 
        color: 'amber', 
        isPopular: isHighPriced,   // ✅ High-priced services pe Premium ko MOST POPULAR
        features: s.tiers[2].features 
      },
    ],
  };
});



// ─── Tier Color Helper ─────────────────────────────────────────────────────────
const getTierColors = (color: string, isPopular?: boolean) => {
  if (isPopular) return {
    border: 'border-amber-500/60', bg: 'bg-gradient-to-b from-amber-950/30 to-purple-950/30',
    shadow: 'shadow-[0_0_40px_rgba(245,158,11,0.25)] lg:-translate-y-3',
    btn: 'bg-amber-500 hover:bg-amber-400 text-black shadow-[0_0_20px_rgba(245,158,11,0.4)]',
    price: 'text-amber-300', label: 'text-amber-300', ribbon: true,
  };
  if (color === 'purple') return {
    border: 'border-purple-500/30', bg: '', shadow: '',
    btn: 'bg-purple-600/30 hover:bg-purple-600/50 text-purple-200 border border-purple-500/40',
    price: 'text-purple-300', label: 'text-purple-300', ribbon: false,
  };
  return {
    border: 'border-white/10', bg: '', shadow: '',
    btn: 'bg-white/10 hover:bg-white/20 text-white border border-white/20',
    price: 'text-white', label: 'text-slate-400', ribbon: false,
  };
};

// ════════════════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ════════════════════════════════════════════════════════════════════════════════
export const PricingView: React.FC<PricingViewProps> = ({
  onStartCustomProject, onAddToCart, addToast, calmMode
}) => {
  const coinCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [decodedSub, setDecodedSub] = useState('Honest & Transparent Pricing for Creators & Studios');
  const targetSub = 'Honest & Transparent Pricing for Creators & Studios';
  const glyphs = '0123456789ABCDEF#$@%&*';
  const [selectedCategory, setSelectedCategory] = useState<RateCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>('faq-1');
  const [estimatorCategory, setEstimatorCategory] = useState('eBook & Comic Books');
  const [estimatorPageCount, setEstimatorPageCount] = useState(10);
  const [estimatorCharacterCount, setEstimatorCharacterCount] = useState(2);
  const [estimatorComplexity, setEstimatorComplexity] = useState(1.0);
  const [estimatorSpeed, setEstimatorSpeed] = useState(1.0);

  // ─── Commission Modal State ──────────────────────────────────────────────────
  const [isCommissionModalOpen, setIsCommissionModalOpen] = useState(false);
  const [commissionService, setCommissionService] = useState('');
  const [commissionPlan, setCommissionPlan] = useState('');
  const [commissionPrice, setCommissionPrice] = useState('');
  const [commissionForm, setCommissionForm] = useState({
    name: '', email: '', phone: '', discord: '', instagram: '', facebook: '', brief: ''
  });
  const [isSubmittingCommission, setIsSubmittingCommission] = useState(false);
  const [commissionSubmitted, setCommissionSubmitted] = useState(false);

  const openCommissionModal = (service: string, plan?: string, price?: string) => {
    setCommissionService(service);
    setCommissionPlan(plan || '');
    setCommissionPrice(price || '');
    setCommissionForm({ name: '', email: '', phone: '', discord: '', instagram: '', facebook: '', brief: '' });
    setCommissionSubmitted(false);
    setIsCommissionModalOpen(true);
  };

const handleCommissionSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  // Basic validation
  if (!commissionForm.name.trim() || !commissionForm.email.trim() || !commissionForm.phone.trim() || 
      !commissionForm.discord.trim() || !commissionForm.instagram.trim() || !commissionForm.facebook.trim() || 
      commissionForm.brief.trim().length < 20) {
    addToast('info', 'Validation Error', 'Please fill all required fields (min 20 chars for brief).');
    return;
  }
  
  // Phone validation
  const cleanedPhone = commissionForm.phone.replace(/[\s\-\(\)\+]/g, '');
  if (!/^\d{7,15}$/.test(cleanedPhone)) {
    addToast('info', 'Invalid Phone', 'Enter a valid phone number (7-15 digits).');
    return;
  }

  setIsSubmittingCommission(true);
  try {
    await fetch(COMMISSION_API_URL, {
      method: 'POST', mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service: commissionService, plan: commissionPlan, price: commissionPrice,
        name: commissionForm.name, email: commissionForm.email, phone: commissionForm.phone,
        discord: commissionForm.discord, instagram: commissionForm.instagram,
        facebook: commissionForm.facebook, brief: commissionForm.brief,
      }),
    });
    setCommissionSubmitted(true);
    addToast('success', 'Project Request Submitted!', `${commissionForm.name}, we'll contact you within 24 hours.`);
    // Reset after delay
    setTimeout(() => {
      setIsCommissionModalOpen(false);
      setCommissionForm({ name: '', email: '', phone: '', discord: '', instagram: '', facebook: '', brief: '' });
      setCommissionSubmitted(false);
      setCommissionService(''); setCommissionPlan(''); setCommissionPrice('');
    }, 4000);
  } catch {
    setCommissionSubmitted(true);
    addToast('success', 'Project Request Submitted!', `${commissionForm.name}, we'll contact you within 24 hours.`);
    setTimeout(() => {
      setIsCommissionModalOpen(false);
      setCommissionForm({ name: '', email: '', phone: '', discord: '', instagram: '', facebook: '', brief: '' });
      setCommissionSubmitted(false);
      setCommissionService(''); setCommissionPlan(''); setCommissionPrice('');
    }, 4000);
  } finally {
    setIsSubmittingCommission(false);
  }
};

  // Scramble effect
  useEffect(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDecodedSub(targetSub.split('').map((char, index) => {
        if (char === ' ') return ' ';
        if (index < iteration) return targetSub[index];
        return glyphs[Math.floor(Math.random() * glyphs.length)];
      }).join(''));
      if (iteration >= targetSub.length) clearInterval(interval);
      iteration += 1 / 2;
    }, 30);
    return () => clearInterval(interval);
  }, []);

  // Three.js Golden Coin
  useEffect(() => {
    if (!coinCanvasRef.current) return;
    const canvas = coinCanvasRef.current;
    const width = canvas.clientWidth || 550;
    const height = canvas.clientHeight || 550;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 7.5;
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const coinGeo = new THREE.CylinderGeometry(2.2, 2.2, 0.35, 64);
    const coinMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.85, roughness: 0.25 });
    const coinMesh = new THREE.Mesh(coinGeo, coinMat);
    coinMesh.rotation.x = Math.PI / 3;
    coinMesh.rotation.z = Math.PI / 12;
    scene.add(coinMesh);

    const coinInnerGeo = new THREE.TorusGeometry(1.8, 0.05, 16, 64);
    const coinInnerMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
    const coinInnerMesh = new THREE.Mesh(coinInnerGeo, coinInnerMat);
    coinInnerMesh.rotation.x = Math.PI / 2;
    coinMesh.add(coinInnerMesh);

    const ringGeo = new THREE.TorusGeometry(3.5, 0.04, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xfcb316, transparent: true, opacity: 0.8 });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2.5;
    ringMesh.rotation.y = Math.PI / 6;
    scene.add(ringMesh);

    const sparkCount = 80;
    const sparkGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(sparkCount * 3);
    for (let i = 0; i < sparkCount; i++) {
      const angle = (i / sparkCount) * Math.PI * 2;
      const radius = 3.5 + (Math.random() - 0.5) * 0.5;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 0.4;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const sparkMat = new THREE.PointsMaterial({ color: 0xf43f5e, size: 0.09, transparent: true, opacity: 0.75 });
    const sparkPoints = new THREE.Points(sparkGeo, sparkMat);
    sparkPoints.rotation.x = ringMesh.rotation.x;
    sparkPoints.rotation.y = ringMesh.rotation.y;
    scene.add(sparkPoints);

    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const dl1 = new THREE.DirectionalLight(0xfebd2f, 1.5); dl1.position.set(5, 8, 5); scene.add(dl1);
    const dl2 = new THREE.DirectionalLight(0xec4899, 1.0); dl2.position.set(-5, -5, -2); scene.add(dl2);

    let animId: number;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const speed = calmMode ? 0.003 : 0.008;
      coinMesh.rotation.y += speed;
      ringMesh.rotation.z += speed * 0.7;
      sparkPoints.rotation.z += speed * 0.7;
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!coinCanvasRef.current) return;
      const w = coinCanvasRef.current.clientWidth;
      const h = coinCanvasRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      [coinGeo, coinMat, coinInnerGeo, coinInnerMat, ringGeo, ringMat, sparkGeo, sparkMat].forEach(r => r.dispose());
    };
  }, [calmMode]);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => {
      const updated = { ...prev, [id]: !prev[id] };
      const item = RATE_MENU.find(r => r.id === id);
      if (item) addToast(updated[id] ? 'purple' : 'info', updated[id] ? 'Added to Saved Kit' : 'Removed from Saved Kit', `${item.label} (${item.price} USD)`);
      return updated;
    });
  };

  const filteredRateMenu = useMemo(() =>
    RATE_MENU.filter(item => {
      const matchCat = selectedCategory === 'All' || item.category === selectedCategory;
      const matchSearch = item.label.toLowerCase().includes(searchQuery.toLowerCase()) || item.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    }), [selectedCategory, searchQuery]);

  const calculatedQuote = useMemo(() => {
    if (estimatorCategory === 'eBook & Comic Books') {
      return Math.round((estimatorPageCount * 12 + estimatorCharacterCount * 25) * estimatorComplexity * estimatorSpeed);
    }
    const baseMap: Record<string, number> = {
      'Website Design & Development': 800, 'Mobile App Development': 2000,
      'VTuber Model & Rigging': 199, 'Stream Overlays & HUDs': 89,
      'Logo & Brand Identity': 99, 'Custom Emotes & Badges': 49,
      '3D Asset & Game Props': 120, 'Anime & Manga Illustration': 79,
      '3D Animation & Trailers': 199, 'NFT Art Collection': 299,
      'Merchandise & Apparel Design': 69, 'Social Media Banners & Kits': 59,
      'Tattoo & Vector Art': 89, 'Sound Design & OST Compositions': 99,
      'Video Editing & Clips': 49, 'Discord Bot & Automation': 149,
      'AI SaaS Web Application': 699, 'Furry & VTuber Commission': 179,
      'PFP & Profile Art Pack': 59, 'Game UI & HUD Kit': 249,
      'AI Voice Agent & Chatbot': 399, 'Android & Unreal Game Dev': 2500,
      'AI Agent & Personal Assistant': 1500, 'Full Studio Retainer': 599,
    };
    return Math.round((baseMap[estimatorCategory] || 100) * estimatorComplexity * estimatorSpeed);
  }, [estimatorCategory, estimatorPageCount, estimatorCharacterCount, estimatorComplexity, estimatorSpeed]);



  return (
    <div className="w-full space-y-12 sm:space-y-24 relative z-10">

      {/* ══════════════════════════════════════════════════════════
          1. HERO SECTION
      ══════════════════════════════════════════════════════════ */}
    <section className="relative w-full min-h-0 sm:min-h-[70vh] md:min-h-[85vh] flex flex-col items-center justify-center text-center overflow-hidden bg-[#0a0214] pt-36 sm:pt-24 pb-8 sm:pb-16 px-3 sm:px-8 border-y border-amber-500/30">
  <div className="absolute inset-0 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:24px_24px] opacity-20 animate-pulse" />
  <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-90 overflow-visible">
    <canvas ref={coinCanvasRef} className="w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] md:w-[600px] md:h-[600px] relative z-10" />
    <div className="absolute w-[360px] h-[360px] sm:w-[580px] sm:h-[580px] md:w-[780px] md:h-[780px] rounded-full border-2 border-dashed border-amber-500/40 animate-[spin_24s_linear_infinite]">
      {ORBIT_IMAGES.map((src, i) => {
        const a = (i * 90) * Math.PI / 180;
        return (
          <div key={i} className="absolute w-10 h-10 sm:w-16 sm:h-16 md:w-20 md:h-20 -translate-x-1/2 -translate-y-1/2" style={{ left: `${50 + 50 * Math.cos(a - Math.PI / 2)}%`, top: `${50 + 50 * Math.sin(a - Math.PI / 2)}%` }}>
            <div className="animate-[spin_24s_linear_infinite_reverse]">
              <img src={src} alt="" draggable={false} className="w-full h-full object-contain drop-shadow-[0_0_15px_rgba(245,158,11,0.7)] rounded-full" />
            </div>
          </div>
        );
      })}
    </div>
    <div className="absolute w-[260px] h-[260px] sm:w-[440px] sm:h-[440px] md:w-[620px] md:h-[620px] rounded-full border-2 border-dotted border-purple-500/40 animate-[spin_16s_linear_infinite_reverse]">
      {[orbitImg5, orbitImg6].map((src, i) => {
        const a = (i * 180) * Math.PI / 180;
        return (
          <div key={i} className="absolute w-8 h-8 sm:w-14 sm:h-14 md:w-16 md:h-16 -translate-x-1/2 -translate-y-1/2" style={{ left: `${50 + 50 * Math.cos(a - Math.PI / 2)}%`, top: `${50 + 50 * Math.sin(a - Math.PI / 2)}%` }}>
            <div className="animate-[spin_16s_linear_infinite]">
              <img src={src} alt="" draggable={false} className="w-full h-full object-contain drop-shadow-[0_0_12px_rgba(168,85,247,0.7)] rounded-full" />
            </div>
          </div>
        );
      })}
    </div>
    <div className="absolute w-[200px] h-[200px] sm:w-[340px] sm:h-[340px] md:w-[480px] md:h-[480px] rounded-full border border-emerald-500/30 animate-[spin_32s_linear_infinite]">
      <div className="w-full h-full rounded-full border-t-2 border-emerald-400/70 animate-pulse" />
    </div>
  </div>
  <div className="absolute inset-0 bg-radial from-amber-500/20 via-purple-900/10 to-transparent pointer-events-none" />
  
  {/* Breadcrumb — compact on mobile */}
  <div className="relative z-10 mb-2 sm:mb-4 font-mono-code text-[10px] sm:text-xs text-gray-400 flex items-center gap-2">
    <span className="hover:text-white transition-colors cursor-pointer">HOME</span>
    <span className="text-pink-500 font-bold">/</span>
    <span className="text-amber-300 font-bold">PRICING</span>
  </div>
  
  {/* Badge — compact on mobile */}
  <div className="relative z-10 mb-3 sm:mb-6 inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-amber-500/10 border border-amber-500/40 text-amber-300 font-mono-code text-[10px] sm:text-xs font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(245,158,11,0.3)]">
    <DollarSign className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400" />
    <span>TRANSPARENT PRICING</span>
  </div>
  
  {/* Title — compact on mobile */}
  <h1 className="relative z-10 text-[28px] sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] max-w-5xl mb-2 sm:mb-4 px-2">
    Choose Your <span className="aura-gradient-text">Orbit</span>
  </h1>
  
  {/* Decoded subtitle */}
  <div className="relative z-10 font-mono-code text-[10px] sm:text-xs md:text-sm text-amber-300/90 uppercase tracking-widest mb-3 sm:mb-6 px-2">
    [{decodedSub}]
  </div>
  
  {/* Description — compact on mobile */}
  <p className="relative z-10 text-[11px] sm:text-base md:text-xl text-gray-300 max-w-3xl leading-relaxed mb-5 sm:mb-8 font-light px-3">
    Clear upfront rates across all 26 studio services. Full commercial IP rights, transparent tiers, and dedicated support.
  </p>
  
  {/* Buttons — compact, aik row mein */}
  <div className="relative z-10 flex items-center justify-center gap-2 sm:gap-4 w-full px-2">
    <a href="#rate-map" className="aura-btn-primary max-w-[150px] sm:max-w-none w-auto whitespace-nowrap px-3.5 sm:px-8 py-2 sm:py-4 rounded-full text-[13px] sm:text-sm font-bold text-white shadow-[0_0_30px_rgba(245,158,11,0.4)] flex items-center justify-center gap-1 sm:gap-2 hover:scale-105 active:scale-95 transition-all">
      <span>Explore Rate Map</span>
      <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
    </a>
    <button onClick={() => onStartCustomProject()} className="max-w-[150px] sm:max-w-none w-auto whitespace-nowrap px-3 sm:px-8 py-2 sm:py-4 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 font-bold text-[10px] sm:text-sm text-white transition-all flex items-center justify-center gap-1 sm:gap-2 hover:scale-105 active:scale-95">
      <Calculator className="w-3 h-3 sm:w-4 sm:h-4 text-amber-400" />
      <span>Custom Quote</span>
    </button>
  </div>
</section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-24">

        {/* ══════════════════════════════════════════════════════════
            2. THE RATE MAP
        ══════════════════════════════════════════════════════════ */}
        <section id="rate-map" className="space-y-8 scroll-mt-24">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="font-mono-code text-xs text-amber-400 font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30">FULL SERVICE MENU</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white">The <span className="aura-gradient-text">Rate Map</span></h2>
            <p className="text-gray-400 text-sm">Browse our complete service menu with transparent upfront pricing. No hidden fees, no surprises.</p>
          </div>
          <div className="aura-glass rounded-3xl p-6 sm:p-8 border border-purple-500/30 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono-code text-xs text-amber-400 font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30">SEARCH & FILTER</span>
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="search the rate map..." className="w-full bg-[#050008]/80 border border-white/15 rounded-2xl pl-10 pr-9 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 font-mono-code transition-all" />
                {searchQuery && <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"><X className="w-3.5 h-3.5" /></button>}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
              {(['All', 'Branding', 'Stream', 'Art', 'Motion', 'Development', 'Books & Comics'] as RateCategory[]).map(cat => (
                <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-4 py-2 rounded-2xl font-mono-code text-xs font-bold transition-all ${selectedCategory === cat ? 'bg-amber-500 text-black shadow-[0_0_20px_rgba(245,158,11,0.5)]' : 'bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10'}`}>{cat}</button>
              ))}
              {(selectedCategory !== 'All' || searchQuery) && (
                <button onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }} className="px-3 py-2 rounded-2xl bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 font-mono-code text-xs font-bold border border-purple-500/40">Clear Filters</button>
              )}
            </div>
          </div>
          {filteredRateMenu.length === 0 ? (
            <div className="aura-glass p-12 rounded-3xl text-center border border-white/10 space-y-4">
              <Search className="w-8 h-8 text-purple-400 mx-auto opacity-50" />
              <h3 className="text-lg font-bold text-white">No service matching &quot;{searchQuery}&quot;</h3>
              <p className="text-xs text-gray-400">Try adjusting your filter or search query.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredRateMenu.map(item => (
                <div key={item.id} className="aura-glass p-4 sm:p-5 rounded-2xl border border-white/10 hover:border-amber-500/40 transition-all duration-300 group flex items-center justify-between min-h-[52px]">
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-bold text-sm text-white group-hover:text-amber-300 transition-colors">{item.label}</span>
                    {item.popularTag && <span className="px-2 py-0.5 rounded-full font-mono-code text-[9px] font-extrabold bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1"><Flame className="w-2.5 h-2.5" />POPULAR</span>}
                    {item.rarityChip === 'Legendary' && <span className="px-2 py-0.5 rounded-full font-mono-code text-[9px] font-extrabold bg-pink-500/20 text-pink-300 border border-pink-500/40">LEGENDARY</span>}
                    {item.rarityChip === 'Epic' && <span className="px-2 py-0.5 rounded-full font-mono-code text-[9px] font-extrabold bg-purple-500/20 text-purple-300 border border-purple-500/40">EPIC</span>}
                  </div>
                  <div className="grow mx-3 border-b border-dotted border-purple-500/30 opacity-60 group-hover:opacity-100 transition-opacity" />
                  <span className="font-mono-code font-bold text-sm sm:text-base text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-amber-300 to-amber-400 shrink-0">${item.price}</span>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* ══════════════════════════════════════════════════════════
            3. SILVER, GLASS & DIAMOND RATES
        ══════════════════════════════════════════════════════════ */}
        <section id="service-tiers" className="space-y-8 scroll-mt-24">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="font-mono-code text-xs text-amber-400 font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30">COMPLETE SERVICE TIERS</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white">Silver, Glass & <span className="aura-gradient-text">Diamond Rates</span></h2>
            <p className="text-gray-400 text-sm">Tier breakdowns for all 26 studio services. Click any card to start your commission.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ALL_SERVICE_TIERS.map(srv => (
              <div key={srv.id} className="aura-glass p-6 rounded-3xl border border-white/10 hover:border-amber-500/40 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2.5 py-0.5 rounded-full font-mono-code text-[10px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30 uppercase">{srv.badge}</span>
                    <Sparkles className="w-4 h-4 text-amber-400 opacity-60 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{srv.title}</h3>
                  <p className="text-xs text-gray-300 leading-relaxed mb-6">{srv.desc}</p>
                  <div className="space-y-2 bg-[#0A0612]/80 p-4 rounded-2xl border border-white/10 mb-6 font-mono-code text-xs">
                    <div className="flex justify-between items-center"><span className="text-gray-400 flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-slate-400" />Silver:</span><span className="font-bold text-white">{srv.silver}</span></div>
                    <div className="flex justify-between items-center"><span className="text-purple-400 flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-purple-400" />Glass:</span><span className="font-bold text-purple-200">{srv.glass}</span></div>
                    <div className="flex justify-between items-center"><span className="text-amber-400 flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-amber-400" />Diamond:</span><span className="font-bold text-amber-300">{srv.diamond}</span></div>
                  </div>
                </div>
                <button onClick={() => openCommissionModal(srv.title)} className="w-full py-3 rounded-2xl bg-white/10 hover:bg-amber-500 hover:text-black text-white font-mono-code font-bold text-xs transition-all flex items-center justify-center gap-2 border border-white/15">
                  <span>Commission Service</span><ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════
            4. DIGITAL COMICS & EBOOK PRICING
        ══════════════════════════════════════════════════════════ */}
        {/* <section className="aura-glass rounded-3xl p-8 sm:p-12 border border-purple-500/30 space-y-8 relative overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <span className="font-mono-code text-xs text-purple-400 font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30">DIGITAL PUBLISHING RATES</span>
              <h2 className="text-3xl font-extrabold text-white mt-2">Digital Comics & eBook <span className="aura-gradient-text">Pricing</span></h2>
              <p className="text-gray-400 text-sm mt-2 max-w-2xl">We create all types of digital comics — Marvel-style superhero, manga, indie graphic novels, webtoons, noir, sci-fi, fantasy — any genre. All deliverables are 100% digital (PDF/CBZ/EPUB) ready for online sale on Gumroad, itch.io, Amazon Kindle, and ComiXology. No physical shipping.</p>
            </div>
            <div className="font-mono-code text-xs text-purple-300 bg-purple-500/20 px-3 py-1.5 rounded-full border border-purple-500/40 shrink-0">DIGITAL ONLY</div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono-code text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-purple-300">
                  <th className="p-3">Package</th><th className="p-3">Pages</th><th className="p-3">Cover Art</th><th className="p-3">Characters</th><th className="p-3">Price</th><th className="p-3">Delivery</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-gray-300">
                {[
                  { pkg: 'Starter Issue', pages: '10 pages', cover: '✓ Front', chars: '2', price: '$299', days: '3-5 days', highlight: false },
                  { pkg: 'Standard Issue', pages: '50 pages', cover: '✓ Front + Back', chars: '4', price: '$799', days: '5-7 days', highlight: false },
                  { pkg: 'Full Graphic Novel', pages: '150 pages', cover: '✓ Full Wrap', chars: '6', price: '$1,799', days: '12-15 days', highlight: true },
                  { pkg: 'Epic Volume', pages: '200 pages', cover: '✓ Full Wrap', chars: '8', price: '$2,499', days: '20-22 days', highlight: false },
                  { pkg: 'Saga Edition', pages: '250 pages', cover: '✓ Wrap + Variants', chars: '10', price: '$3,199', days: '28-30 days', highlight: false },
                ].map((row, i) => (
                  <tr key={i} className={`hover:bg-white/5 transition-colors ${row.highlight ? 'bg-amber-500/5' : ''}`}>
                    <td className={`p-3 font-bold flex items-center gap-1 ${row.highlight ? 'text-amber-300' : 'text-white'}`}>{row.pkg}{row.highlight && <Star className="w-3 h-3 fill-amber-300" />}</td>
                    <td className="p-3">{row.pages}</td>
                    <td className="p-3 text-emerald-400">{row.cover}</td>
                    <td className="p-3">{row.chars}</td>
                    <td className="p-3 text-amber-300 font-bold">{row.price}</td>
                    <td className="p-3 text-gray-400">{row.days}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
            {[{ p: '1 pg', v: '$18' }, { p: '10 pg', v: '$160' }, { p: '50 pg', v: '$750' }, { p: '150 pg', v: '$1,650' }, { p: '200 pg', v: '$2,200' }, { p: '250 pg', v: '$2,750' }].map((t, i) => (
              <div key={i} className="aura-glass-floating p-4 rounded-xl border border-white/10 text-center">
                <div className="text-xs text-gray-400 mb-1">{t.p}</div>
                <div className="font-mono-code text-lg font-extrabold text-amber-300">{t.v}</div>
                <div className="text-[9px] text-gray-500 mt-0.5">base rate</div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="aura-glass-floating p-5 rounded-2xl border border-white/10 space-y-2">
              <div className="w-8 h-8 rounded-lg bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-300"><Layers className="w-4 h-4" /></div>
              <h4 className="text-sm font-bold text-white">All Comic Styles</h4>
              <p className="text-xs text-gray-400">Marvel/DC superhero, manga/anime, indie graphic novel, webtoon, noir, sci-fi, fantasy — any genre you imagine.</p>
            </div>
            <div className="aura-glass-floating p-5 rounded-2xl border border-white/10 space-y-2">
              <div className="w-8 h-8 rounded-lg bg-pink-500/20 border border-pink-500/30 flex items-center justify-center text-pink-300"><Sparkles className="w-4 h-4" /></div>
              <h4 className="text-sm font-bold text-white">Digital Formats</h4>
              <p className="text-xs text-gray-400">PDF (print-ready), CBZ/CBR (comic readers), EPUB (Kindle), PNG sequences (webtoon). Optimized for online platforms.</p>
            </div>
            <div className="aura-glass-floating p-5 rounded-2xl border border-white/10 space-y-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-300"><Shield className="w-4 h-4" /></div>
              <h4 className="text-sm font-bold text-white">Full Commercial Rights</h4>
              <p className="text-xs text-gray-400">You own everything. Sell on Gumroad, itch.io, Amazon KDP, ComiXology, or your own site. Zero royalty fees.</p>
            </div>
          </div>
          <button onClick={() => openCommissionModal('Digital Comic Book Creation')} className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold text-sm font-mono-code uppercase transition-all shadow-lg flex items-center justify-center gap-2">
            <span>Commission Your Digital Comic</span><ArrowRight className="w-4 h-4" />
          </button>
        </section> */}

        {/* ══════════════════════════════════════════════════════════
            5. SERVICE VOYAGE PACKAGES
        ══════════════════════════════════════════════════════════ */}
        <section className="space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="font-mono-code text-xs text-purple-400 font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30">CHOOSE YOUR CLASS</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white">Service <span className="aura-gradient-text">Voyage Packages</span></h2>
            <p className="text-gray-400 text-sm">Every service in three tiers — Basic, Classic, Premium. Dashed features are not included in that tier.</p>
          </div>
          {SERVICE_VOYAGE_PACKAGES.map(pkg => (
            <div key={pkg.id} className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-300">{pkg.icon}</div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white">{pkg.title}</h3>
                <div className="flex-1 h-px bg-gradient-to-r from-purple-500/40 to-transparent" />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {pkg.tiers.map(tier => {
                  const c = getTierColors(tier.color, tier.isPopular);
                  return (
                    <div key={tier.name} className={`aura-glass p-6 sm:p-8 rounded-3xl border transition-all duration-300 relative flex flex-col justify-between group hover:-translate-y-2 ${c.border} ${c.bg} ${c.shadow}`}>
                      {c.ribbon && (
                        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-500 to-amber-300 text-black font-mono-code font-extrabold text-[10px] px-4 py-1 rounded-full uppercase tracking-widest shadow-xl flex items-center gap-1 z-10">
                          <Star className="w-3 h-3 fill-black" /><span>MOST POPULAR</span>
                        </div>
                      )}
                      <div>
                        <div className={`font-mono-code text-xs uppercase tracking-widest mb-1 ${c.label}`}>{tier.name} Tier</div>
                        <div className="flex items-baseline gap-2 mb-6 pb-6 border-b border-white/10">
                          <span className={`font-mono-code text-4xl sm:text-5xl font-extrabold ${c.price}`}>${tier.price}</span>
                          <span className="text-xs font-mono-code text-gray-400">USD</span>
                        </div>
                       {/* ✅ INTERNAL SCROLL for features to maintain consistent card height */}
<ul className="space-y-2.5 mb-8 max-h-[280px] overflow-y-auto custom-scrollbar pr-2">
  {tier.features.map((f, i) => (
    <li key={i} className={`flex items-start gap-2.5 text-xs ${f.included ? 'text-gray-300' : 'text-gray-600 line-through opacity-40'}`}>
      {f.included ? <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" /> : <X className="w-4 h-4 text-gray-600 shrink-0 mt-0.5" />}
      <span>{f.text}</span>
    </li>
  ))}
</ul>
                      </div>
                      <button onClick={() => openCommissionModal(pkg.title, tier.name, `$${tier.price}`)} className={`w-full py-3.5 rounded-2xl font-bold text-xs font-mono-code uppercase transition-all flex items-center justify-center gap-2 shadow-lg ${c.btn}`}>
                        <span>Book {tier.name}</span><ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </section>

        {/* ══════════════════════════════════════════════════════════
            6. INTERACTIVE QUOTE ESTIMATOR
        ══════════════════════════════════════════════════════════ */}
        <section className="aura-glass rounded-3xl p-8 sm:p-12 border border-amber-500/30 space-y-8 relative overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <span className="font-mono-code text-xs text-amber-400 font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30">INSTANT ESTIMATE ENGINE</span>
              <h2 className="text-3xl font-extrabold text-white mt-2">Interactive <span className="aura-gradient-text">Quote Estimator</span></h2>
            </div>
            <div className="font-mono-code text-xs text-amber-300 bg-amber-500/10 px-3 py-1.5 rounded-full border border-amber-500/30 flex items-center gap-1.5">
              <Calculator className="w-4 h-4 text-amber-400" /><span>REAL-TIME</span>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <label className="block font-mono-code text-xs text-purple-300 uppercase mb-2">1. Select Studio Service</label>
                <select value={estimatorCategory} onChange={e => setEstimatorCategory(e.target.value)} className="w-full bg-[#0A0612] border border-white/15 rounded-2xl p-3 text-sm text-white focus:outline-none focus:border-amber-400 font-mono-code">
                  <option value="eBook & Comic Books">📚 eBook & Comic Books ($12/page base)</option>
                  <option value="Website Design & Development">🌐 Website Design & Development ($800 base)</option>
                  <option value="Mobile App Development">📱 Mobile App Development ($2,000 base)</option>
                  <option value="VTuber Model & Rigging">🎭 VTuber Model & Rigging ($199 base)</option>
                  <option value="Stream Overlays & HUDs">📺 Stream Overlays & HUDs ($89 base)</option>
                  <option value="Logo & Brand Identity">✨ Logo & Brand Identity ($99 base)</option>
                  <option value="Custom Emotes & Badges">😊 Custom Emotes & Badges ($49 base)</option>
                  <option value="3D Asset & Game Props">🎮 3D Asset & Game Props ($120 base)</option>
                  <option value="Anime & Manga Illustration">🎨 Anime & Manga Illustration ($79 base)</option>
                  <option value="3D Animation & Trailers">🎬 3D Animation & Trailers ($199 base)</option>
                  <option value="NFT Art Collection">🪙 NFT Art Collection ($299 base)</option>
                  <option value="Merchandise & Apparel Design">👕 Merchandise & Apparel ($69 base)</option>
                  <option value="Social Media Banners & Kits">📣 Social Media Banners ($59 base)</option>
                  <option value="Tattoo & Vector Art">💉 Tattoo & Vector Art ($89 base)</option>
                  <option value="Sound Design & OST Compositions">🎵 Sound Design & OST ($99 base)</option>
                  <option value="Video Editing & Clips">🎥 Video Editing & Clips ($49 base)</option>
                  <option value="Discord Bot & Automation">🤖 Discord Bot & Automation ($149 base)</option>
                  <option value="AI SaaS Web Application">🧠 AI SaaS Web App ($699 base)</option>
                  <option value="Furry & VTuber Commission">🦊 Furry & VTuber Commission ($179 base)</option>
                  <option value="PFP & Profile Art Pack">🖼️ PFP & Profile Art Pack ($59 base)</option>
                  <option value="Game UI & HUD Kit">🕹️ Game UI & HUD Kit ($249 base)</option>
                  <option value="AI Voice Agent & Chatbot">🎙️ AI Voice Agent ($399 base)</option>
                  <option value="Android & Unreal Game Dev">🎮 Android & Unreal Game Dev ($2,500 base)</option>
                  <option value="AI Agent & Personal Assistant">🤖 AI Agent & Personal Assistant ($1,500 base)</option>
                  <option value="Full Studio Retainer">🏢 Full Studio Retainer ($599/mo base)</option>
                </select>
              </div>
              {estimatorCategory === 'eBook & Comic Books' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-purple-900/20 p-4 rounded-2xl border border-purple-500/30">
                  <div>
                    <label className="block font-mono-code text-xs text-amber-300 uppercase mb-1">Pages</label>
                    <input type="number" min={1} max={300} value={estimatorPageCount} onChange={e => setEstimatorPageCount(Math.max(1, parseInt(e.target.value) || 1))} className="w-full bg-[#0A0612] border border-white/15 rounded-xl p-2.5 text-xs text-white font-mono-code" />
                  </div>
                  <div>
                    <label className="block font-mono-code text-xs text-pink-300 uppercase mb-1">Characters</label>
                    <input type="number" min={0} max={20} value={estimatorCharacterCount} onChange={e => setEstimatorCharacterCount(Math.max(0, parseInt(e.target.value) || 0))} className="w-full bg-[#0A0612] border border-white/15 rounded-xl p-2.5 text-xs text-white font-mono-code" />
                  </div>
                </div>
              )}
              <div>
                <label className="block font-mono-code text-xs text-purple-300 uppercase mb-2">2. Project Complexity</label>
                <select value={estimatorComplexity} onChange={e => setEstimatorComplexity(parseFloat(e.target.value))} className="w-full bg-[#0A0612] border border-white/15 rounded-2xl p-3 text-sm text-white focus:outline-none focus:border-amber-400 font-mono-code">
                  <option value={1.0}>Standard (1.0x)</option>
                  <option value={1.35}>Advanced Detail (1.35x)</option>
                  <option value={1.8}>Pro Enterprise (1.8x)</option>
                </select>
              </div>
              <div>
                <label className="block font-mono-code text-xs text-purple-300 uppercase mb-2">3. Delivery Speed</label>
                <select value={estimatorSpeed} onChange={e => setEstimatorSpeed(parseFloat(e.target.value))} className="w-full bg-[#0A0612] border border-white/15 rounded-2xl p-3 text-sm text-white focus:outline-none focus:border-amber-400 font-mono-code">
                  <option value={1.0}>Standard (7-14 Days — 1.0x)</option>
                  <option value={1.25}>Priority Rush (3-5 Days — 1.25x)</option>
                  <option value={1.5}>Ultra Express (24-48h — 1.5x)</option>
                </select>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="aura-glass-floating rounded-3xl p-8 border border-amber-500/40 text-center space-y-6 shadow-2xl bg-gradient-to-b from-amber-950/20 to-purple-950/20">
                <span className="font-mono-code text-xs text-amber-300 uppercase tracking-widest block">CALCULATED QUOTE</span>
                <div className="font-mono-code text-5xl sm:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400">${calculatedQuote}</div>
                <p className="text-xs text-gray-400">Estimated valuation including 2 revision rounds & commercial rights.</p>
             
<button 
  onClick={() => openCommissionModal(
    estimatorCategory, 
    `Complexity: ${estimatorComplexity}x | Speed: ${estimatorSpeed}x${estimatorCategory === 'eBook & Comic Books' ? ` | Pages: ${estimatorPageCount} | Characters: ${estimatorCharacterCount}` : ''}`,
    `$${calculatedQuote}`
  )} 
  className="w-full py-4 rounded-2xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm font-mono-code uppercase transition-all shadow-lg flex items-center justify-center gap-2"
>
  <ExternalLink className="w-4 h-4" /><span>Send Quote to Brief</span>
</button>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════
            7. FAQ
        ══════════════════════════════════════════════════════════ */}
        <section className="aura-glass rounded-3xl p-8 sm:p-12 border border-purple-500/30 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="font-mono-code text-xs text-purple-400 font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30">KNOWLEDGE BASE</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Frequently Asked <span className="aura-gradient-text">Questions</span></h2>
          </div>
          <div className="space-y-4 max-w-3xl mx-auto">
            {FAQ_ITEMS.map(faq => {
              const isOpen = expandedFaqId === faq.id;
              return (
                <div key={faq.id} className="aura-glass-floating rounded-2xl border border-white/10 overflow-hidden transition-all">
                  <button onClick={() => setExpandedFaqId(isOpen ? null : faq.id)} className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-white hover:text-amber-300 transition-colors" aria-expanded={isOpen}>
                    <span>{faq.question}</span>
                    <div className={`w-7 h-7 rounded-full bg-purple-600/20 border border-purple-500/40 flex items-center justify-center shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-45 bg-amber-500/20 border-amber-500' : ''}`}>
                      <Plus className="w-4 h-4 text-purple-300" />
                    </div>
                  </button>
                  {isOpen && <div className="px-5 pb-5 text-xs sm:text-sm text-gray-300 leading-relaxed border-t border-white/5 pt-3">{faq.answer}</div>}
                </div>
              );
            })}
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════
            8. ROYALTY REWARDS
        ══════════════════════════════════════════════════════════ */}
        {/* <section className="aura-glass rounded-3xl p-8 sm:p-12 border border-purple-500/30 space-y-8 mb-20">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <span className="font-mono-code text-xs text-amber-300 font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30">VIP PASS</span>
              <h2 className="text-3xl font-extrabold text-white mt-2">Royalty <span className="aura-gradient-text">Rewards Program</span></h2>
            </div>
            <div className="font-mono-code text-xs text-purple-300 bg-purple-500/20 px-3 py-1.5 rounded-full border border-purple-500/40">0 PTS GUEST</div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { step: 'STEP 01', color: 'amber', title: 'Order to Earn PTS', desc: 'Receive 1 PTS for every $1 spent on any studio service or shop asset.' },
              { step: 'STEP 02', color: 'pink', title: 'Reach VIP Tiers', desc: 'Unlock Silver (300 PTS), Gold (600 PTS), and Orion (900 PTS) ranks.' },
              { step: 'STEP 03', color: 'emerald', title: 'Unlock Drops & Discounts', desc: 'Access private Discord drops, priority queueing, and 15% lifetime discounts.' },
            ].map((s, i) => (
              <div key={i} className="aura-glass-floating p-6 rounded-2xl border border-white/10 space-y-3">
                <div className={`font-mono-code text-xs font-bold text-${s.color}-300 px-2.5 py-1 rounded-lg bg-${s.color}-500/10 border border-${s.color}-500/30 inline-block`}>{s.step}</div>
                <h3 className="text-base font-bold text-white">{s.title}</h3>
                <p className="text-xs text-gray-400">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="space-y-2 pt-4">
            <div className="flex justify-between font-mono-code text-xs text-purple-300">
              <span>0 PTS</span><span className="text-amber-300 font-bold">SILVER: 300 PTS</span><span>900 PTS ORION</span>
            </div>
            <div className="w-full h-3 rounded-full bg-[#0A0612] border border-white/10 overflow-hidden relative">
              <div className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-amber-400 w-[33%] relative">
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white shadow-[0_0_10px_#fff]" />
              </div>
            </div>
          </div>
        </section> */}
      </div>
      <br></br>

      {/* ══════════════════════════════════════════════════════════
          COMMISSION REQUEST MODAL (Google Sheets Integration)
      ══════════════════════════════════════════════════════════ */}
      {isCommissionModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="aura-glass max-w-2xl w-full rounded-3xl border border-purple-500/40 p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white">Start Custom Commission</h3>
                <p className="text-xs text-gray-400 mt-1">Fill in your details and we'll get back within 24 hours.</p>
              </div>
              <button onClick={() => setIsCommissionModalOpen(false)} className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white"><X className="w-5 h-5" /></button>
            </div>
            {commissionSubmitted ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto text-2xl">✓</div>
                <h4 className="text-xl font-extrabold text-white">Request Received!</h4>
                <p className="text-xs text-gray-300">Thank you, {commissionForm.name}. Our team will review your {commissionService} ({commissionPlan || 'custom'}) request and contact you within 24 hours via your preferred channel.</p>
                <button onClick={() => setIsCommissionModalOpen(false)} className="aura-btn-primary px-6 py-2.5 rounded-full text-xs font-bold text-white">Close</button>
              </div>
            ) : (
            <form onSubmit={handleCommissionSubmit} className="space-y-4" noValidate>
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <div>
      <label className="block font-mono-code text-[10px] text-purple-300 uppercase mb-1">Service</label>
      <input type="text" value={commissionService} readOnly className="w-full bg-[#0A0612] border border-purple-500/30 rounded-xl px-3 py-2.5 text-xs text-purple-200 font-mono-code" />
    </div>
    <div>
      <label className="block font-mono-code text-[10px] text-purple-300 uppercase mb-1">Plan / Tier</label>
      <input type="text" value={commissionPlan || 'Custom / TBD'} readOnly className="w-full bg-[#0A0612] border border-purple-500/30 rounded-xl px-3 py-2.5 text-xs text-purple-200 font-mono-code" />
    </div>
  </div>
  {commissionPrice && (
    <div>
      <label className="block font-mono-code text-[10px] text-amber-300 uppercase mb-1">Estimated Price</label>
      <input type="text" value={commissionPrice} readOnly className="w-full bg-[#0A0612] border border-amber-500/30 rounded-xl px-3 py-2.5 text-xs text-amber-200 font-mono-code font-bold" />
    </div>
  )}
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <div>
      <label className="block font-mono-code text-[10px] text-pink-300 uppercase mb-1">Your Name *</label>
      <input type="text" required value={commissionForm.name} onChange={e => setCommissionForm(p => ({...p, name: e.target.value}))} placeholder="e.g. Alex Mercer"
        className={`w-full bg-[#0A0612] border rounded-xl px-3 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none font-mono-code transition-all ${commissionForm.name === '' && commissionSubmitted ? 'border-red-500' : 'border-white/15 focus:border-pink-400'}`} />
    </div>
    <div>
      <label className="block font-mono-code text-[10px] text-pink-300 uppercase mb-1">Email Address *</label>
      <input type="email" required value={commissionForm.email} onChange={e => setCommissionForm(p => ({...p, email: e.target.value}))} placeholder="alex@studio.com"
        className={`w-full bg-[#0A0612] border rounded-xl px-3 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none font-mono-code transition-all ${!/^[^\s@]+@[^\s@]+\.[^\s@]*$/.test(commissionForm.email) && commissionForm.email !== '' ? 'border-red-500' : 'border-white/15 focus:border-pink-400'}`} />
    </div>
  </div>
  <div>
    <label className="block font-mono-code text-[10px] text-cyan-300 uppercase mb-1">Phone Number (WhatsApp / PHONE) *</label>
    <input type="tel" required value={commissionForm.phone} onChange={e => setCommissionForm(p => ({...p, phone: e.target.value}))} placeholder="+1 234 567 8900"
      className={`w-full bg-[#0A0612] border rounded-xl px-3 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none font-mono-code transition-all ${commissionForm.phone !== '' && !/^\d{7,15}$/.test(commissionForm.phone.replace(/[\s\-\(\)\+]/g, '')) ? 'border-red-500' : 'border-white/15 focus:border-cyan-400'}`} />
    <p className="text-[8px] text-gray-500 mt-0.5 font-mono-code">All countries: +1 (US), +44 (UK), +49 (DE)</p>
  </div>
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
    <div>
      <label className="block font-mono-code text-[10px] text-[#818cf8] uppercase mb-1">Discord ID / Username *</label>
      <input type="text" required value={commissionForm.discord} onChange={e => setCommissionForm(p => ({...p, discord: e.target.value}))} placeholder="username or link"
        className="w-full bg-[#0A0612] border border-white/15 rounded-xl px-3 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#5865F2] font-mono-code" />
    </div>
    <div>
      <label className="block font-mono-code text-[10px] text-pink-300 uppercase mb-1">Instagram Handle *</label>
      <input type="text" required value={commissionForm.instagram} onChange={e => setCommissionForm(p => ({...p, instagram: e.target.value}))} placeholder="profile link"
        className="w-full bg-[#0A0612] border border-white/15 rounded-xl px-3 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-pink-400 font-mono-code" />
    </div>
    <div>
      <label className="block font-mono-code text-[10px] text-blue-300 uppercase mb-1">Facebook Profile *</label>
      <input type="text" required value={commissionForm.facebook} onChange={e => setCommissionForm(p => ({...p, facebook: e.target.value}))} placeholder="profile link"
        className="w-full bg-[#0A0612] border border-white/15 rounded-xl px-3 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-400 font-mono-code" />
    </div>
  </div>
  <div>
    <label className="block font-mono-code text-[10px] text-amber-300 uppercase mb-1">Project Brief & Specifications *</label>
    <textarea rows={4} required value={commissionForm.brief} onChange={e => setCommissionForm(p => ({...p, brief: e.target.value}))} placeholder="Describe your vision, timeline, reference links, specific requirements... (min 20 chars)"
      className={`w-full bg-[#0A0612] border rounded-xl px-3 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 font-mono-code resize-none ${commissionForm.brief !== '' && commissionForm.brief.trim().length < 20 ? 'border-red-500' : 'border-white/15'}`} />
    <span className="text-[8px] text-gray-500 font-mono-code">{commissionForm.brief.trim().length}/20 min</span>
  </div>
  <button type="submit" disabled={isSubmittingCommission} className={`w-full py-4 rounded-2xl font-bold text-sm font-mono-code uppercase transition-all flex items-center justify-center gap-2 shadow-lg ${isSubmittingCommission ? 'bg-purple-600 text-white cursor-wait' : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white'}`}>
    {isSubmittingCommission ? 'Submitting...' : 'Submit Project Request'}
  </button>
  <p className="text-[10px] text-gray-500 text-center font-mono-code">🔒 Your data is sent securely to our studio team. We respond within 24 hours.</p>
</form>
            )}
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════
          COMPARE MODAL
      ══════════════════════════════════════════════════════════ */}
      {isCompareModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="aura-glass max-w-4xl w-full rounded-3xl border border-purple-500/40 p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div>
                <h3 className="text-2xl font-extrabold text-white">Website Package Matrix</h3>
                <p className="text-xs text-gray-400">Side-by-side feature breakdown.</p>
              </div>
              <button onClick={() => setIsCompareModalOpen(false)} className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono-code text-xs border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-purple-300">
                    <th className="p-3">Feature</th><th className="p-3">Basic ($800)</th><th className="p-3">Classic ($1,500)</th><th className="p-3 text-amber-300">Premium ($3,500) ★</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-gray-300">
                  {[
                    ['Custom Pages', '3', '5', '8+'],
                    ['WebGL 3D', '—', '✓', '✓ Full Showroom'],
                    ['Animations', '—', 'GSAP', 'GSAP + Three.js'],
                    ['Revisions', '2 Rounds', 'Unlimited Minor', 'Unlimited Full'],
                    ['CMS / Blog', '—', '✓', '✓'],
                    ['E-commerce', '—', '—', '✓ Stripe'],
                    ['Support', '—', '—', '60-Day Priority'],
                  ].map((row, i) => (
                    <tr key={i}>
                      <td className="p-3 font-bold text-white">{row[0]}</td>
                      <td className="p-3">{row[1]}</td>
                      <td className="p-3">{row[2]}</td>
                      <td className="p-3 text-amber-300 font-bold flex items-center gap-1">{row[3]}{row[3] !== '—' && <Star className="w-3 h-3 fill-amber-300" />}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="pt-4 flex justify-end">
              <button onClick={() => setIsCompareModalOpen(false)} className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-mono-code text-xs font-bold">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};