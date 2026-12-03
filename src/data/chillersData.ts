export type FlavourId =
  | 'peach-and-mango'
  | 'ice-citrus-twist'
  | 'mzansi-sunrise'
  | 'tequila-sunrise-zero';

export interface ProductThemeTokens {
  bg: string;
  bgSecondary: string;
  surface: string;
  ink: string;
  inkMuted: string;
  accent: string;
  accentInk: string;
  border: string;
  patternTint: string;
  waveAsset?: string;
}

export interface ProductSpec {
  id: FlavourId;
  slug: FlavourId;
  name: string;
  shortName: string;
  category: string;
  isAlcoholic: boolean;
  alcoholLabel: string;
  abv: string;
  volume: string;
  tagline: string;
  description: string;
  tastingNotes: string[];
  packagingMotif: string;
  image: string;
  imageAlt: string;
  caffeineNotice?: string;
  approvalNotes?: string;
  theme: ProductThemeTokens;
}

export interface CampaignItem {
  id: string;
  year: string;
  title: string;
  category: string;
  summary: string;
  highlight: string;
  image?: string;
  imageAlt?: string;
}

export interface StockistPartner {
  id: string;
  name: string;
  countries: string[];
  channel: 'National Retailer' | 'Specialist Liquor' | 'Wholesale & Bulk' | 'Online Delivery';
  verifiedOnOfficialSite: boolean;
  notes: string;
}

export const BRAND_CONTACT = {
  email: 'thandiswa@chillerspunch.com',
  website: 'https://chillerspunch.com',
  instagram: 'https://www.instagram.com/chillerspunch/',
  instagramVerifiedHandle: true,
  xTwitter: 'https://x.com/ChillersPunch',
  tiktok: 'https://www.tiktok.com/@chillers.punch',
  youtubeEpisodeUrl: 'https://www.youtube.com/watch?v=ysunx5LTchY',
  youtubeEmbedId: 'ysunx5LTchY',
  awareOrgUrl: 'https://www.aware.org.za/',
  arbUrl: 'https://www.arb.org.za/The_Codes/',
};

export const PRODUCTS: ProductSpec[] = [
  {
    id: 'peach-and-mango',
    slug: 'peach-and-mango',
    name: 'Peach & Mango',
    shortName: 'Peach & Mango',
    category: 'Ready-to-Drink Spirit Cooler',
    isAlcoholic: true,
    alcoholLabel: 'Alcoholic Spirit Cooler · 18+ Only',
    abv: '5% Alc/Vol',
    volume: '440 ml',
    tagline: 'The flagship tropical blend that started the Chillers Punch movement.',
    description:
      'Indulge in the irresistible taste of Chillers Punch, the ultimate spirit cooler. Bursting with the juicy goodness of sun-ripened peaches and exotic mangoes, this tantalizing blend takes your taste buds on a tropical adventure.',
    tastingNotes: ['Sun-ripened Peach', 'Exotic Mango', 'Crisp Spirit Finish'],
    packagingMotif: 'Halftone sun bursts, cyan ribbon, and monochrome comic stripes.',
    image: '/assets/official/peach-mango.webp',
    imageAlt:
      'Official 440 ml Chillers Punch Peach & Mango Spirit Cooler can featuring comic speech-bubble logo, orange, yellow, and cyan halftone artwork',
    approvalNotes:
      'Full ingredient list and nutritional panel require final brand sign-off before production launch.',
    theme: {
      bg: '#E8561A',
      bgSecondary: '#C8420E',
      surface: '#FFF6ED',
      ink: '#0B0B0D',
      inkMuted: '#4A2B1D',
      accent: '#F7C61F',
      accentInk: '#0B0B0D',
      border: '#0B0B0D',
      patternTint: 'rgba(11, 11, 13, 0.14)',
      waveAsset: '/assets/official/wave-peach.webp',
    },
  },
  {
    id: 'ice-citrus-twist',
    slug: 'ice-citrus-twist',
    name: 'Ice Citrus Twist',
    shortName: 'Ice Citrus',
    category: 'Ready-to-Drink Spirit Cooler',
    isAlcoholic: true,
    alcoholLabel: 'Alcoholic Spirit Cooler · 18+ Only',
    abv: '5% Alc/Vol',
    volume: '440 ml',
    tagline: 'Where cool meets crisp with a frost-edged citrus lift.',
    description:
      'Where cool meets crisp. This refreshing mix is packed with a frosty edge and just the right splash of flavour to keep you vibing all day. Light, breezy, and perfectly chilled, it’s made for those easy moments when you want to keep things icy and smooth.',
    tastingNotes: ['Zesty Citrus', 'Frost-Edged Chill', 'Light & Breezy Finish'],
    packagingMotif: 'Faceted geometric shards in electric blue, ice cyan, silver, and deep navy.',
    image: '/assets/official/ice-citrus-twist.webp',
    imageAlt:
      'Official 440 ml Chillers Punch Ice Citrus Twist Spirit Cooler can with geometric blue, ice-blue, silver, and deep navy triangles',
    approvalNotes:
      'Full ingredient list and nutritional panel require final brand sign-off before production launch.',
    theme: {
      bg: '#135796',
      bgSecondary: '#0D1B4C',
      surface: '#F0F8FF',
      ink: '#0B0B0D',
      inkMuted: '#1E3A5F',
      accent: '#7CD0F4',
      accentInk: '#0B0B0D',
      border: '#0D1B4C',
      patternTint: 'rgba(13, 27, 76, 0.14)',
      waveAsset: '/assets/official/wave-ice.webp',
    },
  },
  {
    id: 'mzansi-sunrise',
    slug: 'mzansi-sunrise',
    name: 'Mzansi Sunrise',
    shortName: 'Mzansi Sunrise',
    category: 'Ready-to-Drink Spirit Cooler',
    isAlcoholic: true,
    alcoholLabel: 'Alcoholic Spirit Cooler · 18+ Only',
    abv: '5% Alc/Vol',
    volume: '440 ml',
    tagline: 'Smooth spirit, succulent orange, and grenadine warmth.',
    description:
      'A taste of smooth spirit, succulent orange, and the sweetness of grenadine make this tropical blend your passport to a Mzansi paradise. Elevate your chill session with this vibrant and refreshing drink.',
    tastingNotes: ['Succulent Orange', 'Sweet Grenadine', 'Smooth Spirit'],
    packagingMotif: 'Crimson sunburst rays, coral waves, and black tropical palm silhouettes.',
    image: '/assets/official/mzansi-sunrise.webp',
    imageAlt:
      'Official 440 ml Chillers Punch Mzansi Sunrise Spirit Cooler can with crimson red, coral pink rays, and black tropical palm silhouettes',
    approvalNotes:
      'Full ingredient list and nutritional panel require final brand sign-off before production launch.',
    theme: {
      bg: '#C81D34',
      bgSecondary: '#8F1123',
      surface: '#FFF3F5',
      ink: '#0B0B0D',
      inkMuted: '#4A1821',
      accent: '#F7798E',
      accentInk: '#0B0B0D',
      border: '#0B0B0D',
      patternTint: 'rgba(11, 11, 13, 0.14)',
      waveAsset: '/assets/official/wave-sunrise.webp',
    },
  },
  {
    id: 'tequila-sunrise-zero',
    slug: 'tequila-sunrise-zero',
    name: 'Tequila Sunrise Zero Alcohol',
    shortName: 'Zero Alcohol',
    category: 'Non-Alcoholic Flavoured Cooler',
    isAlcoholic: false,
    alcoholLabel: 'Non-Alcoholic · 0.0% Alcohol',
    abv: '0.0% Alc/Vol',
    volume: '440 ml',
    tagline: 'Zero alcohol refreshment with bold sunrise citrus flavour.',
    description:
      'Experience the perfect blend of smooth flavours with non-alcoholic Tequila Sunrise: A refreshing blend of tequila flavouring, zesty orange, and the sweetness of grenadine.',
    tastingNotes: ['Zesty Orange', 'Grenadine Sweetness', 'Tequila Flavouring (0.0% Alcohol)'],
    packagingMotif: 'Brushed silver-white canvas, crimson bursts, and black tropical palms.',
    image: '/assets/official/tequila-sunrise-zero.webp',
    imageAlt:
      'Official 440 ml Chillers Punch Tequila Sunrise Zero Alcohol can featuring white brushed metal finish, red sunburst accents, and palm silhouettes',
    caffeineNotice: 'High caffeine content (labelled on official can packaging).',
    approvalNotes:
      'Exact caffeine mg/100ml advisory copy and full nutritional table require final brand sign-off before production launch.',
    theme: {
      bg: '#EAECEF',
      bgSecondary: '#D4D8DF',
      surface: '#FFFFFF',
      ink: '#0B0B0D',
      inkMuted: '#3F424A',
      accent: '#D92038',
      accentInk: '#FFFFFF',
      border: '#0B0B0D',
      patternTint: 'rgba(11, 11, 13, 0.10)',
      waveAsset: '/assets/official/wave-sunrise.webp',
    },
  },
];

export const STORY_PILLARS = [
  {
    number: '01',
    title: 'A Sip of History, A Taste of the Journey',
    copy: 'From humble beginnings, the support has always been there. Every milestone of Chillers Punch is rooted in the people who showed up, shared the story, and turned a grassroots digital community into a proudly South African household name.',
  },
  {
    number: '02',
    title: 'Built With Podcast and Chill',
    copy: 'Born alongside Podcast and Chill with MacG, the brand carries the unmistakable voice, humour, and street-level authenticity of the Chillers community—built independently in South Africa with long-term creative ownership.',
  },
  {
    number: '03',
    title: 'Inclusiveness & Shared Ownership',
    copy: 'Chillers Punch represents being part of something larger than a beverage: standing together, backing South African entrepreneurship, and remembering that community pride and personal ambition belong to the people.',
  },
];

export const CAMPAIGNS: CampaignItem[] = [
  {
    id: 'sasma-2024',
    year: '2024',
    title: 'SASMA Winner — Popular Business on Social Media',
    category: 'Recognition',
    summary:
      'Nominated and crowned Winner for Popular Business on Social Media at the 2024 South African Social Media Awards (SASMA), reflecting the organic momentum of the Chillers community nationwide.',
    highlight: '2024 SASMA Winner',
    image: '/assets/official/sasma-2024.webp',
    imageAlt:
      'Official 2024 South African Social Media Awards winner graphic naming Chillers Punch as Popular Business on Social Media',
  },
  {
    id: 'bbm-s5',
    year: '2025',
    title: 'Big Brother Mzansi Season 5 Sponsorship',
    category: 'National Broadcast',
    summary:
      'Chillers Punch landed its first major alcohol sponsorship with Big Brother Mzansi Season 5, partnering with one of South Africa’s most watched youth-culture television broadcasts.',
    highlight: 'First Major Broadcast Sponsorship',
  },
  {
    id: 'brand-ambassadors',
    year: '2025',
    title: 'Brand Ambassador Programme',
    category: 'Community Talent',
    summary:
      'Launched the brand’s inaugural ambassador campaign featuring Big Brother Mzansi Season 5 housemates Uyanda Hlangabezo and Bokang Chephetsa (Beeekay).',
    highlight: 'Uyanda Hlangabezo & Bokang Chephetsa (Beeekay)',
  },
  {
    id: 'take-it-home',
    year: 'Festive',
    title: '“Take It Home” Festive Campaign',
    category: 'Community Initiative',
    summary:
      'A festive-season giveaway inviting supporters to share personal stories about bringing meaningful gifts home—focusing on household essentials like furniture, groceries, blankets, clothes, and kitchenware.',
    highlight: 'Community-Led Festive Giving',
  },
];

export const VERIFIED_REGIONS = [
  'All Regions',
  'South Africa',
  'Botswana',
  'Namibia',
  'Eswatini',
  'Lesotho',
] as const;

export const STOCKIST_CANDIDATES: StockistPartner[] = [
  {
    id: 'checkers',
    name: 'Checkers & Checkers Sixty60',
    countries: ['South Africa'],
    channel: 'National Retailer',
    verifiedOnOfficialSite: false,
    notes: 'Imported candidate; exact retailer-country relationship requires confirmation.',
  },
  {
    id: 'pick-n-pay',
    name: 'Pick n Pay Liquor',
    countries: ['South Africa', 'Namibia', 'Botswana', 'Eswatini'],
    channel: 'National Retailer',
    verifiedOnOfficialSite: false,
    notes: 'Imported candidate; exact retailer-country relationship requires confirmation.',
  },
  {
    id: 'shoprite',
    name: 'Shoprite LiquorShop',
    countries: ['South Africa', 'Namibia', 'Botswana', 'Eswatini', 'Lesotho'],
    channel: 'National Retailer',
    verifiedOnOfficialSite: false,
    notes: 'Imported candidate; exact retailer-country relationship requires confirmation.',
  },
  {
    id: 'tops-spar',
    name: 'TOPS at SPAR',
    countries: ['South Africa', 'Namibia', 'Botswana', 'Eswatini'],
    channel: 'National Retailer',
    verifiedOnOfficialSite: false,
    notes: 'Imported candidate; exact retailer-country relationship requires confirmation.',
  },
  {
    id: 'makro',
    name: 'Makro (Massmart)',
    countries: ['South Africa'],
    channel: 'Wholesale & Bulk',
    verifiedOnOfficialSite: false,
    notes: 'Imported candidate; exact retailer-country relationship requires confirmation.',
  },
  {
    id: 'boxer',
    name: 'Boxer Stores & Liquors',
    countries: ['South Africa'],
    channel: 'National Retailer',
    verifiedOnOfficialSite: true,
    notes: 'Official homepage links a Boxer nationwide availability announcement; checked 2026-12-02. Current branch stock not verified.',
  },
  {
    id: 'ok-foods',
    name: 'OK Foods & OK Liquor',
    countries: ['South Africa', 'Namibia'],
    channel: 'National Retailer',
    verifiedOnOfficialSite: false,
    notes: 'Imported candidate; exact retailer-country relationship requires confirmation.',
  },
  {
    id: 'blue-bottle',
    name: 'Blue Bottle Liquors',
    countries: ['South Africa'],
    channel: 'Specialist Liquor',
    verifiedOnOfficialSite: false,
    notes: 'Imported candidate; exact retailer-country relationship requires confirmation.',
  },
  {
    id: 'picardi-rebel',
    name: 'Picardi Rebel',
    countries: ['South Africa'],
    channel: 'Specialist Liquor',
    verifiedOnOfficialSite: false,
    notes: 'Imported candidate; exact retailer-country relationship requires confirmation.',
  },
  {
    id: 'prestons',
    name: 'Prestons Liquor',
    countries: ['South Africa'],
    channel: 'Specialist Liquor',
    verifiedOnOfficialSite: false,
    notes: 'Imported candidate; exact retailer-country relationship requires confirmation.',
  },
  {
    id: 'market-liquors',
    name: 'Market Liquors',
    countries: ['South Africa'],
    channel: 'Specialist Liquor',
    verifiedOnOfficialSite: false,
    notes: 'Imported candidate; exact retailer-country relationship requires confirmation.',
  },
  {
    id: 'overland',
    name: 'Overland Liquors',
    countries: ['South Africa'],
    channel: 'Wholesale & Bulk',
    verifiedOnOfficialSite: false,
    notes: 'Imported candidate; exact retailer-country relationship requires confirmation.',
  },
  {
    id: 'choppies',
    name: 'Choppies',
    countries: ['Botswana', 'South Africa', 'Namibia'],
    channel: 'National Retailer',
    verifiedOnOfficialSite: false,
    notes: 'Imported candidate; exact retailer-country relationship requires confirmation.',
  },
  {
    id: 'sefalana',
    name: 'Sefalana Liquor',
    countries: ['Botswana'],
    channel: 'Wholesale & Bulk',
    verifiedOnOfficialSite: false,
    notes: 'Imported candidate; exact retailer-country relationship requires confirmation.',
  },
];

// Only individually supported entries reach the public directory.
export const VERIFIED_STOCKISTS = STOCKIST_CANDIDATES.filter((partner) => partner.verifiedOnOfficialSite);
