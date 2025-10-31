import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { ShoppingCart, Trash2, Plus, Minus } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

const BasketPage: React.FC = () => {
  const { items: cartItems, removeItem, updateQuantity, getTotal } = useCart();
  
  const total = getTotal();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Header cartTotal={total} />
      
      <main className="py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-light dark:text-text-dark mb-4">
            Корзина
          </h1>
          <p className="text-subtext-light dark:text-subtext-dark">
            У вас {cartItems.length} товар(ов) в корзине
          </p>
        </div>

        {cartItems.length === 0 ? (
          <div className="text-center py-12">
            <ShoppingCart className="w-16 h-16 text-subtext-light dark:text-subtext-dark mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-text-light dark:text-text-dark mb-2">
              Корзина пуста
            </h2>
            <p className="text-subtext-light dark:text-subtext-dark mb-6">
              Добавьте товары в корзину, чтобы продолжить покупки
            </p>
            <a
              href="/"
              className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors"
            >
              Перейти к покупкам
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-card-light dark:bg-card-dark rounded-lg p-6 shadow-sm"
                  >
                    <div className="flex items-center space-x-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-grow">
                        <h3 className="font-semibold text-text-light dark:text-text-dark">
                          {item.name}
                        </h3>
                        <p className="text-lg font-bold text-primary">
                          {item.price} сом
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button 
                          className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg font-semibold">
                          {item.quantity}
                        </span>
                        <button 
                          className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <button 
                        className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
                        onClick={() => removeItem(item.id)}
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-card-light dark:bg-card-dark rounded-lg p-6 shadow-sm sticky top-4">
                <h2 className="text-xl font-bold text-text-light dark:text-text-dark mb-4">
                  Итого
                </h2>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className="text-subtext-light dark:text-subtext-dark">
                      Товары ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})
                    </span>
                    <span className="font-semibold">{total} сом</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-subtext-light dark:text-subtext-dark">
                      Доставка
                    </span>
                    <span className="font-semibold">Бесплатно</span>
                  </div>
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-3">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Итого</span>
                      <span className="text-primary">{total} сом</span>
                    </div>
                  </div>
                </div>
                <button className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors mb-4">
                  Оформить заказ
                </button>
                <a
                  href="/"
                  className="block text-center text-primary hover:text-opacity-80 font-medium"
                >
                  Продолжить покупки
                </a>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default BasketPage;
