import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

import Navbar from './components/layout/Navbar';
import HomePage from './pages/HomePage';
import DealerLoginPage from './pages/DealerLoginPage';
import DealerRegisterPage from './pages/DealerRegisterPage';
import ProductDetailPage from './pages/ProductDetailPage';
import InquiryCheckoutPage from './pages/InquiryCheckoutPage';
import './index.css';

import { Toaster } from 'react-hot-toast';
import ProtectedRoute from './components/common/ProtectedRoute';
import Footer from './components/layout/Footer';

// Admin Imports
import AdminLayout from './components/layout/AdminLayout';
import AdminOverview from './pages/admin/AdminOverview';
import AdminDealers from './pages/admin/AdminDealers';
import AdminInquiries from './pages/admin/AdminInquiries';
import AdminInquiryDetail from './pages/admin/AdminInquiryDetail';
import AdminProducts from './pages/admin/AdminProducts';
import AdminCategories from './pages/admin/AdminCategories';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <div className="flex flex-col min-h-screen bg-gray-50 text-gray-900 font-sans">
            <Navbar />

            <main className="flex-grow">
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<DealerLoginPage />} />
                <Route path="/register" element={<DealerRegisterPage />} />
                <Route path="/product/:productId" element={<ProductDetailPage />} />

                {/* Protected Routes (Dealer) */}
                <Route
                  path="/checkout"
                  element={
                    <ProtectedRoute>
                      <InquiryCheckoutPage />
                    </ProtectedRoute>
                  }
                />

                {/* Protected Routes (Admin) */}
                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute requiredRole="ADMIN">
                      <AdminLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route index element={<AdminOverview />} />
                  <Route path="dealers" element={<AdminDealers />} />
                  <Route path="inquiries" element={<AdminInquiries />} />
                  <Route path="inquiries/:inquiryId" element={<AdminInquiryDetail />} />
                  <Route path="products" element={<AdminProducts />} />
                  <Route path="categories" element={<AdminCategories />} />
                </Route>

              </Routes>
            </main>

            <Footer />
            <Toaster position="top-right" />
          </div>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
