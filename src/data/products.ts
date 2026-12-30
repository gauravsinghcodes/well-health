export type WellnessGoalSlug =
  | 'skin-glow-collagen'
  | 'weight-gut-health'
  | 'immunity-hydration'
  | 'hair-skin-keratin'
  | 'recovery-relaxation'
  | 'wellness-combo-packs';

export type PurchaseOption = {
  id: string;
  label: string;
  subtitle: string;
  tubes: number;
  discountPercent: number;
  badge?: string;
};

export type ProductStoryVariant =
  | 'skin-foundation'
  | 'gut-metabolism'
  | 'duo-rhythm'
  | 'immune-triad'
  | 'rapid-hydration'
  | 'keratin-growth'
  | 'evening-calm';

export type ProductFaq = {
  q: string;
  a: string;
};

export type Product = {
  id: number;
  sku: string;
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  flavour: string;
  netContents: string;
  tabletCount: number;
  price: number;
  originalPrice: number;
  goal: WellnessGoalSlug;
  stagingCategory: string;
  badges: string[];
  bestsellerRank: number; // Mock merchandising rank for sort-by-popularity only
  accentHex: string;
  tubeColorHex: string;
  capColorHex: string;
  tintBgHex: string;
  images: string[];
  sourceImages: string[];
  shortDescription: string;
  description: string;
  ingredients: string[];
  targetedSupport: string[];
  howToUse: string;
  cleanLabelNotes: string[];
  storyVariant: ProductStoryVariant;
  storyHeadline: string;
  storyCopy: string;
  storyPoints: { title: string; detail: string }[];
  relatedSlugs: string[];
  faqs: ProductFaq[];
  inStock: boolean;
  isCombo?: boolean;
  comboItems?: string[];
  individualTotalIfSeparate?: number;
};

/**
 * Currency Config
 * Note: The staging WooCommerce API lists currency as USD ($), yet checkout badges
 * reference Razorpay, UPI (GPay, PhonePe, Paytm), RuPay, Pincode & COD with prices
 * 279–999. Defaulting to INR (₹) for the client pitch; confirm with client before launch.
 */
export const CURRENCY = {
  code: 'INR',
  symbol: '₹',
  locale: 'en-IN',
  freeShippingThreshold: 999,
  stagingNote: 'Currency set to ₹ (INR) pending client confirmation (staging site displays $).',
};

export function formatPrice(amount: number): string {
  const rounded = Math.round(amount);
  return `${CURRENCY.symbol}${rounded.toLocaleString(CURRENCY.locale)}`;
}

export const COURSE_OPTIONS: PurchaseOption[] = [
  {
    id: 'starter',
    label: 'Starter Course',
    subtitle: '20-Day Routine',
    tubes: 1,
    discountPercent: 0,
  },
  {
    id: 'two-tube',
    label: '2 Tubes',
    subtitle: '40-Day Routine',
    tubes: 2,
    discountPercent: 10,
    badge: 'Save 10%',
  },
  {
    id: 'three-tube',
    label: '3 Tubes',
    subtitle: '60-Day Routine',
    tubes: 3,
    discountPercent: 18,
    badge: 'Best Value • 18% Off',
  },
];

export const REFILL_FREQUENCIES = [
  'Every 20 Days (1-Tube Daily Routine)',
  'Every 30 Days (Monthly Refill — Most Popular)',
  'Every 45 Days (2-Tube Refill Cadence)',
  'Every 60 Days (3-Tube Bi-Monthly Course)',
] as const;

export const SUBSCRIBE_DISCOUNT_PERCENT = 12;

export function calculateUnitPrice(
  basePrice: number,
  course: PurchaseOption,
  isSubscribe: boolean
): { unitPrice: number; totalPrice: number; savingsVsBase: number } {
  const afterCourse = basePrice * (1 - course.discountPercent / 100);
  const afterSub = isSubscribe
    ? afterCourse * (1 - SUBSCRIBE_DISCOUNT_PERCENT / 100)
    : afterCourse;
  const totalPrice = Math.round(afterSub * course.tubes);
  const fullBaseTotal = basePrice * course.tubes;
  return {
    unitPrice: Math.round(afterSub),
    totalPrice,
    savingsVsBase: Math.max(0, fullBaseTotal - totalPrice),
  };
}

export type WellnessGoal = {
  slug: WellnessGoalSlug;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  accent: string;
};

export const WELLNESS_GOALS: WellnessGoal[] = [
  {
    slug: 'skin-glow-collagen',
    title: 'Skin Glow & Collagen',
    shortTitle: 'Skin Glow',
    description: 'L-Glutathione, Collagen, Hyaluronic Acid & Vitamin C effervescents.',
    image: '/images/range/glutofizz-sm.webp',
    accent: '#E06319',
  },
  {
    slug: 'weight-gut-health',
    title: 'Weight & Gut Health',
    shortTitle: 'Gut Health',
    description: 'Raw Apple Cider Vinegar with the Mother in crisp apple fizz.',
    image: '/images/range/slimfizz-sm.webp',
    accent: '#B6332D',
  },
  {
    slug: 'immunity-hydration',
    title: 'Immunity & Hydration',
    shortTitle: 'Immunity & Hydration',
    description: 'Vitamin C 1000mg + Zinc + D3 and balanced daily electrolytes.',
    image: '/images/range/electrofizz-sm.webp',
    accent: '#1E6C8E',
  },
  {
    slug: 'hair-skin-keratin',
    title: 'Hair, Skin & Keratin',
    shortTitle: 'Hair & Keratin',
    description: 'D-Biotin 10,000 mcg with bamboo silica, zinc & folate.',
    image: '/images/range/biotinfizz-sm.webp',
    accent: '#912541',
  },
  {
    slug: 'recovery-relaxation',
    title: 'Recovery & Relaxation',
    shortTitle: 'Evening Calm',
    description: 'Chelated Magnesium Glycinate, L-Theanine & Vitamin B6.',
    image: '/images/range/magnefizz-sm.webp',
    accent: '#1B3B2F',
  },
  {
    slug: 'wellness-combo-packs',
    title: 'Wellness Combos',
    shortTitle: 'Combos',
    description: 'Thoughtfully paired routines for added everyday value.',
    image: '/images/range/combo-duo-sm.webp',
    accent: '#C96A1E',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 15,
    sku: 'WH-GLUTO-20',
    slug: 'glutofizz-effervescent-tablets',
    name: 'Glutofizz Effervescent Tablets — Glow From Inside Out (20 Tablets)',
    shortName: 'Glutofizz',
    tagline: 'Skin Foundation & Daily Antioxidant Support',
    flavour: 'Orange Flavour',
    netContents: '20 Effervescent Tablets',
    tabletCount: 20,
    price: 599,
    originalPrice: 799,
    goal: 'skin-glow-collagen',
    stagingCategory: 'Skin Glow & Collagen',
    badges: ['Bestseller', '25% Off'],
    bestsellerRank: 1,
    accentHex: '#E06319',
    tubeColorHex: '#E06319',
    capColorHex: '#FAF7F2',
    tintBgHex: '#FDF0E6',
    images: ['/images/range/glutofizz-sm.webp', '/images/studio/glutofizz.webp', '/images/original/glutofizz.jpg'],
    sourceImages: ['/images/original/glutofizz.jpg'],
    shortDescription:
      'L-Glutathione, Collagen, Vitamin C, Hyaluronic Acid & Vitamin E in a refreshing Orange Flavour effervescent tablet.',
    description:
      'WellHealth Pharma Glutofizz combines two key skin-foundation ingredients — L-Glutathione, a natural antioxidant that helps protect skin cells from daily oxidative stress, and Collagen, a structural protein that supports skin strength, structure, and elasticity — enriched with Vitamin C, Hyaluronic Acid, and Vitamin E in a crisp Orange Flavour effervescent drink.',
    ingredients: [
      'L-Glutathione',
      'Collagen',
      'Vitamin C',
      'Hyaluronic Acid',
      'Vitamin E',
    ],
    targetedSupport: [
      'Supports everyday skin structure',
      'Firm & supple skin feel',
      'Antioxidant defense against oxidative stress',
      'Easy daily hydration ritual',
    ],
    howToUse:
      'Drop 1 effervescent tablet in 200ml water, allow to fizz completely (45–60 seconds), and drink once daily after a meal.',
    cleanLabelNotes: ['Zero Added Sugar', 'Moisture-Lock 20-Tablet Tube', 'Orange Flavour'],
    storyVariant: 'skin-foundation',
    storyHeadline: 'Two Key Ingredients. A Stronger Skin Foundation.',
    storyCopy:
      'Rather than crowding a capsule with fillers, Glutofizz pairs foundational antioxidant care with structural protein support in a light citrus drink you actually look forward to.',
    storyPoints: [
      {
        title: 'L-Glutathione',
        detail: 'A natural antioxidant that helps protect skin cells from daily oxidative stress.',
      },
      {
        title: 'Collagen Matrix',
        detail: 'A structural protein that supports skin strength, elasticity, and a supple feel.',
      },
      {
        title: 'Vitamin C + Hyaluronic Acid + E',
        detail: 'Complementary co-factors included to round out an everyday skin-support routine.',
      },
    ],
    relatedSlugs: [
      'glutofizz-slimfizz-combo-pack',
      'biotinfizz-hair-skin-nails-tablets',
      'immunofizz-vitamin-c-zinc-tablets',
    ],
    faqs: [
      {
        q: 'When is the best time to take Glutofizz?',
        a: 'Drop 1 tablet into 200ml of cold or room-temperature water and drink once daily after a meal, such as breakfast or lunch.',
      },
      {
        q: 'How many tablets are in each tube?',
        a: 'Each moisture-lock tube contains 20 effervescent tablets — a 20-day daily routine.',
      },
      {
        q: 'Does Glutofizz contain added sugar?',
        a: 'No. According to the product label, Glutofizz is a zero-added-sugar orange-flavoured effervescent formula.',
      },
      {
        q: 'Can I pair Glutofizz with Slimfizz?',
        a: 'Yes. The Glow & Light Combo Pack pairs 1 tube of Glutofizz with 1 tube of Slimfizz for a combined morning-and-afternoon routine.',
      },
    ],
    inStock: true,
  },
  {
    id: 17,
    sku: 'WH-SLIM-20',
    slug: 'slimfizz-apple-cider-vinegar-tablets',
    name: 'Slimfizz Apple Cider Vinegar with the Mother Effervescent Tablets (20 Tablets)',
    shortName: 'Slimfizz',
    tagline: 'ACV with the Mother & Daily Gut Routine',
    flavour: 'Apple Flavour',
    netContents: '20 Effervescent Tablets',
    tabletCount: 20,
    price: 499,
    originalPrice: 649,
    goal: 'weight-gut-health',
    stagingCategory: 'Weight & Gut Health',
    badges: ['Bestseller', '23% Off'],
    bestsellerRank: 2,
    accentHex: '#B6332D',
    tubeColorHex: '#B5142B',
    capColorHex: '#FAF7F2',
    tintBgHex: '#F9ECEA',
    images: ['/images/range/slimfizz-sm.webp', '/images/original/slimfizz.jpg'],
    sourceImages: ['/images/original/slimfizz.jpg'],
    shortDescription:
      'Apple Cider Vinegar with the Mother, Pomegranate Extract, Vitamin B6 & Vitamin B12 in a crisp Apple Flavour tablet.',
    description:
      'WellHealth Pharma Slimfizz delivers raw Apple Cider Vinegar with the Mother in a refreshing Apple Flavour effervescent drink for adults — formulated for daily digestion, gut comfort, and balanced lifestyle support without the harsh acidic throat burn of liquid vinegar.',
    ingredients: [
      'Apple Cider Vinegar with the Mother',
      'Pomegranate Extract',
      'Vitamin B6',
      'Vitamin B12',
    ],
    targetedSupport: [
      'Everyday gut & digestive support',
      'Balanced routine & mindful appetite habits',
      'Vitamin B6 & B12 metabolic nutrient support',
      'Gentle on palate — no vinegar burn',
    ],
    howToUse:
      'Drop 1 tablet in 200ml water 20–30 minutes before lunch or dinner, let it fizz completely, and enjoy.',
    cleanLabelNotes: ['For Adults', 'Crisp Apple Flavour', 'No Harsh Vinegar Burn'],
    storyVariant: 'gut-metabolism',
    storyHeadline: 'All the Ritual of Raw ACV. None of the Sharp Sting.',
    storyCopy:
      'Traditional liquid apple cider vinegar is tough on enamel and taste buds. Slimfizz turns it into a crisp orchard-apple effervescent glass paired with Pomegranate Extract and B-vitamins.',
    storyPoints: [
      {
        title: 'ACV with the Mother',
        detail: 'Fermented apple cider vinegar retaining the natural Mother component in a portable tube.',
      },
      {
        title: 'Pomegranate Extract',
        detail: 'Botanical fruit extract complementing the crisp apple flavour profile.',
      },
      {
        title: 'Vitamins B6 & B12',
        detail: 'Essential water-soluble vitamins that support normal energy-yielding metabolism.',
      },
    ],
    relatedSlugs: [
      'glutofizz-slimfizz-combo-pack',
      'glutofizz-effervescent-tablets',
      'electrofizz-electrolyte-hydration-tablets',
    ],
    faqs: [
      {
        q: 'How should I take Slimfizz each day?',
        a: 'Dissolve 1 tablet in 200ml of water 20–30 minutes before lunch or dinner, once daily for adults.',
      },
      {
        q: 'Does it taste like harsh vinegar?',
        a: 'No — it is formulated in a refreshing Apple Flavour effervescent base with no sharp throat burn.',
      },
      {
        q: 'Is Slimfizz a weight-loss medicine?',
        a: 'No. It is a nutraceutical health supplement designed to complement balanced meals and active habits, not to diagnose, treat, cure, or prevent any disease.',
      },
    ],
    inStock: true,
  },
  {
    id: 18,
    sku: 'WH-COMBO-40',
    slug: 'glutofizz-slimfizz-combo-pack',
    name: 'WellHealth Glow & Light Combo Pack (Glutofizz + Slimfizz — 40 Tablets)',
    shortName: 'Glow & Light Combo',
    tagline: 'Inside-Out Skin & Daily Gut Duo',
    flavour: 'Orange + Apple Duo',
    netContents: '40 Tablets (2 Tubes)',
    tabletCount: 40,
    price: 999,
    originalPrice: 1448,
    goal: 'wellness-combo-packs',
    stagingCategory: 'Wellness Combo Packs',
    badges: ['Bundle Value', 'Save ₹449'],
    bestsellerRank: 3,
    accentHex: '#C96A1E',
    tubeColorHex: '#E06319',
    capColorHex: '#132E24',
    tintBgHex: '#F7EFE3',
    images: ['/images/range/combo-duo-sm.webp', '/images/studio/combo-duo.webp', '/images/original/combo-duo.jpg'],
    sourceImages: ['/images/original/combo-duo.jpg', '/images/original/glutofizz.jpg', '/images/original/slimfizz.jpg'],
    shortDescription:
      '1× Glutofizz (L-Glutathione + Collagen) paired with 1× Slimfizz (ACV with the Mother) for a complete 40-tablet duo.',
    description:
      'Pair WellHealth Pharma’s two flagship effervescent formulas in one convenient 40-tablet duo: Glutofizz for daily skin-foundation support and antioxidant care, alongside Slimfizz for daily digestive wellness and B-vitamin vitality.',
    ingredients: [
      '1× Glutofizz (L-Glutathione, Collagen, Vitamin C, Hyaluronic Acid, Vitamin E)',
      '1× Slimfizz (Apple Cider Vinegar with the Mother, Pomegranate Extract, B6 & B12)',
    ],
    targetedSupport: [
      'Skin-foundation & antioxidant routine',
      'Daily gut & pre-meal ACV ritual',
      'Save ₹99 vs buying both tubes at sale price',
      'Qualifies for Free Express Shipping threshold',
    ],
    howToUse:
      'Enjoy Slimfizz 20 minutes before lunch and Glutofizz after breakfast or as a refreshing afternoon drink.',
    cleanLabelNotes: ['40 Tablets (2 Tubes)', 'Zero Added Sugar', 'Extra Bundle Savings'],
    storyVariant: 'duo-rhythm',
    storyHeadline: 'Morning Light. Pre-Lunch Balance. Two Complementary Rituals.',
    storyCopy:
      'Buying Glutofizz (₹599) and Slimfizz (₹499) separately totals ₹1,098 at sale price (₹1,448 MRP). This curated duo brings both into one daily rhythm for ₹999.',
    storyPoints: [
      {
        title: 'AM — Glutofizz (Orange)',
        detail: 'Post-breakfast L-Glutathione, Collagen, Vitamin C & Hyaluronic Acid citrus glass.',
      },
      {
        title: 'Midday — Slimfizz (Apple)',
        detail: '20 minutes before lunch: crisp ACV with the Mother, Pomegranate & B-vitamins.',
      },
      {
        title: 'Transparent Savings',
        detail: 'Save ₹449 off combined MRP (₹1,448) or ₹99 off combined individual sale prices (₹1,098).',
      },
    ],
    relatedSlugs: [
      'glutofizz-effervescent-tablets',
      'slimfizz-apple-cider-vinegar-tablets',
      'magnefizz-magnesium-glycinate-tablets',
    ],
    faqs: [
      {
        q: 'What is included in this combo?',
        a: 'One full 20-tablet tube of Glutofizz (Orange Flavour) and one full 20-tablet tube of Slimfizz (Apple Flavour) — 40 effervescent tablets total.',
      },
      {
        q: 'How much do I save with the bundle?',
        a: 'Individually, the MRP totals ₹1,448 (₹799 + ₹649) and the individual sale prices total ₹1,098 (₹599 + ₹499). The combo is ₹999 — saving ₹449 vs MRP or ₹99 extra vs sale prices.',
      },
      {
        q: 'Can both be consumed on the same day?',
        a: 'Yes — the suggested routine spaces them out: Glutofizz after breakfast and Slimfizz 20 minutes before lunch.',
      },
    ],
    inStock: true,
    isCombo: true,
    comboItems: ['Glutofizz (20 Tabs)', 'Slimfizz (20 Tabs)'],
    individualTotalIfSeparate: 1098,
  },
  {
    id: 20,
    sku: 'WH-IMMU-20',
    slug: 'immunofizz-vitamin-c-zinc-tablets',
    name: 'Immunofizz Vitamin C 1000mg + Zinc + D3 Effervescent Tablets',
    shortName: 'Immunofizz',
    tagline: 'Daily Vitamin C, Zinc & D3 Fizz',
    flavour: 'Tangy Orange',
    netContents: '20 Effervescent Tablets',
    tabletCount: 20,
    price: 299,
    originalPrice: 399,
    goal: 'immunity-hydration',
    stagingCategory: 'Immunity & Hydration',
    badges: ['Everyday Essential', '25% Off'],
    bestsellerRank: 4,
    accentHex: '#D95C12',
    tubeColorHex: '#D95C12',
    capColorHex: '#FAF7F2',
    tintBgHex: '#FDF1E5',
    images: ['/images/range/immunofizz-sm.webp', '/images/studio/immunofizz.webp'],
    sourceImages: [],
    shortDescription:
      'Natural Amla Extract (Vitamin C 1000mg), Elemental Zinc (10mg) & Vitamin D3 (400 IU) in a tangy orange fizz.',
    description:
      'A daily nutritional foundation combining 1000mg Vitamin C from natural Amla extract with Elemental Zinc and Vitamin D3 in a gentle, fast-dissolving tangy orange effervescent drink.',
    ingredients: [
      'Natural Amla Extract (Vitamin C 1000mg)',
      'Elemental Zinc (10mg)',
      'Vitamin D3 (400 IU)',
    ],
    targetedSupport: [
      'Daily immune-function nutritional support',
      'Antioxidant cellular protection',
      'Supports natural collagen synthesis',
      'Gentle on stomach & vegetarian friendly',
    ],
    howToUse: 'Dissolve 1 tablet in 200ml water once daily after breakfast.',
    cleanLabelNotes: ['100% Vegetarian', 'Zero Added Sugar', 'Gentle on Stomach'],
    storyVariant: 'immune-triad',
    storyHeadline: 'A Balanced Micronutrient Triad in One Bright Glass.',
    storyCopy:
      'Three everyday micronutrients frequently paired in nutritional science — natural Amla-derived Vitamin C, Elemental Zinc, and Vitamin D3 — brought together without chalky pills.',
    storyPoints: [
      {
        title: 'Vitamin C — 1000mg',
        detail: 'Sourced with natural Amla extract; supports immune function and natural collagen synthesis.',
      },
      {
        title: 'Elemental Zinc — 10mg',
        detail: 'Essential trace mineral involved in cellular protection and everyday resilience.',
      },
      {
        title: 'Vitamin D3 — 400 IU',
        detail: 'Pairs cleanly with morning breakfast routines for steady year-round support.',
      },
    ],
    relatedSlugs: [
      'electrofizz-electrolyte-hydration-tablets',
      'glutofizz-effervescent-tablets',
      'magnefizz-magnesium-glycinate-tablets',
    ],
    faqs: [
      {
        q: 'Is Immunofizz vegetarian?',
        a: 'Yes, the product label lists Immunofizz as 100% vegetarian with zero added sugar.',
      },
      {
        q: 'When should I drink it?',
        a: 'Dissolve 1 tablet in 200ml water once daily after breakfast for a bright morning start.',
      },
    ],
    inStock: true,
  },
  {
    id: 22,
    sku: 'WH-ELEC-20',
    slug: 'electrofizz-electrolyte-hydration-tablets',
    name: 'Electrofizz 5x Rapid Hydration & Electrolyte Effervescent Tablets',
    shortName: 'Electrofizz',
    tagline: 'Balanced Electrolytes & Energy B-Vitamins',
    flavour: 'Lemon Lime',
    netContents: '20 Effervescent Tablets',
    tabletCount: 20,
    price: 279,
    originalPrice: 349,
    goal: 'immunity-hydration',
    stagingCategory: 'Immunity & Hydration',
    badges: ['Workout & Travel', '20% Off'],
    bestsellerRank: 5,
    accentHex: '#1E6C8E',
    tubeColorHex: '#1877A6',
    capColorHex: '#FAF7F2',
    tintBgHex: '#EBF3F7',
    images: ['/images/range/electrofizz-sm.webp', '/images/studio/electrofizz.webp'],
    sourceImages: [],
    shortDescription:
      'Sodium, Potassium, Magnesium, Chloride & Energy B-Vitamins in a crisp, caffeine-free Lemon Lime hydration tablet.',
    description:
      'Replenish essential electrolytes with crisp Lemon Lime Electrofizz tablets — formulated without caffeine or added sugar for workouts, long travel days, and warm weather hydration.',
    ingredients: [
      'Sodium',
      'Potassium',
      'Magnesium',
      'Chloride',
      'Energy B-Vitamins',
    ],
    targetedSupport: [
      'Everyday electrolyte replenishment',
      'Supports muscle & nerve function',
      'Workout, heat & travel hydration',
      'Zero added sugar & caffeine free',
    ],
    howToUse:
      'Drop 1 tablet in 250ml chilled water before, during, or after workouts and outdoor travel.',
    cleanLabelNotes: ['Zero Added Sugar', 'Caffeine Free', 'Crisp Lemon Lime'],
    storyVariant: 'rapid-hydration',
    storyHeadline: 'Mineral Balance Built for Movement, Heat & Travel.',
    storyCopy:
      'Plain water alone does not replace the key electrolytes lost through daily sweat. Electrofizz combines five essential minerals with B-vitamins in a light lemon-lime effervescent pour.',
    storyPoints: [
      {
        title: '5-Electrolyte Profile',
        detail: 'Sodium, Potassium, Magnesium, and Chloride paired with B-vitamins for balanced fluid intake.',
      },
      {
        title: 'Clean, Light Taste',
        detail: 'No syrupy sports-drink sweetness and zero caffeine — easy to sip before or after training.',
      },
      {
        title: 'Pocket-Ready Tube',
        detail: '20 tablets in a moisture-lock cylinder built for gym bags, flights, and desk drawers.',
      },
    ],
    relatedSlugs: [
      'immunofizz-vitamin-c-zinc-tablets',
      'magnefizz-magnesium-glycinate-tablets',
      'slimfizz-apple-cider-vinegar-tablets',
    ],
    faqs: [
      {
        q: 'Does Electrofizz contain caffeine?',
        a: 'No. Electrofizz is caffeine-free and formulated with zero added sugar.',
      },
      {
        q: 'How much water should I use?',
        a: 'Drop 1 tablet into 250ml of chilled water and drink before, during, or after activity.',
      },
    ],
    inStock: true,
  },
  {
    id: 24,
    sku: 'WH-BIOT-20',
    slug: 'biotinfizz-hair-skin-nails-tablets',
    name: 'Biotinfizz Hair, Skin & Keratin 10,000mcg Effervescent Tablets',
    shortName: 'Biotinfizz',
    tagline: 'Biotin, Bamboo Silica & Trace Minerals',
    flavour: 'Mixed Berry',
    netContents: '20 Effervescent Tablets',
    tabletCount: 20,
    price: 449,
    originalPrice: 599,
    goal: 'hair-skin-keratin',
    stagingCategory: 'Skin Glow & Collagen',
    badges: ['25% Off'],
    bestsellerRank: 6,
    accentHex: '#912541',
    tubeColorHex: '#9E1F3E',
    capColorHex: '#FAF7F2',
    tintBgHex: '#F9ECEF',
    images: ['/images/range/biotinfizz-sm.webp', '/images/studio/biotinfizz.webp'],
    sourceImages: [],
    shortDescription:
      'D-Biotin (10,000 mcg), Bamboo Shoot Silica, Zinc, Selenium & Folate in a refreshing Mixed Berry effervescent drink.',
    description:
      'Nourish hair, nails, and skin from within with high-strength D-Biotin, natural Bamboo Shoot Silica, and essential trace minerals in a crisp Mixed Berry effervescent tablet.',
    ingredients: [
      'D-Biotin (10,000 mcg)',
      'Bamboo Shoot Silica',
      'Zinc',
      'Selenium',
      'Folate',
    ],
    targetedSupport: [
      'Supports keratin & hair maintenance',
      'Nutritional support for nails & skin',
      'Trace mineral balance (Zinc & Selenium)',
      'Gluten free & zero added sugar',
    ],
    howToUse: 'Dissolve 1 tablet in 200ml water daily after lunch.',
    cleanLabelNotes: ['Plant-Forward Nutrients', 'Zero Added Sugar', 'Gluten Free'],
    storyVariant: 'keratin-growth',
    storyHeadline: 'High-Strength Biotin Meets Natural Bamboo Silica.',
    storyCopy:
      'Designed as a refined midday berry ritual, Biotinfizz pairs 10,000 mcg D-Biotin with botanical bamboo shoot silica, zinc, selenium, and folate in an easy-to-digest liquid serving.',
    storyPoints: [
      {
        title: 'D-Biotin — 10,000 mcg',
        detail: 'A water-soluble B-vitamin supporting the maintenance of normal hair, skin, and nails.',
      },
      {
        title: 'Bamboo Shoot Silica',
        detail: 'Natural plant-derived silica complementing structural keratin nutrition.',
      },
      {
        title: 'Zinc, Selenium & Folate',
        detail: 'A focused trio of micronutrients rounding out daily follicle and skin support.',
      },
    ],
    relatedSlugs: [
      'glutofizz-effervescent-tablets',
      'immunofizz-vitamin-c-zinc-tablets',
      'glutofizz-slimfizz-combo-pack',
    ],
    faqs: [
      {
        q: 'Is Biotinfizz gluten free?',
        a: 'Yes, the label highlights plant-forward nutrients, zero added sugar, and gluten-free formulation.',
      },
      {
        q: 'When should I take Biotinfizz?',
        a: 'Dissolve 1 tablet in 200ml water once daily after lunch.',
      },
    ],
    inStock: true,
  },
  {
    id: 26,
    sku: 'WH-MAGN-20',
    slug: 'magnefizz-magnesium-glycinate-tablets',
    name: 'Magnefizz Magnesium Glycinate + L-Theanine Recovery Tablets',
    shortName: 'Magnefizz',
    tagline: 'Gentle Evening Calm & Muscle Recovery',
    flavour: 'Mint Lime',
    netContents: '20 Effervescent Tablets',
    tabletCount: 20,
    price: 429,
    originalPrice: 549,
    goal: 'recovery-relaxation',
    stagingCategory: 'Immunity & Hydration',
    badges: ['Evening Ritual', '22% Off'],
    bestsellerRank: 7,
    accentHex: '#1B3B2F',
    tubeColorHex: '#1B6B3A',
    capColorHex: '#FAF7F2',
    tintBgHex: '#E8F0EA',
    images: ['/images/range/magnefizz-sm.webp', '/images/studio/magnefizz.webp'],
    sourceImages: [],
    shortDescription:
      'Chelated Magnesium Glycinate (250mg), L-Theanine (100mg) & Vitamin B6 for evening calm and muscle relaxation.',
    description:
      'Unwind at night and ease muscle tension with gentle, chelated Magnesium Glycinate paired with calming L-Theanine and Vitamin B6 in a cool Mint Lime effervescent drink.',
    ingredients: [
      'Chelated Magnesium Glycinate (250mg)',
      'L-Theanine (100mg)',
      'Vitamin B6',
    ],
    targetedSupport: [
      'Supports evening wind-down & calm',
      'Gentle chelated form for muscle relaxation',
      'Pairs easily with pre-bed routines',
      'Zero added sugar & non-drowsy calm',
    ],
    howToUse: 'Dissolve 1 tablet in 200ml water 45 minutes before bedtime.',
    cleanLabelNotes: ['Gentle Chelated Form', 'Zero Added Sugar', 'Mint Lime Flavour'],
    storyVariant: 'evening-calm',
    storyHeadline: 'A Quiet Mint-Lime Wind-Down, Forty-Five Minutes Before Sleep.',
    storyCopy:
      'Built for evenings rather than mornings, Magnefizz brings together gentle chelated Magnesium Glycinate with amino acid L-Theanine and Vitamin B6 to help ease into rest.',
    storyPoints: [
      {
        title: 'Magnesium Glycinate — 250mg',
        detail: 'A well-tolerated chelated form chosen to support normal muscle function and relaxation.',
      },
      {
        title: 'L-Theanine — 100mg',
        detail: 'A naturally occurring amino acid associated with calm, unhurried evening focus.',
      },
      {
        title: 'Vitamin B6',
        detail: 'Added co-factor completing the evening recovery formulation.',
      },
    ],
    relatedSlugs: [
      'electrofizz-electrolyte-hydration-tablets',
      'immunofizz-vitamin-c-zinc-tablets',
      'glutofizz-slimfizz-combo-pack',
    ],
    faqs: [
      {
        q: 'When should I drink Magnefizz?',
        a: 'Dissolve 1 tablet in 200ml water roughly 45 minutes before bedtime as part of your evening wind-down.',
      },
      {
        q: 'Why Magnesium Glycinate?',
        a: 'Chelated Magnesium Glycinate is widely chosen as a gentle form compared to harsher magnesium salts.',
      },
    ],
    inStock: true,
  },
];

export type IngredientSpotlightItem = {
  name: string;
  origin: string;
  role: string;
  foundIn: string[];
  accent: string;
};

export const INGREDIENT_SPOTLIGHTS: IngredientSpotlightItem[] = [
  {
    name: 'L-Glutathione',
    origin: 'Master Antioxidant',
    role: 'A naturally occurring antioxidant that helps protect skin cells from daily oxidative stress.',
    foundIn: ['Glutofizz', 'Glow & Light Combo'],
    accent: '#E06319',
  },
  {
    name: 'Collagen',
    origin: 'Structural Protein',
    role: 'A core structural protein supporting skin strength, firmness, and supple elasticity.',
    foundIn: ['Glutofizz', 'Glow & Light Combo'],
    accent: '#C96A1E',
  },
  {
    name: 'Vitamin C',
    origin: 'Natural Amla Extract',
    role: 'Essential antioxidant vitamin supporting normal immune function and natural collagen synthesis.',
    foundIn: ['Immunofizz (1000mg)', 'Glutofizz'],
    accent: '#D95C12',
  },
  {
    name: 'Apple Cider Vinegar',
    origin: 'With the Mother',
    role: 'Raw fermented apple cider vinegar delivered in a crisp, palate-friendly effervescent tablet.',
    foundIn: ['Slimfizz', 'Glow & Light Combo'],
    accent: '#B6332D',
  },
  {
    name: 'Zinc',
    origin: 'Elemental Trace Mineral',
    role: 'Everyday essential mineral supporting immune defense, hair maintenance, and skin balance.',
    foundIn: ['Immunofizz (10mg)', 'Biotinfizz'],
    accent: '#1E6C8E',
  },
  {
    name: 'Magnesium',
    origin: 'Chelated Glycinate & Electrolytes',
    role: 'Key mineral supporting muscle relaxation, electrolyte balance, and evening recovery.',
    foundIn: ['Magnefizz (250mg)', 'Electrofizz'],
    accent: '#1B3B2F',
  },
];

export function matchesProduct(product: Product, query: string) {
  const goal = WELLNESS_GOALS.find(g => g.slug === product.goal);
  const fields = [product.name, product.shortName, product.flavour, product.tagline,
    product.stagingCategory, goal?.title, ...product.ingredients];
  return fields.join(' ').toLowerCase().includes(query.trim().toLowerCase());
}

export function largePhoto(product: Product) {
  return product.images[0].replace('-sm.webp', '.webp');
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByGoal(goal: WellnessGoalSlug | 'all'): Product[] {
  if (goal === 'all') return PRODUCTS;
  return PRODUCTS.filter((p) => p.goal === goal);
}
