export type Category = 'earrings' | 'necklaces' | 'bracelets' | 'hair-accessories';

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

// Prices are in Indian Rupees (whole rupees).
const rupees = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});
export const formatPrice = (amount: number) => rupees.format(amount);

// Placeholder stock photography — swap the `seed-*` picsum URLs for real
// Cloudinary URLs once product photography is uploaded.
const img = (seed: string) => `https://picsum.photos/seed/${seed}/700/700`;

export const CORE_BADGES = ['Anti-Tarnish', '316L Stainless Steel', '18K Gold PVD'];

export const products: Product[] = [
  {
    id: 'orbit-pendant-necklace',
    name: 'Orbit Pendant Necklace',
    category: 'necklaces',
    price: 1099,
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
    price: 899,
    originalPrice: 1199,
    rating: 4.6,
    reviewCount: 89,
    badges: [...CORE_BADGES, 'Water & Sweat Resistant'],
    description:
      'A flat herringbone chain with a soft, liquid drape. Solid 18K gold PVD coating over 316L steel keeps it bright through daily wear, sweat, and splashes.',
    images: [img('uka-necklace-2a'), img('uka-necklace-2b')],
  },
  {
    id: 'initial-coin-necklace',
    name: 'Initial Coin Necklace',
    category: 'necklaces',
    price: 799,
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
    price: 899,
    rating: 4.7,
    reviewCount: 121,
    badges: [...CORE_BADGES, 'Water & Sweat Resistant'],
    description:
      'A chunky Cuban-link bracelet with a secure lobster clasp. Built to take a beating — 316L stainless steel core with a rich 18K gold PVD finish.',
    images: [img('uka-bracelet-1a'), img('uka-bracelet-1b')],
  },
  {
    id: 'twisted-rope-kada',
    name: 'Twisted Rope Kada',
    category: 'bracelets',
    price: 649,
    originalPrice: 849,
    rating: 4.5,
    reviewCount: 67,
    badges: CORE_BADGES,
    description:
      'A classic open kada with a twisted-rope texture that catches the light. Solid 316L steel with an 18K gold PVD finish — slips on easily and keeps its shine every day.',
    images: [img('uka-bracelet-2a'), img('uka-bracelet-2b')],
  },
  {
    id: 'tennis-bracelet',
    name: 'Classic Tennis Bracelet',
    category: 'bracelets',
    price: 1299,
    rating: 4.9,
    reviewCount: 158,
    badges: [...CORE_BADGES, 'Water & Sweat Resistant'],
    description:
      'Round-cut cubic zirconia set edge-to-edge on a secure stainless steel setting. Everyday sparkle without the upkeep of fine jewellery.',
    images: [img('uka-bracelet-3a'), img('uka-bracelet-3b')],
  },
  {
    id: 'huggie-hoop-earrings',
    name: 'Huggie Hoop Earrings',
    category: 'earrings',
    price: 499,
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
    price: 599,
    originalPrice: 799,
    rating: 4.6,
    reviewCount: 74,
    badges: [...CORE_BADGES, 'Water & Sweat Resistant'],
    description:
      'A gentle drop silhouette with a movable charm for everyday sparkle. Finished with 18K gold PVD for lasting colour.',
    images: [img('uka-earring-2a'), img('uka-earring-2b')],
  },
  {
    id: 'stud-set-earrings',
    name: 'Everyday Stud Set (3-Pack)',
    category: 'earrings',
    price: 699,
    rating: 4.9,
    reviewCount: 189,
    badges: CORE_BADGES,
    description:
      'Three staple studs — a classic ball, a bezel CZ, and a tiny bar — designed to be mixed, matched, and worn every single day.',
    images: [img('uka-earring-3a'), img('uka-earring-3b')],
  },
  {
    id: 'gold-claw-clip',
    name: 'Gold Claw Clip',
    category: 'hair-accessories',
    price: 349,
    rating: 4.8,
    reviewCount: 96,
    badges: CORE_BADGES,
    description:
      'A sleek, modern claw clip with a strong spring grip for everyday up-dos. Finished in 18K gold PVD so it stays bright, wash after wash.',
    images: [img('uka-hair-1a'), img('uka-hair-1b')],
  },
  {
    id: 'pearl-hair-comb',
    name: 'Pearl Floral Hair Comb',
    category: 'hair-accessories',
    price: 549,
    originalPrice: 699,
    rating: 4.9,
    reviewCount: 58,
    badges: CORE_BADGES,
    description:
      'A traditional floral hair comb accented with faux pearls — perfect for buns, braids, and festive looks. Crafted in tradition, styled for today.',
    images: [img('uka-hair-2a'), img('uka-hair-2b')],
  },
  {
    id: 'minimal-hair-pin-set',
    name: 'Minimal Hair Pin Set (3-Pack)',
    category: 'hair-accessories',
    price: 299,
    rating: 4.7,
    reviewCount: 81,
    badges: CORE_BADGES,
    description:
      'Three slim gold hair pins — a plain bar, a pearl tip, and a twisted wave — to mix and match for effortless everyday styling.',
    images: [img('uka-hair-3a'), img('uka-hair-3b')],
  },
];

// Category thumbnails are free stock photos (Unsplash License), cropped to 3:4:
//   earrings          https://unsplash.com/photos/5S0IV03f0i8
//   necklaces         https://unsplash.com/photos/QwRwbZe6dWc
//   bracelets         https://unsplash.com/photos/aldDZePniqg
//   hair-accessories  https://unsplash.com/photos/33uwuDvK0Hk
export const categories: { value: Category; label: string; image: string }[] = [
  { value: 'earrings', label: 'Earrings', image: '/images/categories/earrings.webp' },
  { value: 'necklaces', label: 'Chains & Necklaces', image: '/images/categories/necklaces.webp' },
  {
    value: 'bracelets',
    label: 'Bracelets & Kadas',
    image: '/images/categories/bracelets.webp',
  },
  {
    value: 'hair-accessories',
    label: 'Hair Accessories',
    image: '/images/categories/hair-accessories.webp',
  },
];

export const isCategory = (value: string | null): value is Category =>
  categories.some((c) => c.value === value);

export const getProductById = (id: string) => products.find((p) => p.id === id);
