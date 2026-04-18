import Carousel from "../components/Carousel.jsx";
import useCarousel from "../hooks/useCarousel.js";

export default function FeaturesSection({ features }) {
  const carouselState = useCarousel(features.products.length);
  const [beforeBrand, afterBrand] = features.title.split("Grafterr");

  return (
    <section id="features" className="features-section">
      <div className="features-section__decorations">
        <span className="features-shape features-shape--teal" />
        <span className="features-shape features-shape--coral" />
      </div>
      <div className="features-section__header">
        <h2 className="features-section__title">
          {beforeBrand}
          <span className="features-section__brand">Grafterr</span>
          {afterBrand}
          <span className="features-section__accent">
            {features.titleAccent}
          </span>
        </h2>
        <p className="features-section__subtitle">{features.subtitle}</p>
        <div className="features-section__divider" />
      </div>
      <Carousel products={features.products} carouselState={carouselState} />
    </section>
  );
}
