import { useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { categories, products, type Category } from '../data/products';
import styles from './Shop.module.css';

const priceBands = [
  { id: 'under-25', label: 'Under $25', test: (p: number) => p < 25 },
  { id: '25-40', label: '$25 to $40', test: (p: number) => p >= 25 && p <= 40 },
  { id: 'above-40', label: 'Above $40', test: (p: number) => p > 40 },
];

export default function Shop() {
  const [activeCategories, setActiveCategories] = useState<Category[]>([]);
  const [activePriceBand, setActivePriceBand] = useState<string | null>(null);

  const toggleCategory = (value: Category) => {
    setActiveCategories((prev) =>
      prev.includes(value) ? prev.filter((c) => c !== value) : [...prev, value],
    );
  };

  const filtered = useMemo(() => {
    const band = priceBands.find((b) => b.id === activePriceBand);
    return products.filter((p) => {
      const categoryMatch = activeCategories.length === 0 || activeCategories.includes(p.category);
      const priceMatch = !band || band.test(p.price);
      return categoryMatch && priceMatch;
    });
  }, [activeCategories, activePriceBand]);

  const clearFilters = () => {
    setActiveCategories([]);
    setActivePriceBand(null);
  };

  const hasFilters = activeCategories.length > 0 || activePriceBand !== null;

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.header}>
        <h1>Shop All Jewellery</h1>
        <p>{filtered.length} products</p>
      </div>

      <div className={styles.layout}>
        <aside className={styles.filters}>
          <div className={styles.filterGroup}>
            <p className={styles.filterTitle}>Category</p>
            {categories.map((cat) => (
              <label key={cat.value} className={styles.checkboxRow}>
                <input
                  type="checkbox"
                  checked={activeCategories.includes(cat.value)}
                  onChange={() => toggleCategory(cat.value)}
                />
                {cat.label}
              </label>
            ))}
          </div>

          <div className={styles.filterGroup}>
            <p className={styles.filterTitle}>Price</p>
            {priceBands.map((band) => (
              <label key={band.id} className={styles.checkboxRow}>
                <input
                  type="radio"
                  name="price-band"
                  checked={activePriceBand === band.id}
                  onChange={() =>
                    setActivePriceBand((prev) => (prev === band.id ? null : band.id))
                  }
                />
                {band.label}
              </label>
            ))}
          </div>

          {hasFilters && (
            <button type="button" className={styles.clearButton} onClick={clearFilters}>
              Clear Filters
            </button>
          )}
        </aside>

        <div className={styles.results}>
          {filtered.length === 0 ? (
            <p className={styles.empty}>No products match these filters.</p>
          ) : (
            <div className={styles.productGrid}>
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
