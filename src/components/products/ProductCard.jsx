import { ShoppingBag } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

const categoryNames = {
  Bags: "شنط",
  Dolls: "عرائس",
  Clothing: "ملابس",
  Accessories: "إكسسوارات"
};

export default function ProductCard({ product, onAdd }) {
  const { isArabic } = useLanguage();
  const name = isArabic ? product.nameAr : product.name;
  const description = isArabic ? product.descriptionAr : product.description;

  return (
    <article className="product-card">
      <div className="product-image">
        <img src={product.image} alt={name} loading="lazy" />
        <button className="quick-add" onClick={() => onAdd(product)} aria-label={isArabic ? `أضيفي ${name} للسلة` : `Add ${name} to cart`}>
          <ShoppingBag size={19} />
        </button>
      </div>
      <div className="product-info">
        <span className="product-category">
          {isArabic ? categoryNames[product.category] : product.category}
        </span>
        <h3>{name}</h3>
        <p>{description}</p>
        <div className="product-bottom">
          <strong>{product.price} {isArabic ? "جنيه" : "EGP"}</strong>
          <button onClick={() => onAdd(product)}>
            {isArabic ? "أضيفي للسلة +" : "Add to cart +"}
          </button>
        </div>
      </div>
    </article>
  );
}
