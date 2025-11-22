import Header from "../components/Header";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";
import styles from "./page.module.css";

// ✅ SERVER-SIDE FETCHING (SSR)
async function getProducts() {
  const res = await fetch("https://dummyjson.com/products", {
    cache: "no-store", // Always fetch fresh data
  });

  const data = await res.json();

  // ❗ Important: DummyJSON returns an object, not an array.
  // So we return only the "products" array.
  return data.products;
}

export default async function Page() {
  const products = await getProducts(); // products is now an ARRAY

  return (
    <>
    {/* ⭐ SCHEMA CODE FOR SEO ⭐ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "name": "Shoply – Shopping Store",
            "description": "Shop from a server-side rendered product listing page with high-quality items.",
          }),
        }}
      />
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className={styles.container}>
        <h1 className={styles.h1}>Products</h1>

        {/* Product Grid */}
        <section className={styles.grid}>
          {products.map((p: any) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
