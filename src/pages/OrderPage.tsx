import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { CheckCircle, CreditCard, Truck, Package } from 'lucide-react';

const OrderPage: React.FC = () => {
  // Mock order data
  const order = {
    id: "ORD-2024-001",
    status: "В обработке",
    date: "26.10.2024",
    total: 16900,
    items: [
      {
        id: 1,
        name: "Клавиатура Razer Huntsman",
        price: 4500,
        quantity: 1,
        image: "https://fragstore.kg/files/public/upload/products/thumbnail/1797753696472464.webp"
      },
      {
        id: 2,
        name: "Геймерская мышь Viper Mini",
        price: 22000,
        quantity: 2,
        image: "https://fragstore.kg/files/public/upload/products/thumbnail/1799384706784909.webp"
      }
    ],
    delivery: {
      method: "Курьерская доставка",
      address: "ул. Киевская, 123, Бишкек",
      phone: "0500466412"
    },
    payment: {
      method: "Наличными при получении",
      status: "Ожидает оплаты"
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Header cartTotal={order.total} />
      
      <main className="py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-light dark:text-text-dark mb-4">
            Заказ #{order.id}
          </h1>
          <div className="flex items-center space-x-4">
            <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 rounded-full text-sm font-medium">
              {order.status}
            </span>
            <span className="text-subtext-light dark:text-subtext-dark">
              Создан {order.date}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Items */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-card-light dark:bg-card-dark rounded-lg p-6 shadow-sm">
              <h2 className="text-xl font-bold text-text-light dark:text-text-dark mb-4">
                Товары в заказе
              </h2>
              <div className="space-y-4">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center space-x-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-grow">
                      <h3 className="font-semibold text-text-light dark:text-text-dark">
                        {item.name}
                      </h3>
                      <p className="text-sm text-subtext-light dark:text-subtext-dark">
                        Количество: {item.quantity}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-text-light dark:text-text-dark">
                        {item.price * item.quantity} сом
                      </p>
                      <p className="text-sm text-subtext-light dark:text-subtext-dark">
                        {item.price} сом × {item.quantity}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Timeline */}
            <div className="bg-card-light dark:bg-card-dark rounded-lg p-6 shadow-sm">
              <h2 className="text-xl font-bold text-text-light dark:text-text-dark mb-4">
                Статус заказа
              </h2>
              <div className="space-y-4">
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <div>
                    <p className="font-semibold text-text-light dark:text-text-dark">
                      Заказ создан
                    </p>
                    <p className="text-sm text-subtext-light dark:text-subtext-dark">
                      26.10.2024 в 14:30
                    </p>
                  </div>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <div>
                    <p className="font-semibold text-text-light dark:text-text-dark">
                      Заказ подтвержден
                    </p>
                    <p className="text-sm text-subtext-light dark:text-subtext-dark">
                      26.10.2024 в 15:00
                    </p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-5 h-5 border-2 border-primary rounded-full mr-3"></div>
                  <div>
                    <p className="font-semibold text-text-light dark:text-text-dark">
                      Собирается
                    </p>
                    <p className="text-sm text-subtext-light dark:text-subtext-dark">
                      Ожидается
                    </p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-5 h-5 border-2 border-gray-300 dark:border-gray-600 rounded-full mr-3"></div>
                  <div>
                    <p className="font-semibold text-text-light dark:text-text-dark">
                      Отправлен
                    </p>
                    <p className="text-sm text-subtext-light dark:text-subtext-dark">
                      Ожидается
                    </p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-5 h-5 border-2 border-gray-300 dark:border-gray-600 rounded-full mr-3"></div>
                  <div>
                    <p className="font-semibold text-text-light dark:text-text-dark">
                      Доставлен
                    </p>
                    <p className="text-sm text-subtext-light dark:text-subtext-dark">
                      Ожидается
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            <div className="bg-card-light dark:bg-card-dark rounded-lg p-6 shadow-sm">
              <h2 className="text-xl font-bold text-text-light dark:text-text-dark mb-4">
                Информация о заказе
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-text-light dark:text-text-dark mb-2">
                    Доставка
                  </h3>
                  <div className="flex items-center mb-2">
                    <Truck className="w-4 h-4 text-primary mr-2" />
                    <span className="text-sm text-subtext-light dark:text-subtext-dark">
                      {order.delivery.method}
                    </span>
                  </div>
                  <p className="text-sm text-subtext-light dark:text-subtext-dark">
                    {order.delivery.address}
                  </p>
                  <p className="text-sm text-subtext-light dark:text-subtext-dark">
                    {order.delivery.phone}
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-text-light dark:text-text-dark mb-2">
                    Оплата
                  </h3>
                  <div className="flex items-center mb-2">
                    <CreditCard className="w-4 h-4 text-primary mr-2" />
                    <span className="text-sm text-subtext-light dark:text-subtext-dark">
                      {order.payment.method}
                    </span>
                  </div>
                  <p className="text-sm text-subtext-light dark:text-subtext-dark">
                    Статус: {order.payment.status}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card-light dark:bg-card-dark rounded-lg p-6 shadow-sm">
              <h2 className="text-xl font-bold text-text-light dark:text-text-dark mb-4">
                Итого
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-subtext-light dark:text-subtext-dark">
                    Товары ({order.items.reduce((sum, item) => sum + item.quantity, 0)})
                  </span>
                  <span className="font-semibold">{order.total} сом</span>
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
                    <span className="text-primary">{order.total} сом</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card-light dark:bg-card-dark rounded-lg p-6 shadow-sm">
              <h2 className="text-xl font-bold text-text-light dark:text-text-dark mb-4">
                Действия
              </h2>
              <div className="space-y-3">
                <button className="w-full bg-primary text-white py-2 px-4 rounded-lg font-semibold hover:bg-opacity-90 transition-colors">
                  Отследить заказ
                </button>
                <button className="w-full border border-gray-300 dark:border-gray-600 text-text-light dark:text-text-dark py-2 px-4 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  Повторить заказ
                </button>
                <button className="w-full border border-red-300 dark:border-red-600 text-red-600 dark:text-red-400 py-2 px-4 rounded-lg font-semibold hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                  Отменить заказ
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default OrderPage;

