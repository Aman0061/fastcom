import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './contexts/CartContext';
import ProtectedRoute from './components/ProtectedRoute';
import MainPage from './pages/MainPage';
import AuthPage from './pages/AuthPage';
import CategoryPage from './pages/CategoryPage';
import BasketPage from './pages/BasketPage';
import DetailPage from './pages/DetailPage';
import ContactPage from './pages/ContactPage';
import DeliveryPage from './pages/DeliveryPage';
import FixPCPage from './pages/FixPCPage';
import OrderPage from './pages/OrderPage';
import AdminAuthPage from './pages/AdminAuthPage';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark">
          <Routes>
            <Route path="/" element={<MainPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/category" element={<CategoryPage />} />
            <Route path="/basket" element={<BasketPage />} />
            <Route path="/product/:slug" element={<DetailPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/delivery" element={<DeliveryPage />} />
            <Route path="/fix-pc" element={<FixPCPage />} />
            <Route path="/order/:id" element={<OrderPage />} />
            
            {/* Admin Routes */}
            <Route path="/admin" element={<AdminAuthPage />} />
            <Route 
              path="/admin/dashboard" 
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;