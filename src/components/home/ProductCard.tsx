
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';
import { toast } from "sonner";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
}

const ProductCard = ({ id, name, price, image }: ProductCardProps) => {
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    toast.success(`${name} added to cart`);
  };

  return (
    <Link to={`/product/${id}`}>
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 hover:translate-y-[-5px]">
        <div className="h-48 overflow-hidden">
          <img 
            src={image} 
            alt={name} 
            className="w-full h-full object-cover transition-transform hover:scale-105"
          />
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-gray-800 mb-1 truncate">{name}</h3>
          <p className="text-nerdix-lightBlue font-bold mb-3">${price.toFixed(2)}</p>
          <Button 
            onClick={handleAddToCart}
            className="w-full bg-nerdix-lightBlue hover:bg-nerdix-hoverBlue text-white flex items-center justify-center gap-2"
          >
            <ShoppingCart size={16} />
            <span>Add to Cart</span>
          </Button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
