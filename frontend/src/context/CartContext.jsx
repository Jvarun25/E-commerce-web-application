import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { cartAPI } from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [cart, setCart] = useState({ items: [], total: 0, itemCount: 0 });
  const [loading, setLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    if (!user) { setCart({ items: [], total: 0, itemCount: 0 }); return; }
    try {
      setLoading(true);
      const { data } = await cartAPI.get();
      setCart(data);
    } catch (e) {
      console.error('Cart fetch error', e);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => { fetchCart(); }, [fetchCart]);

  const addToCart = async (productId, quantity = 1) => {
    const { data } = await cartAPI.add(productId, quantity);
    setCart(data);
  };

  const updateQuantity = async (productId, quantity) => {
    const { data } = await cartAPI.update(productId, quantity);
    setCart(data);
  };

  const removeFromCart = async (productId) => {
    const { data } = await cartAPI.remove(productId);
    setCart(data);
  };

  const clearCart = async () => {
    await cartAPI.clear();
    setCart({ items: [], total: 0, itemCount: 0 });
  };

  return (
    <CartContext.Provider value={{ cart, loading, addToCart, updateQuantity, removeFromCart, clearCart, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
