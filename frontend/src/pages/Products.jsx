import { useState, useEffect, useCallback } from 'react';
import { productAPI } from '../services/api';
import ProductCard from '../components/products/ProductCard';
import './Products.css';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [filters, setFilters] = useState({ category: '', search: '', sortBy: 'createdAt', direction: 'desc' });

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const params = { page, size: 12, ...filters };
      const { data } = await productAPI.getAll(params);
      setProducts(data.content);
      setTotalPages(data.totalPages);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [page, filters]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);
  useEffect(() => {
    productAPI.getCategories().then(({ data }) => setCategories(data)).catch(() => {});
  }, []);

  const updateFilter = (key, val) => {
    setFilters(f => ({ ...f, [key]: val }));
    setPage(0);
  };

  return (
    <div className="page products-page">
      <div className="container">
        <div className="page-header">
          <h1>Shop All Products</h1>
          <p>{!loading && `Showing ${products.length} items`}</p>
        </div>

        <div className="products-layout">
          {/* Sidebar filters */}
          <aside className="filters-sidebar">
            <div className="filter-group">
              <label className="filter-label">Search</label>
              <input
                className="filter-input"
                type="text"
                placeholder="Search products..."
                value={filters.search}
                onChange={e => updateFilter('search', e.target.value)}
              />
            </div>

            <div className="filter-group">
              <label className="filter-label">Category</label>
              <select
                className="filter-input"
                value={filters.category}
                onChange={e => updateFilter('category', e.target.value)}
              >
                <option value="">All Categories</option>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div className="filter-group">
              <label className="filter-label">Sort by</label>
              <select
                className="filter-input"
                value={`${filters.sortBy}-${filters.direction}`}
                onChange={e => {
                  const [sortBy, direction] = e.target.value.split('-');
                  setFilters(f => ({ ...f, sortBy, direction }));
                  setPage(0);
                }}
              >
                <option value="createdAt-desc">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A–Z</option>
              </select>
            </div>

            {(filters.category || filters.search) && (
              <button
                className="btn btn-ghost btn-sm"
                style={{ width: '100%' }}
                onClick={() => { setFilters({ category: '', search: '', sortBy: 'createdAt', direction: 'desc' }); setPage(0); }}
              >
                Clear Filters
              </button>
            )}
          </aside>

          <div className="products-main">
            {loading ? (
              <div className="spinner" />
            ) : products.length === 0 ? (
              <div className="empty-state">
                <h3>No products found</h3>
                <p>Try adjusting your filters.</p>
              </div>
            ) : (
              <>
                <div className="products-grid">
                  {products.map(p => <ProductCard key={p.id} product={p} />)}
                </div>

                {totalPages > 1 && (
                  <div className="pagination">
                    <button className="btn btn-ghost btn-sm" disabled={page === 0} onClick={() => setPage(p => p - 1)}>
                      ← Prev
                    </button>
                    <span className="page-info">Page {page + 1} of {totalPages}</span>
                    <button className="btn btn-ghost btn-sm" disabled={page >= totalPages - 1} onClick={() => setPage(p => p + 1)}>
                      Next →
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
