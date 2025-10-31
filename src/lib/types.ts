// Типы для TypeScript
export interface Category {
  id: number;
  name: string;
  description?: string;
  image_url?: string;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: number;
  slug?: string;
  name: string;
  description?: string;
  price: number;
  image_url?: string;
  category_id?: number;
  stock_quantity: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  // Связанная категория
  category?: Category;
}

