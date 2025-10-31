import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const ContactPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Header />
      
      <main className="py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-light dark:text-text-dark mb-4">
            Контакты
          </h1>
          <p className="text-subtext-light dark:text-subtext-dark">
            Свяжитесь с нами любым удобным способом
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-card-light dark:bg-card-dark rounded-lg p-6 shadow-sm">
              <h2 className="text-xl font-bold text-text-light dark:text-text-dark mb-4">
                Наши контакты
              </h2>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-primary mr-3" />
                  <div>
                    <p className="font-semibold text-text-light dark:text-text-dark">
                      0500466412
                    </p>
                    <p className="text-sm text-subtext-light dark:text-subtext-dark">
                      Телефон для заказов
                    </p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-primary mr-3" />
                  <div>
                    <p className="font-semibold text-text-light dark:text-text-dark">
                      0500466412
                    </p>
                    <p className="text-sm text-subtext-light dark:text-subtext-dark">
                      Телефон поддержки
                    </p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Mail className="w-5 h-5 text-primary mr-3" />
                  <div>
                    <p className="font-semibold text-text-light dark:text-text-dark">
                      fastcom@email.com
                    </p>
                    <p className="text-sm text-subtext-light dark:text-subtext-dark">
                      Email для связи
                    </p>
                  </div>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 text-primary mr-3" />
                  <div>
                    <p className="font-semibold text-text-light dark:text-text-dark">
                      ул. Киевская, 123, Бишкек
                    </p>
                    <p className="text-sm text-subtext-light dark:text-subtext-dark">
                      Адрес магазина
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card-light dark:bg-card-dark rounded-lg p-6 shadow-sm">
              <h2 className="text-xl font-bold text-text-light dark:text-text-dark mb-4">
                Время работы
              </h2>
              <div className="space-y-2">
                <div className="flex items-center">
                  <Clock className="w-5 h-5 text-primary mr-3" />
                  <span className="text-text-light dark:text-text-dark">
                    Пн-Пт: 9:00 - 20:00
                  </span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-5 h-5 text-primary mr-3" />
                  <span className="text-text-light dark:text-text-dark">
                    Сб-Вс: 10:00 - 18:00
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-card-light dark:bg-card-dark rounded-lg p-6 shadow-sm">
            <h2 className="text-xl font-bold text-text-light dark:text-text-dark mb-4">
              Написать нам
            </h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-light dark:text-text-dark mb-2">
                  Имя
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark focus:ring-primary focus:border-primary"
                  placeholder="Ваше имя"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-light dark:text-text-dark mb-2">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark focus:ring-primary focus:border-primary"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-light dark:text-text-dark mb-2">
                  Тема
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark focus:ring-primary focus:border-primary">
                  <option>Общий вопрос</option>
                  <option>Техническая поддержка</option>
                  <option>Возврат товара</option>
                  <option>Сотрудничество</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-text-light dark:text-text-dark mb-2">
                  Сообщение
                </label>
                <textarea
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark focus:ring-primary focus:border-primary"
                  placeholder="Ваше сообщение..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-white py-3 px-6 rounded-lg font-semibold hover:bg-opacity-90 transition-colors"
              >
                Отправить сообщение
              </button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ContactPage;

