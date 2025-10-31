import { createClient } from '@supabase/supabase-js';

// Ваши новые данные из Supabase
const supabaseUrl = 'https://ctyonbtdjwmbezkyxhoh.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN0eW9uYnRkandtYmV6a3l4aG9oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE0NzA1MjQsImV4cCI6MjA3NzA0NjUyNH0.sX1WhFqZPWQufvTXhNkwalAFCygWoupsnhyjGZl9RpI';

export const supabase = createClient(supabaseUrl, supabaseKey);

// Реэкспорт типов
export type { Category, Product } from './types';
