# Настройка Supabase для FastCom

## 1. Создание проекта в Supabase

1. Перейдите на [supabase.com](https://supabase.com)
2. Создайте новый проект
3. Выберите организацию и дайте название проекту
4. Дождитесь создания проекта

## 2. Создание таблиц

После создания проекта перейдите в SQL Editor и выполните следующие запросы:

### Таблица категорий:
```sql
CREATE TABLE categories (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Индекс для быстрого поиска
CREATE INDEX idx_categories_name ON categories(name);
```

### Таблица товаров:
```sql
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL DEFAULT 0,
  image_url TEXT,
  category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
  stock_status VARCHAR(20) DEFAULT 'in_stock' CHECK (stock_status IN ('in_stock', 'out_of_stock')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Индексы для быстрого поиска
CREATE INDEX idx_products_name ON products(name);
CREATE INDEX idx_products_category_id ON products(category_id);
CREATE INDEX idx_products_stock_status ON products(stock_status);
```

### Функция для автоматического обновления updated_at:
```sql
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Триггеры для автоматического обновления updated_at
CREATE TRIGGER update_categories_updated_at BEFORE UPDATE ON categories FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

## 3. Настройка RLS (Row Level Security)

```sql
-- Включаем RLS для таблиц
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Политики для публичного доступа (чтение)
CREATE POLICY "Allow public read access on categories" ON categories FOR SELECT USING (true);
CREATE POLICY "Allow public read access on products" ON products FOR SELECT USING (true);

-- Политики для админов (полный доступ)
-- Вам нужно будет создать роль admin или использовать auth.users
CREATE POLICY "Allow admin full access on categories" ON categories FOR ALL USING (true);
CREATE POLICY "Allow admin full access on products" ON products FOR ALL USING (true);
```

## 4. Настройка проекта

1. Перейдите в Settings > API
2. Скопируйте:
   - Project URL: `https://ctyonbtdjwmbezkyxhoh.supabase.co`
   - anon public key: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN0eW9uYnRkandtYmV6a3l4aG9oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE0NzA1MjQsImV4cCI6MjA3NzA0NjUyNH0.sX1WhFqZPWQufvTXhNkwalAFCygWoupsnhyjGZl9RpI`

3. Обновите файл `src/lib/supabase.ts`:
```typescript
const supabaseUrl = 'https://ctyonbtdjwmbezkyxhoh.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN0eW9uYnRkandtYmV6a3l4aG9oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE0NzA1MjQsImV4cCI6MjA3NzA0NjUyNH0.sX1WhFqZPWQufvTXhNkwalAFCygWoupsnhyjGZl9RpI';
```

## 5. Установка базы данных

### Быстрая установка:
1. Откройте ваш проект Supabase: https://ctyonbtdjwmbezkyxhoh.supabase.co
2. Перейдите в **SQL Editor** (левое меню)
3. Скопируйте весь код из файла `supabase_setup.sql` 
4. Вставьте в SQL Editor и нажмите **"Run"**

### Или выполните по частям:

**Шаг 1: Создание таблиц**
```sql
-- Создание таблицы категорий
CREATE TABLE IF NOT EXISTS categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Создание таблицы товаров
CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL CHECK (price >= 0),
    image_url TEXT,
    category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
    stock_quantity INTEGER DEFAULT 0 CHECK (stock_quantity >= 0),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Шаг 2: Настройка безопасности**
```sql
-- Включение RLS
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Политики доступа
CREATE POLICY "Allow public read access on categories" ON categories FOR SELECT USING (true);
CREATE POLICY "Allow public read access on products" ON products FOR SELECT USING (true);
CREATE POLICY "Allow admin full access on categories" ON categories FOR ALL USING (true);
CREATE POLICY "Allow admin full access on products" ON products FOR ALL USING (true);
```

**Шаг 3: Тестовые данные**
```sql
-- Очистка и добавление тестовых данных
DELETE FROM products;
DELETE FROM categories;

-- Категории
INSERT INTO categories (name, description, image_url) VALUES
('Ноутбуки', 'Игровые и офисные ноутбуки', 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300'),
('Клавиатуры', 'Механические и мембранные клавиатуры', 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=300'),
('Мыши', 'Игровые и офисные мыши', 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300'),
('Мониторы', 'Игровые и профессиональные мониторы', 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300'),
('Наушники', 'Игровые и музыкальные наушники', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300'),
('Процессоры', 'CPU для настольных ПК и серверов', 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=300'),
('Видеокарты', 'Графические карты для игр и работы', 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=300'),
('Материнские платы', 'Основа для сборки ПК', 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300');

-- Товары
INSERT INTO products (name, description, price, image_url, category_id, stock_quantity) VALUES
('Игровой ноутбук Aurora Pro', 'Мощный игровой ноутбук с RTX 4070, Intel i7-13700H, 16GB RAM, 1TB SSD', 95000.00, 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400', 1, 5),
('Механическая клавиатура Spectrum RGB', 'RGB подсветка, Cherry MX Blue переключатели, алюминиевая рамка', 8500.00, 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400', 2, 12),
('Беспроводная мышь Glide Pro', 'Высокое DPI, эргономичный дизайн, до 50 часов работы', 3200.00, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400', 3, 25),
('4K Монитор Crystal 27"', 'IPS панель, 144Hz, HDR10, USB-C подключение', 35000.00, 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400', 4, 8),
('Игровые наушники Thunder X7', '7.1 виртуальный звук, микрофон с шумоподавлением, RGB подсветка', 5500.00, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', 5, 15),
('Процессор Intel Core i9-13900K', '24 ядра, базовая частота 3.0GHz, разгон до 5.8GHz', 45000.00, 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=400', 6, 3),
('Видеокарта RTX 4080 Super', '16GB GDDR6X, Ray Tracing, DLSS 3.5', 120000.00, 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400', 7, 2),
('Материнская плата Z790 Elite', 'Socket LGA1700, DDR5, PCIe 5.0, Wi-Fi 6E', 25000.00, 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400', 8, 7);
```

## 6. Проверка работы

После настройки:
1. Запустите проект: `npm run dev`
2. Перейдите на `/admin`
3. Войдите с логином `admin` и паролем `admin123`
4. Попробуйте добавить категории и товары

## Примечания

- Все данные сохраняются в Supabase
- Интерфейс полностью функционален
- Можно добавлять, редактировать и удалять категории и товары
- Поиск работает по названию товара и категории
- Изображения загружаются по URL
