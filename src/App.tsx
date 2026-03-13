import { useState, useEffect, useMemo, useCallback } from 'react';
import type { Product, SortOption } from './types';
import productsData from './data/products.json';
import { LoginPage } from './components/LoginPage';
import { SearchBar } from './components/SearchBar';
import { CategoryFilter } from './components/CategoryFilter';
import { StockFilter } from './components/StockFilter';
import { SortControl } from './components/SortControl';
import { ProductCard } from './components/ProductCard';
import { ProductDetail } from './components/ProductDetail';
import { AddProductForm } from './components/AddProductForm';
import { LoadingSpinner } from './components/LoadingSpinner';
import { EmptyState } from './components/EmptyState';
import './App.css';

const initialProducts: Product[] = productsData as Product[];

// BUG: categories are derived from the initial static list, not the live products state,
// so any product added with a brand-new category won't appear in the filter dropdown
const categories = Array.from(new Set(initialProducts.map((p) => p.category))).sort();

function readUrlParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    search: params.get('search') ?? '',
    category: params.get('category') ?? 'all',
    inStockOnly: params.get('inStock') === 'true',
    sort: (params.get('sort') as SortOption) ?? 'default',
  };
}

function writeUrlParams(state: { search: string; category: string; inStockOnly: boolean; sort: SortOption }) {
  const params = new URLSearchParams();
  if (state.search) params.set('search', state.search);
  if (state.category !== 'all') params.set('category', state.category);
  if (state.inStockOnly) params.set('inStock', 'true');
  if (state.sort !== 'default') params.set('sort', state.sort);

  const qs = params.toString();
  const url = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
  window.history.replaceState({}, '', url);
}

function App() {
  const [user, setUser] = useState<string | null>(() => sessionStorage.getItem('mm_user'));

  if (!user) {
    return <LoginPage onLogin={setUser} />;
  }

  return <Dashboard user={user} onLogout={() => { sessionStorage.removeItem('mm_user'); setUser(null); }} />;
}

function Dashboard({ user, onLogout }: { user: string; onLogout: () => void }) {
  const initial = readUrlParams();

  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(initial.search);
  const [category, setCategory] = useState(initial.category);
  const [inStockOnly, setInStockOnly] = useState(initial.inStockOnly);
  const [sort, setSort] = useState<SortOption>(initial.sort);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const nextProductId = useMemo(() => Math.max(...products.map((p) => p.id)) + 1, [products]);

  const handleAddProduct = useCallback((product: Product) => {
    setProducts((prev) => [...prev, product]);
    setShowAddForm(false);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    writeUrlParams({ search, category, inStockOnly, sort });
  }, [search, category, inStockOnly, sort]);

  const handleReset = useCallback(() => {
    setSearch('');
    setCategory('all');
    setInStockOnly(false);
    // BUG: sort is not reset here
  }, []);

  const filteredProducts = useMemo(() => {
    let result = products;

    if (search) {
      const term = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.brand.includes(term) // BUG: brand comparison is not lowercased
      );
    }

    if (category !== 'all') {
      result = result.filter((p) => p.category === category);
    }

    if (inStockOnly) {
      result = result.filter((p) => p.inStock);
    }

    if (sort !== 'default') {
      result = [...result].sort((a, b) => {
        switch (sort) {
          case 'price-asc':
            return a.price - b.price;
          case 'price-desc':
            return a.price - b.price; // BUG: should be b.price - a.price
          case 'rating-desc':
            return b.rating - a.rating;
          case 'name-asc':
            return a.name.localeCompare(b.name);
          default:
            return 0;
        }
      });
    }

    return result;
  }, [products, search, category, inStockOnly, sort]);

  const hasActiveFilters = search !== '' || category !== 'all' || inStockOnly || sort !== 'default';

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-top">
          <h1>Micromart</h1>
          <div className="user-info">
            <span className="user-name">{user}</span>
            <button className="logout-btn" onClick={onLogout}>Log out</button>
          </div>
        </div>
        <p className="tagline">Your favorite vending machine, online</p>
      </header>

      <main>
        <div className="actions-bar">
          <button
            className="add-product-btn"
            data-testid="add-product-button"
            onClick={() => setShowAddForm(true)}
          >
            + Add Product
          </button>
        </div>
        <section className="controls" aria-label="Product filters">
          <SearchBar value={search} onChange={setSearch} />
          <div className="filter-row">
            <CategoryFilter categories={categories} value={category} onChange={setCategory} />
            <SortControl value={sort} onChange={setSort} />
            <StockFilter checked={inStockOnly} onChange={setInStockOnly} />
            <button
              className="reset-btn"
              data-testid="reset-button"
              onClick={handleReset}
              disabled={!hasActiveFilters}
            >
              Reset Filters
            </button>
          </div>
        </section>

        <p className="results-count">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found
        </p>

        {filteredProducts.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="product-table-wrapper">
            <table className="product-table" aria-label="Product list">
              <thead>
                <tr>
                  <th className="col-product">Name</th>
                  <th className="col-price">Price</th>
                  <th className="col-rating">Rating</th>
                  <th className="col-stock">Status</th>
                  <th className="col-action"></th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} onViewDetails={setSelectedProduct} />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {selectedProduct && (
        <ProductDetail product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}

      {showAddForm && (
        <AddProductForm
          categories={categories}
          nextId={nextProductId}
          onAdd={handleAddProduct}
          onClose={() => setShowAddForm(false)}
        />
      )}
    </div>
  );
}

export default App;
