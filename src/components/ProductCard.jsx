export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <div className="product-card__content">
        <p className="product-card__badge">{product.tag}</p>
      </div>
      <div className="product-card__media">
        <img
          className="product-card__image"
          src={product.image}
          alt={product.alt}
        />
      </div>
    </article>
  );
}
