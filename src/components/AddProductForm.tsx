import { useState } from 'react';
import type { FormEvent } from 'react';
import type { Product } from '../types';

interface AddProductFormProps {
  categories: string[];
  nextId: number;
  onAdd: (product: Product) => void;
  onClose: () => void;
}

export function AddProductForm({ categories, nextId, onAdd, onClose }: AddProductFormProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [brand, setBrand] = useState('');
  const [price, setPrice] = useState('');
  const [rating, setRating] = useState('');
  const [description, setDescription] = useState('');
  const [inStock, setInStock] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate(): Record<string, string> {
    const errs: Record<string, string> = {};

    if (!name.trim()) {
      errs.name = 'Product name is required.';
    } else if (name.trim().length > 100) {
      errs.name = 'Product name must be 100 characters or less.';
    }

    const resolvedCategory = category === '__new__' ? newCategory.trim() : category;
    if (!resolvedCategory) {
      errs.category = 'Category is required.';
    }

    if (!brand.trim()) {
      errs.brand = 'Brand is required.';
    }

    const priceNum = parseFloat(price);
    if (!price.trim()) {
      errs.price = 'Price is required.';
    } else if (isNaN(priceNum)) {
      errs.price = 'Price must be a number.';
    } else if (priceNum < 0) {
      // BUG: should be priceNum <= 0 — allows $0.00 as valid price
      errs.price = 'Price must be greater than zero.';
    }

    const ratingNum = parseFloat(rating);
    if (!rating.trim()) {
      errs.rating = 'Rating is required.';
    } else if (isNaN(ratingNum)) {
      errs.rating = 'Rating must be a number.';
    } else if (ratingNum < 0 || ratingNum > 5) {
      errs.rating = 'Rating must be between 0 and 5.';
    }

    if (!description.trim()) {
      errs.description = 'Description is required.';
    }

    return errs;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);

    if (Object.keys(errs).length > 0) return;

    const resolvedCategory = category === '__new__' ? newCategory.trim() : category;

    const product: Product = {
      id: nextId,
      name: name.trim(),
      category: resolvedCategory,
      brand: brand.trim(),
      price: parseFloat(parseFloat(price).toFixed(2)),
      rating: parseFloat(parseFloat(rating).toFixed(1)),
      description: description.trim(),
      inStock,
      image: '/images/1.jpg',
    };

    onAdd(product);

    // BUG: form resets most fields but does not reset inStock back to default
    setName('');
    setCategory('');
    setNewCategory('');
    setBrand('');
    setPrice('');
    setRating('');
    setDescription('');
    setErrors({});
  }

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-label="Add new product">
      <div className="modal-content add-product-modal" onClick={(e) => e.stopPropagation()}>
        <header className="modal-header">
          <h2>Add New Product</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </header>

        <form className="add-product-form" onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <label htmlFor="product-name">Product Name</label>
            <input
              id="product-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Chocolate Cookie"
              data-testid="product-name-input"
            />
            {errors.name && <span className="field-error" role="alert">{errors.name}</span>}
          </div>

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="product-category">Category</label>
              <select
                id="product-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                data-testid="product-category-select"
              >
                <option value="">Select category</option>
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
                <option value="__new__">+ New Category</option>
              </select>
              {category === '__new__' && (
                <input
                  type="text"
                  className="new-category-input"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder="Enter new category"
                  data-testid="new-category-input"
                />
              )}
              {errors.category && <span className="field-error" role="alert">{errors.category}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="product-brand">Brand</label>
              <input
                id="product-brand"
                type="text"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                placeholder="e.g. Nabisco"
                data-testid="product-brand-input"
              />
              {errors.brand && <span className="field-error" role="alert">{errors.brand}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="product-price">Price ($)</label>
              <input
                id="product-price"
                type="number"
                step="0.01"
                min="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="0.00"
                data-testid="product-price-input"
              />
              {errors.price && <span className="field-error" role="alert">{errors.price}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="product-rating">Rating</label>
              <input
                id="product-rating"
                type="number"
                step="0.1"
                min="0"
                max="5"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                placeholder="0.0 – 5.0"
                data-testid="product-rating-input"
              />
              {errors.rating && <span className="field-error" role="alert">{errors.rating}</span>}
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="product-description">Description</label>
            <textarea
              id="product-description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief product description"
              data-testid="product-description-input"
            />
            {errors.description && <span className="field-error" role="alert">{errors.description}</span>}
          </div>

          <div className="form-field form-field-inline">
            <label htmlFor="product-instock">
              <input
                id="product-instock"
                type="checkbox"
                checked={inStock}
                onChange={(e) => setInStock(e.target.checked)}
                data-testid="product-instock-checkbox"
              />
              In Stock
            </label>
          </div>

          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="submit-btn" data-testid="add-product-submit">
              Add Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
