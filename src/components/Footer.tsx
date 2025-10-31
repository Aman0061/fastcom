import React from 'react';
import { Facebook, Instagram, Twitter, Info, Truck, CreditCard, Wrench, Phone, Mail, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="footer mb-6 sm:mb-10 pt-8 sm:pt-12 md:pt-16 pb-6 sm:pb-8 px-4 rounded-lg">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 sm:gap-8">
          <div className="sm:col-span-2 md:col-span-2">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 text-text-light dark:text-text-dark">
              FastCom
            </h2>
            <p className="text-sm sm:text-base text-subtext-light dark:text-subtext-dark mb-4 sm:mb-6 max-w-sm">
              Ваш надежный партнер в мире компьютерной техники. Качество,
              проверенное временем.
            </p>
            <div className="flex space-x-4">
              <a
                className="text-subtext-light dark:text-subtext-dark hover:text-primary transition-colors"
                href="#"
              >
                <Facebook className="h-5 w-5 sm:h-6 sm:w-6" />
              </a>
              <a
                className="text-subtext-light dark:text-subtext-dark hover:text-primary transition-colors"
                href="#"
              >
                <Instagram className="h-5 w-5 sm:h-6 sm:w-6" />
              </a>
              <a
                className="text-subtext-light dark:text-subtext-dark hover:text-primary transition-colors"
                href="#"
              >
                <Twitter className="h-5 w-5 sm:h-6 sm:w-6" />
              </a>
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-3 sm:mb-4 text-base sm:text-lg text-text-light dark:text-text-dark">
              Информация
            </h3>
            <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base text-subtext-light dark:text-subtext-dark">
              <li>
                <a
                  className="hover:text-primary transition-colors flex items-center"
                  href="#"
                >
                  <Info className="text-base sm:text-xl mr-2" />
                  О нас
                </a>
              </li>
              <li>
                <a
                  className="hover:text-primary transition-colors flex items-center"
                  href="/delivery"
                >
                  <Truck className="text-base sm:text-xl mr-2" />
                  Доставка
                </a>
              </li>
              <li>
                <a
                  className="hover:text-primary transition-colors flex items-center"
                  href="#"
                >
                  <CreditCard className="text-base sm:text-xl mr-2" />
                  Рассрочка
                </a>
              </li>
              <li>
                <a
                  className="hover:text-primary transition-colors flex items-center"
                  href="#"
                >
                  <Wrench className="text-base sm:text-xl mr-2" />
                  Сервис
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3 sm:mb-4 text-base sm:text-lg text-text-light dark:text-text-dark">
              Категории
            </h3>
            <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base text-subtext-light dark:text-subtext-dark">
              <li>
                <a className="hover:text-primary transition-colors" href="#">
                  Комплектующие
                </a>
              </li>
              <li>
                <a className="hover:text-primary transition-colors" href="#">
                  Периферия
                </a>
              </li>
              <li>
                <a className="hover:text-primary transition-colors" href="#">
                  Ноутбуки и ПК
                </a>
              </li>
              <li>
                <a className="hover:text-primary transition-colors" href="#">
                  Сетевое оборудование
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3 sm:mb-4 text-base sm:text-lg text-text-light dark:text-text-dark">
              Контакты
            </h3>
            <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base text-subtext-light dark:text-subtext-dark">
              <li className="flex items-center">
                <Phone className="text-base sm:text-xl mr-2 flex-shrink-0" />
                <span className="break-all">0500466412</span>
              </li>
              <li className="flex items-center">
                <Mail className="text-base sm:text-xl mr-2 flex-shrink-0" />
                <span className="break-all">fastcom@email.com</span>
              </li>
              <li className="flex items-start">
                <MapPin className="text-base sm:text-xl mr-2 flex-shrink-0 mt-0.5" />
                <span>ул. Киевская, 123, Бишкек</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs sm:text-sm text-subtext-light dark:text-subtext-dark text-center sm:text-left">
            © 2024 FastCom. Все права защищены.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 text-center">
            <a
              className="text-xs sm:text-sm text-subtext-light dark:text-subtext-dark hover:text-primary transition-colors"
              href="#"
            >
              Политика конфиденциальности
            </a>
            <a
              className="text-xs sm:text-sm text-subtext-light dark:text-subtext-dark hover:text-primary transition-colors"
              href="#"
            >
              Условия использования
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
