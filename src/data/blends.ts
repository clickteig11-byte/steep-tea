export interface TeaBlend {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  color: string;
  textColor: string;
  mutedTextColor: string;
  borderColor: string;
  price: number;
  weightGrams: number;
  origin: string;
  caffeine: 'Low' | 'Medium' | 'High' | 'Caffeine-Free';
  notes: string[];
  description: string;
  brewGuide: {
    tempC: number;
    timeLabel: string;
    seconds: number;
    grams: number;
    waterMl: number;
    infusions: string;
  };
}

export const TEA_BLENDS: TeaBlend[] = [
  {
    id: 'sage-spring',
    number: '01',
    name: 'SAGE & SPRING',
    subtitle: 'First-Flush Green & Garden Sage',
    color: '#9EAD92',
    textColor: '#132A1F',
    mutedTextColor: 'rgba(19, 42, 31, 0.72)',
    borderColor: 'rgba(19, 42, 31, 0.16)',
    price: 24,
    weightGrams: 60,
    origin: 'Uji, Japan & Provence',
    caffeine: 'Low',
    notes: ['Crisp Meadow', 'Crushed Sage', 'Sweet Pea'],
    description:
      'Shade-grown spring tencha leaves layered with sun-dried garden sage and a whisper of lemon verbena.',
    brewGuide: {
      tempC: 80,
      timeLabel: '2–3 MIN',
      seconds: 150,
      grams: 2.5,
      waterMl: 250,
      infusions: 'Up to 3 steeps',
    },
  },
  {
    id: 'clay-spice',
    number: '02',
    name: 'CLAY & SPICE',
    subtitle: 'Roasted Assam & Whole Cardamom',
    color: '#C68466',
    textColor: '#132A1F',
    mutedTextColor: 'rgba(19, 42, 31, 0.74)',
    borderColor: 'rgba(19, 42, 31, 0.16)',
    price: 26,
    weightGrams: 65,
    origin: 'Assam, India & Kandy',
    caffeine: 'High',
    notes: ['Toasted Malt', 'Green Cardamom', 'Warm Bark'],
    description:
      'Full-bodied second-flush Assam black tea cracked with green cardamom pods, Ceylon cinnamon, and ginger root.',
    brewGuide: {
      tempC: 98,
      timeLabel: '4–5 MIN',
      seconds: 270,
      grams: 3,
      waterMl: 250,
      infusions: '2 rich steeps',
    },
  },
  {
    id: 'wild-lavender',
    number: '03',
    name: 'WILD LAVENDER',
    subtitle: 'High-Mountain Oolong & Blossom',
    color: '#B9ABC2',
    textColor: '#132A1F',
    mutedTextColor: 'rgba(19, 42, 31, 0.74)',
    borderColor: 'rgba(19, 42, 31, 0.16)',
    price: 28,
    weightGrams: 60,
    origin: 'Nantou, Taiwan & Drôme',
    caffeine: 'Medium',
    notes: ['Wild Lavender', 'Stone Fruit', 'Silky Honey'],
    description:
      'Hand-rolled high-altitude oolong rested alongside whole Provençal lavender buds and cold-pressed bergamot.',
    brewGuide: {
      tempC: 95,
      timeLabel: '4–5 MIN',
      seconds: 270,
      grams: 2,
      waterMl: 250,
      infusions: 'Up to 4 steeps',
    },
  },
  {
    id: 'ochre-sun',
    number: '04',
    name: 'OCHRE SUN',
    subtitle: 'Golden Yunnan & Meyer Lemon',
    color: '#D9A85B',
    textColor: '#132A1F',
    mutedTextColor: 'rgba(19, 42, 31, 0.74)',
    borderColor: 'rgba(19, 42, 31, 0.16)',
    price: 25,
    weightGrams: 60,
    origin: 'Yunnan & Sicily',
    caffeine: 'Medium',
    notes: ['Golden Tip', 'Meyer Zest', 'Wild Honey'],
    description:
      'Velvety golden-bud Yunnan tea brightened with sun-cured Meyer lemon peel and earthy turmeric root.',
    brewGuide: {
      tempC: 90,
      timeLabel: '3–4 MIN',
      seconds: 210,
      grams: 2.5,
      waterMl: 250,
      infusions: 'Up to 3 steeps',
    },
  },
  {
    id: 'cobalt-night',
    number: '05',
    name: 'COBALT NIGHT',
    subtitle: 'Midnight Darjeeling & Blue Pea',
    color: '#345787',
    textColor: '#EFECE4',
    mutedTextColor: 'rgba(239, 236, 228, 0.78)',
    borderColor: 'rgba(239, 236, 228, 0.22)',
    price: 29,
    weightGrams: 55,
    origin: 'Darjeeling & Chiang Mai',
    caffeine: 'Low',
    notes: ['Blackcurrant', 'Star Anise', 'Indigo Petal'],
    description:
      'Late-autumn Darjeeling steeped with whole butterfly pea flowers, blackcurrant leaf, and crushed star anise.',
    brewGuide: {
      tempC: 96,
      timeLabel: '4–5 MIN',
      seconds: 270,
      grams: 2,
      waterMl: 250,
      infusions: 'Up to 3 steeps',
    },
  },
];

export const DISCOVERY_SET = {
  id: 'five-leaves-set',
  name: 'THE FIVE LEAVES SET',
  subtitle: 'All 5 Signature Matte Boxes (300g Total)',
  price: 118,
  compareAtPrice: 132,
  color: '#132A1F',
};
