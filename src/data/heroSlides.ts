import { PRODUCTS, type Product } from '@/data/products';

export type HeroMotif = 'champagne-prism' | 'water-ripples' | 'botanical-leaves';

export type HeroSlideSpec = {
  indexLabel: string;
  productSlug: string;
  collectionLabel: string;
  headlineLines: [
    { beforeItalic: string; italicWord?: string; afterItalic?: string },
    { beforeItalic: string; italicWord?: string; afterItalic?: string },
  ];
  shortDescription: string;
  highlights: [
    { label: string; value: string },
    { label: string; value: string },
  ];
  webpImage: string;
  fallbackImage: string;
  ambientWebp: string;
  ambientFallback: string;
  motif: HeroMotif;
  backgroundGradient: string;
  ambientGlowColor: string;
  accentColor: string;
  secondaryTint: string;
};

export type ResolvedHeroSlide = HeroSlideSpec & {
  product: Product;
};

const HERO_SLIDE_SPECS: HeroSlideSpec[] = [
  {
    indexLabel: '01',
    productSlug: 'glutofizz-effervescent-tablets',
    collectionLabel: 'Skin Glow & Collagen',
    headlineLines: [
      { beforeItalic: 'Daily radiance,' },
      { beforeItalic: 'effortlessly ', italicWord: 'dissolved.' },
    ],
    shortDescription:
      'L-Glutathione and structural Collagen paired with Vitamin C, Hyaluronic Acid, and Vitamin E in a light orange effervescent drink.',
    highlights: [
      { label: 'Key Actives', value: 'L-Glutathione & Collagen' },
      { label: 'Clean Label', value: 'Zero Added Sugar · 200 ml' },
    ],
    webpImage: '/images/studio/glutofizz.webp',
    fallbackImage: '/images/studio/glutofizz.jpg',
    ambientWebp: '/images/studio/ritual-fizz.webp',
    ambientFallback: '/images/studio/ritual-fizz.jpg',
    motif: 'champagne-prism',
    backgroundGradient:
      'radial-gradient(65% 75% at 34% 46%, #FAFAF8 0%, #F8F5EF 46%, #EDE2D2 100%)',
    ambientGlowColor: 'rgba(197, 164, 109, 0.24)',
    accentColor: '#C5A46D',
    secondaryTint: '#F8F5EF',
  },
  {
    indexLabel: '02',
    productSlug: 'electrofizz-electrolyte-hydration-tablets',
    collectionLabel: 'Hydration & Electrolytes',
    headlineLines: [
      { beforeItalic: 'Balanced hydration,' },
      { beforeItalic: 'crisp and ', italicWord: 'caffeine-free.' },
    ],
    shortDescription:
      'Five essential electrolytes—Sodium, Potassium, Magnesium, Chloride—with Energy B-vitamins in a light lemon-lime pour.',
    highlights: [
      { label: 'Mineral Profile', value: '5 Electrolytes + B-Vitamins' },
      { label: 'Formulation', value: 'Zero Sugar · Caffeine Free' },
    ],
    webpImage: '/images/studio/electrofizz.webp',
    fallbackImage: '/images/studio/electrofizz.jpg',
    ambientWebp: '/images/studio/ritual-fizz.webp',
    ambientFallback: '/images/studio/ritual-fizz.jpg',
    motif: 'water-ripples',
    backgroundGradient:
      'radial-gradient(65% 75% at 34% 46%, #FAFAF8 0%, #ECF4FB 46%, #DCECF8 100%)',
    ambientGlowColor: 'rgba(36, 76, 130, 0.16)',
    accentColor: '#244C82',
    secondaryTint: '#DCECF8',
  },
  {
    indexLabel: '03',
    productSlug: 'magnefizz-magnesium-glycinate-tablets',
    collectionLabel: 'Recovery & Relaxation',
    headlineLines: [
      { beforeItalic: 'Quiet evening ', italicWord: 'calm,' },
      { beforeItalic: 'in crisp mint-lime.' },
    ],
    shortDescription:
      'Gentle chelated Magnesium Glycinate (250mg) with amino acid L-Theanine (100mg) and Vitamin B6 designed for evening wind-down.',
    highlights: [
      { label: 'Chelated Form', value: 'Magnesium Glycinate 250mg' },
      { label: 'Evening Routine', value: 'L-Theanine 100mg · 45 min pre-bed' },
    ],
    webpImage: '/images/studio/magnefizz.webp',
    fallbackImage: '/images/studio/magnefizz.jpg',
    ambientWebp: '/images/studio/brand-story.webp',
    ambientFallback: '/images/studio/brand-story.jpg',
    motif: 'botanical-leaves',
    backgroundGradient:
      'radial-gradient(65% 75% at 34% 46%, #FAFAF8 0%, #EAF0EA 48%, #DCE6DC 100%)',
    ambientGlowColor: 'rgba(115, 138, 116, 0.22)',
    accentColor: '#4E6B52',
    secondaryTint: '#DCE6DC',
  },
  {
    indexLabel: '04',
    productSlug: 'biotinfizz-hair-skin-nails-tablets',
    collectionLabel: 'Hair, Skin & Keratin',
    headlineLines: [
      { beforeItalic: 'Nourish keratin' },
      { beforeItalic: 'with plant ', italicWord: 'botanicals.' },
    ],
    shortDescription:
      'High-strength D-Biotin (10,000 mcg) paired with natural Bamboo Shoot Silica, Zinc, Selenium, and Folate in Mixed Berry flavour.',
    highlights: [
      { label: 'Key Actives', value: 'D-Biotin 10,000 mcg & Silica' },
      { label: 'Clean Label', value: 'Gluten Free · Zero Sugar' },
    ],
    webpImage: '/images/studio/biotinfizz.webp',
    fallbackImage: '/images/studio/biotinfizz.jpg',
    ambientWebp: '/images/studio/brand-story.webp',
    ambientFallback: '/images/studio/brand-story.jpg',
    motif: 'champagne-prism',
    backgroundGradient:
      'radial-gradient(65% 75% at 34% 46%, #FAFAF8 0%, #F4EDF0 48%, #E9DEE4 100%)',
    ambientGlowColor: 'rgba(145, 37, 65, 0.14)',
    accentColor: '#7C3950',
    secondaryTint: '#EFE4E8',
  },
  {
    indexLabel: '05',
    productSlug: 'immunofizz-vitamin-c-zinc-tablets',
    collectionLabel: 'Daily Immunity Triad',
    headlineLines: [
      { beforeItalic: 'Bright morning' },
      { beforeItalic: 'support, made ', italicWord: 'gentle.' },
    ],
    shortDescription:
      'Natural Amla Extract delivering 1000mg Vitamin C with Elemental Zinc (10mg) and Vitamin D3 (400 IU) in a tangy orange fizz.',
    highlights: [
      { label: 'Micronutrients', value: 'Amla Vitamin C 1000mg + Zinc' },
      { label: 'Standards', value: '100% Vegetarian · Gentle' },
    ],
    webpImage: '/images/studio/immunofizz.webp',
    fallbackImage: '/images/studio/immunofizz.jpg',
    ambientWebp: '/images/studio/ritual-fizz.webp',
    ambientFallback: '/images/studio/ritual-fizz.jpg',
    motif: 'water-ripples',
    backgroundGradient:
      'radial-gradient(65% 75% at 34% 46%, #FAFAF8 0%, #F8F1E7 48%, #EFE2D0 100%)',
    ambientGlowColor: 'rgba(197, 164, 109, 0.24)',
    accentColor: '#B57B45',
    secondaryTint: '#F6EAD9',
  },
  {
    indexLabel: '06',
    productSlug: 'glutofizz-slimfizz-combo-pack',
    collectionLabel: 'Curated Wellness Duo',
    headlineLines: [
      { beforeItalic: 'Morning glow,' },
      { beforeItalic: 'midday ', italicWord: 'balance.' },
    ],
    shortDescription:
      'Combines Glutofizz after breakfast with Slimfizz Apple Cider Vinegar with the Mother before lunch—two complementary 20-tablet tubes.',
    highlights: [
      { label: 'Duo Contents', value: '1× Glutofizz + 1× Slimfizz' },
      { label: 'Bundle Value', value: '40 Tablets · Save ₹449 vs MRP' },
    ],
    webpImage: '/images/studio/combo-duo.webp',
    fallbackImage: '/images/studio/combo-duo.jpg',
    ambientWebp: '/images/studio/brand-story.webp',
    ambientFallback: '/images/studio/brand-story.jpg',
    motif: 'botanical-leaves',
    backgroundGradient:
      'radial-gradient(65% 75% at 34% 46%, #FAFAF8 0%, #F4F0E7 48%, #E4E9E0 100%)',
    ambientGlowColor: 'rgba(197, 164, 109, 0.22)',
    accentColor: '#102342',
    secondaryTint: '#E9EDE4',
  },
];

export const HERO_SLIDES: ResolvedHeroSlide[] = HERO_SLIDE_SPECS.map((spec) => {
  const product = PRODUCTS.find((p) => p.slug === spec.productSlug);
  if (!product) {
    throw new Error(`Missing product for hero slide: ${spec.productSlug}`);
  }
  return { ...spec, product };
});
