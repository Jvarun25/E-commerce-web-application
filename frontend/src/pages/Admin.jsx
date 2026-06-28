import { useState, useEffect } from 'react';
import { productAPI, orderAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Admin.css';

export default function Admin() {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('products');
  const [form, setForm] = useState({ name: '', description: '', price: '', stockQuantity: '', category: '', imageUrl: '' });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (!user || !isAdmin) { navigate('/'); return; }
    productAPI.getAll({ size: 100 })
      .then(({ data }) => setProducts(data.content))
      .finally(() => setLoading(false));
  }, [user, isAdmin, navigate]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await productAPI.delete(id);
      setProducts(p => p.filter(x => x.id !== id));
      setMsg('Product deleted.');
    } catch { setMsg('Failed to delete product.'); }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setSaving(true); setMsg('');
    try {
      const { data } = await productAPI.create({
        ...form,
        price: parseFloat(form.price),
        stockQuantity: parseInt(form.stockQuantity),
      });
      setProducts(p => [data, ...p]);
      setForm({ name: '', description: '', price: '', stockQuantity: '', category: '', imageUrl: '' });
      setMsg('Product created successfully!');
    } catch (e) {
      setMsg(e.response?.data?.message || 'Failed to create product.');
    } finally {
      setSaving(false);
    }
  };

  const update = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }));

  if (loading) return <div className="spinner" style={{ marginTop: '4rem' }} />;

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1>Admin Dashboard</h1>
          <p>Manage products and orders</p>
        </div>

        <div className="admin-tabs">
          <button className={`tab-btn ${tab === 'products' ? 'active' : ''}`} onClick={() => setTab('products')}>
            Products ({products.length})
          </button>
          <button className={`tab-btn ${tab === 'create' ? 'active' : ''}`} onClick={() => setTab('create')}>
            + New Product
          </button>
        </div>

        {msg && <div className={`alert ${msg.includes('success') || msg.includes('deleted') ? 'alert-success' : 'alert-error'}`}>{msg}</div>}

        {tab === 'products' && (
          <div className="admin-table-wrap card">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th><th>Image</th><th>Name</th><th>Category</th>
                  <th>Price</th><th>Stock</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.id}>
                    <td>#{p.id}</td>
                    <td>
                      <img src={p.imageUrl || ''} alt={p.name} className="admin-thumb" />
                    </td>
                    <td><strong>{p.name}</strong></td>
                    <td><span className="badge badge-slate">{p.category}</span></td>
                    <td>${p.price.toFixed(2)}</td>
                    <td>
                      <span className={p.stockQuantity === 0 ? 'out-stock-label' : ''}>
                        {p.stockQuantity}
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-sm btn-outline" style={{ color: 'var(--error)', borderColor: 'var(--error)' }} onClick={() => handleDelete(p.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'create' && (
          <div className="create-product-form card">
            <h2>New Product</h2>
            <form onSubmit={handleCreate}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Name *</label>
                  <input type="text" required value={form.name} onChange={update('name')} placeholder="Product name" />
                </div>
                <div className="form-group">
                  <label>Category *</label>
                  <input type="text" required value={form.category} onChange={update('category')} placeholder="e.g. Electronics" />
                </div>
                <div className="form-group">
                  <label>Price *</label>
                  <input type="number" required step="0.01" min="0.01" value={form.price} onChange={update('price')} placeholder="29.99" />
                </div>
                <div className="form-group">
                  <label>Stock *</label>
                  <input type="number" required min="0" value={form.stockQuantity} onChange={update('stockQuantity')} placeholder="100" />
                </div>
                <div className="form-group" style={{ gridColumn: '1/-1' }}>
                  <label>Image URL</label>
                  <input type="url" value={form.imageUrl} onChange={update('imageUrl')} placeholder="https://..." />
                </div>
                <div className="form-group" style={{ gridColumn: '1/-1' }}>
                  <label>Description</label>
                  <textarea rows={3} value={form.description} onChange={update('description')} placeholder="Product description..." />
                </div>
              </div>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? 'Saving...' : 'Create Product'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
