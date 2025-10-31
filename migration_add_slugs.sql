-- =============================================
-- Миграция: Добавление slug для существующих товаров
-- =============================================

-- 1. Добавляем колонку slug в таблицу products
ALTER TABLE products ADD COLUMN IF NOT EXISTS slug TEXT;

-- Функция для генерации slug из названия товара
CREATE OR REPLACE FUNCTION generate_slug(input_name TEXT)
RETURNS TEXT AS $$
DECLARE
    slug TEXT;
BEGIN
    slug := lower(input_name);
    
    -- Транслитерация кириллицы в латиницу
    slug := replace(slug, 'а', 'a');
    slug := replace(slug, 'б', 'b');
    slug := replace(slug, 'в', 'v');
    slug := replace(slug, 'г', 'g');
    slug := replace(slug, 'д', 'd');
    slug := replace(slug, 'е', 'e');
    slug := replace(slug, 'ё', 'yo');
    slug := replace(slug, 'ж', 'zh');
    slug := replace(slug, 'з', 'z');
    slug := replace(slug, 'и', 'i');
    slug := replace(slug, 'й', 'y');
    slug := replace(slug, 'к', 'k');
    slug := replace(slug, 'л', 'l');
    slug := replace(slug, 'м', 'm');
    slug := replace(slug, 'н', 'n');
    slug := replace(slug, 'о', 'o');
    slug := replace(slug, 'п', 'p');
    slug := replace(slug, 'р', 'r');
    slug := replace(slug, 'с', 's');
    slug := replace(slug, 'т', 't');
    slug := replace(slug, 'у', 'u');
    slug := replace(slug, 'ф', 'f');
    slug := replace(slug, 'х', 'h');
    slug := replace(slug, 'ц', 'ts');
    slug := replace(slug, 'ч', 'ch');
    slug := replace(slug, 'ш', 'sh');
    slug := replace(slug, 'щ', 'sch');
    slug := replace(slug, 'ъ', '');
    slug := replace(slug, 'ы', 'y');
    slug := replace(slug, 'ь', '');
    slug := replace(slug, 'э', 'e');
    slug := replace(slug, 'ю', 'yu');
    slug := replace(slug, 'я', 'ya');
    
    -- Удаляем все кроме букв, цифр, пробелов и дефисов
    slug := regexp_replace(slug, '[^a-z0-9\s-]', '', 'g');
    
    -- Заменяем пробелы на дефисы
    slug := regexp_replace(slug, '\s+', '-', 'g');
    
    -- Убираем повторяющиеся дефисы
    slug := regexp_replace(slug, '-+', '-', 'g');
    
    -- Убираем дефисы в начале и конце
    slug := regexp_replace(slug, '^-|-$', '', 'g');
    
    RETURN slug;
END;
$$ LANGUAGE plpgsql;

-- Обновляем существующие товары, добавляя slug
UPDATE products 
SET slug = generate_slug(name)
WHERE slug IS NULL OR slug = '';

-- Добавляем уникальное ограничение на slug
ALTER TABLE products ADD CONSTRAINT unique_product_slug UNIQUE (slug);

-- Добавляем индекс для быстрого поиска по slug
CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);

-- Удаляем временную функцию
DROP FUNCTION generate_slug(TEXT);

-- Проверяем результат
SELECT id, name, slug FROM products ORDER BY id;
