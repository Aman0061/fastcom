import React from 'react';
import { Headphones, Keyboard, Monitor, Gamepad2, Cpu, Mouse, Mic, Cable } from 'lucide-react';

interface CategoryCardProps {
  icon: React.ReactNode;
  title: string;
  onClick?: () => void;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ icon, title, onClick }) => {
  return (
    <div
      className="category-link rounded-xl p-3 sm:p-4 md:p-6 flex flex-col justify-center items-center h-24 sm:h-28 md:h-36 shadow-lg cursor-pointer"
      onClick={onClick}
    >
      <div className="text-2xl sm:text-3xl md:text-4xl mb-1 sm:mb-2 text-gray-700 dark:text-gray-200">
        {icon}
      </div>
      <h3 className="text-sm sm:text-base md:text-xl font-semibold text-gray-700 dark:text-gray-200 text-center">
        {title}
      </h3>
    </div>
  );
};

const CategoriesSection: React.FC = () => {
  const categories = [
    { icon: <Headphones className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10" />, title: "Наушники" },
    { icon: <Keyboard className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10" />, title: "Клавиатуры" },
    { icon: <Monitor className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10" />, title: "Мониторы" },
    { icon: <Gamepad2 className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10" />, title: "Видеокарты" },
    { icon: <Cpu className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10" />, title: "Процессоры" },
    { icon: <Mouse className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10" />, title: "Коврики" },
    { icon: <Mic className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10" />, title: "Микрофон" },
    { icon: <Cable className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10" />, title: "Аксессуары" },
  ];

  return (
    <section className="mb-12">
      <div className="flex justify-between items-center mb-6 sm:mb-8">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
          Категории
        </h2>
        <a
          className="text-sm sm:text-base text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
          href="/category"
        >
          Все категории
        </a>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
        {categories.map((category, index) => (
          <CategoryCard
            key={index}
            icon={category.icon}
            title={category.title}
            onClick={() => {
              // Navigate to category page
              window.location.href = `/category/${category.title.toLowerCase()}`;
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default CategoriesSection;
