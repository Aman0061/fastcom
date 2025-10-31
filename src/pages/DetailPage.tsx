import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useParams } from 'react-router-dom';
import { productService } from '../lib/services';
import type { Product } from '../lib/types';

const DetailPage: React.FC = () => {
  const { addItem } = useCart();
  const { slug } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError(null);
        let fetched: Product | null = null;
        if (slug) {
          fetched = await productService.getBySlug(slug);
          if (!fetched && /^\d+$/.test(slug)) {
            fetched = await productService.getById(Number(slug));
          }
        }
        setProduct(fetched);
      } catch (e: any) {
        setError('Не удалось загрузить товар');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [slug]);

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Star key="half" className="w-5 h-5 text-yellow-400 fill-current" />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} className="w-5 h-5 text-gray-300 dark:text-gray-600" />
      );
    }

    return stars;
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Header />
        <main className="py-8">
          <div className="text-center text-subtext-light dark:text-subtext-dark">Загрузка товара...</div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Header />
        <main className="py-8">
          <div className="text-center text-red-600">{error || 'Товар не найден'}</div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Header />
      
      <main className="py-8">
        {/* Breadcrumb */}
        <div className="flex flex-wrap gap-2 p-4 mb-6">
          <a
            className="text-[#617589] dark:text-gray-400 text-base font-medium leading-normal hover:text-primary"
            href="/"
          >
            Главная
          </a>
          <span className="text-[#617589] dark:text-gray-400 text-base font-medium leading-normal">
            /
          </span>
          <a
            className="text-[#617589] dark:text-gray-400 text-base font-medium leading-normal hover:text-primary"
            href="/category"
          >
            Каталог
          </a>
          <span className="text-[#617589] dark:text-gray-400 text-base font-medium leading-normal">
            /
          </span>
          <span className="text-[#111418] dark:text-white text-base font-medium leading-normal">
            {product.name}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Product Image */}
          <div className="bg-card-light dark:bg-card-dark rounded-lg p-6 shadow-sm">
            <div className="aspect-square bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden mb-4">
              <img
                src={product.image_url || ''}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex space-x-2">
              <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
              <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
              <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-text-light dark:text-text-dark mb-4">
                {product.name}
              </h1>
              <div className="flex items-center mb-4">
                <div className="flex">
                  {renderStars(4.5)}
                </div>
                <span className="text-sm text-subtext-light dark:text-subtext-dark ml-2">
                  (15 отзывов)
                </span>
              </div>
              <p className="text-lg text-primary font-bold mb-4">
                {product.price} сом
              </p>
              <p className="text-subtext-light dark:text-subtext-dark">
                {product.description}
              </p>
            </div>

            {/* Actions */}
            <div className="flex space-x-4">
              <button 
                className="flex-1 bg-primary text-white py-3 px-6 rounded-lg font-semibold hover:bg-opacity-90 transition-colors flex items-center justify-center"
                onClick={() => addItem({
                  id: product.id,
                  name: product.name,
                  price: product.price,
                  image: product.image_url
                })}
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Добавить в корзину
              </button>
              <button className="p-3 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                <Heart className="w-6 h-6" />
              </button>
            </div>

            {/* Specifications */}
            <div className="bg-card-light dark:bg-card-dark rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-bold text-text-light dark:text-text-dark mb-4">
                Характеристики
              </h3>
              <div className="space-y-3">
                {/* Спецификации можно будет подгружать из БД позже */}
                <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
                  <span className="text-subtext-light dark:text-subtext-dark">Бренд</span>
                  <span className="text-text-light dark:text-text-dark font-medium">—</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="mt-12 bg-card-light dark:bg-card-dark rounded-lg p-6 shadow-sm">
          <h3 className="text-xl font-bold text-text-light dark:text-text-dark mb-4">
            Описание
          </h3>
          <p className="text-subtext-light dark:text-subtext-dark leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Reviews Section */}
        <div className="mt-12 bg-card-light dark:bg-card-dark rounded-lg p-6 shadow-sm">
          <h3 className="text-xl font-bold text-text-light dark:text-text-dark mb-6">
            Отзывы ({product.reviewsCount})
          </h3>
          <div className="space-y-4">
            <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
              <div className="flex items-center mb-2">
                <div className="flex">
                  {renderStars(5)}
                </div>
                <span className="ml-2 font-semibold text-text-light dark:text-text-dark">
                  Отличная клавиатура!
                </span>
              </div>
              <p className="text-subtext-light dark:text-subtext-dark">
                Очень доволен покупкой. Качество на высоте, подсветка красивая, переключатели отзывчивые.
              </p>
              <p className="text-sm text-subtext-light dark:text-subtext-dark mt-2">
                Иван П. • 2 дня назад
              </p>
            </div>
            <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
              <div className="flex items-center mb-2">
                <div className="flex">
                  {renderStars(4)}
                </div>
                <span className="ml-2 font-semibold text-text-light dark:text-text-dark">
                  Хорошая покупка
                </span>
              </div>
              <p className="text-subtext-light dark:text-subtext-dark">
                Клавиатура хорошая, но цена немного завышена. В остальном все устраивает.
              </p>
              <p className="text-sm text-subtext-light dark:text-subtext-dark mt-2">
                Мария К. • 1 неделю назад
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default DetailPage;
