import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
}

export function ProductCard({ product, onViewDetails }: ProductCardProps) {
  return (
    <tr className="product-row" onClick={() => onViewDetails(product)}>
      <td className="cell-product">
        <img
          className="product-thumb"
          src={product.image}
          alt={product.name}
          loading="lazy"
        />
        <div className="product-name-group">
          <span className="product-name">{product.name}</span>
          <span className="product-subtitle">{product.category} · {product.brand}</span>
        </div>
      </td>
      <td className="cell-price">${product.price.toFixed(2)}</td>
      <td className="cell-rating">
        <span className="product-rating" aria-label={`Rating: ${product.rating} out of 5`}>
          {'★'.repeat(Math.round(product.rating))}
          {'☆'.repeat(5 - Math.round(product.rating))}
          <span className="rating-number">{product.rating}</span>
        </span>
      </td>
      <td className="cell-stock">
        <span className={`stock-badge ${product.inStock ? 'in-stock' : 'out-of-stock'}`}>
          <span className="stock-dot" />
          {product.inStock ? 'In Stock' : 'Out of Stock'}
        </span>
      </td>
      <td className="cell-action">
        <button
          className="view-details-btn"
          onClick={(e) => { e.stopPropagation(); onViewDetails(product); }}
          aria-label={`View details for ${product.name}`}
        >
          View Details
        </button>
      </td>
    </tr>
  );
}
