import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { CartItem } from './cart';
import {
  loadCart,
  saveCart,
  clearStoredCart,
  calculateTotal,
  addItemToCart,
  updateItemQuantity,
  removeItemFromCart,
} from './cart';

interface CartContextValue {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  updateQuantity: (id: number, quantity: number) => void;
  removeItem: (id: number) => void;
  clearCart: () => void;
  getTotal: () => number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    setItems(loadCart());
  }, []);

  useEffect(() => {
    saveCart(items);
  }, [items]);

  const addItem = (item: CartItem) => {
    setItems((prev) => addItemToCart(prev, item));
  };

  const updateQuantity = (id: number, quantity: number) => {
    setItems((prev) => updateItemQuantity(prev, id, quantity));
  };

  const removeItem = (id: number) => {
    setItems((prev) => removeItemFromCart(prev, id));
  };

  const clearCart = () => {
    setItems([]);
    clearStoredCart();
  };

  const getTotal = () => calculateTotal(items);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        getTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}

