export interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  stock: number;
  image_url: string | null;
  category: string;
  created_at: string;
  updated_at: string;
}

export interface Transaction {
  id: string;
  user_id: string;
  product_id: string;
  quantity: number;
  total_price: number;
  status: 'pending' | 'completed' | 'cancelled';
  created_at: string;
}

export interface ProductFavorite {
  id: string;
  user_id: string;
  product_id: string;
  created_at: string;
}

export interface UserProfile {
  id: string;
  user_id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  role: 'user' | 'admin';
  created_at: string;
}

// Page Props Types
// Note: In Next.js 15+, searchParams is a Promise.

export interface ProductsPageProps {
  searchParams: Promise<{
    page?: string;
    query?: string;
    category?: string;
  }>;
}

export interface InventoryPageProps {
  searchParams: Promise<{
    page?: string;
    query?: string;
    stock_status?: string;
  }>;
}

export interface LoginPageProps {
  searchParams: Promise<{
    error?: string;
    callbackUrl?: string;
  }>;
}

export interface UsersPageProps {
  searchParams: Promise<{
    page?: string;
    query?: string;
    role?: string;
  }>;
}

// Aliases matching the requested names in the ticket
export type ProductsPage = ProductsPageProps;
export type InventoryPage = InventoryPageProps;
export type LoginPage = LoginPageProps;
export type UsersPage = UsersPageProps;

// Constants
export const PRODUCTS_PER_PAGE = 10;
export const DEFAULT_CURRENCY = 'SAR';
