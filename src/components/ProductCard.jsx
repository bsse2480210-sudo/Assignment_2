function ProductCard({ product }) {
  return (
    <div className="card h-100 shadow-sm">
      <img
        src={product.thumbnail}
        className="card-img-top product-image"
        alt={product.title}
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{product.title}</h5>
        <p className="card-text text-muted product-description">
          {product.description.slice(0, 80)}...
        </p>
        <div className="mt-auto">
          <span className="badge bg-secondary me-2">{product.category}</span>
          <span className="badge bg-warning text-dark">★ {product.rating}</span>
          <h5 className="text-success mt-2 mb-0">${product.price}</h5>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;