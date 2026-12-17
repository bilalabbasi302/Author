/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Overlays } from './components/Overlays';
import { Toast } from './components/Toast';
import { StoreProvider, useStore } from './context/StoreContext';
import { AboutFaqPage } from './pages/AboutFaqPage';
import { CheckoutAccountPage } from './pages/CheckoutAccountPage';
import { CoursesPage } from './pages/CoursesPage';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { SessionsPage } from './pages/SessionsPage';
import { ShopPage } from './pages/ShopPage';

const AppContent: React.FC = () => {
  const { route } = useStore();

  const renderPage = () => {
    if (route.startsWith('/shop')) return <ShopPage />;
    if (route.startsWith('/courses')) return <CoursesPage />;
    if (route.startsWith('/product')) return <ProductDetailPage />;
    if (route.startsWith('/sessions')) return <SessionsPage />;
    if (route.startsWith('/about')) return <AboutFaqPage />;
    if (route.startsWith('/checkout')) return <CheckoutAccountPage />;
    return <HomePage />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header />
      <div className="flex-1">{renderPage()}</div>
      <Footer />
      <Overlays />
      <Toast />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}
