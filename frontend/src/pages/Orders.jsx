import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { orderAPI } from '../services/api';
import './Orders.css';

const STATUS_COLORS = {
  PENDING: 'badge-warning',
  CONFIRMED: 'badge-slate',
  SHIPPED: 'badge-accent',
  DELIVERED: 'badge-success',
  CANCELLED: '',
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderAPI.getAll()
      .then(({ data }) => setOrders(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="spinner" style={{ marginTop: '4rem' }} />;

  if (orders.length === 0) {
    return (
      <div className="page">
        <div className="container">
          <div className="empty-state">
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📦</div>
            <h3>No orders yet</h3>
            <p>When you place an order, it'll appear here.</p>
            <Link to="/products" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>Start Shopping</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1>My Orders</h1>
          <p>{orders.length} order{orders.length !== 1 ? 's' : ''}</p>
        </div>

        <div className="orders-list">
          {orders.map(order => (
            <Link to={`/orders/${order.id}`} key={order.id} className="order-card card">
              <div className="order-card-header">
                <div>
                  <span className="order-id">Order #{order.id}</span>
                  <span className="order-date">
                    {new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </span>
                </div>
                <span className={`badge ${STATUS_COLORS[order.status] || 'badge-slate'}`}>{order.status}</span>
              </div>

              <div className="order-card-items">
                {order.items.slice(0, 3).map(item => (
                  <span key={item.productId} className="order-item-chip">
                    {item.productName} ×{item.quantity}
                  </span>
                ))}
                {order.items.length > 3 && (
                  <span className="order-item-chip more">+{order.items.length - 3} more</span>
                )}
              </div>

              <div className="order-card-footer">
                <span className="order-total">${order.totalAmount.toFixed(2)}</span>
                <span className="view-details">View Details →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
