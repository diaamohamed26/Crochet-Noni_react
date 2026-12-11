import { ExternalLink, MessageCircle, Heart } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const whatsapp = "https://chat.whatsapp.com/EOtTGVQUjbt8B6rcfixbV1?s=sh&p=a&iam=2";
const facebook = "https://www.facebook.com/profile.php?id=61553146078432";

export default function Contact() {
  const { isArabic } = useLanguage();

  return (
    <main className="page-container contact-page">
      <div className="page-heading">
        <span className="eyebrow">{isArabic ? "يسعدنا تواصلك معنا" : "We would love to hear from you"}</span>
        <h1>{isArabic ? <>دعينا <em>نتواصل</em></> : <>Let's <em>Connect</em></>}</h1>
        <p>{isArabic ? "لديكِ سؤال أو طلب خاص؟ تواصلي معنا." : "Have a question or want something special? Get in touch."}</p>
      </div>

      <div className="contact-cards">
        <a href={whatsapp} target="_blank" rel="noreferrer" className="contact-card">
          <MessageCircle size={35} />
          <h2>WhatsApp</h2>
          <p>{isArabic ? "انضمي إلى مجتمعنا وتواصلي معنا." : "Join our community and contact us."}</p>
          <b>{isArabic ? "انضمي إلى مجموعة واتساب ←" : "Join WhatsApp Group →"}</b>
        </a>
        <a href={facebook} target="_blank" rel="noreferrer" className="contact-card">
          <ExternalLink size={35} />
          <h2>Facebook</h2>
          <p>{isArabic ? "تابعي أحدث إبداعاتنا اليدوية." : "Follow our latest handmade creations."}</p>
          <b>{isArabic ? "زوري صفحتنا على فيسبوك ←" : "Visit Facebook Page →"}</b>
        </a>
      </div>

      <p className="contact-love">
        <Heart size={16} /> {isArabic ? "شكراً لدعمكِ الأعمال اليدوية." : "Thank you for supporting handmade art."}
      </p>
    </main>
  );
}
