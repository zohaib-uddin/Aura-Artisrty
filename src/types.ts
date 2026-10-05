/* introduced by prompt six */
/* introduced by prompt seven */
/* introduced by prompt eight */
export interface ServiceProcessStep {
  number: string;
  title: string;
  description: string;
  iconName: string;
}

/* introduced by prompt eight */
/* introduced by prompt nine */
export interface FurryCharacterItem {
  id: string;
  title: string;
  species: 'fox' | 'dragon' | 'cat' | 'wolf' | 'shark' | 'deer';
  rarity: 'COMMON' | 'RARE' | 'EPIC' | 'LEGENDARY' | 'MYTHIC';
  upvotes: number;
  avatarIcon: string;
  bgGradient: string;
  traits: { trait_type: string; value: string }[];
  bustPriceUSD: number;
  fullBodyAddonUSD: number;
  chibiAddonUSD: number;
}

export interface ComicCoverItem {
  id: string;
  issueNumber: string;
  title: string;
  genreTag: string;
  rarity: string;
  coverPriceUSD: number;
  pagePriceUSD: number;
  bgGradient: string;
  upvotes: number;
  panelsPreview: { panelNum: number; caption: string; speechBubble: string }[];
}

export interface EBookSpineItem {
  id: string;
  title: string;
  author: string;
  genreTag: string;
  spineHeightPx: number;
  spineSkin: string;
  trimSize: string;
  pageCount: number;
  coverPriceUSD: number;
  interiorSpreadUSD: number;
  deliverables: string[];
  upvotes: number;
}

export interface IndieGamePackItem {
  id: string;
  title: string;
  genreTag: string;
  contentCount: string;
  rarity: string;
  packPriceUSD: number;
  characterSheetPriceUSD: number;
  bgGradient: string;
  previewAtlas: string[];
  upvotes: number;
}

export interface NFTBustItem {
  id: string;
  name: string;
  group: 'Bull' | 'Bull 2' | 'Female' | 'Male' | 'Mermaid' | 'Monkey';
  rarity: 'COMMON' | 'RARE' | 'EPIC' | 'LEGENDARY' | 'MYTHIC';
  bgGradient: string;
  avatarIcon: string;
  traits: {
    background: string;
    armor: string;
    visor: string;
    chain: string;
    aura: string;
  };
  jsonMetadata: string;
  upvotes: number;
}

export interface NFTCollectionGroup {
  id: string;
  title: string;
  groupKey: 'Bull' | 'Bull 2' | 'Female' | 'Male' | 'Mermaid' | 'Monkey';
  supply: string;
  rarityBadge: string;
  items: NFTBustItem[];
}

export interface StreamOverlayScene {
  id: string;
  title: string;
  sceneType: 'Starting Soon' | 'Right Back' | 'Ending Soon' | 'Intermission' | 'Gameplay HUD' | 'Just Chatting' | 'Alert Stack' | 'Offline';
  isAnimated: boolean;
  staticPrice: number;
  animatedPrice: number;
  previewSkin: string;
  layoutBlocks: string[];
  contentsList: string[];
}

export interface MarketingPackageItem {
  id: string;
  title: string;
  platform: 'Twitter/X' | 'Facebook' | 'Instagram' | 'Full Stack';
  monthlyPrice: number;
  features: string[];
  badge?: string;
}

export interface MarketingCampaignItem {
  id: string;
  title: string;
  client: string;
  platform: 'Meta' | 'TikTok' | 'X' | 'YouTube';
  beforeStat: string;
  afterStat: string;
  metricLabel: string;
  gradientSkin: string;
  summary: string;
  tactics: string[];
}

/* introduced by prompt seven */
export interface EmoteTileItem {
  id: string;
  name: string;
  family: 'laugh' | 'rage' | 'cry' | 'cool' | 'love' | 'hype';
  variant: string;
  isAnimated?: boolean;
  rarity?: 'RARE' | 'EPIC' | 'LEGENDARY';
  expressionDetails: string;
  bgColor: string;
}

export interface ChannelBannerItem {
  id: string;
  channelName: string;
  tagline: string;
  socials: string[];
  gradientSkin: string;
  upvotes: number;
}

export interface TattooInkItem {
  id: string;
  title: string;
  placement: string;
  svgType: 'compass' | 'mandala' | 'wings' | 'dragon' | 'clock' | 'hourglass' | 'script' | 'dagger';
  styleCategory: string;
  description: string;
}

export interface GarmentMockupItem {
  id: string;
  title: string;
  type: 'hoodie' | 'tee' | 'cap' | 'long-sleeve';
  inkDesignId: string;
  availableColors: string[];
  fabricNotes: string;
  priceAddon: number;
  upvotes: number;
}

export interface ServicePortfolioItem {
  id: string;
  title: string;
  category: string;
  rarity: 'LEGENDARY' | 'EPIC' | 'MYTHIC';
  upvotes: number;
  challenge: string;
  solution: string;
  stack: string[];
  timeline: string;
  gradientSkin: string;
  layoutVariant: 'hero-center' | 'split' | 'grid';
}

export interface LogoWallItem {
  id: string;
  brandName: string;
  industry: string;
  year: string;
  spanClass?: string;
  rotationDeg: number;
  gradientSkin: string;
  deliverables: string[];
  monogram: string;
}

export interface MascotItem {
  id: string;
  name: string;
  role: string;
  rarity: 'LEGENDARY' | 'EPIC' | 'MYTHIC';
  gradientArmor: string;
  upvotes: number;
  poseVariants: string[];
  rigOptions: string;
}

export interface ServiceMood {
  primaryGlow: string;
  secondaryGlow: string;
  particleGlyphs: string[];
  gridStyle: 'blueprint' | 'cyber' | 'dots' | 'hex' | 'synth' | 'spotlight';
}

export interface AuraService {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  gradient: 'nebula' | 'aurora' | 'sunset' | 'gold' | 'blurple';
  iconName: string;
  priceRange: string;
  popular?: boolean;
  badge?: string;

  // Universal Service System Fields (Prompt 5 & 6)
  heroCopy?: string;
  briefParagraphs?: string[];
  process?: ServiceProcessStep[];
  packages?: WebsiteTier[] | null;
  portfolio?: ServicePortfolioItem[];
  faq?: FaqItem[];
  mood?: ServiceMood;
  logoWall?: LogoWallItem[];
  mascots?: MascotItem[];
  
  // Prompt Seven Extensions
  emoteTiles?: EmoteTileItem[];
  channelBanners?: ChannelBannerItem[];
  tattooItems?: TattooInkItem[];
  garments?: GarmentMockupItem[];

  // Prompt Eight Extensions
  nftCollections?: NFTCollectionGroup[];
  streamOverlayScenes?: StreamOverlayScene[];
  marketingPackages?: MarketingPackageItem[];
  marketingCampaigns?: MarketingCampaignItem[];

  // Prompt Nine Extensions
  furryCharacters?: FurryCharacterItem[];
  comicCovers?: ComicCoverItem[];
  ebookSpines?: EBookSpineItem[];
  indieGamePacks?: IndieGamePackItem[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'All' | 'Avatar PFP' | 'Furry Overlay' | 'Twitch HUD' | 'Stream Gear' | 'Cyber Avatar';
  imageUrl: string;
  rarity: 'MYTHIC' | 'LEGENDARY' | 'RARE' | 'EPIC';
  tags: string[];
  likes: number;
  isLiked?: boolean;
  price: string;
  format: string;
  description: string;
}

export interface ShopItem {
  id: string;
  title: string;
  category: string;
  price: number;
  rating: number;
  reviewsCount: number;
  imageUrl: string;
  featured?: boolean;
  ribbon?: string;
  tags: string[];
  specs: string[];
}

export interface Testimonial {
  id: string;
  author: string;
  avatarUrl: string;
  role: string;
  roleBadge: 'ART DIRECTOR' | 'MOD' | 'VIP' | 'VERIFIED' | 'CREATOR';
  gradientUsername: string;
  timestamp: string;
  content: string;
  stars: number;
  karma: number;
  upvoted?: boolean;
  reactions: { emoji: string; count: number; active?: boolean }[];
}

export interface CartItem {
  id: string;
  shopItemId: string;
  title: string;
  price: number;
  quantity: number;
  category: string;
  imageUrl: string;
}

export interface AuraPreferences {
  calmMode: boolean;
  reducedMotion: boolean;
  soundEnabled: boolean;
  karmaVotes: Record<string, boolean>; // testimonialId -> isUpvoted
  likedGalleryItems: Record<string, boolean>; // galleryItemId -> isLiked
  cart: CartItem[];
  cookieConsent: 'all' | 'essential' | null;
  hasSeenDiscount: boolean;
  loyaltyPoints: number;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message: string;
  duration?: number;
}

export interface ConfiguratorState {
  shape: 'sphere' | 'torus' | 'icosahedron' | 'crystal';
  color: string;
  speed: number;
  qualityTier: 'standard' | 'pro' | 'custom';
  spatialSound: boolean;
  wireframe: boolean;
}

// Pricing Page Types
export type RateCategory = 'All' | 'Branding' | 'Stream' | 'Art' | 'Motion' | 'Development' | 'Books & Comics';

export interface RateMenuItem {
  id: string;
  label: string;
  category: RateCategory;
  price: number;
  popularTag?: boolean;
  rarityChip?: 'Epic' | 'Legendary';
}

export interface WebsiteTier {
  id: string;
  name: string;
  classTag: string;
  price: number;
  isMostBoarded?: boolean;
  accentColor: 'cyan' | 'orange' | 'purple';
  features: string[];
}

export interface StreamBundle {
  id: string;
  title: string;
  price: number;
  originalPrice?: number;
  saveBadge?: string;
  description: string;
  image: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

// Knowledge Base & Contact Types
export interface KbItem {
  id: string;
  keywords: string[];
  answer: string | ((rateMenu: RateMenuItem[]) => string);
  linkChip?: {
    label: string;
    type: 'pricing' | 'contact' | 'services' | 'discord' | 'reddit' | 'whatsapp' | 'email' | 'prefill_contact' | 'shop' | 'kits';
    url?: string;
  };
}

export interface StudioLocation {
  id: string;
  country: string;
  address: string;
  email: string;
  phone: string;
  whatsapp: string;
  mapEmbedUrl: string;
}

export interface SocialLink {
  id: string;
  name: string;
  url: string;
  iconName: string;
  glowColor: string;
  hoverColor: string;
  ariaLabel: string;
}

export interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  time: string;
  chips?: {
    label: string;
    type: 'pricing' | 'contact' | 'services' | 'discord' | 'reddit' | 'whatsapp' | 'email' | 'prefill_contact' | 'shop' | 'kits';
    url?: string;
  }[];
}

// About Page Types
export interface MilestoneItem {
  year: string;
  badge: string;
  title: string;
  description: string;
  iconName: 'spark' | 'rocket' | 'chip' | 'globe' | 'brain';
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  roleBadge: string;
  roleTagColor: 'gold' | 'violet' | 'pink' | 'cyan';
  bio: string;
  avatarUrl: string;
  socials: { twitter?: string; discord?: string; github?: string; artstation?: string };
}

export interface DiscordValueItem {
  id: string;
  title: string;
  content: string;
  emoji: string;
  reactionsCount: number;
  karma: number;
}

export interface AwardItem {
  id: string;
  title: string;
  year: string;
  iconName: string;
  category: string;
}

export interface ToolItem {
  name: string;
  category: string;
  categoryColor: string;
}

// Legacy Starter Template Types
export type TabType = 'studio' | 'palette' | 'design-system' | 'gallery' | 'ai-inspirator' | string;

export interface ColorStop {
  id: string;
  hex: string;
  position: number;
}

export interface Palette {
  id: string;
  name: string;
  category: 'aura' | 'monochrome' | 'vibrant' | 'pastel' | 'cyber' | 'earth';
  colors: string[];
  stops?: ColorStop[];
  description?: string;
  likes?: number;
}

export type BrushType = 
  | 'aura-flow' 
  | 'geometric-prism' 
  | 'celestial-stardust' 
  | 'calligraphic-ink' 
  | 'fluid-marble' 
  | 'kaleidoscope-symmetry';

export interface BrushSettings {
  type: BrushType;
  size: number;
  opacity: number;
  softness: number;
  flowRate: number;
  blendMode: GlobalCompositeOperation;
  color: string;
  secondaryColor: string;
  symmetryFolds: number;
  particleDensity: number;
  smoothing: boolean;
}

export interface CanvasLayer {
  id: string;
  name: string;
  visible: boolean;
  locked: boolean;
  opacity: number;
  blendMode: GlobalCompositeOperation;
}

export interface GenerativeAlgorithmParams {
  algorithm: 'cosmic-nebula' | 'geometric-harmony' | 'aura-waveform' | 'organic-growth' | 'cyber-grid' | 'chrono-lattice';
  speed: number;
  complexity: number;
  scale: number;
  turbulence: number;
  palette: string[];
  particleCount: number;
  symmetry: number;
  seed: number;
}

export interface Artwork {
  id: string;
  title: string;
  author: string;
  createdAt: string;
  thumbnailUrl?: string;
  dataUrl?: string;
  palette: string[];
  brushUsed: BrushType;
  likes: number;
  tags: string[];
  description: string;
  algorithmParams?: GenerativeAlgorithmParams;
}

export interface AccessibilityResult {
  contrastRatio: number;
  passAA: boolean;
  passAAA: boolean;
  passAALarge: boolean;
  passAAALarge: boolean;
  suggestion?: string;
}

export interface ColorBlindnessSim {
  type: 'protanopia' | 'deuteranopia' | 'tritanopia' | 'achromatopsia';
  name: string;
  hexOutput: string;
}

export interface DesignToken {
  category: string;
  name: string;
  value: string;
  description: string;
}

/* introduced by prompt ten */
export interface KitItem {
  id: string;
  title: string;
  category: '3D Avatars' | 'Stream Overlays' | 'Emotes & SFX' | 'Audio Packs';
  price: number;
  popular?: boolean;
  color: string;
  iconName: string;
  specs: string[];
  description: string;
}

export interface CheckoutOrder {
  items: { title: string; price: number; quantity: number }[];
  subtotal: number;
  discountAmount: number;
  total: number;
  couponCode?: string;
  loyaltyEarned: number;
  isBundle?: boolean;
}


