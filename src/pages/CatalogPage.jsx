import { useState } from "react";
import { classicCatalogMenu, classicCatalogData } from "../data.js";
import {
  getClassicSectionSlug,
  getClassicSectionProducts,
  getProduct,
  navigate
} from "../utils.js";
import ProductGrid from "../components/ProductGrid.jsx";

export default function CatalogPage({ cart, favorites, onOpenProduct, onToggleFavorite, onAddToCart, onChangeQty }) {
  const [activeKey, setActiveKey] = useState("mebel");
  const [hoverKey, setHoverKey] = useState(null);
  const sectionKey = hoverKey || activeKey;
  const section = classicCatalogData[sectionKey] || classicCatalogData.mebel;
  const sectionSlug = getClassicSectionSlug(sectionKey);
  const sectionProducts = getClassicSectionProducts(sectionKey);
  const productActions = { cart, favorites, onOpenProduct, onToggleFavorite, onAddToCart, onChangeQty };

  return (
    <section className="page active">
      <section className="catalog-classic">
        <div className="catalog-classic-head">
          <div className="catalog-brand">
            <span className="catalog-brand-badge">u</span>
            <span>uzum market</span>
          </div>
          <button className="catalog-head-btn" type="button">Katalog</button>
          <div className="catalog-search-fake">Mahsulotlar va turkumlar izlash</div>
        </div>
        <div className="catalog-classic-body">
          <aside className="catalog-side" onMouseLeave={() => setHoverKey(null)}>
            {classicCatalogMenu.map((item) => (
              <button
                key={item.key}
                type="button"
                className={`catalog-side-item${item.key === sectionKey ? " active" : ""}`}
                onClick={() => { setActiveKey(item.key); setHoverKey(null); }}
                onMouseEnter={() => setHoverKey(item.key)}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
                <span className="arrow">›</span>
              </button>
            ))}
          </aside>
          <div className="catalog-main">
            <h2 className="catalog-main-title">{section.title}</h2>
            <div className="catalog-product-links">
              {section.products.slice(0, 5).map((item, idx) => {
                const product = item.productId ? getProduct(item.productId) : null;
                const name = product ? product.name : item.name;
                return (
                  <button
                    key={idx}
                    type="button"
                    className="catalog-product-link"
                    onClick={() => navigate(`#category/${encodeURIComponent(sectionSlug)}`)}
                  >
                    {name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="section-head">
          <div>
            <h2 className="section-title">{section.title} mahsulotlari</h2>
            <p className="section-sub">Bu bo'limdagi mahsulotlar oddiy product kartalari ko'rinishida berildi.</p>
          </div>
          <button
            className="link-btn"
            type="button"
            onClick={() => navigate(`#category/${encodeURIComponent(sectionSlug)}`)}
          >
            Barchasini ko'rish
          </button>
        </div>
        <ProductGrid
          list={sectionProducts}
          emptyTitle="Mahsulot topilmadi"
          emptyCopy="Bu bo'limga tez orada yangi mahsulotlar qo'shiladi."
          {...productActions}
        />
      </section>
    </section>
  );
}
