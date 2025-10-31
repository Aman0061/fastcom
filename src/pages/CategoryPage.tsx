import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { categoryService } from '../lib/services';
import type { Category } from '../lib/types';

const CategoryPage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Header />
      
      <main className="px-4 sm:px-6 lg:px-10 py-5">
        <div className="flex flex-wrap gap-2 p-4">
          <a
            className="text-[#617589] dark:text-gray-400 text-base font-medium leading-normal hover:text-primary"
            href="/"
          >
            Главная
          </a>
          <span className="text-[#617589] dark:text-gray-400 text-base font-medium leading-normal">
            /
          </span>
          <span className="text-[#111418] dark:text-white text-base font-medium leading-normal">
            Каталог товаров
          </span>
        </div>
        
        <div className="flex flex-wrap justify-between gap-3 p-4">
          <h1 className="text-[#111418] dark:text-white text-4xl font-black leading-tight tracking-[-0.033em] min-w-72">
            Каталог товаров
          </h1>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
          {loading ? (
            <div className="col-span-full text-center py-8">
              <div className="text-subtext-light dark:text-subtext-dark">Загрузка категорий...</div>
            </div>
          ) : (
            categories.map((category) => (
              <a
                key={category.id}
                className="block p-6 rounded-lg bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 border border-gray-200 dark:border-gray-600 hover:border-primary hover:shadow-md text-center"
                href={`/category/${category.id}`}
              >
                <h3 className="font-semibold text-text-light dark:text-text-dark text-lg">
                  {category.name}
                </h3>
              </a>
            ))
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CategoryPage;
