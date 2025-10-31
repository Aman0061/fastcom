import React, { useState, useEffect } from 'react';
import { Search, ShoppingCart, ChevronDown } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { categoryService } from '../lib/services';
import type { Category } from '../lib/types';

interface HeaderProps {
  cartTotal?: number;
}

const Header: React.FC<HeaderProps> = ({ cartTotal }) => {
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const { getTotal } = useCart();
  
  const displayTotal = cartTotal !== undefined ? cartTotal : getTotal();

  const toggleCategories = () => {
    setIsCategoriesOpen(!isCategoriesOpen);
  };

  const closeCategories = () => {
    setIsCategoriesOpen(false);
  };

  // Загрузка категорий
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const categoriesData = await categoryService.getAll();
        setCategories(categoriesData);
      } catch (error) {
        console.error('Ошибка загрузки категорий:', error);
      } finally {
        setLoading(false);
      }
    };

    loadCategories();
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.categories-dropdown') && !target.closest('#categories-btn')) {
        setIsCategoriesOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  return (
    <header className="py-4">
      <div className="flex justify-between items-center pb-4 border-b border-gray-200 dark:border-gray-700">
        <h1 className="text-4xl font-bold text-text-light dark:text-text-dark">
          <a href="/">Fast<span className="title_color">Com</span></a>
        </h1>
        <div className="relative w-1/3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-subtext-light dark:text-subtext-dark w-5 h-5" />
          <input
            className="w-full pl-10 pr-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 border-transparent focus:border-primary focus:ring-primary"
            placeholder="Поиск..."
            type="text"
          />
        </div>
        <div className="text-right">
          <p className="font-semibold">0500466412</p>
          <p className="font-semibold">0500466412</p>
        </div>
      </div>
      
      <nav className="flex justify-between items-center pt-4">
        <div className="flex space-x-8">
          <div className="relative">
            <button
              id="categories-btn"
              className="flex items-center text-subtext-light dark:text-subtext-dark hover:text-text-light dark:hover:text-text-dark font-medium"
              onClick={toggleCategories}
            >
              Все Категории
              <ChevronDown 
                className={`ml-1 transition-transform duration-300 w-5 h-5 ${
                  isCategoriesOpen ? 'rotate-180' : ''
                }`} 
              />
            </button>
          </div>
          <a
            className="text-subtext-light dark:text-subtext-dark hover:text-text-light dark:hover:text-text-dark font-medium"
            href="/contact"
          >
            Контакты
          </a>
          <a
            className="text-subtext-light dark:text-subtext-dark hover:text-text-light dark:hover:text-text-dark font-medium"
            href="#"
          >
            О нас
          </a>
          <a
            className="text-subtext-light dark:text-subtext-dark hover:text-text-light dark:hover:text-text-dark font-medium"
            href="#"
          >
            Рассрочка
          </a>
          <a
            className="text-subtext-light dark:text-subtext-dark hover:text-text-light dark:hover:text-text-dark font-medium"
            href="/delivery"
          >
            Доставка
          </a>
          <a
            className="text-subtext-light dark:text-subtext-dark hover:text-text-light dark:hover:text-text-dark font-medium"
            href="/fix-pc"
          >
            Починить ПК
          </a>
        </div>
        <a
          className="flex items-center space-x-2 bg-primary text-white px-4 py-2 rounded-lg"
          href="/basket"
        >
          <ShoppingCart className="w-5 h-5" />
          <span>{displayTotal} сом</span>
        </a>
      </nav>

      {/* Categories Dropdown */}
      <div
        className={`categories-dropdown absolute left-0 right-0 z-10 w-full bg-card-light dark:bg-card-dark shadow-lg rounded-b-lg mt-2 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          isCategoriesOpen ? 'open' : ''
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {loading ? (
          <div className="p-6 text-center">
            <div className="text-subtext-light dark:text-subtext-dark">Загрузка категорий...</div>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-6">
            {categories.map((category) => (
              <a
                key={category.id}
                href={`/category/${category.id}`}
                onClick={closeCategories}
                className="block p-4 rounded-lg bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 border border-gray-200 dark:border-gray-600 hover:border-primary hover:shadow-md"
              >
                <h3 className="font-semibold text-text-light dark:text-text-dark text-center">
                  {category.name}
                </h3>
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
