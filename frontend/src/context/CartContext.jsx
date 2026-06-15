import { createContext, useContext, useState, useCallback } from 'react';
import { cartService } from '../services/cartService';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);
  const { isAuthenticated } = useAuth();

  const fetchCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCart(null);
      return;
    }
    setLoading(true);
    try {
      const res = await cartService.getCart();
      setCart(res.data.data);
    } catch {
      setCart(null);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  const addToCart = async (productId, quantity = 1) => {
    const res = await cartService.addItem({ productId, quantity });
    setCart(res.data.data);
    return res.data;
  };

  const updateQuantity = async (itemId, quantity) => {
    const res = await cartService.updateItem(itemId, quantity);
    setCart(res.data.data);
  };

  const removeFromCart = async (itemId) => {
    const res = await cartService.removeItem(itemId);
    setCart(res.data.data);
  };

  return (
    <CartContext.Provider value={{
      cart,
      loading,
      cartCount: cart?.totalItems || 0,
      fetchCart,
      addToCart,
      updateQuantity,
      removeFromCart,
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};
