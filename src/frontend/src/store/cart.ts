export interface CartItem {
  id: number;
  name: string;
  priceCents: number;
  quantity: number;
}

const CART_STORAGE_KEY = 'local-boys-cart';

export function loadCart(): CartItem[] {
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function saveCart(items: CartItem[]): void {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.error('Failed to save cart:', error);
  }
}

export function clearStoredCart(): void {
  try {
    localStorage.removeItem(CART_STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear cart:', error);
  }
}

export function calculateTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.priceCents * item.quantity, 0);
}

export function addItemToCart(items: CartItem[], newItem: CartItem): CartItem[] {
  const existingIndex = items.findIndex((item) => item.id === newItem.id);
  
  if (existingIndex >= 0) {
    const updated = [...items];
    updated[existingIndex] = {
      ...updated[existingIndex],
      quantity: updated[existingIndex].quantity + newItem.quantity,
    };
    return updated;
  }
  
  return [...items, newItem];
}

export function updateItemQuantity(items: CartItem[], id: number, quantity: number): CartItem[] {
  if (quantity <= 0) {
    return items.filter((item) => item.id !== id);
  }
  
  return items.map((item) =>
    item.id === id ? { ...item, quantity } : item
  );
}

export function removeItemFromCart(items: CartItem[], id: number): CartItem[] {
  return items.filter((item) => item.id !== id);
}

