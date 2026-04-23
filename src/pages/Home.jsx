import products from "../data/products";
import ProductCard from "../components/ProductCard";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Home() {
  // только TV (по ДЗ — 8 товаров)
  const tvProducts = products.filter((p) => p.category === "tv");

  return (
    <>
      {/* HEADER */}
      <Header />

      {/* LAYOUT */}
      <div className="layout">
        {/* SIDEBAR */}
        <aside className="sidebar">
          <Sidebar />
        </aside>

        {/* MAIN */}
        <main>
          {/* КНОПКИ (без логики — по ДЗ) */}
          <div className="filters">
            <button className="active">TV</button>
            <button>Phone</button>
            <button>Laptop</button>
          </div>

          {/* КОЛ-ВО */}
          <h2>{tvProducts.length} products</h2>

          {/* GRID */}
          <div className="grid">
            {tvProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </main>
      </div>

      {/* FOOTER */}
      <Footer />
    </>
  );
}