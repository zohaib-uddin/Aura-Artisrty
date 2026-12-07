// ─── Single Source of Truth for ALL Service Pricing ───────────────────────────
export interface TierFeature { text: string; included: boolean; }
export interface TierData {
  price: number;
  priceNote?: string;
  delivery: string;
  revisions: number;
  features: TierFeature[];
}
export interface ServicePricing {
  slug: string;
  title: string;
  badge: string;
  desc: string;
  tiers: [TierData, TierData, TierData];
}

const inc = (...t: string[]) => t.map(x => ({ text: x, included: true }));
const exc = (...t: string[]) => t.map(x => ({ text: x, included: false }));

export const SERVICE_PRICING: ServicePricing[] = [
  {
    slug: 'web-design', title: 'Website Design & Development', badge: 'WEB & DIGITAL',
    desc: 'Custom WebGL 3D sites, responsive layout, W3C validation, CMS integration & fast CDN deployment.',
    tiers: [
      { price: 800, delivery: '2–3 Days', revisions: 2, features: [
        ...inc('Responsive Landing Page', 'Custom UI Design', 'Basic Animations', 'Contact Section', 'Mobile Optimization', 'Cross-Browser Compatibility', 'SSL Setup', 'Basic Meta Tags', 'Favicon Setup', 'Google Analytics Basic', 'Contact Form', 'Social Links'),
        ...exc('Multi-Page Website', 'CMS Integration', 'WebGL/3D Elements', 'Advanced SEO'),
      ]},
      { price: 1500, delivery: '6–8 Days', revisions: 5, features: [
        ...inc('Multi-Page Website', 'Custom Branding', 'Advanced Animations', 'CMS Integration', 'Responsive Layouts', 'SEO Basics', 'CDN Deployment', 'Contact + CRM', 'Dark/Light Mode', 'Analytics Setup', 'Blog System', 'Newsletter Integration', 'Custom 404 Page'),
        ...exc('WebGL/3D Elements', 'Advanced Interactions', 'W3C Validation', 'Performance Optimization'),
      ]},
      { price: 3500, delivery: '10–12 Days', revisions: 15, features: [
        ...inc('Full Custom Website', 'WebGL/3D Elements', 'Advanced Interactions', 'CMS Integration', 'SEO Setup', 'Performance Optimization', 'W3C Validation', 'CDN Deployment', 'Custom Animations', 'E-commerce/Stripe', 'Admin Dashboard', 'Priority Support', 'Multi-Language (5+ langs)', 'AI Chatbot Widget', 'Interactive 3D Viewer', 'PWA Support', 'Push Notifications', 'Custom Admin Dashboard', 'API Integration (5 endpoints)', 'A/B Testing', 'GDPR Compliance', '99.9% Uptime'),
      ]},
    ],
  },
  {
    slug: 'app-development', title: 'App Development', badge: 'DEVELOPMENT',
    desc: 'React Native / Flutter cross-platform apps, dark mode UI, API integration & store deployment.',
    tiers: [
      { price: 2000, delivery: '10–14 Days', revisions: 2, features: [
        ...inc('Cross-Platform App', 'Core Screens', 'Basic Navigation', 'Responsive UI', 'App Icon + Store Assets', 'Splash Screen', 'Offline Mode (Read-Only)', 'Basic Error Handling', 'Push Notification Ready', 'Single Platform Build', 'Up to 4 Core Screens', 'REST API (2 endpoints)'),
        ...exc('API Integration', 'Authentication', 'Push Notifications', 'Subscriptions'),
      ]},
      { price: 3500, delivery: '18–22 Days', revisions: 5, features: [
        ...inc('Multi-Screen App', 'API Integration', 'Authentication', 'Dark Mode', 'Push Notifications', 'Biometric Auth', 'Deep Linking', 'Analytics', 'Offline Sync', 'Dual Platform (iOS + Android)', 'Up to 8 Screens', 'Firebase Auth', 'Custom Splash Animation', 'Social Login'),
        ...exc('Subscriptions', 'Admin Dashboard', 'Advanced Optimization', 'Store Deployment'),
      ]},
      { price: 4500, delivery: '25–30 Days', revisions: 15, features: [
        ...inc('Full-Featured App', 'Advanced API Integrations', 'Authentication', 'Subscriptions', 'Push Notifications', 'Performance Optimization', 'Store Deployment', 'Admin Dashboard', 'In-App Purchases', 'CI/CD Pipeline', '60-Day Support', 'Multi-Language (10+ langs)', 'Real-time Chat', 'Video Calls', 'Geolocation + Maps', 'Camera + Image Processing', 'Background Tasks', 'Automated Testing', 'App Store Feature Submission', 'White-Label Ready'),
      ]},
    ],
  },
  {
    slug: 'logo-mascot', title: 'Logo & Mascot Design', badge: 'BRANDING',
    desc: '3D vector logo mark, typography guide, social kit & brand guidelines.',
    tiers: [
      { price: 100, delivery: '4 Days', revisions: 2, features: [
        ...inc('Custom Logo Concept', 'Typography', 'Color Palette', 'Transparent Files', 'Web-Ready Formats', 'Social Avatar', '2 Logo Concepts', 'PNG + JPG Export', 'Basic Color Guide', '48h Delivery', 'Email Support'),
        ...exc('Mascot/Character', 'Brand Guidelines', 'Vector Source Files', 'Social Kit'),
      ]},
      { price: 200, delivery: '5 Days', revisions: 5, features: [
        ...inc('Multiple Logo Concepts', 'Mascot/Basic Character', 'Typography Guide', 'Social-Ready Assets', 'Color Palette', 'Brand Voice', 'Business Card', 'SVG + PNG + EPS Export', 'Social Kit (5 platforms)', 'Mood Board', '3D Logo Render', 'Brand Guide (8 pages)'),
        ...exc('Complete Brand Guidelines', 'Vector Source Files', 'Full Social Kit', 'Animated Logo'),
      ]},
      { price: 350, delivery: '6 Days', revisions: 15, features: [
        ...inc('Complete Logo + Mascot Identity', 'Brand Guidelines', 'Multiple Variations', 'Vector Source Files', 'Social Kit', 'Animated Logo Intro', 'Business Card + Letterhead', 'Favicon Suite', 'Brand Voice Guide', '6+ Logo Concepts', 'Full Vector Suite (AI/EPS/SVG)', 'Typography + Font Pairing', 'Email Signature', 'Presentation Template', 'Stationery Kit', 'Brand Mascot Illustration', 'Packaging Mockups', 'Merchandise Mockups', 'Billboard Mockups', 'Brand Animation Pack', 'Trademark Search Report'),
      ]},
    ],
  },
  {
    slug: 'emote-banner', title: 'Emote & Banner Design', badge: 'COMMUNITY',
    desc: 'Twitch/Discord emotes, sub loyalty badges & animated GIF variants.',
    tiers: [
      { price: 50, delivery: '4 Days', revisions: 2, features: [
        ...inc('5 Custom Emotes', 'PNG Exports', 'Twitch/Discord Sizing', 'Basic Expressions', 'Web-Ready Formats', 'Transparent Backgrounds', 'Basic Color Variants', 'Digital Delivery'),
        ...exc('Badges', 'Animated GIF Variants', 'Multiple Platform Sizes'),
      ]},
      { price: 100, delivery: '5 Days', revisions: 5, features: [
        ...inc('10 Emotes', 'Custom Expressions', 'Badges', 'Optimized Exports', 'Twitch/Discord Sizing', 'Banner Design', '3 Sub Badges', 'WebP Export', 'Multiple Expressions', 'Color Variants'),
        ...exc('Animated GIF Variants', 'Multiple Platform Sizes', '20+ Emotes'),
      ]},
      { price: 150, delivery: '6 Days', revisions: 15, features: [
        ...inc('20 Emotes', 'Animated GIF Variants', 'Badges', 'Multiple Platform Sizes', 'Custom Expressions', 'Banner Pack', 'Optimized Exports', '10 Sub Badges', 'Animated Emotes (GIF/WebM)', 'Unlimited Color Swaps', 'Source Files (PSD)', 'Bulk Discount', 'Priority Support', 'Sticker Pack', 'Emote Pack (Twitch/Discord)', 'Platform-Specific Optimization', 'Commercial License', 'Multi-Platform Ready'),
      ]},
    ],
  },
  {
    slug: 'tattoo-clothing', title: 'Tattoo & Clothing Design', badge: 'MERCH',
    desc: 'Line art stencil, dark surrealism, cyber stencil & full sleeve designs.',
    tiers: [
      { price: 100, delivery: '4–5 Days', revisions: 2, features: [
        ...inc('Custom Tattoo/Vector Concept', 'Clean Line Art', 'High-Resolution File', 'Print-Ready', 'PNG + PDF Export', 'Basic Color Scheme', 'Stencil Format', 'Digital Delivery'),
        ...exc('Shading', 'Apparel Mockups', 'Commercial-Ready Assets'),
      ]},
      { price: 200, delivery: '6–8 Days', revisions: 5, features: [
        ...inc('Detailed Tattoo Design', 'Shading', 'Vector Artwork', 'Print-Ready Clothing Graphic', 'High-Res Files', 'Color Variants', 'Multiple Size Options', 'Tattoo Stencil', 'Apparel Mockup (1)', 'PSD Source File'),
        ...exc('Full-Sleeve Concept', 'Apparel Mockups', 'Commercial-Ready Assets'),
      ]},
      { price: 300, delivery: '9–12 Days', revisions: 15, features: [
        ...inc('Complex/Full-Sleeve Tattoo Concept', 'Detailed Vector Artwork', 'Apparel Mockups', 'Print-Ready Files', 'Commercial-Ready Assets', 'Multiple Variations', 'Tech Pack', 'Full Sleeve Design', 'Apparel Mockups (3+)', 'Embroidery Files', 'Screen Print Ready', 'Multiple Color Variations', 'Size Chart Integration', 'Fabric Recommendations', 'Manufacturer-Ready Files', 'Commercial License', 'Multiple Outfit Designs', 'Tech Spec Sheets', 'Unlimited Revisions', 'Priority Support'),
      ]},
    ],
  },
  {
    slug: 'nft', title: 'NFT Development', badge: 'WEB3',
    desc: 'Layer generation, traits metadata JSON, smart contract integration.',
    tiers: [
      { price: 300, delivery: '6–8 Days', revisions: 2, features: [
        ...inc('NFT Artwork Preparation', 'Metadata Structure', 'Basic Traits', 'JSON Metadata', 'High-Res PNG', '100 Unique NFTs', '5 Trait Layers', 'IPFS Upload', 'Preview Gallery', 'Collection Logo'),
        ...exc('Trait Generation', 'Rarity Structure', 'Smart-Contract Integration', 'Deployment Support'),
      ]},
      { price: 600, delivery: '10–14 Days', revisions: 5, features: [
        ...inc('Collection Setup', 'Trait Generation', 'Metadata JSON', 'Rarity Structure', 'Asset Organization', 'IPFS Upload', 'Gallery Page', '500 Unique NFTs', '8 Trait Layers', 'IPFS + Arweave Storage', 'ERC-721A Contract', 'Rarity Report', 'Mint Page Design', 'Discord Bot Setup'),
        ...exc('Smart-Contract Integration', 'Deployment Support', 'Automated Trait Generation'),
      ]},
      { price: 1000, delivery: '18–25 Days', revisions: 15, features: [
        ...inc('Large-Scale Collection', 'Automated Trait Generation', 'Metadata System', 'Smart-Contract Integration', 'Deployment Support', 'Rarity Dashboard', 'Marketing Kit', 'OpenSea Listing', '1000+ Unique NFTs', '12+ Trait Layers', 'Permanent Storage', 'Full Website', 'Audited Contract', 'Custom Minting dApp', 'Token-Gated Content', 'Holder Airdrop System', 'Royalty Split Automation', 'Staking Contract', 'Community DAO Framework', '3D Character Variants', 'Metaverse Ready (VRM)', 'Physical Merch Integration'),
      ]},
    ],
  },
  // {
  //   slug: 'stream-overlays', title: 'Overlay & Stream Design', badge: 'STREAMING',
  //   desc: '60fps animated screens, stinger transitions, alert boxes & custom chatboxes.',
  //   tiers: [
  //     { price: 89, delivery: '4 Days', revisions: 2, features: [
  //       ...inc('Stream Overlay', 'Starting/Ending Screen', 'Basic Panels', 'OBS Import', '3 Overlay Scenes', 'Webcam Overlay', 'PNG + WebM Export', 'Basic Color Customization', 'Stream Title Templates', 'Basic Panel Graphics'),
  //       ...exc('Animated Overlay', 'Alerts', 'Webcam Frame', 'Stinger Transition'),
  //     ]},
  //     { price: 149, delivery: '5–7 Days', revisions: 5, features: [
  //       ...inc('Animated Overlay', 'Alerts', 'Webcam Frame', 'Chatbox', 'Stinger Transition', 'BRB/Starting Screens', 'Custom Sound FX', '6 Overlay Scenes', '3 Twitch Sub Badges', '3 Custom Emotes', 'Stream Panels', 'Donation Tracker', 'Social Media Banner Pack'),
  //       ...exc('Multiple Scenes', '60FPS Animations', 'Custom HUD'),
  //     ]},
  //     { price: 249, delivery: '8–10 Days', revisions: 15, features: [
  //       ...inc('Complete Animated Stream Package', 'Multiple Scenes', '60FPS Animations', 'Alerts', 'Chatbox', 'Stingers', 'Custom HUD', 'Emote Integration', 'Multi-Platform Setup', '10+ Overlay Scenes', 'Fully Animated Alerts', 'Full Widget Suite', 'All Screen States', 'All Formats + Source Files', 'Stinger Package (5 transitions)', 'Custom Sound FX (15+)', 'Goal + Poll + Timer Widgets', '10 Twitch Sub Badges', '10 Custom Emotes', 'Interactive Stream Deck Plugin', 'Custom OBS Profile', 'Animated Logo Intro', 'Stream Starting Countdown', 'Raid/Host Animations'),
  //     ]},
  //   ],
  // },
  // {
  //   slug: 'digital-marketing', title: 'Digital Marketing', badge: 'MARKETING',
  //   desc: 'Multi-channel digital marketing strategies that drive real conversions and measurable ROI.',
  //   tiers: [
  //     { price: 150, delivery: '5 Days', revisions: 2, features: [
  //       ...inc('Social Media Strategy', 'Basic Content Plan', 'Hashtag Research', 'Profile Optimization', 'Google Search Console Setup', 'Basic Competitor Analysis', 'Monthly Ranking Report', 'XML Sitemap', 'Robots.txt Optimization'),
  //       ...exc('Competitor Research', 'SEO Basics', 'Campaign Planning', 'Analytics'),
  //     ]},
  //     { price: 350, delivery: '10 Days', revisions: 5, features: [
  //       ...inc('Content Strategy', 'Competitor Research', 'SEO Basics', 'Social Calendar', 'Campaign Planning', 'Profile Optimization', 'Hashtag Strategy', 'Google Ads Setup', '5 Ad Creatives', 'Backlink Acquisition (10)', 'Content Calendar (3 months)', 'Email Marketing Setup', 'Schema Markup', 'Monthly Analytics Reports'),
  //       ...exc('Paid Campaign Strategy', 'Analytics/Reporting', 'Full Digital Strategy'),
  //     ]},
  //     { price: 700, delivery: '15 Days', revisions: 15, features: [
  //       ...inc('Full Digital Strategy', 'SEO/Content Planning', 'Competitor Analysis', 'Paid Campaign Strategy', 'Analytics/Reporting Framework', 'Social Calendar', 'Influencer Outreach', '100+ Target Keywords', '15 Ad Creatives', 'Backlink Acquisition (30+)', 'Content Calendar (12 months)', 'Email Marketing Automation', 'Social Media Management', 'Conversion Rate Optimization', 'Advanced Analytics Dashboard', 'Influencer Partnerships', 'PR & Press Release', 'Video Marketing Strategy', 'TikTok/Reels Strategy', 'Podcast Marketing', 'Affiliate Program', 'Retargeting Campaigns', 'Dedicated Account Manager'),
  //     ]},
  //   ],
  // },
  // {
  //   slug: 'video-animation', title: '3D Motion Graphics', badge: 'MOTION',
  //   desc: 'Cinematic camera movement, particle FX, sound design & 4K video render.',
  //   tiers: [
  //     { price: 200, delivery: '5–7 Days', revisions: 2, features: [
  //       ...inc('15-sec 3D Animation', 'Basic Camera Movement', 'Simple FX', '1080p Render', 'Royalty-Free Music', 'Standard Sound FX', 'Color Grading', 'Web-Ready Export', 'Basic Transitions'),
  //       ...exc('Particle FX', 'Sound Design', '4K Render', 'Character Loops'),
  //     ]},
  //     { price: 400, delivery: '8–12 Days', revisions: 5, features: [
  //       ...inc('30-sec Animation', 'Advanced Camera Work', 'Particle FX', 'Sound Design', '4K Render', 'Color Grading', '3 Scenes', 'Dynamic Camera Movement', 'Licensed Music Track', 'Multiple Camera Angles', 'Particle FX + Lighting'),
  //       ...exc('Fluid Simulation', 'Character Loops', '60-sec Cinematic'),
  //     ]},
  //     { price: 700, delivery: '15–25 Days', revisions: 15, features: [
  //       ...inc('60-sec Cinematic Animation', 'Fluid Simulation', 'Character Loops', 'Advanced FX', '4K Render', 'Original Score', 'Multi-Angle Cuts', '6+ Scenes', 'Cinematic Camera + Tracking', '4K HDR Render', '15s + 30s + 60s Cuts', 'Full Particle + VFX Suite', 'Custom Sound Design + Foley', '4K HDR + Vertical Cuts', 'Multi-Angle + Behind-Scenes', 'Motion Graphics Elements', 'Text Animations', 'Logo Animation', 'Social Media Cuts', 'Custom Music Composition'),
  //     ]},
  //   ],
  // },
  // {
  //   slug: 'seo-optimization', title: 'Media SEO & Asset Delivery', badge: 'SEO',
  //   desc: 'SEO optimization, asset compression, CDN delivery & performance optimization.',
  //   tiers: [
  //     { price: 100, delivery: '4 Days', revisions: 2, features: [
  //       ...inc('WebP Conversion', 'Basic GLTF Compression', 'Asset Organization', 'JPG/PNG Optimization', 'Basic Image Compression', 'Asset Tagging', 'File Naming Convention'),
  //       ...exc('CDN Configuration', 'Caching', 'AVIF Optimization'),
  //     ]},
  //     { price: 250, delivery: '6–8 Days', revisions: 5, features: [
  //       ...inc('Advanced WebP Optimization', 'GLTF Compression', 'CDN Configuration', 'Caching', 'Asset Organization', 'Performance Report', 'Image Lazy Loading', 'Browser Caching Setup', 'Asset Versioning', 'Compression Audit'),
  //       ...exc('Full Asset Pipeline', 'AVIF Optimization', '3D Asset Optimization'),
  //     ]},
  //     { price: 500, delivery: '10–14 Days', revisions: 15, features: [
  //       ...inc('Full Asset Pipeline', 'Optimized GLTF/3D Assets', 'WebP/AVIF Optimization', 'CDN Delivery', 'Caching & Performance Optimization', 'Analytics Setup', 'Automated Compression', 'Multi-Format Export', 'Asset CDN Configuration', 'Performance Monitoring', 'Core Web Vitals Optimization', 'Lighthouse 90+ Score', 'Automated Asset Delivery', 'API-Based Asset Serving', 'Edge Caching', 'Real-Time Analytics', 'Custom Compression Profiles', 'Batch Processing', 'Priority Support'),
  //     ]},
  //   ],
  // },
  // {
  //   slug: 'content-creation', title: 'Social Video & Reels', badge: 'VIDEO',
  //   desc: 'TikTok/Reels vertical edits, subtitles, sound FX, meme overlays & montage.',
  //   tiers: [
  //     { price: 50, priceNote: '/ 1 Video', delivery: '4 Days', revisions: 2, features: [
  //       ...inc('1 Vertical Video', 'Basic Cuts', 'Captions', 'Music', '9:16 Format', 'Platform Sizing', 'Basic Color Correction', 'MP4 Export'),
  //       ...exc('Transitions', 'Sound FX', 'Hooks', 'Motion Graphics'),
  //     ]},
  //     { price: 150, priceNote: '/ 3 Videos', delivery: '6–8 Days', revisions: 5, features: [
  //       ...inc('3 Short-Form Videos', 'Captions', 'Transitions', 'Sound FX', 'Hooks', 'Platform Sizing', 'Trend Research', 'Thumbnail Design', 'Color Grading', 'Music Licensing'),
  //       ...exc('Animated Captions', 'Motion Graphics', '7 Videos'),
  //     ]},
  //     { price: 250, priceNote: '/ 7 Videos', delivery: '10–14 Days', revisions: 15, features: [
  //       ...inc('7 Videos', 'Advanced Editing', 'Animated Captions', 'Motion Graphics', 'Sound Design', 'Platform Optimization', 'TikTok/Reels/Shorts Ready', 'Custom Thumbnails', 'Hook Strategy', 'A/B Testing', 'Content Calendar', 'Trend Analysis', 'Viral Format Adaptation', 'Custom Sound Design', 'Platform-Specific Edits', 'Analytics Tracking', 'Hashtag Strategy', 'Posting Schedule', 'Priority Support', 'Unlimited Revisions'),
  //     ]},
  //   ],
  // },
  // {
  //   slug: 'social-branding', title: 'Social Kit & Headers', badge: 'BRANDING',
  //   desc: 'YouTube, Twitter, Twitch banners, offline screens & thumbnail templates.',
  //   tiers: [
  //     { price: 100, delivery: '4 Days', revisions: 2, features: [
  //       ...inc('1 Platform Header', 'Profile Assets', 'Matching Visuals', 'Web-Ready Formats', 'PNG + JPG Export', 'Basic Color Scheme', 'Profile Picture Design'),
  //       ...exc('Multi-Platform Headers', 'Templates', 'Offline Screens'),
  //     ]},
  //     { price: 150, delivery: '5–6 Days', revisions: 5, features: [
  //       ...inc('YouTube/X/Twitch/Discord Headers', 'Matching Visuals', 'Basic Templates', 'Profile Assets', '4 Platform Headers', 'Banner Designs', 'Profile Picture Suite', 'Color Consistency'),
  //       ...exc('Offline Screens', 'Thumbnail Templates', 'Complete Kit'),
  //     ]},
  //     { price: 200, delivery: '7–9 Days', revisions: 15, features: [
  //       ...inc('Complete Multi-Platform Kit', 'Headers', 'Banners', 'Offline Screens', 'Thumbnail Templates', 'Profile Assets', 'All Major Platforms', 'Consistent Branding', 'Custom Thumbnail Templates', 'Stream Offline Screens', 'BRB/Starting Screens', 'Highlight Covers', 'Story Templates', 'Post Templates', 'Carousel Templates', 'Animated Elements', 'Source Files (PSD/AI)', 'Brand Guidelines', 'Commercial License', 'Unlimited Revisions'),
  //     ]},
  //   ],
  // },
  // {
  //   slug: 'furry-art', title: 'Furry Art', badge: 'AVATAR ART',
  //   desc: 'Custom furry/VTuber character design, full-body illustration, expression sheet & VRM export.',
  //   tiers: [
  //     { price: 200, delivery: '5 Days', revisions: 2, features: [
  //       ...inc('Custom Character', 'Bust/Half-Body Artwork', 'Basic Colors', 'High-Res PNG', 'Flat Color Rendering', 'Digital Sketch Approval', 'Simple Background', 'Commercial License', 'Web-Ready Export'),
  //       ...exc('Full-Body', 'Expression Sheet', 'Reference Sheet', 'Badges/Avatars'),
  //     ]},
  //     { price: 350, delivery: '7–10 Days', revisions: 5, features: [
  //       ...inc('Full-Body Character', 'Detailed Design', 'Expression Sheet', 'PSD Layers', 'Commercial License', 'Full Body + Dynamic Pose', 'Expression Sheet (6)', 'Cel-Shaded Rendering', 'Detailed Background Scene', 'PNG + PSD Layers', 'Print-Ready (300 DPI)', 'Social Media Variants'),
  //       ...exc('Reference Sheet', 'Multiple Expressions', 'Badges/Avatars', 'VRM Export'),
  //     ]},
  //     { price: 600, delivery: '12–18 Days', revisions: 15, features: [
  //       ...inc('Full Character Design', 'Reference Sheet', 'Multiple Expressions', 'Badges/Avatars', 'Commercial-Ready Files', 'VRM Export', 'Animated Loop', 'Full Body + Dynamic Action Pose', 'Fully Rendered Background', 'PNG + PSD + TIFF', 'Commercial + Resale License', 'Multiple Poses / Angles', 'Expression Sheet (12+)', 'Complete Reference Sheet', 'VRM / 3D Model Export', 'Animated Loop (GIF/WebM)', 'Cel-Shaded + Painted Hybrid', '4 Character Designs', 'Outfit Variants (3+)', 'Seasonal Variations', 'Custom Props & Weapons', 'Comic Panel Ready', 'Merchandise Mockups', 'Sticker Pack (10+)', 'Emote Pack'),
  //     ]},
  //   ],
  // },
  // {
  //   slug: 'comic-books', title: 'Comic Books', badge: 'PUBLISHING',
  //   desc: 'Full digital comics with cover art, character design, panel layout & online-ready formatting.',
  //   tiers: [
  //     { price: 299, priceNote: '/ 10 Pages', delivery: '7–10 Days', revisions: 2, features: [
  //       ...inc('Cover + Up to 10 Pages', 'Basic Character Art', 'Panel Layouts', 'PDF + CBZ', 'Front Cover Art', '2 Character Designs', 'Commercial Rights', 'Black & White Inked', 'Standard Lettering', 'Basic SFX Bubbles'),
  //       ...exc('Detailed Panels', 'Lettering', '50+ Pages', 'Digital-Ready Formatting'),
  //     ]},
  //     { price: 799, priceNote: '/ 50 Pages', delivery: '18–25 Days', revisions: 5, features: [
  //       ...inc('Cover + Up to 50 Pages', 'Character Design', 'Detailed Panels', 'Lettering', 'Full Color', 'EPUB/Kindle', 'Front + Back Cover', '4 Character Designs', 'PDF + CBZ + EPUB', 'Full Commercial Rights', 'Professional Lettering', 'Custom SFX Design', 'Character Reference Sheets', 'Panel Layout Variations'),
  //       ...exc('150 Pages', 'Cinematic Panels', 'Digital-Ready Formatting'),
  //     ]},
  //     { price: 1799, priceNote: '/ 150 Pages', delivery: '25–30 Days', revisions: 15, features: [
  //       ...inc('Full 150-Page Issue', 'Cover Art', 'Character Designs', 'Cinematic Panels', 'Lettering', 'Digital-Ready Formatting', 'Marketing Kit', 'Full Wrap Cover + Variants', '6 Characters + Sheets', 'All Formats (PDF/CBZ/EPUB/PNG)', 'Commercial + Resale Rights', 'Full Color + Special FX', 'Kindle + ComiXology Ready', 'Full Wrap + Spine + Variants', 'Webtoon Vertical Scroll Export', 'Motion Comic Trailer (30s)', 'Sound FX Audio Layer', '8 Character Reference Sheets', 'World Building Bible', 'Cover Variants (4+)', 'Print-Ready (600 DPI CMYK)', 'Kickstarter Campaign Assets'),
  //     ]},
  //   ],
  // },
  // {
  //   slug: 'e-books', title: 'E-Books & Indie Books', badge: 'PUBLISHING',
  //   desc: 'Professional EPUB/Kindle formatting, 3D cover render, TOC & Amazon KDP optimization.',
  //   tiers: [
  //     { price: 200, delivery: '5–7 Days', revisions: 2, features: [
  //       ...inc('eBook Formatting', 'Basic Cover', 'TOC', 'EPUB/KDP-Ready File', 'Front Cover & Spine', 'Kindle KDP Setup', '3D Digital Mockup', 'Basic Typography', 'Table of Contents', 'Metadata Optimization'),
  //       ...exc('Professional Cover', 'Advanced Typography', '3D Cover Render', 'Print-Ready'),
  //     ]},
  //     { price: 400, delivery: '8–12 Days', revisions: 5, features: [
  //       ...inc('Professional Cover', 'EPUB/Kindle Formatting', 'Typography', 'TOC', 'KDP Optimization', 'Interior Formatting', 'Up to 100 Pages', 'Advanced Typography', 'Custom Font Pairing', 'Chapter Headers', 'Drop Caps & Pull Quotes', 'Footnotes & Endnotes', 'Image Optimization (50+)'),
  //       ...exc('3D Cover Render', 'Print-Ready Files', 'Advanced Typography'),
  //     ]},
  //     { price: 700, delivery: '15–20 Days', revisions: 15, features: [
  //       ...inc('Premium Cover Design', '3D Cover Render', 'Full Interior Formatting', 'Advanced Typography', 'KDP Optimization', 'Print-Ready Files', 'Up to 250+ Pages', 'Premium Typography System', 'Custom Font Design', 'Chapter Headers (Custom Art)', 'Full Illustration Integration', 'Complex Layouts (Multi-Column)', 'Interactive Elements (ePub3)', 'Audiobook Setup (ACX)', 'Book Trailer Video (60s)', 'Amazon A+ Content', 'Book Marketing Kit', 'Press Release', 'Author Website Landing Page', 'Email Sequence (7 emails)', 'Launch Strategy Document', 'Beta Reader Report'),
  //     ]},
  //   ],
  // },
  // {
  //   slug: 'indie-game', title: 'Indie Game Art', badge: 'GAME DEV',
  //   desc: 'Unity/Unreal menus, inventory slots, health bars, minimap, sprite sheets & animated transitions.',
  //   tiers: [
  //     { price: 150, delivery: '6–8 Days', revisions: 2, features: [
  //       ...inc('Basic Character/Prop Assets', 'Simple UI Elements', 'PNG Exports', 'Basic Icon Set', 'Button Designs', 'Health Bar', 'Inventory Slots', 'Web-Ready Formats'),
  //       ...exc('Character Sheets', 'UI Kit', 'Sprite Assets', 'Style Guide'),
  //     ]},
  //     { price: 400, delivery: '12–18 Days', revisions: 5, features: [
  //       ...inc('Character Sheets', 'Environment Props', 'UI Kit', 'Sprite Assets', 'Organized Exports', 'Game-Ready', 'Minimap Design', 'Menu Screens', 'HUD Elements', 'Icon Pack (50+)', 'Button States', 'Animated Transitions'),
  //       ...exc('Complete Art Package', 'UI/HUD', 'Style Guide'),
  //     ]},
  //     { price: 900, delivery: '20–30 Days', revisions: 15, features: [
  //       ...inc('Complete Art Package', 'Character Sheets', 'Environment Assets', 'UI/HUD', 'Sprite Sheets', 'Game-Ready Exports', 'Style Guide', 'Full UI/HUD Kit', 'Inventory System', 'Health Bars + Mana', 'Minimap + Compass', 'Main Menu Design', 'Settings Screens', 'Loading Screens', 'Pause Menu', 'Game Over Screens', 'Achievement Icons', 'Tutorial Graphics', 'Cutscene Storyboards', 'Character Portraits', 'Item Icons (200+)', 'Ability Icons', 'Marketing Assets', 'Steam Page Graphics'),
  //     ]},
  //   ],
  // },
  // {
  //   slug: 'discord-bot', title: 'Discord Bot & Automation', badge: 'DEVELOPMENT',
  //   desc: 'Custom slash commands, auto-moderation, verification flows, role management & cloud hosting.',
  //   tiers: [
  //     { price: 150, delivery: '4–6 Days', revisions: 2, features: [
  //       ...inc('Custom Slash Commands', 'Basic Role Management', 'Simple Automation', 'GitHub Source', '3 Slash Commands', 'Auto-Moderation (basic)', 'Welcome Message', 'Role Assignment', 'Cloud Hosting (7 days)', 'Basic Logging', 'Help Command'),
  //       ...exc('Auto-Moderation', 'Verification', 'Ticket Systems', '24/7 Hosting'),
  //     ]},
  //     { price: 300, delivery: '7–10 Days', revisions: 5, features: [
  //       ...inc('Slash Commands', 'Auto-Moderation', 'Verification', 'Role Systems', 'Logging', '30-Day Hosting', '8 Slash Commands', 'Auto-Mod + Anti-Spam', 'Welcome + Goodbye + Logs', 'Reaction Roles + Auto-Assign', 'CAPTCHA Verification', 'Ticket System', 'Leveling System (XP)', 'Custom Commands (10)', 'Giveaway System', 'Reminder System', 'Starboard Feature'),
  //       ...exc('Ticket Systems', 'Web3/Crypto Triggers', 'Database Integration', '24/7 Hosting'),
  //     ]},
  //     { price: 500, delivery: '12–18 Days', revisions: 15, features: [
  //       ...inc('Advanced Automation', 'Moderation', 'Verification', 'Ticket Systems', 'Web3/Crypto Triggers', 'Database Integration', '24/7 Cloud Hosting', 'Custom Dashboard', 'Unlimited Slash Commands', 'Full Auto-Mod + AI Filter', 'Full Logging + Audit Trail', 'Advanced Role System', 'Lifetime Cloud Hosting', 'CAPTCHA + Phone Verify', 'Full Ticket + Transcript', 'Music + Radio + Queue', 'Custom Web Dashboard', '24/7 Hosting + SLA', 'Economy System (Coins/Shop)', 'Gamification (Quests/Achievements)', 'Polls & Surveys', 'Social Media Feeds', 'Twitch/YouTube Integration', 'AI Chat (Gemini API)', 'Image Generation', 'Multi-Language Support'),
  //     ]},
  //   ],
  // },
  {
    slug: 'ai-saas', title: 'AI SaaS Product & Web App', badge: 'AI & TECH',
    desc: 'Full-stack AI web app with Gemini API, user auth, subscription billing & dashboard.',
    tiers: [
      { price: 1500, delivery: '12–15 Days', revisions: 2, features: [
        ...inc('AI-Powered Web App', 'Gemini/API Integration', 'Basic UI', 'Core Functionality', 'Responsive UI', 'Single AI Workflow', 'Knowledge Base Training', 'Website Widget Embed', 'FAQ Auto-Responses', 'Email Integration', 'Basic User Authentication', 'Cloud Deployment', 'Basic Analytics'),
        ...exc('Authentication', 'Database', 'Dashboard', 'Subscriptions/Billing'),
      ]},
      { price: 2800, delivery: '18–24 Days', revisions: 5, features: [
        ...inc('Full-Stack App', 'AI Pipeline', 'Authentication', 'Database', 'Dashboard', 'Responsive UI', 'API Integration', 'Multi-Modal AI Workflows', 'Advanced Knowledge Base', 'Website + Mobile Widget', 'Smart FAQ + Context Memory', 'Email + Slack Integration', 'Voice Interface (WebRTC)', 'Multi-Language (10+ langs)', 'User Roles & Permissions', 'Advanced Analytics', 'Stripe Billing Integration', 'Custom UI Themes', 'Conversation History Export', 'Webhook Support'),
        ...exc('Subscriptions/Billing', 'Admin Dashboard', 'Deployment & Optimization'),
      ]},
      { price: 4500, delivery: '25–30 Days', revisions: 15, features: [
        ...inc('Complete SaaS Product', 'Advanced AI Pipelines', 'Authentication', 'Subscriptions', 'Billing', 'Database', 'Admin Dashboard', 'Deployment & Optimization', 'Full Multimodal AI Agent', 'Enterprise Knowledge Base', 'All Platform Widgets', 'Context Memory + Learning', 'Full Integration Suite', 'Voice + Video Interface', 'Multi-Language (40+ langs)', 'Calendar + Task Management', 'Custom Admin Dashboard', 'Full API + Webhook Access', 'Fine-Tuned Model Training', 'Custom Prompt Engineering', 'Multi-Agent Orchestration', 'Document Processing (PDF/DOC)', 'Image Understanding', 'Code Generation & Review', 'Data Analytics & Insights', 'Predictive Modeling', 'Workflow Automation', 'Zapier/Make Integrations', 'SOC2 Compliance Ready', 'GDPR Compliance Tools'),
      ]},
    ],
  },
  {
    slug: 'ai-voice-agent', title: 'AI Voice Agent & Multilingual Bot', badge: 'AI & TECH',
    desc: 'Real-time WebRTC voice agent, multilingual (40+ languages), speech synthesis & API integration.',
    tiers: [
      { price: 1500, delivery: '12–15 Days', revisions: 2, features: [
        ...inc('AI Voice Agent', 'Basic Speech Recognition', 'English/Urdu Support', 'Simple Conversation Flow', 'Chat-Based AI Assistant', 'Knowledge Base Training', 'Website Widget Embed', 'FAQ Auto-Responses', 'Email Integration', 'Basic Voice Interface (STT)', 'English + Spanish Voices', 'Floating Widget UI', 'Basic Conversation Memory', 'Cloud Deployment'),
        ...exc('WebRTC', 'Multilingual (40+)', 'API Integration', 'Analytics'),
      ]},
      { price: 2800, delivery: '18–24 Days', revisions: 5, features: [
        ...inc('WebRTC Voice Agent', 'Multilingual Support', 'Custom Conversation Flows', 'API Integration', 'Speech Synthesis', 'Full Voice Agent (STT + TTS)', 'Advanced Knowledge Base', 'Website + Mobile Widget', 'Smart FAQ + Context Memory', 'Email + Slack Integration', 'WebRTC Low-Latency Streaming', 'Multi-Language (10+ langs)', 'Custom Voice Cloning (1 voice)', 'Conversation Transcripts', 'Analytics Dashboard', 'Call Recording & Playback', 'Sentiment Analysis', 'Custom Wake Words', 'Webhook Notifications'),
        ...exc('40+ Languages', 'Automated Workflows', 'Analytics/Dashboard'),
      ]},
      { price: 4500, delivery: '25–30 Days', revisions: 15, features: [
        ...inc('Advanced Real-Time Voice Agent', '40+ Languages', 'Speech Synthesis', 'WebRTC', 'API Integrations', 'Automated Workflows', 'Analytics/Dashboard', 'Full Multimodal Voice Agent', 'Enterprise Knowledge Base', 'All Platform Widgets', 'Context Memory + Learning', 'Full Integration Suite', 'WebRTC + Phone + SIP', 'Multi-Language (40+ langs)', 'Twilio Phone Call Dialing', 'Custom Admin Dashboard', 'Full API + Webhook Access', 'Custom Voice Cloning (5 voices)', 'Emotion-Aware TTS', 'Accent Customization', 'Call Routing & IVR', 'Call Queuing System', 'CRM Integration (Salesforce)', 'Live Agent Handoff', 'Real-time Call Analytics', 'AI-Powered Call Summaries', 'Compliance Recording', 'HIPAA Ready', 'SOC2 Compliance'),
      ]},
    ],
  },
  {
    slug: 'game-dev', title: 'Android & Unreal Game Development', badge: 'GAME DEV',
    desc: 'Full 2D/3D game development for Android Play Store & PC/Steam using Unreal Engine 5 & Unity.',
    tiers: [
      { price: 8000, delivery: '20–25 Days', revisions: 2, features: [
        ...inc('Playable Game Prototype', 'Core Gameplay Loop', 'Basic UI', 'Basic 2D/3D Assets', 'Android Build', '2D Mobile Game Prototype', 'Core Gameplay Mechanics', '5 Game Levels', 'Basic UI/HUD', 'Google Play Store Deploy', 'Basic Sound Effects', 'Simple Character Animation', 'Score/Points System', 'Basic Tutorial Level', 'App Icon & Store Assets'),
        ...exc('Multiple Gameplay Systems', 'Sound Integration', 'Multiplayer/API', 'Steam-Ready'),
      ]},
      { price: 18000, delivery: '25–30 Days', revisions: 5, features: [
        ...inc('Complete Small-Scale Game', 'Multiple Gameplay Systems', 'UI/HUD', 'Sound Integration', 'Optimization', 'Android/PC Build', '3D Game (Unity/Unreal)', 'Full Gameplay Systems', '10+ Game Levels', 'Full UI/HUD + Menus', 'Play Store + Steam Deploy', '3D Graphics + Shaders', 'Local Multiplayer', 'Achievement System', 'Leaderboards (Local)', 'Sound Design (10 tracks)', 'Particle Effects', 'Character Progression', 'Save/Load System'),
        ...exc('Full-Scale Game', 'AI', 'Multiplayer/API', 'Advanced Environments'),
      ]},
      { price: 35000, delivery: '30 Days', revisions: 15, features: [
        ...inc('Full-Scale 2D/3D Game', 'Advanced Gameplay Systems', 'AI', 'Environments', 'UI', 'Multiplayer/API Support', 'Optimization', 'Play Store/Steam-Ready Build', 'Full 3D AAA-Quality Game', 'Complete Game Systems', '20+ Levels + Boss Fights', 'Full UI/HUD + Settings', 'Play Store + Steam + Epic', 'UE5 Nanite/Lumen Graphics', 'Online Multiplayer Netcode', 'IAP + Battle Pass System', 'Custom HLSL/PBR Shaders', '6-Month Post-Launch Support', 'Voice Acting Integration', 'Original Soundtrack (20+ tracks)', 'Cutscene System', 'Quest/Mission System', 'Inventory & Crafting', 'Skill Tree System', 'Photo Mode', 'Mod Support', 'Cloud Saves', 'Cross-Platform Play', 'Anti-Cheat System', 'Server Infrastructure'),
      ]},
    ],
  },
];

export const getServicePricing = (slug: string): ServicePricing | undefined =>
  SERVICE_PRICING.find(s => s.slug === slug.toLowerCase().trim());