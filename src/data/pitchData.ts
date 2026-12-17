export interface SlideMeta {
  id: number;
  slug: string;
  shortTitle: string;
  title: string;
  category: string;
  theme: 'dark' | 'light' | 'ivory';
}

export const SLIDES: SlideMeta[] = [
  { id: 1, slug: 'opening', shortTitle: 'Opening', title: 'Selling the Unsellable', category: 'Pitch Opening', theme: 'dark' },
  { id: 2, slug: 'market-paradox', shortTitle: 'Market Paradox', title: 'The Market Paradox', category: 'Category Diagnosis', theme: 'ivory' },
  { id: 3, slug: 'untapped-customer', shortTitle: 'Customer', title: 'The Untapped Customer', category: 'First-Time Independent Cook', theme: 'light' },
  { id: 4, slug: 'product-innovation', shortTitle: 'Dish Pouches', title: 'The Product Innovation', category: 'Proposed Concepts', theme: 'dark' },
  { id: 5, slug: 'strategic-breakthrough', shortTitle: 'Breakthrough', title: 'The Strategic Breakthrough', category: 'Blue Ocean Repositioning', theme: 'ivory' },
  { id: 6, slug: 'marketing-engine', shortTitle: 'Marketing Engine', title: 'The Marketing Engine', category: 'Go-To-Market & Behavioral Triggering', theme: 'light' },
  { id: 7, slug: 'viral-campaign', shortTitle: 'Viral Campaign', title: 'The Viral Campaign', category: 'Swaad Follows My Brother', theme: 'dark' },
  { id: 8, slug: 'flywheel', shortTitle: 'Flywheel', title: 'Distribution & Retention Flywheel', category: 'Habit & Ecosystem Loop', theme: 'ivory' },
  { id: 9, slug: 'financial-case', shortTitle: 'Financial Case', title: 'The Financial Case', category: 'Unit Economics & Pilot Model', theme: 'light' },
  { id: 10, slug: 'validation-plan', shortTitle: 'Validation', title: 'The Validation Plan', category: 'Stage-Gate Research', theme: 'ivory' },
  { id: 11, slug: 'investment-thesis', shortTitle: 'Thesis', title: 'The Investment Thesis', category: 'Why Back This Pilot', theme: 'light' },
  { id: 12, slug: 'closing', shortTitle: 'Closing', title: 'Closing — Mantra Masala', category: 'Future Vision', theme: 'dark' },
];

export const ASSETS = {
  heroSplitMasala: '/src/assets/images/hero_split_masala_1797504612967.jpg',
  pouchLineup5: '/src/assets/images/pouch_lineup_5_1797504614297.jpg',
  personaGurugramCook: '/src/assets/images/persona_gurugram_cook_1797504615316.jpg',
  campaignPodcastFrame: '/src/assets/images/campaign_podcast_frame_1797504615901.jpg',
  campaignCourtroomFrame: '/src/assets/images/campaign_courtroom_frame_1797504616410.jpg',
  campaignReceiptFrame: '/src/assets/images/campaign_receipt_frame_1797504616468.jpg',
};

export interface DishPouch {
  id: string;
  nameLine1: string;
  nameLine2: string;
  fullLabel: string;
  subtitle: string;
  heatLabel: string;
  heatLevel: number;
  gradientClass: string;
  borderClass: string;
  isLightText: boolean;
  accentColor: string;
  badgeBg: string;
  badgeText: string;
  steps: string[];
  cookTime: string;
  pairing: string;
  recipeSummary: string;
}

export const DISH_POUCHES: DishPouch[] = [
  {
    id: 'anda',
    nameLine1: 'ANDA,',
    nameLine2: 'BHAI',
    fullLabel: 'ANDA, BHAI',
    subtitle: 'Egg Masala · 15g',
    heatLabel: 'Med Heat',
    heatLevel: 2,
    gradientClass: 'from-[#EAB308] via-[#CA8A04] to-[#713F12]',
    borderClass: 'border-[#FDE047]/40',
    isLightText: false,
    accentColor: '#FDE047',
    badgeBg: '#EAB308',
    badgeText: '#141210',
    steps: ['1. Oil', '2. Eggs', '3. Pouch', '4. Serve'],
    cookTime: '6 mins',
    pairing: '4 eggs or 2-egg bhurji / omelette',
    recipeSummary: 'Heat 1 tbsp oil, scramble or crack 4 eggs, empty one full Anda, Bhai pouch, toss for 60 seconds and plate hot.',
  },
  {
    id: 'paneer',
    nameLine1: 'PANEER,',
    nameLine2: 'BHAI',
    fullLabel: 'PANEER, BHAI',
    subtitle: 'Paneer Masala · 20g',
    heatLabel: 'Med Heat',
    heatLevel: 2,
    gradientClass: 'from-[#F97316] via-[#EA580C] to-[#7C2D12]',
    borderClass: 'border-[#FDBA74]/40',
    isLightText: true,
    accentColor: '#FDBA74',
    badgeBg: '#E85D04',
    badgeText: '#FFFFFF',
    steps: ['1. Butter', '2. Paneer', '3. Pouch', '4. Serve'],
    cookTime: '8 mins',
    pairing: '200g cubed paneer + splash of water',
    recipeSummary: 'Saute 200g paneer cubes in butter, stir in Paneer, Bhai pouch with half a cup of water, simmer 3 mins until glossy.',
  },
  {
    id: 'chicken',
    nameLine1: 'CHICKEN,',
    nameLine2: 'BHAI',
    fullLabel: 'CHICKEN, BHAI',
    subtitle: 'Chicken Masala · 25g',
    heatLabel: 'Hot',
    heatLevel: 3,
    gradientClass: 'from-[#DC2626] via-[#9E1B1B] to-[#450A0A]',
    borderClass: 'border-[#FCA5A5]/40',
    isLightText: true,
    accentColor: '#FCA5A5',
    badgeBg: '#9E1B1B',
    badgeText: '#FFFFFF',
    steps: ['1. Sear', '2. Pouch', '3. Simmer', '4. Serve'],
    cookTime: '14 mins',
    pairing: '300g boneless chicken + 1 tbsp oil',
    recipeSummary: 'Sear 300g chicken pieces until golden, coat with the Chicken, Bhai pouch, cover and simmer 10 mins until tender.',
  },
  {
    id: 'maggi',
    nameLine1: 'MAGGI,',
    nameLine2: 'BHAI',
    fullLabel: 'MAGGI, BHAI',
    subtitle: 'Noodle Masala · 12g',
    heatLabel: 'Zesty',
    heatLevel: 2,
    gradientClass: 'from-[#F59E0B] via-[#D97706] to-[#78350F]',
    borderClass: 'border-[#FDE68A]/40',
    isLightText: false,
    accentColor: '#FDE68A',
    badgeBg: '#F59E0B',
    badgeText: '#141210',
    steps: ['1. Boil', '2. Pouch', '3. Toss', '4. Eat'],
    cookTime: '4 mins',
    pairing: '2 noodle cakes + optional cheese or egg',
    recipeSummary: 'Boil noodles as usual, drop in the Maggi, Bhai sachet at the final minute for smoky street-style midnight masala.',
  },
  {
    id: 'dal',
    nameLine1: 'DAL,',
    nameLine2: 'BHAI',
    fullLabel: 'DAL, BHAI',
    subtitle: 'Dal Tadka Masala · 15g',
    heatLabel: 'Mild',
    heatLevel: 1,
    gradientClass: 'from-[#16A34A] via-[#15803D] to-[#14532D]',
    borderClass: 'border-[#86EFAC]/40',
    isLightText: true,
    accentColor: '#86EFAC',
    badgeBg: '#15803D',
    badgeText: '#FFFFFF',
    steps: ['1. Boil', '2. Ghee', '3. Pouch', '4. Tadka'],
    cookTime: '7 mins',
    pairing: 'Cooked yellow dal + 1 tbsp ghee',
    recipeSummary: 'Warm 1 tbsp ghee in a small pan, bloom the Dal, Bhai pouch for 10 seconds, and pour straight over hot boiled dal.',
  },
];

export interface FlywheelStep {
  id: number;
  title: string;
  detail: string;
  rect: { x: number; y: number; width: number; height: number; fill: string; stroke?: string; textFill: string };
}

export const FLYWHEEL_STEPS: FlywheelStep[] = [
  {
    id: 1,
    title: '1. Q-Comm Discovery',
    detail: 'Appears right beside eggs, paneer, chicken, and instant noodles during 8 PM–Midnight searches.',
    rect: { x: 150, y: 24, width: 160, height: 36, fill: '#9E1B1B', textFill: '#FFFFFF' },
  },
  {
    id: 2,
    title: '2. ₹49 Trial Purchase',
    detail: 'Impulse-friendly 3-pouch pack drops into a 10-minute delivery basket with zero pantry commitment.',
    rect: { x: 305, y: 72, width: 142, height: 36, fill: '#FAF6F0', stroke: '#E85D04', textFill: '#1C1917' },
  },
  {
    id: 3,
    title: '3. Easy First Cook',
    detail: 'Picture-based 4-step instructions and 60s QR video deliver a reliable dinner on the very first try.',
    rect: { x: 320, y: 182, width: 134, height: 36, fill: '#FAF6F0', stroke: '#E85D04', textFill: '#1C1917' },
  },
  {
    id: 4,
    title: '4. Flatmate Referral',
    detail: 'Cooking in a shared flat is social — roommates taste the upgrade and ask what went into the pan.',
    rect: { x: 295, y: 290, width: 156, height: 36, fill: '#FAF6F0', stroke: '#E85D04', textFill: '#1C1917' },
  },
  {
    id: 5,
    title: '5. Shared Flat Box (₹199)',
    detail: '15 single-cook pouches plus a Split-the-Bill card convert one trial cook into a monthly household habit.',
    rect: { x: 150, y: 340, width: 160, height: 36, fill: '#E85D04', textFill: '#FFFFFF' },
  },
  {
    id: 6,
    title: '6. Repeat Purchase',
    detail: 'Weekly staple replenishment stabilizes retention without requiring a legacy spice jar collection.',
    rect: { x: 10, y: 290, width: 148, height: 36, fill: '#FAF6F0', stroke: '#9E1B1B', textFill: '#1C1917' },
  },
  {
    id: 7,
    title: '7. Dish UGC Shares',
    detail: 'Shareable late-night plates and Receipt Wars banter drive organic social proof among peers.',
    rect: { x: 6, y: 182, width: 138, height: 36, fill: '#FAF6F0', stroke: '#9E1B1B', textFill: '#1C1917' },
  },
  {
    id: 8,
    title: '8. New User Discovery',
    detail: 'Peer recommendations and creator clips feed fresh first-time independent cooks back into quick-commerce.',
    rect: { x: 12, y: 72, width: 148, height: 36, fill: '#FAF6F0', stroke: '#9E1B1B', textFill: '#1C1917' },
  },
];
