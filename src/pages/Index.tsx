import React from 'react';
import HeroBanner from '@/components/home/HeroBanner';
import CategorySection from '@/components/home/CategorySection';
import ProductsSection from '@/components/home/ProductsSection';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const bestSellers = [
  {
    id: "laptop-1",
    name: "Smart Laptop Pro 15-inch",
    price: 999.99,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3"
  },
  {
    id: "console-1",
    name: "Next-Gen Gaming Console",
    price: 499.99,
    image: "https://images.unsplash.com/photo-1486401899868-0e435ed85128?ixlib=rb-4.0.3"
  },
  {
    id: "book-1",
    name: "The Art of Computer Programming",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3"
  },
  {
    id: "tshirt-1",
    name: "Classic Cotton T-Shirt",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3"
  }
];

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <HeroBanner />
        <CategorySection />
        <ProductsSection title="Best Sellers" products={bestSellers} />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
