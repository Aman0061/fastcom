import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Package, 
  Tag, 
  LogOut, 
  Bell, 
  HelpCircle, 
  User
} from 'lucide-react';
import ProductManagement from '../components/ProductManagement';
import CategoryManagement from '../components/CategoryManagement';

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'products' | 'categories'>('products');

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-xl font-semibold">
              Админ-панель: Управление магазином
            </h1>
            <div className="flex items-center space-x-4">
              <Bell className="h-5 w-5 cursor-pointer hover:text-gray-300" />
              <HelpCircle className="h-5 w-5 cursor-pointer hover:text-gray-300" />
              <User className="h-5 w-5 cursor-pointer hover:text-gray-300" />
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-gray-200 min-h-screen flex flex-col">
          <div className="p-6 flex-1">
            <h2 className="text-lg font-semibold text-gray-800 mb-6">
              Админ-панель
            </h2>
            <nav className="space-y-2">
              <button
                onClick={() => setActiveTab('products')}
                className={`w-full flex items-center px-4 py-2 text-left rounded-lg transition-colors ${
                  activeTab === 'products'
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-700 hover:bg-gray-300'
                }`}
              >
                <Package className="h-5 w-5 mr-3" />
                Управление товарами
              </button>
              <button
                onClick={() => setActiveTab('categories')}
                className={`w-full flex items-center px-4 py-2 text-left rounded-lg transition-colors ${
                  activeTab === 'categories'
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-700 hover:bg-gray-300'
                }`}
              >
                <Tag className="h-5 w-5 mr-3" />
                Управление категориями
              </button>
            </nav>
          </div>
          
          {/* User Profile */}
          <div className="p-6 bg-gray-200 border-t border-gray-300">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800">Администратор</p>
                <p className="text-xs text-gray-600">admin@example.com</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="mt-3 flex items-center text-sm text-gray-600 hover:text-gray-800"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Выйти
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 w-100% overflow-x-auto">
          {activeTab === 'products' && <ProductManagement />}
          {activeTab === 'categories' && <CategoryManagement />}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
