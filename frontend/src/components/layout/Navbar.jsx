import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import './Navbar.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">🛒</span>
          <span className="brand-name">ShopFlow</span>
        </Link>

        <div className="navbar-links">
          <Link to="/products" className="nav-link">Shop</Link>
          {user && <Link to="/orders" className="nav-link">Orders</Link>}
          {user?.role === 'ADMIN' && <Link to="/admin" className="nav-link nav-admin">Admin</Link>}
        </div>

        <div className="navbar-actions">
          {user ? (
            <>
              <Link to="/cart" className="cart-btn">
                <span>🛒</span>
                <span>Cart</span>
                {cart.itemCount > 0 && <span className="cart-badge">{cart.itemCount}</span>}
              </Link>
              <span className="nav-user">Hi, {user.firstName}</span>
              <button onClick={handleLogout} className="btn btn-ghost btn-sm">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
