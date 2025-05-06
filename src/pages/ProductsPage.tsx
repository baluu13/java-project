import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ProductCard from '@/components/home/ProductCard';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

// Mock product data
const allProducts = [
  {
    id: "laptop-1",
    name: "Smart Laptop Pro 15-inch",
    price: 999.99,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "laptop-2",
    name: "UltraBook Air 13-inch",
    price: 1299.99,
    image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "phone-1",
    name: "Latest Smartphone 5G",
    price: 699.99,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "phone-2",
    name: "Premium Phone Ultra",
    price: 899.99,
    image: "https://images.unsplash.com/photo-1570891836654-d4961a7b6929?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "headphones-1",
    name: "Wireless Noise Cancelling Headphones",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "watch-1",
    name: "Smartwatch Pro Fitness",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "book-1",
    name: "The Art of Computer Programming",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3",
    category: "books"
  },
  {
    id: "book-2",
    name: "Deep Learning Fundamentals",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?ixlib=rb-4.0.3",
    category: "books"
  },
  {
    id: "book-3",
    name: "Web Development Masterclass",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?ixlib=rb-4.0.3",
    category: "books"
  },
  {
    id: "tshirt-1",
    name: "Classic Cotton T-Shirt",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3",
    category: "fashion"
  },
  {
    id: "jacket-1",
    name: "Premium Denim Jacket",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3",
    category: "fashion"
  },
  {
    id: "console-1",
    name: "Next-Gen Gaming Console",
    price: 499.99,
    image: "https://images.unsplash.com/photo-1486401899868-0e435ed85128?ixlib=rb-4.0.3",
    category: "gaming"
  },
  {
    id: "controller-1",
    name: "Pro Gaming Controller",
    price: 69.99,
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3",
    category: "gaming"
  },
  {
    id: "lamp-1",
    name: "Modern Table Lamp",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-4.0.3",
    category: "home-decor"
  },
  {
    id: "vase-1",
    name: "Ceramic Decorative Vase",
    price: 45.99,
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?ixlib=rb-4.0.3",
    category: "home-decor"
  },
  {
    id: "keyboard-1",
    name: "Mechanical Gaming Keyboard",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "mouse-1",
    name: "Wireless Gaming Mouse",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "phone-3",
    name: "Samsung Galaxy S24 Ultra",
    price: 84999.00,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "phone-4",
    name: "iPhone 15 Pro Max",
    price: 58999.00,
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "phone-5",
    name: "OnePlus 12",
    price: 34999.00,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "phone-6",
    name: "Xiaomi 14 Ultra",
    price: 29999.00,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "phone-7",
    name: "Nothing Phone 2",
    price: 24999.00,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "phone-8",
    name: "Google Pixel 8",
    price: 39999.00,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "laptop-3",
    name: "MacBook Pro M3",
    price: 129999.00,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "laptop-4",
    name: "Dell XPS 15",
    price: 89999.00,
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "tablet-1",
    name: "iPad Pro M2",
    price: 49999.00,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "tablet-2",
    name: "Samsung Galaxy Tab S9",
    price: 39999.00,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "watch-2",
    name: "Apple Watch Series 9",
    price: 29999.00,
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "watch-3",
    name: "Samsung Galaxy Watch 6",
    price: 19999.00,
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "headphones-2",
    name: "Sony WH-1000XM5",
    price: 24999.00,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "headphones-3",
    name: "Apple AirPods Pro 2",
    price: 19999.00,
    image: "https://images.unsplash.com/photo-1588156979435-3795d3adc5f5?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "camera-1",
    name: "Sony Alpha A7 IV",
    price: 149999.00,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "camera-2",
    name: "Canon EOS R6",
    price: 129999.00,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "tv-1",
    name: "Samsung QLED 4K TV",
    price: 49999.00,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "tv-2",
    name: "LG OLED 4K TV",
    price: 59999.00,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "book-4",
    name: "Clean Code",
    price: 999.00,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3",
    category: "books"
  },
  {
    id: "book-5",
    name: "Design Patterns",
    price: 1499.00,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3",
    category: "books"
  },
  {
    id: "furniture-1",
    name: "Modern Office Chair",
    price: 4999.00,
    image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?ixlib=rb-4.0.3",
    category: "home-decor"
  },
  {
    id: "furniture-2",
    name: "Ergonomic Desk",
    price: 7999.00,
    image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?ixlib=rb-4.0.3",
    category: "home-decor"
  },
  {
    id: "kitchen-1",
    name: "Smart Air Fryer",
    price: 3999.00,
    image: "https://images.unsplash.com/photo-1584990347449-a2d4c2f1fce1?ixlib=rb-4.0.3",
    category: "home-decor"
  },
  {
    id: "kitchen-2",
    name: "Robot Vacuum",
    price: 14999.00,
    image: "https://images.unsplash.com/photo-1589003077984-894e133dabab?ixlib=rb-4.0.3",
    category: "home-decor"
  },
  {
    id: "fashion-1",
    name: "Premium Leather Jacket",
    price: 4999.00,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3",
    category: "fashion"
  },
  {
    id: "fashion-2",
    name: "Designer Watch",
    price: 9999.00,
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?ixlib=rb-4.0.3",
    category: "fashion"
  },
  {
    id: "gaming-1",
    name: "PlayStation 5",
    price: 39999.00,
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?ixlib=rb-4.0.3",
    category: "gaming"
  },
  {
    id: "gaming-2",
    name: "Xbox Series X",
    price: 34999.00,
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?ixlib=rb-4.0.3",
    category: "gaming"
  },
  {
    id: "phone-9",
    name: "ASUS ROG Phone 8",
    price: 44999.00,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "laptop-5",
    name: "ASUS ROG Strix G16",
    price: 79999.00,
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "tablet-3",
    name: "Microsoft Surface Pro 9",
    price: 69999.00,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "watch-4",
    name: "Garmin Fenix 7",
    price: 44999.00,
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "headphones-4",
    name: "Bose QuietComfort Ultra",
    price: 29999.00,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "camera-3",
    name: "Nikon Z8",
    price: 169999.00,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "tv-3",
    name: "Sony Bravia XR A95K",
    price: 89999.00,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "book-6",
    name: "System Design Interview",
    price: 1299.00,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3",
    category: "books"
  },
  {
    id: "book-7",
    name: "Cracking the Coding Interview",
    price: 899.00,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3",
    category: "books"
  },
  {
    id: "furniture-3",
    name: "Gaming Chair Pro",
    price: 12999.00,
    image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?ixlib=rb-4.0.3",
    category: "home-decor"
  },
  {
    id: "furniture-4",
    name: "Standing Desk Pro",
    price: 14999.00,
    image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?ixlib=rb-4.0.3",
    category: "home-decor"
  },
  {
    id: "kitchen-3",
    name: "Smart Coffee Maker",
    price: 5999.00,
    image: "https://images.unsplash.com/photo-1584990347449-a2d4c2f1fce1?ixlib=rb-4.0.3",
    category: "home-decor"
  },
  {
    id: "kitchen-4",
    name: "Smart Refrigerator",
    price: 49999.00,
    image: "https://images.unsplash.com/photo-1589003077984-894e133dabab?ixlib=rb-4.0.3",
    category: "home-decor"
  },
  {
    id: "fashion-3",
    name: "Premium Sneakers",
    price: 3999.00,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3",
    category: "fashion"
  },
  {
    id: "fashion-4",
    name: "Designer Backpack",
    price: 2999.00,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3",
    category: "fashion"
  },
  {
    id: "gaming-3",
    name: "Nintendo Switch OLED",
    price: 24999.00,
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?ixlib=rb-4.0.3",
    category: "gaming"
  },
  {
    id: "gaming-4",
    name: "Steam Deck",
    price: 29999.00,
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?ixlib=rb-4.0.3",
    category: "gaming"
  },
  {
    id: "phone-10",
    name: "Vivo X100 Pro",
    price: 54999.00,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "laptop-6",
    name: "Lenovo Legion Pro 7",
    price: 99999.00,
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "tablet-4",
    name: "Lenovo Tab P12 Pro",
    price: 29999.00,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "watch-5",
    name: "Amazfit GTR 4",
    price: 9999.00,
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "headphones-5",
    name: "JBL Live Pro 2",
    price: 9999.00,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "camera-4",
    name: "Fujifilm X-T5",
    price: 129999.00,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "tv-4",
    name: "TCL 6-Series 4K TV",
    price: 39999.00,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "book-8",
    name: "Atomic Habits",
    price: 499.00,
    image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?ixlib=rb-4.0.3",
    category: "books"
  },
  {
    id: "book-9",
    name: "Rich Dad Poor Dad",
    price: 299.00,
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?ixlib=rb-4.0.3",
    category: "books"
  },
  {
    id: "furniture-5",
    name: "Bean Bag Chair",
    price: 1999.00,
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?ixlib=rb-4.0.3",
    category: "home-decor"
  },
  {
    id: "furniture-6",
    name: "Bookshelf Unit",
    price: 3999.00,
    image: "https://images.unsplash.com/photo-1558997519-83ea9252edf8?ixlib=rb-4.0.3",
    category: "home-decor"
  },
  {
    id: "kitchen-5",
    name: "Instant Pot Duo",
    price: 4999.00,
    image: "https://images.unsplash.com/photo-1584990347449-a2d4c2f1fce1?ixlib=rb-4.0.3",
    category: "home-decor"
  },
  {
    id: "kitchen-6",
    name: "Smart Microwave",
    price: 8999.00,
    image: "https://images.unsplash.com/photo-1589003077984-894e133dabab?ixlib=rb-4.0.3",
    category: "home-decor"
  },
  {
    id: "fashion-5",
    name: "Wireless Earbuds",
    price: 1999.00,
    image: "https://images.unsplash.com/photo-1588156979435-3795d3adc5f5?ixlib=rb-4.0.3",
    category: "fashion"
  },
  {
    id: "fashion-6",
    name: "Smart Band",
    price: 1499.00,
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?ixlib=rb-4.0.3",
    category: "fashion"
  },
  {
    id: "gaming-5",
    name: "Gaming Mouse Pad",
    price: 999.00,
    image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?ixlib=rb-4.0.3",
    category: "gaming"
  },
  {
    id: "gaming-6",
    name: "Gaming Headset",
    price: 2999.00,
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?ixlib=rb-4.0.3",
    category: "gaming"
  },
  {
    id: "accessories-1",
    name: "Power Bank 20000mAh",
    price: 1499.00,
    image: "https://images.unsplash.com/photo-1606041008023-472dfb5e530f?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "accessories-2",
    name: "Wireless Charger",
    price: 999.00,
    image: "https://images.unsplash.com/photo-1606041008023-472dfb5e530f?ixlib=rb-4.0.3",
    category: "electronics"
  },
  {
    id: "accessories-3",
    name: "USB-C Hub",
    price: 1499.00,
    image: "https://images.unsplash.com/photo-1606041008023-472dfb5e530f?ixlib=rb-4.0.3",
    category: "electronics"
  }
];

const ProductsPage = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [priceRange, setPriceRange] = useState<number[]>([0, 1500]);
  const [sortBy, setSortBy] = useState<string>('featured');

  // Filter products by category if categoryId is provided
  const filteredProducts = categoryId 
    ? allProducts.filter(product => product.category === categoryId)
    : allProducts;

  // Filter products by price range
  const priceFilteredProducts = filteredProducts.filter(
    product => product.price >= priceRange[0] && product.price <= priceRange[1]
  );

  // Sort products
  const sortedProducts = [...priceFilteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value);
  };

  const handlePriceChange = (values: number[]) => {
    setPriceRange(values);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="bg-nerdix-blue text-white py-6">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold">
            {categoryId ? categoryId.charAt(0).toUpperCase() + categoryId.slice(1) : 'All Products'}
          </h1>
        </div>
      </div>
      <main className="container mx-auto px-4 py-8 flex-grow">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="lg:w-1/4">
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <h2 className="font-bold text-lg mb-4">Filters</h2>
              
              {/* Price Range Filter */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3">Price Range</h3>
                <div className="px-2">
                  <Slider
                    defaultValue={[0, 1500]}
                    max={1500}
                    step={10}
                    onValueChange={handlePriceChange}
                    className="mb-4"
                  />
                  <div className="flex justify-between">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                  </div>
                </div>
              </div>
              
              {/* Brand Filter */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3">Brand</h3>
                <div className="space-y-2">
                  {['Apple', 'Samsung', 'Dell', 'Sony', 'Bose'].map((brand) => (
                    <div key={brand} className="flex items-center space-x-2">
                      <Checkbox id={`brand-${brand}`} />
                      <Label htmlFor={`brand-${brand}`}>{brand}</Label>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Rating Filter */}
              <div>
                <h3 className="font-semibold mb-3">Customer Rating</h3>
                <div className="space-y-2">
                  {[4, 3, 2, 1].map((rating) => (
                    <div key={rating} className="flex items-center space-x-2">
                      <Checkbox id={`rating-${rating}`} />
                      <Label htmlFor={`rating-${rating}`}>
                        {rating}+ Stars & Above
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          {/* Products Grid */}
          <div className="lg:w-3/4">
            {/* Sort Controls */}
            <div className="flex justify-between items-center mb-6">
              <p className="text-gray-600">{sortedProducts.length} products</p>
              <div className="flex items-center gap-2">
                <span className="text-gray-600">Sort by:</span>
                <select 
                  value={sortBy}
                  onChange={handleSortChange}
                  className="border rounded p-2 focus:outline-none focus:ring-2 focus:ring-nerdix-lightBlue"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name">Name</option>
                </select>
              </div>
            </div>
            
            {/* Products Grid */}
            {sortedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedProducts.map((product) => (
                  <Link 
                    key={product.id} 
                    to={`/product/${product.id}`}
                    className="block hover:shadow-lg transition-shadow duration-300"
                  >
                    <ProductCard
                      id={product.id}
                      name={product.name}
                      price={product.price}
                      image={product.image}
                    />
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-600">No products found matching your criteria.</p>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProductsPage;
