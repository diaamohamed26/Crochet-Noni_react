import { useSearchParams } from "react-router-dom";
import { useState } from "react";
import ProductCard from "../components/products/ProductCard";
import { useLanguage } from "../context/LanguageContext";

export default function Products({ products, onAdd }) {
  const [params] = useSearchParams();
  const [category, setCategory] = useState(params.get("category") || "All");
  const [search, setSearch] = useState("");
  const { isArabic } = useLanguage();

  const categories = [
    ["All", "الكل"], ["Bags", "شنط"], ["Dolls", "عرائس"],
    ["Clothing", "ملابس"], ["Accessories", "إكسسوارات"]
  ];

  const filtered = products.filter(product =>
    (category === "All" || product.category === category) &&
    `${product.name} ${product.nameAr}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="page-container">
      <div className="page-heading">
        <span className="eyebrow">{isArabic ? "مجموعتنا المصنوعة يدوياً" : "Our handmade collection"}</span>
        <h1>{isArabic ? <>تسوقي <em>كل المنتجات</em></> : <>Shop <em>Everything</em></>}</h1>
        <p>{isArabic ? "اختاري قطعتك اليدوية المفضلة." : "Find your next favorite handmade treasure."}</p>
      </div>

      <input
        className="search-input"
        placeholder={isArabic ? "ابحثي عن منتج..." : "Search products..."}
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <div className="filter-list">
        {categories.map(([value, ar]) => (
          <button key={value} className={category === value ? "filter-btn active" : "filter-btn"} onClick={() => setCategory(value)}>
            {isArabic ? ar : value}
          </button>
        ))}
      </div>

      <div className="products-grid">
        {filtered.map(product => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}
      </div>

      {filtered.length === 0 && (
        <p className="empty-message">
          {isArabic ? "لم يتم العثور على منتجات. جربي البحث مرة أخرى." : "No products found. Try another search."}
        </p>
      )}
    </main>
  );
}
