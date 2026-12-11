"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Product } from "@/lib/types";
import { supabase } from "@/lib/supabase";
import { useAuth } from "./authStore";

interface WishlistContextType {
  wishlist: Product[];
  addToWishlist: (product: Product) => Promise<void>;
  removeFromWishlist: (productId: string) => Promise<void>;
  isInWishlist: (productId: string) => boolean;
  loading: boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchWishlist();
    } else {
      const savedWishlist = localStorage.getItem('wishlist');
      if (savedWishlist) {
        setWishlist(JSON.parse(savedWishlist));
      }
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (!user) {
      localStorage.setItem('wishlist', JSON.stringify(wishlist));
    }
  }, [wishlist, user]);

  async function fetchWishlist() {
    if (!user) return;
    
    setLoading(true);
    try {
      const { data: wishlistItems, error } = await supabase
        .from('wishlist_items')
        .select('product_id')
        .eq('user_id', user.id);

      if (error) throw error;

      if (wishlistItems && wishlistItems.length > 0) {
        const productIds = wishlistItems.map((item: any) => item.product_id);
        const { data: products, error: productsError } = await supabase
          .from('products')
          .select('*')
          .in('id', productIds);

        if (productsError) throw productsError;
        setWishlist((products as Product[]) || []);
      } else {
        setWishlist([]);
      }
    } catch (error) {
      console.error('Error fetching wishlist:', error);
    } finally {
      setLoading(false);
    }
  }

  async function addToWishlist(product: Product) {
    if (user) {
      try {
        const { error } = await supabase
          .from('wishlist_items')
          .insert({
            user_id: user.id,
            product_id: product.id
          } as any);

        if (error) {
          if (error.code === '23505') {
            return;
          }
          throw error;
        }

        setWishlist(prev => [...prev, product]);
      } catch (error) {
        console.error('Error adding to wishlist:', error);
      }
    } else {
      if (!wishlist.find(item => item.id === product.id)) {
        setWishlist(prev => [...prev, product]);
      }
    }
  }

  async function removeFromWishlist(productId: string) {
    if (user) {
      try {
        const { error } = await supabase
          .from('wishlist_items')
          .delete()
          .eq('user_id', user.id)
          .eq('product_id', productId);

        if (error) throw error;

        setWishlist(prev => prev.filter(item => item.id !== productId));
      } catch (error) {
        console.error('Error removing from wishlist:', error);
      }
    } else {
      setWishlist(prev => prev.filter(item => item.id !== productId));
    }
  }

  function isInWishlist(productId: string): boolean {
    return wishlist.some(item => item.id === productId);
  }

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        loading
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
}
