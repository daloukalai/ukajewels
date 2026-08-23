import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { CURRENCY, getProductById, products } from '../data/products';
import styles from './ProductDetail.module.css';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = id ? getProductById(id) : undefined;
  const [activeImage, setActiveImage] = useState(0);

  if (!product) {
    return <Navigate to="/shop" replace />;
  }

  const hasDiscount = product.originalPrice && product.originalPrice > product.price;
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className={`container ${styles.page}`}>
      <p className={styles.breadcrumb}>
        <Link to="/shop">Shop</Link> / {product.name}
      </p>

      <div className={styles.layout}>
        <div className={styles.gallery}>
          <div className={styles.mainImage}>
            <img src={product.images[activeImage]} alt={product.name} />
          </div>
          {product.images.length > 1 && (
            <div className={styles.thumbs}>
              {product.images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  className={`${styles.thumb} ${i === activeImage ? styles.thumbActive : ''}`}
                  onClick={() => setActiveImage(i)}
                  aria-label={`Show image ${i + 1}`}
                >
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className={styles.info}>
          <h1>{product.name}</h1>
          <div className={styles.rating}>
            ★ {product.rating.toFixed(1)} <span>({product.reviewCount} reviews)</span>
          </div>

          <div className={styles.price}>
            <span className={styles.current}>
              {CURRENCY}
              {product.price}
            </span>
            {hasDiscount && (
              <span className={styles.original}>
                {CURRENCY}
                {product.originalPrice}
              </span>
            )}
          </div>

          <p className={styles.description}>{product.description}</p>

          <div className={styles.badges}>
            {product.badges.map((badge) => (
              <span key={badge} className={styles.badge}>
                {badge}
              </span>
            ))}
          </div>

          <button type="button" className="btn btn-primary" disabled title="Coming soon">
            Add to Cart — {CURRENCY}
            {product.price}
          </button>
          <p className={styles.note}>Checkout is coming soon. This is a preview storefront.</p>
        </div>
      </div>

      {related.length > 0 && (
        <section className={styles.related}>
          <h2>You May Also Like</h2>
          <div className={styles.relatedGrid}>
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
