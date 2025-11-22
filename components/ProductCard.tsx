import styles from "../app/page.module.css";

interface ProductProps {
  product: {
    id: number;
    title: string;
    price: number;
    category: string;
    images?: string[];
    thumbnail?: string;
  };
}

export default function ProductCard({ product }: ProductProps) {
  return (
    <div className={styles.card}>
      {/* DummyJSON uses "thumbnail", not "image" */}
      <img
        src={product.thumbnail || product.images?.[0]}
        alt={product.title}
        className={styles.image}
      />

      <div className={styles.info}>
        <p className={styles.title}>{product.title}</p>
        <p className={styles.category}>{product.category}</p>

        <div className={styles.priceRow}>
          <span className={styles.price}>₹{Math.round(product.price)}</span>
          <button className={styles.addBtn}>Add</button>
        </div>
      </div>
    </div>
  );
}
