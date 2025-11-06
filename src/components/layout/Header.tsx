import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingCart, Hexagon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const Header = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="bg-nerdix-blue text-white py-4 px-4 md:px-8 shadow-md">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="relative">
            <Hexagon size={32} className="text-nerdix-lightBlue" />
            <Hexagon size={26} className="text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 font-bold text-xs text-nerdix-blue">N</div>
          </div>
          <span className="text-2xl font-bold">Nerdix</span>
        </Link>
        
        <div className="w-full md:w-auto md:flex-1 max-w-md mx-auto md:mx-0">
          <div className="relative">
            <Input
              className="w-full pl-4 pr-10 py-2 rounded-md text-black"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search className="absolute right-3 top-2.5 h-5 w-5 text-gray-500" />
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <Link to="/buy-sell" className="hover:text-nerdix-lightBlue transition-colors">
            Buy & Sell
          </Link>
          <Link to="/account" className="hover:text-nerdix-lightBlue transition-colors">
            Account
          </Link>
          <Link to="/orders" className="hover:text-nerdix-lightBlue transition-colors">
            Orders
          </Link>
          <Link to="/cart" className="flex items-center gap-1 hover:text-nerdix-lightBlue transition-colors">
            <ShoppingCart size={20} />
            <span>Cart</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
