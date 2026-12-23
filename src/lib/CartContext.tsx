'use client';
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Minimal product shape needed by the cart — matches the Prisma Product model fields
// used by catalog.ts so both mockData-era and DB-fetched products are compatible.
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  currency: string;
  rating: number;
  images: string[];
  description: string;
  stock: number;
  tags?: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  isLoaded: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function restoreCart() {
      const savedCart = localStorage.getItem('animewonderous_cart');
      if (!savedCart) {
        if (!cancelled) setIsLoaded(true);
        return;
      }

      let previousItems: CartItem[] = [];
      try {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) previousItems = parsed;
      } catch (error) {
        console.error('Failed to parse saved cart', error);
      }

      const quantities = new Map(
        previousItems
          .filter((item) => item && typeof item.id === 'string')
          .map((item) => [item.id, Math.max(1, Math.floor(Number(item.quantity) || 1))])
      );
      const ids = [...quantities.keys()];

      try {
        if (ids.length > 0) {
          const response = await fetch('/api/cart/resolve', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ids }),
          });
          if (!response.ok) throw new Error('Could not refresh saved cart products');

          const data = await response.json();
          const freshItems = Array.isArray(data.products)
            ? data.products.map((product: Product) => ({
                ...product,
                quantity: quantities.get(product.id) ?? 1,
              }))
            : [];
          if (!cancelled) setCart(freshItems);
        } else if (!cancelled) {
          setCart([]);
        }
      } catch (error) {
        // Preserve the saved cart when the product service is temporarily
        // unavailable. Checkout still recalculates every price on the server.
        console.error('Could not refresh saved cart; using cached values', error);
        if (!cancelled) setCart(previousItems);
      } finally {
        if (!cancelled) setIsLoaded(true);
      }
    }

    void restoreCart();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('animewonderous_cart', JSON.stringify(cart));
    }
  }, [cart, isLoaded]);

  const addToCart = (product: Product, quantity: number = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => prev.map(item => 
      item.id === productId ? { ...item, quantity } : item
    ));
  };

  const clearCart = () => setCart([]);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice, isLoaded }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}