import { Link } from 'react-router-dom';
import { categories } from '../data/products';
import { BRAND, BRAND_TAGLINE, IMAGES, WHATSAPP_DISPLAY, whatsappLink } from '../data/site';
import styles from './Footer.module.css';

const usps = [
  { title: 'Anti-Tarnish', detail: 'Keeps its shine, wear after wear' },
  { title: '316L Stainless Steel', detail: 'Surgical-grade, hypoallergenic base' },
  { title: '18K Gold PVD', detail: 'Durable coating that resists fading' },
  { title: 'Water & Sweat Resistant', detail: 'Built for everyday wear' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.usps}`}>
        {usps.map((usp) => (
          <div key={usp.title} className={styles.uspItem}>
            <h3>{usp.title}</h3>
            <p>{usp.detail}</p>
          </div>
        ))}
      </div>

      <div className={`container ${styles.grid}`}>
        <div className={styles.about}>
          <img
            src={IMAGES.roundLogo}
            alt={`${BRAND} logo`}
            width={96}
            height={96}
            className={styles.roundLogo}
            loading="lazy"
          />
          <p className={styles.brand}>{BRAND}</p>
          <p className={styles.tagline}>
            Anti-tarnish jewellery &amp; hair accessories in 316L steel with 18K gold PVD
            coating. {BRAND_TAGLINE}
          </p>
          <a
            href={whatsappLink()}
            className={styles.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp: {WHATSAPP_DISPLAY}
          </a>
        </div>

        <div className={styles.linksCol}>
          <p className={styles.colHeading}>Shop</p>
          <Link to="/shop">Shop All</Link>
          {categories.map((cat) => (
            <Link key={cat.value} to={`/shop?category=${cat.value}`}>
              {cat.label}
            </Link>
          ))}
        </div>

        <div className={styles.linksCol}>
          <p className={styles.colHeading}>Company</p>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className={styles.newsletter}>
          <p className={styles.colHeading}>Stay in the loop</p>
          <p className={styles.newsletterCopy}>New drops and offers, straight to your inbox.</p>
          <form
            className={styles.newsletterForm}
            onSubmit={(e) => e.preventDefault()}
          >
            <input type="email" placeholder="Your email" aria-label="Email address" required />
            <button type="submit" className="btn btn-primary">
              Join
            </button>
          </form>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>&copy; {new Date().getFullYear()} {BRAND}. All rights reserved.</p>
      </div>
    </footer>
  );
}
