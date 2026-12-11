import Hero from "../components/home/Hero";
import Categories from "../components/home/Categories";
import FeaturedProducts from "../components/home/FeaturedProducts";
import AboutPreview from "../components/home/AboutPreview";

export default function Home({ products, onAdd }) {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedProducts products={products} onAdd={onAdd} />
      <AboutPreview />
    </>
  );
}
