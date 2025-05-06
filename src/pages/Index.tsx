import React from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const categories = [
  {
    id: 'electronics',
    name: 'Electronics',
    image: '/images/electronics.jpg',
    link: '/category/electronics'
  },
  {
    id: 'books',
    name: 'Books',
    image: '/images/books.jpeg',
    link: '/category/books'
  },
  {
    id: 'fashion',
    name: 'Fashion',
    image: '/images/fashion.webp',
    link: '/category/fashion'
  },
  {
    id: 'gaming',
    name: 'Gaming',
    image: '/images/gaming.webp',
    link: '/category/gaming'
  },
  {
    id: 'home-decor',
    name: 'Home Decor',
    image: '/images/homedecor.jpg',
    link: '/category/home-decor'
  }
];

const bestSellers = [
  {
    id: 1,
    name: 'Smart Laptop',
    price: 999.99,
    image: '/images/laptop.jpeg'
  },
  {
    id: 2,
    name: 'Latest Smartphone',
    price: 699.99,
    image: '/images/phone.jpeg'
  },
  {
    id: 3,
    name: 'Wireless Headphones',
    price: 149.99,
    image: '/images/headphones.jpg'
  },
  {
    id: 4,
    name: 'Smartwatch Pro',
    price: 299.99,
    image: '/images/smart-watch.webp'
  }
];

const Index: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      {/* Hero Section */}
      <section className="w-full">
        <div className="relative h-[450px] bg-cover bg-center" style={{ backgroundImage: 'url("/images/nerdix-banner.png")' }}>
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-[#0c2e56]/80"></div>
          <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
            <div className="max-w-3xl animate-fadeIn">
              <h1 className="text-5xl font-bold text-white mb-3 tracking-wide drop-shadow-lg">
                Welcome to Nerdix
              </h1>
              <p className="text-xl text-white mb-7 font-light drop-shadow-md">
                Smart Shopping for Smart People!
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link
                  to="/products"
                  className="px-8 py-3 bg-[#2196F3] text-white rounded-full font-bold shadow-lg hover:bg-[#0d7ad6] hover:-translate-y-1 transition-all duration-300"
                >
                  Shop Now
                </Link>
                <Link
                  to="/deals"
                  className="px-8 py-3 bg-transparent text-white border-2 border-white rounded-full font-bold shadow-lg hover:bg-white/20 hover:-translate-y-1 transition-all duration-300"
                >
                  Today's Deals
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Categories Section */}
        <div className="bg-[#0c2e56] py-8 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  to={category.link}
                  className="group bg-white/10 rounded-lg p-4 text-center hover:bg-white/20 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-24 h-24 mx-auto mb-3 rounded-full overflow-hidden border-2 border-white/70">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <h3 className="text-white font-semibold mb-2">{category.name}</h3>
                  <span className="inline-block px-4 py-1 text-sm text-white border-2 border-white rounded-full hover:bg-white hover:text-[#0c2e56] transition-colors duration-300">
                    Shop
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">Best Sellers</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-lg p-4 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="aspect-square mb-4 rounded-lg overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                <p className="text-[#2196F3] font-bold mb-3">${product.price.toFixed(2)}</p>
                <button className="w-full py-2 bg-[#2196F3] text-white rounded-full hover:bg-[#0d7ad6] transition-colors duration-300">
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
