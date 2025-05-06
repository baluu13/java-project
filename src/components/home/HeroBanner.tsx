
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const HeroBanner = () => {
  return (
    <div className="relative h-[450px] w-full overflow-hidden">
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-nerdix-blue/80 z-10"></div>
      
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center" 
        style={{ 
          backgroundImage: "url('/lovable-uploads/6df25f89-6298-4218-9ba0-7407ccc32902.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      ></div>
      
      {/* Content */}
      <div className="relative z-20 container mx-auto h-full flex items-center justify-center text-center px-4">
        <div className="max-w-3xl animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-3 text-white tracking-wide shadow-text">
            Welcome to Nerdix
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white font-light">
            Smart Shopping for Smart People!
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button
              asChild
              className="bg-nerdix-lightBlue hover:bg-nerdix-hoverBlue text-white border-2 border-nerdix-lightBlue px-8 py-6 rounded-full shadow-lg transition-all hover:translate-y-[-3px] text-base font-semibold"
            >
              <Link to="/products">Shop Now</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="bg-transparent text-white border-2 border-white hover:bg-white/20 px-8 py-6 rounded-full shadow-lg transition-all hover:translate-y-[-3px] text-base font-semibold"
            >
              <Link to="/deals">Today's Deals</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
