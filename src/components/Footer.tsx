import React from 'react';
import { Facebook, Instagram, Twitter, Info, Truck, CreditCard, Wrench, Phone, Mail, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="footer mb-10 pt-16 pb-8 px-4 rounded-lg">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <div className="md:col-span-2">
            <h2 className="text-3xl font-bold mb-4 text-text-light dark:text-text-dark">
              FastCom
            </h2>
            <p className="text-subtext-light dark:text-subtext-dark mb-6 max-w-sm">
              Ваш надежный партнер в мире компьютерной техники. Качество,
              проверенное временем.
            </p>
            <div className="flex space-x-4">
              <a
                className="text-subtext-light dark:text-subtext-dark hover:text-primary transition-colors"
                href="#"
              >
                <Facebook className="h-6 w-6" />
              </a>
              <a
                className="text-subtext-light dark:text-subtext-dark hover:text-primary transition-colors"
                href="#"
              >
                <Instagram className="h-6 w-6" />
              </a>
              <a
                className="text-subtext-light dark:text-subtext-dark hover:text-primary transition-colors"
                href="#"
              >
                <Twitter className="h-6 w-6" />
              </a>
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-text-light dark:text-text-dark">
              Информация
            </h3>
            <ul className="space-y-3 text-subtext-light dark:text-subtext-dark">
              <li>
                <a
                  className="hover:text-primary transition-colors flex items-center"
                  href="#"
                >
                  <Info className="text-xl mr-2" />
                  О нас
                </a>
              </li>
              <li>
                <a
                  className="hover:text-primary transition-colors flex items-center"
                  href="/delivery"
                >
                  <Truck className="text-xl mr-2" />
                  Доставка
                </a>
              </li>
              <li>
                <a
                  className="hover:text-primary transition-colors flex items-center"
                  href="#"
                >
                  <CreditCard className="text-xl mr-2" />
                  Рассрочка
                </a>
              </li>
              <li>
                <a
                  className="hover:text-primary transition-colors flex items-center"
                  href="#"
                >
                  <Wrench className="text-xl mr-2" />
                  Сервис
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-text-light dark:text-text-dark">
              Категории
            </h3>
            <ul className="space-y-3 text-subtext-light dark:text-subtext-dark">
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
            <h3 className="font-semibold mb-4 text-text-light dark:text-text-dark">
              Контакты
            </h3>
            <ul className="space-y-3 text-subtext-light dark:text-subtext-dark">
              <li className="flex items-center">
                <Phone className="text-xl mr-2" />
                0500466412
              </li>
              <li className="flex items-center">
                <Mail className="text-xl mr-2" />
                fastcom@email.com
              </li>
              <li className="flex items-center">
                <MapPin className="text-xl mr-2" />
                ул. Киевская, 123, Бишкек
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-subtext-light dark:text-subtext-dark mb-4 sm:mb-0">
            © 2024 FastCom. Все права защищены.
          </p>
          <div className="flex space-x-6">
            <a
              className="text-sm text-subtext-light dark:text-subtext-dark hover:text-primary transition-colors"
              href="#"
            >
              Политика конфиденциальности
            </a>
            <a
              className="text-sm text-subtext-light dark:text-subtext-dark hover:text-primary transition-colors"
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
