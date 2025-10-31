import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Wrench, Clock, Shield, Phone } from 'lucide-react';

const FixPCPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Header />
      
      <main className="py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-light dark:text-text-dark mb-4">
            Ремонт и обслуживание ПК
          </h1>
          <p className="text-subtext-light dark:text-subtext-dark">
            Профессиональный ремонт компьютеров и ноутбуков
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Services */}
          <div className="space-y-6">
            <div className="bg-card-light dark:bg-card-dark rounded-lg p-6 shadow-sm">
              <div className="flex items-center mb-4">
                <Wrench className="w-6 h-6 text-primary mr-3" />
                <h2 className="text-xl font-bold text-text-light dark:text-text-dark">
                  Наши услуги
                </h2>
              </div>
              <div className="space-y-4">
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-text-light dark:text-text-dark">
                    Диагностика компьютера
                  </h3>
                  <p className="text-sm text-subtext-light dark:text-subtext-dark">
                    Полная диагностика ПК и выявление проблем
                  </p>
                  <p className="text-sm font-semibold text-primary">от 500 сом</p>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-text-light dark:text-text-dark">
                    Установка Windows
                  </h3>
                  <p className="text-sm text-subtext-light dark:text-subtext-dark">
                    Установка и настройка операционной системы
                  </p>
                  <p className="text-sm font-semibold text-primary">от 1000 сом</p>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-text-light dark:text-text-dark">
                    Чистка от пыли
                  </h3>
                  <p className="text-sm text-subtext-light dark:text-subtext-dark">
                    Полная очистка системного блока от пыли
                  </p>
                  <p className="text-sm font-semibold text-primary">от 800 сом</p>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-text-light dark:text-text-dark">
                    Замена комплектующих
                  </h3>
                  <p className="text-sm text-subtext-light dark:text-subtext-dark">
                    Замена процессора, видеокарты, материнской платы
                  </p>
                  <p className="text-sm font-semibold text-primary">от 1500 сом</p>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-text-light dark:text-text-dark">
                    Ремонт ноутбуков
                  </h3>
                  <p className="text-sm text-subtext-light dark:text-subtext-dark">
                    Ремонт экрана, клавиатуры, замена батареи
                  </p>
                  <p className="text-sm font-semibold text-primary">от 2000 сом</p>
                </div>
              </div>
            </div>

            <div className="bg-card-light dark:bg-card-dark rounded-lg p-6 shadow-sm">
              <div className="flex items-center mb-4">
                <Clock className="w-6 h-6 text-primary mr-3" />
                <h2 className="text-xl font-bold text-text-light dark:text-text-dark">
                  Сроки ремонта
                </h2>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-text-light dark:text-text-dark">Диагностика</span>
                  <span className="font-semibold text-primary">1-2 часа</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-light dark:text-text-dark">Установка ПО</span>
                  <span className="font-semibold text-primary">2-4 часа</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-light dark:text-text-dark">Замена деталей</span>
                  <span className="font-semibold text-primary">1-3 дня</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-light dark:text-text-dark">Сложный ремонт</span>
                  <span className="font-semibold text-primary">3-7 дней</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="space-y-6">
            <div className="bg-card-light dark:bg-card-dark rounded-lg p-6 shadow-sm">
              <h2 className="text-xl font-bold text-text-light dark:text-text-dark mb-4">
                Заявка на ремонт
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
                    Телефон
                  </label>
                  <input
                    type="tel"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark focus:ring-primary focus:border-primary"
                    placeholder="+996 XXX XXX XXX"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-light dark:text-text-dark mb-2">
                    Тип устройства
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark focus:ring-primary focus:border-primary">
                    <option>Настольный компьютер</option>
                    <option>Ноутбук</option>
                    <option>Моноблок</option>
                    <option>Сервер</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-light dark:text-text-dark mb-2">
                    Проблема
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark focus:ring-primary focus:border-primary"
                    placeholder="Опишите проблему с вашим устройством..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary text-white py-3 px-6 rounded-lg font-semibold hover:bg-opacity-90 transition-colors"
                >
                  Отправить заявку
                </button>
              </form>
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
                    Гарантия на ремонт до 6 месяцев
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3"></div>
                  <p className="text-sm text-subtext-light dark:text-subtext-dark">
                    Бесплатная диагностика при ремонте
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3"></div>
                  <p className="text-sm text-subtext-light dark:text-subtext-dark">
                    Использование только оригинальных запчастей
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3"></div>
                  <p className="text-sm text-subtext-light dark:text-subtext-dark">
                    Консультация по уходу за техникой
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="mt-12 bg-primary text-white rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold mb-2">
                Срочный ремонт
              </h2>
              <p className="text-primary-100">
                Нужен срочный ремонт? Звоните нам прямо сейчас!
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Phone className="w-6 h-6" />
              <div className="text-right">
                <p className="font-semibold text-lg">0500466412</p>
                <p className="text-sm text-primary-100">Круглосуточно</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FixPCPage;

