import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const usps = [
  { title: 'Anti-Tarnish', detail: 'Keeps its shine, wear after wear' },
  { title: '316L Stainless Steel', detail: 'Surgical-grade, hypoallergenic base' },
  { title: '18K Gold PVD', detail: 'Durable coating that resists fading' },
  { title: 'Waterproof', detail: 'Shower, swim, sweat — no problem' },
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
          <p className={styles.brand}>UKA Jewelleries</p>
          <p className={styles.tagline}>
            Everyday fine jewellery in 316L stainless steel with 18K gold PVD coating —
            anti-tarnish, waterproof, made to last.
          </p>
        </div>

        <div className={styles.linksCol}>
          <p className={styles.colHeading}>Shop</p>
          <Link to="/shop">All Jewellery</Link>
          <Link to="/shop">Rings</Link>
          <Link to="/shop">Necklaces</Link>
          <Link to="/shop">Bracelets</Link>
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
        <p>&copy; {new Date().getFullYear()} UKA Jewelleries. All rights reserved.</p>
      </div>
    </footer>
  );
}
