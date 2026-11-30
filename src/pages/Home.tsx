import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { categories, products } from '../data/products';
import { BRAND, IMAGES, whatsappLink } from '../data/site';
import styles from './Home.module.css';

const strip = ['Anti-Tarnish', '316L Stainless Steel', '18K Gold PVD Coated', 'Water & Sweat Resistant'];

const testimonials = [
  {
    quote: "I've worn my kada every day for two months — sweat, humidity, hand-washing — and it still looks brand new.",
    name: 'Priya S.',
  },
  {
    quote: 'Finally jewellery that doesn’t turn my skin green. The gold tone is gorgeous.',
    name: 'Meera K.',
  },
  {
    quote: 'Heavier and more solid than I expected for the price. Feels genuinely premium.',
    name: 'Aisha R.',
  },
];

export default function Home() {
  // Two bestsellers from each category so every category is represented.
  const featured = categories.flatMap((cat) =>
    products.filter((p) => p.category === cat.value).slice(0, 2),
  );

  return (
    <div>
      <section className={styles.hero}>
        <h1 className="visually-hidden">
          {BRAND} — Anti-Tarnish Jewellery &amp; Hair Accessories
        </h1>
        <picture>
          <source media="(max-width: 700px)" srcSet={IMAGES.heroMobile} />
          <img
            className={styles.heroImage}
            src={IMAGES.heroDesktop}
            srcSet={`${IMAGES.heroDesktopSmall} 1200w, ${IMAGES.heroDesktop} 1983w`}
            sizes="100vw"
            alt={`${BRAND} — anti-tarnish jewelleries and hair accessories in 316L steel with 18K gold PVD coating`}
            fetchPriority="high"
          />
        </picture>
        <div className={`container ${styles.heroActions}`}>
          <Link to="/shop" className="btn btn-primary">
            Shop the Collection
          </Link>
          <a
            href={whatsappLink()}
            className="btn btn-outline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat on WhatsApp
          </a>
        </div>
      </section>

      <div className={styles.strip}>
        <div className={`container ${styles.stripInner}`}>
          {strip.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>

      <section className={`container ${styles.section}`}>
        <h2 className={styles.sectionTitle}>Shop by Category</h2>
        <div className={styles.categoryGrid}>
          {categories.map((cat) => (
            <Link
              key={cat.value}
              to={`/shop?category=${cat.value}`}
              className={styles.categoryTile}
            >
              <img src={cat.image} alt={cat.label} loading="lazy" />
              <span>{cat.label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className={`container ${styles.section}`}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Bestsellers</h2>
          <Link to="/shop" className={styles.viewAll}>
            View All →
          </Link>
        </div>
        <div className={styles.productGrid}>
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className={styles.story}>
        <div className={`container ${styles.storyInner}`}>
          <img
            src={IMAGES.why316l}
            alt={`${BRAND} 18K gold PVD chain on 316L stainless steel`}
            loading="lazy"
            className={styles.storyImage}
          />
          <div className={styles.storyText}>
            <h2>Why 316L + 18K Gold PVD?</h2>
            <p>
              Most gold-plated jewellery fades within weeks. UKA starts with 316L surgical-grade
              stainless steel — the same alloy used in implants — and bonds it with an 18K gold
              Physical Vapour Deposition (PVD) coating that’s many times more durable than
              traditional plating. The result: jewellery that keeps its colour through sweat,
              splashes, and everyday wear.
            </p>
            <Link to="/about" className="btn btn-outline">
              Learn About Our Craft
            </Link>
          </div>
        </div>
      </section>

      <section className={`container ${styles.section}`}>
        <h2 className={styles.sectionTitle}>Loved by Our Customers</h2>
        <div className={styles.testimonials}>
          {testimonials.map((t) => (
            <blockquote key={t.name} className={styles.testimonial}>
              <p>&ldquo;{t.quote}&rdquo;</p>
              <cite>— {t.name}</cite>
            </blockquote>
          ))}
        </div>
      </section>
    </div>
  );
}
