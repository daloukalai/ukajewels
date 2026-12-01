export const BRAND = 'UKA Collections';
export const BRAND_TAGLINE = 'Crafted in Tradition. Styled for Today.';

export const WHATSAPP_DISPLAY = '+91 98800 26674';
const WHATSAPP_NUMBER = '919880026674';
export const whatsappLink = (message = 'Hi UKA Collections, I have a question.') =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const INSTAGRAM_HANDLE = '@ukajewels';
export const INSTAGRAM_URL = 'https://www.instagram.com/ukajewels/';

// Contact-form delivery via Web3Forms (https://web3forms.com). The access key is
// designed to be public: it identifies the inbox without revealing the address.
// Paste the key Web3Forms emails you here. Never put the destination email in code.
export const CONTACT_FORM_ACCESS_KEY = 'f99e633d-d0b9-4867-9495-bdcf4bea4384';

// Brand images, served from /public/images. Swap these paths for CDN URLs later.
export const IMAGES = {
  heroDesktop: '/images/hero-desktop-1983.webp',
  heroDesktopSmall: '/images/hero-desktop-1200.webp',
  heroMobile: '/images/hero-mobile-900.webp',
  roundLogo: '/images/round-logo-600.webp',
  logoMark: '/images/logo-mark-160.webp',
  why316l: '/images/why-316l.webp', // stock: unsplash.com/photos/R_pIyT1KF80
};
