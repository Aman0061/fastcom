import React from 'react';
import { Search, ShoppingCart } from 'lucide-react';

const AuthPage: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display">
      <div className="flex flex-col min-h-screen">
        <header className="bg-card-light dark:bg-card-dark shadow-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex justify-between items-center">
              <a className="text-2xl font-bold text-primary" href="/">
                FastCom
              </a>
              <div className="hidden md:flex items-center space-x-6 text-sm font-medium text-text-light dark:text-text-dark">
                <a className="hover:text-primary" href="#">
                  Все Категории
                </a>
                <a className="hover:text-primary" href="/contact">
                  Контакты
                </a>
                <a className="hover:text-primary" href="#">
                  О нас
                </a>
                <a className="hover:text-primary" href="#">
                  Рассрочка
                </a>
                <a className="hover:text-primary" href="/delivery">
                  Доставка
                </a>
                <a className="hover:text-primary" href="/fix-pc">
                  Починить ПК
                </a>
              </div>
              <div className="text-right text-sm">
                <div className="font-semibold text-text-light dark:text-text-dark">
                  0500466412
                </div>
                <div className="font-semibold text-text-light dark:text-text-dark">
                  0500466412
                </div>
              </div>
            </div>
            <div className="mt-4 flex justify-between items-center">
              <div className="relative flex-grow max-w-lg">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-subtext-light dark:text-subtext-dark w-5 h-5" />
                <input
                  className="w-full pl-10 pr-4 py-2 bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark rounded-md text-text-light dark:text-text-dark focus:ring-primary focus:border-primary"
                  placeholder="Поиск..."
                  type="text"
                />
              </div>
              <button className="ml-4 flex items-center bg-primary text-white px-4 py-2 rounded-md hover:bg-opacity-90">
                <ShoppingCart className="w-5 h-5 mr-2" />
                16900 сом
              </button>
            </div>
          </div>
        </header>
        
        <main className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
          <div className="w-full max-w-md space-y-8">
            <div>
              <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-text-light dark:text-text-dark">
                Авторизация
              </h2>
            </div>
            <div className="bg-card-light dark:bg-card-dark p-8 rounded-lg shadow-md">
              <form action="#" className="space-y-6" method="POST">
                <div>
                  <label
                    className="block text-sm font-medium text-text-light dark:text-text-dark"
                    htmlFor="login"
                  >
                    Логин, email или номер телефона
                  </label>
                  <div className="mt-1">
                    <input
                      autoComplete="username"
                      className="block w-full appearance-none rounded-md border border-border-light dark:border-border-dark px-3 py-2 placeholder-subtext-light dark:placeholder-subtext-dark shadow-sm focus:border-primary focus:outline-none focus:ring-primary sm:text-sm bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark"
                      id="login"
                      name="login"
                      required
                      type="text"
                    />
                  </div>
                </div>
                <div>
                  <label
                    className="block text-sm font-medium text-text-light dark:text-text-dark"
                    htmlFor="password"
                  >
                    Пароль
                  </label>
                  <div className="mt-1">
                    <input
                      autoComplete="current-password"
                      className="block w-full appearance-none rounded-md border border-border-light dark:border-border-dark px-3 py-2 placeholder-subtext-light dark:placeholder-subtext-dark shadow-sm focus:border-primary focus:outline-none focus:ring-primary sm:text-sm bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark"
                      id="password"
                      name="password"
                      required
                      type="password"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <input
                      className="h-4 w-4 rounded border-border-light dark:border-border-dark text-primary focus:ring-primary bg-background-light dark:bg-background-dark"
                      id="remember-me"
                      name="remember-me"
                      type="checkbox"
                    />
                    <label
                      className="ml-2 block text-sm text-text-light dark:text-text-dark"
                      htmlFor="remember-me"
                    >
                      Запомнить меня
                    </label>
                  </div>
                  <div className="text-sm">
                    <a
                      className="font-medium text-primary hover:text-opacity-80"
                      href="#"
                    >
                      Забыли пароль?
                    </a>
                  </div>
                </div>
                <div>
                  <button
                    className="flex w-full justify-center rounded-md border border-transparent bg-primary py-2 px-4 text-sm font-semibold text-white shadow-sm hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                    type="submit"
                  >
                    Войти
                  </button>
                </div>
              </form>
              <div className="mt-6 text-center">
                <p className="text-sm text-subtext-light dark:text-subtext-dark">
                  Нет аккаунта?
                  <a
                    className="font-medium text-primary hover:text-opacity-80"
                    href="#"
                  >
                    Зарегистрироваться
                  </a>
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AuthPage;
