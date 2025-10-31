import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import CategoriesSection from '../components/CategoriesSection';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { productService } from '../lib/services';
import type { Product } from '../lib/types';

const MainPage: React.FC = () => {
  const { addItem } = useCart();
  const [recommendedProducts, setRecommendedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [itemsToShow, setItemsToShow] = useState(4); // Количество видимых товаров

  // Адаптивное количество товаров в зависимости от ширины экрана
  useEffect(() => {
    const updateItemsToShow = () => {
      if (window.innerWidth < 640) {
        setItemsToShow(1); // Мобильные: 1 товар
      } else if (window.innerWidth < 1024) {
        setItemsToShow(2); // Планшеты: 2 товара
      } else {
        setItemsToShow(4); // Десктопы: 4 товара
      }
    };

    updateItemsToShow();
    window.addEventListener('resize', updateItemsToShow);
    return () => window.removeEventListener('resize', updateItemsToShow);
  }, []);
  
  // Загрузка товаров из базы данных
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const products = await productService.getAll();
        // Берем первые 8 активных товара как рекомендуемые
        const activeProducts = products.filter(product => product.is_active).slice(0, 8);
        setRecommendedProducts(activeProducts);
      } catch (error) {
        console.error('Ошибка загрузки товаров:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  // Создаем расширенный массив для бесконечной прокрутки
  // Дублируем товары: [оригинальные товары, оригинальные товары, оригинальные товары]
  const extendedProducts = recommendedProducts.length > 0 
    ? [...recommendedProducts, ...recommendedProducts, ...recommendedProducts]
    : [];

  // Автоматическая прокрутка карусели
  useEffect(() => {
    if (recommendedProducts.length === 0 || isTransitioning) return;
    
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setCurrentSlide((prev) => prev + 1);
    }, 5000); // Прокрутка каждые 5 секунд

    return () => clearInterval(interval);
  }, [recommendedProducts.length, isTransitioning]);

  // Функция для перехода к следующему слайду
  const nextSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide((prev) => prev + 1);
  };

  // Функция для перехода к предыдущему слайду
  const prevSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide((prev) => prev - 1);
  };

  // Обработка бесконечной прокрутки - возврат к середине массива
  useEffect(() => {
    if (recommendedProducts.length === 0 || !isTransitioning) return;

    const timer = setTimeout(() => {
      setIsTransitioning(false);
      
      // Если достигли конца второй копии, мгновенно перемещаемся к началу второй копии
      if (currentSlide >= recommendedProducts.length * 2) {
        setCurrentSlide(recommendedProducts.length);
      }
      // Если ушли назад до начала первой копии, мгновенно перемещаемся к концу первой копии
      else if (currentSlide < recommendedProducts.length) {
        setCurrentSlide(recommendedProducts.length * 2 - 1);
      }
    }, 500); // 500ms - длительность анимации

    return () => clearTimeout(timer);
  }, [currentSlide, isTransitioning, recommendedProducts.length]);

  // Инициализация начальной позиции в середине массива
  useEffect(() => {
    if (recommendedProducts.length > 0 && currentSlide === 0) {
      setCurrentSlide(recommendedProducts.length);
    }
  }, [recommendedProducts.length]);

  const bestSellers = [
    {
      id: 5,
      name: "Игровой ноутбук Dominator",
      description: "Светящиеся клавиши очень удобные, вообеще кайфовые",
      price: 15000,
      image: "https://fragstore.kg/files/public/upload/products/thumbnail/1846305862636232.png",
      rating: 4.0,
      reviewsCount: 12
    },
    {
      id: 6,
      name: "Механическая клавиатура RK61",
      description: "Светящиеся клавиши очень удобные, вообеще кайфовые",
      price: 18000,
      image: "https://fragstore.kg/files/public/upload/products/thumbnail/1846260602870737.png",
      rating: 5.0,
      reviewsCount: 34
    },
    {
      id: 7,
      name: "Геймерская мышь Viper Mini",
      description: "Светящиеся клавиши очень удобные, вообеще кайфовые",
      price: 22000,
      image: "https://fragstore.kg/files/public/upload/products/thumbnail/1799384706784909.webp",
      rating: 3.5,
      reviewsCount: 25
    },
    {
      id: 8,
      name: "Монитор 27\" Odyssey G5",
      description: "Светящиеся клавиши очень удобные, вообеще кайфовые",
      price: 25000,
      image: "https://fragstore.kg/files/public/upload/products/thumbnail/1797754971092901.webp",
      rating: 4.5,
      reviewsCount: 18
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ">
      <Header />
      
      <main className="py-8">
        {/* Recommended Products Section */}
        <section className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-text-light dark:text-text-dark">
              Советуем попробовать
            </h2>
            <div className="flex space-x-2">
              <button 
                onClick={prevSlide}
                className="p-2 rounded-full bg-card-light dark:bg-card-dark shadow hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                aria-label="Предыдущий слайд"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={nextSlide}
                className="p-2 rounded-full bg-card-light dark:bg-card-dark shadow hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                aria-label="Следующий слайд"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 items-stretch">
              {/* Показываем скелетоны во время загрузки */}
              {Array.from({ length: itemsToShow }).map((_, index) => (
                <div key={index} className="bg-card-light dark:bg-card-dark rounded-lg p-4 shadow animate-pulse flex flex-col h-full">
                  <div className="h-40 bg-gray-200 dark:bg-gray-700 rounded-md mb-4"></div>
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2 min-h-[2.5rem]"></div>
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded mb-4 flex-grow min-h-[3.75rem]"></div>
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mt-auto"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="overflow-hidden -mx-2 sm:-mx-3">
              <div 
                className="flex items-stretch"
                style={{
                  transition: isTransitioning ? 'transform 0.5s ease-in-out' : 'none',
                  transform: `translateX(-${currentSlide * (100 / itemsToShow)}%)`,
                }}
              >
                {extendedProducts.map((product, index) => (
                  <div 
                    key={`${product.id}-${index}`}
                    className="flex-shrink-0 px-2 sm:px-3"
                    style={{ width: `${100 / itemsToShow}%` }}
                  >
                    <ProductCard
                      product={product}
                      onClick={() => {
                        const slug = product.slug || `${product.id}`;
                        window.location.href = `/product/${slug}`;
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Categories Section */}
        <CategoriesSection />

        {/* M-Bank Advertisement */}
        <section className="mb-12">
          <div className="bg-yellow-400 rounded-lg p-4 sm:p-6 md:p-8 flex flex-col md:flex-row items-center gap-4">
            <div className="w-full md:w-1/2 text-black text-center md:text-left">
              <img
                alt="M-Bank logo"
                className="h-6 sm:h-8 mb-3 sm:mb-4 mx-auto md:mx-0"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVzF9W58apx7IK83Sa43LOXkBd7frw5n9uM1Jnkv6JHuRifM2IbQJ8kRbSTHCPBwtqh7e_o0p4GVml5oH9okuKHpvCMp3sRbLN40smo6bwJNyJpwRWBHJt8itEwFZO1cCa8Y8DCPYQWZaHmEdJEVRvIbwQmMXnMpS5WmLHNoEWAAjYqtHgAY2KhR9UzIohz9loxXOLWXK6uFa6Jta1ALq8BU2xXlvZ-J0f7vXHBTjGeNCBDdM1Z1B2FAVY5Xxm_T9kDMm17qTZXpI"
              />
              <h2 className="text-xl sm:text-2xl md:text-4xl font-extrabold leading-tight">
                ОТКРЫВАЙТЕ MPLUS <br />
                В ПАРУ КЛИКОВ <br />
                И ОПЛАЧИВАЙТЕ <br />
                ПОКУПКИ ЧАСТЯМИ
              </h2>
              <p className="mt-3 sm:mt-4 text-xs">Лис: HGXP-MPG14</p>
            </div>
            <div className="w-full md:w-1/2 flex justify-center">
              <img
                alt="Smartphone with banking app screen"
                className="h-48 sm:h-60 md:h-80"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAbtOYcPaAzurbC3Lr7n1OXeQB34hsXMaqmV1YQuJrEVFjhAAhTclWpXBSTL2FyhzashrMUL3C3hggTu_irF0Q8b_ndVYynprXq6ssmsVqd32hY9wOvpGvD87tYcIChn6_LWlcJu0Lxb0JadWurOU5aFJAiv49Yg3yS2-U9zQcb0xI4inqHXzbdxBVTkk-WF3vJbOSgaWrOrm7XNM7oU7k24wj1NE2TWpIrNA0ynW63fFMHkRqa4bT5f8-yOPfjzp9q8YA_WBDrLZQ"
              />
            </div>
          </div>
        </section>

        {/* Best Sellers Section */}
        <section className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-text-light dark:text-text-dark">
              Хит продаж
            </h2>
            <a className="text-sm sm:text-base text-primary hover:underline font-medium" href="#">
              Смотреть все
            </a>
          </div>
          <div className="grid mb-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            {bestSellers.map((product) => (
              <div
                key={product.id}
                className="product-card bg-card-light dark:bg-card-dark rounded-xl shadow-md overflow-hidden"
              >
                <div className="bg-gray-200 dark:bg-gray-700 h-48 sm:h-56 md:h-64 flex items-center justify-center">
                  <img
                    alt="placeholder"
                    className="h-full w-full object-cover"
                    src={product.image}
                  />
                </div>
                <div className="p-4 sm:p-5 md:p-6 flex flex-col flex-grow">
                  <h3 className="font-bold text-base sm:text-lg text-text-light dark:text-text-dark mb-1">
                    {product.name}
                  </h3>
                  <div className="flex items-center mb-2 sm:mb-3">
                    <div className="flex text-yellow-400">
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 sm:w-4 sm:h-4 ${
                            i < Math.floor(product.rating)
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300 dark:text-gray-600'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-subtext-light dark:text-subtext-dark ml-2">
                      ({product.reviewsCount} отзывов)
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-subtext-light dark:text-subtext-dark mb-2 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex-grow"></div>
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-0 mt-3 sm:mt-4">
                    <p className="font-extrabold text-xl sm:text-2xl text-text-light dark:text-text-dark">
                      {product.price}
                      <span className="text-sm sm:text-base font-medium"> сом</span>
                    </p>
                    <button 
                      className="w-full sm:w-auto bg-primary text-white rounded-lg px-4 sm:px-5 py-2 sm:py-2.5 font-semibold hover:bg-indigo-700 transition-colors text-sm sm:text-base"
                      onClick={() => addItem({
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        image: product.image
                      })}
                    >
                      Купить
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default MainPage;
