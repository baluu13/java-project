
import React from 'react';
import { Link } from 'react-router-dom';

interface Category {
  id: string;
  name: string;
  image: string;
}

const categories: Category[] = [
  { id: "electronics", name: "Electronics", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?ixlib=rb-4.0.3" },
  { id: "books", name: "Books", image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?ixlib=rb-4.0.3" },
  { id: "fashion", name: "Fashion", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3" },
  { id: "gaming", name: "Gaming", image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?ixlib=rb-4.0.3" },
  { id: "home-decor", name: "Home Decor", image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?ixlib=rb-4.0.3" },
];

const CategorySection = () => {
  return (
    <div className="bg-nerdix-blue py-8 px-4">
      <div className="container mx-auto">
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map((category) => (
            <div 
              key={category.id} 
              className="w-[150px] sm:w-[180px] text-center p-3 rounded-lg bg-white/10 transition-all duration-300 hover:bg-white/20 hover:translate-y-[-3px]"
            >
              <div className="w-24 h-24 mx-auto mb-3 rounded-full overflow-hidden border-3 border-white/70">
                <img 
                  src={category.image} 
                  alt={category.name} 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
              <h3 className="text-white font-semibold mb-2">{category.name}</h3>
              <Link 
                to={`/category/${category.id}`} 
                className="inline-block text-sm text-white font-semibold py-1 px-4 border-2 border-white rounded-full transition-all hover:bg-white hover:text-nerdix-blue"
              >
                Shop
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategorySection;
