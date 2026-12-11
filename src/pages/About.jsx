import { useLanguage } from "../context/LanguageContext";

export default function About() {
  const { isArabic } = useLanguage();

  return (
    <main className="page-container about-page">
      <div className="page-heading">
        <span className="eyebrow">{isArabic ? "أهلاً بكِ في عالمنا" : "Welcome to our world"}</span>
        <h1>{isArabic ? <>قصة <em>Crochet Noni</em></> : <>The Story of <em>Crochet Noni</em></>}</h1>
        <p>{isArabic ? "إبداعات يدوية صُنعت بشغف وحب." : "Handmade creations, crafted with passion and love."}</p>
      </div>
      <img className="about-main-image" src="https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=1200" alt="Handcrafted art" />
      <div className="about-text">
        <h2>{isArabic ? "كل غرزة لها حكاية ♡" : "Every Stitch Has a Story ♡"}</h2>
        <p>
          {isArabic
            ? "كروشيه نوني هو عالم من الإبداع والجمال المصنوع يدوياً، حيث نصنع كل قطعة باهتمام بالتفاصيل والكثير من الحب لتكون مميزة وخاصة بكِ."
            : "Crochet Noni is all about creativity, handmade beauty and the special feeling of owning something made just for you. Every creation is made with attention to detail and love."}
        </p>
        <p>
          {isArabic
            ? "من الشنط الجميلة إلى العرائس والإكسسوارات المميزة، نحول الأفكار إلى إبداعات يدوية، غرزة بعد غرزة."
            : "From beautiful bags to cute dolls and unique accessories, we bring handmade ideas to life, one stitch at a time."}
        </p>
      </div>
    </main>
  );
}
