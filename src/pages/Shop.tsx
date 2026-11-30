import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { categories, isCategory, products, type Category } from '../data/products';
import styles from './Shop.module.css';

const priceBands = [
  { id: 'under-500', label: 'Under ₹500', test: (p: number) => p < 500 },
  { id: '500-1000', label: '₹500 to ₹1,000', test: (p: number) => p >= 500 && p <= 1000 },
  { id: 'above-1000', label: 'Above ₹1,000', test: (p: number) => p > 1000 },
];

export default function Shop() {
  // Selected categories live in the URL (?category=earrings&category=necklaces)
  // so category links from the home page and footer open the shop pre-filtered.
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategories = useMemo(
    () => searchParams.getAll('category').filter(isCategory),
    [searchParams],
  );
  const [activePriceBand, setActivePriceBand] = useState<string | null>(null);

  const setActiveCategories = (next: Category[]) => {
    setSearchParams({ category: next }, { replace: true });
  };

  const toggleCategory = (value: Category) => {
    setActiveCategories(
      activeCategories.includes(value)
        ? activeCategories.filter((c) => c !== value)
        : [...activeCategories, value],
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
        <h1>Shop the Collection</h1>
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
