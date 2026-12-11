import { Link } from "react-router-dom";
import { ArrowRight, Heart } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export default function Hero() {
  const { isArabic } = useLanguage();

  return (
    <section className="hero">
      <div className="hero-content">
        <span className="eyebrow"><Heart size={15} /> {isArabic ? "صُنع يدوياً بكل حب" : "Handmade with love"}</span>
        <h1>
          {isArabic ? <>كل غرزة تحكي <em>حكاية.</em></> : <>Every Stitch Tells a <em>Story.</em></>}
        </h1>
        <p>
          {isArabic
            ? "اكتشفي أجمل المشغولات اليدوية بالكروشيه، المصنوعة بعناية وشغف ولمسة من السحر."
            : "Discover beautiful handmade crochet creations. Made with care, passion and a little bit of magic."}
        </p>
        <div className="hero-buttons">
          <Link to="/products" className="btn-primary">
            {isArabic ? "اكتشفي المجموعة" : "Explore Collection"} <ArrowRight size={18} />
          </Link>
          <Link to="/about" className="btn-outline">{isArabic ? "قصتنا" : "Our Story"}</Link>
        </div>
        <div className="hero-note">
          {isArabic ? "♡ صُنع يدوياً ليبقى معكِ للأبد." : "♡ Made by hand, loved forever."}
        </div>
      </div>
      <div className="hero-image">
        <img src="https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=1000" alt="Handmade crochet collection" />
        <div className="floating-note">
          <span>♡</span>
          <div>
            <b>{isArabic ? "صُنع بحب" : "Made with Love"}</b>
            <small>{isArabic ? "غرزة تلو الأخرى" : "One stitch at a time"}</small>
          </div>
        </div>
      </div>
    </section>
  );
}
