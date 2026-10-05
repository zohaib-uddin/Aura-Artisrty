import React, { useState } from 'react';
import { Star, Sparkles, Quote, CheckCircle2 } from 'lucide-react';

// ─── Testimonial Data ──────────────────────────────────────────────────────────
interface Testimonial {
  id: string;
  clientName: string;
  role: string;
  company: string;
  rating: number;
  reviewText: string;
  serviceUsed: string;
  date: string;
  avatarId: number; // maps to AVATAR_STYLES index
}

const REVIEWS_DATA: Testimonial[] = [
  {
    id: 'r1', clientName: 'Alex Mercer', role: 'Lead Developer', company: 'CyberSphere Studios',
    rating: 5,
    reviewText: 'Aura Artistry built our 3D WebGL showroom. The performance is silky smooth at 60fps even on mobile browsers! Their commercial licensing terms are 100% transparent.',
    serviceUsed: 'Website Design and Development', date: 'August 2026', avatarId: 0,
  },
  {
    id: 'r2', clientName: 'Sakura VT', role: 'Top Twitch Partner', company: 'Sakura Live Channel',
    rating: 5,
    reviewText: 'My 3D VRChat avatar and PhysBone wolf rig came out incredible! The 52 ARKit blendshapes tracking on iOS face capture works flawlessly.',
    serviceUsed: 'VTuber & Furry Avatar Rigging', date: 'July 2026', avatarId: 1,
  },
  {
    id: 'r3', clientName: 'Marcus Vance', role: 'Founder', company: 'Mecha Streetwear',
    rating: 5,
    reviewText: 'The techwear clothing vector graphics and 3D digital apparel mockups took our clothing drop to a whole new level. Sold out in 12 minutes!',
    serviceUsed: 'Tattoo & Clothing Design', date: 'July 2026', avatarId: 2,
  },
  {
    id: 'r4', clientName: 'Elena Rostova', role: 'Creative Director', company: 'Kitsune Esports',
    rating: 5,
    reviewText: 'Complete stream overlay HUD package with custom WebM stinger transitions and sound FX. My stream viewers were mindblown on launch day!',
    serviceUsed: 'Overlay and Stream Packages', date: 'June 2026', avatarId: 3,
  },
  {
    id: 'r5', clientName: 'David K.', role: 'Indie Game Dev', company: 'Hyperion Interactive',
    rating: 5,
    reviewText: 'The Unity game UI package and 2D sprite sheets saved us 4 months of production time. Clean source files and modular layered PSDs.',
    serviceUsed: 'Indie Game Art & UI Kits', date: 'June 2026', avatarId: 4,
  },
  {
    id: 'r6', clientName: 'Samantha Wu', role: 'Marketing Lead', company: 'Aetheria Labs',
    rating: 5,
    reviewText: 'Their 3D motion ad banners tripled our conversion rate on Instagram and TikTok campaigns. Absolute masters of visual storytelling!',
    serviceUsed: 'Digital Marketing & Ads', date: 'May 2026', avatarId: 5,
  },
  {
    id: 'r7', clientName: 'Jordan Reed', role: 'Founder', company: 'CryptoAura DAO',
    rating: 5,
    reviewText: 'Delivered a 10k generative 3D NFT collection with metadata automation and custom smart contract logic. Zero bugs on mainnet launch!',
    serviceUsed: 'NFT & Crypto Art Generation', date: 'May 2026', avatarId: 6,
  },
  {
    id: 'r8', clientName: 'Claire Bennett', role: 'Author & Publisher', company: 'Monolith Books',
    rating: 5,
    reviewText: 'The 3D book cover render and Kindle EPUB formatting were flawless. The book hit #1 bestseller in design literature!',
    serviceUsed: 'E-Book & Print Formatting', date: 'April 2026', avatarId: 7,
  },
  {
    id: 'r9', clientName: 'Kenji Takahashi', role: 'Studio Producer', company: 'Tokyo Manga House',
    rating: 5,
    reviewText: 'Motion comic issue #1 was animated with parallax depth and ambient audio. The fans loved the interactive panel reader!',
    serviceUsed: 'Comic Books & Motion Art', date: 'April 2026', avatarId: 8,
  },
  {
    id: 'r10', clientName: 'Rachel Green', role: 'CEO', company: 'Solaria Tech',
    rating: 5,
    reviewText: 'Website Lighthouse score went from 62 to 100 in two weeks! Organic search traffic quadrupled within a month.',
    serviceUsed: 'Search Engine Optimization', date: 'March 2026', avatarId: 9,
  },
  {
    id: 'r11', clientName: 'Tariq Hassan', role: 'Founder', company: 'Apex App Studio',
    rating: 5,
    reviewText: 'Built our React Native mobile application with zero latency and ultra sleek dark mode UI. Highly recommended engineering team!',
    serviceUsed: 'App Development', date: 'March 2026', avatarId: 10,
  },
  {
    id: 'r12', clientName: 'Maya Lin', role: 'Brand Manager', company: 'Valkyrie Apparel',
    rating: 5,
    reviewText: '3D mascot logo and complete brand identity kit delivered with full vector SVG and Blender source files.',
    serviceUsed: 'Logo Design and Mascot Design', date: 'February 2026', avatarId: 11,
  },
  {
    id: 'r13', clientName: 'GamerX Stream', role: 'Kick Streamer', company: 'GamerX Official',
    rating: 5,
    reviewText: 'Twitch sub badges and animated emotes delivered in 48 hours. The chat loves using them during live hype trains!',
    serviceUsed: 'Emotes & Channel Banners', date: 'February 2026', avatarId: 12,
  },
  {
    id: 'r14', clientName: 'Oliver Smith', role: 'Producer', company: 'Omni Media',
    rating: 5,
    reviewText: 'Cinematic 3D intro trailer for our YouTube series. Render quality in 4K resolution blew away our expectations.',
    serviceUsed: '2D & 3D Video Animation', date: 'January 2026', avatarId: 13,
  },
  {
    id: 'r15', clientName: 'Hana Tanaka', role: 'Social Media Strategist', company: 'NeonWave',
    rating: 5,
    reviewText: 'Created a 30-day cohesive Instagram grid and TikTok video template suite. Extremely professional team to work with!',
    serviceUsed: 'Social Media Management', date: 'January 2026', avatarId: 14,
  },
];

// ─── 15 Unique Cyberpunk/Neon SVG Avatar Stickers ──────────────────────────────
// All inline SVG — no external images, no imports needed
// Each has a unique color palette matching Aura Artistry's neon aesthetic

const AVATAR_SVGS: React.FC<{ size?: number }>[] = [

  // 0 — Cyber Dev Boy (cyan/pink)
  ({ size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#0e0318"/>
      <circle cx="50" cy="50" r="48" stroke="#06b6d4" strokeWidth="2" opacity="0.6"/>
      {/* Hair */}
      <path d="M25 42 C25 22, 75 22, 75 42 L72 38 C72 28, 28 28, 28 38 Z" fill="#1e1b4b"/>
      <path d="M28 38 C30 30, 70 30, 72 38 L70 42 C68 34, 32 34, 30 42 Z" fill="#312e81"/>
      {/* Face */}
      <ellipse cx="50" cy="52" rx="22" ry="20" fill="#fbbf24" opacity="0.9"/>
      {/* VR Headset */}
      <rect x="28" y="44" width="44" height="14" rx="7" fill="#0e0318" stroke="#06b6d4" strokeWidth="2"/>
      <rect x="32" y="47" width="14" height="8" rx="4" fill="#06b6d4" opacity="0.8"/>
      <rect x="54" y="47" width="14" height="8" rx="4" fill="#ec4899" opacity="0.8"/>
      {/* Mouth */}
      <path d="M42 64 Q50 70 58 64" stroke="#92400e" strokeWidth="2" fill="none" strokeLinecap="round"/>
      {/* Hoodie */}
      <path d="M20 78 C20 68, 80 68, 80 78 L80 100 L20 100 Z" fill="#1e1b4b"/>
      <path d="M44 72 L50 82 L56 72" stroke="#06b6d4" strokeWidth="2" fill="none"/>
    </svg>
  ),

  // 1 — VTuber Girl (pink/purple)
  ({ size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#1a0525"/>
      <circle cx="50" cy="50" r="48" stroke="#ec4899" strokeWidth="2" opacity="0.6"/>
      {/* Long hair */}
      <path d="M20 45 C20 18, 80 18, 80 45 L82 75 C82 75, 75 70, 72 75 L72 45 C72 30, 28 30, 28 45 L28 75 C25 70, 18 75, 18 75 Z" fill="#7c3aed"/>
      <path d="M28 45 C28 32, 72 32, 72 45" fill="#a855f7"/>
      {/* Face */}
      <ellipse cx="50" cy="52" rx="20" ry="19" fill="#fde68a"/>
      {/* Eyes — anime style */}
      <ellipse cx="40" cy="50" rx="6" ry="8" fill="#ec4899"/>
      <ellipse cx="60" cy="50" rx="6" ry="8" fill="#ec4899"/>
      <circle cx="42" cy="47" r="2.5" fill="white"/>
      <circle cx="62" cy="47" r="2.5" fill="white"/>
      {/* Blush */}
      <ellipse cx="34" cy="58" rx="5" ry="3" fill="#f9a8d4" opacity="0.6"/>
      <ellipse cx="66" cy="58" rx="5" ry="3" fill="#f9a8d4" opacity="0.6"/>
      {/* Mouth */}
      <path d="M44 63 Q50 67 56 63" stroke="#be185d" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      {/* Cat ears headband */}
      <polygon points="30,28 22,10 38,22" fill="#ec4899"/>
      <polygon points="70,28 78,10 62,22" fill="#ec4899"/>
      <polygon points="30,28 26,16 36,24" fill="#f9a8d4"/>
      <polygon points="70,28 74,16 64,24" fill="#f9a8d4"/>
    </svg>
  ),

  // 2 — Streetwear King (orange/green)
  ({ size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#0d1a0a"/>
      <circle cx="50" cy="50" r="48" stroke="#f97316" strokeWidth="2" opacity="0.6"/>
      {/* Cap */}
      <path d="M22 42 C22 30, 78 30, 78 42 L80 46 L20 46 Z" fill="#ea580c"/>
      <rect x="20" y="42" width="60" height="6" rx="3" fill="#c2410c"/>
      <path d="M50 30 L50 42" stroke="#fbbf24" strokeWidth="3"/>
      {/* Face */}
      <ellipse cx="50" cy="56" rx="21" ry="18" fill="#d97706" opacity="0.85"/>
      {/* Sunglasses */}
      <rect x="28" y="48" width="18" height="12" rx="3" fill="#0d1a0a" stroke="#f97316" strokeWidth="1.5"/>
      <rect x="54" y="48" width="18" height="12" rx="3" fill="#0d1a0a" stroke="#f97316" strokeWidth="1.5"/>
      <line x1="46" y1="54" x2="54" y2="54" stroke="#f97316" strokeWidth="2"/>
      {/* Lens shine */}
      <rect x="31" y="50" width="5" height="3" rx="1" fill="#f97316" opacity="0.5"/>
      <rect x="57" y="50" width="5" height="3" rx="1" fill="#f97316" opacity="0.5"/>
      {/* Goatee */}
      <path d="M44 68 Q50 74 56 68" fill="#78350f"/>
      {/* Chain necklace */}
      <path d="M30 78 Q50 88 70 78" stroke="#fbbf24" strokeWidth="2.5" fill="none"/>
      <circle cx="50" cy="84" r="4" fill="#fbbf24"/>
      {/* Hoodie */}
      <path d="M18 80 C18 72, 82 72, 82 80 L82 100 L18 100 Z" fill="#14532d"/>
    </svg>
  ),

  // 3 — Esports Queen (purple/cyan)
  ({ size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#0a0520"/>
      <circle cx="50" cy="50" r="48" stroke="#a855f7" strokeWidth="2" opacity="0.6"/>
      {/* Hair bun */}
      <circle cx="50" cy="22" r="12" fill="#581c87"/>
      <path d="M24 44 C24 26, 76 26, 76 44 L74 50 C74 34, 26 34, 26 50 Z" fill="#7c3aed"/>
      {/* Face */}
      <ellipse cx="50" cy="54" rx="20" ry="18" fill="#fcd34d"/>
      {/* Eyes */}
      <ellipse cx="40" cy="52" rx="5" ry="6" fill="#06b6d4"/>
      <ellipse cx="60" cy="52" rx="5" ry="6" fill="#06b6d4"/>
      <circle cx="41" cy="50" r="2" fill="white"/>
      <circle cx="61" cy="50" r="2" fill="white"/>
      {/* Eyeliner wings */}
      <path d="M34 50 L28 46" stroke="#581c87" strokeWidth="2" strokeLinecap="round"/>
      <path d="M66 50 L72 46" stroke="#581c87" strokeWidth="2" strokeLinecap="round"/>
      {/* Lips */}
      <ellipse cx="50" cy="65" rx="7" ry="4" fill="#ec4899"/>
      {/* Headset */}
      <path d="M24 48 C18 48, 18 62, 24 62" stroke="#06b6d4" strokeWidth="4" fill="none" strokeLinecap="round"/>
      <path d="M76 48 C82 48, 82 62, 76 62" stroke="#06b6d4" strokeWidth="4" fill="none" strokeLinecap="round"/>
      <path d="M24 44 C24 30, 76 30, 76 44" stroke="#06b6d4" strokeWidth="3" fill="none"/>
      <rect x="16" y="54" width="10" height="12" rx="5" fill="#06b6d4"/>
      <rect x="74" y="54" width="10" height="12" rx="5" fill="#06b6d4"/>
      {/* Jersey */}
      <path d="M20 80 C20 72, 80 72, 80 80 L80 100 L20 100 Z" fill="#581c87"/>
      <text x="50" y="92" textAnchor="middle" fontSize="10" fill="#06b6d4" fontFamily="monospace" fontWeight="bold">ES</text>
    </svg>
  ),

  // 4 — Indie Dev Nerd (green/yellow)
  ({ size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#021a0a"/>
      <circle cx="50" cy="50" r="48" stroke="#22c55e" strokeWidth="2" opacity="0.6"/>
      {/* Messy hair */}
      <path d="M26 40 C24 20, 40 14, 50 18 C60 14, 76 20, 74 40 L70 36 C68 24, 32 24, 30 36 Z" fill="#14532d"/>
      <path d="M38 18 L34 8 M50 16 L50 6 M62 18 L66 8" stroke="#166534" strokeWidth="3" strokeLinecap="round"/>
      {/* Face */}
      <ellipse cx="50" cy="54" rx="20" ry="18" fill="#fde68a"/>
      {/* Thick glasses */}
      <rect x="28" y="46" width="18" height="14" rx="4" fill="none" stroke="#22c55e" strokeWidth="3"/>
      <rect x="54" y="46" width="18" height="14" rx="4" fill="none" stroke="#22c55e" strokeWidth="3"/>
      <line x1="46" y1="53" x2="54" y2="53" stroke="#22c55e" strokeWidth="2.5"/>
      {/* Eyes behind glasses */}
      <circle cx="37" cy="53" r="3" fill="#14532d"/>
      <circle cx="63" cy="53" r="3" fill="#14532d"/>
      <circle cx="38" cy="52" r="1" fill="white"/>
      <circle cx="64" cy="52" r="1" fill="white"/>
      {/* Smile */}
      <path d="M42 66 Q50 72 58 66" stroke="#92400e" strokeWidth="2" fill="none" strokeLinecap="round"/>
      {/* T-shirt with code */}
      <path d="M20 80 C20 72, 80 72, 80 80 L80 100 L20 100 Z" fill="#052e16"/>
      <text x="50" y="91" textAnchor="middle" fontSize="8" fill="#22c55e" fontFamily="monospace">{'< />'}</text>
    </svg>
  ),

  // 5 — Marketing Girl (pink/gold)
  ({ size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#1a0520"/>
      <circle cx="50" cy="50" r="48" stroke="#f472b6" strokeWidth="2" opacity="0.6"/>
      {/* Wavy hair */}
      <path d="M22 46 C20 22, 80 22, 78 46 L80 68 C76 62, 72 66, 72 60 L72 46 C72 30, 28 30, 28 46 L28 60 C28 66, 24 62, 20 68 Z" fill="#be185d"/>
      <path d="M28 46 C28 32, 72 32, 72 46" fill="#ec4899"/>
      {/* Face */}
      <ellipse cx="50" cy="54" rx="19" ry="17" fill="#fef3c7"/>
      {/* Eyes */}
      <ellipse cx="40" cy="52" rx="5" ry="6" fill="#be185d"/>
      <ellipse cx="60" cy="52" rx="5" ry="6" fill="#be185d"/>
      <circle cx="41" cy="50" r="2" fill="white"/>
      <circle cx="61" cy="50" r="2" fill="white"/>
      {/* Lashes */}
      <path d="M34 48 L30 44 M36 46 L33 42" stroke="#831843" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M66 48 L70 44 M64 46 L67 42" stroke="#831843" strokeWidth="1.5" strokeLinecap="round"/>
      {/* Lips */}
      <ellipse cx="50" cy="65" rx="6" ry="3.5" fill="#ec4899"/>
      {/* Earrings */}
      <circle cx="28" cy="58" r="3" fill="#fbbf24"/>
      <circle cx="72" cy="58" r="3" fill="#fbbf24"/>
      {/* Blazer */}
      <path d="M18 80 C18 72, 82 72, 82 80 L82 100 L18 100 Z" fill="#831843"/>
      <path d="M44 76 L50 86 L56 76" stroke="#fbbf24" strokeWidth="2" fill="none"/>
    </svg>
  ),

  // 6 — Crypto Bro (gold/purple)
  ({ size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#0d0520"/>
      <circle cx="50" cy="50" r="48" stroke="#fbbf24" strokeWidth="2" opacity="0.6"/>
      {/* Beanie */}
      <path d="M26 44 C26 26, 74 26, 74 44 L74 48 L26 48 Z" fill="#581c87"/>
      <rect x="26" y="44" width="48" height="6" rx="3" fill="#7c3aed"/>
      <circle cx="50" cy="26" r="5" fill="#fbbf24"/>
      {/* Face */}
      <ellipse cx="50" cy="58" rx="20" ry="17" fill="#d97706" opacity="0.8"/>
      {/* Eyes — confident squint */}
      <path d="M34 55 Q40 52 46 55" stroke="#451a03" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <path d="M54 55 Q60 52 66 55" stroke="#451a03" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      {/* Beard */}
      <path d="M32 64 C32 78, 68 78, 68 64 C68 70, 60 76, 50 76 C40 76, 32 70, 32 64 Z" fill="#78350f" opacity="0.7"/>
      {/* Gold chain */}
      <path d="M28 82 Q50 94 72 82" stroke="#fbbf24" strokeWidth="3" fill="none"/>
      {/* Bitcoin pendant */}
      <circle cx="50" cy="90" r="7" fill="#fbbf24"/>
      <text x="50" y="94" textAnchor="middle" fontSize="10" fill="#78350f" fontFamily="serif" fontWeight="bold">₿</text>
      {/* Jacket */}
      <path d="M16 82 C16 74, 84 74, 84 82 L84 100 L16 100 Z" fill="#1e1b4b"/>
    </svg>
  ),

  // 7 — Author Lady (teal/cream)
  ({ size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#021515"/>
      <circle cx="50" cy="50" r="48" stroke="#14b8a6" strokeWidth="2" opacity="0.6"/>
      {/* Hair — elegant updo */}
      <path d="M28 44 C28 24, 72 24, 72 44 L70 40 C68 28, 32 28, 30 40 Z" fill="#134e4a"/>
      <ellipse cx="50" cy="24" rx="14" ry="10" fill="#0f766e"/>
      {/* Face */}
      <ellipse cx="50" cy="54" rx="19" ry="17" fill="#fef9c3"/>
      {/* Reading glasses */}
      <ellipse cx="40" cy="52" rx="9" ry="7" fill="none" stroke="#14b8a6" strokeWidth="2"/>
      <ellipse cx="60" cy="52" rx="9" ry="7" fill="none" stroke="#14b8a6" strokeWidth="2"/>
      <line x1="49" y1="52" x2="51" y2="52" stroke="#14b8a6" strokeWidth="2"/>
      {/* Eyes */}
      <circle cx="40" cy="52" r="3" fill="#134e4a"/>
      <circle cx="60" cy="52" r="3" fill="#134e4a"/>
      <circle cx="41" cy="51" r="1" fill="white"/>
      <circle cx="61" cy="51" r="1" fill="white"/>
      {/* Gentle smile */}
      <path d="M43 65 Q50 69 57 65" stroke="#92400e" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      {/* Pearl necklace */}
      <circle cx="36" cy="78" r="2.5" fill="#fef9c3"/>
      <circle cx="43" cy="80" r="2.5" fill="#fef9c3"/>
      <circle cx="50" cy="81" r="2.5" fill="#fef9c3"/>
      <circle cx="57" cy="80" r="2.5" fill="#fef9c3"/>
      <circle cx="64" cy="78" r="2.5" fill="#fef9c3"/>
      {/* Blouse */}
      <path d="M20 82 C20 74, 80 74, 80 82 L80 100 L20 100 Z" fill="#134e4a"/>
    </svg>
  ),

  // 8 — Manga Artist (red/black)
  ({ size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#0a0008"/>
      <circle cx="50" cy="50" r="48" stroke="#ef4444" strokeWidth="2" opacity="0.6"/>
      {/* Spiky anime hair */}
      <path d="M24 44 L20 20 L34 32 L30 10 L44 28 L42 8 L54 26 L58 6 L62 28 L70 12 L68 34 L80 22 L76 44 Z" fill="#18181b"/>
      <path d="M30 44 C30 32, 70 32, 70 44" fill="#27272a"/>
      {/* Face */}
      <ellipse cx="50" cy="56" rx="19" ry="17" fill="#fde68a"/>
      {/* Intense anime eyes */}
      <path d="M32 50 L46 50 L44 60 L34 60 Z" fill="white" stroke="#18181b" strokeWidth="1.5"/>
      <path d="M54 50 L68 50 L66 60 L56 60 Z" fill="white" stroke="#18181b" strokeWidth="1.5"/>
      <rect x="36" y="52" width="6" height="7" rx="1" fill="#ef4444"/>
      <rect x="58" y="52" width="6" height="7" rx="1" fill="#ef4444"/>
      <circle cx="38" cy="54" r="1.5" fill="white"/>
      <circle cx="60" cy="54" r="1.5" fill="white"/>
      {/* Determined mouth */}
      <path d="M42 67 L58 67" stroke="#78350f" strokeWidth="2" strokeLinecap="round"/>
      {/* Headband */}
      <rect x="24" y="42" width="52" height="5" rx="2" fill="#ef4444"/>
      <path d="M76 44 L88 38 L86 48 Z" fill="#ef4444"/>
      {/* Kimono collar */}
      <path d="M20 82 C20 74, 80 74, 80 82 L80 100 L20 100 Z" fill="#18181b"/>
      <path d="M40 76 L50 90 L60 76" stroke="#ef4444" strokeWidth="2.5" fill="none"/>
    </svg>
  ),

  // 9 — SEO Queen (blue/white)
  ({ size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#020818"/>
      <circle cx="50" cy="50" r="48" stroke="#3b82f6" strokeWidth="2" opacity="0.6"/>
      {/* Bob haircut */}
      <path d="M24 48 C22 26, 78 26, 76 48 L78 62 C74 58, 72 62, 72 56 L72 48 C72 32, 28 32, 28 48 L28 56 C28 62, 26 58, 22 62 Z" fill="#1e3a8a"/>
      <path d="M28 48 C28 34, 72 34, 72 48" fill="#2563eb"/>
      {/* Face */}
      <ellipse cx="50" cy="56" rx="19" ry="17" fill="#fef3c7"/>
      {/* Smart eyes */}
      <ellipse cx="40" cy="54" rx="5" ry="5.5" fill="#1e3a8a"/>
      <ellipse cx="60" cy="54" rx="5" ry="5.5" fill="#1e3a8a"/>
      <circle cx="41" cy="52" r="2" fill="white"/>
      <circle cx="61" cy="52" r="2" fill="white"/>
      {/* Confident smile */}
      <path d="M42 66 Q50 72 58 66" stroke="#92400e" strokeWidth="2" fill="none" strokeLinecap="round"/>
      {/* Magnifying glass earring */}
      <circle cx="26" cy="60" r="5" fill="none" stroke="#3b82f6" strokeWidth="2"/>
      <line x1="30" y1="64" x2="34" y2="68" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round"/>
      {/* Chart pin badge */}
      <path d="M20 82 C20 74, 80 74, 80 82 L80 100 L20 100 Z" fill="#1e3a8a"/>
      <polyline points="36,92 42,86 48,90 56,82 62,86" stroke="#60a5fa" strokeWidth="2" fill="none" strokeLinecap="round"/>
    </svg>
  ),

  // 10 — App Dev Bro (teal/orange)
  ({ size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#021010"/>
      <circle cx="50" cy="50" r="48" stroke="#14b8a6" strokeWidth="2" opacity="0.6"/>
      {/* Curly hair */}
      <circle cx="32" cy="30" r="10" fill="#134e4a"/>
      <circle cx="50" cy="24" r="11" fill="#0f766e"/>
      <circle cx="68" cy="30" r="10" fill="#134e4a"/>
      <circle cx="26" cy="40" r="8" fill="#134e4a"/>
      <circle cx="74" cy="40" r="8" fill="#134e4a"/>
      {/* Face */}
      <ellipse cx="50" cy="56" rx="20" ry="18" fill="#d97706" opacity="0.8"/>
      {/* Eyes */}
      <ellipse cx="40" cy="54" rx="5" ry="5" fill="#134e4a"/>
      <ellipse cx="60" cy="54" rx="5" ry="5" fill="#134e4a"/>
      <circle cx="41" cy="52" r="2" fill="white"/>
      <circle cx="61" cy="52" r="2" fill="white"/>
      {/* Big grin */}
      <path d="M38 66 Q50 76 62 66" stroke="#451a03" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <path d="M40 66 Q50 73 60 66" fill="white" opacity="0.8"/>
      {/* Phone in hand hint — collar */}
      <path d="M20 82 C20 74, 80 74, 80 82 L80 100 L20 100 Z" fill="#0f766e"/>
      <rect x="44" y="80" width="12" height="16" rx="3" fill="#021010" stroke="#14b8a6" strokeWidth="1.5"/>
      <rect x="46" y="83" width="8" height="9" rx="1" fill="#14b8a6" opacity="0.4"/>
    </svg>
  ),

  // 11 — Brand Designer Girl (lavender/pink)
  ({ size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#0d0520"/>
      <circle cx="50" cy="50" r="48" stroke="#c084fc" strokeWidth="2" opacity="0.6"/>
      {/* Long straight hair */}
      <path d="M22 46 C20 22, 80 22, 78 46 L80 80 C76 74, 74 78, 74 72 L74 46 C74 30, 26 30, 26 46 L26 72 C26 78, 24 74, 20 80 Z" fill="#581c87"/>
      <path d="M26 46 C26 32, 74 32, 74 46" fill="#7c3aed"/>
      {/* Hair streak */}
      <path d="M62 30 L66 46 L62 46 L58 30 Z" fill="#ec4899" opacity="0.7"/>
      {/* Face */}
      <ellipse cx="50" cy="56" rx="19" ry="17" fill="#fef3c7"/>
      {/* Eyes */}
      <ellipse cx="40" cy="54" rx="5" ry="6" fill="#581c87"/>
      <ellipse cx="60" cy="54" rx="5" ry="6" fill="#581c87"/>
      <circle cx="41" cy="52" r="2" fill="white"/>
      <circle cx="61" cy="52" r="2" fill="white"/>
      {/* Lips */}
      <ellipse cx="50" cy="66" rx="5" ry="3" fill="#ec4899"/>
      {/* Paint brush behind ear */}
      <line x1="74" y1="36" x2="82" y2="20" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="83" cy="18" r="4" fill="#ec4899"/>
      {/* Beret */}
      <ellipse cx="42" cy="28" rx="18" ry="8" fill="#c084fc"/>
      <circle cx="42" cy="22" r="4" fill="#e9d5ff"/>
      {/* Turtleneck */}
      <path d="M20 82 C20 74, 80 74, 80 82 L80 100 L20 100 Z" fill="#581c87"/>
    </svg>
  ),

  // 12 — Gamer Streamer (neon green/black)
  ({ size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#020d02"/>
      <circle cx="50" cy="50" r="48" stroke="#22c55e" strokeWidth="2" opacity="0.6"/>
      {/* Backwards cap */}
      <path d="M26 44 C26 30, 74 30, 74 44 L74 48 L26 48 Z" fill="#14532d"/>
      <rect x="26" y="44" width="48" height="5" rx="2" fill="#166534"/>
      <path d="M26 46 L14 50 L14 42 Z" fill="#14532d"/>
      {/* Face */}
      <ellipse cx="50" cy="58" rx="20" ry="17" fill="#fde68a"/>
      {/* Gaming headset */}
      <path d="M24 50 C18 50, 18 66, 24 66" stroke="#22c55e" strokeWidth="5" fill="none" strokeLinecap="round"/>
      <path d="M76 50 C82 50, 82 66, 76 66" stroke="#22c55e" strokeWidth="5" fill="none" strokeLinecap="round"/>
      <path d="M24 46 C24 32, 76 32, 76 46" stroke="#22c55e" strokeWidth="3.5" fill="none"/>
      <rect x="14" y="56" width="12" height="14" rx="6" fill="#22c55e"/>
      <rect x="74" y="56" width="12" height="14" rx="6" fill="#22c55e"/>
      {/* Mic boom */}
      <path d="M14 66 L8 74" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round"/>
      <circle cx="7" cy="76" r="3" fill="#22c55e"/>
      {/* Eyes — hyped */}
      <circle cx="40" cy="56" r="5" fill="#14532d"/>
      <circle cx="60" cy="56" r="5" fill="#14532d"/>
      <circle cx="41" cy="54" r="2" fill="#22c55e"/>
      <circle cx="61" cy="54" r="2" fill="#22c55e"/>
      {/* Hyped open mouth */}
      <ellipse cx="50" cy="70" rx="8" ry="5" fill="#14532d"/>
      <ellipse cx="50" cy="68" rx="6" ry="2" fill="white" opacity="0.8"/>
      {/* Jersey */}
      <path d="M18 82 C18 74, 82 74, 82 82 L82 100 L18 100 Z" fill="#052e16"/>
      <text x="50" y="94" textAnchor="middle" fontSize="9" fill="#22c55e" fontFamily="monospace" fontWeight="bold">GX</text>
    </svg>
  ),

  // 13 — Film Producer (amber/dark)
  ({ size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#0d0800"/>
      <circle cx="50" cy="50" r="48" stroke="#f59e0b" strokeWidth="2" opacity="0.6"/>
      {/* Slicked back hair */}
      <path d="M26 44 C26 26, 74 26, 74 44 L72 40 C70 30, 30 30, 28 40 Z" fill="#451a03"/>
      <path d="M28 40 C30 32, 70 32, 72 40" fill="#78350f"/>
      {/* Face */}
      <ellipse cx="50" cy="56" rx="20" ry="18" fill="#d97706" opacity="0.8"/>
      {/* Aviator sunglasses */}
      <path d="M28 50 Q28 44, 38 44 Q48 44, 48 50 Q48 58, 38 58 Q28 58, 28 50 Z" fill="#0d0800" stroke="#f59e0b" strokeWidth="1.5"/>
      <path d="M52 50 Q52 44, 62 44 Q72 44, 72 50 Q72 58, 62 58 Q52 58, 52 50 Z" fill="#0d0800" stroke="#f59e0b" strokeWidth="1.5"/>
      <line x1="48" y1="50" x2="52" y2="50" stroke="#f59e0b" strokeWidth="2"/>
      {/* Lens reflection */}
      <path d="M32 48 L36 46 L34 50 Z" fill="#f59e0b" opacity="0.4"/>
      <path d="M56 48 L60 46 L58 50 Z" fill="#f59e0b" opacity="0.4"/>
      {/* Stubble */}
      <ellipse cx="50" cy="70" rx="14" ry="6" fill="#78350f" opacity="0.4"/>
      {/* Director scarf */}
      <path d="M20 82 C20 74, 80 74, 80 82 L80 100 L20 100 Z" fill="#451a03"/>
      <path d="M38 78 L50 88 L62 78" stroke="#f59e0b" strokeWidth="2.5" fill="none"/>
      {/* Clapperboard pin */}
      <rect x="64" y="82" width="10" height="8" rx="1" fill="#f59e0b"/>
      <line x1="64" y1="85" x2="74" y2="85" stroke="#451a03" strokeWidth="1"/>
    </svg>
  ),

  // 14 — Social Media Strategist (coral/mint)
  ({ size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#050d0d"/>
      <circle cx="50" cy="50" r="48" stroke="#fb7185" strokeWidth="2" opacity="0.6"/>
      {/* Space buns hairstyle */}
      <circle cx="30" cy="26" r="11" fill="#831843"/>
      <circle cx="70" cy="26" r="11" fill="#831843"/>
      <circle cx="30" cy="26" r="7" fill="#be185d"/>
      <circle cx="70" cy="26" r="7" fill="#be185d"/>
      <path d="M26 44 C26 30, 74 30, 74 44 L72 40 C70 32, 30 32, 28 40 Z" fill="#831843"/>
      {/* Face */}
      <ellipse cx="50" cy="56" rx="19" ry="17" fill="#fef3c7"/>
      {/* Happy eyes */}
      <path d="M34 52 Q40 48 46 52" stroke="#831843" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <path d="M54 52 Q60 48 66 52" stroke="#831843" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      {/* Big smile */}
      <path d="M38 64 Q50 74 62 64" stroke="#be185d" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <path d="M40 64 Q50 71 60 64" fill="white" opacity="0.85"/>
      {/* Phone in hand */}
      <rect x="68" y="60" width="14" height="22" rx="3" fill="#050d0d" stroke="#fb7185" strokeWidth="1.5"/>
      <rect x="70" y="63" width="10" height="14" rx="1" fill="#fb7185" opacity="0.3"/>
      {/* Heart notification */}
      <path d="M72 66 C72 64, 76 64, 76 66 C76 68, 74 70, 74 70 C74 70, 72 68, 72 66 Z" fill="#fb7185"/>
      {/* Crop top */}
      <path d="M20 82 C20 74, 80 74, 80 82 L80 100 L20 100 Z" fill="#831843"/>
      <path d="M36 80 L50 88 L64 80" stroke="#fb7185" strokeWidth="2" fill="none"/>
    </svg>
  ),
];

// ─── Avatar Component ──────────────────────────────────────────────────────────
const AvatarSticker: React.FC<{ avatarId: number; size?: number }> = ({ avatarId, size = 40 }) => {
  const SvgComponent = AVATAR_SVGS[avatarId % AVATAR_SVGS.length];
  return (
    <div className="relative shrink-0">
      {/* Neon glow ring behind avatar */}
      <div className="absolute inset-0 rounded-full bg-pink-500/30 blur-md scale-110 pointer-events-none" />
      <div className="relative rounded-full overflow-hidden border-2 border-pink-500/50 shadow-[0_0_12px_rgba(236,72,153,0.5)]">
        <SvgComponent size={size} />
      </div>
    </div>
  );
};

// ─── Main Component ────────────────────────────────────────────────────────────
export const TestimonialsSection: React.FC = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [viewMode] = useState<'carousel' | 'grid'>('carousel');

  const row1 = REVIEWS_DATA.slice(0, 8);
  const row2 = REVIEWS_DATA.slice(8, 15);

  const renderCard = (review: Testimonial) => (
    <div
      key={review.id + '-card'}
      className="w-[340px] sm:w-[380px] shrink-0 bg-[#1c0a2d]/90 border border-purple-900/50 hover:border-pink-500/50 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between shadow-xl hover:shadow-[0_0_25px_rgba(236,72,153,0.25)] hover:-translate-y-1 group"
    >
      <div>
        {/* Top Quote & Rating */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1 text-amber-400">
            {Array.from({ length: review.rating }).map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <Quote className="w-5 h-5 text-pink-500/40 group-hover:text-pink-400 transition-colors" />
        </div>

        {/* Review Text */}
        <p className="text-xs sm:text-sm text-gray-200 leading-relaxed font-normal mb-5 line-clamp-4">
          "{review.reviewText}"
        </p>
      </div>

      {/* Author Footer — SVG Avatar instead of photo */}
      <div className="pt-3 border-t border-purple-900/40 flex items-center gap-3">
        <AvatarSticker avatarId={review.avatarId} size={40} />
        <div className="flex-1 min-w-0">
          <h4 className="text-xs font-bold text-white truncate flex items-center gap-1">
            {review.clientName}
            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 inline shrink-0" />
          </h4>
          <p className="text-[10px] text-gray-400 truncate">
            {review.role} @ {review.company}
          </p>
          <span className="text-[9px] text-pink-400 font-mono-code block mt-0.5">
            {review.serviceUsed}
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <section className="relative py-24 z-10 overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-pink-500/10 blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-purple-600/10 blur-[150px] pointer-events-none rounded-full" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 px-4 sm:px-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-300 text-xs font-mono-code mb-4 shadow-lg">
          <Sparkles className="w-3.5 h-3.5 text-pink-400" />
          <span>CLIENT REVIEWS</span>
        </div>

        <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight mb-4">
          What Our <span className="aura-gradient-sunset">Clients Say</span>
        </h2>

        <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
          Over 1200+ creators, streamers, and tech founders trust Aura Artistry. Here is what all 15 top clients say in our animated live feed.
        </p>
      </div>

      {viewMode === 'carousel' ? (
        <div
          className="space-y-6 relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {isPaused && (
            <div className="absolute top-2 right-8 z-20 pointer-events-none px-3 py-1 rounded-full bg-black/80 border border-pink-500/40 text-[10px] font-mono-code text-pink-300 flex items-center gap-1.5 animate-pulse">
              <span className="w-1.5 h-1.5 rounded-full bg-pink-500" />
              CAROUSEL PAUSED
            </div>
          )}

          {/* Row 1: Leftward Marquee */}
          <div className="relative w-full overflow-hidden py-2">
            <div className={`animate-marquee-left gap-6 ${isPaused ? 'style-paused' : ''}`}>
              {[...row1, ...row1, ...row1].map((review, idx) => (
                <React.Fragment key={`r1-${review.id}-${idx}`}>
                  {renderCard(review)}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Row 2: Rightward Marquee */}
          <div className="relative w-full overflow-hidden py-2">
            <div className={`animate-marquee-right gap-6 ${isPaused ? 'style-paused' : ''}`}>
              {[...row2, ...row2, ...row2].map((review, idx) => (
                <React.Fragment key={`r2-${review.id}-${idx}`}>
                  {renderCard(review)}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS_DATA.map((review) => (
            <div key={review.id} className="w-full">{renderCard(review)}</div>
          ))}
        </div>
      )}
    </section>
  );
};