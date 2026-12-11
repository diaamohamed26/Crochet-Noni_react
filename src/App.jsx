import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import WhatsAppButton from "./components/layout/WhatsAppButton";
import Home from "./pages/Home";
import Products from "./pages/Products";
import About from "./pages/About";
import Contact from "./pages/Contact";
import { products } from "./data/products";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";
import "./assets/styles/index.css";

function Store() {
  const [cart, setCart] = useState([]);
  const { isArabic } = useLanguage();

  const addToCart = product => {
    setCart(current => [...current, product]);
    alert(isArabic
      ? `تمت إضافة ${product.nameAr} إلى سلة التسوق!`
      : `${product.name} added to your cart!`);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const checkout = () => {
    if (!cart.length) return;

    const message = cart.map(item =>
      `${isArabic ? item.nameAr : item.name} - ${item.price} ${isArabic ? "جنيه" : "EGP"}`
    ).join("\n");

    const order = isArabic
      ? `مرحباً كروشيه نوني! أريد طلب:\n${message}\nالإجمالي: ${total} جنيه`
      : `Hello Crochet Noni! I want to order:\n${message}\nTotal: ${total} EGP`;

    window.open("https://wa.me/?text=" + encodeURIComponent(order), "_blank");
  };

  return (
    <BrowserRouter>
      <Header cartCount={cart.length} />
      <Routes>
        <Route path="/" element={<Home products={products} onAdd={addToCart} />} />
        <Route path="/products" element={<Products products={products} onAdd={addToCart} />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Home products={products} onAdd={addToCart} />} />
      </Routes>

      <section className="cart-summary">
        <span>{isArabic ? "سلة التسوق:" : "Shopping bag:"} <b>{cart.length}</b> {isArabic ? "منتجات" : "items"}</span>
        <span>{isArabic ? "الإجمالي:" : "Total:"} <b>{total} {isArabic ? "جنيه" : "EGP"}</b></span>
        <button disabled={!cart.length} onClick={checkout}>
          {isArabic ? "اطلب عبر واتساب" : "Order on WhatsApp"}
        </button>
        {cart.length > 0 && (
          <button className="clear-cart" onClick={() => setCart([])}>
            {isArabic ? "إفراغ السلة" : "Clear cart"}
          </button>
        )}
      </section>

      <Footer />
      <WhatsAppButton />
    </BrowserRouter>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Store />
    </LanguageProvider>
  );
}
