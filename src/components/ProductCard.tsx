import React from 'react';
import { Star } from 'lucide-react';
import type { Product } from '../lib/types';

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  // Генерируем случайный рейтинг для демонстрации (в реальном проекте это должно быть в базе данных)
  const randomRating = Math.random() * 2 + 3; // от 3 до 5
  const randomReviewsCount = Math.floor(Math.random() * 50) + 5; // от 5 до 55

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Star key="half" className="w-4 h-4 text-yellow-400 fill-current" />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} className="w-4 h-4 text-gray-300 dark:text-gray-600" />
      );
    }

    return stars;
  };

  return (
    <div
      className="bg-card-light dark:bg-card-dark rounded-lg p-4 shadow product-card cursor-pointer flex flex-col h-full"
      onClick={onClick}
    >
      {/* Изображение товара */}
      <div className="h-40 rounded-md mb-4 flex items-center justify-center overflow-hidden bg-gray-200 dark:bg-gray-700">
        {product.image_url ? (
          <img
            alt={product.name}
            className="h-full w-full object-cover"
            src={product.image_url}
          />
        ) : (
          <div className="text-gray-400 dark:text-gray-500 text-sm">
            Нет изображения
          </div>
        )}
      </div>
      
      {/* Название товара */}
      <a href={`/product/${product.slug || product.id}`} className="hover:text-primary">
        <h3 className="font-semibold text-text-light dark:text-text-dark mb-2 line-clamp-2 min-h-[2.5rem]">
          {product.name}
        </h3>
      </a>
      
      {/* Рейтинг */}
      <div className="flex items-center mb-2">
        <div className="flex">
          {renderStars(randomRating)}
        </div>
        <span className="text-xs text-subtext-light dark:text-subtext-dark ml-2">
          ({randomReviewsCount})
        </span>
      </div>
      
      {/* Описание - фиксированная высота */}
      <div className="mb-4 flex-grow">
        <p className="text-sm text-subtext-light dark:text-subtext-dark line-clamp-3 min-h-[3.75rem]">
          {product.description || 'Описание товара'}
        </p>
      </div>
      
      {/* Цена и количество - всегда внизу */}
      <div className="flex justify-between items-center mt-auto">
        <p className="font-bold text-text-light dark:text-text-dark">
          Цена: <span className="text-lg">{product.price.toLocaleString()} сом</span>
        </p>
        <span className="text-xs text-subtext-light dark:text-subtext-dark">
          {product.stock_quantity} шт.
        </span>
      </div>
    </div>
  );
};

export default ProductCard;
