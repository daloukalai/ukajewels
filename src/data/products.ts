export type Category = 'rings' | 'necklaces' | 'bracelets' | 'earrings';

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  badges: string[];
  description: string;
  images: string[];
}

export const CURRENCY = '$';

// Placeholder stock photography — swap the `seed-*` picsum URLs for real
// Cloudinary URLs once product photography is uploaded.
const img = (seed: string) => `https://picsum.photos/seed/${seed}/700/700`;

export const CORE_BADGES = ['Anti-Tarnish', '316L Stainless Steel', '18K Gold PVD'];

export const products: Product[] = [
  {
    id: 'aurora-band-ring',
    name: 'Aurora Band Ring',
    category: 'rings',
    price: 29,
    originalPrice: 39,
    rating: 4.8,
    reviewCount: 142,
    badges: [...CORE_BADGES, 'Waterproof'],
    description:
      'A clean, minimal band ring with a mirror-polish finish. Built on 316L surgical-grade stainless steel and finished with genuine 18K gold PVD coating for a colour that resists fading, chipping, and tarnish — even in water.',
    images: [img('uka-ring-1a'), img('uka-ring-1b'), img('uka-ring-1c')],
  },
  {
    id: 'stacked-signet-ring',
    name: 'Stacked Signet Ring',
    category: 'rings',
    price: 34,
    rating: 4.7,
    reviewCount: 98,
    badges: CORE_BADGES,
    description:
      'A bold signet silhouette designed to be stacked or worn solo. Hypoallergenic 316L stainless steel base with a warm 18K gold PVD finish that holds its colour wear after wear.',
    images: [img('uka-ring-2a'), img('uka-ring-2b')],
  },
  {
    id: 'pave-eternity-ring',
    name: 'Pavé Eternity Ring',
    category: 'rings',
    price: 42,
    originalPrice: 52,
    rating: 4.9,
    reviewCount: 211,
    badges: [...CORE_BADGES, 'Waterproof'],
    description:
      'A full circle of pavé-set cubic zirconia on a durable stainless steel band. Everyday sparkle that survives the shower, the gym, and the beach.',
    images: [img('uka-ring-3a'), img('uka-ring-3b')],
  },
  {
    id: 'orbit-pendant-necklace',
    name: 'Orbit Pendant Necklace',
    category: 'necklaces',
    price: 45,
    rating: 4.8,
    reviewCount: 176,
    badges: CORE_BADGES,
    description:
      'A sculptural open-circle pendant on a fine curb chain. Anti-tarnish 316L stainless steel construction means no green tint, no fading — just everyday shine.',
    images: [img('uka-necklace-1a'), img('uka-necklace-1b'), img('uka-necklace-1c')],
  },
  {
    id: 'layered-herringbone-necklace',
    name: 'Layered Herringbone Necklace',
    category: 'necklaces',
    price: 38,
    originalPrice: 48,
    rating: 4.6,
    reviewCount: 89,
    badges: [...CORE_BADGES, 'Waterproof'],
    description:
      'A flat herringbone chain with a soft, liquid drape. Solid 18K gold PVD coating over 316L steel keeps it bright through daily wear, sweat, and swims.',
    images: [img('uka-necklace-2a'), img('uka-necklace-2b')],
  },
  {
    id: 'initial-coin-necklace',
    name: 'Initial Coin Necklace',
    category: 'necklaces',
    price: 32,
    rating: 4.9,
    reviewCount: 234,
    badges: CORE_BADGES,
    description:
      'A personal, everyday piece: a hand-stamped initial on a brushed coin pendant. Comes on an adjustable anti-tarnish chain that layers beautifully.',
    images: [img('uka-necklace-3a'), img('uka-necklace-3b')],
  },
  {
    id: 'linked-cuban-bracelet',
    name: 'Linked Cuban Bracelet',
    category: 'bracelets',
    price: 36,
    rating: 4.7,
    reviewCount: 121,
    badges: [...CORE_BADGES, 'Waterproof'],
    description:
      'A chunky Cuban-link bracelet with a secure lobster clasp. Built to take a beating — 316L stainless steel core with a rich 18K gold PVD finish.',
    images: [img('uka-bracelet-1a'), img('uka-bracelet-1b')],
  },
  {
    id: 'beaded-chain-bracelet',
    name: 'Beaded Chain Bracelet',
    category: 'bracelets',
    price: 27,
    originalPrice: 34,
    rating: 4.5,
    reviewCount: 67,
    badges: CORE_BADGES,
    description:
      'Delicate beaded links paired with a fine cable chain for a subtle, everyday stack piece that never needs polishing.',
    images: [img('uka-bracelet-2a'), img('uka-bracelet-2b')],
  },
  {
    id: 'tennis-bracelet',
    name: 'Classic Tennis Bracelet',
    category: 'bracelets',
    price: 49,
    rating: 4.9,
    reviewCount: 158,
    badges: [...CORE_BADGES, 'Waterproof'],
    description:
      'Round-cut cubic zirconia set edge-to-edge on a secure stainless steel setting. Everyday sparkle without the upkeep of fine jewellery.',
    images: [img('uka-bracelet-3a'), img('uka-bracelet-3b')],
  },
  {
    id: 'huggie-hoop-earrings',
    name: 'Huggie Hoop Earrings',
    category: 'earrings',
    price: 22,
    rating: 4.8,
    reviewCount: 203,
    badges: CORE_BADGES,
    description:
      'Snug, lightweight huggie hoops for everyday wear. Hypoallergenic 316L stainless steel posts are gentle on sensitive ears.',
    images: [img('uka-earring-1a'), img('uka-earring-1b')],
  },
  {
    id: 'drop-charm-earrings',
    name: 'Drop Charm Earrings',
    category: 'earrings',
    price: 26,
    originalPrice: 32,
    rating: 4.6,
    reviewCount: 74,
    badges: [...CORE_BADGES, 'Waterproof'],
    description:
      'A gentle drop silhouette with a movable charm for everyday sparkle. Finished with 18K gold PVD for lasting colour.',
    images: [img('uka-earring-2a'), img('uka-earring-2b')],
  },
  {
    id: 'stud-set-earrings',
    name: 'Everyday Stud Set (3-Pack)',
    category: 'earrings',
    price: 30,
    rating: 4.9,
    reviewCount: 189,
    badges: CORE_BADGES,
    description:
      'Three staple studs — a classic ball, a bezel CZ, and a tiny bar — designed to be mixed, matched, and worn every single day.',
    images: [img('uka-earring-3a'), img('uka-earring-3b')],
  },
];

export const categories: { value: Category; label: string }[] = [
  { value: 'rings', label: 'Rings' },
  { value: 'necklaces', label: 'Necklaces' },
  { value: 'bracelets', label: 'Bracelets' },
  { value: 'earrings', label: 'Earrings' },
];

export const getProductById = (id: string) => products.find((p) => p.id === id);
