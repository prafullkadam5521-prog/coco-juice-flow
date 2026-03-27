import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from "react";
import { Product } from "@/data/products";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/context/AuthContext";

const LOCAL_CART_KEY = "coco_cart_items";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  cartLoading: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

// localStorage helpers
const saveLocalCart = (items: CartItem[]) => {
  try {
    localStorage.setItem(LOCAL_CART_KEY, JSON.stringify(items));
  } catch {}
};

const loadLocalCart = (): CartItem[] => {
  try {
    const stored = localStorage.getItem(LOCAL_CART_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => loadLocalCart());
  const [cartLoading, setCartLoading] = useState(false);
  const { user } = useAuth();
  const prevUserRef = useRef<string | null>(null);

  // When user logs in, load cart from DB; when logged out, keep local cart
  useEffect(() => {
    const currentUserId = user?.id ?? null;
    const prevUserId = prevUserRef.current;
    prevUserRef.current = currentUserId;

    if (currentUserId && currentUserId !== prevUserId) {
      // User just logged in — load from DB
      loadCartFromDB();
    } else if (!currentUserId && prevUserId) {
      // User just logged out — clear and reset to local
      setItems([]);
      localStorage.removeItem(LOCAL_CART_KEY);
    }
  }, [user]);

  // Persist to localStorage whenever items change (for guest carts)
  useEffect(() => {
    if (!user) {
      saveLocalCart(items);
    }
  }, [items, user]);

  const loadCartFromDB = async () => {
    if (!user) return;
    setCartLoading(true);
    try {
      const { data, error } = await supabase
        .from("cart")
        .select(`
          id,
          product_id,
          quantity,
          products (*)
        `)
        .eq("user_id", user.id);

      if (error) throw error;

      if (data) {
        const cartItems: CartItem[] = data
          .filter((row: any) => row.products)
          .map((row: any) => ({
            product: row.products as Product,
            quantity: row.quantity,
          }));
        setItems(cartItems);
      }
    } catch (err) {
      console.error("Error loading cart:", err);
    } finally {
      setCartLoading(false);
    }
  };

  const addToCart = useCallback(
    async (product: Product, quantity = 1) => {
      // Optimistic update
      setItems((prev) => {
        const existing = prev.find((i) => i.product.id === product.id);
        if (existing) {
          return prev.map((i) =>
            i.product.id === product.id ? { ...i, quantity: i.quantity + quantity } : i
          );
        }
        return [...prev, { product, quantity }];
      });

      // Sync to DB if logged in
      if (user) {
        try {
          const { data: existing } = await supabase
            .from("cart")
            .select("id, quantity")
            .eq("user_id", user.id)
            .eq("product_id", product.id)
            .single();

          if (existing) {
            await supabase
              .from("cart")
              .update({ quantity: existing.quantity + quantity })
              .eq("id", existing.id);
          } else {
            await supabase.from("cart").insert({
              user_id: user.id,
              product_id: product.id,
              quantity,
            });
          }
        } catch (err) {
          console.error("Error syncing cart:", err);
        }
      }
    },
    [user]
  );

  const removeFromCart = useCallback(
    async (productId: string) => {
      setItems((prev) => prev.filter((i) => i.product.id !== productId));

      if (user) {
        try {
          await supabase
            .from("cart")
            .delete()
            .eq("user_id", user.id)
            .eq("product_id", productId);
        } catch (err) {
          console.error("Error removing from cart:", err);
        }
      }
    },
    [user]
  );

  const updateQuantity = useCallback(
    async (productId: string, quantity: number) => {
      if (quantity <= 0) {
        removeFromCart(productId);
        return;
      }

      setItems((prev) =>
        prev.map((i) => (i.product.id === productId ? { ...i, quantity } : i))
      );

      if (user) {
        try {
          await supabase
            .from("cart")
            .update({ quantity })
            .eq("user_id", user.id)
            .eq("product_id", productId);
        } catch (err) {
          console.error("Error updating cart:", err);
        }
      }
    },
    [user, removeFromCart]
  );

  const clearCart = useCallback(async () => {
    setItems([]);
    localStorage.removeItem(LOCAL_CART_KEY);
    if (user) {
      try {
        await supabase.from("cart").delete().eq("user_id", user.id);
      } catch (err) {
        console.error("Error clearing cart:", err);
      }
    }
  }, [user]);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{ items, addToCart, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice, cartLoading }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
