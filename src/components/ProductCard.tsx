import { Link } from 'react-router-dom';
import type { Product } from '../data/products';
import { CURRENCY } from '../data/products';
import styles from './ProductCard.module.css';

export default function ProductCard({ product }: { product: Product }) {
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;

  return (
    <Link to={`/product/${product.id}`} className={styles.card}>
      <div className={styles.imageWrap}>
        <img src={product.images[0]} alt={product.name} loading="lazy" />
        {hasDiscount && <span className={styles.saleTag}>Sale</span>}
      </div>
      <div className={styles.info}>
        <h3 className={styles.name}>{product.name}</h3>
        <div className={styles.rating}>
          ★ {product.rating.toFixed(1)} <span>({product.reviewCount})</span>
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
      </div>
    </Link>
  );
}
