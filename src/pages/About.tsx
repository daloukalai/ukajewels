import { Link } from 'react-router-dom';
import { BRAND, IMAGES } from '../data/site';
import styles from './About.module.css';

const pillars = [
  {
    title: '316L Surgical-Grade Steel',
    body: 'The same corrosion-resistant alloy used in medical implants. Hypoallergenic, dense, and built to survive daily wear without bending or breaking.',
  },
  {
    title: '18K Gold PVD Coating',
    body: 'Physical Vapour Deposition bonds gold at a molecular level — far more durable than electroplating, so the colour doesn’t fade, flake, or rub off.',
  },
  {
    title: 'Anti-Tarnish, Always',
    body: 'No more green fingers or dull, cloudy chains. Every UKA piece keeps its shine through sweat, humidity, and time.',
  },
  {
    title: 'Water & Sweat Resistant',
    body: 'Hand-washing, humid days, a workout — our finish is built to handle the sweat and splashes of real, everyday life.',
  },
];

export default function About() {
  return (
    <div className={styles.page}>
      <section className={`container ${styles.hero}`}>
        <img
          src={IMAGES.roundLogo}
          alt={`${BRAND} logo`}
          width={300}
          height={300}
          className={styles.heroLogo}
        />
        <div>
          <p className={styles.kicker}>Our Story</p>
          <h1>Jewellery that keeps up with your life</h1>
          <p className={styles.lead}>
            {BRAND} was founded on a simple frustration: fine-looking jewellery that
            couldn’t survive everyday life. Rings that turned fingers green. Chains that faded
            after a few showers. We set out to build a collection that looks like fine jewellery
            and lives like it too. Today we bring the same care to our hair accessories —
            crafted in tradition, styled for today.
          </p>
        </div>
      </section>

      <section className={`container ${styles.pillars}`}>
        {pillars.map((pillar) => (
          <div key={pillar.title} className={styles.pillar}>
            <h2>{pillar.title}</h2>
            <p>{pillar.body}</p>
          </div>
        ))}
      </section>

      <section className={styles.cta}>
        <div className={`container ${styles.ctaInner}`}>
          <h2>Ready to build a collection that lasts?</h2>
          <Link to="/shop" className="btn btn-primary">
            Shop {BRAND}
          </Link>
        </div>
      </section>
    </div>
  );
}
