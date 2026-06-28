import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productAPI } from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './ProductDetail.css';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();
  const { user } = useAuth();

  useEffect(() => {
    productAPI.getById(id)
      .then(({ data }) => setProduct(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  const handleAdd = async () => {
    if (!user) { window.location.href = '/login'; return; }
    try {
      setAdding(true);
      await addToCart(product.id, qty);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch (e) {
      alert(e.response?.data?.message || 'Could not add to cart');
    } finally {
      setAdding(false);
    }
  };

  if (loading) return <div className="spinner" style={{ marginTop: '4rem' }} />;
  if (!product) return <div className="container page"><p>Product not found.</p></div>;

  return (
    <div className="page">
      <div className="container">
        <Link to="/products" className="back-link">← Back to Products</Link>

        <div className="product-detail-grid">
          <div className="detail-image-wrap">
            <img
              src={product.imageUrl || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600'}
              alt={product.name}
            />
          </div>

          <div className="detail-info">
            <span className="badge badge-slate">{product.category}</span>
            <h1 className="detail-name">{product.name}</h1>
            <p className="detail-price">${product.price.toFixed(2)}</p>
            <p className="detail-desc">{product.description}</p>

            <div className="detail-stock">
              {product.stockQuantity > 0
                ? <span className="in-stock">✓ In Stock ({product.stockQuantity} available)</span>
                : <span className="no-stock">✗ Out of Stock</span>}
            </div>

            {product.stockQuantity > 0 && (
              <div className="detail-actions">
                <div className="qty-control">
                  <button onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                  <span>{qty}</span>
                  <button onClick={() => setQty(q => Math.min(product.stockQuantity, q + 1))}>+</button>
                </div>
                <button
                  className={`btn ${added ? 'btn-success' : 'btn-primary'}`}
                  onClick={handleAdd}
                  disabled={adding}
                >
                  {added ? '✓ Added to Cart' : adding ? 'Adding...' : 'Add to Cart'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
