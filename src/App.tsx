import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { FeaturesAndContactSection } from './components/FeaturesAndContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { OrderModal } from './components/OrderModal';

export default function App() {
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<string | undefined>(
    undefined
  );

  const handleOpenOrder = (productName?: string) => {
    setSelectedProduct(productName);
    setOrderModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#171513] text-[#FFF1D9]">
      <Navbar onOpenOrder={() => handleOpenOrder()} />

      <main className="flex-1">
        <HeroSection onOpenOrder={handleOpenOrder} />
        <AboutSection />
        <MenuSection onOrderProduct={handleOpenOrder} />
        <GallerySection onOrderProduct={handleOpenOrder} />
        <FeaturesAndContactSection
          onOpenBooking={() => handleOpenOrder('Reserva de mesa (a combinar)')}
        />
      </main>

      <Footer />

      <OrderModal
        isOpen={orderModalOpen}
        initialProduct={selectedProduct}
        onClose={() => setOrderModalOpen(false)}
      />
    </div>
  );
}
