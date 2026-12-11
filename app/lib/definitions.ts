// This file contains type definitions for the application data.
// It follows Next.js learning guide conventions.

export type User = {
  id: string;
  email: string;
  created_at: string;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  created_at: string;
};

export type Space = {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  created_at: string;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  discount_price?: number;
  category_id: string;
  space_id?: string;
  images: string[];
  stock_quantity: number;
  featured: boolean;
  rating: number;
  review_count: number;
  specifications?: Record<string, string>;
  created_at: string;
  updated_at: string;
};

export type CartItem = {
  id: string;
  user_id?: string;
  session_id?: string;
  product_id: string;
  quantity: number;
  created_at: string;
};

export type WishlistItem = {
  id: string;
  user_id: string;
  product_id: string;
  created_at: string;
};

export type Order = {
  id: string;
  user_id: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  total_amount: number;
  shipping_address: Record<string, string>;
  payment_method?: string;
  payment_status: 'pending' | 'paid' | 'failed';
  created_at: string;
  updated_at: string;
};

export type OrderItem = {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  price: number;
  created_at: string;
};

export type Review = {
  id: string;
  product_id: string;
  user_id: string;
  rating: number;
  comment?: string;
  created_at: string;
};

export type NewsletterSubscriber = {
  id: string;
  email: string;
  created_at: string;
};

export type ProductWithDetails = Product & {
  category: Category;
  space?: Space;
};
