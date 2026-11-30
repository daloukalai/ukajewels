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

// Placeholder stock photography (Unsplash License) — replace with real product
// photos (or CDN URLs) once product photography is ready. Sources (unsplash.com/photos/<id>):
//   paperclip-chain HJHWDLUIV5w · chunky-link-necklace o0nZa1M_CKE · layered-dainty MathVC0jaJw
//   chunky-link-bracelet oO0JAOJhquk · kada-set WFonAPTKxCU · charm-bracelet y7xmVsIXNUI
//   huggie DRbPrVTyTyA · chunky-hoop 77vl4dH6KKQ · twisted-hoop 5ngCICAXiH0
//   claw-clip Qkgw06Lja3M · leaf-comb N7zxyNRpeDs · floral-pins 650cwER_Wco
const img = (id: string) => `/images/products/${id}.webp`;

export const CORE_BADGES = ['Anti-Tarnish', '316L Stainless Steel', '18K Gold PVD'];

export const products: Product[] = [
  {
    id: 'paperclip-chain-necklace',
    name: 'Paperclip Chain Necklace',
    category: 'necklaces',
    price: 799,
    rating: 4.9,
    reviewCount: 234,
    badges: CORE_BADGES,
    description:
      'A modern paperclip-link chain that sits delicately at the collarbone. Wear it solo or layer it — 316L steel with 18K gold PVD keeps it bright every day.',
    images: [img('paperclip-chain-necklace')],
  },
  {
    id: 'chunky-link-necklace',
    name: 'Chunky Link Necklace',
    category: 'necklaces',
    price: 1099,
    rating: 4.8,
    reviewCount: 176,
    badges: CORE_BADGES,
    description:
      'A bold, polished chain-link necklace that instantly lifts a plain tee or a blazer. Solid 316L steel core with a rich 18K gold PVD finish that resists tarnish.',
    images: [img('chunky-link-necklace')],
  },
  {
    id: 'layered-dainty-necklace',
    name: 'Layered Dainty Necklace',
    category: 'necklaces',
    price: 899,
    originalPrice: 1199,
    rating: 4.6,
    reviewCount: 89,
    badges: [...CORE_BADGES, 'Water & Sweat Resistant'],
    description:
      'Three fine chains in graduated lengths for an effortless layered look. 18K gold PVD over 316L steel keeps every strand bright through daily wear, sweat, and splashes.',
    images: [img('layered-dainty-necklace')],
  },
  {
    id: 'chunky-link-bracelet',
    name: 'Chunky Link Bracelet',
    category: 'bracelets',
    price: 899,
    rating: 4.7,
    reviewCount: 121,
    badges: [...CORE_BADGES, 'Water & Sweat Resistant'],
    description:
      'A statement rolo-link bracelet with a secure clasp. Built to take everyday wear — 316L stainless steel with a high-shine 18K gold PVD finish.',
    images: [img('chunky-link-bracelet')],
  },
  {
    id: 'classic-gold-kada-set',
    name: 'Classic Gold Kada (Set of 3)',
    category: 'bracelets',
    price: 1299,
    rating: 4.9,
    reviewCount: 158,
    badges: CORE_BADGES,
    description:
      'Three sleek, high-polish kadas to stack or wear on their own. Hypoallergenic 316L steel with 18K gold PVD — no fading, no green marks.',
    images: [img('classic-gold-kada-set')],
  },
  {
    id: 'dainty-charm-bracelet',
    name: 'Dainty Charm Bracelet',
    category: 'bracelets',
    price: 649,
    originalPrice: 849,
    rating: 4.5,
    reviewCount: 67,
    badges: CORE_BADGES,
    description:
      'A fine chain bracelet scattered with tiny heart, star and coin charms. Light, delicate and anti-tarnish — perfect for everyday stacking.',
    images: [img('dainty-charm-bracelet')],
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
      'Snug, lightweight huggie hoops for everyday wear. Hypoallergenic 316L stainless steel is gentle on sensitive ears.',
    images: [img('huggie-hoop-earrings')],
  },
  {
    id: 'chunky-hoop-earrings',
    name: 'Chunky Hoop Earrings',
    category: 'earrings',
    price: 699,
    rating: 4.9,
    reviewCount: 189,
    badges: [...CORE_BADGES, 'Water & Sweat Resistant'],
    description:
      'Bold, rounded hoops with a mirror-polish finish that catches the light. Surprisingly lightweight, with 18K gold PVD for lasting colour.',
    images: [img('chunky-hoop-earrings')],
  },
  {
    id: 'twisted-hoop-earrings',
    name: 'Twisted Hoop Earrings',
    category: 'earrings',
    price: 599,
    originalPrice: 799,
    rating: 4.6,
    reviewCount: 74,
    badges: CORE_BADGES,
    description:
      'Rope-twisted hoops that add texture and shine to any look. Anti-tarnish 316L steel with an 18K gold PVD finish.',
    images: [img('twisted-hoop-earrings')],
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
    images: [img('gold-claw-clip')],
  },
  {
    id: 'golden-leaf-hair-comb',
    name: 'Golden Leaf Hair Comb',
    category: 'hair-accessories',
    price: 549,
    originalPrice: 699,
    rating: 4.9,
    reviewCount: 58,
    badges: CORE_BADGES,
    description:
      'A fan of sculpted golden leaves with a pearl-centred flower — made for buns, braids and festive looks. Crafted in tradition, styled for today.',
    images: [img('golden-leaf-hair-comb')],
  },
  {
    id: 'floral-hair-pins',
    name: 'Floral Hair Pins (Set of 5)',
    category: 'hair-accessories',
    price: 449,
    rating: 4.7,
    reviewCount: 81,
    badges: CORE_BADGES,
    description:
      'Traditional gold floral pins with delicate hanging charms, perfect for jasmine-adorned braids and celebrations.',
    images: [img('floral-hair-pins')],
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
