import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";

export default function AboutPreview() {
  const { isArabic } = useLanguage();

  return (
    <section className="about-preview">
      <div className="about-preview-image">
        <img src="https://images.unsplash.com/photo-1604881991720-f91add269bed?w=900" alt="Handmade yarn and crochet" />
      </div>
      <div className="about-preview-content">
        <span className="eyebrow">{isArabic ? "تعرفي علينا أكثر" : "A little about us"}</span>
        <h2>{isArabic ? <>صُنع بحب، <em>خصيصاً لكِ.</em></> : <>Made with Love, <em>Just for You.</em></>}</h2>
        <p>
          {isArabic
            ? "في كروشيه نوني، نصنع كل قطعة يدوياً بعناية وإبداع وصبر وحب. نؤمن أن أجمل الهدايا هي المصنوعة باليد."
            : "At Crochet Noni, every piece is carefully handcrafted with creativity, patience and love. We believe the best gifts are the ones made by hand."}
        </p>
        <Link to="/about" className="btn-primary">
          {isArabic ? "اكتشفي قصتنا ←" : "Discover Our Story →"}
        </Link>
      </div>
    </section>
  );
}
