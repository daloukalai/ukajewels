export const BRAND = 'UKA Collections';
export const BRAND_TAGLINE = 'Crafted in Tradition. Styled for Today.';

export const WHATSAPP_DISPLAY = '+91 98800 26674';
const WHATSAPP_NUMBER = '919880026674';
export const whatsappLink = (message = 'Hi UKA Collections, I have a question.') =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

// Brand images, served from /public/images. Swap these paths for CDN URLs later.
export const IMAGES = {
  heroDesktop: '/images/hero-desktop-1983.webp',
  heroDesktopSmall: '/images/hero-desktop-1200.webp',
  heroMobile: '/images/hero-mobile-900.webp',
  roundLogo: '/images/round-logo-600.webp',
  logoMark: '/images/logo-mark-160.webp',
  why316l: '/images/why-316l.webp', // stock: unsplash.com/photos/R_pIyT1KF80
};
