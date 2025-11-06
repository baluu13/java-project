import React from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Button } from "@/components/ui/button";

const WishlistPage = () => {
  // Mock wishlist items - replace with actual data later
  const wishlistItems = [
    {
      id: 1,
      name: "Gaming Laptop Pro X",
      price: 1299.99,
      image: "https://placehold.co/200x200",
      category: "Electronics"
    },
    {
      id: 2,
      name: "Wireless Gaming Mouse",
      price: 79.99,
      image: "https://placehold.co/200x200",
      category: "Accessories"
    },
    {
      id: 3,
      name: "Mechanical Keyboard RGB",
      price: 149.99,
      image: "https://placehold.co/200x200",
      category: "Accessories"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-nerdix-blue mb-6 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-20 after:h-1 after:bg-nerdix-accent after:rounded">
            My Wishlist
          </h1>

          {wishlistItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {wishlistItems.map((item) => (
                <div key={item.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <div className="relative">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-48 object-cover"
                    />
                    <button className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:bg-gray-100">
                      <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                  <div className="p-6">
                    <div className="text-sm text-gray-500 mb-2">{item.category}</div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.name}</h3>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-nerdix-blue">${item.price}</span>
                      <Button className="bg-nerdix-blue hover:bg-nerdix-hoverBlue text-white">
                        Add to Cart
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">❤️</div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">Your wishlist is empty</h2>
              <p className="text-gray-600 mb-6">Start adding items to your wishlist to keep track of your favorite products</p>
              <Link to="/products">
                <Button className="bg-nerdix-blue hover:bg-nerdix-hoverBlue text-white">
                  Browse Products
                </Button>
              </Link>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default WishlistPage; 