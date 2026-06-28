import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { orderAPI } from '../services/api';
import './Cart.css';

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, clearCart } = useCart();
  const [address, setAddress] = useState('');
  const [placing, setPlacing] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const navigate = useNavigate();

  const handlePlaceOrder = async () => {
    if (!address.trim()) { alert('Please enter a shipping address.'); return; }
    try {
      setPlacing(true);
      const { data } = await orderAPI.place(address.trim());
      navigate(`/orders/${data.id}`);
    } catch (e) {
      alert(e.response?.data?.message || 'Failed to place order');
    } finally {
      setPlacing(false);
    }
  };

  if (cart.items.length === 0) {
    return (
      <div className="page">
        <div className="container">
          <div className="empty-state">
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🛒</div>
            <h3>Your cart is empty</h3>
            <p>Add some products to get started.</p>
            <Link to="/products" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
              Browse Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1>Shopping Cart</h1>
          <p>{cart.itemCount} item{cart.itemCount !== 1 ? 's' : ''}</p>
        </div>

        <div className="cart-layout">
          <div className="cart-items">
            {cart.items.map(item => (
              <div key={item.productId} className="cart-item card">
                <img
                  src={item.imageUrl || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100'}
                  alt={item.productName}
                />
                <div className="cart-item-info">
                  <h3>{item.productName}</h3>
                  <p className="cart-item-price">${item.unitPrice.toFixed(2)} each</p>
                </div>
                <div className="cart-item-controls">
                  <div className="qty-control">
                    <button onClick={() => updateQuantity(item.productId, item.quantity - 1)}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.productId, item.quantity + 1)}>+</button>
                  </div>
                  <span className="cart-item-subtotal">${item.subtotal.toFixed(2)}</span>
                  <button className="remove-btn" onClick={() => removeFromCart(item.productId)}>✕</button>
                </div>
              </div>
            ))}

            <button className="btn btn-ghost btn-sm" onClick={clearCart}>Clear Cart</button>
          </div>

          <div className="cart-summary card">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${cart.total.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span className="free">Free</span>
            </div>
            <div className="summary-row summary-total">
              <span>Total</span>
              <span>${cart.total.toFixed(2)}</span>
            </div>

            {showCheckout ? (
              <div className="checkout-form">
                <label className="filter-label">Shipping Address</label>
                <textarea
                  className="address-input"
                  rows={3}
                  placeholder="123 Main St, City, State 12345"
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                />
                <button className="btn btn-primary" style={{ width: '100%' }} onClick={handlePlaceOrder} disabled={placing}>
                  {placing ? 'Placing Order...' : 'Confirm Order'}
                </button>
                <button className="btn btn-ghost btn-sm" style={{ width: '100%' }} onClick={() => setShowCheckout(false)}>
                  Cancel
                </button>
              </div>
            ) : (
              <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => setShowCheckout(true)}>
                Proceed to Checkout
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
