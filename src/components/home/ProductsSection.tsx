
import React from 'react';
import ProductCard from './ProductCard';

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
}

interface ProductsSectionProps {
  title: string;
  products: Product[];
}

const ProductsSection = ({ title, products }: ProductsSectionProps) => {
  return (
    <div className="bg-gray-50 py-12 px-4">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8 text-nerdix-darkGrey">{title}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard 
              key={product.id} 
              id={product.id} 
              name={product.name} 
              price={product.price} 
              image={product.image} 
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductsSection;
