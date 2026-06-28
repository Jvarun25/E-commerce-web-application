import { Link } from 'react-router-dom';
import './Home.css';

const FEATURES = [
  { icon: '🔐', title: 'Secure Auth', desc: 'JWT + BCrypt password protection' },
  { icon: '🛍️', title: 'Rich Catalog', desc: 'Browse, search, and filter products' },
  { icon: '🛒', title: 'Smart Cart', desc: 'Persistent cart with real-time totals' },
  { icon: '📦', title: 'Order Tracking', desc: 'Full order lifecycle management' },
];

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text">
            <span className="hero-eyebrow badge badge-accent">Full-Stack E-Commerce</span>
            <h1 className="hero-title">
              Shop smarter.<br />
              <span className="hero-accent">Ship faster.</span>
            </h1>
            <p className="hero-sub">
              A production-ready e-commerce platform built with Spring Boot, React, and MySQL.
              Secure, fast, and beautifully designed.
            </p>
            <div className="hero-actions">
              <Link to="/products" className="btn btn-primary">Browse Products</Link>
              <Link to="/register" className="btn btn-outline">Get Started</Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-card">
              <div className="hero-card-img" />
              <div className="hero-card-body">
                <div className="hero-card-tag" />
                <div className="hero-card-title" />
                <div className="hero-card-price" />
                <div className="hero-card-btn" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2 className="section-title">Built for production</h2>
          <div className="features-grid">
            {FEATURES.map((f) => (
              <div key={f.title} className="feature-card card">
                <span className="feature-icon">{f.icon}</span>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-inner">
          <h2>Ready to explore?</h2>
          <p>Browse our catalog or create an account to start shopping.</p>
          <Link to="/products" className="btn btn-primary">Shop Now →</Link>
        </div>
      </section>
    </div>
  );
}
