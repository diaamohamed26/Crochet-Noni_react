import { Link } from "react-router-dom";
import ProductCard from "../products/ProductCard";
import { useLanguage } from "../../context/LanguageContext";

export default function FeaturedProducts({ products, onAdd }) {
  const { isArabic } = useLanguage();

  return (
    <section className="section featured-section">
      <div className="section-heading">
        <span className="eyebrow">{isArabic ? "إبداعاتنا الصغيرة" : "Our little creations"}</span>
        <h2>{isArabic ? <>منتجات <em>مميزة</em></> : <>Featured <em>Products</em></>}</h2>
        <p>{isArabic ? "قطع مصنوعة يدوياً لتجعل يومك أجمل." : "Handcrafted pieces to make your day special."}</p>
      </div>
      <div className="products-grid">
        {products.slice(0, 3).map(product => (
          <ProductCard key={product.id} product={product} onAdd={onAdd} />
        ))}
      </div>
      <Link to="/products" className="view-all">
        {isArabic ? "شاهدي كل المنتجات ←" : "View All Products →"}
      </Link>
    </section>
  );
}
