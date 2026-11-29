'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Product } from '@/types/ecosystem';

export interface CartEntry {
  product: Product;
  quantity: number;
}

interface CartContextValue {
  items: CartEntry[];
  wishlistIds: string[];
  totalItems: number;
  subtotalInr: number;
  addToCart: (product: Product, qty?: number) => void;
  updateQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartEntry[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const rawCart = localStorage.getItem('ze_cart_v1');
      const rawWish = localStorage.getItem('ze_wishlist_v1');
      if (rawCart) setItems(JSON.parse(rawCart));
      if (rawWish) setWishlistIds(JSON.parse(rawWish));
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem('ze_cart_v1', JSON.stringify(items));
      localStorage.setItem('ze_wishlist_v1', JSON.stringify(wishlistIds));
    } catch {
      // ignore
    }
  }, [items, wishlistIds, hydrated]);

  const addToCart = (product: Product, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id
            ? { ...i, quantity: Math.min(product.stock_available, i.quantity + qty) }
            : i
        );
      }
      return [...prev, { product, quantity: Math.min(product.stock_available, qty) }];
    });
  };

  const updateQty = (productId: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(productId);
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.product.id === productId
          ? { ...i, quantity: Math.min(i.product.stock_available, qty) }
          : i
      )
    );
  };

  const removeFromCart = (productId: string) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const clearCart = () => setItems([]);

  const toggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotalInr = items.reduce((sum, i) => {
    const unit = i.product.price_inr * (1 - i.product.discount_percent / 100);
    return sum + unit * i.quantity;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        wishlistIds,
        totalItems,
        subtotalInr,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
        toggleWishlist,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
