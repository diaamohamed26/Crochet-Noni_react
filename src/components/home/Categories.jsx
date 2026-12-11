import { Link } from "react-router-dom";
import { ShoppingBag, Rabbit, Shirt, Flower2 } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

const categories = [
  { name: "Bags", ar: "شنط", icon: ShoppingBag },
  { name: "Dolls", ar: "عرائس", icon: Rabbit },
  { name: "Clothing", ar: "ملابس", icon: Shirt },
  { name: "Accessories", ar: "إكسسوارات", icon: Flower2 }
];

export default function Categories() {
  const { isArabic } = useLanguage();

  return (
    <section className="section categories-section">
      <div className="section-heading">
        <span className="eyebrow">{isArabic ? "اختاري المفضل لديكِ" : "Find your favorite"}</span>
        <h2>{isArabic ? <>تسوقي حسب <em>الفئة</em></> : <>Shop by <em>Category</em></>}</h2>
        <p>{isArabic ? "قطع يدوية جميلة لكل المناسبات." : "Little handmade treasures for every occasion."}</p>
      </div>
      <div className="categories-grid">
        {categories.map(({ name, ar, icon: Icon }) => (
          <Link key={name} to={`/products?category=${name}`} className="category-card">
            <Icon size={33} strokeWidth={1.4} />
            <h3>{isArabic ? ar : name}</h3>
            <span>{isArabic ? "اكتشفي المجموعة ←" : "Explore collection →"}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
