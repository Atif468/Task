import ProductCard from "./ProductCard.jsx";

export default function Carousel({ products, carouselState }) {
  const {
    currentIndex,
    itemsPerView,
    maxIndex,
    goPrev,
    goNext,
    onTouchStart,
    onTouchMove,
    onTouchEnd,
  } = carouselState;

  const trackStyle = {
    transform: `translateX(-${(currentIndex * 100) / itemsPerView}%)`,
  };

  const cardWidth = `${100 / itemsPerView}%`;

  return (
    <div className="carousel">
      <div
        className="carousel__viewport"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div className="carousel__track" style={trackStyle}>
          {products.map((product) => (
            <div
              key={product.tag}
              className="carousel__item"
              style={{ flex: `0 0 ${cardWidth}`, minWidth: cardWidth }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
      <div className="carousel__controls">
        <button
          className="carousel__nav carousel__nav--prev"
          onClick={goPrev}
          disabled={currentIndex === 0}
          aria-label="Previous product"
        >
          ‹
        </button>
        <button
          className="carousel__nav carousel__nav--next"
          onClick={goNext}
          disabled={currentIndex >= maxIndex}
          aria-label="Next product"
        >
          ›
        </button>
      </div>
    </div>
  );
}
