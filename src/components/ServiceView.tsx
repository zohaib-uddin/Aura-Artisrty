import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AURA_SERVICES, WEBSITE_TIERS } from '../data/auraData';
import { AuraService } from '../types';
import {
  Globe, Code, ShieldCheck, Rocket, Layout, Check, Sparkles,
  ChevronDown, ChevronLeft, ChevronRight, X, Smartphone, Palette,
  Star, Crown, Tv, TrendingUp, BookOpen, MapPin, Send, HelpCircle,
  Layers, Award, Flame, Eye, Box, Phone, Mail, User, MessageSquare,
  Zap, CheckCircle2, Image as ImageIcon, Minus, Instagram, Facebook,
  MessageCircle, ExternalLink, ArrowRight, Play, Filter, Grid3X3,
  Clock, DollarSign, Users, Target, Briefcase, Lightbulb, Wrench,
  FileText, Palette as PaletteIcon, Monitor, Server, Database,
  Lock, Cloud, Cpu, Headphones, Video, Camera, PenTool, Scissors, AlertCircle,
  ZoomIn, ZoomOut, RotateCcw
} from 'lucide-react';

import { getServicePricing } from '../data/serviceTiers';


const CONTACT_FORM_API_URL = 'https://script.google.com/macros/s/AKfycbw55UX_xkj4-IojjyBrh91JUP9LnwMk2b3l25w68JsK9YWqPJJ4AZcikY8L4-lFKsZjJg/exec';

interface ServiceViewProps {
  initialSlug?: string;
  onNavigateTab: (tab: string) => void;
  onPrefillContact: (text: string) => void;
  addToast: (type: 'success' | 'info' | 'purple', title: string, message?: string) => void;
  calmMode: boolean;
  onOpenTierModal: () => void;
}

// ==========================================
// CATEGORY HERO IMAGES
// ==========================================
// ─── HERO IMAGES — LOCAL IMPORTS ───────────────────────────────────────────────
import heroWebDesign       from '../assets/hero/web-design.gif';
import heroAppDevelopment  from '../assets/hero/app-development.gif';
import heroLogoMascot      from '../assets/hero/logo-mascot.gif';
// import heroStreamOverlays  from '../assets/hero/stream-overlays.png';
import heroNft             from '../assets/hero/nft.gif';
// import heroDigitalMarketing from '../assets/hero/digital-marketing.png';
// import heroFurryArt        from '../assets/hero/furry-art.png';
// import heroComicBooks      from '../assets/hero/comic-books.png';
// import heroEBooks          from '../assets/hero/e-books.png';
import heroTattooClothing  from '../assets/hero/tattoo-clothing.gif';
import heroEmoteBanner     from '../assets/hero/emote-banner.gif';
// import heroGameDev         from '../assets/hero/game-dev.png';
// import heroDiscordBot      from '../assets/hero/discord-bot.png';
import heroAiSaas          from '../assets/hero/ai-saas.gif';
import heroAiVoiceAgent    from '../assets/hero/ai-voice-agent.gif';

const CATEGORY_HERO_IMAGES: Record<string, string> = {
  'web-design': heroWebDesign,
  'app-development': heroAppDevelopment,
  'logo-mascot': heroLogoMascot,
  // 'stream-overlays': heroStreamOverlays,
  'nft': heroNft,
  // 'digital-marketing': heroDigitalMarketing,
  // 'furry-art': heroFurryArt,
  // 'comic-books': heroComicBooks,
  // 'e-books': heroEBooks,
  'tattoo-clothing': heroTattooClothing,
  'emote-banner': heroEmoteBanner,
  // 'game-dev': heroGameDev,
  // 'discord-bot': heroDiscordBot,
  'ai-saas': heroAiSaas,
  'ai-voice-agent': heroAiVoiceAgent,
};





// ==========================================
// LOCAL PORTFOLIO IMAGE LOADER (Vite glob — auto-load from folders)
// ==========================================
type EagerModules = Record<string, { default: string }>;
const loadFolder = (modules: EagerModules): string[] => Object.values(modules).map((m) => m.default);

const IMG = {
  webDesign:        loadFolder(import.meta.glob('../assets/portfolio/web-design/*.{png,jpg,jpeg,webp}', { eager: true })),
  appDevelopment:   loadFolder(import.meta.glob('../assets/portfolio/app-development/*.{png,jpg,jpeg,webp}', { eager: true })),
  logoLogo:         loadFolder(import.meta.glob('../assets/portfolio/logo-mascot/logo/*.{png,jpg,jpeg,webp}', { eager: true })),
  logoMascot:       loadFolder(import.meta.glob('../assets/portfolio/logo-mascot/mascot/*.{png,jpg,jpeg,webp}', { eager: true })),
  emoteBanner:      loadFolder(import.meta.glob('../assets/portfolio/emote-banner/*.{png,jpg,jpeg,webp}', { eager: true })),
  tattooClothing:   loadFolder(import.meta.glob('../assets/portfolio/tattoo-clothing/*.{png,jpg,jpeg,webp}', { eager: true })),
  nftBull1:         loadFolder(import.meta.glob('../assets/portfolio/nft/bull-1/*.{png,jpg,jpeg,webp}', { eager: true })),
  nftBull2:         loadFolder(import.meta.glob('../assets/portfolio/nft/bull-2/*.{png,jpg,jpeg,webp}', { eager: true })),
  nftFemale:        loadFolder(import.meta.glob('../assets/portfolio/nft/female/*.{png,jpg,jpeg,webp}', { eager: true })),
  nftMale:          loadFolder(import.meta.glob('../assets/portfolio/nft/male/*.{png,jpg,jpeg,webp}', { eager: true })),
  nftMermad:        loadFolder(import.meta.glob('../assets/portfolio/nft/mermad/*.{png,jpg,jpeg,webp}', { eager: true })),
  nftMonkey:        loadFolder(import.meta.glob('../assets/portfolio/nft/monkey/*.{png,jpg,jpeg,webp}', { eager: true })),
  streamGaming:     loadFolder(import.meta.glob('../assets/portfolio/stream-overlays/gaming/*.{png,jpg,jpeg,webp}', { eager: true })),
  streamVtuber:     loadFolder(import.meta.glob('../assets/portfolio/stream-overlays/vtuber/*.{png,jpg,jpeg,webp}', { eager: true })),
  streamEmotes:     loadFolder(import.meta.glob('../assets/portfolio/stream-overlays/emotes/*.{png,jpg,jpeg,webp}', { eager: true })),
  digitalMarketing: loadFolder(import.meta.glob('../assets/portfolio/digital-marketing/*.{png,jpg,jpeg,webp}', { eager: true })),
  videoAnimation:   loadFolder(import.meta.glob('../assets/portfolio/video-animation/*.{png,jpg,jpeg,webp}', { eager: true })),
  seoOptimization:  loadFolder(import.meta.glob('../assets/portfolio/seo-optimization/*.{png,jpg,jpeg,webp}', { eager: true })),
  contentCreation:  loadFolder(import.meta.glob('../assets/portfolio/content-creation/*.{png,jpg,jpeg,webp}', { eager: true })),
  socialBranding:   loadFolder(import.meta.glob('../assets/portfolio/social-branding/*.{png,jpg,jpeg,webp}', { eager: true })),
  furryArt:         loadFolder(import.meta.glob('../assets/portfolio/furry-art/*.{png,jpg,jpeg,webp}', { eager: true })),
  comicBooks:       loadFolder(import.meta.glob('../assets/portfolio/comic-books/*.{png,jpg,jpeg,webp}', { eager: true })),
  eBooks:           loadFolder(import.meta.glob('../assets/portfolio/e-books/*.{png,jpg,jpeg,webp}', { eager: true })),
  indieGame:        loadFolder(import.meta.glob('../assets/portfolio/indie-game/*.{png,jpg,jpeg,webp}', { eager: true })),
  discordBot:       loadFolder(import.meta.glob('../assets/portfolio/discord-bot/*.{png,jpg,jpeg,webp}', { eager: true })),
  aiSaas:           loadFolder(import.meta.glob('../assets/portfolio/ai-saas/*.{png,jpg,jpeg,webp}', { eager: true })),
  aiVoiceAgent:     loadFolder(import.meta.glob('../assets/portfolio/ai-voice-agent/*.{png,jpg,jpeg,webp}', { eager: true })),
  gameDev:          loadFolder(import.meta.glob('../assets/portfolio/game-dev/*.{png,jpg,jpeg,webp}', { eager: true })),
};

// Fallback agar folder khali ho
const FB = ['1618005182384-a83a8bd57fbe','1634017839464-5c339ebe3cb4','1550745165-9bc0b252726f','1626785774573-4b799315345d','1607604276583-eef5d076aa5f','1578632767115-351597cf2477'];
const fallback = (n: number) => Array.from({ length: n }, (_, i) => `https://images.unsplash.com/photo-${FB[i % FB.length]}?auto=format&fit=crop&w=800&q=80`);
const useImgs = (local: string[], n = 20) => (local.length >= 4 ? local : fallback(n));

const CATEGORY_PROJECT_GALLERIES: Record<string, string[]> = {
  'web-design': useImgs(IMG.webDesign), 'app-development': useImgs(IMG.appDevelopment),
  'logo-mascot': useImgs(IMG.logoLogo), 'stream-overlays': useImgs(IMG.streamGaming),
  'nft': useImgs(IMG.nftBull1), 'digital-marketing': useImgs(IMG.digitalMarketing),
  'furry-art': useImgs(IMG.furryArt), 'comic-books': useImgs(IMG.comicBooks),
  'e-books': useImgs(IMG.eBooks), 'tattoo-clothing': useImgs(IMG.tattooClothing),
  'emote-banner': useImgs(IMG.emoteBanner), 'game-dev': useImgs(IMG.gameDev),
  'discord-bot': useImgs(IMG.discordBot), 'ai-saas': useImgs(IMG.aiSaas),
  'ai-voice-agent': useImgs(IMG.aiVoiceAgent), 'video-animation': useImgs(IMG.videoAnimation),
  'seo-optimization': useImgs(IMG.seoOptimization), 'content-creation': useImgs(IMG.contentCreation),
  'social-branding': useImgs(IMG.socialBranding),
};

const NFT_PORTFOLIO_SECTIONS = [
  { id: 'nft-bull-1', title: 'BULL COLLECTION - SERIES 1', subtitle: 'Original Bull NFT Character Designs', images: useImgs(IMG.nftBull1) },
  { id: 'nft-bull-2', title: 'BULL COLLECTION - SERIES 2', subtitle: 'Extended Bull Variants & Rare Editions', images: useImgs(IMG.nftBull2) },
  { id: 'nft-female', title: 'FEMALE CHARACTER SERIES', subtitle: 'Female NFT Character Designs', images: useImgs(IMG.nftFemale) },
  { id: 'nft-male', title: 'MALE CHARACTER SERIES', subtitle: 'Male NFT Character Designs', images: useImgs(IMG.nftMale) },
  { id: 'nft-mermad', title: 'MERMAD COLLECTION', subtitle: 'Mermad NFT Series', images: useImgs(IMG.nftMermad) },
  { id: 'nft-monkey', title: 'MONKEY APE COLLECTION', subtitle: 'Ape & Monkey NFT Series', images: useImgs(IMG.nftMonkey) },
];

const LOGO_MASCOT_PORTFOLIO_SECTIONS = [
  { id: 'logo-portfolio', title: 'LOGO DESIGN PORTFOLIO', subtitle: 'Brand Identity & Logo Creations', images: useImgs(IMG.logoLogo) },
  { id: 'mascot-portfolio', title: 'MASCOT DESIGN PORTFOLIO', subtitle: 'Character Mascot & Brand Mascot Art', images: useImgs(IMG.logoMascot) },
];

const STREAM_PORTFOLIO_SECTIONS = [
  { id: 'stream-overlay-1', title: 'GAMING OVERLAY DESIGNS', subtitle: 'FPS & Battle Royale Stream Overlays', images: useImgs(IMG.streamGaming) },
  { id: 'stream-overlay-2', title: 'VTUBER & ANIME OVERLAYS', subtitle: 'Anime Style Stream Packages', images: useImgs(IMG.streamVtuber) },
  { id: 'stream-emotes', title: 'EMOTES & BADGES COLLECTION', subtitle: 'Twitch Emotes & Subscriber Badges', images: useImgs(IMG.streamEmotes) },
];





// ==========================================
// ALL STUDIO SERVICES FOR CONTACT DROPDOWN
// ==========================================
const STUDIO_SERVICES_LIST = [
  'Website Design & Development',
  'App Development',
  'Logo & Brand Identity',
  'Furry Art & Character Design',
  'VTuber Model & Live2D Rigging',
  'Stream Overlays & HUDs',
  'Comic Book & Graphic Novel',
  'eBook Cover & Formatting',
  '3D Asset & Game Props',
  'Anime & Manga Illustration',
  'NFT Art Collection',
  'Digital Marketing & SEO Strategy',
  'Tattoo & Apparel Design',
  'Sound Design & OST Compositions',
  '3D Animation & Video Trailers',
  'Discord Bot Development',
  'AI SaaS Product Development',
  'AI Voice Agent & Multilingual Bot',
  'Game Development (2D/3D)',
];

// ==========================================
// SERVICE-SPECIFIC EXTRA CONTENT
// ==========================================
const SERVICE_EXTRA_CONTENT: Record<string, { sections: any[] }> = {
  'web-design': {
    sections: [
      {
        id: 'web-tech-stack',
        title: 'Technology Stack & Tools',
        icon: 'Code',
        content: 'We utilize cutting-edge technologies including React, Next.js, Vue.js, and custom WebGL implementations. Our development pipeline ensures W3C-compliant, SEO-optimized, and lightning-fast websites.',
        features: ['React / Next.js / Vue.js', 'Tailwind CSS & SCSS', 'Three.js & WebGL', 'Headless CMS Integration', 'AWS / Vercel Deployment', 'Performance Optimization'],
      },
      {
        id: 'web-process',
        title: 'Our Development Process',
        icon: 'Layers',
        content: 'From wireframing to deployment, we follow an agile methodology with daily progress updates and milestone-based delivery.',
        features: ['Discovery & Research Phase', 'Wireframing & Prototyping', 'UI/UX Design Approval', 'Frontend Development', 'Backend Integration', 'Testing & QA', 'Deployment & Launch'],
      },
    ],
  },
  'app-development': {
    sections: [
      {
        id: 'app-platforms',
        title: 'Supported Platforms',
        icon: 'Smartphone',
        content: 'We build native and cross-platform applications for iOS, Android, and Web with unified codebases using Flutter and React Native.',
        features: ['iOS Native (Swift)', 'Android Native (Kotlin)', 'Flutter Cross-Platform', 'React Native', 'Progressive Web Apps', 'Backend API Development'],
      },
      {
        id: 'app-features',
        title: 'Core Features We Implement',
        icon: 'Cpu',
        content: 'From authentication to real-time features, we implement enterprise-grade functionality in every application.',
        features: ['Firebase Authentication', 'Real-time Database', 'Push Notifications', 'In-App Purchases', 'Payment Gateway Integration', 'Analytics & Crash Reporting', 'Offline Mode Support'],
      },
    ],
  },
  'logo-mascot': {
    sections: [
      {
        id: 'logo-process',
        title: 'Logo Design Process',
        icon: 'PenTool',
        content: 'Our logo design process involves deep brand research, multiple concept iterations, and refined vector deliverables.',
        features: ['Brand Research & Discovery', 'Mood Board Creation', 'Initial Concept Sketches', 'Digital Vector Refinement', 'Color Palette Development', 'Typography Selection', 'Final Delivery Package'],
      },
    ],
  },
  'nft': {
    sections: [
      {
        id: 'nft-collections',
        title: 'NFT Collection Services',
        icon: 'ImageIcon',
        content: 'We create complete NFT collections with unique traits, rarity systems, and metadata generation for major marketplaces.',
        features: ['Character Base Design', 'Trait Layer Creation', 'Rarity System Setup', 'Metadata Generation', 'Smart Contract Ready Assets', 'Marketplace Optimization'],
      },
    ],
  },
  'stream-overlays': {
    sections: [
      {
        id: 'stream-compatibility',
        title: 'Streaming Platform Compatibility',
        icon: 'Tv',
        content: 'Our overlays are designed for OBS, Streamlabs, XSplit, and all major streaming platforms with easy one-click import.',
        features: ['OBS Studio Compatible', 'Streamlabs Integration', 'XSplit Support', 'Twitch Extensions', 'YouTube Live Ready', 'Custom Scene Transitions'],
      },
    ],
  },
  'digital-marketing': {
    sections: [
      {
        id: 'marketing-channels',
        title: 'Marketing Channels We Master',
        icon: 'TrendingUp',
        content: 'Multi-channel digital marketing strategies that drive real conversions and measurable ROI.',
        features: ['Google Ads (Search & Display)', 'Meta Ads (Facebook & Instagram)', 'TikTok Advertising', 'LinkedIn B2B Campaigns', 'Email Marketing Automation', 'Influencer Partnerships'],
      },
    ],
  },
  'furry-art': {
    sections: [
      {
        id: 'furry-styles',
        title: 'Art Styles Available',
        icon: 'Palette',
        content: 'From cartoon to realistic, we offer multiple art styles to match your character vision perfectly.',
        features: ['Cartoon / Toon Style', 'Semi-Realistic', 'Full Realistic', 'Anime / Manga Style', 'Chibi / Kawaii', 'Reference Sheet Design'],
      },
    ],
  },
  'comic-books': {
    sections: [
      {
        id: 'comic-production',
        title: 'Comic Production Pipeline',
        icon: 'BookOpen',
        content: 'Full comic book production from script to print-ready files, including lettering and color work.',
        features: ['Script & Storyboard', 'Pencil Sketches', 'Inking & Line Art', 'Color & Shading', 'Lettering & SFX', 'Print-Ready PDF Export', 'Webtoon Format Export'],
      },
    ],
  },
};

// ==========================================
// DETAILED FEATURE & PACKAGE INTERFACES
// ==========================================
export interface DetailedFeature {
  text: string;
  included: boolean;
}

export interface DetailedPackage {
  id: string;
  name: string;
  price: number;
  isMostBoarded?: boolean;
  classTag: string;
  features: DetailedFeature[];
  deliveryTime: string;
  revisions: string;
}


const getDetailedPackagesForCategory = (slug: string): DetailedPackage[] => {
  const s = getServicePricing(slug);
  
  // ✅ DYNAMIC MOST POPULAR LOGIC
  const HIGH_PRICE_THRESHOLD = 500;
  const isHighPriced = s ? s.tiers[0].price >= HIGH_PRICE_THRESHOLD : false;

  if (!s) {
    // Fallback generic (Defaulting to Low Price logic: Classic is popular)
    return [
      { id: slug + '-p1', name: 'Basic Tier', price: 100, classTag: 'BASIC v1.0', deliveryTime: '4 Days', revisions: '2 Revisions', isMostBoarded: false, features: [{ text: 'Custom Asset Design', included: true }, { text: 'High-Res Exports', included: true }, { text: 'Commercial License', included: true }] },
      { id: slug + '-p2', name: 'Classic Tier', price: 200, classTag: 'CLASSIC v2.0', deliveryTime: '6 Days', revisions: '5 Revisions', isMostBoarded: true, features: [{ text: 'Custom Asset Design', included: true }, { text: 'High-Res Exports', included: true }, { text: 'Commercial License', included: true }, { text: 'Source Files', included: true }] },
      { id: slug + '-p3', name: 'Premium Tier', price: 350, classTag: 'PREMIUM v3.0', deliveryTime: '8 Days', revisions: '15 Revisions', isMostBoarded: false, features: [{ text: 'Complete Package', included: true }, { text: 'Source Files', included: true }, { text: 'Commercial + Resale', included: true }] },
    ];
  }

  const mk = (i: 0 | 1 | 2, name: string, tag: string, featured: boolean): DetailedPackage => ({
    id: `${s.slug}-p${i + 1}`,
    name,
    price: s.tiers[i].price,
    classTag: tag,
    deliveryTime: s.tiers[i].delivery,
    revisions: `${s.tiers[i].revisions} Revisions`,
    isMostBoarded: featured,
    features: s.tiers[i].features,
  });

  return [
    mk(0, 'Basic Tier', 'BASIC v1.0', false),            // ❌ Basic is NEVER most popular
    mk(1, 'Classic Tier', 'CLASSIC v2.0', !isHighPriced), // ✅ Classic is popular for LOW-priced services (< $500)
    mk(2, 'Premium Tier', 'PREMIUM v3.0', isHighPriced),  // ✅ Premium is popular for HIGH-priced services (>= $500)
  ];
};

// Astronomical Canvas Background with Floating Astronauts & Orbital Rings
const AstronomicalHeroCanvas: React.FC = () => {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 600);
    
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement?.clientHeight || 600;
    };
    window.addEventListener('resize', handleResize);
    
    const stars = Array.from({ length: 110 }, () => ({
      x: Math.random() * width, y: Math.random() * height,
      radius: Math.random() * 1.8 + 0.4, alpha: Math.random(),
      speed: Math.random() * 0.02 + 0.005,
      color: ['#a855f7', '#06b6d4', '#e0e7ff', '#f43f5e', '#fbbf24'][Math.floor(Math.random() * 5)]
    }));
    
    const fireballs = [
      { x: -50, y: height * 0.15, speedX: 2.2, speedY: 1.1, size: 4, tailLength: 45 },
      { x: width * 0.2, y: -40, speedX: 1.8, speedY: 1.4, size: 5, tailLength: 60 },
      { x: -100, y: height * 0.45, speedX: 3.0, speedY: 1.2, size: 3.5, tailLength: 50 }
    ];
    
    // Floating Astronauts
    const astronauts = [
      { x: width * 0.3, y: height * 0.3, size: 20, angle: 0, speedX: 0.3, speedY: 0.2 },
      { x: width * 0.7, y: height * 0.6, size: 15, angle: 2, speedX: -0.25, speedY: 0.3 },
      { x: width * 0.5, y: height * 0.25, size: 18, angle: 1, speedX: 0.2, speedY: -0.25 }
    ];
    
    // Circular Orbital Rings
    const orbitalRings = [
      { x: width * 0.5, y: height * 0.5, radius: 150, speed: 0.003, angle: 0, color: 'rgba(168, 85, 247, 0.15)' },
      { x: width * 0.5, y: height * 0.5, radius: 220, speed: -0.002, angle: 1, color: 'rgba(6, 182, 212, 0.1)' },
      { x: width * 0.6, y: height * 0.4, radius: 100, speed: 0.004, angle: 2, color: 'rgba(236, 72, 153, 0.12)' }
    ];
    
    let globalTime = 0;
    
    const drawAstronaut = (x: number, y: number, size: number, rotation: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      const glow = ctx.createRadialGradient(0, 0, size * 0.3, 0, 0, size * 1.5);
      glow.addColorStop(0, 'rgba(168, 85, 247, 0.3)');
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(0, 0, size * 1.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e2e8f0'; ctx.shadowBlur = 15; ctx.shadowColor = '#a855f7';
      ctx.beginPath(); ctx.arc(0, -size * 0.2, size * 0.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#06b6d4'; ctx.shadowColor = '#06b6d4';
      ctx.beginPath(); ctx.arc(0, -size * 0.2, size * 0.35, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f1f5f9';
      ctx.beginPath(); ctx.ellipse(0, size * 0.4, size * 0.4, size * 0.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    };
    
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      globalTime += 0.015;
      
      const grad = ctx.createRadialGradient(width * 0.75, height * 0.8, 10, width * 0.75, height * 0.8, width * 0.5);
      grad.addColorStop(0, 'rgba(168, 85, 247, 0.12)');
      grad.addColorStop(0.5, 'rgba(6, 182, 212, 0.06)');
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
      
      // Draw Orbital Rings
      orbitalRings.forEach((ring) => {
        ring.angle += ring.speed;
        ctx.save();
        ctx.translate(ring.x, ring.y);
        ctx.rotate(ring.angle);
        ctx.beginPath();
        ctx.ellipse(0, 0, ring.radius, ring.radius * 0.4, 0, 0, Math.PI * 2);
        ctx.strokeStyle = ring.color;
        ctx.lineWidth = 1.5;
        ctx.setLineDash([10, 15]);
        ctx.stroke();
        ctx.restore();
      });
      
      // Draw Floating Astronauts
      astronauts.forEach((astro, idx) => {
        astro.x += astro.speedX + Math.sin(globalTime + idx) * 0.5;
        astro.y += astro.speedY + Math.cos(globalTime * 0.8 + idx) * 0.5;
        if (astro.x < -50) astro.x = width + 50;
        if (astro.x > width + 50) astro.x = -50;
        if (astro.y < -50) astro.y = height + 50;
        if (astro.y > height + 50) astro.y = -50;
        const floatOffset = Math.sin(globalTime * 2 + idx) * 5;
        drawAstronaut(astro.x, astro.y + floatOffset, astro.size, astro.angle + Math.sin(globalTime) * 0.1);
      });
      
      // Fireballs
      fireballs.forEach((fb) => {
        fb.x += fb.speedX; fb.y += fb.speedY;
        if (fb.x > width + 100 || fb.y > height + 100) { fb.x = -80; fb.y = Math.random() * (height * 0.6); }
        const tailGrad = ctx.createLinearGradient(fb.x, fb.y, fb.x - fb.speedX * fb.tailLength, fb.y - fb.speedY * fb.tailLength);
        tailGrad.addColorStop(0, 'rgba(249, 115, 22, 0.9)');
        tailGrad.addColorStop(0.3, 'rgba(239, 68, 68, 0.6)');
        tailGrad.addColorStop(0.8, 'rgba(168, 85, 247, 0.2)');
        tailGrad.addColorStop(1, 'transparent');
        ctx.save();
        ctx.strokeStyle = tailGrad; ctx.lineWidth = fb.size; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(fb.x, fb.y); ctx.lineTo(fb.x - fb.speedX * fb.tailLength, fb.y - fb.speedY * fb.tailLength); ctx.stroke();
        ctx.fillStyle = '#fef08a'; ctx.shadowBlur = 12; ctx.shadowColor = '#f97316';
        ctx.beginPath(); ctx.arc(fb.x, fb.y, fb.size * 1.2, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      });
      
      // Stars
      stars.forEach((star) => {
        star.alpha += star.speed;
        if (star.alpha > 1 || star.alpha < 0.1) star.speed = -star.speed;
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, star.alpha));
        ctx.fillStyle = star.color; ctx.shadowBlur = 6; ctx.shadowColor = star.color;
        ctx.beginPath(); ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      });
      
      animationFrameId = requestAnimationFrame(render);
    };
    
    render();
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);
  
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />;
};

// ==========================================
// SCROLL ANIMATION HOOK
// ==========================================
const useScrollAnimation = (threshold: number = 0.1) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold }
    );

    const current = ref.current;
    if (current) observer.observe(current);

    return () => {
      if (current) observer.unobserve(current);
    };
  }, [threshold]);

  return { ref, isVisible };
};

// ==========================================
// ANIMATED SECTION WRAPPER
// ==========================================
const AnimatedSection: React.FC<{
  children: React.ReactNode;
  animationType?: 'from-left' | 'from-right' | 'from-bottom' | 'from-top' | 'fade-in' | 'scale-in';
  delay?: number;
  className?: string;
}> = ({ children, animationType = 'from-bottom', delay = 0, className = '' }) => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  const animationClasses: Record<string, string> = {
    'from-left': 'translate-x-[-100px] opacity-0',
    'from-right': 'translate-x-[100px] opacity-0',
    'from-bottom': 'translate-y-[80px] opacity-0',
    'from-top': 'translate-y-[-80px] opacity-0',
    'fade-in': 'opacity-0',
    'scale-in': 'scale-90 opacity-0',
  };

  const visibleClass = 'translate-x-0 translate-y-0 opacity-100 scale-100';

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isVisible ? visibleClass : animationClasses[animationType]
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// ==========================================
// ANIMATED IMAGE CARD
// ==========================================
// ==========================================
// ANIMATED IMAGE CARD (shake + blink on hover, NO purple overlay)
// ==========================================
const AnimatedImageCard: React.FC<{
  src: string;
  alt: string;
  index: number;
  onClick: () => void;
}> = ({ src, alt, index, onClick }) => {
  const { ref, isVisible } = useScrollAnimation(0.05);

  const animationTypes: Array<'from-left' | 'from-right' | 'from-bottom' | 'from-top' | 'fade-in' | 'scale-in'> = [
    'from-left', 'from-right', 'from-bottom', 'from-top', 'fade-in', 'scale-in',
  ];
  const animType = animationTypes[index % animationTypes.length];
  const delay = (index % 6) * 80;

  const animationClasses: Record<string, string> = {
    'from-left': 'translate-x-[-100px] opacity-0',
    'from-right': 'translate-x-[100px] opacity-0',
    'from-bottom': 'translate-y-[80px] opacity-0',
    'from-top': 'translate-y-[-80px] opacity-0',
    'fade-in': 'opacity-0',
    'scale-in': 'scale-90 opacity-0',
  };

  return (
    <div
      ref={ref}
      className={`aura-protected-wrap transition-all duration-600 ease-out ${
        isVisible ? 'translate-x-0 translate-y-0 opacity-100 scale-100' : animationClasses[animType]
      }`}
      style={{ transitionDelay: `${delay}ms` }}
      onClick={onClick}
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
    >
      {/* svc-pf-card = hover pe one-shot shake + blink, protected from right-click / open in new tab */}
      <div className="svc-pf-card relative w-full aspect-square overflow-hidden cursor-pointer aura-protected-wrap">
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover aura-protected-img"
          loading="lazy"
          draggable={false}
        />
      </div>
    </div>
  );
};

// ==========================================
// MAIN SERVICE VIEW COMPONENT
// ==========================================
export const ServiceView: React.FC<ServiceViewProps> = ({
  initialSlug = 'web-design',
  onNavigateTab,
  onPrefillContact,
  addToast,
  calmMode,
  onOpenTierModal,
}) => {
  const [currentSlug, setCurrentSlug] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const urlSlug = params.get('slug');
      if (urlSlug) return urlSlug;
    }
    return initialSlug;
  });

  useEffect(() => {
    if (initialSlug && initialSlug !== currentSlug) {
      setCurrentSlug(initialSlug);
    }
  }, [initialSlug]);

  const activeService = useMemo<AuraService>(() => {
    const slugLower = currentSlug.toLowerCase().trim();
    if (slugLower === 'webdev' || slugLower === '3d-website' || slugLower === 'web-design' || slugLower === 'website') {
      return AURA_SERVICES.find((s) => s.slug === 'web-design') || AURA_SERVICES[0];
    }
    if (slugLower === 'app-dev' || slugLower === 'appdev' || slugLower === 'app-development') {
      return AURA_SERVICES.find((s) => s.slug === 'app-development') || AURA_SERVICES[1];
    }
    if (slugLower === 'logo' || slugLower === 'mascot' || slugLower === 'logo-mascot' || slugLower === 'branding') {
      return AURA_SERVICES.find((s) => s.slug === 'logo-mascot') || AURA_SERVICES[2];
    }
    if (slugLower === 'nft-dev' || slugLower === 'nft-development' || slugLower === 'nft') {
      return AURA_SERVICES.find((s) => s.slug === 'nft') || AURA_SERVICES[4];
    }
    if (slugLower === 'stream' || slugLower === 'overlays' || slugLower === 'stream-overlays' || slugLower === 'vtuber') {
      return AURA_SERVICES.find((s) => s.slug === 'stream-overlays') || AURA_SERVICES[3];
    }
    if (slugLower === 'marketing' || slugLower === 'digital-marketing') {
      return AURA_SERVICES.find((s) => s.slug === 'digital-marketing') || AURA_SERVICES[5];
    }
    if (slugLower === 'furry-art' || slugLower === 'anime' || slugLower === 'illustration') {
      return AURA_SERVICES.find((s) => s.slug === 'furry-art') || AURA_SERVICES[6];
    }
    if (slugLower === 'comic-books' || slugLower === 'comics') {
      return AURA_SERVICES.find((s) => s.slug === 'comic-books') || AURA_SERVICES[7];
    }
    if (slugLower === 'e-books' || slugLower === 'ebooks') {
      return AURA_SERVICES.find((s) => s.slug === 'e-books') || AURA_SERVICES[8];
    }
    if (slugLower === 'tattoo-clothing' || slugLower === 'merchandise' || slugLower === '3d-assets') {
      return AURA_SERVICES.find((s) => s.slug === 'tattoo-clothing') || AURA_SERVICES[9];
    }
    return AURA_SERVICES.find((s) => s.slug === slugLower) || AURA_SERVICES[0];
  }, [currentSlug]);

  useEffect(() => {
    const handleUpdate = (e?: any) => {
      let slug: string | null = e?.detail?.slug || null;
      if (!slug && typeof window !== 'undefined') {
        const path = window.location.pathname;
        if (path.startsWith('/services/') || path.startsWith('/service/')) {
          slug = path.split('/services/')[1] || path.split('/service/')[1] || null;
        }
      }
      if (!slug) {
        const hash = window.location.hash;
        if (hash.includes('slug=')) {
          slug = hash.split('slug=')[1]?.split('&')[0] || null;
        }
      }
      if (!slug) {
        const params = new URLSearchParams(window.location.search);
        slug = params.get('slug');
      }
      if (slug) {
        setCurrentSlug(slug);
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }
    };
    handleUpdate();
    window.addEventListener('popstate', handleUpdate);
    window.addEventListener('auraSlugChange', handleUpdate);
    return () => {
      window.removeEventListener('popstate', handleUpdate);
      window.removeEventListener('auraSlugChange', handleUpdate);
    };
  }, []);

  useEffect(() => {
    if (activeService) {
      document.title = `Aura Artistry | ${activeService.title}`;
    }
  }, [activeService]);



  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxImages, setLightboxImages] = useState<string[]>([]);
  const [lightboxSectionTitle, setLightboxSectionTitle] = useState('');
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [isDraggingImage, setIsDraggingImage] = useState<boolean>(false);

  const modalScrollRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const pinchStateRef = useRef<{ dist: number; startZoom: number } | null>(null);
  const suppressNextZoomClickRef = useRef<boolean>(false);

  const clampZoom = (val: number) => Math.min(3.5, Math.max(0.5, Math.round(val * 100) / 100));

  const resetZoomAndScroll = useCallback(() => {
    setZoomLevel(1);
    setIsDraggingImage(false);
    dragStateRef.current = null;
    if (modalScrollRef.current) {
      modalScrollRef.current.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    setZoomLevel(1);
    setIsDraggingImage(false);
    dragStateRef.current = null;
    if (modalScrollRef.current) {
      modalScrollRef.current.scrollTop = 0;
      modalScrollRef.current.scrollLeft = 0;
    }
  }, [lightboxIndex]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [lightboxIndex]);

  const currentProjectImages = useMemo<string[]>(() => {
    const customList = CATEGORY_PROJECT_GALLERIES[activeService.slug];
    if (customList && customList.length > 0) return customList;
    if (activeService.portfolio && activeService.portfolio.length > 0) {
      return activeService.portfolio.map((item, idx) =>
        `https://images.unsplash.com/photo-${1547658719 + idx * 1000}?auto=format&fit=crop&w=800&q=80`
      );
    }
    return CATEGORY_PROJECT_GALLERIES['web-design'];
  }, [activeService]);

  const getPortfolioSections = () => {
    const slugLower = activeService.slug.toLowerCase();
    if (slugLower === 'nft') return NFT_PORTFOLIO_SECTIONS;
    if (slugLower === 'logo-mascot') return LOGO_MASCOT_PORTFOLIO_SECTIONS;
    if (slugLower === 'stream-overlays') return STREAM_PORTFOLIO_SECTIONS;
    return [
      {
        id: `${slugLower}-portfolio`,
        title: `${activeService.title} PORTFOLIO`,
        subtitle: `Our Latest ${activeService.title} Work`,
        images: currentProjectImages,
      },
    ];
  };

  const portfolioSections = useMemo(() => getPortfolioSections(), [activeService, currentProjectImages]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev !== null ? (prev - 1 + lightboxImages.length) % lightboxImages.length : 0));
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev !== null ? (prev + 1) % lightboxImages.length : 0));
      } else if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === '+' || e.key === '=') {
        setZoomLevel((z) => clampZoom(z + 0.25));
      } else if (e.key === '-') {
        setZoomLevel((z) => clampZoom(z - 0.25));
      } else if (e.key === '0') {
        resetZoomAndScroll();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, lightboxImages.length, resetZoomAndScroll]);

  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');

  const categoryPackages = useMemo(() => {
    return getDetailedPackagesForCategory(activeService.slug);
  }, [activeService]);

  const serviceExtraContent = SERVICE_EXTRA_CONTENT[activeService.slug];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

 // --- Contact Form State ---
const [contactName, setContactName] = useState('');
const [contactEmail, setContactEmail] = useState('');
const [contactPhone, setContactPhone] = useState('');
const [contactDiscord, setContactDiscord] = useState('');
const [contactInstagram, setContactInstagram] = useState('');
const [contactFacebook, setContactFacebook] = useState('');
const [contactMessage, setContactMessage] = useState('');

// --- Validation State ---
const [formErrors, setFormErrors] = useState<Record<string, string>>({});
const [touchedFields, setTouchedFields] = useState<Record<string, boolean>>({});
const [isSubmitting, setIsSubmitting] = useState(false);
const [isSubmitted, setIsSubmitted] = useState(false);

// Auto-selected service (No dropdown needed)
const selectedServiceName = activeService.title;

// --- Validation Functions ---
const validatePhone = (value: string): string => {
  if (!value.trim()) return 'Phone number is required.';
  const cleaned = value.replace(/[\s\-\(\)\+]/g, '');
  if (!/^\d{7,15}$/.test(cleaned)) return 'Enter a valid phone number (7-15 digits). e.g. +1 234 567 8900';
  return '';
};

const validateEmail = (value: string): string => {
  if (!value.trim()) return 'Email is required.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Enter a valid email address.';
  return '';
};

const validateField = (fieldName: string, value: string): string => {
  switch (fieldName) {
    case 'name':
      if (!value.trim()) return 'Name is required.';
      if (value.trim().length < 2) return 'Name must be at least 2 characters.';
      return '';
    case 'email': return validateEmail(value);
    case 'phone': return validatePhone(value);
    case 'discord':
      if (!value.trim()) return 'Discord ID / Username is required.';
      return '';
    case 'instagram':
      if (!value.trim()) return 'Instagram handle / profile link is required.';
      return '';
    case 'facebook':
      if (!value.trim()) return 'Facebook profile link is required.';
      return '';
    case 'message':
      if (!value.trim()) return 'Project details are required.';
      if (value.trim().length < 20) return `Please write at least 20 characters (${value.trim().length}/20).`;
      return '';
    default: return '';
  }
};

const handleBlur = (fieldName: string, value: string) => {
  setTouchedFields(prev => ({ ...prev, [fieldName]: true }));
  const error = validateField(fieldName, value);
  setFormErrors(prev => ({ ...prev, [fieldName]: error }));
};

const handleChangeWithValidation = (fieldName: string, value: string, setter: (v: string) => void) => {
  setter(value);
  if (touchedFields[fieldName]) {
    const error = validateField(fieldName, value);
    setFormErrors(prev => ({ ...prev, [fieldName]: error }));
  }
};

const inputClass = (fieldName: string) => {
  const hasError = touchedFields[fieldName] && formErrors[fieldName];
  return `w-full bg-[#0A0612] border rounded-2xl p-3.5 text-sm text-white placeholder-gray-500 focus:outline-none font-mono-code transition-all ${
    hasError ? 'border-red-500 shadow-[0_0_8px_rgba(239,68,68,0.3)]' : 'border-white/15 focus:border-purple-400'
  }`;
};

const ErrorMsg = ({ fieldName }: { fieldName: string }) => {
  if (!touchedFields[fieldName] || !formErrors[fieldName]) return null;
  return (
    <div className="flex items-center gap-1 mt-1 text-[10px] text-red-400 font-mono-code">
      <AlertCircle className="w-3 h-3 shrink-0" /><span>{formErrors[fieldName]}</span>
    </div>
  );
};

// --- Submit Contact Form with Google Sheets Integration ---
const handleContactSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  const fieldsToValidate: Record<string, string> = {
    name: contactName, email: contactEmail, phone: contactPhone,
    discord: contactDiscord, instagram: contactInstagram, facebook: contactFacebook,
    message: contactMessage
  };
  
  const newErrors: Record<string, string> = {};
  const newTouched: Record<string, boolean> = {};
  let hasError = false;
  
  Object.entries(fieldsToValidate).forEach(([key, value]) => {
    newTouched[key] = true;
    const error = validateField(key, value);
    if (error) { newErrors[key] = error; hasError = true; }
  });
  
  setTouchedFields(newTouched);
  setFormErrors(newErrors);
  if (hasError) return;
  
  setIsSubmitting(true);
  
  try {
    await fetch(CONTACT_FORM_API_URL, {
      method: 'POST', mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service: selectedServiceName,
        name: contactName, email: contactEmail, phone: contactPhone,
        discord: contactDiscord, instagram: contactInstagram, facebook: contactFacebook,
        message: contactMessage,
        source: 'service_page_contact_form',
        timestamp: new Date().toISOString()
      }),
    });
    
    setIsSubmitted(true);
    addToast('success', 'Transmission Sent!', `Thank you ${contactName}! Your inquiry for ${selectedServiceName} has been received.`);
    
    setTimeout(() => {
      setContactName(''); setContactEmail(''); setContactPhone('');
      setContactDiscord(''); setContactInstagram(''); setContactFacebook('');
      setContactMessage(''); setFormErrors({}); setTouchedFields({});
      setIsSubmitted(false);
    }, 4000);
  } catch (error) {
    addToast('info', 'Submission Received', 'Your message has been saved locally.');
    setIsSubmitted(true);
  } finally {
    setIsSubmitting(false);
  }
};

  const categoryHeroImage = CATEGORY_HERO_IMAGES[activeService.slug] || CATEGORY_HERO_IMAGES['web-design'];

  const iconMap: Record<string, React.ReactNode> = {
    Code: <Code className="w-6 h-6 text-purple-400" />,
    Layers: <Layers className="w-6 h-6 text-purple-400" />,
    Smartphone: <Smartphone className="w-6 h-6 text-purple-400" />,
    Cpu: <Cpu className="w-6 h-6 text-purple-400" />,
    PenTool: <PenTool className="w-6 h-6 text-purple-400" />,
    ImageIcon: <ImageIcon className="w-6 h-6 text-purple-400" />,
    Tv: <Tv className="w-6 h-6 text-purple-400" />,
    TrendingUp: <TrendingUp className="w-6 h-6 text-purple-400" />,
    Palette: <Palette className="w-6 h-6 text-purple-400" />,
    BookOpen: <BookOpen className="w-6 h-6 text-purple-400" />,
  };

 return (
  <div className="space-y-16 pb-24 relative overflow-hidden text-white">
      <style>{`
      @keyframes float-card {
        0%, 100% { transform: translate(0, 0); }
        25% { transform: translate(8px, -8px); }
        50% { transform: translate(-6px, 6px); }
        75% { transform: translate(6px, 8px); }
      }
      .animate-float-card {
        animation: float-card 8s ease-in-out infinite;
      }

      /* ── One-shot shake + blink on hover (same as home portfolio) ── */
      @keyframes svc-shake-once {
        0%   { transform: translateX(0)    rotate(0deg);   }
        12%  { transform: translateX(-7px) rotate(-2deg);  }
        25%  { transform: translateX(7px)  rotate(2deg);   }
        37%  { transform: translateX(-5px) rotate(-1.2deg);}
        50%  { transform: translateX(5px)  rotate(1.2deg); }
        62%  { transform: translateX(-3px) rotate(-0.5deg);}
        75%  { transform: translateX(3px)  rotate(0.5deg); }
        87%  { transform: translateX(-1px) rotate(0deg);   }
        100% { transform: translateX(0)    rotate(0deg);   }
      }


.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 10px;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(168, 85, 247, 0.5);
  border-radius: 10px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: rgba(168, 85, 247, 0.8);
}
.custom-scrollbar {
  scrollbar-width: thin;
  scrollbar-color: rgba(168, 85, 247, 0.5) rgba(255, 255, 255, 0.05);
}

      .svc-pf-card {
        transition: filter 0.25s ease;
        will-change: transform, filter;
      }
      .svc-pf-card:hover {
        animation: svc-shake-once 0.5s cubic-bezier(.36,.07,.19,.97) both;
        filter: brightness(1.18) contrast(1.12) saturate(1.25);
        z-index: 10;
      }
    `}</style>
    
    {/* Container Wrapper */}
    <div className="w-full space-y-16">
        {/* ==========================================
            1. HERO SECTION
        ========================================== */}
    <section
  id="hero-section"
  className="relative w-full min-h-0 sm:min-h-[70vh] md:min-h-[85vh] flex flex-col items-center justify-center overflow-hidden bg-[#0a0214] pt-26 sm:pt-24 pb-8 sm:pb-16 px-3 sm:px-8 border-y border-purple-500/30"
>
  <AstronomicalHeroCanvas />
  <div className="absolute inset-0 bg-[radial-gradient(#a855f7_1px,transparent_1px)] [background-size:24px_24px] opacity-20 animate-pulse pointer-events-none" />
  <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
  <div className="absolute -bottom-24 right-10 w-[400px] h-[250px] bg-pink-600/15 rounded-full blur-[100px] pointer-events-none" />

  <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-center relative z-10 my-auto">
    {/* Left Column: Text Content */}
    <div className="lg:col-span-7 space-y-4 sm:space-y-6 text-left">
      {/* Badge — compact on mobile */}
      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-[10px] sm:text-xs font-mono-code text-purple-300">
        <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-purple-400" />
        <span className="font-bold uppercase tracking-widest">
          {activeService.title}
        </span>
      </div>

      {/* Title — compact on mobile */}
      <h1 className="text-[26px] sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
        {activeService.title}
      </h1>

      {/* Description — compact on mobile */}
      <p className="text-[11px] sm:text-base lg:text-xl text-gray-300 leading-relaxed font-light max-w-2xl">
        {activeService.heroCopy || activeService.description}
      </p>

          {/* Buttons — chota text + center (mobile), left (desktop) */}
      <div className="flex items-center justify-center lg:justify-start gap-2 sm:gap-4 pt-2">
        <button
          onClick={() => scrollToSection('category-contact-section')}
          className="aura-btn-primary max-w-[200px] sm:max-w-none w-auto whitespace-nowrap px-3 sm:px-8 py-2 sm:py-4 rounded-full text-[9px] sm:text-xs font-mono-code font-bold text-white uppercase tracking-wider shadow-[0_0_30px_rgba(168,85,247,0.4)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-1 sm:gap-2.5"
        >
          <Rocket className="w-3 h-3 sm:w-4 sm:h-4 text-pink-300" />
          <span>START YOUR PROJECT</span>
        </button>
        <button
          onClick={() => scrollToSection('our-packages-section')}
          className="max-w-[150px] sm:max-w-none w-auto whitespace-nowrap px-3 sm:px-8 py-2 sm:py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 font-mono-code text-[9px] sm:text-xs font-bold text-gray-200 hover:text-white transition-all flex items-center justify-center gap-1 sm:gap-2 hover:scale-105 active:scale-95"
        >
          <span>VIEW PACKAGES</span>
          <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4 text-purple-400" />
        </button>
      </div>
    </div>

    {/* Right Column: FEATURED CATEGORY IMAGE SHOWCASE */}
    <div className="lg:col-span-5 flex items-center justify-center relative">
      <div
        className="aura-protected-wrap w-full max-w-sm sm:max-w-lg h-64 sm:h-96 lg:h-[450px] overflow-hidden relative group cursor-pointer bg-[#0A0612] rounded-xl sm:rounded-2xl animate-slide-in-curve animate-float-card"
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
      >
        <img 
          src={categoryHeroImage} 
          alt={activeService.title}
          draggable={false}
          className="w-full h-full object-cover animate-float-image filter brightness-95 group-hover:brightness-100 aura-protected-img"
          style={{ animationDelay: '0.5s' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0612] via-transparent to-transparent opacity-80 pointer-events-none" />
      </div>
    </div>
  </div>
</section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* ==========================================
              2. CATEGORY DEFINITION SECTION
          ========================================== */}
          <AnimatedSection animationType="from-bottom" delay={100}>
            <section id="category-overview-section" className="aura-glass p-8 sm:p-12 rounded-3xl border border-purple-500/30 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
                <div>
                  <span className="font-mono-code text-xs font-bold text-purple-400 uppercase tracking-widest">
                    CATEGORY DEFINITION & STUDIO CAPABILITIES
                  </span>
                  <h2 className="text-3xl font-extrabold text-white mt-1">
                    {activeService.title}
                  </h2>
                </div>
              </div>
              <div className="space-y-4 text-gray-300 text-base leading-relaxed font-light">
                <p className="text-lg text-white font-normal">
                  Aura Artistry Design Lab is specialized in creating visually stunning, highly functional, and user-friendly{' '}
                  <span className="text-purple-300 font-semibold">{activeService.title}</span> solutions tailored to transform your creative vision into digital excellence.
                </p>
                {activeService.briefParagraphs ? (
                  activeService.briefParagraphs.map((para, i) => <p key={i}>{para}</p>)
                ) : (
                  <p>
                    Our dedicated studio workflow fuses cutting-edge technical craftsmanship with high-contrast aesthetic perfection. From initial wireframes and artistic drafts to full production deployment, every asset is engineered to captivate your global audience.
                  </p>
                )}
              </div>
            </section>
          </AnimatedSection>

          {/* ==========================================
              3. SERVICE-SPECIFIC EXTRA SECTIONS
          ========================================== */}
          {serviceExtraContent && serviceExtraContent.sections.map((section: any, idx: number) => (
            <AnimatedSection key={section.id} animationType={idx % 2 === 0 ? 'from-left' : 'from-right'} delay={idx * 150}>
              <section id={section.id} className="aura-glass p-8 sm:p-10 rounded-3xl border border-purple-500/30 space-y-6">
                <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                  {iconMap[section.icon] || <Star className="w-6 h-6 text-purple-400" />}
                  <div>
                    <span className="font-mono-code text-xs font-bold text-purple-400 uppercase tracking-widest block">
                      DEEP DIVE
                    </span>
                    <h3 className="text-2xl font-extrabold text-white">
                      {section.title}
                    </h3>
                  </div>
                </div>
                <p className="text-gray-300 text-base leading-relaxed font-light">
                  {section.content}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
                  {section.features.map((feature: string, fIdx: number) => (
                    <div
                      key={fIdx}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/40 transition-colors"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span className="text-sm text-gray-200 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </section>
            </AnimatedSection>
          ))}

            {/* ==========================================
          4. PACKAGES SECTION (PRICING VIEW STYLE)
      ========================================== */}
      <AnimatedSection animationType="from-bottom" delay={100}>
        <section id="our-packages-section" className="space-y-8">
          <div className="text-center space-y-2">
            <span className="font-mono-code text-xs font-bold text-purple-400 uppercase tracking-widest px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/30">
              TRANSPARENT PRICING TIERS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Our Packages</h2>
            <p className="text-gray-400 text-sm max-w-xl mx-auto mb-15">
              Choose your class for {activeService.title}. Basic, Classic, or Premium — all with transparent pricing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {categoryPackages.map((pkg, idx) => {
              const isFeatured = pkg.isMostBoarded;
              return (
                <AnimatedSection key={pkg.id || idx} animationType={idx === 0 ? 'from-left' : idx === 2 ? 'from-right' : 'from-bottom'} delay={idx * 200}>
             <div
  className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 h-full hover:-translate-y-2 hover:shadow-2xl cursor-pointer ${
    isFeatured
      ? 'bg-gradient-to-b from-amber-950/30 to-purple-950/30 border-2 border-amber-500/60 shadow-[0_0_40px_rgba(245,158,11,0.25)] scale-105 z-10 lg:-translate-y-3'
      : 'aura-glass border border-white/15 hover:border-purple-500/40'
  }`}
>
                    {isFeatured && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-500 to-amber-300 text-black font-mono-code font-extrabold text-[10px] px-4 py-1 rounded-full uppercase tracking-widest shadow-xl flex items-center gap-1 z-10">
                        <Star className="w-3 h-3 fill-black" />
                        <span>MOST POPULAR</span>
                      </div>
                    )}
                    <div>
                      <div className={`font-mono-code text-xs uppercase tracking-widest mb-1 ${isFeatured ? 'text-amber-300' : 'text-purple-300'}`}>
                        {pkg.classTag || `${pkg.name} Tier`}
                      </div>
                      <h3 className={`text-2xl font-extrabold mt-1 ${isFeatured ? 'text-white' : 'text-white'}`}>{pkg.name}</h3>
                      <div className="mt-4 flex items-baseline gap-1 pb-6 border-b border-white/10">
                        <span className={`font-mono-code text-4xl sm:text-5xl font-extrabold ${isFeatured ? 'text-amber-300' : 'text-white'}`}>
                          ${pkg.price}
                        </span>
                        <span className="text-xs font-mono-code text-gray-400">USD</span>
                      </div>
                      <div className="mt-4 flex items-center gap-3 text-xs text-gray-400 font-mono-code mb-4">
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{pkg.deliveryTime}</span>
                        <span className="flex items-center gap-1"><RefreshCcw className="w-3 h-3" />{pkg.revisions}</span>
                      </div>
                      {/* ✅ INTERNAL SCROLL for many features */}
                      <ul className="space-y-2.5 max-h-[280px] overflow-y-auto custom-scrollbar pr-2">
                        {pkg.features.map((feat: any, fIdx: number) => {
                          const isObj = typeof feat === 'object' && feat !== null;
                          const isIncluded = isObj ? feat.included : true;
                          const featText = isObj ? feat.text : feat;
                          return (
                            <li
                              key={fIdx}
                              className={`flex items-start gap-2.5 text-xs transition-colors ${
                                isIncluded ? 'text-gray-200 font-medium' : 'text-gray-500 opacity-60'
                              }`}
                            >
                              {isIncluded ? (
                                <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${isFeatured ? 'text-amber-400' : 'text-emerald-400'}`} />
                              ) : (
                                <X className="w-4 h-4 text-gray-500 shrink-0 mt-0.5 opacity-60" />
                              )}
                              <span className={isIncluded ? '' : 'line-through decoration-gray-600'}>
                                {featText}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                    <button
                      onClick={() => {
                        const messageText = `Selected Package: ${pkg.name} ($${pkg.price} USD) for ${activeService.title}`;
                        onPrefillContact(messageText);
                        setContactMessage(messageText);
                        addToast('purple', 'Package Selected', `${pkg.name} selected! Form ready below.`);
                        scrollToSection('category-contact-section');
                      }}
                      className={`w-full py-3.5 rounded-2xl font-mono-code text-xs font-bold uppercase transition-all mt-6 flex items-center justify-center gap-2 shadow-lg ${
                        isFeatured
                          ? 'bg-amber-500 hover:bg-amber-400 text-black shadow-[0_0_20px_rgba(245,158,11,0.4)]'
                          : 'bg-white/10 hover:bg-white/20 border border-white/15 text-white'
                      }`}
                    >
                      <span>SELECT PACKAGE (${pkg.price})</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </section>
      </AnimatedSection>

          {/* ==========================================
              5. PORTFOLIO SECTIONS (MULTIPLE FOR NFT, LOGO, STREAM)
          ========================================== */}
          {portfolioSections.map((section, sectionIdx) => (
            <AnimatedSection key={section.id} animationType="from-bottom" delay={sectionIdx * 100}>
              <section id={`portfolio-${section.id}`} className="space-y-8">
                <div className="text-center space-y-2">
                  <span className="font-mono-code text-xs font-bold text-purple-400 uppercase tracking-widest px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/30">
                    STUDIO PORTFOLIO SHOWCASE
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-white">{section.title}</h2>
                  <p className="text-gray-400 text-sm max-w-xl mx-auto">{section.subtitle}</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {section.images.map((imgUrl, imgIdx) => (
                    <AnimatedImageCard
                      key={`${section.id}-${imgIdx}`}
                      src={imgUrl}
                      alt={`${section.title} - Project ${imgIdx + 1}`}
                      index={imgIdx}
                      onClick={() => {
                        setLightboxImages(section.images);
                        setLightboxSectionTitle(section.title);
                        setLightboxIndex(imgIdx);
                      }}
                    />
                  ))}
                </div>
              </section>
            </AnimatedSection>
          ))}

          {/* ==========================================
              LIGHTBOX MODAL (Portal mounted, below navbar clearance, fixed responsive box, zoom/pan, left-side scroll, protected)
          ========================================== */}
          {lightboxIndex !== null && typeof document !== 'undefined' && createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Portfolio Image Preview"
              className="fixed inset-0 z-[9990] bg-black/88 backdrop-blur-md flex items-center justify-center pt-[76px] sm:pt-[88px] pb-3 sm:pb-6 px-2.5 sm:px-6 animate-in fade-in duration-200 aura-protected-wrap"
              onClick={() => setLightboxIndex(null)}
              onContextMenu={(e) => e.preventDefault()}
              onDragStart={(e) => e.preventDefault()}
            >
              {/* Fixed, completely responsive modal frame across Mobile, Tablet & Desktop */}
              <div
                className="relative w-[95vw] sm:w-[90vw] md:w-[84vw] lg:w-[78vw] max-w-5xl h-[calc(100dvh-6.25rem)] sm:h-[calc(100dvh-7.5rem)] md:h-[80dvh] max-h-[760px] min-h-[380px] flex flex-col rounded-2xl sm:rounded-3xl overflow-hidden border border-purple-500/45 shadow-[0_0_60px_rgba(168,85,247,0.45)] bg-[#0A0612]"
                onClick={(e) => e.stopPropagation()}
                onContextMenu={(e) => e.preventDefault()}
              >
                {/* Sticky Top Header Bar — Close Cut Button (no text) always accessible, never behind navbar */}
                <div className="shrink-0 flex items-center justify-between gap-2 px-3 sm:px-5 py-2.5 sm:py-3 bg-[#120A1E]/95 border-b border-purple-500/25 z-30">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="px-2 py-0.5 rounded-full bg-purple-500/15 border border-purple-500/35 font-mono-code text-[10px] sm:text-xs text-purple-300 font-bold shrink-0">
                      {lightboxIndex + 1} / {lightboxImages.length}
                    </span>
                    <span className="font-mono-code text-[10px] sm:text-xs font-bold text-white truncate">
                      {lightboxSectionTitle}
                    </span>
                  </div>

                  {/* Animated CSS Cross Cut Button (NO "CLOSE" text) */}
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(null)}
                    aria-label="Close preview"
                    className="aura-modal-close-btn shrink-0"
                  />
                </div>

                {/* Main Image Card Viewport — Fixed Height, Left-Side Scrollbar, Zoom & Drag-Pan */}
                <div className="relative flex-1 min-h-0 bg-[#06030c] overflow-hidden">
                  {/* Scrollable + Zoomable + Pannable Surface */}
                  <div
                    ref={modalScrollRef}
                    className={`w-full h-full overflow-auto aura-modal-scroll-left aura-protected-wrap select-none ${
                      zoomLevel > 1
                        ? isDraggingImage
                          ? 'cursor-grabbing'
                          : 'cursor-grab'
                        : 'cursor-zoom-in'
                    }`}
                    onContextMenu={(e) => e.preventDefault()}
                    onDragStart={(e) => e.preventDefault()}
                    onWheel={(e) => {
                      if (e.ctrlKey || e.metaKey) {
                        e.preventDefault();
                        const delta = e.deltaY < 0 ? 0.2 : -0.2;
                        setZoomLevel((z) => clampZoom(z + delta));
                      }
                    }}
                    onMouseDown={(e) => {
                      if (e.button !== 0) return;
                      dragStateRef.current = { x: e.clientX, y: e.clientY, moved: false };
                      if (zoomLevel > 1) {
                        setIsDraggingImage(true);
                      }
                    }}
                    onMouseMove={(e) => {
                      if (!dragStateRef.current || zoomLevel <= 1) return;
                      const dx = e.clientX - dragStateRef.current.x;
                      const dy = e.clientY - dragStateRef.current.y;
                      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
                        dragStateRef.current.moved = true;
                      }
                      if (modalScrollRef.current) {
                        modalScrollRef.current.scrollBy({ left: -dx, top: -dy });
                      }
                      dragStateRef.current.x = e.clientX;
                      dragStateRef.current.y = e.clientY;
                    }}
                    onMouseUp={() => {
                      if (dragStateRef.current?.moved) {
                        suppressNextZoomClickRef.current = true;
                      }
                      dragStateRef.current = null;
                      setIsDraggingImage(false);
                    }}
                    onMouseLeave={() => {
                      dragStateRef.current = null;
                      setIsDraggingImage(false);
                    }}
                    onTouchStart={(e) => {
                      if (e.touches.length === 2) {
                        const dx = e.touches[0].clientX - e.touches[1].clientX;
                        const dy = e.touches[0].clientY - e.touches[1].clientY;
                        pinchStateRef.current = { dist: Math.hypot(dx, dy), startZoom: zoomLevel };
                      }
                    }}
                    onTouchMove={(e) => {
                      if (e.touches.length === 2 && pinchStateRef.current) {
                        const dx = e.touches[0].clientX - e.touches[1].clientX;
                        const dy = e.touches[0].clientY - e.touches[1].clientY;
                        const dist = Math.hypot(dx, dy);
                        const ratio = dist / Math.max(1, pinchStateRef.current.dist);
                        setZoomLevel(clampZoom(pinchStateRef.current.startZoom * ratio));
                      }
                    }}
                    onTouchEnd={() => {
                      pinchStateRef.current = null;
                    }}
                    onClick={() => {
                      if (suppressNextZoomClickRef.current) {
                        suppressNextZoomClickRef.current = false;
                        return;
                      }
                      if (zoomLevel <= 1) {
                        setZoomLevel(1.75);
                      }
                    }}
                    onDoubleClick={() => {
                      if (zoomLevel > 1) {
                        resetZoomAndScroll();
                      } else {
                        setZoomLevel(2);
                      }
                    }}
                  >
                    <div className="min-w-full min-h-full flex p-3 sm:p-6">
                      <div
                        className="m-auto flex items-center justify-center transition-[width] duration-150 ease-out"
                        style={
                          zoomLevel > 1
                            ? { width: `${zoomLevel * 100}%`, maxWidth: 'none' }
                            : { width: '100%', maxWidth: `${zoomLevel * 100}%` }
                        }
                      >
                        <img
                          src={lightboxImages[lightboxIndex]}
                          alt={`Project Image ${lightboxIndex + 1}`}
                          draggable={false}
                          className="w-auto max-w-full h-auto rounded-xl sm:rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.8)] aura-protected-img"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Previous / Next Navigation Arrows — Safely inside viewport on all screen sizes */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxIndex((lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length);
                    }}
                    className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-[#120A1E]/85 hover:bg-purple-600 border border-purple-400/50 text-white shadow-xl transition-all hover:scale-110 active:scale-95 z-30 backdrop-blur-md"
                    aria-label="Previous Image"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxIndex((lightboxIndex + 1) % lightboxImages.length);
                    }}
                    className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-[#120A1E]/85 hover:bg-purple-600 border border-purple-400/50 text-white shadow-xl transition-all hover:scale-110 active:scale-95 z-30 backdrop-blur-md"
                    aria-label="Next Image"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>

                  {/* Floating In-Card Zoom & Pan Controls Toolbar */}
                  <div
                    className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full bg-[#120A1E]/90 border border-purple-500/40 backdrop-blur-md shadow-[0_8px_25px_rgba(0,0,0,0.75)]"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => setZoomLevel((z) => clampZoom(z - 0.25))}
                      disabled={zoomLevel <= 0.5}
                      className="p-1.5 rounded-full text-gray-200 hover:text-white hover:bg-purple-600/40 disabled:opacity-35 disabled:pointer-events-none transition-colors"
                      aria-label="Zoom out"
                      title="Zoom Out (-)"
                    >
                      <ZoomOut className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={resetZoomAndScroll}
                      className="px-2 py-0.5 rounded-full font-mono-code text-[11px] sm:text-xs font-bold text-purple-200 hover:text-white hover:bg-white/10 transition-colors min-w-[48px] text-center"
                      title="Reset Zoom (0)"
                    >
                      {Math.round(zoomLevel * 100)}%
                    </button>

                    <button
                      type="button"
                      onClick={() => setZoomLevel((z) => clampZoom(z + 0.25))}
                      disabled={zoomLevel >= 3.5}
                      className="p-1.5 rounded-full text-gray-200 hover:text-white hover:bg-purple-600/40 disabled:opacity-35 disabled:pointer-events-none transition-colors"
                      aria-label="Zoom in"
                      title="Zoom In (+)"
                    >
                      <ZoomIn className="w-4 h-4" />
                    </button>

                    <div className="w-px h-4 bg-white/15 mx-0.5" />

                    <button
                      type="button"
                      onClick={resetZoomAndScroll}
                      className="p-1.5 rounded-full text-gray-300 hover:text-pink-300 hover:bg-pink-500/20 transition-colors"
                      aria-label="Reset view"
                      title="Reset View"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>,
            document.body
          )}

          {/* ==========================================
              6. FAQ SECTION
          ========================================== */}
          <AnimatedSection animationType="from-bottom" delay={100}>
            <section id="category-faq-section" className="space-y-8">
              <div className="text-center space-y-2">
                <span className="font-mono-code text-xs font-bold text-purple-400 uppercase tracking-widest px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/30">
                  NEED CLARIFICATION?
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Frequently Asked Questions</h2>
                <p className="text-gray-400 text-sm max-w-xl mx-auto">
                  Common questions regarding {activeService.title} deliverables and timeline.
                </p>
              </div>
              <div className="max-w-3xl mx-auto space-y-4">
                {(activeService.faq && activeService.faq.length > 0 ? activeService.faq : [
                  { id: 'faq-1', question: `How long does ${activeService.title} take?`, answer: `Most ${activeService.title} commissions take 3-7 business days depending on package complexity. Priority 48-hour delivery is available.` },
                  { id: 'faq-2', question: 'Do I get complete commercial rights?', answer: 'Yes! 100% full commercial IP rights and uncompressed source files are handed over upon completion.' },
                  { id: 'faq-3', question: 'How many revision rounds are included?', answer: 'All packages include 2 to unlimited revision rounds to ensure your vision is executed perfectly.' },
                  { id: 'faq-4', question: 'What file formats will I receive?', answer: 'You will receive high-resolution PNGs, vector AI/SVG files, print PDFs, or source code according to your package.' },
                ]).map((item) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div key={item.id} className="aura-glass rounded-2xl border border-white/10 overflow-hidden transition-colors">
                      <button
                        onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                        className="w-full p-5 text-left flex items-center justify-between gap-4 font-mono-code text-sm font-bold text-white hover:text-purple-300 transition-colors"
                      >
                        <span>{item.question}</span>
                        <ChevronDown className={`w-4 h-4 text-purple-400 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 pt-1 text-xs text-gray-300 font-light leading-relaxed border-t border-white/5">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </AnimatedSection>

          {/* ==========================================
              7. CONTACT SECTION WITH MAP
          ========================================== */}
          <AnimatedSection animationType="from-bottom" delay={100}>
            <section id="category-contact-section" className="space-y-8 pt-4">
              <div className="text-center space-y-2">
                <span className="font-mono-code text-xs font-bold text-purple-400 uppercase tracking-widest px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/30">
                  GET IN TOUCH WITH DESIGN LAB
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Let's Share The Picture</h2>
                <p className="text-gray-400 text-sm max-w-xl mx-auto">
                  Ready to bring your {activeService.title} project to life? Fill out the brief below.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                {/* Map Side */}
                <div className="lg:col-span-5 rounded-3xl aura-glass border border-purple-500/30 p-6 flex flex-col justify-between space-y-6 relative overflow-hidden bg-[#0a0214]">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                      <span className="font-mono-code text-xs font-bold text-white">AURA STUDIO LOCATION</span>
                    </div>
                    <span className="font-mono-code text-[10px] text-purple-300">33.8560° S, 150.9850° E</span>
                  </div>

                  {/* Embedded Map */}
                  <div className="relative w-full h-64 rounded-2xl overflow-hidden border border-purple-500/30 bg-[#0A0612]">
                    <iframe
                      src="https://www.openstreetmap.org/export/embed.html?bbox=150.9650%2C-33.8760%2C151.0050%2C-33.8360&layer=mapnik&marker=-33.8560%2C150.9850"
                      className="w-full h-full border-0"
                      loading="lazy"
                      title="Studio Location Map"
                      style={{ filter: 'invert(0.9) hue-rotate(180deg) saturate(0.3)' }}
                    />
                  </div>

                  {/* Contact Info */}
                  <div className="space-y-3 font-mono-code text-xs text-gray-300 border-t border-white/10 pt-4">
                    <div className="flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-purple-400 shrink-0" />
                      <span>support.auraartistry@gmail.com</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone className="w-4 h-4 text-purple-400 shrink-0" />
                      <span>N/A</span>
                    </div>
                  </div>

                  {/* Social Links */}
                  <div className="border-t border-white/10 pt-4 space-y-3">
                    <span className="font-mono-code text-xs font-bold text-purple-300 uppercase block">Connect With Us</span>
                    <div className="flex items-center gap-3">
                       <a 
      href="https://discord.com/users/751613643136827512" 
      target="_blank" 
      rel="noopener noreferrer"
      className="p-2.5 rounded-xl bg-white/5 border border-white/10 transition-all hover:border-[#5865F2]/40 hover:bg-[#5865F2]/10 group"
    >
      <svg className="w-4 h-4 text-purple-400 group-hover:text-[#5865F2] transition-colors" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
      </svg>
    </a>
                      {/* <a href="https://instagram.com/auraartistry" className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-pink-500/40 hover:bg-pink-500/10 transition-all" target="_blank">
                        <Instagram className="w-4 h-4 text-pink-400" />
                      </a>
                      <a href="https://facebook.com/auraartistry" className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/40 hover:bg-blue-500/10 transition-all" target="_blank">
                        <Facebook className="w-4 h-4 text-blue-400" />
                      </a> */}
                    </div>
                  </div>
                </div>

             {/* Right Side: Contact Form with Auto-Selected Service */}
<div className="lg:col-span-7 rounded-3xl aura-glass border border-purple-500/30 p-8 space-y-6">
  <h3 className="text-xl font-extrabold text-white flex items-center gap-2">
    <MessageSquare className="w-5 h-5 text-purple-400" />
    <span>Start Commission Brief</span>
  </h3>
  
  {isSubmitted ? (
    <div className="text-center py-8 space-y-4">
      <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto text-2xl">
        <CheckCircle2 className="w-8 h-8" />
      </div>
      <h4 className="text-xl font-extrabold text-white">Request Received!</h4>
      <p className="text-xs text-gray-300 leading-relaxed max-w-md mx-auto">
        Thank you, <strong className="text-white">{contactName}</strong>. Our team will review your <strong className="text-purple-300">{selectedServiceName}</strong> request and contact you within 24 hours.
      </p>
    </div>
  ) : (
    <form onSubmit={handleContactSubmit} className="space-y-4" noValidate>
      {/* Name & Email Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block font-mono-code text-xs text-purple-300 uppercase mb-1.5">Your Name *</label>
          <input type="text" required value={contactName}
            onChange={(e) => handleChangeWithValidation('name', e.target.value, setContactName)}
            onBlur={() => handleBlur('name', contactName)}
            placeholder="e.g. Alex Mercer" className={inputClass('name')} />
          <ErrorMsg fieldName="name" />
        </div>
        <div>
          <label className="block font-mono-code text-xs text-purple-300 uppercase mb-1.5">Email Address *</label>
          <input type="email" required value={contactEmail}
            onChange={(e) => handleChangeWithValidation('email', e.target.value, setContactEmail)}
            onBlur={() => handleBlur('email', contactEmail)}
            placeholder="e.g. alex@creator.com" className={inputClass('email')} />
          <ErrorMsg fieldName="email" />
        </div>
      </div>
      
      {/* Phone Number */}
      <div>
        <label className="block font-mono-code text-xs text-cyan-300 uppercase mb-1.5">Phone Number (WhatsApp / Phone) *</label>
        <input type="tel" required value={contactPhone}
          onChange={(e) => handleChangeWithValidation('phone', e.target.value, setContactPhone)}
          onBlur={() => handleBlur('phone', contactPhone)}
          placeholder="+1 234 567 8900" className={inputClass('phone')} />
        <ErrorMsg fieldName="phone" />
        <p className="text-[9px] text-gray-500 mt-0.5 font-mono-code">Supports all countries: +1 (US), +44 (UK) etc.</p>
      </div>
      
      {/* Auto-Selected Service Display (NO DROPDOWN) */}
      <div>
        <label className="block font-mono-code text-xs text-purple-300 uppercase mb-1.5">Service Category</label>
        <div className="w-full bg-[#0A0612] border border-purple-500/30 rounded-2xl p-3.5 text-sm text-white font-mono-code flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-purple-400" />
          <span className="font-bold text-purple-300">{selectedServiceName}</span>
        </div>
      </div>
      
      {/* Social IDs Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block font-mono-code text-xs text-[#818cf8] uppercase mb-1.5">Discord ID *</label>
          <input type="text" required value={contactDiscord}
            onChange={(e) => handleChangeWithValidation('discord', e.target.value, setContactDiscord)}
            onBlur={() => handleBlur('discord', contactDiscord)}
            placeholder="username or link" className={inputClass('discord')} />
          <ErrorMsg fieldName="discord" />
        </div>
        <div>
          <label className="block font-mono-code text-xs text-pink-300 uppercase mb-1.5">Instagram *</label>
          <input type="text" required value={contactInstagram}
            onChange={(e) => handleChangeWithValidation('instagram', e.target.value, setContactInstagram)}
            onBlur={() => handleBlur('instagram', contactInstagram)}
            placeholder="profile link" className={inputClass('instagram')} />
          <ErrorMsg fieldName="instagram" />
        </div>
        <div>
          <label className="block font-mono-code text-xs text-blue-300 uppercase mb-1.5">Facebook *</label>
          <input type="text" required value={contactFacebook}
            onChange={(e) => handleChangeWithValidation('facebook', e.target.value, setContactFacebook)}
            onBlur={() => handleBlur('facebook', contactFacebook)}
            placeholder="profile link" className={inputClass('facebook')} />
          <ErrorMsg fieldName="facebook" />
        </div>
      </div>
      
      {/* Message Input */}
      <div>
        <label className="block font-mono-code text-xs text-purple-300 uppercase mb-1.5">Project Details / Message *</label>
        <textarea rows={4} required value={contactMessage}
          onChange={(e) => handleChangeWithValidation('message', e.target.value, setContactMessage)}
          onBlur={() => handleBlur('message', contactMessage)}
          placeholder={`Tell us about your ${activeService.title} project requirements... (min 20 chars)`}
          className={`${inputClass('message')} resize-none`} />
        <div className="flex justify-between items-center mt-0.5">
          <ErrorMsg fieldName="message" />
          <span className="text-[9px] text-gray-500 font-mono-code ml-auto">{contactMessage.trim().length}/20 min</span>
        </div>
      </div>
      
      {/* Submit Button */}
      <button type="submit" disabled={isSubmitting}
        className={`w-full py-4 rounded-2xl font-mono-code text-xs font-bold text-white uppercase tracking-wider shadow-[0_0_25px_rgba(168,85,247,0.4)] transition-all flex items-center justify-center gap-2 ${
          isSubmitting ? 'bg-purple-600 cursor-wait' : 'aura-btn-primary hover:scale-[1.02]'
        }`}>
        {isSubmitting ? (
          <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /><span>Submitting...</span></>
        ) : (
          <><Send className="w-4 h-4 text-pink-300" /><span>SEND TRANSMISSION</span></>
        )}
      </button>
    </form>
  )}
</div>
              </div>
            </section>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
};

// Helper component for refresh icon
const RefreshCcw: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
    <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
    <path d="M16 16h5v5" />
  </svg>
);

export default ServiceView;