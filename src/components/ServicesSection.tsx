import React from 'react';
import { AURA_SERVICES } from '../data/auraData';

// ─── Service Character Image Imports (local assets/services folder) ────────────
import webDesign        from '../assets/services/web-design.png';
import logoMascot       from '../assets/services/logo-mascot.png';
import appDevelopment   from '../assets/services/app-development.png';
// import streamOverlays   from '../assets/services/stream-overlays.png';
import tattooClothing   from '../assets/services/tattoo-clothing.png';
// import seoOptimization  from '../assets/services/seo-optimization.png';
// import contentCreation  from '../assets/services/content-creation.png';
// import socialBranding   from '../assets/services/social-branding.png';
import emoteBanner      from '../assets/services/emote-banner.png';
import nft              from '../assets/services/nft.png';
// import digitalMarketing from '../assets/services/digital-marketing.png';
// import videoAnimation   from '../assets/services/video-animation.png';
// import furryArt         from '../assets/services/furry-art.png';
// import comicBooks       from '../assets/services/comic-books.png';
// import eBooks           from '../assets/services/e-books.png';
// import indieGame        from '../assets/services/indie-game.png';
// import discordBot       from '../assets/services/discord-bot.png';
import aiSaas           from '../assets/services/ai-saas.png';
import aiVoiceAgent     from '../assets/services/ai-voice-agent.png';
// import gameDev          from '../assets/services/game-dev.png';

interface ServicesSectionProps {
  onSelectService?: (slug: string) => void;
  onCustomOrder?: (summary: string) => void;
}

// ─── Service Sticker Map (slug → imported image + text) ────────────────────────
const SERVICE_STICKERS: Record<string, {
  title: string;
  desc: string;
  imageUrl: string;
}> = {
  'web-design': {
    title: 'Website Design and Development',
    desc: 'We design and develop responsive, high-performance websites that are user-friendly, visually appealing, and optimized for search engines.',
    imageUrl: webDesign,
  },
  'logo-mascot': {
    title: 'Logo Design and Mascot Design',
    desc: 'Our team of skilled designers can create a unique and memorable logo or mascot that reflects your brand\'s core values and visual identity.',
    imageUrl: logoMascot,
  },
  'app-development': {
    title: 'App Development',
    desc: 'Our developers can create customized web and mobile applications that meet your specific requirements with ultra-fast speed.',
    imageUrl: appDevelopment,
  },
  // 'stream-overlays': {
  //   title: 'Overlay and Stream Packages',
  //   desc: 'We provide custom stream overlays, webm stingers, and packages to help you enhance your streaming experience and stand out.',
  //   imageUrl: streamOverlays,
  // },
  'tattoo-clothing': {
    title: 'Tattoo & Clothing Design',
    desc: 'We\'ve got you covered with the latest tattoo designs. Our specialists can also help boost your clothing brand with dope streetwear graphics.',
    imageUrl: tattooClothing,
  },
  // 'seo-optimization': {
  //   title: 'Search Engine Optimization',
  //   desc: 'Boost your website\'s visibility and attract more organic traffic through effective SEO strategies tailored to your unique content.',
  //   imageUrl: seoOptimization,
  // },
  // 'content-creation': {
  //   title: 'Content Writing',
  //   desc: 'Expert content writing services that drive engagement and boost SEO. Transform your ideas into compelling, high-quality content with our team.',
  //   imageUrl: contentCreation,
  // },
  // 'social-branding': {
  //   title: 'Social Media Management',
  //   desc: 'Comprehensive social media management to amplify your brand\'s online presence. Engage, grow, and retain your audience with our strategies.',
  //   imageUrl: socialBranding,
  // },
  'emote-banner': {
    title: 'Emotes & Channel Banners',
    desc: 'Custom animated Twitch emotes, sub badges, and 4K channel banners designed to engage your chat and elevate your streaming brand.',
    imageUrl: emoteBanner,
  },
  'nft': {
    title: 'NFT & Crypto Art Generation',
    desc: 'Generative 10k NFT collection artwork, 3D traits, metadata IPFS deployment, and smart contract integration for Web3 projects.',
    imageUrl: nft,
  },
  // 'digital-marketing': {
  //   title: 'Digital Marketing & Ads',
  //   desc: 'Data-driven marketing campaigns, 3D animated video ads, and high-converting funnel copy that scale your business revenue.',
  //   imageUrl: digitalMarketing,
  // },
  // 'video-animation': {
  //   title: '2D & 3D Video Animation',
  //   desc: 'Cinematic 3D animation, motion graphics, commercial intro trailers, and custom sound design produced by expert animators.',
  //   imageUrl: videoAnimation,
  // },
  // 'furry-art': {
  //   title: 'VTuber & Furry Avatar Rigging',
  //   desc: '3D VRChat avatars, Live2D rigging, PhysBone fur dynamics, and 52 ARKit blendshapes custom-built for VTubers and creators.',
  //   imageUrl: furryArt,
  // },
  // 'comic-books': {
  //   title: 'Comic Books & Motion Art',
  //   desc: 'Interactive motion comics, custom manga panel illustrations, hand-drawn character artwork, and professional lettering.',
  //   imageUrl: comicBooks,
  // },
  // 'e-books': {
  //   title: 'E-Book & Print Formatting',
  //   desc: 'Professional EPUB and Kindle e-book formatting, 3D photorealistic book cover renders, and print-ready PDF layouts.',
  //   imageUrl: eBooks,
  // },
  // 'indie-game': {
  //   title: 'Indie Game Art & UI Kits',
  //   desc: 'Unreal & Unity game UI packages, 2D sprite sheet animations, low-poly 3D game props, and immersive environmental assets.',
  //   imageUrl: indieGame,
  // },
  // 'discord-bot': {
  //   title: 'Discord Bot & Automation',
  //   desc: 'Custom Discord bots, slash commands, automated moderation, verification flows, API integrations, and 24/7 cloud hosting.',
  //   imageUrl: discordBot,
  // },
  'ai-saas': {
    title: 'AI SaaS Product & Web App',
    desc: 'Full-stack generative AI web applications, custom Gemini API pipelines, user authentication, subscription billing, and responsive dashboards.',
    imageUrl: aiSaas,
  },
  'ai-voice-agent': {
    title: 'AI Voice Agent & Multilingual Bot',
    desc: 'Real-time WebRTC AI voice agents, speech recognition & synthesis in Urdu, Hindi, English, Spanish, and 40+ languages.',
    imageUrl: aiVoiceAgent,
  },
  // 'game-dev': {
  //   title: 'Android & Unreal Game Development',
  //   desc: 'High-performance 3D & 2D game development for Android Play Store and PC/Steam using Unreal Engine 5 & Unity.',
  //   imageUrl: gameDev,
  // },
};

// ─── Hover shake-once keyframes (same as portfolio) ────────────────────────────
const SERVICE_STYLES = `
  @keyframes svc-shake-once {
    0%   { transform: translateX(0)    rotate(0deg);   }
    12%  { transform: translateX(-5px) rotate(-1.5deg);}
    25%  { transform: translateX(5px)  rotate(1.5deg); }
    37%  { transform: translateX(-4px) rotate(-1deg);  }
    50%  { transform: translateX(4px)  rotate(1deg);   }
    62%  { transform: translateX(-2px) rotate(0deg);   }
    75%  { transform: translateX(2px)  rotate(0deg);   }
    100% { transform: translateX(0)    rotate(0deg);   }
  }

  .svc-card {
    transition: background 0.3s ease, border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
  }

  .svc-card:hover {
    animation: svc-shake-once 0.45s cubic-bezier(.36,.07,.19,.97) both;
  }

  /* Character image: natural size, no crop, floats on card bg */
  .svc-char-img {
    display: block;
    width: 96px;
    height: 96px;
    object-fit: contain;
    pointer-events: none;
    user-select: none;
    -webkit-user-drag: none;
    filter: drop-shadow(0 8px 20px rgba(236, 72, 153, 0.45));
    transition: transform 0.3s ease, filter 0.3s ease;
  }

  .svc-card:hover .svc-char-img {
    transform: scale(1.15) translateY(-4px);
    filter: drop-shadow(0 12px 28px rgba(236, 72, 153, 0.7));
  }
`;

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
}) => {
  return (
    <section id="services-section" className="relative pt-6 sm:pt-24 pb-16 sm:pb-24 px-4 sm:px-6 max-w-7xl mx-auto z-10">

      {/* Inject styles */}
      <style>{SERVICE_STYLES}</style>

      {/* ── Header ───────────────────────────────────────────────────────── */}
      <div className="text-left mb-12 max-w-4xl">
        <div className="flex items-center gap-2 mb-3">
          <span className="h-[2px] w-8 bg-pink-500 inline-block" />
          <span className="font-mono-code text-xs font-bold text-pink-400 tracking-widest uppercase">
            SERVICES
          </span>
          <span className="h-[2px] w-8 bg-pink-500 inline-block" />
        </div>

        <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-none mb-4">
          We Do Everything <span className="text-pink-500">.</span>
        </h2>

        <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-normal">
          At <strong className="text-white">Aura Artistry</strong>, we pride ourselves on being your
          one-stop solution for all your graphic design, 3D art, website development, and branding
          needs. Our team of skilled professionals is equipped to handle a wide variety of design
          projects, ensuring that we can meet the diverse needs of our clients.
        </p>
      </div>

      {/* ── Services Grid Container ───────────────────────────────────────── */}
      <div className="bg-[#190927] border border-purple-900/60 rounded-2xl p-4 sm:p-6 shadow-[0_15px_50px_rgba(0,0,0,0.8)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">

          {AURA_SERVICES.map((service) => {
            const sticker = SERVICE_STICKERS[service.slug] ?? {
              title: service.title,
              desc: service.description,
              imageUrl: '',
            };

            return (
              <div
                key={service.id}
                onClick={() => onSelectService?.(service.slug)}
                className="svc-card group relative bg-[#220d35] hover:bg-[#2c1143] border border-purple-900/40 hover:border-pink-500/50 rounded-xl p-6 flex flex-col items-center text-center cursor-pointer hover:shadow-[0_10px_30px_rgba(236,72,153,0.15)]"
              >

                {/* ── Character Image — transparent PNG, floats on card bg ── */}
                <div className="relative mb-4 flex items-center justify-center h-24">
                  {sticker.imageUrl ? (
                    <img
                      src={sticker.imageUrl}
                      alt={sticker.title}
                      draggable={false}
                      className="svc-char-img"
                      // ✅ No background box/circle behind it
                      // ✅ Transparent PNG sits directly on purple card
                      // ✅ Pink neon drop-shadow glow via CSS filter
                    />
                  ) : (
                    // Fallback emoji if image missing
                    <span className="text-5xl drop-shadow-[0_5px_15px_rgba(236,72,153,0.5)]">
                      ✦
                    </span>
                  )}
                </div>

                {/* ── Title ─────────────────────────────────────────────── */}
                <h3 className="text-base font-black text-white group-hover:text-pink-300 transition-colors leading-snug mb-2">
                  {sticker.title}
                </h3>

                {/* ── Description ───────────────────────────────────────── */}
                <p className="text-xs text-gray-300 leading-relaxed font-normal">
                  {sticker.desc}
                </p>

              </div>
            );
          })}

        </div>
      </div>

    </section>
  );
};