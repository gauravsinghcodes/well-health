import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { StoreProvider } from '@/context/StoreContext';
import { SmoothScroll } from '@/components/SmoothScroll';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { WishlistDrawer } from '@/components/WishlistDrawer';
import { SearchOverlay } from '@/components/SearchOverlay';
import { QuickViewModal } from '@/components/QuickViewModal';
import { ToastStack } from '@/components/ToastStack';
import { HomePage } from '@/pages/HomePage';
import { ShopPage } from '@/pages/ShopPage';
import { ProductDetailPage } from '@/pages/ProductDetailPage';
import { AboutPage } from '@/pages/AboutPage';
import { ContactPage } from '@/pages/ContactPage';

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <SmoothScroll>
          <div className="flex min-h-screen flex-col bg-[#FAF7F2] text-[#1E2220]">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/shop" element={<ShopPage />} />
                <Route path="/product/:slug" element={<ProductDetailPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </main>
            <Footer />
          </div>

          <CartDrawer />
          <WishlistDrawer />
          <SearchOverlay />
          <QuickViewModal />
          <ToastStack />
        </SmoothScroll>
      </StoreProvider>
    </BrowserRouter>
  );
}
