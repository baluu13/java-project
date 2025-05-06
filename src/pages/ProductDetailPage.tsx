import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Mock product data
const products = [
  {
    id: "laptop-1",
    name: "Smart Laptop Pro 15-inch",
    price: 999.99,
    rating: 4.5,
    reviews: 128,
    description: "The Smart Laptop Pro is a high-performance laptop designed for professionals and power users. With the latest processor, ample RAM, and fast SSD storage, it handles demanding tasks with ease.",
    specs: {
      processor: "Intel Core i7-12700H",
      memory: "16GB DDR5 RAM",
      storage: "512GB NVMe SSD",
      display: "15.6\" 4K OLED Touch Display",
      graphics: "NVIDIA RTX 3060 6GB",
      battery: "Up to 10 hours",
      os: "Windows 11 Pro",
      ports: "2x USB-C, 2x USB-A, HDMI, Audio jack"
    },
    images: [
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1531297484001-80022131f5a1?ixlib=rb-4.0.3"
    ],
    inStock: true
  },
  {
    id: "phone-1",
    name: "Latest Smartphone 5G",
    price: 699.99,
    rating: 4.7,
    reviews: 246,
    description: "Experience next-generation mobile technology with the Latest Smartphone 5G. Featuring an edge-to-edge display, advanced camera system, and 5G connectivity for ultra-fast downloads and streaming.",
    specs: {
      processor: "Snapdragon 8 Gen 2",
      memory: "8GB RAM",
      storage: "256GB Flash Storage",
      display: "6.5\" AMOLED HDR10+ Display",
      camera: "48MP Wide, 12MP Ultra-Wide, 8MP Telephoto",
      battery: "4500mAh, Fast Charging",
      os: "Android 13",
      connectivity: "5G, Wi-Fi 6E, Bluetooth 5.3, NFC"
    },
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1570891836654-d4961a7b6929?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1580910051074-3eb694886505?ixlib=rb-4.0.3"
    ],
    inStock: true
  },
  {
    id: "headphones-1",
    name: "Wireless Noise Cancelling Headphones",
    price: 149.99,
    rating: 4.6,
    reviews: 189,
    description: "Immerse yourself in your music with these premium wireless headphones. Advanced noise cancellation technology blocks out external sounds, while the high-fidelity audio drivers deliver exceptional sound quality.",
    specs: {
      type: "Over-ear, Closed-back",
      drivers: "40mm Dynamic Drivers",
      frequency: "20Hz - 20kHz",
      bluetooth: "Bluetooth 5.0, multipoint",
      battery: "Up to 30 hours playback",
      charging: "USB-C, 15 min charge for 5 hours playback",
      features: "Active Noise Cancellation, Transparency Mode, Touch Controls",
      weight: "250g"
    },
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?ixlib=rb-4.0.3"
    ],
    inStock: true
  },
  {
    id: "watch-1",
    name: "Smartwatch Pro Fitness",
    price: 299.99,
    rating: 4.4,
    reviews: 102,
    description: "Track your fitness goals and stay connected with the Smartwatch Pro Fitness. Features include heart rate monitoring, GPS tracking, water resistance, and compatibility with popular fitness apps.",
    specs: {
      display: "1.4\" AMOLED Always-On Display",
      sensors: "Heart Rate, SpO2, Accelerometer, GPS",
      battery: "Up to 7 days normal use, 18 hours GPS mode",
      water: "5 ATM water resistant",
      connectivity: "Bluetooth 5.0, Wi-Fi",
      compatibility: "iOS 14.0+ / Android 10.0+",
      features: "Sleep tracking, Stress monitoring, 20+ sport modes",
      material: "Aluminum case, Silicone band"
    },
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1617043786394-f977fa12eddf?ixlib=rb-4.0.3"
    ],
    inStock: false
  },
  {
    id: "book-1",
    name: "The Art of Computer Programming",
    price: 59.99,
    rating: 4.8,
    reviews: 156,
    description: "A comprehensive guide to computer programming fundamentals, algorithms, and data structures. Perfect for both beginners and experienced programmers looking to deepen their understanding.",
    specs: {
      author: "Donald Knuth",
      pages: "672",
      language: "English",
      publisher: "Addison-Wesley Professional",
      isbn: "978-0201896831",
      format: "Hardcover",
      edition: "3rd Edition",
      topics: "Algorithms, Data Structures, Programming Theory"
    },
    images: [
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1532012197267-da84d127e765?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?ixlib=rb-4.0.3"
    ],
    inStock: true
  },
  {
    id: "tshirt-1",
    name: "Classic Cotton T-Shirt",
    price: 24.99,
    rating: 4.3,
    reviews: 89,
    description: "A comfortable and versatile cotton t-shirt perfect for everyday wear. Made from high-quality materials with a modern fit and excellent durability.",
    specs: {
      material: "100% Premium Cotton",
      fit: "Regular Fit",
      sizes: "S, M, L, XL, XXL",
      care: "Machine wash cold, Tumble dry low",
      style: "Crew Neck",
      weight: "180 GSM",
      origin: "Made in USA",
      colors: "Black, White, Navy, Gray"
    },
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1581655353564-df123a1eb820?ixlib=rb-4.0.3"
    ],
    inStock: true
  },
  {
    id: "console-1",
    name: "Next-Gen Gaming Console",
    price: 499.99,
    rating: 4.9,
    reviews: 312,
    description: "Experience gaming like never before with the Next-Gen Gaming Console. Featuring cutting-edge hardware, stunning graphics, and an extensive game library.",
    specs: {
      processor: "Custom 8-Core CPU",
      graphics: "Custom RDNA 2 GPU",
      memory: "16GB GDDR6",
      storage: "1TB NVMe SSD",
      resolution: "Up to 8K",
      features: "Ray Tracing, 120 FPS, HDR",
      connectivity: "Wi-Fi 6, Bluetooth 5.1, USB-C",
      controller: "Included Wireless Controller"
    },
    images: [
      "https://images.unsplash.com/photo-1486401899868-0e435ed85128?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?ixlib=rb-4.0.3"
    ],
    inStock: true
  },
  {
    id: "lamp-1",
    name: "Modern Table Lamp",
    price: 79.99,
    rating: 4.5,
    reviews: 67,
    description: "Add a touch of modern elegance to your space with this contemporary table lamp. Features adjustable brightness and a sleek, minimalist design.",
    specs: {
      material: "Metal and Fabric",
      height: "18 inches",
      base: "6 inches diameter",
      bulb: "LED, 800 lumens",
      features: "Touch Control, 3 Brightness Levels",
      power: "USB-C Powered",
      color: "Matte Black",
      warranty: "2 Years"
    },
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-4.0.3"
    ],
    inStock: true
  },
  {
    id: "phone-3",
    name: "Samsung Galaxy S24 Ultra",
    price: 84999.00,
    rating: 4.8,
    reviews: 342,
    description: "Experience the future of mobile technology with the Samsung Galaxy S24 Ultra. Featuring revolutionary AI capabilities, stunning camera system, and powerful performance.",
    specs: {
      processor: "Snapdragon 8 Gen 3",
      memory: "12GB RAM",
      storage: "256GB UFS 4.0",
      display: "6.8\" Dynamic AMOLED 2X, 120Hz",
      camera: "200MP Main, 12MP Ultra-wide, 50MP Telephoto",
      battery: "5000mAh, 45W Fast Charging",
      os: "Android 14",
      features: "S Pen, IP68, Wireless Charging"
    },
    images: [
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?ixlib=rb-4.0.3"
    ],
    inStock: true
  },
  {
    id: "phone-4",
    name: "iPhone 15 Pro Max",
    price: 58999.00,
    rating: 4.9,
    reviews: 289,
    description: "The most powerful iPhone ever. Featuring the revolutionary A17 Pro chip, titanium design, and the most advanced camera system on iPhone.",
    specs: {
      processor: "A17 Pro Chip",
      memory: "8GB RAM",
      storage: "256GB NVMe",
      display: "6.7\" Super Retina XDR OLED",
      camera: "48MP Main, 12MP Ultra-wide, 12MP Telephoto",
      battery: "4422mAh, 20W Fast Charging",
      os: "iOS 17",
      features: "Dynamic Island, USB-C, MagSafe"
    },
    images: [
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?ixlib=rb-4.0.3"
    ],
    inStock: true
  },
  {
    id: "laptop-3",
    name: "MacBook Pro M3",
    price: 129999.00,
    rating: 4.9,
    reviews: 156,
    description: "Supercharged by M3 Pro and M3 Max, MacBook Pro takes its power and speed further than ever. It delivers exceptional performance whether it's plugged in or not.",
    specs: {
      processor: "Apple M3 Pro/Max",
      memory: "32GB Unified Memory",
      storage: "1TB SSD",
      display: "16\" Liquid Retina XDR",
      graphics: "Up to 40-core GPU",
      battery: "Up to 22 hours",
      os: "macOS Sonoma",
      features: "ProMotion, True Tone, 1080p FaceTime HD camera"
    },
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3"
    ],
    inStock: true
  },
  {
    id: "tablet-1",
    name: "iPad Pro M2",
    price: 49999.00,
    rating: 4.8,
    reviews: 198,
    description: "Supercharged by M2, iPad Pro is the ultimate iPad experience with the most advanced display, cameras, and connectivity.",
    specs: {
      processor: "Apple M2",
      memory: "8GB RAM",
      storage: "256GB SSD",
      display: "12.9\" Liquid Retina XDR",
      camera: "12MP Wide, 10MP Ultra-wide",
      battery: "Up to 10 hours",
      os: "iPadOS 16",
      features: "ProMotion, True Tone, Thunderbolt 4"
    },
    images: [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?ixlib=rb-4.0.3"
    ],
    inStock: true
  },
  {
    id: "watch-2",
    name: "Apple Watch Series 9",
    price: 29999.00,
    rating: 4.7,
    reviews: 167,
    description: "The most advanced Apple Watch ever. Featuring a powerful new chip, enhanced health features, and a brighter display.",
    specs: {
      processor: "S9 SiP",
      display: "Always-On Retina LTPO OLED",
      sensors: "Heart Rate, ECG, Blood Oxygen",
      battery: "Up to 18 hours",
      water: "Water resistant 50m",
      connectivity: "GPS + Cellular",
      features: "Double tap gesture, Crash Detection",
      size: "45mm or 41mm"
    },
    images: [
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?ixlib=rb-4.0.3"
    ],
    inStock: true
  },
  {
    id: "headphones-2",
    name: "Sony WH-1000XM5",
    price: 24999.00,
    rating: 4.8,
    reviews: 234,
    description: "Experience the next level of noise cancellation with Sony's WH-1000XM5 headphones. Featuring advanced audio technology and exceptional comfort.",
    specs: {
      type: "Over-ear, Closed-back",
      drivers: "30mm Dynamic Drivers",
      noise: "Industry-leading noise cancellation",
      battery: "Up to 30 hours",
      charging: "USB-C, 3 min charge for 3 hours",
      features: "360 Reality Audio, Speak-to-Chat",
      weight: "250g",
      connectivity: "Bluetooth 5.2, LDAC"
    },
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3"
    ],
    inStock: true
  },
  {
    id: "camera-1",
    name: "Sony Alpha A7 IV",
    price: 149999.00,
    rating: 4.9,
    reviews: 89,
    description: "A full-frame mirrorless camera that combines high resolution with high speed. Perfect for both photography and videography.",
    specs: {
      sensor: "33MP Full-frame CMOS",
      processor: "BIONZ XR",
      video: "4K 60p 10-bit",
      autofocus: "759-point phase detection",
      stabilization: "5-axis in-body",
      connectivity: "Wi-Fi 6, Bluetooth 5.0",
      battery: "Up to 580 shots",
      features: "Dual card slots, Weather-sealed"
    },
    images: [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3"
    ],
    inStock: true
  },
  {
    id: "tv-1",
    name: "Samsung QLED 4K TV",
    price: 49999.00,
    rating: 4.7,
    reviews: 145,
    description: "Experience stunning picture quality with Samsung's QLED technology. Featuring quantum dots for brilliant colors and deep blacks.",
    specs: {
      display: "55\" QLED 4K",
      resolution: "3840 x 2160",
      hdr: "HDR10+, HLG",
      processor: "Quantum Processor 4K",
      sound: "2.2 Channel, 40W",
      connectivity: "4 HDMI, 2 USB",
      features: "Game Mode, Ambient Mode",
      os: "Tizen OS"
    },
    images: [
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?ixlib=rb-4.0.3"
    ],
    inStock: true
  }
];

const ProductDetailPage = () => {
  const { productId } = useParams<{ productId: string }>();
  const [quantity, setQuantity] = useState<number>(1);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  
  const product = products.find(p => p.id === productId);
  
  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
          <p>The product you are looking for doesn't exist or has been removed.</p>
        </div>
        <Footer />
      </div>
    );
  }
  
  const handleQuantityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setQuantity(parseInt(e.target.value));
  };
  
  const handleAddToCart = () => {
    toast.success(`${quantity} ${product.name}${quantity > 1 ? 's' : ''} added to cart`);
  };
  
  // Convert rating to star display
  const renderRatingStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    return (
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
          <svg 
            key={i} 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 24 24" 
            fill={i < fullStars ? "currentColor" : (i === fullStars && hasHalfStar ? "url(#half-star)" : "none")} 
            stroke="currentColor"
            className="w-5 h-5 text-yellow-500"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        ))}
        <span className="ml-2 text-gray-600">{rating} ({product.reviews} reviews)</span>
      </div>
    );
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        {/* Breadcrumb Navigation */}
        <div className="bg-gray-100 py-3">
          <div className="container mx-auto px-4">
            <nav className="text-sm text-gray-600">
              <ol className="flex flex-wrap items-center">
                <li><a href="/" className="hover:text-nerdix-lightBlue">Home</a></li>
                <li><span className="mx-2">/</span></li>
                <li><a href="/products" className="hover:text-nerdix-lightBlue">Products</a></li>
                <li><span className="mx-2">/</span></li>
                <li className="text-gray-900 font-medium">{product.name}</li>
              </ol>
            </nav>
          </div>
        </div>
        
        {/* Product Detail */}
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Product Images */}
            <div className="md:w-1/2">
              <div className="bg-white border rounded-lg overflow-hidden mb-4">
                <img 
                  src={product.images[activeImageIndex]} 
                  alt={product.name} 
                  className="w-full h-96 object-contain"
                />
              </div>
              <div className="flex gap-3 overflow-x-auto pb-2">
                {product.images.map((image, index) => (
                  <div 
                    key={index}
                    className={`w-20 h-20 border rounded cursor-pointer flex-shrink-0 ${index === activeImageIndex ? 'border-nerdix-lightBlue' : 'border-gray-200'}`}
                    onClick={() => setActiveImageIndex(index)}
                  >
                    <img 
                      src={image} 
                      alt={`${product.name} view ${index+1}`} 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                ))}
              </div>
            </div>
            
            {/* Product Info */}
            <div className="md:w-1/2">
              <h1 className="text-3xl font-bold mb-2 text-gray-800">{product.name}</h1>
              <div className="mb-4">
                {renderRatingStars(product.rating)}
              </div>
              <p className="text-2xl font-bold text-nerdix-lightBlue mb-4">
                ${product.price.toFixed(2)}
              </p>
              <div className="mb-6">
                <p className="text-gray-700 mb-4">{product.description}</p>
                <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${product.inStock ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                </div>
              </div>
              
              {product.inStock && (
                <div className="flex items-center gap-4 mb-6">
                  <div>
                    <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
                    <select 
                      id="quantity" 
                      className="border rounded p-2 bg-white"
                      value={quantity}
                      onChange={handleQuantityChange}
                    >
                      {[...Array(10)].map((_, i) => (
                        <option key={i+1} value={i+1}>{i+1}</option>
                      ))}
                    </select>
                  </div>
                  <Button 
                    onClick={handleAddToCart}
                    className="flex-1 bg-nerdix-lightBlue hover:bg-nerdix-hoverBlue text-white flex items-center justify-center gap-2 py-6"
                  >
                    <ShoppingCart size={20} />
                    <span>Add to Cart</span>
                  </Button>
                </div>
              )}
              
              {/* Product Details Tabs */}
              <Tabs defaultValue="specs">
                <TabsList className="w-full grid grid-cols-3 mb-4">
                  <TabsTrigger value="specs">Specifications</TabsTrigger>
                  <TabsTrigger value="features">Features</TabsTrigger>
                  <TabsTrigger value="shipping">Shipping</TabsTrigger>
                </TabsList>
                <TabsContent value="specs" className="border rounded-md p-4 bg-gray-50">
                  <div className="space-y-2">
                    {Object.entries(product.specs).map(([key, value]) => (
                      <div key={key} className="flex">
                        <span className="w-1/3 font-medium text-gray-700 capitalize">{key}:</span>
                        <span className="w-2/3 text-gray-600">{value}</span>
                      </div>
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="features" className="border rounded-md p-4 bg-gray-50">
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Premium quality materials and construction</li>
                    <li>Industry-leading performance and reliability</li>
                    <li>1-year manufacturer warranty included</li>
                    <li>Energy efficient design</li>
                    <li>Designed for maximum user comfort</li>
                  </ul>
                </TabsContent>
                <TabsContent value="shipping" className="border rounded-md p-4 bg-gray-50">
                  <div className="space-y-3 text-gray-700">
                    <p><strong>Standard Shipping:</strong> 3-5 business days (Free on orders over $35)</p>
                    <p><strong>Express Shipping:</strong> 1-2 business days ($12.99)</p>
                    <p><strong>Same Day Delivery:</strong> Order by 10am local time (Select areas only, $19.99)</p>
                    <p className="text-sm text-gray-500 mt-2">
                      All shipping times are estimates and may vary based on location and availability.
                    </p>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProductDetailPage;
