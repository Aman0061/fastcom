import { supabase } from './supabase';
import type { Category, Product } from './types';

// Сервис для работы с категориями
export const categoryService = {
  // Получить все категории
  async getAll(): Promise<Category[]> {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('name');
    
    if (error) throw error;
    return data || [];
  },

  // Создать категорию
  async create(category: Omit<Category, 'id' | 'created_at' | 'updated_at'>): Promise<Category> {
    const { data, error } = await supabase
      .from('categories')
      .insert([category])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Обновить категорию
  async update(id: number, updates: Partial<Category>): Promise<Category> {
    const { data, error } = await supabase
      .from('categories')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Удалить категорию
  async delete(id: number): Promise<void> {
    const { error } = await supabase
      .from('categories')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  }
};

// Функция для генерации slug из названия товара
const generateSlug = (name: string): string => {
  return name
    .toLowerCase()
    .replace(/[а-яё]/g, (char) => {
      const map: { [key: string]: string } = {
        'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd', 'е': 'e', 'ё': 'yo',
        'ж': 'zh', 'з': 'z', 'и': 'i', 'й': 'y', 'к': 'k', 'л': 'l', 'м': 'm',
        'н': 'n', 'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u',
        'ф': 'f', 'х': 'h', 'ц': 'ts', 'ч': 'ch', 'ш': 'sh', 'щ': 'sch',
        'ъ': '', 'ы': 'y', 'ь': '', 'э': 'e', 'ю': 'yu', 'я': 'ya'
      };
      return map[char] || char;
    })
    .replace(/[^a-z0-9\s-]/g, '') // Удаляем все кроме букв, цифр, пробелов и дефисов
    .replace(/\s+/g, '-') // Заменяем пробелы на дефисы
    .replace(/-+/g, '-') // Убираем повторяющиеся дефисы
    .replace(/^-|-$/g, ''); // Убираем дефисы в начале и конце
};

// Сервис для работы с товарами
export const productService = {
  // Получить все товары с категориями
  async getAll(): Promise<Product[]> {
    const { data, error } = await supabase
      .from('products')
      .select(`
        id, slug, name, description, price, image_url, category_id, stock_quantity, is_active, created_at, updated_at,
        category:categories(*)
      `)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  },

  // Получить товар по ID
  async getById(id: number): Promise<Product | null> {
    const { data, error } = await supabase
      .from('products')
      .select(`
        id, slug, name, description, price, image_url, category_id, stock_quantity, is_active, created_at, updated_at,
        category:categories(*)
      `)
      .eq('id', id)
      .single();
    
    if (error) {
      if (error.code === 'PGRST116') return null; // No rows returned
      throw error;
    }
    return data;
  },

  // Получить товар по slug
  async getBySlug(slug: string): Promise<Product | null> {
    const { data, error } = await supabase
      .from('products')
      .select(`
        id, slug, name, description, price, image_url, category_id, stock_quantity, is_active, created_at, updated_at,
        category:categories(*)
      `)
      .eq('slug', slug)
      .single();
    
    if (error) {
      if ((error as any).code === 'PGRST116') return null;
      throw error;
    }
    return data;
  },

  // Создать товар
  async create(product: Omit<Product, 'id' | 'created_at' | 'updated_at' | 'category'>): Promise<Product> {
    // Генерируем slug если не передан
    const slug = product.slug || generateSlug(product.name);
    
    const { data, error } = await supabase
      .from('products')
      .insert([{
        ...product,
        slug,
        stock_quantity: (product as any).stock_quantity || 0,
        is_active: (product as any).is_active !== undefined ? (product as any).is_active : true
      }])
      .select(`
        id, slug, name, description, price, image_url, category_id, stock_quantity, is_active, created_at, updated_at,
        category:categories(*)
      `)
      .single();
    
    if (error) throw error;
    return data;
  },

  // Обновить товар
  async update(id: number, updates: Partial<Product>): Promise<Product> {
    // Если обновляется название, генерируем новый slug
    const updateData: any = { ...updates, updated_at: new Date().toISOString() };
    if (updates.name && !updates.slug) {
      updateData.slug = generateSlug(updates.name);
    }
    
    const { data, error } = await supabase
      .from('products')
      .update(updateData)
      .eq('id', id)
      .select(`
        id, slug, name, description, price, image_url, category_id, stock_quantity, is_active, created_at, updated_at,
        category:categories(*)
      `)
      .single();
    
    if (error) throw error;
    return data;
  },

  // Удалить товар
  async delete(id: number): Promise<void> {
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  }
};
