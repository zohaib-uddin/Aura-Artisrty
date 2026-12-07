/* introduced by prompt six */
/* introduced by prompt seven */
/* introduced by prompt eight */
/* introduced by prompt nine */
import { 
  AuraService, 
  GalleryItem, 
  ShopItem, 
  Testimonial,
  MilestoneItem,
  TeamMember,
  DiscordValueItem,
  AwardItem,
  ToolItem,
  RateMenuItem,
  WebsiteTier,
  StreamBundle,
  FaqItem,
  StudioLocation,
  SocialLink,
  KbItem,
  EmoteTileItem,
  ChannelBannerItem,
  TattooInkItem,
  GarmentMockupItem,
  NFTCollectionGroup,
  StreamOverlayScene,
  MarketingPackageItem,
  MarketingCampaignItem,
  KitItem
} from '../types';

export const WEBSITE_TIERS: WebsiteTier[] = [
  {
    id: 'tier-silver',
    name: 'Silver Class',
    classTag: 'ORBITAL CLASS v1.0',
    price: 159,
    accentColor: 'cyan',
    features: [
      'Logo design inclusion',
      '2 pages custom website layout',
      'Complete web development',
      '2 revisions included',
      'Royalty-free images',
      '1 jQuery slider banner',
      '1 query contact form',
      'W3C HTML validation',
      'Full deployment setup'
    ]
  },
  {
    id: 'tier-bronze',
    name: 'Bronze Class',
    classTag: 'INTERSTELLAR CLASS v2.0',
    price: 300,
    isMostBoarded: true,
    accentColor: 'orange',
    features: [
      'Logo design & brand guide',
      '4 pages custom web layout',
      '4 royalty-free stock images',
      '3 jQuery slider banners',
      'Lead capturing form integration',
      'Complete W3C certified HTML',
      'Complete deployment & DNS',
      'Unlimited minor tweaks'
    ]
  },
  {
    id: 'tier-diamond',
    name: 'Diamond Class',
    classTag: 'NEBULA CLASS v3.0',
    price: 499,
    accentColor: 'purple',
    features: [
      'Full brand asset bundle',
      '6 pages custom web application',
      '6 royalty-free stock images',
      '3 jQuery slider banners',
      'Lead capturing form',
      'Complete W3C certified HTML',
      'Free custom icon design',
      'Mobile responsive with extra changes',
      'Free Google friendly sitemap'
    ]
  }
];

export const AURA_SERVICES: AuraService[] = [
  {
    id: 's1',
    slug: 'web-design',
    title: 'Website Design & Development',
    description: 'Visually pleasing sites aligned with brand identity, understanding your vision, audience, and objectives, translating them into a custom design and a unique online presence.',
    category: 'Web & Digital',
    gradient: 'nebula',
    iconName: 'Globe',
    priceRange: '$800 - $4000',
    popular: true,
    badge: 'SERVICE // WEB DEV',
    heroCopy: 'We build visually pleasing sites aligned with your brand identity. Understanding your vision, audience, and objectives, we translate them into a custom design and a unique online presence.',
    briefParagraphs: [
      'Your website is your digital flagship and first impression. We deliver exceptional, high-converting web designs that engage and captivate your global audience from the first millisecond.',
      'By fusing spatial WebGL 3D elements, ultra-fluid GSAP micro-interactions, and pristine responsive CSS, we construct unique digital homes engineered for speed, conversion, and brand dominance.'
    ],
    process: [
      {
        number: '01',
        title: 'Discovery & Strategy',
        description: 'We deep-dive into your vision, target audience, and brand architecture. Our team establishes clear objectives and technical milestones for launch.',
        iconName: 'Compass'
      },
      {
        number: '02',
        title: 'Custom Design',
        description: 'We craft custom wireframes and interactive Figma mockups. Every typography pair, metallic accent, and spatial layout is aligned with your identity.',
        iconName: 'Layout'
      },
      {
        number: '03',
        title: 'Development',
        description: 'We translate designs into ultra-clean HTML5, Tailwind CSS, and WebGL React codebases. Optimized for 60fps performance and responsive fidelity across all screens.',
        iconName: 'Code'
      },
      {
        number: '04',
        title: 'Testing & Launch',
        description: 'Rigorous W3C validation, cross-browser audits, SEO meta tags, and lighthouse optimization. We deploy to high-speed global CDNs with zero downtime.',
        iconName: 'Rocket'
      },
      {
        number: '05',
        title: 'Support & Handover',
        description: 'Complete source file transfer, video walkthroughs, and 30-day post-launch technical support. Your digital home is 100% owned by you.',
        iconName: 'ShieldCheck'
      }
    ],
    packages: WEBSITE_TIERS,
    portfolio: [
      {
        id: 'web-p1',
        title: 'Nebula OS - WebGL Cyber Terminal',
        category: 'Cyber',
        rarity: 'MYTHIC',
        upvotes: 342,
        challenge: 'Build a high-performance 3D interactive terminal experience with low memory overhead on mobile devices.',
        solution: 'Implemented instanced GLTF rendering and custom WebGL fragment shaders in Three.js with dynamic LOD switching.',
        stack: ['HTML5', 'CSS3', 'JavaScript', 'GSAP', 'Three.js'],
        timeline: '2-3 weeks',
        gradientSkin: 'from-cyan-600 via-purple-700 to-indigo-900',
        layoutVariant: 'hero-center'
      },
      {
        id: 'web-p2',
        title: 'Aetheria Guild - Gaming Hub',
        category: 'Gaming',
        rarity: 'LEGENDARY',
        upvotes: 289,
        challenge: 'Craft a high-energy community site with live Twitch stream embeds, tournament brackets, and Discord sync.',
        solution: 'Engineered a modular responsive web platform featuring real-time stream state detection and custom dark-mode glass HUDs.',
        stack: ['HTML5', 'CSS3', 'React', 'Tailwind', 'GSAP'],
        timeline: '2 weeks',
        gradientSkin: 'from-fuchsia-600 via-pink-700 to-purple-950',
        layoutVariant: 'split'
      },
      {
        id: 'web-p3',
        title: 'Vogue Cyberwear - Streetwear E-Commerce',
        category: 'E-commerce',
        rarity: 'LEGENDARY',
        upvotes: 215,
        challenge: 'Provide a luxury 3D product view experience for streetwear apparel without slowing down checkout speed.',
        solution: 'Built a lightweight Shopify/React storefront using WebGL 360-degree garment rotators and instant cart state.',
        stack: ['Shopify', 'React', 'Tailwind', 'Three.js', 'Figma'],
        timeline: '3 weeks',
        gradientSkin: 'from-amber-500 via-rose-600 to-purple-900',
        layoutVariant: 'grid'
      },
      {
        id: 'web-p4',
        title: 'Aura Cloud - SaaS Analytics Dashboard',
        category: 'SaaS',
        rarity: 'EPIC',
        upvotes: 198,
        challenge: 'Transform dense server metrics into intuitive, glowing data visualizations.',
        solution: 'Designed a dark-mode neon dashboard utilizing Recharts and D3 for real-time telemetry streaming.',
        stack: ['React', 'TypeScript', 'Tailwind', 'D3.js', 'Figma'],
        timeline: '2 weeks',
        gradientSkin: 'from-blue-600 via-teal-600 to-slate-900',
        layoutVariant: 'split'
      },
      {
        id: 'web-p5',
        title: 'Kitsune Agency - Portfolio Showcase',
        category: 'Portfolio',
        rarity: 'LEGENDARY',
        upvotes: 310,
        challenge: 'Stand out in a crowded creative agency market with interactive WebGL artwork cards.',
        solution: 'Created fluid page transitions and magnetic cursor effects with custom GLSL displacement shaders.',
        stack: ['HTML5', 'CSS3', 'JavaScript', 'GSAP', 'WebGL'],
        timeline: '2 weeks',
        gradientSkin: 'from-purple-600 via-pink-600 to-blue-900',
        layoutVariant: 'hero-center'
      },
      {
        id: 'web-p6',
        title: 'Omni AI - Machine Intelligence Suite',
        category: 'SaaS',
        rarity: 'MYTHIC',
        upvotes: 412,
        challenge: 'Present complex generative AI models with a futuristic, credible, and conversion-focused aesthetic.',
        solution: 'Designed an interactive neural particle canvas paired with live audio synthesis preview widgets.',
        stack: ['React', 'Three.js', 'Tailwind', 'Figma', 'GSAP'],
        timeline: '3 weeks',
        gradientSkin: 'from-[#06b6d4] via-blue-700 to-purple-950',
        layoutVariant: 'grid'
      },
      {
        id: 'web-p7',
        title: 'Chrono Synth - Audio VST Web Platform',
        category: 'WebGL',
        rarity: 'EPIC',
        upvotes: 176,
        challenge: 'Build a browser-based synthesizer interface with real-time Web Audio API waveform visualization.',
        solution: 'Mapped Web Audio oscillator nodes to an interactive glowing canvas with custom rotary knobs.',
        stack: ['HTML5', 'Web Audio API', 'Canvas2D', 'JavaScript', 'CSS3'],
        timeline: '2 weeks',
        gradientSkin: 'from-emerald-500 via-teal-700 to-slate-950',
        layoutVariant: 'split'
      },
      {
        id: 'web-p8',
        title: 'Solaris - VTuber World Hub',
        category: 'VTuber Hub',
        rarity: 'LEGENDARY',
        upvotes: 264,
        challenge: 'Display 3D VRM VTuber models directly in the web browser with custom lighting controls.',
        solution: 'Integrated @pixiv/three-vrm parser into a high-speed landing page with custom pose presets.',
        stack: ['Three.js', 'VRM', 'React', 'Tailwind', 'GSAP'],
        timeline: '2-3 weeks',
        gradientSkin: 'from-pink-500 via-purple-600 to-indigo-900',
        layoutVariant: 'hero-center'
      },
      {
        id: 'web-p9',
        title: 'Hyperion DAO - Web3 Community Portal',
        category: 'Community',
        rarity: 'EPIC',
        upvotes: 192,
        challenge: 'Create an authoritative decentralized governance portal with token gate verification UI.',
        solution: 'Developed a crisp, high-contrast dark layout with custom glassmorphic proposal voting cards.',
        stack: ['HTML5', 'CSS3', 'React', 'Tailwind', 'TypeScript'],
        timeline: '2 weeks',
        gradientSkin: 'from-violet-600 via-indigo-800 to-black',
        layoutVariant: 'grid'
      }
    ],
    faq: [
      {
        id: 'faq-w1',
        question: 'Is my site mobile friendly?',
        answer: 'Yes! Every site we build is engineered with mobile-first CSS architecture, ensuring seamless responsiveness from 320px smartphones to 4K ultra-wide monitors.'
      },
      {
        id: 'faq-w2',
        question: 'Will my site be SEO ready?',
        answer: 'Absolutely. We write semantic HTML5 markup, structured JSON-LD schemas, fast WebP assets, and meta descriptions. Diamond tier includes full automated sitemap generation.'
      },
      {
        id: 'faq-w3',
        question: 'Can I update it myself?',
        answer: 'Yes. We offer headless CMS integrations (WordPress, Shopify, Sanity, or Strapi) so you can easily edit text, images, and blog posts without touching code.'
      },
      {
        id: 'faq-w4',
        question: 'Do you redesign existing sites?',
        answer: 'Yes! We specialize in modernizing outdated websites into sleek, high-performing WebGL experiences. The same transparent whole-dollar packages apply.'
      }
    ],
    mood: {
      primaryGlow: '#06b6d4',
      secondaryGlow: '#a855f7',
      particleGlyphs: ['< />', '{ }', 'HTML', 'CSS', '#', '01', 'div', 'flex'],
      gridStyle: 'blueprint'
    }
  },
  {
    id: 's2',
    slug: 'app-development',
    title: 'App Development',
    description: 'Comprehensive app development services to turn ideas into fully functional and engaging mobile applications, understanding the growing importance of mobile apps, committed to high-quality apps that meet your specific needs and objectives.',
    category: 'Mobile & Digital',
    gradient: 'aurora',
    iconName: 'Smartphone',
    priceRange: '$2,000 - $4500',
    popular: true,
    badge: 'SERVICE // APP DEV',
    heroCopy: 'Comprehensive app development services to turn ideas into fully functional and engaging mobile applications. Understanding the growing importance of mobile apps, we are committed to high-quality apps that meet your specific needs and objectives.',
    briefParagraphs: [
      'Our app development process brings together creativity, technical expertise, and a user-centric approach to deliver exceptional results.',
      'Whether you need a native iOS and Android application or a cross-platform solution using Flutter or React Native, we build high-performance mobile apps engineered for speed, engagement, and 60fps fluidity.'
    ],
    process: [
      {
        number: '01',
        title: 'Consultation & Conceptualization',
        description: 'We take the time to understand your app idea, target audience, and business goals. Our team works closely with you to refine the concept, identify key features, and map out a strategy for success.',
        iconName: 'Compass'
      },
      {
        number: '02',
        title: 'Design & User Experience',
        description: 'Our design team crafts visually appealing and intuitive interfaces that ensure a seamless user experience. We focus on creating engaging visuals, smooth navigation, and cohesive design aligned with your brand identity.',
        iconName: 'Layout'
      },
      {
        number: '03',
        title: 'Development & Testing',
        description: 'Using the latest technologies and coding standards, we bring your app to life. Our developers write clean, efficient code and adhere to industry best practices. Rigorous testing is conducted at every stage to ensure flawless performance across devices and platforms.',
        iconName: 'Code'
      }
    ],
    portfolio: [
      {
        id: 'app-p1',
        title: 'Apex Legends Companion App',
        category: 'Gaming',
        rarity: 'MYTHIC',
        upvotes: 412,
        challenge: 'Build a zero-latency live stat tracker for battle royale matches on iOS & Android.',
        solution: 'Engineered a WebSocket client syncing live match telemetry with sub-50ms render latency.',
        stack: ['Flutter', 'Firebase', 'Figma'],
        timeline: '6 weeks',
        gradientSkin: 'from-purple-600 via-fuchsia-700 to-indigo-950',
        layoutVariant: 'hero-center'
      },
      {
        id: 'app-p2',
        title: 'PulseFit Pro - AI Workout Tracker',
        category: 'Fitness',
        rarity: 'LEGENDARY',
        upvotes: 389,
        challenge: 'Real-time camera pose estimation for rep counting without draining mobile battery.',
        solution: 'Optimized TensorFlow Lite model running locally on iOS Neural Engine and Android NNAPI.',
        stack: ['React Native', 'TensorFlow', 'Figma'],
        timeline: '8 weeks',
        gradientSkin: 'from-emerald-600 via-teal-700 to-slate-950',
        layoutVariant: 'split'
      },
      {
        id: 'app-p3',
        title: 'CyberDrop Streetwear Drops',
        category: 'E-commerce',
        rarity: 'LEGENDARY',
        upvotes: 295,
        challenge: 'Handle 50,000 concurrent users during flash shoe drops with 3D AR product try-on.',
        solution: 'Integrated SceneViewer / QuickLook AR with serverless queue checkout flow.',
        stack: ['Flutter', 'Shopify API', 'Firebase'],
        timeline: '6 weeks',
        gradientSkin: 'from-amber-500 via-orange-600 to-purple-950',
        layoutVariant: 'grid'
      },
      {
        id: 'app-p4',
        title: 'Aetherium NFT Wallet & Vault',
        category: 'NFT',
        rarity: 'MYTHIC',
        upvotes: 340,
        challenge: 'Secure hardware-level wallet encryption with Web3 token gallery rendering.',
        solution: 'Utilized Secure Enclave / KeyStore native modules paired with Web3.js caching.',
        stack: ['React Native', 'Web3.js', 'Figma'],
        timeline: '7 weeks',
        gradientSkin: 'from-blue-600 via-indigo-800 to-slate-950',
        layoutVariant: 'split'
      },
      {
        id: 'app-p5',
        title: 'Kitsune Social Guild',
        category: 'Social',
        rarity: 'EPIC',
        upvotes: 210,
        challenge: 'Group voice chat and live spatial avatar reaction rooms.',
        solution: 'Implemented WebRTC audio mesh with spatial panning and Lottie animations.',
        stack: ['Flutter', 'WebRTC', 'Firebase'],
        timeline: '5 weeks',
        gradientSkin: 'from-fuchsia-600 via-purple-700 to-indigo-900',
        layoutVariant: 'hero-center'
      },
      {
        id: 'app-p6',
        title: 'Aura Sync - Smart Home HUD',
        category: 'SaaS',
        rarity: 'EPIC',
        upvotes: 180,
        challenge: 'Bluetooth Low Energy device discovery and low-latency RGB light controls.',
        solution: 'Built custom C++ native BLE wrapper with reactive state management.',
        stack: ['React Native', 'BLE', 'Figma'],
        timeline: '4 weeks',
        gradientSkin: 'from-teal-600 via-cyan-700 to-slate-950',
        layoutVariant: 'grid'
      },
      {
        id: 'app-p7',
        title: 'VaporWave Mobile Music Studio',
        category: 'Gaming',
        rarity: 'LEGENDARY',
        upvotes: 275,
        challenge: 'Low-latency mobile drum pad with Web Audio synth engine.',
        solution: 'Mapped native C++ audio synthesizer engine with low-latency buffer queues.',
        stack: ['Flutter', 'C++', 'Figma'],
        timeline: '6 weeks',
        gradientSkin: 'from-purple-700 via-pink-600 to-blue-950',
        layoutVariant: 'split'
      },
      {
        id: 'app-p8',
        title: 'Chrono Tracker - Habit Builder',
        category: 'Fitness',
        rarity: 'EPIC',
        upvotes: 195,
        challenge: 'Offline-first habit synchronization with background push notifications.',
        solution: 'SQLite local database synced automatically upon network reconnection.',
        stack: ['React Native', 'SQLite', 'Firebase'],
        timeline: '4 weeks',
        gradientSkin: 'from-emerald-500 via-teal-800 to-black',
        layoutVariant: 'hero-center'
      },
      {
        id: 'app-p9',
        title: 'Solana Pay Merchant App',
        category: 'NFT',
        rarity: 'MYTHIC',
        upvotes: 312,
        challenge: 'Instant QR code payment verification on Solana blockchain.',
        solution: 'Built lightning-fast RPC listener with instant sound confirmation.',
        stack: ['Flutter', 'Solana Pay', 'Figma'],
        timeline: '5 weeks',
        gradientSkin: 'from-blue-700 via-cyan-800 to-slate-950',
        layoutVariant: 'grid'
      },
      {
        id: 'app-p10',
        title: 'Gourmet Go - Cloud Kitchen App',
        category: 'E-commerce',
        rarity: 'EPIC',
        upvotes: 220,
        challenge: 'Real-time driver GPS tracking and live kitchen status updates.',
        solution: 'Integrated Google Maps SDK with WebSocket courier position updates.',
        stack: ['React Native', 'Google Maps', 'Firebase'],
        timeline: '6 weeks',
        gradientSkin: 'from-amber-600 via-orange-700 to-slate-950',
        layoutVariant: 'split'
      },
      {
        id: 'app-p11',
        title: 'VTuber Live Soundboard App',
        category: 'Social',
        rarity: 'LEGENDARY',
        upvotes: 288,
        challenge: 'Remote OBS sound trigger app for VTubers streaming on Twitch.',
        solution: 'WebSocket bridge connecting mobile phone taps directly to OBS Studio.',
        stack: ['Flutter', 'OBS WebSocket', 'Figma'],
        timeline: '4 weeks',
        gradientSkin: 'from-pink-600 via-purple-800 to-indigo-950',
        layoutVariant: 'hero-center'
      },
      {
        id: 'app-p12',
        title: 'Zenith Crypto Portfolio',
        category: 'NFT',
        rarity: 'EPIC',
        upvotes: 204,
        challenge: 'Live price tracking and candlestick charts for 500+ altcoins.',
        solution: 'High-frequency WebSocket price streams rendering via Skia graphics.',
        stack: ['React Native', 'Skia', 'Figma'],
        timeline: '5 weeks',
        gradientSkin: 'from-indigo-600 via-blue-800 to-black',
        layoutVariant: 'grid'
      }
    ],
    faq: [
      {
        id: 'faq-a1',
        question: 'Native or cross-platform?',
        answer: 'We recommend cross-platform frameworks like Flutter or React Native for maximum speed, cost efficiency, and 60fps performance on both iOS and Android.'
      },
      {
        id: 'faq-a2',
        question: 'Do you publish to stores?',
        answer: 'Yes! We handle full App Store and Google Play Store submission, compliance audits, and store listing handover.'
      },
      {
        id: 'faq-a3',
        question: 'Can I add features later?',
        answer: 'Absolutely. We architect every mobile app with clean, modular code so new features and API endpoints can be added seamlessly.'
      },
      {
        id: 'faq-a4',
        question: 'Do I get the source code?',
        answer: 'Yes! You receive 100% full ownership and transfer of the source code repository upon project completion.'
      }
    ],
    mood: {
      primaryGlow: '#06b6d4',
      secondaryGlow: '#3b82f6',
      particleGlyphs: ['01', 'iOS', 'APK', 'HEX', 'RAM', '60FPS', 'SYS', '{ }', 'API'],
      gridStyle: 'hex'
    }
  },
  {
    id: 's3',
    slug: 'logo-mascot',
    title: 'Logo & Mascot Design',
    description: 'Unique and memorable logos and mascots that make a lasting impression, your logo is the visual representation of your brand, we work closely with you to capture your brand\'s essence and create a logo that stands out from the crowd.',
    category: 'Branding',
    gradient: 'sunset',
    iconName: 'Shield',
    priceRange: '$100 - $450',
    popular: true,
    badge: 'SERVICE // BRAND FORGE',
    heroCopy: 'Unique and memorable logos and mascots that make a lasting impression. Your logo is the visual representation of your brand — we work closely with you to capture your brand\'s essence and create a logo that stands out from the crowd.',
    briefParagraphs: [
      'Our process begins with understanding your brand, target audience, and industry. We conduct thorough research to ensure your logo is visually appealing and aligned with your core values.',
      'We believe in simplicity and aim for logos that are clean, timeless, and instantly recognizable. Whether starting from scratch or refreshing an existing identity, we craft icons and mascots that build trust.'
    ],
    process: [
      {
        number: '01',
        title: 'Brand Research',
        description: 'Deep-dive into your brand story, target audience, competitor landscape, and core values to establish a clear visual direction.',
        iconName: 'Compass'
      },
      {
        number: '02',
        title: 'Concept Sketching',
        description: 'Exploring simplicity first across three distinct creative directions, experimenting with shapes, monograms, and character silhouettes.',
        iconName: 'Layout'
      },
      {
        number: '03',
        title: 'Vector Crafting',
        description: 'Precision vector geometry, custom typography, timeless proportions, and color science mapped for print and digital screens.',
        iconName: 'Sparkles'
      },
      {
        number: '04',
        title: 'Kit Delivery',
        description: 'Complete brand kit delivery with vector AI/SVG, high-res PNGs, brand color sheet, and optional logo reveal animation or mascot VTuber rigging.',
        iconName: 'Rocket'
      }
    ],
    logoWall: [
      { id: 'lw-1', brandName: 'Kitsune Cyber', industry: 'Esports & Gaming', year: '2026', spanClass: 'col-span-1 row-span-1', rotationDeg: -3, gradientSkin: 'from-pink-600 via-purple-700 to-indigo-900', deliverables: ['Vector AI', 'SVG', 'PNG', 'Brand Sheet'], monogram: 'KC' },
      { id: 'lw-2', brandName: 'Aetherium Blade', industry: 'Web3 & Studio', year: '2025', spanClass: 'col-span-2 row-span-1', rotationDeg: 2, gradientSkin: 'from-cyan-600 via-blue-700 to-slate-950', deliverables: ['Vector AI', 'SVG', '3D Render'], monogram: 'AB' },
      { id: 'lw-3', brandName: 'Cat Cafe Crest', industry: 'Hospitality', year: '2026', spanClass: 'col-span-1 row-span-1', rotationDeg: -4, gradientSkin: 'from-amber-500 via-orange-600 to-purple-950', deliverables: ['Vector AI', 'SVG', 'PNG'], monogram: 'CC' },
      { id: 'lw-4', brandName: 'Vapor Wave', industry: 'Audio & Music', year: '2025', spanClass: 'col-span-1 row-span-1', rotationDeg: 4, gradientSkin: 'from-fuchsia-600 via-pink-700 to-purple-950', deliverables: ['Vector AI', 'SVG', 'Animation'], monogram: 'VW' },
      { id: 'lw-5', brandName: 'Solaris Guild', industry: 'VTuber Community', year: '2026', spanClass: 'col-span-1 row-span-2', rotationDeg: -2, gradientSkin: 'from-purple-600 via-indigo-800 to-black', deliverables: ['Vector AI', 'SVG', 'PNG'], monogram: 'SG' },
      { id: 'lw-6', brandName: 'Nebula Audio', industry: 'Sound Design', year: '2025', spanClass: 'col-span-1 row-span-1', rotationDeg: 3, gradientSkin: 'from-emerald-500 via-teal-700 to-slate-950', deliverables: ['Vector AI', 'SVG', 'PNG'], monogram: 'NA' },
      { id: 'lw-7', brandName: 'Hyperion DAO', industry: 'Crypto & Web3', year: '2026', spanClass: 'col-span-2 row-span-1', rotationDeg: -5, gradientSkin: 'from-blue-600 via-teal-600 to-slate-900', deliverables: ['Vector AI', 'SVG', 'Brand Sheet'], monogram: 'HD' },
      { id: 'lw-8', brandName: 'Chrono Watch', industry: 'Luxury Apparel', year: '2025', spanClass: 'col-span-1 row-span-1', rotationDeg: 1, gradientSkin: 'from-amber-600 via-rose-700 to-black', deliverables: ['Vector AI', 'SVG', 'PNG'], monogram: 'CW' },
      { id: 'lw-9', brandName: 'Apex Esports', industry: 'Competitive Gaming', year: '2026', spanClass: 'col-span-1 row-span-1', rotationDeg: -3, gradientSkin: 'from-rose-600 via-purple-700 to-slate-950', deliverables: ['Vector AI', 'SVG', '3D Badge'], monogram: 'AE' },
      { id: 'lw-10', brandName: 'Gourmet Bite', industry: 'Culinary Brand', year: '2025', spanClass: 'col-span-1 row-span-1', rotationDeg: 5, gradientSkin: 'from-orange-500 via-amber-600 to-purple-950', deliverables: ['Vector AI', 'SVG', 'PNG'], monogram: 'GB' },
      { id: 'lw-11', brandName: 'Pulse Energy', industry: 'Fitness & Sports', year: '2026', spanClass: 'col-span-2 row-span-1', rotationDeg: -2, gradientSkin: 'from-teal-500 via-cyan-600 to-blue-950', deliverables: ['Vector AI', 'SVG', 'PNG'], monogram: 'PE' },
      { id: 'lw-12', brandName: 'Zenith AI', industry: 'Artificial Intelligence', year: '2026', spanClass: 'col-span-1 row-span-1', rotationDeg: 3, gradientSkin: 'from-indigo-600 via-purple-800 to-black', deliverables: ['Vector AI', 'SVG', 'Brand Sheet'], monogram: 'ZA' },
      { id: 'lw-13', brandName: 'Vogue Cyberwear', industry: 'Streetwear Fashion', year: '2025', spanClass: 'col-span-1 row-span-1', rotationDeg: -4, gradientSkin: 'from-purple-700 via-pink-600 to-slate-950', deliverables: ['Vector AI', 'SVG', 'Garment Print'], monogram: 'VC' },
      { id: 'lw-14', brandName: 'Kuro Sword', industry: 'Anime Studio', year: '2026', spanClass: 'col-span-1 row-span-1', rotationDeg: 2, gradientSkin: 'from-red-600 via-rose-800 to-black', deliverables: ['Vector AI', 'SVG', 'PNG'], monogram: 'KS' },
      { id: 'lw-15', brandName: 'Nova Studio', industry: 'Creative Agency', year: '2025', spanClass: 'col-span-1 row-span-1', rotationDeg: -1, gradientSkin: 'from-cyan-600 via-blue-800 to-indigo-950', deliverables: ['Vector AI', 'SVG', 'PNG'], monogram: 'NS' },
      { id: 'lw-16', brandName: 'Orbital Sound', industry: 'Record Label', year: '2026', spanClass: 'col-span-1 row-span-1', rotationDeg: 4, gradientSkin: 'from-violet-600 via-purple-800 to-black', deliverables: ['Vector AI', 'SVG', 'Vinyl Stamp'], monogram: 'OS' }
    ],
    mascots: [
      {
        id: 'masc-1',
        name: 'Kuro Samurai Warrior',
        role: 'Esports Main Mascot',
        rarity: 'LEGENDARY',
        gradientArmor: 'from-pink-600 via-rose-700 to-purple-950',
        upvotes: 380,
        poseVariants: ['Idle Stance', 'Sword Slash', 'VICTORY Pose'],
        rigOptions: 'PNG Tube & Live2D VTuber Rig'
      },
      {
        id: 'masc-2',
        name: 'Neko Barista Cat',
        role: 'Community Mascot',
        rarity: 'EPIC',
        gradientArmor: 'from-amber-500 via-orange-600 to-purple-900',
        upvotes: 290,
        poseVariants: ['Coffee Pour', 'Winking Cat', 'Sleepy Mood'],
        rigOptions: 'PNG Tube'
      },
      {
        id: 'masc-3',
        name: 'Cyber Bull Athlete',
        role: 'Sports Brand Icon',
        rarity: 'EPIC',
        gradientArmor: 'from-red-600 via-rose-800 to-slate-950',
        upvotes: 245,
        poseVariants: ['Charging Stance', 'Flexing', 'Trophy Lift'],
        rigOptions: 'PNG Tube & 3D Garment Render'
      },
      {
        id: 'masc-4',
        name: 'Kitsune Fox Streamer',
        role: 'VTuber Avatar',
        rarity: 'MYTHIC',
        gradientArmor: 'from-cyan-500 via-blue-600 to-indigo-950',
        upvotes: 412,
        poseVariants: ['Head Tilt', 'Shocked Expression', 'Gaming Focus'],
        rigOptions: 'Full Live2D VTuber Rig (+$350)'
      },
      {
        id: 'masc-5',
        name: 'Mecha Robot DJ',
        role: 'Music Mascot',
        rarity: 'LEGENDARY',
        gradientArmor: 'from-purple-600 via-fuchsia-700 to-slate-950',
        upvotes: 310,
        poseVariants: ['Headphone Spin', 'Vinyl Scratch', 'Laser Wave'],
        rigOptions: 'PNG Tube & Animated GIF'
      },
      {
        id: 'masc-6',
        name: 'Draco Dragon Coach',
        role: 'Gaming Coach Mascot',
        rarity: 'EPIC',
        gradientArmor: 'from-emerald-500 via-teal-700 to-slate-950',
        upvotes: 268,
        poseVariants: ['Fire Breath', 'Wing Fold', 'Thumbs Up'],
        rigOptions: 'PNG Tube & VTuber Rig'
      }
    ],
    faq: [
      {
        id: 'faq-l1',
        question: 'What format do I receive?',
        answer: 'You receive industry-standard vector files (AI, EPS, SVG) along with high-resolution PNG, WEBP, and transparent background exports.'
      },
      {
        id: 'faq-l2',
        question: 'How many concepts do I get?',
        answer: 'You receive 3 distinct concept directions in the initial design round, complete with color variants and font pairings.'
      },
      {
        id: 'faq-l3',
        question: 'Who owns the copyright?',
        answer: 'You own 100% full commercial copyright to all final logo, mascot, and brand identity assets.'
      },
      {
        id: 'faq-l4',
        question: 'Can you animate my mascot?',
        answer: 'Yes! We offer 2D/3D logo reveal motion graphics, PNG Tube avatar sets, and full Live2D VTuber mascot rigging.'
      }
    ],
    mood: {
      primaryGlow: '#f59e0b',
      secondaryGlow: '#ec4899',
      particleGlyphs: ['✦', '★', '❖', '✒', '❖', '✦', '★', '⚡'],
      gridStyle: 'spotlight'
    }
  },
  {
    id: 's4',
    slug: 'emote-banner',
    title: 'Emote & Banner Design',
    description: 'Unlock a world of creativity and self-expression with custom emotes designed to elevate your online presence; our designers craft unique and captivating emotes that reflect your personality and engage your audience.',
    category: 'Streaming',
    gradient: 'sunset',
    iconName: 'Smile',
    priceRange: '$10 - $600',
    popular: true,
    badge: 'SERVICE // EMOTE LAB',
    heroCopy: 'Unlock a world of creativity and self-expression with custom emotes designed to elevate your online presence; our designers craft unique and captivating emotes that reflect your personality and engage your audience.',
    briefParagraphs: [
      'Emotes are the universal language of your digital community. Whether chat is celebrating a clutch victory or spamming inside jokes, a custom emote set transforms viewer engagement into long-term sub loyalty.',
      'Our artists craft bold silhouettes and exaggerated expressions designed to read crisp at tiny 28px resolutions. Every emote is delivered vector-clean, platform-ready, and animated to captivate your chat.'
    ],
    process: [
      {
        number: '01',
        title: 'Vibe & Concept',
        description: 'Your personality, catchphrases, community inside jokes, and channel lore compiled into an emote roadmap.',
        iconName: 'Compass'
      },
      {
        number: '02',
        title: 'Expression Sketches',
        description: 'Three exaggerated expression directions readable at 28 pixels with bold outlines and high contrast.',
        iconName: 'Layout'
      },
      {
        number: '03',
        title: 'Vector & Color',
        description: 'Clean vector lines, bold saturated color palette, and platform-safe contrast for light and dark chat modes.',
        iconName: 'Sparkles'
      },
      {
        number: '04',
        title: 'Platform Export',
        description: 'Twitch 112/224/512, Discord 256, animated loop option, sub badge variants, and full commercial license.',
        iconName: 'Rocket'
      }
    ],
    faq: [
      {
        id: 'faq-e1',
        question: 'How many emotes in a pack?',
        answer: 'Our standard emote pack option includes 10 custom emotes! Custom counts ranging from single emotes to 20x sub tier badge sets are always welcome.'
      },
      {
        id: 'faq-e2',
        question: 'What is an animated emote?',
        answer: 'An animated emote is a 2 to 3 second seamless GIF/APNG loop with smooth 60fps micro-animations that make your chat reactions pop.'
      },
      {
        id: 'faq-e3',
        question: 'Do I get vector files?',
        answer: 'Yes! Full vector AI, SVG, and transparent high-res PNG exports (112px, 56px, 28px) are included with every delivery.'
      },
      {
        id: 'faq-e4',
        question: 'Can you match my existing emotes?',
        answer: 'Yes! Every commission includes a free style-matching pass so your new emotes blend seamlessly with your current channel aesthetic.'
      }
    ],
    mood: {
      primaryGlow: '#ec4899',
      secondaryGlow: '#eab308',
      particleGlyphs: ['☺', '✿', '★', '⚡', '✦', 'ツ', '♥', '🔥'],
      gridStyle: 'dots'
    },
    emoteTiles: [
      { id: 'em-1', name: 'Hyper Wheeze', family: 'laugh', variant: 'Wheeze Flame', isAnimated: true, rarity: 'LEGENDARY', expressionDetails: 'Tears streaming, mouth open wide, rolling back shaking with laugh sparks', bgColor: 'from-amber-500/30 to-pink-600/30' },
      { id: 'em-2', name: 'Rolling Cackle', family: 'laugh', variant: 'Cackle Gold', isAnimated: false, rarity: 'RARE', expressionDetails: 'Side-eye wheeze with hand covering mouth and tears', bgColor: 'from-amber-500/20 to-orange-600/20' },
      { id: 'em-3', name: 'Pfft Snicker', family: 'laugh', variant: 'Juice Snicker', isAnimated: false, rarity: 'RARE', expressionDetails: 'Spit take laugh with beverage spray effect', bgColor: 'from-pink-500/20 to-purple-600/20' },
      { id: 'em-4', name: 'Evil Giggle', family: 'laugh', variant: 'Mischief Glow', isAnimated: true, rarity: 'EPIC', expressionDetails: 'Rubbing hands with glowing purple sinister smile', bgColor: 'from-purple-600/30 to-indigo-900/30' },
      
      { id: 'em-5', name: 'Table Flip', family: 'rage', variant: 'Superflip', isAnimated: true, rarity: 'LEGENDARY', expressionDetails: 'Anatomy desk flip with flying keyboard and flame trail', bgColor: 'from-red-600/30 to-rose-700/30' },
      { id: 'em-6', name: 'Salt Shaker', family: 'rage', variant: 'Ultra Salty', isAnimated: true, rarity: 'EPIC', expressionDetails: 'Shaking giant salt shaker with angry red forehead vein', bgColor: 'from-red-500/20 to-amber-600/20' },
      { id: 'em-7', name: 'Steam Ears', family: 'rage', variant: 'Kettle Rage', isAnimated: false, rarity: 'RARE', expressionDetails: 'Glowing red face with steam shooting out ears', bgColor: 'from-rose-600/20 to-purple-800/20' },
      { id: 'em-8', name: 'Flaming Eyes', family: 'rage', variant: 'Inferno Vision', isAnimated: true, rarity: 'LEGENDARY', expressionDetails: 'Anime rage aura with blazing eye fire trails', bgColor: 'from-orange-600/30 to-red-800/30' },

      { id: 'em-9', name: 'Waterfall Tears', family: 'cry', variant: 'Ocean Cry', isAnimated: true, rarity: 'LEGENDARY', expressionDetails: 'Twin blue rivers streaming out eyes floating ducky', bgColor: 'from-blue-600/30 to-cyan-700/30' },
      { id: 'em-10', name: 'Quiet Sob', family: 'cry', variant: 'Corner Pout', isAnimated: false, rarity: 'RARE', expressionDetails: 'Holding tissue with big puppy eyes', bgColor: 'from-cyan-500/20 to-indigo-600/20' },
      { id: 'em-11', name: 'Broken Heart', family: 'cry', variant: 'Shatter Pink', isAnimated: false, rarity: 'RARE', expressionDetails: 'Stitching two heart halves together crying', bgColor: 'from-pink-600/20 to-purple-700/20' },
      { id: 'em-12', name: 'Rain Cloud', family: 'cry', variant: 'Gloom Umbrella', isAnimated: true, rarity: 'EPIC', expressionDetails: 'Mini raincloud over head raining tear drops', bgColor: 'from-blue-500/30 to-slate-800/30' },

      { id: 'em-13', name: 'Shade Slide', family: 'cool', variant: 'Deal With It', isAnimated: true, rarity: 'LEGENDARY', expressionDetails: 'Pixel sunglasses sliding down onto face with sparkle flash', bgColor: 'from-purple-600/30 to-pink-600/30' },
      { id: 'em-14', name: 'Smirk Wink', family: 'cool', variant: 'Golden Wink', isAnimated: false, rarity: 'RARE', expressionDetails: 'Confident smirk with star sparkle wink', bgColor: 'from-amber-500/20 to-yellow-600/20' },
      { id: 'em-15', name: 'Sip Tea', family: 'cool', variant: 'Boba Sip', isAnimated: true, rarity: 'EPIC', expressionDetails: 'Sipping boba tea calmly while watching chat madness', bgColor: 'from-emerald-500/30 to-teal-700/30' },
      { id: 'em-16', name: 'Crown Tilt', family: 'cool', variant: 'Royalty Flex', isAnimated: false, rarity: 'RARE', expressionDetails: 'Adjusting gold crown with smug composure', bgColor: 'from-yellow-500/20 to-amber-700/20' },

      { id: 'em-17', name: 'Heart Sparkle', family: 'love', variant: 'Hyper Blush', isAnimated: true, rarity: 'LEGENDARY', expressionDetails: 'Beaming pink eyes shooting heart particles and blush', bgColor: 'from-pink-600/30 to-rose-700/30' },
      { id: 'em-18', name: 'Hug Pillow', family: 'love', variant: 'Cozy Snuggle', isAnimated: false, rarity: 'RARE', expressionDetails: 'Hugging soft heart cushion with closed happy eyes', bgColor: 'from-fuchsia-500/20 to-pink-600/20' },
      { id: 'em-19', name: 'Blush Wave', family: 'love', variant: 'Angel Wings', isAnimated: true, rarity: 'EPIC', expressionDetails: 'Floating with angel halo giving two-handed heart sign', bgColor: 'from-purple-500/30 to-pink-500/30' },
      { id: 'em-20', name: 'Kissy Sparkle', family: 'love', variant: 'Blow Kiss', isAnimated: false, rarity: 'RARE', expressionDetails: 'Blowing glowing kiss heart towards chat', bgColor: 'from-rose-500/20 to-amber-600/20' },

      { id: 'em-21', name: 'Fire Hands', family: 'hype', variant: 'Overdrive', isAnimated: true, rarity: 'LEGENDARY', expressionDetails: 'Pumping glowsticks with neon light rays flashing', bgColor: 'from-amber-500/30 to-red-600/30' },
      { id: 'em-22', name: 'Neon Disco', family: 'hype', variant: 'Rave Glasses', isAnimated: true, rarity: 'EPIC', expressionDetails: 'Rainbow LED visor pulsing with beat equalizer', bgColor: 'from-cyan-500/30 to-purple-600/30' },
      { id: 'em-23', name: 'Confetti Pop', family: 'hype', variant: 'Party Horn', isAnimated: true, rarity: 'LEGENDARY', expressionDetails: 'Blowing party horn with streamer confetti burst', bgColor: 'from-pink-500/30 to-amber-500/30' },
      { id: 'em-24', name: 'Gold Trophy', family: 'hype', variant: 'Winner Lift', isAnimated: false, rarity: 'RARE', expressionDetails: 'Lifting glowing champion cup with golden stars', bgColor: 'from-yellow-500/20 to-amber-600/20' }
    ],
    channelBanners: [
      { id: 'cb-1', channelName: 'KITSUNE_LIVE', tagline: 'Pro FPS & Cyber Vtuber Realm', socials: ['Twitch', 'Discord', 'X'], gradientSkin: 'from-pink-600 via-purple-700 to-indigo-900', upvotes: 342 },
      { id: 'cb-2', channelName: 'NEBULA_SPEEDRUNS', tagline: '24/7 World Record Grind & Lo-Fi Beats', socials: ['Twitch', 'YouTube'], gradientSkin: 'from-cyan-600 via-blue-700 to-slate-950', upvotes: 289 },
      { id: 'cb-3', channelName: 'VALKYRIE_REALM', tagline: 'Mythic Raids, Lore & Guild Warfare', socials: ['Twitch', 'Discord'], gradientSkin: 'from-amber-500 via-rose-600 to-purple-950', upvotes: 412 },
      { id: 'cb-4', channelName: 'SOLARIS_CODE', tagline: 'Live WebGL & Shader Crafting Lounge', socials: ['Twitch', 'YouTube', 'X'], gradientSkin: 'from-purple-600 via-pink-600 to-blue-900', upvotes: 198 },
      { id: 'cb-5', channelName: 'AETHER_MIDNIGHT', tagline: 'Late Night Horror & Indie Game Deep-Dives', socials: ['Twitch', 'Discord'], gradientSkin: 'from-emerald-500 via-teal-700 to-slate-950', upvotes: 215 },
      { id: 'cb-6', channelName: 'CHRONO_PUNK', tagline: 'Synthwave Audio Sets & Cyber Arcade', socials: ['Twitch', 'X'], gradientSkin: 'from-fuchsia-600 via-pink-700 to-purple-950', upvotes: 310 },
      { id: 'cb-7', channelName: 'HYPER_ESPORTS', tagline: 'Championship Tournaments & Live Casts', socials: ['Twitch', 'YouTube', 'Discord'], gradientSkin: 'from-rose-600 via-purple-700 to-slate-950', upvotes: 264 },
      { id: 'cb-8', channelName: 'ZENITH_COZY', tagline: 'Chilled ASMR, Illustration & Chatting', socials: ['Twitch', 'Instagram'], gradientSkin: 'from-indigo-600 via-purple-800 to-black', upvotes: 176 },
      { id: 'cb-9', channelName: 'MECHA_GUILD', tagline: 'Unreal Engine 5 Devlogs & 3D Sculpting', socials: ['YouTube', 'Discord'], gradientSkin: 'from-blue-600 via-teal-600 to-slate-900', upvotes: 295 },
      { id: 'cb-10', channelName: 'ORBITAL_BEATS', tagline: 'Live DJ Sets & EDM Visualizer Stream', socials: ['Twitch', 'YouTube'], gradientSkin: 'from-violet-600 via-purple-800 to-black', upvotes: 340 },
      { id: 'cb-11', channelName: 'VOGUE_VTUBER', tagline: 'Anime Apparel, Lookbooks & Model Rigging', socials: ['Twitch', 'Instagram', 'X'], gradientSkin: 'from-purple-700 via-pink-600 to-slate-950', upvotes: 288 },
      { id: 'cb-12', channelName: 'KURO_BLADE', tagline: 'High-Rank Fighting Games & Frame Data', socials: ['Twitch', 'YouTube'], gradientSkin: 'from-red-600 via-rose-800 to-black', upvotes: 220 }
    ]
  },
  {
    id: 's5',
    slug: 'tattoo-clothing',
    title: 'Tattoo & Clothing Design',
    description: 'Professional custom tattoo design that transforms your ideas into stunning and meaningful body art; our artists understand the personal and lifelong significance of tattoos and create designs that reflect your individuality and tell your unique story.',
    category: 'Fashion & Print',
    gradient: 'gold',
    iconName: 'Shirt',
    priceRange: '$80 - $1,200',
    popular: true,
    badge: 'SERVICE // INK ATELIER',
    heroCopy: 'Professional custom tattoo design that transforms your ideas into stunning and meaningful body art; our artists understand the personal and lifelong significance of tattoos and create designs that reflect your individuality and tell your unique story.',
    briefParagraphs: [
      'We respect tattoos as an enduring form of self-expression. Every design we create is crafted with deep reverence for anatomical placement, longevity, and personal symbolism.',
      'Our atelier bridges fine body art and streetwear fashion. We produce designs that are not only visually striking on skin, but easily translated into print-ready apparel merchandise you will cherish for a lifetime.'
    ],
    process: [
      {
        number: '01',
        title: 'Story Consultation',
        description: 'Deep dive into your personal story, body placement, scale, and long-term readability over decades.',
        iconName: 'Compass'
      },
      {
        number: '02',
        title: 'Sketch & Symbolism',
        description: 'Exploring three symbolic directions, testing line weights, dotwork density, and anatomical flow.',
        iconName: 'Layout'
      },
      {
        number: '03',
        title: 'Line & Shade Craft',
        description: 'Surgical linework precision with dotwork, whip shading, or realism contrast tailored for skin.',
        iconName: 'Sparkles'
      },
      {
        number: '04',
        title: 'Stencil & Aftercare Kit',
        description: 'Print-ready high-res stencil, body placement map, artist aftercare card, plus optional clothing print vector of the same artwork.',
        iconName: 'Rocket'
      }
    ],
    faq: [
      {
        id: 'faq-t1',
        question: 'How does stencil delivery work?',
        answer: 'You receive a 100% scale print-ready stencil vector (PDF/PNG) that your tattoo artist can directly transfer to stencil carbon paper for flawless linework.'
      },
      {
        id: 'faq-t2',
        question: 'Can I turn my tattoo into clothing merch?',
        answer: 'Yes! Every tattoo design includes a high-resolution 300DPI vector print file formatted for DTG garment printing, screen printing, and embroidery.'
      },
      {
        id: 'faq-t3',
        question: 'What if I need minor adjustments?',
        answer: 'We include 2 free revision passes on linework and shading density before final stencil export to make sure it matches your body placement.'
      },
      {
        id: 'faq-t4',
        question: 'Do you provide body placement guides?',
        answer: 'Yes, every design comes with a 3D anatomical placement map showing ideal scaling, orientation, and curvature for skin.'
      }
    ],
    mood: {
      primaryGlow: '#f59e0b',
      secondaryGlow: '#dc2626',
      particleGlyphs: ['💧', '✒', '✦', '❖', '★', '⚡'],
      gridStyle: 'synth'
    },
    tattooItems: [
      { id: 'tat-1', title: 'Compass Rose & Celestial Map', placement: 'Shoulder / Deltoid', svgType: 'compass', styleCategory: 'Neo-Traditional & Dotwork', description: 'Intricate nautical compass surrounded by orbital star paths, stippled shading, and cardinal directions.' },
      { id: 'tat-2', title: 'Sacred Geometric Mandala', placement: 'Chest / Sternum', svgType: 'mandala', styleCategory: 'Sacred Geometry & Fine Line', description: 'Radial sacred mandala expanding in concentric lotus petals with surgical hairline linework.' },
      { id: 'tat-3', title: 'Ethereal Arcane Wings', placement: 'Full Back / Spine', svgType: 'wings', styleCategory: 'Dark Surrealism', description: 'Symmetrical cyber-angel wing span with thorn flourishes flowing down the spinal line.' },
      { id: 'tat-4', title: 'Cybernetic Kuro Dragon', placement: 'Full Arm Sleeve', svgType: 'dragon', styleCategory: 'Japanese Irezumi Fusion', description: 'Coiled oriental dragon with glowing cyber scales, cherry blossom petals, and dark wind bars.' },
      { id: 'tat-5', title: 'Chrono Pocket Clock & Roses', placement: 'Forearm / Outer', svgType: 'clock', styleCategory: 'Black & Grey Realism', description: 'Roman numeral pocket watch framed by blooming thorn roses and gear mechanism details.' },
      { id: 'tat-6', title: 'Celestial Hourglass & Sands', placement: 'Calf / Ribs', svgType: 'hourglass', styleCategory: 'Geometric Realism', description: 'Hourglass containing falling star dust and miniature galaxy vortex with geometric frame.' },
      { id: 'tat-7', title: 'Calligraphic Gothic Script', placement: 'Collarbone / Wrist', svgType: 'script', styleCategory: 'Custom Typography', description: 'Custom blackletter calligraphy flourish with metallic filigree terminals.' },
      { id: 'tat-8', title: 'Thorn Dagger & Glowing Heart', placement: 'Thigh / Bicep', svgType: 'dagger', styleCategory: 'Traditional & Illustrative', description: 'Ornamental hilt dagger piercing a sacred heart wrapped in thorn vines and drop shading.' }
    ],
    garments: [
      { id: 'gar-1', title: 'Heavyweight Overhead Hoodie', type: 'hoodie', inkDesignId: 'tat-1', availableColors: ['#0d0d0d', '#f5f2eb', '#2e1065'], fabricNotes: '100% Organic Heavyweight Cotton (450GSM) • Double-layered hood', priceAddon: 120, upvotes: 380 },
      { id: 'gar-2', title: 'Cyber Acid Wash Tee', type: 'tee', inkDesignId: 'tat-2', availableColors: ['#0d0d0d', '#3f3f46', '#2e1065'], fabricNotes: 'Heavy Vintage Acid Wash Cotton (280GSM) • Boxy Streetwear Fit', priceAddon: 65, upvotes: 290 },
      { id: 'gar-3', title: 'Structured Snapback Cap', type: 'cap', inkDesignId: 'tat-7', availableColors: ['#0d0d0d', '#f5f2eb'], fabricNotes: 'High-density 3D Puff Embroidery on 6-Panel Wool Blend', priceAddon: 45, upvotes: 245 },
      { id: 'gar-4', title: 'Cyber Zip Overhead Hoodie', type: 'hoodie', inkDesignId: 'tat-4', availableColors: ['#0d0d0d', '#2e1065'], fabricNotes: 'Full-zip fleece hoodie with sleeve print & custom gunmetal zipper pull', priceAddon: 135, upvotes: 412 },
      { id: 'gar-5', title: 'Vintage Graphic Boxy Tee', type: 'tee', inkDesignId: 'tat-5', availableColors: ['#f5f2eb', '#0d0d0d', '#3f3f46'], fabricNotes: '240GSM Ring-spun combed cotton with soft-touch screen print', priceAddon: 60, upvotes: 310 },
      { id: 'gar-6', title: 'Sleeve-Print Longsleeve Tee', type: 'long-sleeve', inkDesignId: 'tat-3', availableColors: ['#0d0d0d', '#f5f2eb'], fabricNotes: 'Heavyweight long-sleeve featuring dual arm gothic script prints', priceAddon: 75, upvotes: 268 },
      { id: 'gar-7', title: 'Oversized Washed Hoodie', type: 'hoodie', inkDesignId: 'tat-6', availableColors: ['#3f3f46', '#0d0d0d', '#f5f2eb'], fabricNotes: 'Mineral-washed fleece with chest mandala embroidery & kangaroo pocket', priceAddon: 125, upvotes: 295 },
      { id: 'gar-8', title: 'Heavyweight Boxy Tee', type: 'tee', inkDesignId: 'tat-8', availableColors: ['#0d0d0d', '#2e1065', '#f5f2eb'], fabricNotes: 'Drop-shoulder relaxed cut with high-density DTG chest print', priceAddon: 58, upvotes: 210 },
      { id: 'gar-9', title: 'Distressed Dad Hat', type: 'cap', inkDesignId: 'tat-7', availableColors: ['#0d0d0d', '#3f3f46'], fabricNotes: 'Unstructured low-profile cap with brass buckle strap & tonal stitch', priceAddon: 40, upvotes: 185 }
    ]
  },
  {
    id: 's6',
    slug: 'nft',
    title: 'NFT Development',
    description: 'We help you define and create the metadata associated with your NFTs, including title, description, image or artwork, and additional attributes that enhance the value and uniqueness of your digital assets; we are at the forefront of NFT development, enabling creators, artists, and businesses to tokenize and showcase their unique digital assets with a secure and decentralized way to prove ownership and authenticity.',
    category: 'Crypto & Web3',
    gradient: 'gold',
    iconName: 'Box',
    priceRange: '$300 - $8,000',
    popular: true,
    badge: 'SERVICE // MINT LAB',
    heroCopy: 'we help you define and create the metadata associated with your NFTs, including title, description, image or artwork, and additional attributes that enhance the value and uniqueness of your digital assets; we are at the forefront of NFT development, enabling creators, artists, and businesses to tokenize and showcase their unique digital assets with a secure and decentralized way to prove ownership and authenticity',
    briefParagraphs: [
      'NFTs have revolutionized digital art and collectibles by granting true, immutable, and decentralized proof of ownership on the blockchain.',
      'We craft art, traits, and metadata as one cohesive collectible universe engineered for seamless IPFS pinning, automated smart contract integration, and instant secondary marketplace compatibility.'
    ],
    process: [
      { number: '01', title: 'Concept & Lore', description: 'Worldbuilding, story lore, collector psychology, and rarity curve tokenomics mapping.', iconName: 'Compass' },
      { number: '02', title: 'Trait System', description: 'Architecting layer hierarchies, trait weight distribution, and clash-free combination rules.', iconName: 'Layers' },
      { number: '03', title: 'Art Generation', description: '3D sculpt base busts plus 8 hand-crafted trait layers with automated 10k batch output validation.', iconName: 'Sparkles' },
      { number: '04', title: 'Metadata & JSON', description: 'Generating standards-compliant ERC-721/Solana metadata JSON files pinned to IPFS.', iconName: 'Code' },
      { number: '05', title: 'Mint Support', description: 'Secondary marketplace asset setup (OpenSea, MagicEden), reveal mechanics, and roadmap visuals.', iconName: 'Rocket' }
    ],
    faq: [
      { id: 'faq-n1', question: 'Do I need my own art?', answer: 'No, we create your entire 3D artwork, base avatars, and trait layers from scratch according to your direction.' },
      { id: 'faq-n2', question: 'Which chains do you support?', answer: 'We provide metadata and artwork formatted for Ethereum (ERC-721/1155), Polygon, Solana (Metaplex), and Bitcoin Ordinals.' },
      { id: 'faq-n3', question: 'How many traits should I have?', answer: 'We recommend 6 to 10 trait layer categories (background, body, eyes, mouth, headwear, chain, aura, apparel) for 10,000 token collections.' },
      { id: 'faq-n4', question: 'Do I get commercial rights?', answer: 'Yes! You receive 100% full IP and commercial rights to all generated artwork, trait layers, and metadata files.' }
    ],
    mood: {
      primaryGlow: '#f59e0b',
      secondaryGlow: '#14b8a6',
      particleGlyphs: ['🪙', '⬡', '✦', '💎', '⬢', '⚡'],
      gridStyle: 'cyber'
    },
    nftCollections: [
      {
        id: 'nft-grp-bull-1',
        title: 'Bull Athlete Syndicate',
        groupKey: 'Bull',
        supply: '1,500 / 10,000',
        rarityBadge: 'LEGENDARY',
        items: [
          { id: 'nb-1', name: 'Bull Titan #001', group: 'Bull', rarity: 'LEGENDARY', bgGradient: 'from-amber-600 via-amber-800 to-black', avatarIcon: '🐂', traits: { background: 'Gold Nebula', armor: 'Titanium Plate', visor: 'Holo HUD', chain: 'Gold Cuban', aura: 'Plasma Flame' }, jsonMetadata: '{"name":"Bull Titan #001","attributes":[{"trait_type":"Background","value":"Gold Nebula"},{"trait_type":"Armor","value":"Titanium Plate"},{"trait_type":"Visor","value":"Holo HUD"},{"trait_type":"Chain","value":"Gold Cuban"},{"trait_type":"Aura","value":"Plasma Flame"}]}', upvotes: 420 },
          { id: 'nb-2', name: 'Cyber Taureau #002', group: 'Bull', rarity: 'EPIC', bgGradient: 'from-purple-600 via-indigo-900 to-black', avatarIcon: '🐂', traits: { background: 'Cyber City', armor: 'Carbon Fiber', visor: 'Neon Visor', chain: 'Cyber Link', aura: 'Electric Wave' }, jsonMetadata: '{"name":"Cyber Taureau #002","attributes":[{"trait_type":"Background","value":"Cyber City"},{"trait_type":"Armor","value":"Carbon Fiber"},{"trait_type":"Visor","value":"Neon Visor"}]}', upvotes: 310 },
          { id: 'nb-3', name: 'Golden Minotaur #003', group: 'Bull', rarity: 'MYTHIC', bgGradient: 'from-yellow-500 via-amber-700 to-black', avatarIcon: '🐂', traits: { background: 'Solar Flare', armor: '24K Gold', visor: 'Crown Helmet', chain: 'Diamond Choker', aura: 'Solar Corona' }, jsonMetadata: '{"name":"Golden Minotaur #003","attributes":[{"trait_type":"Background","value":"Solar Flare"},{"trait_type":"Armor","value":"24K Gold"}]}', upvotes: 512 },
          { id: 'nb-4', name: 'Neon Matador #004', group: 'Bull', rarity: 'RARE', bgGradient: 'from-emerald-600 via-teal-900 to-black', avatarIcon: '🐂', traits: { background: 'Matrix Grid', armor: 'Matador Jacket', visor: 'Laser Eyes', chain: 'Silver Coin', aura: 'Emerald Glow' }, jsonMetadata: '{"name":"Neon Matador #004","attributes":[{"trait_type":"Background","value":"Matrix Grid"}]}', upvotes: 215 },
          { id: 'nb-5', name: 'Astral Bison #005', group: 'Bull', rarity: 'EPIC', bgGradient: 'from-blue-600 via-purple-900 to-black', avatarIcon: '🐂', traits: { background: 'Deep Void', armor: 'Astral Plate', visor: 'Star Goggles', chain: 'Orbital Ring', aura: 'Stardust Orbit' }, jsonMetadata: '{"name":"Astral Bison #005","attributes":[{"trait_type":"Background","value":"Deep Void"}]}', upvotes: 340 }
        ]
      },
      {
        id: 'nft-grp-bull-2',
        title: 'Bull Syndicate Vanguard',
        groupKey: 'Bull 2',
        supply: '2,000 / 10,000',
        rarityBadge: 'MYTHIC',
        items: [
          { id: 'nb2-1', name: 'Void Bull #006', group: 'Bull 2', rarity: 'MYTHIC', bgGradient: 'from-slate-800 via-zinc-950 to-black', avatarIcon: '🐂', traits: { background: 'Void Rift', armor: 'Dark Matter', visor: 'Shadow Visor', chain: 'Void Core', aura: 'Singularity' }, jsonMetadata: '{"name":"Void Bull #006","attributes":[{"trait_type":"Background","value":"Void Rift"}]}', upvotes: 610 },
          { id: 'nb2-2', name: 'Mech Taurus #007', group: 'Bull 2', rarity: 'LEGENDARY', bgGradient: 'from-rose-600 via-purple-900 to-black', avatarIcon: '🐂', traits: { background: 'Mech Bay', armor: 'Exo Frame', visor: 'Tactical Scope', chain: 'Steel Cable', aura: 'Exhaust Heat' }, jsonMetadata: '{"name":"Mech Taurus #007","attributes":[{"trait_type":"Background","value":"Mech Bay"}]}', upvotes: 430 },
          { id: 'nb2-3', name: 'Diamond Bull #008', group: 'Bull 2', rarity: 'MYTHIC', bgGradient: 'from-cyan-400 via-blue-700 to-black', avatarIcon: '🐂', traits: { background: 'Prismatic Light', armor: 'Crystal Diamond', visor: 'Reflective Crown', chain: 'Iced Chain', aura: 'Diamond Shimmer' }, jsonMetadata: '{"name":"Diamond Bull #008","attributes":[{"trait_type":"Background","value":"Prismatic Light"}]}', upvotes: 720 },
          { id: 'nb2-4', name: 'Crimson Horn #009', group: 'Bull 2', rarity: 'RARE', bgGradient: 'from-red-600 via-rose-900 to-black', avatarIcon: '🐂', traits: { background: 'Blood Moon', armor: 'Crimson Alloy', visor: 'Red Laser', chain: 'Ruby Pendant', aura: 'Inferno' }, jsonMetadata: '{"name":"Crimson Horn #009","attributes":[{"trait_type":"Background","value":"Blood Moon"}]}', upvotes: 280 },
          { id: 'nb2-5', name: 'Holo Ox #010', group: 'Bull 2', rarity: 'EPIC', bgGradient: 'from-fuchsia-600 via-pink-900 to-black', avatarIcon: '🐂', traits: { background: 'Synth Wave', armor: 'Holo Mesh', visor: 'Cyber Glasses', chain: 'Neon Collar', aura: 'Holo Glitch' }, jsonMetadata: '{"name":"Holo Ox #010","attributes":[{"trait_type":"Background","value":"Synth Wave"}]}', upvotes: 390 }
        ]
      },
      {
        id: 'nft-grp-female-1',
        title: 'Cyber Valkyrie Order',
        groupKey: 'Female',
        supply: '1,800 / 10,000',
        rarityBadge: 'LEGENDARY',
        items: [
          { id: 'nf-1', name: 'Valkyrie Warrior #011', group: 'Female', rarity: 'LEGENDARY', bgGradient: 'from-pink-600 via-purple-800 to-black', avatarIcon: '🧝‍♀️', traits: { background: 'Aurora Sky', armor: 'Cyber Valkyrie', visor: 'Golden Tiara', chain: 'Star Choker', aura: 'Valhalla Light' }, jsonMetadata: '{"name":"Valkyrie Warrior #011","attributes":[{"trait_type":"Background","value":"Aurora Sky"}]}', upvotes: 490 },
          { id: 'nf-2', name: 'Cyber Geisha #012', group: 'Female', rarity: 'MYTHIC', bgGradient: 'from-rose-500 via-red-800 to-black', avatarIcon: '🧝‍♀️', traits: { background: 'Sakura Garden', armor: 'Silk Cyber Kimono', visor: 'Kitsune Mask', chain: 'Pearl Strand', aura: 'Petal Swirl' }, jsonMetadata: '{"name":"Cyber Geisha #012","attributes":[{"trait_type":"Background","value":"Sakura Garden"}]}', upvotes: 680 },
          { id: 'nf-3', name: 'Star Empress #013', group: 'Female', rarity: 'EPIC', bgGradient: 'from-purple-600 via-violet-900 to-black', avatarIcon: '🧝‍♀️', traits: { background: 'Cosmic Palace', armor: 'Royal Gown', visor: 'Crown of Stars', chain: 'Gem Pendant', aura: 'Nebula Halo' }, jsonMetadata: '{"name":"Star Empress #013","attributes":[{"trait_type":"Background","value":"Cosmic Palace"}]}', upvotes: 360 },
          { id: 'nf-4', name: 'Neon Siren #014', group: 'Female', rarity: 'RARE', bgGradient: 'from-cyan-500 via-teal-800 to-black', avatarIcon: '🧝‍♀️', traits: { background: 'Neon Alley', armor: 'Leather Corset', visor: 'VR Goggles', chain: 'Choker', aura: 'Cyan Wave' }, jsonMetadata: '{"name":"Neon Siren #014","attributes":[{"trait_type":"Background","value":"Neon Alley"}]}', upvotes: 240 },
          { id: 'nf-5', name: 'Solar Priestess #015', group: 'Female', rarity: 'LEGENDARY', bgGradient: 'from-amber-500 via-orange-800 to-black', avatarIcon: '🧝‍♀️', traits: { background: 'Solar Temple', armor: 'Golden Robes', visor: 'Sun Halo', chain: 'Ankh Necklace', aura: 'Solar Radiance' }, jsonMetadata: '{"name":"Solar Priestess #015","attributes":[{"trait_type":"Background","value":"Solar Temple"}]}', upvotes: 410 }
        ]
      },
      {
        id: 'nft-grp-male-1',
        title: 'Quantum Vanguard Operatives',
        groupKey: 'Male',
        supply: '1,500 / 10,000',
        rarityBadge: 'EPIC',
        items: [
          { id: 'nm-1', name: 'Cyber Ronin #016', group: 'Male', rarity: 'LEGENDARY', bgGradient: 'from-indigo-600 via-blue-900 to-black', avatarIcon: '🥷', traits: { background: 'Dojo Night', armor: 'Ronin Plate', visor: 'Kabuto Helmet', chain: 'Honor Tag', aura: 'Katana Spark' }, jsonMetadata: '{"name":"Cyber Ronin #016","attributes":[{"trait_type":"Background","value":"Dojo Night"}]}', upvotes: 450 },
          { id: 'nm-2', name: 'Quantum Nomad #017', group: 'Male', rarity: 'EPIC', bgGradient: 'from-teal-600 via-slate-900 to-black', avatarIcon: '🥷', traits: { background: 'Desert Sands', armor: 'Tactical Cloak', visor: 'Scouter Visor', chain: 'Compass Pendant', aura: 'Wind Vortex' }, jsonMetadata: '{"name":"Quantum Nomad #017","attributes":[{"trait_type":"Background","value":"Desert Sands"}]}', upvotes: 320 },
          { id: 'nm-3', name: 'Void Sentinel #018', group: 'Male', rarity: 'MYTHIC', bgGradient: 'from-purple-800 via-zinc-950 to-black', avatarIcon: '🥷', traits: { background: 'Eclipse', armor: 'Obsidian Guard', visor: 'Void Mask', chain: 'Black Chain', aura: 'Dark Energy' }, jsonMetadata: '{"name":"Void Sentinel #018","attributes":[{"trait_type":"Background","value":"Eclipse"}]}', upvotes: 590 },
          { id: 'nm-4', name: 'Solar Archon #019', group: 'Male', rarity: 'RARE', bgGradient: 'from-amber-600 via-yellow-800 to-black', avatarIcon: '🥷', traits: { background: 'Golden Horizon', armor: 'Archon Plate', visor: 'Golden Crown', chain: 'Sun Medallion', aura: 'Sun Light' }, jsonMetadata: '{"name":"Solar Archon #019","attributes":[{"trait_type":"Background","value":"Golden Horizon"}]}', upvotes: 210 },
          { id: 'nm-5', name: 'Arcane Warden #020', group: 'Male', rarity: 'EPIC', bgGradient: 'from-violet-600 via-fuchsia-900 to-black', avatarIcon: '🥷', traits: { background: 'Rune Library', armor: 'Enchanted Vestments', visor: 'Rune Eyepiece', chain: 'Crystal Amulet', aura: 'Arcane Pulse' }, jsonMetadata: '{"name":"Arcane Warden #020","attributes":[{"trait_type":"Background","value":"Rune Library"}]}', upvotes: 370 }
        ]
      },
      {
        id: 'nft-grp-mermaid-1',
        title: 'Abyssal Siren Tribe',
        groupKey: 'Mermaid',
        supply: '1,200 / 10,000',
        rarityBadge: 'MYTHIC',
        items: [
          { id: 'nmm-1', name: 'Coral Siren #021', group: 'Mermaid', rarity: 'LEGENDARY', bgGradient: 'from-cyan-600 via-blue-900 to-black', avatarIcon: '🧜‍♀️', traits: { background: 'Coral Reef', armor: 'Pearl Shell Armor', visor: 'Tiara of the Deep', chain: 'Nautilus Pendant', aura: 'Bioluminescence' }, jsonMetadata: '{"name":"Coral Siren #021","attributes":[{"trait_type":"Background","value":"Coral Reef"}]}', upvotes: 480 },
          { id: 'nmm-2', name: 'Abyssal Nymph #022', group: 'Mermaid', rarity: 'MYTHIC', bgGradient: 'from-blue-800 via-indigo-950 to-black', avatarIcon: '🧜‍♀️', traits: { background: 'Trench Abyss', armor: 'Scales of Abyss', visor: 'Deep Goggles', chain: 'Black Pearl', aura: 'Deep Pressure' }, jsonMetadata: '{"name":"Abyssal Nymph #022","attributes":[{"trait_type":"Background","value":"Trench Abyss"}]}', upvotes: 620 },
          { id: 'nmm-3', name: 'Cyber Leviathan #023', group: 'Mermaid', rarity: 'EPIC', bgGradient: 'from-teal-600 via-cyan-900 to-black', avatarIcon: '🧜‍♀️', traits: { background: 'Oceanic Grid', armor: 'Cyber Fin Suit', visor: 'Sonar HUD', chain: 'Titanium Link', aura: 'Hydro Wave' }, jsonMetadata: '{"name":"Cyber Leviathan #023","attributes":[{"trait_type":"Background","value":"Oceanic Grid"}]}', upvotes: 350 },
          { id: 'nmm-4', name: 'Pearl Tide #024', group: 'Mermaid', rarity: 'RARE', bgGradient: 'from-sky-400 via-blue-600 to-black', avatarIcon: '🧜‍♀️', traits: { background: 'Shallow Waters', armor: 'Iridescent Scales', visor: 'Pearl Crown', chain: 'Sea Shell', aura: 'Water Ripple' }, jsonMetadata: '{"name":"Pearl Tide #024","attributes":[{"trait_type":"Background","value":"Shallow Waters"}]}', upvotes: 230 },
          { id: 'nmm-5', name: 'Neon Nereid #025', group: 'Mermaid', rarity: 'LEGENDARY', bgGradient: 'from-fuchsia-500 via-purple-900 to-black', avatarIcon: '🧜‍♀️', traits: { background: 'Neon Ocean', armor: 'Glowing Fin Dress', visor: 'Neon Visor', chain: 'Glow Bead', aura: 'Laser Reef' }, jsonMetadata: '{"name":"Neon Nereid #025","attributes":[{"trait_type":"Background","value":"Neon Ocean"}]}', upvotes: 410 }
        ]
      },
      {
        id: 'nft-grp-monkey-1',
        title: 'Space Ape Explorer Guild',
        groupKey: 'Monkey',
        supply: '2,000 / 10,000',
        rarityBadge: 'LEGENDARY',
        items: [
          { id: 'nmk-1', name: 'Astronaut Ape #026', group: 'Monkey', rarity: 'LEGENDARY', bgGradient: 'from-slate-700 via-zinc-900 to-black', avatarIcon: '🐵', traits: { background: 'Lunar Surface', armor: 'NASA Spacesuit', visor: 'Gold Bubble Helmet', chain: 'Dogtag', aura: 'Zero-G Particles' }, jsonMetadata: '{"name":"Astronaut Ape #026","attributes":[{"trait_type":"Background","value":"Lunar Surface"}]}', upvotes: 530 },
          { id: 'nmk-2', name: 'Cyber Chimpanzee #027', group: 'Monkey', rarity: 'EPIC', bgGradient: 'from-purple-600 via-violet-900 to-black', avatarIcon: '🐵', traits: { background: 'Cyber Jungle', armor: 'Bionic Cyber Arm', visor: 'VR Headset', chain: 'Cyber Chain', aura: 'Neon Leaves' }, jsonMetadata: '{"name":"Cyber Chimpanzee #027","attributes":[{"trait_type":"Background","value":"Cyber Jungle"}]}', upvotes: 390 },
          { id: 'nmk-3', name: 'Golden Gorilla #028', group: 'Monkey', rarity: 'MYTHIC', bgGradient: 'from-yellow-500 via-amber-700 to-black', avatarIcon: '🦍', traits: { background: 'Golden Temple', armor: 'Solid Gold Chest', visor: 'King Crown', chain: 'Heavy Gold Chain', aura: 'Golden Aura' }, jsonMetadata: '{"name":"Golden Gorilla #028","attributes":[{"trait_type":"Background","value":"Golden Temple"}]}', upvotes: 750 },
          { id: 'nmk-4', name: 'Neon Macaque #029', group: 'Monkey', rarity: 'RARE', bgGradient: 'from-emerald-500 via-teal-800 to-black', avatarIcon: '🐵', traits: { background: 'Tokyo Alley', armor: 'Streetwear Hoodie', visor: 'Pixel Shades', chain: 'Silver Link', aura: 'Green Glitch' }, jsonMetadata: '{"name":"Neon Macaque #029","attributes":[{"trait_type":"Background","value":"Tokyo Alley"}]}', upvotes: 270 },
          { id: 'nmk-5', name: 'Void Baboon #030', group: 'Monkey', rarity: 'LEGENDARY', bgGradient: 'from-rose-600 via-purple-950 to-black', avatarIcon: '🐵', traits: { background: 'Deep Void', armor: 'Dark Plate', visor: 'Red Scouter', chain: 'Bone Necklace', aura: 'Dark Flame' }, jsonMetadata: '{"name":"Void Baboon #030","attributes":[{"trait_type":"Background","value":"Deep Void"}]}', upvotes: 460 }
        ]
      }
    ]
  },
  // {
  //   id: 's7',
  //   slug: 'stream-overlays',
  //   title: 'Overlay & Stream Design',
  //   description: 'Custom stream overlays and packages that enhance the visual appeal of your live streaming content; a professional and immersive streaming experience that captivates your audience and sets you apart from the rest.',
  //   category: 'Streaming',
  //   gradient: 'blurple',
  //   iconName: 'Tv',
  //   priceRange: '$150 - $450 USD',
  //   popular: true,
  //   badge: 'SERVICE // BROADCAST DECK',
  //   heroCopy: 'custom stream overlays and packages that enhance the visual appeal of your live streaming content; a professional and immersive streaming experience that captivates your audience and sets you apart from the rest',
  //   briefParagraphs: [
  //     'Overlays tailored to your unique brand and streaming style create an immediate professional impression that retains viewers and drives channel subscriptions.',
  //     'Branding elements like logos, colors, and graphics incorporated into webcam frames, chat boxes, alerts, and banners ensure a cohesive, television-grade broadcasting identity across OBS Studio, Streamlabs, and Twitch.'
  //   ],
  //   process: [
  //     { number: '01', title: 'Brand Audit', description: 'Analyzing your channel logo, color palette, broadcast tone, and community culture.', iconName: 'Compass' },
  //     { number: '02', title: 'Kit Design', description: 'Designing modular 1080p/4K webcam HUD frames, chat boxes, alert badges, and banner panels.', iconName: 'Layout' },
  //     { number: '03', title: 'Animation Pass', description: 'Rendering smooth 60fps WEBM stinger transitions, reactive alert pops, and loop animations.', iconName: 'Film' },
  //     { number: '04', title: 'OBS Setup Guide', description: 'One-click OBS scene collection import files, asset sizing docs, and video walkthroughs.', iconName: 'Radio' }
  //   ],
  //   faq: [
  //     { id: 'faq-s1', question: 'Do you match my existing logo?', answer: 'Yes! We start with a full channel brand audit to seamlessly match your logo, typography, and color palette.' },
  //     { id: 'faq-s2', question: 'Which software works with your overlays?', answer: 'Our overlay packages are 100% compatible with OBS Studio, Streamlabs Desktop, Twitch Studio, and vMix.' },
  //     { id: 'faq-s3', question: 'Can I add individual scenes later?', answer: 'Absolutely. You can order standalone scenes or upgrade from a static package to fully animated 60fps loops anytime.' },
  //     { id: 'faq-s4', question: 'Do animated overlays cause broadcast lag?', answer: 'No. All animated assets are encoded in lightweight GPU-accelerated WEBM files optimized for zero frame drop performance.' }
  //   ],
  //   mood: {
  //     primaryGlow: '#22c55e',
  //     secondaryGlow: '#8b5cf6',
  //     particleGlyphs: ['📺', '📻', '⚡', '░', '▒', '▓'],
  //     gridStyle: 'dots'
  //   },
  //   streamOverlayScenes: [
  //     {
  //       id: 'scene-1',
  //       title: 'Starting Soon Screen',
  //       sceneType: 'Starting Soon',
  //       isAnimated: true,
  //       staticPrice: 150,
  //       animatedPrice: 250,
  //       previewSkin: 'from-emerald-950 via-green-900 to-black',
  //       layoutBlocks: ['COUNTDOWN TIMER 05:00', 'SOCIAL ROTATOR', 'COMMUNITY ALERTS BAR'],
  //       contentsList: ['Animated WEBM 60FPS Screen', 'OBS Scene Collection Import', 'Custom Stinger Transition', 'Sound FX Loop']
  //     },
  //     {
  //       id: 'scene-2',
  //       title: 'Be Right Back Screen',
  //       sceneType: 'Right Back',
  //       isAnimated: true,
  //       staticPrice: 150,
  //       animatedPrice: 250,
  //       previewSkin: 'from-purple-950 via-violet-900 to-black',
  //       layoutBlocks: ['BRB VIDEO LOOP', 'CHAT BOX DOCK', 'SPOTIFY MUSIC HUD'],
  //       contentsList: ['BRB WEBM Loop Screen', 'Transparent Chat Overlay', 'Music Widget Integration', 'Sound FX Loop']
  //     },
  //     {
  //       id: 'scene-3',
  //       title: 'Stream Ending Screen',
  //       sceneType: 'Ending Soon',
  //       isAnimated: false,
  //       staticPrice: 150,
  //       animatedPrice: 250,
  //       previewSkin: 'from-teal-950 via-slate-900 to-black',
  //       layoutBlocks: ['CREDITS ROLL', 'TOP DONATOR SLIDER', 'NEXT SCHEDULE DATE'],
  //       contentsList: ['Stream End Card', 'Credits Roll Generator', 'Social Handles Banner', 'Matching Offline Graphics']
  //     },
  //     {
  //       id: 'scene-4',
  //       title: 'Intermission & Podcast',
  //       sceneType: 'Intermission',
  //       isAnimated: true,
  //       staticPrice: 150,
  //       animatedPrice: 250,
  //       previewSkin: 'from-emerald-900 via-black to-purple-950',
  //       layoutBlocks: ['WEBCAM FRAME 16:9', 'LIVE CHAT STREAM', 'RECENT SUB GOAL BAR'],
  //       contentsList: ['Intermission Overlay', 'Chat Box Theme', 'Sub Goal Tracker', 'Guest Webcam Frame']
  //     },
  //     {
  //       id: 'scene-5',
  //       title: 'Pro Gameplay HUD',
  //       sceneType: 'Gameplay HUD',
  //       isAnimated: true,
  //       staticPrice: 150,
  //       animatedPrice: 250,
  //       previewSkin: 'from-green-950 via-black to-slate-900',
  //       layoutBlocks: ['COMPACT CAM HUD', 'MINI EVENT TICKER', 'KILL / WIN COUNTER'],
  //       contentsList: ['Minimalist Webcam Frame', 'Mini Event Ticker Bar', 'Kill/Win Counter Asset', 'Alert Anchor Points']
  //     },
  //     {
  //       id: 'scene-6',
  //       title: 'Just Chatting Lounge',
  //       sceneType: 'Just Chatting',
  //       isAnimated: true,
  //       staticPrice: 150,
  //       animatedPrice: 250,
  //       previewSkin: 'from-violet-900 via-purple-950 to-emerald-950',
  //       layoutBlocks: ['CENTER CAM FRAME', 'FULL HEIGHT CHAT', 'TIP & SUB GOAL BARS'],
  //       contentsList: ['Centered WebGL Frame', 'Full Height Chat Box', 'Tip & Sub Goal Bars', 'Background Particle Loop']
  //     },
  //     {
  //       id: 'scene-7',
  //       title: 'Reactive Alert Stack',
  //       sceneType: 'Alert Stack',
  //       isAnimated: true,
  //       staticPrice: 150,
  //       animatedPrice: 250,
  //       previewSkin: 'from-fuchsia-950 via-pink-950 to-black',
  //       layoutBlocks: ['FOLLOW POP', 'SUB ANIME FLASH', 'DONATION HYPER BURST'],
  //       contentsList: ['8 Custom Reactive Alerts', 'Sound Effect SFX Pack', 'Browser Source URL', 'Streamlabs / Streamelements Config']
  //     },
  //     {
  //       id: 'scene-8',
  //       title: 'Offline Channel Banner',
  //       sceneType: 'Offline',
  //       isAnimated: false,
  //       staticPrice: 150,
  //       animatedPrice: 250,
  //       previewSkin: 'from-slate-900 via-black to-emerald-950',
  //       layoutBlocks: ['WEEKLY SCHEDULE GRID', 'DISCORD QR CODE', 'SERIES HIGHLIGHTS'],
  //       contentsList: ['Twitch Offline Banner', 'YouTube Header Banner', 'Twitter/X Header Banner', 'Discord Server Banner']
  //     }
  //   ]
  // },
  // {
  //   id: 's8',
  //   slug: 'digital-marketing',
  //   title: 'Digital Marketing',
  //   description: 'In today\'s digital landscape, effective digital marketing is essential for businesses to reach and engage their target audience; comprehensive services to grow your online presence, drive traffic, and achieve your marketing goals; a customized strategy that aligns with your business objectives and delivers measurable results.',
  //   category: 'Marketing',
  //   gradient: 'aurora',
  //   iconName: 'Megaphone',
  //   priceRange: '$70 - $260/mo USD',
  //   popular: true,
  //   badge: 'SERVICE // GROWTH ENGINE',
  //   heroCopy: 'in today\'s digital landscape, effective digital marketing is essential for businesses to reach and engage their target audience; comprehensive services to grow your online presence, drive traffic, and achieve your marketing goals; a customized strategy that aligns with your business objectives and delivers measurable results',
  //   briefParagraphs: [
  //     'Whether you need assistance with a specific channel or a comprehensive growth plan, we have the expertise to help your creative business or studio thrive.',
  //     'Strategy plus content plus paid ad campaigns plus transparent reporting in one unified growth engine designed to convert casual scrollers into loyal customers.'
  //   ],
  //   process: [
  //     { number: '01', title: 'Audit & Goals', description: 'Auditing current social presence, target demographics, competitor positioning, and conversion goals.', iconName: 'Compass' },
  //     { number: '02', title: 'Strategy & Channels', description: 'Building custom multi-channel funnels across Meta, TikTok, Twitter/X, and YouTube.', iconName: 'Target' },
  //     { number: '03', title: 'Content Engine', description: 'Producing 30 creative platform-native posts monthly with custom graphics and copywriting.', iconName: 'Zap' },
  //     { number: '04', title: 'Ads & Optimization', description: 'Running targeted Meta and TikTok ad campaigns with A/B testing, trending audio, and hashtag strategies.', iconName: 'BarChart' },
  //     { number: '05', title: 'Report & Scale', description: 'Monthly analytics review showing reach, click-through rates, ROAS, and next sprint roadmap.', iconName: 'TrendingUp' }
  //   ],
  //   faq: [
  //     { id: 'faq-m1', question: 'How fast will I see results?', answer: 'Paid ad campaigns deliver traffic and leads within 24-48 hours, while organic social momentum builds substantially within 14 to 30 days.' },
  //     { id: 'faq-m2', question: 'Do I need to provide photos or graphics?', answer: 'No! Our internal design studio creates all visual banners, 3D product renders, video reels, and post graphics.' },
  //     { id: 'faq-m3', question: 'Is there a long-term contract?', answer: 'No. All marketing sprints run month-to-month so you maintain complete flexibility over your growth budget.' },
  //     { id: 'faq-m4', question: 'Do you manage paid ad budgets directly?', answer: 'Yes, we set up, target, optimize, and report on Meta and TikTok ad campaigns within your agreed ad spend limits.' }
  //   ],
  //   mood: {
  //     primaryGlow: '#06b6d4',
  //     secondaryGlow: '#ec4899',
  //     particleGlyphs: ['📊', '📈', '%', '🚀', '⚡', '🎯'],
  //     gridStyle: 'dots'
  //   },
  //   marketingPackages: [
  //     {
  //       id: 'mp-1',
  //       title: 'Twitter / X Growth Sprint',
  //       platform: 'Twitter/X',
  //       monthlyPrice: 120,
  //       features: [
  //         '30 creative posts a month',
  //         'posting on marketplaces',
  //         'engaging hashtags',
  //         'organic reach',
  //         'engaging post content',
  //         'Daily engagement & reply threads',
  //         'Monthly performance report'
  //       ]
  //     },
  //     {
  //       id: 'mp-2',
  //       title: 'Facebook Fan & Ad Engine',
  //       platform: 'Facebook',
  //       monthlyPrice: 150,
  //       features: [
  //         '30 creative posts a month',
  //         'posting on marketplaces',
  //         'two meta ad campaigns',
  //         'engaging hashtags',
  //         'organic reach',
  //         'engaging post content',
  //         'ad campaigns',
  //         'Facebook Group management'
  //       ]
  //     },
  //     {
  //       id: 'mp-3',
  //       title: 'Instagram Reels & Grid Kit',
  //       platform: 'Instagram',
  //       monthlyPrice: 150,
  //       features: [
  //         '30 creative posts a month',
  //         'posting on marketplaces',
  //         'two meta ad campaigns',
  //         'engaging hashtags',
  //         'organic reach',
  //         'engaging post content',
  //         'ad campaigns',
  //         'Carousel & Reels creative design'
  //       ]
  //     },
  //     {
  //       id: 'mp-4',
  //       title: 'Social Media Full Stack',
  //       platform: 'Full Stack',
  //       monthlyPrice: 260,
  //       badge: 'MOST POPULAR',
  //       features: [
  //         '30 creative posts a month',
  //         'posting on marketplaces',
  //         'two meta ad campaigns',
  //         'engaging hashtags',
  //         'organic reach',
  //         'engaging post content',
  //         'ad campaigns',
  //         'Cross-platform syndication (X, FB, IG, TikTok)',
  //         'Dedicated growth strategist & monthly call'
  //       ]
  //     }
  //   ],
  //   marketingCampaigns: [
  //     {
  //       id: 'mc-1',
  //       title: 'Valkyrie VTuber Launch',
  //       client: 'Valkyrie Channel',
  //       platform: 'TikTok',
  //       beforeStat: '1.2k reach',
  //       afterStat: '84k reach',
  //       metricLabel: '+6,900% Organic Views',
  //       gradientSkin: 'from-pink-600 via-purple-700 to-indigo-950',
  //       summary: 'Short-form viral 3D avatar clips paired with trending audio hooks and targeted hashtag syndication.',
  //       tactics: ['Trending Audio Sync', '3D Clip Highlights', 'TikTok FYP Hashtags']
  //     },
  //     {
  //       id: 'mc-2',
  //       title: 'Aether Game Studio Drop',
  //       client: 'Aether Games',
  //       platform: 'Meta',
  //       beforeStat: '1.4x ROAS',
  //       afterStat: '4.8x ROAS',
  //       metricLabel: '+340% Ad Conversion',
  //       gradientSkin: 'from-cyan-600 via-blue-700 to-black',
  //       summary: 'Targeted Facebook & Instagram video ad campaign featuring 3D gameplay trailers and retargeting funnels.',
  //       tactics: ['Meta Pixel Funnel', 'Lookalike Audiences', 'A/B Creative Testing']
  //     },
  //     {
  //       id: 'mc-3',
  //       title: 'CyberKitsune Brand Blitz',
  //       client: 'CyberKitsune Studio',
  //       platform: 'X',
  //       beforeStat: '250 retweets',
  //       afterStat: '3.4k retweets',
  //       metricLabel: '+1,260% X Engagement',
  //       gradientSkin: 'from-amber-500 via-rose-600 to-purple-950',
  //       summary: 'Interactive daily teaser threads, giveaway mechanics, and high-contrast motion graphic banners.',
  //       tactics: ['Daily Thread Drops', 'Art Giveaway Funnel', 'Marketplace Cross-Posting']
  //     },
  //     {
  //       id: 'mc-4',
  //       title: 'Hyperion DAO Token Drop',
  //       client: 'Hyperion Web3',
  //       platform: 'YouTube',
  //       beforeStat: '500 views',
  //       afterStat: '18.2k views',
  //       metricLabel: '+3,540% Subscriber Gain',
  //       gradientSkin: 'from-emerald-600 via-teal-800 to-black',
  //       summary: '3D cinematic explainer video series paired with YouTube Shorts and creator collaboration plugs.',
  //       tactics: ['YouTube Shorts Engine', 'SEO Keyword Titles', 'Creator Collabs']
  //     },
  //     {
  //       id: 'mc-5',
  //       title: 'Kuro Streetwear Drop',
  //       client: 'Vogue Cyberwear',
  //       platform: 'Meta',
  //       beforeStat: '$2.5k sales',
  //       afterStat: '$28.4k sales',
  //       metricLabel: '+1,036% Sales Volume',
  //       gradientSkin: 'from-fuchsia-600 via-pink-700 to-purple-950',
  //       summary: 'High-converting Instagram Carousel ads showcasing 3D streetwear renders and limited time discount countdowns.',
  //       tactics: ['Instagram Reels Ads', 'Dynamic Carousel', 'FOMO Timer Offer']
  //     },
  //     {
  //       id: 'mc-6',
  //       title: 'Solaris VTuber World',
  //       client: 'Solaris Media',
  //       platform: 'TikTok',
  //       beforeStat: '800 follows',
  //       afterStat: '24.5k follows',
  //       metricLabel: '+2,960% Follower Growth',
  //       gradientSkin: 'from-violet-600 via-indigo-800 to-slate-950',
  //       summary: 'Daily 15-second VTuber banter snippets with interactive comment reply videos and live stream promos.',
  //       tactics: ['Video Comment Replies', 'Daily Post Cadence', 'Live Stream Plugs']
  //     }
  //   ]
  // },
  // {
  //   id: 's9',
  //   slug: 'video-animation',
  //   title: '3D Motion Graphics',
  //   description: 'Fluid simulation, character loops, VJ loops, and broadcast intros.',
  //   category: 'Animation',
  //   gradient: 'aurora',
  //   iconName: 'Film',
  //   priceRange: '$600 - $2,800',
  // },
  // {
  //   id: 's10',
  //   slug: 'seo-optimization',
  //   title: 'Media SEO & Asset Delivery',
  //   description: '3D GLTF compression, WebP optimization, and instant CDN asset delivery.',
  //   category: 'Optimization',
  //   gradient: 'gold',
  //   iconName: 'Zap',
  //   priceRange: '$200 - $800',
  // },
  // {
  //   id: 's11',
  //   slug: 'content-creation',
  //   title: 'Social Video & Reels',
  //   description: 'Short-form 3D vertical reels, TikTok hooks, and YouTube video openers.',
  //   category: 'Social',
  //   gradient: 'nebula',
  //   iconName: 'Video',
  //   priceRange: '$300 - $1,200',
  // },
  // {
  //   id: 's12',
  //   slug: 'social-branding',
  //   title: 'Social Kit & Headers',
  //   description: 'Matching header art for X/Twitter, YouTube, Discord server banners, and Reddit.',
  //   category: 'Social',
  //   gradient: 'blurple',
  //   iconName: 'Share2',
  //   priceRange: '$180 - $550',
  // },
  // {
  //   id: 's13',
  //   slug: 'furry-art',
  //   title: 'Furry Art',
  //   description: 'custom furry character design that turns your fursona into unforgettable art; reference sheets, avatars, and badges crafted with personality, story, and pride',
  //   category: 'Avatars & Art',
  //   gradient: 'sunset',
  //   iconName: 'Sparkles',
  //   popular: true,
  //   badge: 'SERVICE // FURRY REALMS',
  //   priceRange: '$150 - $270 USD',
  //   heroCopy: 'custom furry character design that turns your fursona into unforgettable art; reference sheets, avatars, and badges crafted with personality, story, and pride',
  //   briefParagraphs: [
  //     'Express your fursona with precision craftsmanship. From full multi-view reference sheets to Discord emote badges and VTuber-ready VRM files, we bring your character to life.',
  //     'Our studio specializes in anthro character design, vibrant fur gradient palettes, anatomical expression sheets, and high-resolution digital artwork.'
  //   ],
  //   process: [
  //     { number: '01', title: 'Species & Soul', description: 'Defining species, personality traits, backstory lore, and custom color meaning.', iconName: 'Compass' },
  //     { number: '02', title: 'Sketch Concepts', description: 'Three distinct silhouette directions exploring pose dynamics and anatomy.', iconName: 'PenTool' },
  //     { number: '03', title: 'Full Ref Sheet', description: 'Front, side, and back orthographic views with expression row and hex palette chips.', iconName: 'Layers' },
  //     { number: '04', title: 'Variants Kit', description: 'Avatar square crops, badge emotes, and VTuber-ready layer separation export.', iconName: 'Zap' }
  //   ],
  //   faq: [
  //     { id: 'faq-f1', question: 'What views are included in a full ref sheet?', answer: 'Our standard reference sheet includes front view, back view, 3 head expression portraits, a close-up eye/paw detail box, and a 5-color palette chip row.' },
  //     { id: 'faq-f2', question: 'Can I add custom accessories or clothing toggles?', answer: 'Yes! Toggles for jackets, weapons, jewelry, or alternate fur patterns can be added as modular layer options.' },
  //     { id: 'faq-f3', question: 'Is the character export VTuber or VRM ready?', answer: 'We deliver clean, PSD/PNG layer-separated files ready for Live2D rigging or 3D VRM modeling in Blender.' },
  //     { id: 'faq-f4', question: 'Do I own full commercial rights to my fursona art?', answer: '100% yes! You receive complete commercial rights to use your fursona on stream, merchandise, and social media.' }
  //   ],
  //   mood: {
  //     primaryGlow: '#ec4899',
  //     secondaryGlow: '#8b5cf6',
  //     particleGlyphs: ['🐾', '✨', '🦊', '💖', '🐾', '✦'],
  //     gridStyle: 'cyber'
  //   },
  //   furryCharacters: [
  //     {
  //       id: 'fc-1',
  //       title: 'Cyber Kitsune Vixen',
  //       species: 'fox',
  //       rarity: 'MYTHIC',
  //       upvotes: 284,
  //       avatarIcon: '🦊',
  //       bgGradient: 'from-pink-950 via-purple-900 to-indigo-950',
  //       traits: [
  //         { trait_type: 'Species', value: 'Cyber Fox' },
  //         { trait_type: 'Ears', value: 'Neon Glowing Tips' },
  //         { trait_type: 'Fur', value: 'Magenta-Cyan Gradient' }
  //       ],
  //       bustPriceUSD: 150,
  //       fullBodyAddonUSD: 80,
  //       chibiAddonUSD: 40
  //     },
  //     {
  //       id: 'fc-2',
  //       title: 'Aether Celestial Dragon',
  //       species: 'dragon',
  //       rarity: 'LEGENDARY',
  //       upvotes: 219,
  //       avatarIcon: '🐉',
  //       bgGradient: 'from-amber-950 via-purple-950 to-slate-950',
  //       traits: [
  //         { trait_type: 'Species', value: 'Celestial Dragon' },
  //         { trait_type: 'Horns', value: 'Crystal Obsidian' },
  //         { trait_type: 'Fur', value: 'Deep Nebula Violet' }
  //       ],
  //       bustPriceUSD: 150,
  //       fullBodyAddonUSD: 80,
  //       chibiAddonUSD: 40
  //     },
  //     {
  //       id: 'fc-3',
  //       title: 'Neon Lynx Operative',
  //       species: 'cat',
  //       rarity: 'EPIC',
  //       upvotes: 176,
  //       avatarIcon: '🐱',
  //       bgGradient: 'from-violet-950 via-pink-900 to-black',
  //       traits: [
  //         { trait_type: 'Species', value: 'Shadow Lynx' },
  //         { trait_type: 'Visor', value: 'Tactical Holo-Mask' },
  //         { trait_type: 'Fur', value: 'Charcoal Black & Gold' }
  //       ],
  //       bustPriceUSD: 150,
  //       fullBodyAddonUSD: 80,
  //       chibiAddonUSD: 40
  //     },
  //     {
  //       id: 'fc-4',
  //       title: 'Shadow Alpha Wolf',
  //       species: 'wolf',
  //       rarity: 'LEGENDARY',
  //       upvotes: 312,
  //       avatarIcon: '🐺',
  //       bgGradient: 'from-blue-950 via-slate-900 to-purple-950',
  //       traits: [
  //         { trait_type: 'Species', value: 'Dire Wolf' },
  //         { trait_type: 'Armor', value: 'Cybernetic Shoulder Plates' },
  //         { trait_type: 'Fur', value: 'Silver Midnight Blue' }
  //       ],
  //       bustPriceUSD: 150,
  //       fullBodyAddonUSD: 80,
  //       chibiAddonUSD: 40
  //     },
  //     {
  //       id: 'fc-5',
  //       title: 'Abyssal Reef Shark',
  //       species: 'shark',
  //       rarity: 'RARE',
  //       upvotes: 142,
  //       avatarIcon: '🦈',
  //       bgGradient: 'from-cyan-950 via-teal-900 to-black',
  //       traits: [
  //         { trait_type: 'Species', value: 'Bio-Luminescent Shark' },
  //         { trait_type: 'Gills', value: 'Cyan Neon Tubes' },
  //         { trait_type: 'Fur', value: 'Turquoise Scale Gradient' }
  //       ],
  //       bustPriceUSD: 150,
  //       fullBodyAddonUSD: 80,
  //       chibiAddonUSD: 40
  //     },
  //     {
  //       id: 'fc-6',
  //       title: 'Forest Druid Stag',
  //       species: 'deer',
  //       rarity: 'RARE',
  //       upvotes: 128,
  //       avatarIcon: '🦌',
  //       bgGradient: 'from-emerald-950 via-stone-900 to-amber-950',
  //       traits: [
  //         { trait_type: 'Species', value: 'Ancient Stag' },
  //         { trait_type: 'Antlers', value: 'Flora Glowing Moss' },
  //         { trait_type: 'Fur', value: 'Warm Amber Chestnut' }
  //       ],
  //       bustPriceUSD: 150,
  //       fullBodyAddonUSD: 80,
  //       chibiAddonUSD: 40
  //     },
  //     {
  //       id: 'fc-7',
  //       title: 'Solaris Flame Kitsune',
  //       species: 'fox',
  //       rarity: 'EPIC',
  //       upvotes: 198,
  //       avatarIcon: '🦊',
  //       bgGradient: 'from-orange-950 via-red-900 to-purple-950',
  //       traits: [
  //         { trait_type: 'Species', value: 'Nine-Tailed Kitsune' },
  //         { trait_type: 'Tails', value: 'Plasma Fire Tails' },
  //         { trait_type: 'Fur', value: 'Sunburst Crimson' }
  //       ],
  //       bustPriceUSD: 150,
  //       fullBodyAddonUSD: 80,
  //       chibiAddonUSD: 40
  //     },
  //     {
  //       id: 'fc-8',
  //       title: 'Giga-Chibi Neko Star',
  //       species: 'cat',
  //       rarity: 'COMMON',
  //       upvotes: 245,
  //       avatarIcon: '🐱',
  //       bgGradient: 'from-fuchsia-950 via-pink-900 to-purple-950',
  //       traits: [
  //         { trait_type: 'Species', value: 'Chibi House Cat' },
  //         { trait_type: 'Accessory', value: 'Star Potion Bell' },
  //         { trait_type: 'Fur', value: 'Pastel Bubblegum Pink' }
  //       ],
  //       bustPriceUSD: 150,
  //       fullBodyAddonUSD: 80,
  //       chibiAddonUSD: 40
  //     }
  //   ]
  // },
  // {
  //   id: 's14',
  //   slug: 'comic-books',
  //   title: 'Comic Books',
  //   description: 'custom comic and manga issues that turn your story into collectible cinema; from single covers to full issues with panel-by-panel craft',
  //   category: 'Comics & Manga',
  //   gradient: 'gold',
  //   iconName: 'BookOpen',
  //   popular: true,
  //   badge: 'SERVICE // COMIC FORGE',
  //   priceRange: '$110 - $220 USD',
  //   heroCopy: 'custom comic and manga issues that turn your story into collectible cinema; from single covers to full issues with panel-by-panel craft',
  //   briefParagraphs: [
  //     'Turn your original narrative into published cinematic sequential art. From variant covers to full digital comic issues and webtoon panel spreads.',
  //     'We handle complete comic production: script break-downs, dynamic penciling, crisp digital inking, vibrant coloring, and custom letter bubbles.'
  //   ],
  //   process: [
  //     { number: '01', title: 'Script & Storyboard', description: 'Page breakdown, pacing beats, panel count, and dramatic cliffhangers.', iconName: 'Compass' },
  //     { number: '02', title: 'Panel Layout', description: 'Cinematic camera angles, focal points, and fluid reading composition.', iconName: 'Grid' },
  //     { number: '03', title: 'Inks & Colors', description: 'Dynamic line weight, ink crosshatching, and evocative mood color palettes.', iconName: 'Feather' },
  //     { number: '04', title: 'Lettering & Export', description: 'Custom dialogue bubbles, impact sound FX, PDF/CBR export plus web reader page.', iconName: 'CheckCircle' }
  //   ],
  //   faq: [
  //     { id: 'faq-c1', question: 'What formats do you deliver for comic books?', answer: 'We deliver print-ready PDF (CMYK with bleed), digital CBR/CBZ reader files, and webtoon vertical scroll slices.' },
  //     { id: 'faq-c2', question: 'How much does a full comic page cost versus a cover?', answer: 'Custom comic covers are $220 USD, while interior lined and colored comic pages are $140 USD per page (Manga art $110).' },
  //     { id: 'faq-c3', question: 'Can I provide my own script and panel outlines?', answer: 'Yes! You can upload your script draft or rough thumbs, and our storyboard artist will optimize panel layout.' },
  //     { id: 'faq-c4', question: 'Do you design custom sound FX and speech bubbles?', answer: 'Yes, every issue includes hand-drawn action lettering (BOOM, KABOW, WHAM) and stylized dialogue bubbles.' }
  //   ],
  //   mood: {
  //     primaryGlow: '#eab308',
  //     secondaryGlow: '#dc2626',
  //     particleGlyphs: ['💬', '💥', '⚡', '📖', '✦', '⭐'],
  //     gridStyle: 'dots'
  //   },
  //   comicCovers: [
  //     {
  //       id: 'cc-1',
  //       issueNumber: '#01',
  //       title: 'Aura Champions: Rebirth',
  //       genreTag: 'Hero Landing',
  //       rarity: 'FOIL 1/1',
  //       coverPriceUSD: 220,
  //       pagePriceUSD: 140,
  //       bgGradient: 'from-amber-950 via-red-950 to-purple-950',
  //       upvotes: 340,
  //       panelsPreview: [
  //         { panelNum: 1, caption: 'NEW TOKYO - 2088', speechBubble: 'The sky is falling... but we hold the line!' },
  //         { panelNum: 2, caption: 'PLASMA IGNITION', speechBubble: 'Power at 100%. Engage thrusters!' },
  //         { panelNum: 3, caption: 'FINAL IMPACT', speechBubble: 'FOR THE REALM!' }
  //       ]
  //     },
  //     {
  //       id: 'cc-2',
  //       issueNumber: '#04',
  //       title: 'Nebula Odyssey',
  //       genreTag: 'Space Opera',
  //       rarity: 'COLLECTOR',
  //       coverPriceUSD: 220,
  //       pagePriceUSD: 140,
  //       bgGradient: 'from-blue-950 via-purple-950 to-indigo-950',
  //       upvotes: 215,
  //       panelsPreview: [
  //         { panelNum: 1, caption: 'DEEP SPACE SECTOR 9', speechBubble: 'Probes detected unknown energy signature.' },
  //         { panelNum: 2, caption: 'EVENT HORIZON', speechBubble: 'Jump drive engaged in 3... 2... 1...' },
  //         { panelNum: 3, caption: 'FIRST CONTACT', speechBubble: 'Welcome to the void.' }
  //       ]
  //     },
  //     {
  //       id: 'cc-3',
  //       issueNumber: '#02',
  //       title: 'Cyber Noir Detective',
  //       genreTag: 'Noir Cat',
  //       rarity: 'LIMITED',
  //       coverPriceUSD: 220,
  //       pagePriceUSD: 140,
  //       bgGradient: 'from-slate-950 via-zinc-900 to-purple-950',
  //       upvotes: 189,
  //       panelsPreview: [
  //         { panelNum: 1, caption: 'RAIN ON 5TH AVENUE', speechBubble: 'In this city, secrets stay buried until the rain washes them up.' },
  //         { panelNum: 2, caption: 'THE WHISPER', speechBubble: 'Check the ledger at midnight...' },
  //         { panelNum: 3, caption: 'FOOTSTEPS', speechBubble: 'Looks like company arrived.' }
  //       ]
  //     },
  //     {
  //       id: 'cc-4',
  //       issueNumber: '#07',
  //       title: 'Titan Protocol',
  //       genreTag: 'Mecha Dawn',
  //       rarity: 'FIRST PRINT',
  //       coverPriceUSD: 220,
  //       pagePriceUSD: 140,
  //       bgGradient: 'from-red-950 via-amber-950 to-black',
  //       upvotes: 278,
  //       panelsPreview: [
  //         { panelNum: 1, caption: 'HANGAR BAY 03', speechBubble: 'Unit 01 online. All systems nominal.' },
  //         { panelNum: 2, caption: 'CATAPULT LAUNCH', speechBubble: 'Clear the runway!' },
  //         { panelNum: 3, caption: 'TITAN CLASH', speechBubble: 'Target locked!' }
  //       ]
  //     },
  //     {
  //       id: 'cc-5',
  //       issueNumber: '#03',
  //       title: 'Aether Sword Legends',
  //       genreTag: 'Fantasy Quest',
  //       rarity: 'COLLECTOR',
  //       coverPriceUSD: 220,
  //       pagePriceUSD: 140,
  //       bgGradient: 'from-emerald-950 via-teal-950 to-purple-950',
  //       upvotes: 164,
  //       panelsPreview: [
  //         { panelNum: 1, caption: 'THE WHISPERING FOREST', speechBubble: 'The ancient runes glow brighter as night falls.' },
  //         { panelNum: 2, caption: 'BLADE DRAWN', speechBubble: 'By the light of the moon, I swear!' },
  //         { panelNum: 3, caption: 'SPELLCASTING', speechBubble: 'Aetherium Shield!' }
  //       ]
  //     },
  //     {
  //       id: 'cc-6',
  //       issueNumber: '#05',
  //       title: 'Data Vault Heist',
  //       genreTag: 'Cyber Heist',
  //       rarity: 'LIMITED',
  //       coverPriceUSD: 220,
  //       pagePriceUSD: 140,
  //       bgGradient: 'from-cyan-950 via-blue-950 to-black',
  //       upvotes: 201,
  //       panelsPreview: [
  //         { panelNum: 1, caption: 'TOWER 88 - ROOFTOP', speechBubble: 'Lasers bypassed. We have 45 seconds.' },
  //         { panelNum: 2, caption: 'JACK IN', speechBubble: 'Downloading core data now.' },
  //         { panelNum: 3, caption: 'EXFILTRATION', speechBubble: 'Jump for the hover-cab!' }
  //       ]
  //     },
  //     {
  //       id: 'cc-7',
  //       issueNumber: '#01',
  //       title: 'Eclipse Bloodlines',
  //       genreTag: 'Horror Moon',
  //       rarity: 'FOIL 1/1',
  //       coverPriceUSD: 220,
  //       pagePriceUSD: 140,
  //       bgGradient: 'from-purple-950 via-fuchsia-950 to-black',
  //       upvotes: 310,
  //       panelsPreview: [
  //         { panelNum: 1, caption: 'FULL MOON MIDNIGHT', speechBubble: 'The curse awakens with the tide.' },
  //         { panelNum: 2, caption: 'TRANSFORMATION', speechBubble: 'The shadows take form...' },
  //         { panelNum: 3, caption: 'HUNTER DESTINY', speechBubble: 'Run!' }
  //       ]
  //     },
  //     {
  //       id: 'cc-8',
  //       issueNumber: '#08',
  //       title: 'Velocity League',
  //       genreTag: 'Sports Underdog',
  //       rarity: 'FIRST PRINT',
  //       coverPriceUSD: 220,
  //       pagePriceUSD: 140,
  //       bgGradient: 'from-orange-950 via-amber-900 to-indigo-950',
  //       upvotes: 145,
  //       panelsPreview: [
  //         { panelNum: 1, caption: 'FINAL ROUND - 10 SECONDS', speechBubble: 'One last lap. Leave everything on the track.' },
  //         { panelNum: 2, caption: 'OVERDRIVE BOOST', speechBubble: 'N2O engaged!' },
  //         { panelNum: 3, caption: 'VICTORY CROSSED', speechBubble: 'NEW RECORD!' }
  //       ]
  //     }
  //   ]
  // },
  // {
  //   id: 's15',
  //   slug: 'e-books',
  //   title: 'E-Books & Indie Books',
  //   description: 'covers and interiors that make indie authors look shelved next to bestsellers; genre-true covers, clean typesetting, KDP-ready files',
  //   category: 'Publishing',
  //   gradient: 'aurora',
  //   iconName: 'Book',
  //   popular: true,
  //   badge: 'SERVICE // INDIE PRESS',
  //   priceRange: '$120 - $310 USD',
  //   heroCopy: 'covers and interiors that make indie authors look shelved next to bestsellers; genre-true covers, clean typesetting, KDP-ready files',
  //   briefParagraphs: [
  //     'Give your manuscript the professional polish it deserves. Stand out in online bookstores with eye-catching cover design and beautifully formatted interiors.',
  //     'Full publishing package delivery including high-res jacket wrap files for Amazon KDP, IngramSpark PDF prints, and reflowable EPUB files for Kindle and Apple Books.'
  //   ],
  //   process: [
  //     { number: '01', title: 'Genre Research', description: 'Analyzing Amazon bestseller shelf trends, target audience expectations, and genre color tropes.', iconName: 'Compass' },
  //     { number: '02', title: 'Cover Concept', description: 'Designing striking typography hierarchy, focal symbol graphics, and high-impact color palette.', iconName: 'Feather' },
  //     { number: '03', title: 'Interior Typesetting', description: 'Formatting chapter openers, drop caps, header folios, running headers, and clean margins.', iconName: 'Layers' },
  //     { number: '04', title: 'Print & EPUB Export', description: 'Generating Amazon KDP trim sizes, IngramSpark PDFs, and validated reflowable EPUB files.', iconName: 'CheckCircle' }
  //   ],
  //   faq: [
  //     { id: 'faq-e1', question: 'What files are delivered for e-books and print books?', answer: 'We provide KDP print-ready jacket wraps (front, spine, back), reflowable EPUB for Kindle/Kobo, and interior PDF files.' },
  //     { id: 'faq-e2', question: 'How much does a book cover cost versus interior typesetting?', answer: 'Standalone custom book covers are $120–$130 USD, while complete interior formatting & typesetting spreads are $180 USD.' },
  //     { id: 'faq-e3', question: 'Can you handle custom trim sizes like 6x9 or 5.5x8.5?', answer: 'Yes! We format precise spine width calculations based on your paper stock and exact page count.' },
  //     { id: 'faq-e4', question: 'Are chapter headers and drop caps custom designed?', answer: 'Yes, every book interior features custom vector chapter headers, elegant drop caps, and matching page folios.' }
  //   ],
  //   mood: {
  //     primaryGlow: '#a855f7',
  //     secondaryGlow: '#f59e0b',
  //     particleGlyphs: ['🪶', '✻', '📖', '✨', '✒️', '✦'],
  //     gridStyle: 'blueprint'
  //   },
  //   ebookSpines: [
  //     {
  //       id: 'eb-1',
  //       title: 'The Astral Codex',
  //       author: 'Evelyn Sterling',
  //       genreTag: 'Sci-Fi Fantasy',
  //       spineHeightPx: 240,
  //       spineSkin: 'from-purple-900 via-indigo-950 to-black',
  //       trimSize: '6" x 9"',
  //       pageCount: 384,
  //       coverPriceUSD: 130,
  //       interiorSpreadUSD: 180,
  //       deliverables: ['KDP Paperback Wrap', 'Kindle EPUB', 'Interior Formatting PDF'],
  //       upvotes: 290
  //     },
  //     {
  //       id: 'eb-2',
  //       title: 'Cyberpunk Chronicles',
  //       author: 'Marcus Vance',
  //       genreTag: 'Cyberpunk',
  //       spineHeightPx: 210,
  //       spineSkin: 'from-cyan-950 via-blue-900 to-black',
  //       trimSize: '5.5" x 8.5"',
  //       pageCount: 312,
  //       coverPriceUSD: 130,
  //       interiorSpreadUSD: 180,
  //       deliverables: ['KDP Hardcover Wrap', 'Reflowable EPUB', 'IngramSpark Print PDF'],
  //       upvotes: 210
  //     },
  //     {
  //       id: 'eb-3',
  //       title: 'Echoes of Eternity',
  //       author: 'Clara Thorne',
  //       genreTag: 'Dark Fantasy',
  //       spineHeightPx: 225,
  //       spineSkin: 'from-amber-950 via-rose-950 to-purple-950',
  //       trimSize: '6" x 9"',
  //       pageCount: 420,
  //       coverPriceUSD: 130,
  //       interiorSpreadUSD: 180,
  //       deliverables: ['Dust Jacket Wrap', 'Apple Books EPUB', 'Typeset PDF'],
  //       upvotes: 185
  //     },
  //     {
  //       id: 'eb-4',
  //       title: 'Kingdoms of Dust',
  //       author: 'Darian Frost',
  //       genreTag: 'Epic Fantasy',
  //       spineHeightPx: 195,
  //       spineSkin: 'from-emerald-950 via-teal-900 to-black',
  //       trimSize: '5" x 8"',
  //       pageCount: 280,
  //       coverPriceUSD: 130,
  //       interiorSpreadUSD: 180,
  //       deliverables: ['KDP Paperback Wrap', 'Kindle EPUB', 'Source InDesign File'],
  //       upvotes: 156
  //     },
  //     {
  //       id: 'eb-5',
  //       title: 'Shadow & Starlight',
  //       author: 'Aria Vane',
  //       genreTag: 'Romantasy',
  //       spineHeightPx: 235,
  //       spineSkin: 'from-pink-950 via-purple-900 to-indigo-950',
  //       trimSize: '6" x 9"',
  //       pageCount: 396,
  //       coverPriceUSD: 130,
  //       interiorSpreadUSD: 180,
  //       deliverables: ['Foil Embossed Wrap', 'Kindle EPUB', 'Chapter Icon Pack'],
  //       upvotes: 340
  //     },
  //     {
  //       id: 'eb-6',
  //       title: 'The Clockwork Alchemist',
  //       author: 'Gideon Cross',
  //       genreTag: 'Steampunk',
  //       spineHeightPx: 185,
  //       spineSkin: 'from-orange-950 via-amber-900 to-black',
  //       trimSize: '5.25" x 8"',
  //       pageCount: 260,
  //       coverPriceUSD: 130,
  //       interiorSpreadUSD: 180,
  //       deliverables: ['KDP Paperback Wrap', 'Reflowable EPUB', 'Print PDF'],
  //       upvotes: 142
  //     },
  //     {
  //       id: 'eb-7',
  //       title: 'Neon Dynasty',
  //       author: 'Sora Tanaka',
  //       genreTag: 'Urban Fantasy',
  //       spineHeightPx: 220,
  //       spineSkin: 'from-fuchsia-950 via-purple-950 to-black',
  //       trimSize: '5.5" x 8.5"',
  //       pageCount: 340,
  //       coverPriceUSD: 130,
  //       interiorSpreadUSD: 180,
  //       deliverables: ['Full Wrap PDF', 'Kindle EPUB', 'IngramSpark PDF'],
  //       upvotes: 198
  //     },
  //     {
  //       id: 'eb-8',
  //       title: 'Rogue Starship',
  //       author: 'Jaxom Cole',
  //       genreTag: 'Space Opera',
  //       spineHeightPx: 200,
  //       spineSkin: 'from-blue-950 via-slate-900 to-indigo-950',
  //       trimSize: '6" x 9"',
  //       pageCount: 300,
  //       coverPriceUSD: 130,
  //       interiorSpreadUSD: 180,
  //       deliverables: ['KDP Paperback Wrap', 'Reflowable EPUB', 'Interior PDF'],
  //       upvotes: 172
  //     },
  //     {
  //       id: 'eb-9',
  //       title: 'Whispers in the Void',
  //       author: 'Mina Hargrove',
  //       genreTag: 'Cosmic Horror',
  //       spineHeightPx: 215,
  //       spineSkin: 'from-violet-950 via-zinc-900 to-black',
  //       trimSize: '5.5" x 8.5"',
  //       pageCount: 328,
  //       coverPriceUSD: 130,
  //       interiorSpreadUSD: 180,
  //       deliverables: ['Hardcover Wrap', 'Kindle EPUB', 'Typeset PDF'],
  //       upvotes: 225
  //     },
  //     {
  //       id: 'eb-10',
  //       title: 'The Dragon Scholar',
  //       author: 'Kaelen Rhys',
  //       genreTag: 'LitRPG / Progression',
  //       spineHeightPx: 230,
  //       spineSkin: 'from-amber-950 via-yellow-950 to-stone-900',
  //       trimSize: '6" x 9"',
  //       pageCount: 450,
  //       coverPriceUSD: 130,
  //       interiorSpreadUSD: 180,
  //       deliverables: ['KDP Paperback Wrap', 'Kindle EPUB', 'Stat Block Layouts'],
  //       upvotes: 312
  //     }
  //   ]
  // },
  // {
  //   id: 's16',
  //   slug: 'indie-game',
  //   title: 'Indie Game Art',
  //   description: 'character sheets, asset packs, and UI that give indie games an unforgettable look; engine-ready exports and a style bible included',
  //   category: 'Game Art',
  //   gradient: 'nebula',
  //   iconName: 'Gamepad2',
  //   popular: true,
  //   badge: 'SERVICE // GAME SMITH',
  //   priceRange: '$200 - $260 USD',
  //   heroCopy: 'character sheets, asset packs, and UI that give indie games an unforgettable look; engine-ready exports and a style bible included',
  //   briefParagraphs: [
  //     'Engine-ready game art assets built for Unity, Godot, Unreal Engine, and GameMaker. Elevate your indie game with pixel-perfect sprites, tilemaps, and UI HUD kits.',
  //     'Every package includes clean layer separation, texture atlases, modular tile sets, sprite sheets with animation metadata, and a comprehensive style bible.'
  //   ],
  //   process: [
  //     { number: '01', title: 'Game Vision', description: 'Game genre analysis, camera perspective (2D top-down, side-scroller, isometric), and reference style mix.', iconName: 'Compass' },
  //     { number: '02', title: 'Concept Sheets', description: 'Character turnarounds, prop silhouettes, environmental color keys, and animation keyframes.', iconName: 'PenTool' },
  //     { number: '03', title: 'Asset Pack', description: 'Clean sprite sheets, seamless tilemaps, and UI icons with named layers in atlas layouts.', iconName: 'Layers' },
  //     { number: '04', title: 'UI Kit & Export', description: 'HUD elements, health bars, main menus, engine-ready atlases plus a studio style bible.', iconName: 'Zap' }
  //   ],
  //   faq: [
  //     { id: 'faq-g1', question: 'Which game engines are supported?', answer: 'Our asset packs are exported as texture atlases, PNG sprite sheets, and JSON metadata compatible with Unity, Godot, Unreal, GameMaker, and Construct.' },
  //     { id: 'faq-g2', question: 'What is the price for asset packs versus character sheets?', answer: 'Engine-ready Asset Packs (128+ sprites/tiles) are $260 USD, while multi-pose Character Sheets are $200 USD.' },
  //     { id: 'faq-g3', question: 'Do you provide animation sprite sheets for run cycles?', answer: 'Yes! Character sprite sheets include walk, run, jump, attack, and idle animation frames with frame timing data.' },
  //     { id: 'faq-g4', question: 'Is a game style bible included with asset packs?', answer: 'Yes, every asset pack includes a PDF Style Bible detailing pixel resolution, color palettes, and tile collision grids.' }
  //   ],
  //   mood: {
  //     primaryGlow: '#14b8a6',
  //     secondaryGlow: '#f97316',
  //     particleGlyphs: ['🟩', '➕', '🎮', '⚡', '▪️', '👾'],
  //     gridStyle: 'cyber'
  //   },
  //   indieGamePacks: [
  //     {
  //       id: 'gp-1',
  //       title: 'Platformer Hero Sprite Kit',
  //       genreTag: '2D Action',
  //       contentCount: '128 Sprites',
  //       rarity: 'ENGINE READY',
  //       packPriceUSD: 260,
  //       characterSheetPriceUSD: 200,
  //       bgGradient: 'from-teal-950 via-emerald-900 to-black',
  //       previewAtlas: ['Idle 4f', 'Run 8f', 'Jump 6f', 'Attack 10f'],
  //       upvotes: 310
  //     },
  //     {
  //       id: 'gp-2',
  //       title: 'Tavern & Village Tileset',
  //       genreTag: 'RPG / Top-Down',
  //       contentCount: '64 Tiles',
  //       rarity: 'EPIC KIT',
  //       packPriceUSD: 260,
  //       characterSheetPriceUSD: 200,
  //       bgGradient: 'from-amber-950 via-orange-950 to-stone-900',
  //       previewAtlas: ['Wood Walls', 'Stone Floor', 'Furniture', 'Lighting'],
  //       upvotes: 245
  //     },
  //     {
  //       id: 'gp-3',
  //       title: 'Sci-Fi HUD & Cyber UI Kit',
  //       genreTag: 'Futuristic UI',
  //       contentCount: '32 HUD Elements',
  //       rarity: 'LEGENDARY ATLAS',
  //       packPriceUSD: 260,
  //       characterSheetPriceUSD: 200,
  //       bgGradient: 'from-cyan-950 via-blue-900 to-purple-950',
  //       previewAtlas: ['Health Bar', 'Minimap Ring', 'Weapon Slot', 'Dialogue Box'],
  //       upvotes: 380
  //     },
  //     {
  //       id: 'gp-4',
  //       title: 'Cozy Farm & Crop Icons',
  //       genreTag: 'Simulation',
  //       contentCount: '96 Icons',
  //       rarity: 'ENGINE READY',
  //       packPriceUSD: 260,
  //       characterSheetPriceUSD: 200,
  //       bgGradient: 'from-green-950 via-emerald-900 to-amber-950',
  //       previewAtlas: ['Seeds', 'Vegetables', 'Tools', 'Weather Icons'],
  //       upvotes: 195
  //     },
  //     {
  //       id: 'gp-5',
  //       title: 'Dungeon Crawler Sprite Pack',
  //       genreTag: 'Rogue-Like',
  //       contentCount: '160 Sprites',
  //       rarity: 'EPIC KIT',
  //       packPriceUSD: 260,
  //       characterSheetPriceUSD: 200,
  //       bgGradient: 'from-purple-950 via-slate-900 to-black',
  //       previewAtlas: ['Skeleton Warrior', 'Loot Chests', 'Trap Tiles', 'Magic FX'],
  //       upvotes: 270
  //     },
  //     {
  //       id: 'gp-6',
  //       title: 'Space Shooter FX & Ships',
  //       genreTag: 'Arcade Shmup',
  //       contentCount: '80 VFX Atlases',
  //       rarity: 'LEGENDARY ATLAS',
  //       packPriceUSD: 260,
  //       characterSheetPriceUSD: 200,
  //       bgGradient: 'from-indigo-950 via-blue-950 to-black',
  //       previewAtlas: ['Player Ship', 'Laser Beams', 'Explosions', 'Shield Ring'],
  //       upvotes: 230
  //     }
  //   ]
  // },
  // {
  //   id: 's17',
  //   slug: 'discord-bot',
  //   title: 'Discord Bot & Automation',
  //   description: 'Custom Discord bots featuring slash command systems, automated moderation, verification flows, Web3/crypto triggers, and 24/7 cloud hosting.',
  //   category: 'Bots & Automation',
  //   gradient: 'nebula',
  //   iconName: 'Bot',
  //   popular: true,
  //   badge: 'SERVICE // DISCORD BOT',
  //   priceRange: '$350 - $2,200',
  //   heroCopy: 'Elevate your community with custom Discord bots, slash commands, automated moderation, verification systems, and seamless 24/7 cloud deployment.',
  //   briefParagraphs: [
  //     'Transform your Discord server into an automated, high-engagement community hub. We engineer custom Node.js and Python Discord bots tailored to your guild.',
  //     'From custom economy systems, ticket handling, and automated role assignment to live API feeds and Web3 verification, we handle build, hosting, and SLA maintenance.'
  //   ],
  //   process: [
  //     { number: '01', title: 'Architecture & Scope', description: 'Defining bot commands, permissions hierarchy, database schemas, and external API integrations.', iconName: 'Compass' },
  //     { number: '02', title: 'Bot Development', description: 'Writing clean Discord.js v14 TypeScript codebases with slash command builders and button interactions.', iconName: 'Code' },
  //     { number: '03', title: 'Testing & Guild Deploy', description: 'Testing permission gates, rate limit handling, and multi-guild scalability in test servers.', iconName: 'Rocket' },
  //     { number: '04', title: '24/7 Cloud Hosting', description: 'Deploying to high-availability VPS cloud instances with SSL, auto-restart triggers, and database backups.', iconName: 'ShieldCheck' }
  //   ],
  //   faq: [
  //     { id: 'faq-db1', question: 'Will you host the Discord bot 24/7 for me?', answer: 'Yes! Our Pro and Enterprise packages include dedicated 24/7 cloud VPS hosting with 99.9% uptime guaranteed.' },
  //     { id: 'faq-db2', question: 'Can the bot integrate with my website or database?', answer: 'Absolutely! We connect Discord bots directly to REST APIs, Firebase, PostgreSQL, Stripe, or Web3 wallets.' },
  //     { id: 'faq-db3', question: 'Do you provide full source code?', answer: 'Yes, 100% full GitHub source code ownership is transferred to you upon project signoff.' }
  //   ],
  //   mood: {
  //     primaryGlow: '#5865F2',
  //     secondaryGlow: '#a855f7',
  //     particleGlyphs: ['🤖', '⚡', '💬', '👑', '✦'],
  //     gridStyle: 'cyber'
  //   }
  // },
  {
    id: 's18',
    slug: 'ai-saas',
    title: 'AI SaaS Product & Web App',
    description: 'Full-stack generative AI web applications, custom Gemini API pipelines, user authentication, subscription billing, and responsive dashboards.',
    category: 'AI & Full-Stack',
    gradient: 'aurora',
    iconName: 'Sparkles',
    popular: true,
    badge: 'SERVICE // AI SAAS',
    priceRange: '$1,800 - $9,500',
    heroCopy: 'Build high-converting generative AI platforms powered by Google Gemini API, custom prompt pipelines, Stripe billing, and ultra-fast WebGL dashboards.',
    briefParagraphs: [
      'Turn your AI vision into a profitable SaaS business. We design and develop full-stack Web applications equipped with modern AI intelligence.',
      'Includes user auth (Firebase/OAuth), serverless API routing, Stripe subscriptions, token management, dynamic data visualizers, and responsive dark/light UI themes.'
    ],
    process: [
      { number: '01', title: 'AI Model & Blueprint', description: 'Mapping prompt engineering logic, model parameters, API routes, and database schema.', iconName: 'Compass' },
      { number: '02', title: 'Full-Stack Build', description: 'Constructing React, TypeScript, Tailwind, and Node.js backend services with Gemini integration.', iconName: 'Code' },
      { number: '03', title: 'Billing & User Auth', description: 'Integrating Stripe subscription tiers, usage limits, Firebase authentication, and email alerts.', iconName: 'ShieldCheck' },
      { number: '04', title: 'Production Launch', description: 'Deploying to Cloud Run / Vercel with CDN caching, Lighthouse performance tuning, and SSL.', iconName: 'Rocket' }
    ],
    faq: [
      { id: 'faq-as1', question: 'Which AI models are integrated into the SaaS?', answer: 'We integrate Google Gemini models, custom multimodal pipelines, image synthesis APIs, and text processing models.' },
      { id: 'faq-as2', question: 'Can users subscribe with monthly credit card payments?', answer: 'Yes! We embed full Stripe Checkout and Customer Portal integration with automated tier upgrades.' },
      { id: 'faq-as3', question: 'Is the code scalable for thousands of concurrent users?', answer: 'Yes! We build serverless architectures with connection pooling and edge CDN distribution for effortless scaling.' }
    ],
    mood: {
      primaryGlow: '#ec4899',
      secondaryGlow: '#06b6d4',
      particleGlyphs: ['✨', '🧠', '⚡', '📊', '✦'],
      gridStyle: 'blueprint'
    }
  },
  {
    id: 's19',
    slug: 'ai-voice-agent',
    title: 'AI Voice Agent & Multilingual Bot',
    description: 'Real-time WebRTC AI voice agents, speech recognition & synthesis in Urdu, Hindi, English, Spanish, and 40+ languages with automated conversation flows.',
    category: 'AI & Voice',
    gradient: 'gold',
    iconName: 'Mic',
    popular: true,
    badge: 'SERVICE // VOICE AI',
    priceRange: '$650 - $3,800',
    heroCopy: 'Engage global users with real-time AI voice assistants that listen, comprehend, and speak naturally in Urdu, Hindi, English, Spanish, Arabic, and more.',
    briefParagraphs: [
      'Break language barriers with cutting-edge conversational voice AI. Our voice bots listen through SpeechRecognition and respond with human-like vocal cadence.',
      'Perfect for customer support, website voice assistants, automated phone booking, interactive storytelling, and multilingual brand concierge agents.'
    ],
    process: [
      { number: '01', title: 'Voice Knowledge Base', description: 'Structuring domain knowledge, FAQ vectors, custom response scripts, and language triggers.', iconName: 'Compass' },
      { number: '02', title: 'Speech Engine Integration', description: 'Configuring WebRTC / Web Speech API recognition and neural TTS voices across target languages.', iconName: 'Code' },
      { number: '03', title: 'Interactive Widget Build', description: 'Crafting responsive voice UI modals, audio visualizer waves, and text fallback chat interfaces.', iconName: 'Zap' },
      { number: '04', title: 'Deployment & SLA', description: 'Testing microphone input accuracy across mobile and desktop browsers, plus hosting setup.', iconName: 'Rocket' }
    ],
    faq: [
      { id: 'faq-va1', question: 'Does the voice bot support Urdu and Hindi?', answer: 'Yes! Our voice bots support native Urdu (ur-PK), Hindi (hi-IN), English (en-US), Spanish (es-ES), French, German, Arabic, Japanese, and 40+ languages!' },
      { id: 'faq-va2', question: 'Can the voice agent answer questions about my specific prices?', answer: 'Yes! We train the bot on your exact rate cards, studio services, custom packages, and booking links.' },
      { id: 'faq-va3', question: 'Does it work on mobile browsers?', answer: 'Yes! Optimized for Chrome, Safari, Edge, and mobile WebViews with low-latency audio playback.' }
    ],
    mood: {
      primaryGlow: '#f59e0b',
      secondaryGlow: '#10b981',
      particleGlyphs: ['🎙️', '🌐', '🔊', '✦', '⚡'],
      gridStyle: 'cyber'
    }
  },
  // {
  //   id: 's20',
  //   slug: 'game-dev',
  //   title: 'Android & Unreal Game Development',
  //   description: 'High-performance 3D & 2D game development for Android Play Store and PC/Steam using Unreal Engine 5 & Unity. Physics, multiplayer netcode, and UI kits.',
  //   category: 'Gaming & 3D',
  //   gradient: 'aurora',
  //   iconName: 'Gamepad2',
  //   popular: true,
  //   badge: 'SERVICE // GAME DEV',
  //   priceRange: '$2,500 - $14,500',
  //   heroCopy: 'Turn game concepts into high-octane 3D & 2D Android Play Store releases and Steam PC titles powered by Unreal Engine 5, Unity, custom shaders, and multiplayer netcode.',
  //   briefParagraphs: [
  //     'Game development demands elite engineering, stunning visual shaders, optimized 60fps mobile performance, and engaging gameplay loops.',
  //     'We handle complete game creation: GDD design, 3D character rigging, physics programming, level design, mobile controls optimization, Google Play Games integration, and Steam store publishing.'
  //   ],
  //   process: [
  //     { number: '01', title: 'GDD & Prototype', description: 'Game Design Document creation, core mechanic whiteboxing, control scheme, and target framerate spec.', iconName: 'Compass' },
  //     { number: '02', title: 'Engine & Art Pipeline', description: 'Unreal Engine / Unity scene assembly, custom HLSL/PBR shaders, lighting, and low-poly mobile optimization.', iconName: 'Code' },
  //     { number: '03', title: 'Physics & Netcode', description: 'Programming character movement, ragdoll physics, AI enemy behavior, and multiplayer socket connections.', iconName: 'Zap' },
  //     { number: '04', title: 'Store Submission', description: 'Android APK / AAB compilation, Google Play Store listing, Steamworks setup, and post-launch patching.', iconName: 'Rocket' }
  //   ],
  //   faq: [
  //     { id: 'faq-gd1', question: 'Do you publish games on Google Play Store and Steam?', answer: 'Yes! We handle full APK/AAB builds, Google Play Console setup, age rating certification, and Steamworks store page submission.' },
  //     { id: 'faq-gd2', question: 'How much does Android or Unreal game development cost?', answer: '2D mobile prototypes start at $2,500, 3D Unreal Engine games start at $6,500, and full multiplayer game ecosystems are $14,500+.' },
  //     { id: 'faq-gd3', question: 'Will the game run smoothly on budget Android phones?', answer: 'Yes! We perform strict LOD (Level of Detail) optimization, texture compression, and draw call batching for stable 60fps.' }
  //   ],
  //   mood: {
  //     primaryGlow: '#10b981',
  //     secondaryGlow: '#ec4899',
  //     particleGlyphs: ['🎮', '⚡', '🕹️', '🏆', '✦'],
  //     gridStyle: 'cyber'
  //   }
  // }
];

export const POLAROID_CARDS = [
  {
    id: 'pol-1',
    title: 'Kitsune Cyber VTuber',
    meta: 'VRM / BLENDER 4.2',
    rotation: -5,
    tag: 'VRM READY',
    gradient: 'from-purple-600 via-pink-600 to-indigo-900',
    icon: '🦊',
    desc: 'Full body tracking ready with 52 Apple ARKit blendshapes.'
  },
  {
    id: 'pol-2',
    title: 'Mecha Anthro Panther',
    meta: 'UNITY PBR / 4K',
    rotation: 4,
    tag: 'RIGGED',
    gradient: 'from-violet-800 via-purple-900 to-black',
    icon: '🐆',
    desc: 'Metallic rim lighting with particle tail emission loops.'
  },
  {
    id: 'pol-3',
    title: 'Aetherial Celestial Dragon',
    meta: 'UNREAL ENGINE 5',
    rotation: -3,
    tag: 'MYTHIC',
    gradient: 'from-amber-500 via-purple-800 to-slate-900',
    icon: '🐉',
    desc: 'Subsurface scattering skin shaders with dynamic wings.'
  },
  {
    id: 'pol-4',
    title: 'Neo-Tokyo Anime Idol',
    meta: 'CEL SHADED / GLTF',
    rotation: 6,
    tag: 'LIMITED',
    gradient: 'from-pink-500 via-purple-600 to-indigo-950',
    icon: '✨',
    desc: 'Hand-drawn outline shaders with reactive audio glow.'
  },
  {
    id: 'pol-5',
    title: 'Cyberpunk Wolf Operative',
    meta: 'MIXAMO & FBX',
    rotation: -2,
    tag: 'TACTICAL',
    gradient: 'from-emerald-600 via-teal-900 to-purple-950',
    icon: '🐺',
    desc: 'Modular tactical armor attachments and glowing visor.'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Aura Valkyrie Avatar',
    category: 'Avatar PFP',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
    rarity: 'MYTHIC',
    tags: ['3D PFP', 'Cel-Shaded', 'VRM'],
    likes: 342,
    price: '$240',
    format: '4K PNG / BLENDER',
    description: 'High-poly celestial avatar with custom particle aura halo.'
  },
  {
    id: 'g2',
    title: 'Cyber Wolf V-Tubing Rig',
    category: 'Furry Overlay',
    imageUrl: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=600&q=80',
    rarity: 'LEGENDARY',
    tags: ['Rigged', 'PhysBone', 'Twitch'],
    likes: 512,
    price: '$450',
    format: 'VRM / UNITY PACKAGE',
    description: 'Full body VRM avatar with tail physics & togglable jacket.'
  },
  {
    id: 'g3',
    title: 'Nebula Stream Overlays HUD',
    category: 'Twitch HUD',
    imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80',
    rarity: 'EPIC',
    tags: ['OBS Studio', 'Stinger', 'Alerts'],
    likes: 289,
    price: '$120',
    format: 'WEBM / OBS PACKAGE',
    description: 'Complete purple nebula Twitch broadcast suite with 10 scene stingers.'
  },
  {
    id: 'g4',
    title: 'Holobyte Soundboard Dock',
    category: 'Stream Gear',
    imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80',
    rarity: 'RARE',
    tags: ['Audio Widget', '3D UI', 'StreamDeck'],
    likes: 198,
    price: '$85',
    format: 'HTML/CSS/JS WEBP',
    description: 'Interactive 3D stream control dock with custom sound feedback.'
  },
  {
    id: 'g5',
    title: 'Giga-Chibi Cyber Neko',
    category: 'Cyber Avatar',
    imageUrl: 'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=600&q=80',
    rarity: 'MYTHIC',
    tags: ['Emotes', 'Animated 3D', 'Chibi'],
    likes: 620,
    price: '$310',
    format: 'FBX / GIF SET',
    description: 'Hyper-cute 3D neko avatar featuring 12 animated twitch emote loops.'
  },
  {
    id: 'g6',
    title: 'Astral Portal VJ Environment',
    category: 'Avatar PFP',
    imageUrl: 'https://images.unsplash.com/photo-1507499739999-097706ad8914?auto=format&fit=crop&w=600&q=80',
    rarity: 'LEGENDARY',
    tags: ['Unreal 5', 'Environment', 'Loop'],
    likes: 415,
    price: '$390',
    format: 'MP4 / 4K LOOP',
    description: 'Seamless 60fps cosmic portal loop for live stream backgrounds.'
  }
];

export const PORTFOLIO_SPOTLIGHT = [
  {
    id: 'spot-1',
    title: 'NEO-TOKYO CYBER CITYSCAPE',
    category: 'ENVIRONMENT ARCHITECTURE',
    year: '2026',
    desc: 'A full 3D interactive urban sprawl rendered in Unreal Engine 5 with real-time raytraced volumetric fog and emissive neon signage.',
    stats: '14.2M Vertices • 8K Textures',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'spot-2',
    title: 'KITSUNE AURA VTUBER RIG',
    category: 'CHARACTER RIGGING',
    year: '2026',
    desc: 'Custom nine-tailed VRM avatar designed for pro Twitch streamers, featuring dynamic physbones, tail physics, and ARKit facial tracking.',
    stats: '52ARKit Morphs • 120 FPS',
    image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'spot-3',
    title: 'COSMIC DISCORD SERVER IDENTITY',
    category: 'BRAND SYSTEM',
    year: '2026',
    desc: 'Comprehensive visual presence for a 100k+ member gaming community including animated server icons, role badges, and banner art.',
    stats: '24 Animated Assets • Vector + 3D',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'spot-4',
    title: 'ASTRONOMICAL HUD OBS OVERLAY',
    category: 'BROADCAST MOTION',
    year: '2026',
    desc: 'Futuristic glass transparent stream overlays with reactive sound wave visualizers, stinger transitions, and animated alert popups.',
    stats: 'Transparent WEBM • 60 FPS',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'spot-5',
    title: 'INDIE MECHA CHAMPION PROPS',
    category: 'GAME ASSET KIT',
    year: '2026',
    desc: 'Modular sci-fi weapons and mech armor suits ready for Unity and Unreal Engine, optimized for mobile and desktop framerates.',
    stats: 'PBR Maps • Low-Poly Mesh',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80'
  }
];

/* introduced by prompt ten */
export const SHOP_ITEMS: ShopItem[] = [
  {
    id: 'prod-1',
    title: 'Cybernetic Aura PFP & 3D Bust',
    category: '3D PFPs & Avatars',
    price: 180,
    rating: 4.98,
    reviewsCount: 156,
    imageUrl: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=600&q=80',
    featured: true,
    ribbon: 'FEATURED',
    tags: ['VRM', 'OBJ', 'FBX', '4K Textures'],
    specs: ['4K PBR Texture Maps', '52 ARKit Blendshapes', '100% Commercial IP Rights']
  },
  {
    id: 'prod-2',
    title: 'Valkyrie Stream HUD & Overlay Package',
    category: 'Stream Overlays',
    price: 120,
    rating: 4.95,
    reviewsCount: 142,
    imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80',
    featured: true,
    ribbon: 'POPULAR',
    tags: ['OBS', 'Streamlabs', '60fps WEBM'],
    specs: ['12 Stinger Scene Transitions', 'Chat Box Widget Suite', 'Custom Sound FX Pack']
  },
  {
    id: 'prod-3',
    title: 'Aura Crown 3D Accessory Rig',
    category: 'VTuber Rigs',
    price: 240,
    rating: 5.0,
    reviewsCount: 89,
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
    featured: true,
    ribbon: 'HOT DROP',
    tags: ['VRM', 'Unity Package', 'PhysBones'],
    specs: ['Dynamic Gold Halo Shaders', 'Head Tracking Synced', 'Zero Delay Mesh Rig']
  },
  {
    id: 'prod-4',
    title: 'Metallic Gold Torus Logo Reveal',
    category: 'Motion Graphics',
    price: 95,
    rating: 4.89,
    reviewsCount: 64,
    imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=600&q=80',
    tags: ['After Effects', '4K Render', 'Alpha Channel'],
    specs: ['Drag & Drop Logo Slot', '60fps Loop Motion', 'Sound Design Included']
  },
  {
    id: 'prod-5',
    title: 'Holographic Stinger Transition Pack',
    category: 'Stream Overlays',
    price: 65,
    rating: 4.92,
    reviewsCount: 110,
    imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
    tags: ['WEBM', 'MOV', 'Twitch Ready'],
    specs: ['8 Cyber Wipe Variations', 'Custom Audio Whooshes', '1-Click OBS Import']
  },
  {
    id: 'prod-6',
    title: 'Cyberpunk Neon Street Overlay Kit',
    category: 'Stream Overlays',
    price: 150,
    rating: 4.96,
    reviewsCount: 128,
    imageUrl: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=600&q=80',
    tags: ['OBS Studio', 'Streamlabs', 'Animated'],
    specs: ['3 Screen Scenes (Start/BRB/End)', 'Webcam HUD Frame', 'Animated Chat Overlay']
  },
  {
    id: 'prod-7',
    title: 'Neon Valkyrie 3D Avatar',
    category: '3D PFPs & Avatars',
    price: 210,
    rating: 4.97,
    reviewsCount: 75,
    imageUrl: 'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=600&q=80',
    tags: ['VRChat', 'VRM', 'FBX'],
    specs: ['Full Body Tracking Mesh', 'Emissive Shader Passes', 'Custom Expression Menu']
  },
  {
    id: 'prod-8',
    title: 'Quantum HUD Overlay Pack',
    category: 'Stream Overlays',
    price: 130,
    rating: 4.88,
    reviewsCount: 92,
    imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80',
    tags: ['Sci-Fi', 'Twitch', '4K WEBM'],
    specs: ['Reactive Audio Waves', 'Dynamic Event Tickers', 'Custom Alert Popup Stack']
  },
  {
    id: 'prod-9',
    title: 'Furry Avatar Commission Slot',
    category: '3D PFPs & Avatars',
    price: 200,
    rating: 5.0,
    reviewsCount: 210,
    imageUrl: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=600&q=80',
    tags: ['Fursona', 'VRM', 'Ref Sheet'],
    specs: ['Multi-View Ref Sheet', 'Custom Species Rigging', '5 Color Swatch Palette']
  },
  {
    id: 'prod-10',
    title: 'Comic Cover Template Pack',
    category: 'Brand Kits',
    price: 85,
    rating: 4.87,
    reviewsCount: 53,
    imageUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80',
    tags: ['PSD', 'Vector', '300 DPI'],
    specs: ['10 Action Title Logos', 'Half-Tone Shader Layers', 'Print & Digital Exports']
  },
  {
    id: 'prod-11',
    title: 'Indie Book Cover Kit',
    category: 'Brand Kits',
    price: 75,
    rating: 4.90,
    reviewsCount: 41,
    imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
    tags: ['InDesign', 'PSD', 'KDP Wrap'],
    specs: ['Kindle & Print Jacket', 'Custom Chapter Drops', 'Reflowable EPUB Guide']
  },
  {
    id: 'prod-12',
    title: 'Pixel Asset Starter Pack',
    category: 'Brand Kits',
    price: 60,
    rating: 4.94,
    reviewsCount: 118,
    imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80',
    tags: ['PNG', 'Sprite Sheet', 'Unity'],
    specs: ['128 Pixel Sprites', '6 Anim Walk Cycles', 'Tilemap Atlas Included']
  }
];

/* introduced by prompt ten */
export const KIT_ITEMS: KitItem[] = [
  {
    id: 'kit-1',
    title: 'Cyberpunk PFP Avatar',
    category: '3D Avatars',
    price: 19,
    popular: true,
    color: '#a855f7',
    iconName: 'User',
    specs: ['VRM & FBX', 'ARKit Tracking'],
    description: 'Neon cyberpunk avatar head sculpt ready for stream overlays.'
  },
  {
    id: 'kit-2',
    title: 'Neon Stream Overlay Pack',
    category: 'Stream Overlays',
    price: 39,
    popular: true,
    color: '#06b6d4',
    iconName: 'Tv',
    specs: ['1080p WEBM', 'OBS 1-Click'],
    description: 'Glowing stream overlay frame with webcam HUD.'
  },
  {
    id: 'kit-3',
    title: 'Animated Emote Pack 10x',
    category: 'Emotes & SFX',
    price: 25,
    color: '#ec4899',
    iconName: 'Smile',
    specs: ['10 Animated GIFs', 'Twitch Ready'],
    description: 'Ten expressive animated emotes for Twitch and Discord.'
  },
  {
    id: 'kit-4',
    title: 'Holographic Stinger Transition',
    category: 'Stream Overlays',
    price: 29,
    color: '#3b82f6',
    iconName: 'Zap',
    specs: ['60fps WEBM', 'Audio Wipe'],
    description: 'Futuristic holographic stinger wipe with sound effect.'
  },
  {
    id: 'kit-5',
    title: 'Furry Emote Mini Pack',
    category: 'Emotes & SFX',
    price: 35,
    color: '#f43f5e',
    iconName: 'Sparkles',
    specs: ['5 Chibi Emotes', 'Transparent PNG'],
    description: 'Adorable furry chibi stickers for stream chat.'
  },
  {
    id: 'kit-6',
    title: 'Lo-Fi Soundboard Kit',
    category: 'Audio Packs',
    price: 55,
    color: '#f59e0b',
    iconName: 'Disc',
    specs: ['50 Audio WAVs', '100% Royalty Free'],
    description: 'Chill lofi soundscape loops and alert clicks.'
  },
  {
    id: 'kit-7',
    title: 'Full Streamer Alert Widget Set',
    category: 'Stream Overlays',
    price: 45,
    color: '#10b981',
    iconName: 'Bell',
    specs: ['Streamlabs CSS', '6 Alert Styles'],
    description: 'Animated popup widgets for subs, raids, and donations.'
  },
  {
    id: 'kit-8',
    title: 'Fantasy Dragon Stage 3D Asset',
    category: '3D Avatars',
    price: 69,
    color: '#8b5cf6',
    iconName: 'Box',
    specs: ['Blender 4.2 File', 'Unreal Engine 5'],
    description: 'Epic dragon stage environment prop for VTuber broadcasts.'
  }
];


export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    author: 'ValkyrieStreams',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    role: 'Twitch Partner (450k Follows)',
    roleBadge: 'VIP',
    gradientUsername: 'aura-gradient-nebula',
    timestamp: 'Today at 3:14 AM',
    content: 'Aura Artistry completely transformed my stream branding! The VRM model physics and responsive 3D overlay suite blew my chat away. My sub count literally doubled in two weeks! 🔥',
    stars: 5,
    karma: 428,
    upvoted: true,
    reactions: [
      { emoji: '🔥', count: 32, active: true },
      { emoji: '💜', count: 54, active: true },
      { emoji: '🚀', count: 19 }
    ]
  },
  {
    id: 't2',
    author: 'AetherGameStudio',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    role: 'Lead Art Director',
    roleBadge: 'ART DIRECTOR',
    gradientUsername: 'aura-gradient-aurora',
    timestamp: 'Yesterday at 8:42 PM',
    content: 'We commissioned 16 custom 3D environment props and mascot animations for our indie title launch. Delivered 3 days ahead of schedule with immaculate PBR textures. 10/10 studio team.',
    stars: 5,
    karma: 312,
    reactions: [
      { emoji: '👑', count: 28 },
      { emoji: '⚡', count: 41, active: true },
      { emoji: '✨', count: 22 }
    ]
  },
  {
    id: 't3',
    author: 'CyberKitsune_VT',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80',
    role: 'Discord Community Mod',
    roleBadge: 'MOD',
    gradientUsername: 'aura-gradient-sunset',
    timestamp: '3 days ago',
    content: 'The custom furry VTuber avatar and motion comic reader they designed for our Discord community is pure art magic. The Three.js interactive configurator experience is unmatched anywhere else.',
    stars: 5,
    karma: 589,
    reactions: [
      { emoji: '🦊', count: 67, active: true },
      { emoji: '💖', count: 83 }
    ]
  }
];

export const COMIC_PANELS = [
  {
    panelNumber: 1,
    title: 'Chapter I: The Spark in Deep Void',
    caption: 'In the silent expanse of #050008, a single cosmic particle awakened—igniting the first aura orbit ring.',
    image: 'https://images.unsplash.com/photo-1507499739999-097706ad8914?auto=format&fit=crop&w=600&q=80'
  },
  {
    panelNumber: 2,
    title: 'Chapter II: Forging Digital Dimensions',
    caption: 'Master artists fused raw 3D polygon lattices with vibrant cel-shaded light, weaving living avatars.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80'
  },
  {
    panelNumber: 3,
    title: 'Chapter III: The Creator Ascension',
    caption: 'Equipped with celestial overlays and VRM avatars, creators across Discord & Twitch claimed their digital thrones.',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80'
  }
];

export const MILESTONES: MilestoneItem[] = [
  {
    year: '2018',
    badge: 'GENESIS',
    title: 'The First Pixel Was Placed',
    description: 'Two self-taught 3D artists started experimenting with Blender in a shared apartment. No clients, no revenue — just pure obsession with digital craft and late-night rendering sessions.',
    iconName: 'spark'
  },
  {
    year: '2019',
    badge: 'FIRST CLIENT',
    title: 'First Paid Commission Landed',
    description: 'A small Twitch streamer commissioned a custom overlay package for $50. That single project proved people would pay for quality digital art. The seed was planted.',
    iconName: 'rocket'
  },
  {
    year: '2020',
    badge: 'PANDEMIC PIVOT',
    title: 'VTuber Explosion & Remote Studio',
    description: 'The world went online. VTuber demand skyrocketed overnight. We built our first Live2D rig, learned PhysBone dynamics, and onboarded 3 remote artists across 2 time zones.',
    iconName: 'globe'
  },
  {
    year: '2021',
    badge: 'WEB3 ERA',
    title: 'NFT Collections & WebGL Experiments',
    description: 'Launched our first 10K generative NFT collection. Built experimental Three.js showrooms. Hired our first shader engineer. The team grew to 12 specialized creatives.',
    iconName: 'chip'
  },
  {
    year: '2022',
    badge: 'STUDIO FORMED',
    title: 'Aura Artistry Officially Founded',
    description: 'Registered the studio. Built the brand identity. Launched the Discord community. Crossed 200 delivered projects. Moved from freelancers to a structured creative syndicate.',
    iconName: 'rocket'
  },
  {
    year: '2023',
    badge: 'SCALE UP',
    title: '2500 Projects & Industry Recognition',
    description: 'Crossed 2500 delivered projects. Won our first industry design award. Expanded into AI-assisted workflows. Team grew to 30+ artists, developers, and brand strategists.',
    iconName: 'brain'
  },
  {
    year: '2024',
    badge: 'GLOBAL REACH',
    title: '8000+ Projects Across 30 Countries',
    description: 'Hit 8000+ projects delivered. Clients from 30+ countries. Launched AI voice agent division. Built custom Unreal Engine game UI packages for indie studios worldwide.',
    iconName: 'globe'
  },
  {
    year: '2025',
    badge: 'AI INTEGRATION',
    title: 'AI-Powered Creative Pipeline',
    description: 'Integrated Gemini API pipelines into our SaaS products. Launched multilingual AI voice agents. Crossed 1200+ projects. Team expanded to 45+ senior specialists globally.',
    iconName: 'brain'
  },
  {
    year: '2026',
    badge: 'NOW',
    title: 'The Future Is Being Built Right Now',
    description: 'Currently accepting new commissions. Building next-gen WebGPU experiences. Expanding into Android game development. The best chapters of Aura Artistry are still unwritten.',
    iconName: 'spark'
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 't1',
    name: 'Aria Voss',
    role: 'Founder & Creative Director',
    roleBadge: 'FOUNDER',
    roleTagColor: 'gold',
    avatarId: 0,
    bio: 'Visionary behind Aura Artistry. 8 years of 3D direction experience. Believes every pixel should earn its place on the screen.',
    // discordUsername: 'aria.vose',
    // discordProfileUrl: 'https://discord.com/users/751613643136827512'
  },
  {
    id: 't2',
    name: 'Luna Park',
    role: 'Lead Generation & Sales Strategist',
    roleBadge: 'SALES LEAD',
    roleTagColor: 'violet',
    avatarId: 8,
    bio: 'Expert in finding quality leads, boosting sales, and turning prospects into loyal customers.',
    // discordUsername: 'lunapark_07',
    // discordProfileUrl: 'https://discord.com/users/1169348975942434848'
  },
  {
    id: 't3',
    name: 'Zara Chen',
    role: 'Senior Web Developer',
    roleBadge: 'DEV LEAD',
    roleTagColor: 'cyan',
    avatarId: 4,
    bio: 'Full-stack engineer building 60fps WebGL experiences. React, Three.js, WebGPU — if it runs in a browser, she makes it fly.',
    // discordUsername: 'aria_voss',
    // discordProfileUrl: 'https://discord.com/users/YOUR_ID_3'
  },
  {
    id: 't4',
    name: 'Riku Tanaka',
    role: 'Brand & UI Designer',
    roleBadge: 'DESIGN',
    roleTagColor: 'pink',
    avatarId: 11,
    bio: 'Crafts visual identities that stick. From mascot logos to complete brand systems — every color, font, and layout is intentional.',
    // discordUsername: 'aria_voss',
    // discordProfileUrl: 'https://discord.com/users/YOUR_ID_4'
  },
  {
    id: 't5',
    name: 'Nova Reyes',
    role: 'Marketing & Growth Lead',
    roleBadge: 'GROWTH',
    roleTagColor: 'gold',
    avatarId: 5,
    bio: 'Turns great work into great reach. SEO, social strategy, and conversion funnels that bring the right clients to the right projects.',
    discordUsername: 'aria_voss',
    discordProfileUrl: 'https://discord.com/users/YOUR_ID_5'
  },
  {
    id: 't6',
    name: 'Finn Okafor',
    role: 'Motion & VFX Director',
    roleBadge: 'MOTION',
    roleTagColor: 'violet',
    avatarId: 13,
    bio: 'Cinematic motion graphics and particle VFX specialist. After Effects, Cinema 4D, and Unreal Engine Sequencer — frames that move people.',
    // discordUsername: 'aria_voss',
    // discordProfileUrl: 'https://discord.com/users/YOUR_ID_6'
  },
  {
    id: 't7',
    name: 'Kaelen Drave',
    role: 'VTuber Rigging Specialist',
    roleBadge: 'RIGGER',
    roleTagColor: 'pink',
    avatarId: 1,
    bio: 'Live2D and 3D VRChat rigging expert. 52 ARKit blendshapes, PhysBone dynamics, and facial tracking that feels alive.',
    // discordUsername: 'aria_voss',
    // discordProfileUrl: 'https://discord.com/users/YOUR_ID_7'
  },
  {
    id: 't8',
    name: 'Dev Sharma',
    role: 'AI & Backend Engineer',
    roleBadge: 'AI ENG',
    roleTagColor: 'cyan',
    avatarId: 10,
    bio: 'Builds AI voice agents, Discord bots, and SaaS backends. Gemini API, WebRTC, and cloud infrastructure that scales without breaking.',
    // discordUsername: 'aria_voss',
    // discordProfileUrl: 'https://discord.com/users/YOUR_ID_8'
  }
];

export const DISCORD_VALUES: DiscordValueItem[] = [
  {
    id: 'val-1',
    title: 'Craft Over Shortcuts',
    content: 'We craft every 3D polygon vertex and shader pass manually. No stock templates or low-effort AI placeholders. Pure digital art precision.',
    emoji: '⚔️',
    reactionsCount: 142,
    karma: 890
  },
  {
    id: 'val-2',
    title: 'Full Commercial IP Rights',
    content: 'When you commission or purchase an Aura asset, 100% of the commercial rights belong to you. No hidden royalties, no DRM locks.',
    emoji: '📜',
    reactionsCount: 219,
    karma: 1240
  },
  {
    id: 'val-3',
    title: '60 FPS Performance Guarantee',
    content: 'Every overlay, avatar model, and web canvas is rigorously benchmarked for zero dropped frames under peak broadcast loads.',
    emoji: '⚡',
    reactionsCount: 184,
    karma: 950
  },
  {
    id: 'val-4',
    title: 'Community-Driven Roadmap',
    content: 'Our Discord guild directly votes on upcoming asset drops, shader features, and open-source tools every month.',
    emoji: '🌌',
    reactionsCount: 312,
    karma: 1560
  }
];

export const AWARDS: AwardItem[] = [
  {
    id: 'aw-1',
    title: 'Best 3D Web Experience',
    year: '2024',
    iconName: 'Trophy',
    category: 'Creative Web Awards'
  },
  {
    id: 'aw-2',
    title: 'Top Rated Creator Studio',
    year: '2024',
    iconName: 'Star',
    category: 'Streamer Choice Excellence'
  },
  {
    id: 'aw-3',
    title: 'Innovation in WebGL Graphics',
    year: '2025',
    iconName: 'Zap',
    category: 'Digital Art Guild'
  },
  {
    id: 'aw-4',
    title: 'Community First Studio',
    year: '2025',
    iconName: 'Award',
    category: 'Discord Creator Summit'
  }
];

export const TOOLS_MARQUEE: ToolItem[] = [
  { name: 'Blender 4.2', category: '3D Modeling', categoryColor: 'border-amber-500/30 text-amber-300 bg-amber-500/10' },
  { name: 'Unreal Engine 5.4', category: 'Real-Time Render', categoryColor: 'border-sky-500/30 text-sky-300 bg-sky-500/10' },
  { name: 'Houdini FX', category: 'Procedural VFX', categoryColor: 'border-orange-500/30 text-orange-300 bg-orange-500/10' },
  { name: 'Substance 3D', category: 'Texturing', categoryColor: 'border-purple-500/30 text-purple-300 bg-purple-500/10' },
  { name: 'Three.js & WebGL', category: 'Web Graphics', categoryColor: 'border-emerald-500/30 text-emerald-300 bg-emerald-500/10' },
  { name: 'GSAP Animation', category: 'Motion Logic', categoryColor: 'border-green-500/30 text-green-300 bg-green-500/10' },
  { name: 'After Effects', category: '2D/3D VFX', categoryColor: 'border-indigo-500/30 text-indigo-300 bg-indigo-500/10' },
  { name: 'OBS Studio', category: 'Live Broadcast', categoryColor: 'border-blue-500/30 text-blue-300 bg-blue-500/10' },
  { name: 'Figma Pro', category: 'UI/UX Layout', categoryColor: 'border-pink-500/30 text-pink-300 bg-pink-500/10' },
  { name: 'WebGPU Pipeline', category: 'Next-Gen Shaders', categoryColor: 'border-violet-500/30 text-violet-300 bg-violet-500/10' }
];

export const RATE_MENU: RateMenuItem[] = [
  { id: 'rm-1', label: 'Logo Design', category: 'Branding', price: 100, popularTag: true },
  { id: 'rm-2', label: 'Mascot Design', category: 'Branding', price: 80 },
  { id: 'rm-3', label: 'Banner Design', category: 'Branding', price: 30 },
  { id: 'rm-4', label: 'Thumbnail Design', category: 'Branding', price: 15 },
  { id: 'rm-5', label: 'Sub Badges', category: 'Stream', price: 10 },
  { id: 'rm-6', label: 'Static Emotes', category: 'Stream', price: 20, popularTag: true },
  { id: 'rm-7', label: 'Animated Emotes', category: 'Stream', price: 40 },
  { id: 'rm-8', label: 'OC Character 2D', category: 'Art', price: 150 },
  { id: 'rm-9', label: 'Book Cover', category: 'Books & Comics', price: 120 },
  { id: 'rm-10', label: 'Album Cover Art', category: 'Branding', price: 70 },
  { id: 'rm-11', label: 'Cartoon Art', category: 'Art', price: 90 },
  { id: 'rm-12', label: 'Intro & Outro Animation', category: 'Motion', price: 80 },
  { id: 'rm-13', label: 'Gameplay Edit', category: 'Motion', price: 50 },
  // { id: 'rm-14', label: 'Discord Services', category: 'Branding', price: 70 },
  { id: 'rm-15', label: 'NFT Design', category: 'Development', price: 300, rarityChip: 'Legendary' },
  { id: 'rm-16', label: 'Tattoo Design', category: 'Art', price: 80 },
  { id: 'rm-17', label: 'PFP', category: 'Branding', price: 80, popularTag: true },
  { id: 'rm-18', label: 'Header', category: 'Branding', price: 40 },
  { id: 'rm-19', label: 'Furry Art', category: 'Art', price: 150, popularTag: true },
  { id: 'rm-20', label: 'Manga Art', category: 'Books & Comics', price: 110 },
  { id: 'rm-21', label: 'Anime Art', category: 'Art', price: 99 },
  { id: 'rm-22', label: 'Website Design & Development', category: 'Development', price: 799, rarityChip: 'Legendary' },
  { id: 'rm-23', label: 'Mobile App Design & Development', category: 'Development', price: 2000, rarityChip: 'Epic' },
  { id: 'rm-24', label: 'Billboard Design', category: 'Branding', price: 60 },
  { id: 'rm-25', label: 'Flyers & Posters', category: 'Branding', price: 50 },
  { id: 'rm-26', label: 'Stream Package Static', category: 'Stream', price: 150, popularTag: true },
  { id: 'rm-27', label: 'Stream Package Animated', category: 'Stream', price: 250 },
  { id: 'rm-28', label: 'Video Edit', category: 'Motion', price: 150 },
  { id: 'rm-29', label: 'Podcast Video', category: 'Motion', price: 120 },
  { id: 'rm-30', label: 'Comic Book Interior Page', category: 'Books & Comics', price: 140 },
  { id: 'rm-31', label: 'Custom Comic Cover', category: 'Books & Comics', price: 220 },
  { id: 'rm-32', label: 'E-Book & Indie Book Cover', category: 'Books & Comics', price: 130 },
  { id: 'rm-33', label: 'Indie Book Interior Spread', category: 'Books & Comics', price: 180 },
  { id: 'rm-34', label: 'Indie Game Character Sheet', category: 'Art', price: 200 },
  { id: 'rm-35', label: 'Indie Game Asset Pack', category: 'Development', price: 260 },
  { id: 'rm-36', label: 'VTuber Rig', category: 'Stream', price: 350 },
  { id: 'rm-37', label: '3D Avatar Bust', category: 'Art', price: 180 },
  { id: 'rm-38', label: 'Apparel Vector Mockup', category: 'Branding', price: 50 },
  // Add these at the end of RATE_MENU array:
{ id: 'rm-39', label: 'Android & Unreal Game Development', category: 'Development', price: 10000 },
{ id: 'rm-40', label: 'Game Design Document (GDD)', category: 'Development', price: 500 },
{ id: 'rm-41', label: 'AI Agent & Personal Assistant', category: 'Development', price: 1500, popularTag: true },
{ id: 'rm-42', label: 'Comic Book Cover (Marvel/DC Style)', category: 'Books & Comics', price: 220 },
{ id: 'rm-43', label: 'Comic Book (50 pages)', category: 'Books & Comics', price: 799 },
];

export const STREAM_BUNDLES: StreamBundle[] = [
  {
    id: 'sb-static',
    title: 'Static Stream Overlay Pack',
    price: 150,
    description: 'Clean high-contrast static HUD overlays, starting soon screens, offline banners, and talk show layouts.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'sb-animated',
    title: 'Animated Cyber Stream Suite',
    price: 250,
    description: '60fps WebGL particle stinger transitions, animated reactive alerts, webcam frames, and audio spectrum meters.',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'sb-fleet',
    title: 'Full Studio Fleet Bundle',
    price: 320,
    originalPrice: 350,
    saveBadge: 'SAVE $30',
    description: 'Complete broadcast arsenal: Animated stream package + 5 custom emotes + 5 sub badges + VTuber scene assets.',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80'
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Do I own the final files and intellectual property?',
    answer: 'Yes! You receive 100% full commercial IP rights for all custom commissions, 3D models, avatars, and stream overlays. No hidden royalties or DRM restrictions.'
  },
  {
    id: 'faq-2',
    question: 'How many revisions are included with my order?',
    answer: 'Every standard rate includes at least 2 complete revision rounds. Website packages and custom VTuber rigs include expanded revision cycles outlined in your brief.'
  },
  {
    id: 'faq-3',
    question: 'How fast will my project be delivered?',
    answer: 'Initial concepts and 3D preview drafts are delivered within 48 hours. Complete asset packages typically take 3 to 7 business days depending on complexity.'
  },
  {
    id: 'faq-4',
    question: 'Can I request a custom bundled quote?',
    answer: 'Absolutely! Use our interactive Quote Estimator widget above to mix categories, choose complexity, and select rush delivery to generate an instant baseline quote.'
  },
  {
    id: 'faq-5',
    question: 'How does payment and milestone delivery work?',
    answer: 'We issue transparent whole-dollar invoices via PayPal or Stripe. For projects over $200, we work on 50/50 milestone steps with watermarked WebGL preview links.'
  }
];

// Locations Config
export const STUDIO_LOCATIONS: StudioLocation[] = [
  
  {
    id: 'loc-us',
    country: 'UNITED STATES',
    address: '6303 Bright Bloom Ln, Spring, TX 77379',
    email: 'support.auraartistry@gmail.com',
    phone: 'N/A',
   mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d863.1889757402603!2d-95.51777673016355!3d30.072530600000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8647331dd4c4e0ff%3A0xc6450a61f4e77065!2s6303%20Bright%20Bloom%20Ln%2C%20Spring%2C%20TX%2077379%2C%20USA!5e0!3m2!1sen!2s!4v1786822018748!5m2!1sen!2s'
  }
];

// Commission Socials Config
export const COMMISSION_SOCIALS: SocialLink[] = [
  {
    id: 'soc-discord',
    name: 'Discord',
    url: 'https://discord.com/users/751613643136827512',
    iconName: 'discord',
    glowColor: 'rgba(88,101,242,0.4)',
    hoverColor: '#5865F2',
    ariaLabel: 'Join Discord Server'
  },
  // {
  //   id: 'soc-twitter',
  //   name: 'Twitter / X',
  //   url: 'https://twitter.com/auraartistry',
  //   iconName: 'twitter',
  //   glowColor: 'rgba(29,161,242,0.4)',
  //   hoverColor: '#1DA1F2',
  //   ariaLabel: 'Follow on Twitter'
  // },
  // {
  //   id: 'soc-instagram',
  //   name: 'Instagram',
  //   url: 'https://instagram.com/auraartistry',
  //   iconName: 'instagram',
  //   glowColor: 'rgba(225,48,108,0.4)',
  //   hoverColor: '#E1306C',
  //   ariaLabel: 'Follow on Instagram'
  // },
  // {
  //   id: 'soc-tiktok',
  //   name: 'TikTok',
  //   url: 'https://tiktok.com/@auraartistry',
  //   iconName: 'tiktok',
  //   glowColor: 'rgba(0,242,234,0.4)',
  //   hoverColor: '#00F2EA',
  //   ariaLabel: 'Follow on TikTok'
  // },
  // {
  //   id: 'soc-threads',
  //   name: 'Threads',
  //   url: 'https://threads.net/@auraartistry',
  //   iconName: 'threads',
  //   glowColor: 'rgba(255,255,255,0.25)',
  //   hoverColor: '#FFFFFF',
  //   ariaLabel: 'Follow on Threads'
  // },
  // {
  //   id: 'soc-facebook',
  //   name: 'Facebook',
  //   url: 'https://facebook.com/auraartistry',
  //   iconName: 'facebook',
  //   glowColor: 'rgba(24,119,242,0.4)',
  //   hoverColor: '#1877F2',
  //   ariaLabel: 'Follow on Facebook'
  // },
  // {
  //   id: 'soc-reddit',
  //   name: 'Reddit',
  //   url: 'https://reddit.com/r/auraartistry',
  //   iconName: 'reddit',
  //   glowColor: 'rgba(255,69,0,0.4)',
  //   hoverColor: '#FF4500',
  //   ariaLabel: 'Visit Subreddit'
  // },
  // {
  //   id: 'soc-artstation',
  //   name: 'ArtStation',
  //   url: 'https://artstation.com/auraartistry',
  //   iconName: 'artstation',
  //   glowColor: 'rgba(19,170,222,0.4)',
  //   hoverColor: '#13AADE',
  //   ariaLabel: 'View ArtStation Portfolio'
  // }
];


// Global Knowledge Base Engine Data
export const AURA_KB_ITEMS: KbItem[] = [
  {
    id: 'kb-emote-banner',
    keywords: ['emote', 'emotes', 'banner', 'channel banner', 'sub badge', 'badge', 'twitch emote', 'discord emote', 'emote price', 'emote cost'],
    answer: (rateMenu: RateMenuItem[]) => {
      const staticEmote = rateMenu.find(r => r.label.toLowerCase().includes('static emote'))?.price || 20;
      const animEmote = rateMenu.find(r => r.label.toLowerCase().includes('animated emote'))?.price || 40;
      const banner = rateMenu.find(r => r.label.toLowerCase().includes('channel banner'))?.price || 30;
      return `Our Emote & Banner Design service crafts expressive, high-impact emotes and channel banners built for Twitch and Discord.\n\n• Process: 01 Vibe & Concept ➔ 02 Expression Sketches ➔ 03 Vector & Color ➔ 04 Platform Export\n• Deliverables: Twitch 112/56/28px, Discord 256px, vector source, and animated GIF/APNG loops\n• Live Prices: Static Emotes starting at $${staticEmote} USD, Animated Emotes at $${animEmote} USD, Channel Banners at $${banner} USD!`;
    },
    linkChip: { label: 'View Emote Lab', type: 'services' }
  },
  {
    id: 'kb-tattoo-clothing',
    keywords: ['tattoo', 'ink', 'tattoo design', 'clothing', 'apparel', 'hoodie', 'tee', 'garment', 'stencil', 'tattoo cost', 'tattoo price'],
    answer: (rateMenu: RateMenuItem[]) => {
      const tattoo = rateMenu.find(r => r.label.toLowerCase().includes('custom tattoo'))?.price || 80;
      const apparel = rateMenu.find(r => r.label.toLowerCase().includes('apparel mockup'))?.price || 50;
      return `Our Tattoo & Clothing Design service bridges custom body art stencils with premium streetwear merchandise.\n\n• Process: 01 Story Consultation ➔ 02 Sketch & Symbolism ➔ 03 Line & Shade Craft ➔ 04 Stencil & Garment Kit\n• Deliverables: Print-ready stencil vector (100% scale), 3D body placement guide, 300DPI DTG clothing print files\n• Live Prices: Custom Tattoo Flash starting at $${tattoo} USD, Apparel Vector Mockups starting at $${apparel} USD!`;
    },
    linkChip: { label: 'View Ink Atelier', type: 'services' }
  },
  {
    id: 'kb-app-dev',
    keywords: ['app', 'app development', 'mobile app', 'flutter', 'react native', 'ios', 'android', 'app cost', 'app price', 'mobile'],
    answer: (rateMenu: RateMenuItem[]) => {
      const item = rateMenu.find(r => r.label.toLowerCase().includes('mobile app'));
      const price = item ? item.price : 2000;
      return `Our Mobile App Development service turns ideas into high-performance iOS and Android applications built with Flutter or React Native.\n\n• Process: 01 Consultation & Conceptualization ➔ 02 Design & UX ➔ 03 Development & 60fps Testing\n• Handover: 100% source code repository ownership & store submission\n• Live Price: Starting at $${price} USD!`;
    },
    linkChip: { label: 'View App Page', type: 'services' }
  },
  {
    id: 'kb-nft-dev',
    keywords: ['nft', 'nft development', 'mint lab', 'erc721', 'solana', 'metadata', '10k collection', 'trait', 'trait layer', 'crypto', 'nft price', 'nft cost'],
    answer: (rateMenu: RateMenuItem[]) => {
      const item = rateMenu.find(r => r.label.toLowerCase().includes('nft'));
      const price = item ? item.price : 300;
      return `Our NFT Development & Mint Lab crafts custom 3D artwork, trait layer hierarchies, and validated metadata JSON packages.\n\n• Process: 01 Concept & Lore ➔ 02 Trait System ➔ 03 Art Generation ➔ 04 Metadata & JSON ➔ 05 Mint Support\n• Deliverables: 3D base busts, 8 trait layers, validated ERC-721/Solana JSON schemas, IPFS pinning\n• Live Price: Generative NFT & 10k Collection design starting at $${price} USD!`;
    },
    linkChip: { label: 'View Mint Lab Page', type: 'services' }
  },
  {
    id: 'kb-stream-overlay-dev',
    keywords: ['stream overlay', 'overlay design', 'broadcast deck', 'obs overlay', 'twitch overlay', 'scene deck', 'stinger transition', 'alert box', 'overlay price', 'overlay cost'],
    answer: (rateMenu: RateMenuItem[]) => {
      const staticPrice = rateMenu.find(r => r.label.toLowerCase().includes('stream package static'))?.price || 150;
      const animPrice = rateMenu.find(r => r.label.toLowerCase().includes('stream package animated'))?.price || 250;
      return `Our Overlay & Stream Design service builds broadcast-grade 1080p/4K scene decks for Twitch, OBS, and Streamlabs.\n\n• Process: 01 Brand Audit ➔ 02 Kit Design ➔ 03 Animation Pass (60fps) ➔ 04 OBS Setup Guide\n• Deliverables: WEBM 60fps stingers, webcam HUD frames, chat boxes, alert stacks, and 1-click OBS import files\n• Live Prices: Static Overlay Packages starting at $${staticPrice} USD, Animated 60fps Broadcast Suites at $${animPrice} USD!`;
    },
    linkChip: { label: 'View Broadcast Deck Page', type: 'services' }
  },
  {
    id: 'kb-digital-marketing-dev',
    keywords: ['marketing', 'digital marketing', 'growth engine', 'social media', 'meta ads', 'tiktok ads', 'twitter growth', 'marketing price', 'marketing cost', 'discord services'],
    answer: (rateMenu: RateMenuItem[]) => {
      const discordPrice = rateMenu.find(r => r.label.toLowerCase().includes('discord services'))?.price || 70;
      return `Our Digital Marketing & Growth Engine delivers custom monthly social growth sprints and paid ad funnels across Meta, TikTok, X, and YouTube.\n\n• Process: 01 Audit & Goals ➔ 02 Strategy & Channels ➔ 03 Content Engine ➔ 04 Ads & Optimization ➔ 05 Report & Scale\n• Sprints: Twitter/X ($120/mo), Facebook ($150/mo), Instagram ($150/mo), Social Full Stack ($260/mo), Discord Services ($${discordPrice} USD)!`;
    },
    linkChip: { label: 'View Growth Engine Page', type: 'services' }
  },
  {
    id: 'kb-logo-mascot',
    keywords: ['logo', 'mascot', 'brand forge', 'logo price', 'mascot price', 'mascot cost', 'vtuber rig'],
    answer: (rateMenu: RateMenuItem[]) => {
      const logoItem = rateMenu.find(r => r.label.toLowerCase().includes('logo design'));
      const mascotItem = rateMenu.find(r => r.label.toLowerCase().includes('mascot design'));
      const logoPrice = logoItem ? logoItem.price : 100;
      const mascotPrice = mascotItem ? mascotItem.price : 80;
      return `Our Logo & Mascot Design service creates unique, memorable brand identities that build instant recognition.\n\n• Process: 01 Brand Research ➔ 02 Concept Sketching (3 directions) ➔ 03 Vector Crafting ➔ 04 Full Kit Delivery\n• Deliverables: Vector AI, SVG, high-res PNG, brand color sheet, and optional Live2D VTuber rigging\n• Live Prices: Logo Design at $${logoPrice} USD, Mascot Design at $${mascotPrice} USD, VTuber Rig add-on at $350 USD!`;
    },
    linkChip: { label: 'View Logo Page', type: 'services' }
  },
  {
    id: 'kb-furry',
    keywords: ['furry', 'fursona', 'ref sheet', 'furry art', 'furry price', 'furry cost', 'badge emote', 'species'],
    answer: (rateMenu: RateMenuItem[]) => {
      const furryArt = rateMenu.find(r => r.label.toLowerCase().includes('furry art'))?.price || 150;
      return `Our Furry Art service turns your fursona into unforgettable character designs, multi-view ref sheets, badges, and avatars.\n\n• Process: 01 Species & Soul ➔ 02 Sketch Concepts ➔ 03 Full Ref Sheet ➔ 04 Variants Kit\n• Deliverables: Orthographic front/side/back views, 5-color palette chips, expression portraits, VTuber layer separation\n• Live Prices: Furry Art starting at $${furryArt} USD (Bust $150, Full Body +$80, Chibi +$40)!`;
    },
    linkChip: { label: 'View Furry Realms', type: 'services' }
  },
  {
    id: 'kb-comics',
    keywords: ['comic', 'comics', 'comic book', 'manga', 'manga art', 'comic page', 'comic cover', 'comic price', 'comic cost'],
    answer: (rateMenu: RateMenuItem[]) => {
      const manga = rateMenu.find(r => r.label.toLowerCase().includes('manga art'))?.price || 110;
      const comicPage = rateMenu.find(r => r.label.toLowerCase().includes('comic book page'))?.price || 140;
      const comicCover = rateMenu.find(r => r.label.toLowerCase().includes('custom comic cover'))?.price || 220;
      return `Our Comic Books & Manga service turns your narrative into published cinematic issues and webtoon spreads.\n\n• Process: 01 Script & Storyboard ➔ 02 Panel Layout ➔ 03 Inks & Colors ➔ 04 Lettering & Export\n• Deliverables: Print PDF, digital CBR/CBZ files, vertical webtoon slices, custom dialogue bubbles and impact SFX\n• Live Prices: Manga Art at $${manga} USD, Comic Pages at $${comicPage} USD, Custom Comic Covers at $${comicCover} USD!`;
    },
    linkChip: { label: 'View Comic Forge', type: 'services' }
  },
  {
    id: 'kb-ebooks',
    keywords: ['ebook', 'e-book', 'book cover', 'indie book', 'typesetting', 'kdp', 'epub', 'book price', 'book cost', 'interior'],
    answer: (rateMenu: RateMenuItem[]) => {
      const bookCover = rateMenu.find(r => r.label.toLowerCase().includes('book cover'))?.price || 120;
      const ebookCover = rateMenu.find(r => r.label.toLowerCase().includes('e-book'))?.price || 130;
      const interior = rateMenu.find(r => r.label.toLowerCase().includes('interior spread'))?.price || 180;
      return `Our E-Books & Indie Books service crafts genre-true covers and interior typesetting for indie authors.\n\n• Process: 01 Genre Research ➔ 02 Cover Concept ➔ 03 Interior Typesetting ➔ 04 Print & EPUB Export\n• Deliverables: Amazon KDP full wrap PDF, IngramSpark print PDF, reflowable Kindle EPUB, custom chapter headers & drop caps\n• Live Prices: Book Cover at $${bookCover} USD, E-Book Cover at $${ebookCover} USD, Interior Typesetting Spread at $${interior} USD!`;
    },
    linkChip: { label: 'View Indie Press', type: 'services' }
  },
  {
    id: 'kb-indie-game',
    keywords: ['indie game', 'game art', 'sprite', 'tileset', 'ui kit', 'asset pack', 'game asset', 'game price', 'game cost', 'character sheet'],
    answer: (rateMenu: RateMenuItem[]) => {
      const pack = rateMenu.find(r => r.label.toLowerCase().includes('indie game asset pack'))?.price || 260;
      const sheet = rateMenu.find(r => r.label.toLowerCase().includes('character sheet'))?.price || 200;
      return `Our Indie Game Art service crafts engine-ready sprites, tilemaps, HUD UI kits, and character sheets for Unity, Godot, and Unreal.\n\n• Process: 01 Game Vision ➔ 02 Concept Sheets ➔ 03 Asset Pack ➔ 04 UI Kit & Style Bible\n• Deliverables: 128+ sprite/tile atlases, run cycles with steps metadata, HUD icons, PDF Style Bible\n• Live Prices: Indie Game Asset Pack at $${pack} USD, Game Character Sheet at $${sheet} USD!`;
    },
    linkChip: { label: 'View Game Smith', type: 'services' }
  },
  {
    id: 'kb-services',
    keywords: ['service', 'services', 'what do you do', 'offer', 'disciplines', 'work', 'capability', 'what services do you have'],
    answer: 'We offer 16 core studio disciplines: 1) Website Design, 2) Mascot & Logo, 3) Emotes & Banners, 4) Tattoo & Apparel, 5) NFT Collections, 6) Custom Art, 7) Stream Overlays, 8) Digital Marketing, 9) 3D Motion Graphics, 10) Media SEO, 11) Social Video, 12) Social Kits, 13) Furry Art ($150), 14) Comic Books ($220), 15) E-Books & Indie Books ($130), 16) Indie Game Art ($260)!',
    linkChip: { label: 'Explore All 16 Services', type: 'services' }
  },
  {
    id: 'kb-pricing-general',
    keywords: ['price', 'pricing', 'cost', 'rate', 'rates', 'how much', 'quote', 'fee', 'charge', 'expensive'],
    answer: (rateMenu: RateMenuItem[]) => {
      const logo = rateMenu.find(r => r.label.toLowerCase().includes('logo'))?.price || 100;
      const stream = rateMenu.find(r => r.label.toLowerCase().includes('stream'))?.price || 150;
      const web = rateMenu.find(r => r.label.toLowerCase().includes('web'))?.price || 499;
      return `Our rate menu uses honest, whole-dollar pricing with zero hidden fees. Logo & Branding starts at $${logo} USD, Stream Packages start at $${stream} USD, and Website & WebGL Applications start at $${web} USD.`;
    },
    linkChip: { label: 'View Rate Map', type: 'pricing' }
  },
  {
    id: 'kb-logo-price',
    keywords: ['logo', 'mascot', 'branding price', 'logo price', 'logo cost'],
    answer: (rateMenu: RateMenuItem[]) => {
      const item = rateMenu.find(r => r.label.toLowerCase().includes('logo'));
      const price = item ? item.price : 100;
      return `Logo Design starts at $${price} USD with vector source files, 3D turn-around renders, and full commercial rights included!`;
    },
    linkChip: { label: 'View Pricing', type: 'pricing' }
  },
  {
    id: 'kb-stream-price',
    keywords: ['stream', 'overlay', 'twitch', 'obs', 'stinger', 'emote', 'badge', 'streamer'],
    answer: (rateMenu: RateMenuItem[]) => {
      const item = rateMenu.find(r => r.label.toLowerCase().includes('stream'));
      const price = item ? item.price : 150;
      return `Stream Packages start at $${price} USD for static overlays and $250 USD for 60fps animated WebGL broadcast suites!`;
    },
    linkChip: { label: 'View Stream Bundles', type: 'pricing' }
  },
  {
    id: 'kb-delivery',
    keywords: ['delivery', 'turnaround', 'how long', 'time', 'fast', 'speed', 'rush', 'deadline'],
    answer: 'Standard delivery takes 7–14 business days. We also offer Priority Rush (3–5 days) and Ultra Express (24–48 hours) delivery for urgent launches!',
    linkChip: { label: 'Check Delivery Speeds', type: 'pricing' }
  },
  {
    id: 'kb-revisions',
    keywords: ['revision', 'revisions', 'change', 'edit', 'redo', 'tweak', 'adjustment'],
    answer: 'Every standard rate includes at least 2 complete revision rounds. Website packages and stream bundles include expanded or unlimited revision cycles!'
  },
  {
    id: 'kb-rights',
    keywords: ['rights', 'copyright', 'commercial', 'ip', 'ownership', 'license', 'royalty', 'commercial rights'],
    answer: 'You receive 100% full commercial IP rights transfer for all custom commissions upon completion. No recurring royalties or DRM restrictions!'
  },
  {
    id: 'kb-payment',
    keywords: ['payment', 'pay', 'paypal', 'stripe', 'credit card', 'invoice', 'deposit', 'installment'],
    answer: 'We issue transparent whole-dollar invoices via PayPal Invoice, Stripe, and Credit Cards. For projects over $200, we work on 50/50 milestone steps with WebGL preview links.'
  },
  {
    id: 'kb-process',
    keywords: ['process', 'how it works', 'steps', 'workflow', 'brief'],
    answer: 'Our process has 4 simple steps: 1) Briefing & Instant Estimate, 2) 3D Modeling / Vector Draft, 3) Revisions & Polishing, 4) Final Asset Package Delivery.'
  },
  {
    id: 'kb-contact',
    keywords: ['contact', 'email', 'phone', 'location', 'reach', 'talk', 'human', 'support', 'address'],
    answer: 'You can reach our team at support.auraartistry@gmail.com or call +61 400 123 456 / +1 800 555 AURA. Our response time is under 24 hours!',
    linkChip: { label: 'Go to Contact Deck', type: 'contact' }
  },
  {
    id: 'kb-discord',
    keywords: ['discord', 'community', 'chat', 'server', 'join', 'mod', 'support ticket'],
    answer: 'Join our active Discord community with over 15,000 creators! You can open support tickets, chat directly with 3D artists, and get early drop access.',
    linkChip: { label: 'Join Discord', type: 'discord', url: 'https://discord.com/users/751613643136827512' }
  },
  {
    id: 'kb-reddit',
    keywords: ['reddit', 'sub', 'r/', 'forum', 'community reddit'],
    answer: 'Check out our Reddit community /r/AuraArtistry for 3D showcase renders, community feedback, and monthly asset giveaways!',
    linkChip: { label: 'Visit Subreddit', type: 'reddit', url: 'https://reddit.com/r/auraartistry' }
  },
  {
    id: 'kb-commission',
    keywords: ['commission', 'custom order', 'hire', 'project', 'start project', 'book', 'brief'],
    answer: 'Ready to start a custom project? You can prefill your brief directly into our contact form or launch the Custom Order wizard!',
    linkChip: { label: 'Prefill Contact Form', type: 'prefill_contact' }
  },
  {
    id: 'kb-hello',
    keywords: ['hello', 'hi', 'hey', 'greetings', 'yo', 'sup', 'start'],
    answer: '✦ Greetings! I am Aura Pilot, your 24/7 AI guide to custom 3D assets, commissions, and rate maps. How can I assist you today?'
  },
  {
    id: 'kb-how-to-buy',
    keywords: ['how do i buy', 'how to buy', 'buy asset', 'buy 3d', 'purchase', 'how to order asset'],
    answer: 'To purchase any asset, click "Get" on the Royalty-Free 3D Store page or "Add to Kit" on the 3D Bundle Builder page. Your selections fly into your cart or 3D kit box. You can then check out instantly via PayPal or Order via Email!',
    linkChip: { label: 'View Store', type: 'shop' }
  },
  {
    id: 'kb-bundle-discount',
    keywords: ['what is the bundle discount', 'bundle discount', 'bundle savings', 'kit discount', 'tiered discount'],
    answer: 'Our Interactive 3D Bundle Builder gives you stackable bundle savings: 3 items unlock 15% OFF, 5 items unlock 25% OFF, and 7+ items unlock 35% OFF! As you select assets, watch them fly into your interactive 3D kit box.',
    linkChip: { label: 'Build A Kit', type: 'kits' }
  },
  {
    id: 'kb-accept-paypal',
    keywords: ['do you accept paypal', 'paypal', 'pay with paypal', 'paypal order', 'payment options'],
    answer: 'Yes! We support instant checkout via PayPal as well as Order via Email for whole-dollar invoicing and direct digital download delivery.',
    linkChip: { label: 'View Store', type: 'shop' }
  },
  {
    id: 'kb-discount-code',
    keywords: ['discount code', 'coupon', 'promo code', 'promo', 'save5', 'discount coupon'],
    answer: 'Looking for a promo code? You can use coupon code SAVE5 during checkout to unlock an instant 5% discount on all store assets and 3D bundle kits!',
    linkChip: { label: 'View Store', type: 'shop' }
  },
  {
    id: 'kb-thanks',
    keywords: ['thanks', 'thank you', 'thx', 'awesome', 'great', 'cool', 'amazing'],
    answer: 'You are very welcome! Let me know if you need any assistance with quotes, custom briefs, or asset downloads.'
  }
];

