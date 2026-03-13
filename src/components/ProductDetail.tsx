import type { Product } from '../types';

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
}

export function ProductDetail({ product, onClose }: ProductDetailProps) {
  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-label="Product details">
      <article className="modal-content" onClick={(e) => e.stopPropagation()}>
        <header className="modal-header">
          <h2>{product.name}</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </header>
        <img
          className="modal-image"
          src={product.image}
          alt={product.name}
        />
        <div className="modal-body">
          <dl className="detail-list">
            <dt>Brand</dt>
            <dd>{product.brand}</dd>

            <dt>Category</dt>
            <dd>{product.category}</dd>

            <dt>Price</dt>
            <dd className="detail-price">${product.price.toFixed(2)}</dd>

            <dt>Rating</dt>
            <dd>
              {'★'.repeat(Math.round(product.rating))}
              {'☆'.repeat(5 - Math.round(product.rating))} {product.rating} / 5
            </dd>

            <dt>Availability</dt>
            <dd>
              <span className={`badge ${product.inStock ? 'badge-in-stock' : 'badge-out-of-stock'}`}>
                In Stock
              </span>
            </dd>

            <dt>Description</dt>
            <dd className="detail-description">{product.description}</dd>
          </dl>
        </div>
      </article>
    </div>
  );
}
