import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Truck, Clock, Shield, CreditCard } from 'lucide-react';

const DeliveryPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Header />
      
      <main className="py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-light dark:text-text-dark mb-4">
            Доставка и оплата
          </h1>
          <p className="text-subtext-light dark:text-subtext-dark">
            Узнайте все о способах доставки и оплаты
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Delivery Options */}
          <div className="space-y-6">
            <div className="bg-card-light dark:bg-card-dark rounded-lg p-6 shadow-sm">
              <div className="flex items-center mb-4">
                <Truck className="w-6 h-6 text-primary mr-3" />
                <h2 className="text-xl font-bold text-text-light dark:text-text-dark">
                  Способы доставки
                </h2>
              </div>
              <div className="space-y-4">
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-text-light dark:text-text-dark">
                    Курьерская доставка по Бишкеку
                  </h3>
                  <p className="text-sm text-subtext-light dark:text-subtext-dark">
                    Бесплатная доставка при заказе от 5000 сом
                  </p>
                  <p className="text-sm text-subtext-light dark:text-subtext-dark">
                    Стоимость: 300 сом (при заказе менее 5000 сом)
                  </p>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-text-light dark:text-text-dark">
                    Самовывоз
                  </h3>
                  <p className="text-sm text-subtext-light dark:text-subtext-dark">
                    Бесплатно из нашего магазина
                  </p>
                  <p className="text-sm text-subtext-light dark:text-subtext-dark">
                    Адрес: ул. Киевская, 123, Бишкек
                  </p>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-text-light dark:text-text-dark">
                    Доставка по Кыргызстану
                  </h3>
                  <p className="text-sm text-subtext-light dark:text-subtext-dark">
                    Доставка в регионы через транспортные компании
                  </p>
                  <p className="text-sm text-subtext-light dark:text-subtext-dark">
                    Стоимость: от 500 сом (зависит от региона)
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card-light dark:bg-card-dark rounded-lg p-6 shadow-sm">
              <div className="flex items-center mb-4">
                <Clock className="w-6 h-6 text-primary mr-3" />
                <h2 className="text-xl font-bold text-text-light dark:text-text-dark">
                  Сроки доставки
                </h2>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-text-light dark:text-text-dark">Бишкек (курьер)</span>
                  <span className="font-semibold text-primary">1-2 дня</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-light dark:text-text-dark">Бишкек (самовывоз)</span>
                  <span className="font-semibold text-primary">В день заказа</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-light dark:text-text-dark">Регионы</span>
                  <span className="font-semibold text-primary">3-7 дней</span>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Options */}
          <div className="space-y-6">
            <div className="bg-card-light dark:bg-card-dark rounded-lg p-6 shadow-sm">
              <div className="flex items-center mb-4">
                <CreditCard className="w-6 h-6 text-primary mr-3" />
                <h2 className="text-xl font-bold text-text-light dark:text-text-dark">
                  Способы оплаты
                </h2>
              </div>
              <div className="space-y-4">
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-text-light dark:text-text-dark">
                    Наличными при получении
                  </h3>
                  <p className="text-sm text-subtext-light dark:text-subtext-dark">
                    Оплата курьеру или в магазине
                  </p>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-text-light dark:text-text-dark">
                    Банковской картой
                  </h3>
                  <p className="text-sm text-subtext-light dark:text-subtext-dark">
                    Visa, MasterCard, Элкарт
                  </p>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-text-light dark:text-text-dark">
                    Банковский перевод
                  </h3>
                  <p className="text-sm text-subtext-light dark:text-subtext-dark">
                    Оплата через банк
                  </p>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-text-light dark:text-text-dark">
                    Рассрочка
                  </h3>
                  <p className="text-sm text-subtext-light dark:text-subtext-dark">
                    Возможна рассрочка на 6-12 месяцев
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card-light dark:bg-card-dark rounded-lg p-6 shadow-sm">
              <div className="flex items-center mb-4">
                <Shield className="w-6 h-6 text-primary mr-3" />
                <h2 className="text-xl font-bold text-text-light dark:text-text-dark">
                  Гарантии
                </h2>
              </div>
              <div className="space-y-3">
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3"></div>
                  <p className="text-sm text-subtext-light dark:text-subtext-dark">
                    Гарантия на все товары от производителя
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3"></div>
                  <p className="text-sm text-subtext-light dark:text-subtext-dark">
                    Возврат товара в течение 14 дней
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3"></div>
                  <p className="text-sm text-subtext-light dark:text-subtext-dark">
                    Бесплатный ремонт в сервисном центре
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3"></div>
                  <p className="text-sm text-subtext-light dark:text-subtext-dark">
                    Консультация по техническим вопросам
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-12 bg-card-light dark:bg-card-dark rounded-lg p-6 shadow-sm">
          <h2 className="text-xl font-bold text-text-light dark:text-text-dark mb-6">
            Часто задаваемые вопросы
          </h2>
          <div className="space-y-4">
            <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
              <h3 className="font-semibold text-text-light dark:text-text-dark mb-2">
                Можно ли изменить адрес доставки после оформления заказа?
              </h3>
              <p className="text-sm text-subtext-light dark:text-subtext-dark">
                Да, вы можете изменить адрес доставки, связавшись с нами по телефону до отправки товара.
              </p>
            </div>
            <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
              <h3 className="font-semibold text-text-light dark:text-text-dark mb-2">
                Что делать, если товар пришел в поврежденной упаковке?
              </h3>
              <p className="text-sm text-subtext-light dark:text-subtext-dark">
                Свяжитесь с нами немедленно. Мы заменим товар или вернем деньги.
              </p>
            </div>
            <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
              <h3 className="font-semibold text-text-light dark:text-text-dark mb-2">
                Можно ли оплатить заказ частично?
              </h3>
              <p className="text-sm text-subtext-light dark:text-subtext-dark">
                Да, у нас есть возможность рассрочки на 6-12 месяцев для товаров от 10000 сом.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default DeliveryPage;

