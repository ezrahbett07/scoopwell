// Site content. Kept in one place so copy edits never touch components.

export interface Flavor {
  name: string;
  tagline: string;
  description: string;
  /** Tailwind classes for the scoop swatch. */
  swatch: string;
  /** Tailwind classes for the card accent (border/badge). */
  accent: string;
  tags: string[];
}

export const flavors: Flavor[] = [
  {
    name: 'Strawberry Buttermilk',
    tagline: 'The house classic',
    description:
      'Sun-ripe strawberries folded into a tangy buttermilk base. Bright, creamy, and the flavor that started it all.',
    swatch: 'bg-berry',
    accent: 'border-berry/30 bg-berry/5',
    tags: ['Year-round'],
  },
  {
    name: 'Toasted Brown Sugar',
    tagline: 'Slow-cooked caramel notes',
    description:
      'Brown sugar toasted in small batches until it smells like crème brûlée, then churned into a brown-butter custard.',
    swatch: 'bg-caramel',
    accent: 'border-caramel/30 bg-caramel/5',
    tags: ['Year-round'],
  },
  {
    name: 'Dark Cocoa Sorbet',
    tagline: '70% single-origin cacao',
    description:
      'Single-origin Ecuadorian cacao, water-based and dairy-free. Intense, fudgy, and vegan.',
    swatch: 'bg-cocoa',
    accent: 'border-cocoa/30 bg-cocoa/5',
    tags: ['Vegan', 'Dairy-free'],
  },
  {
    name: 'Basil Honeycomb',
    tagline: 'Herbal, sweet, surprising',
    description:
      'Garden basil steeped overnight with raw honey and crunchy honeycomb candy folded in at the last second.',
    swatch: 'bg-mint',
    accent: 'border-mint/30 bg-mint/5',
    tags: ['Seasonal', 'Summer'],
  },
  {
    name: 'Malted Vanilla Bean',
    tagline: 'Madagascar vanilla, malted milk',
    description:
      'Split Madagascar vanilla beans in a malted-milk base. Tastes like the best milkshake you never finished.',
    swatch: 'bg-butter',
    accent: 'border-butter/30 bg-butter/5',
    tags: ['Year-round'],
  },
  {
    name: 'Blackberry Lemon Ice',
    tagline: 'Bright and bracing',
    description:
      'Wild blackberries blitzed with Sicilian lemon. No dairy, no eggs — just fruit, sugar, and cold.',
    swatch: 'bg-berry-deep',
    accent: 'border-berry-deep/30 bg-berry-deep/5',
    tags: ['Vegan', 'Seasonal'],
  },
];

export interface Location {
  name: string;
  address: string;
  city: string;
  hours: string;
  note: string;
}

export const locations: Location[] = [
  {
    name: 'The Scoopwell Counter',
    address: '42 Marrow Lane',
    city: 'Portland, OR',
    hours: 'Mon–Sun · 12pm – 10pm',
    note: 'Our original shop. Twelve flavors on tap, plus a sundae bench.',
  },
  {
    name: 'Scoopwell Kiosk',
    address: 'Riverside Market, Stall 7',
    city: 'Portland, OR',
    hours: 'Sat–Sun · 9am – 3pm',
    note: 'Farmers market only. Cash and card, seasonal flavors only.',
  },
  {
    name: 'The Freezer Truck',
    address: 'Follow @scoopwell',
    city: 'All over town',
    hours: 'Weekends · posted weekly',
    note: 'Weddings, offices, and very patient office parties.',
  },
];

export const story = {
  heading: 'Churned slowly, in small batches, every single day.',
  paragraphs: [
    'Scoopwell started in 2019 with a second-hand batch freezer and a stubborn belief that ice cream should taste like the thing it claims to be. No gums, no stabilizers, no shortcuts — just dairy, sugar, fruit, and patience.',
    'Every batch is churned at 4am so it hits the counter at noon at precisely the right temperature. If a flavor isn\u2019t right, it doesn\u2019t go out. That\u2019s the whole rule.',
  ],
  stats: [
    { value: '12', label: 'flavors on tap daily' },
    { value: '4am', label: 'batch churn starts' },
    { value: '0', label: 'stabilizers or gums' },
    { value: '2019', label: 'first scoop served' },
  ],
};

export const nav = [
  { href: '#flavors', label: 'Flavors' },
  { href: '#story', label: 'Our Story' },
  { href: '#locations', label: 'Find Us' },
];