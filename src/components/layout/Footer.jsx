import { Link } from "react-router-dom";
import { Heart, ExternalLink, MessageCircle } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

const facebook = "https://www.facebook.com/profile.php?id=61553146078432";
const whatsapp = "https://chat.whatsapp.com/EOtTGVQUjbt8B6rcfixbV1?s=sh&p=a&iam=2";

export default function Footer() {
  const { isArabic } = useLanguage();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div>
          <h2>Crochet Noni <Heart size={17} /></h2>
          <p>{isArabic ? "صُنع بحب، خصيصاً لكِ." : "Handmade with love, made just for you."}</p>
        </div>
        <div>
          <h3>{isArabic ? "روابط سريعة" : "Quick Links"}</h3>
          <Link to="/">{isArabic ? "الرئيسية" : "Home"}</Link>
          <Link to="/products">{isArabic ? "تسوقي الآن" : "Shop"}</Link>
          <Link to="/about">{isArabic ? "من نحن" : "About Us"}</Link>
          <Link to="/contact">{isArabic ? "اتصلي بنا" : "Contact"}</Link>
        </div>
        <div>
          <h3>{isArabic ? "تابعينا" : "Follow Us"}</h3>
          <a href={facebook} target="_blank" rel="noreferrer"><ExternalLink size={18} /> Facebook</a>
          <a href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp</a>
        </div>
      </div>
      <div className="copyright">
        © {new Date().getFullYear()} Crochet Noni. {isArabic ? "صُنع بكل حب ♡" : "Made with ♡"}
      </div>
    </footer>
  );
}
