import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { orderAPI } from '../services/api';
import './OrderDetail.css';

const STATUS_STEPS = ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED'];
const STATUS_COLORS = {
  PENDING: 'badge-warning',
  CONFIRMED: 'badge-slate',
  SHIPPED: 'badge-accent',
  DELIVERED: 'badge-success',
  CANCELLED: '',
};

export default function OrderDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderAPI.getById(id)
      .then(({ data }) => setOrder(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="spinner" style={{ marginTop: '4rem' }} />;
  if (!order) return <div className="container page"><p>Order not found.</p></div>;

  const currentStep = STATUS_STEPS.indexOf(order.status);

  return (
    <div className="page">
      <div className="container">
        <Link to="/orders" className="back-link">← Back to Orders</Link>

        <div className="order-detail-header">
          <div>
            <h1>Order #{order.id}</h1>
            <p className="order-meta">
              Placed on {new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <span className={`badge ${STATUS_COLORS[order.status] || 'badge-slate'}`} style={{ fontSize: '0.9rem', padding: '0.4rem 1rem' }}>
            {order.status}
          </span>
        </div>

        {/* Status tracker */}
        {order.status !== 'CANCELLED' && (
          <div className="status-tracker card">
            {STATUS_STEPS.map((step, idx) => (
              <div key={step} className={`status-step ${idx <= currentStep ? 'active' : ''}`}>
                <div className="step-dot">{idx < currentStep ? '✓' : idx + 1}</div>
                <span>{step.charAt(0) + step.slice(1).toLowerCase()}</span>
                {idx < STATUS_STEPS.length - 1 && <div className={`step-line ${idx < currentStep ? 'active' : ''}`} />}
              </div>
            ))}
          </div>
        )}

        <div className="order-detail-grid">
          {/* Items */}
          <div className="order-items-section card">
            <h2>Items Ordered</h2>
            {order.items.map(item => (
              <div key={item.productId} className="order-item-row">
                <div className="order-item-info">
                  <span className="order-item-name">{item.productName}</span>
                  <span className="order-item-qty">Qty: {item.quantity}</span>
                </div>
                <div className="order-item-prices">
                  <span className="unit-price">${item.unitPrice.toFixed(2)} each</span>
                  <span className="subtotal-price">${item.subtotal.toFixed(2)}</span>
                </div>
              </div>
            ))}
            <div className="order-totals">
              <div className="total-row">
                <span>Subtotal</span><span>${order.totalAmount.toFixed(2)}</span>
              </div>
              <div className="total-row">
                <span>Shipping</span><span style={{ color: 'var(--success)' }}>Free</span>
              </div>
              <div className="total-row grand-total">
                <span>Total</span><span>${order.totalAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Shipping info */}
          <div className="shipping-card card">
            <h2>Shipping Address</h2>
            <p className="shipping-address">{order.shippingAddress}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
