import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const BuySellPage = () => {
  const [activeTab, setActiveTab] = useState('buy');

  // Mock data for second-hand items
  const items = [
    {
      id: 1,
      title: "Gaming Laptop - Used",
      price: 799.99,
      condition: "Like New",
      image: "https://placehold.co/300x200",
      seller: "John Doe",
      location: "New York",
      postedDate: "2 days ago"
    },
    {
      id: 2,
      title: "iPhone 13 Pro - Excellent Condition",
      price: 699.99,
      condition: "Excellent",
      image: "https://placehold.co/300x200",
      seller: "Jane Smith",
      location: "Los Angeles",
      postedDate: "1 day ago"
    },
    {
      id: 3,
      title: "Gaming Monitor 27\"",
      price: 249.99,
      condition: "Good",
      image: "https://placehold.co/300x200",
      seller: "Mike Johnson",
      location: "Chicago",
      postedDate: "3 days ago"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-grow">
        <div className="bg-nerdix-blue text-white py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold mb-4">Buy & Sell Marketplace</h1>
            <p className="text-lg text-gray-200">Buy and sell used tech items safely and securely</p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <Tabs defaultValue="buy" className="w-full" onValueChange={setActiveTab}>
            <TabsList className="w-full grid grid-cols-2 mb-8 bg-gray-100 p-1 rounded-lg">
              <TabsTrigger value="buy" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
                Buy Used Items
              </TabsTrigger>
              <TabsTrigger value="sell" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
                Sell Your Items
              </TabsTrigger>
            </TabsList>

            <TabsContent value="buy" className="space-y-8">
              <div className="flex gap-4 mb-8">
                <Input
                  type="text"
                  placeholder="Search items..."
                  className="flex-1"
                />
                <Button className="bg-nerdix-blue hover:bg-nerdix-hoverBlue text-white">
                  Search
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((item) => (
                  <div key={item.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                        <span className="text-sm bg-green-100 text-green-800 px-2 py-1 rounded">
                          {item.condition}
                        </span>
                      </div>
                      <p className="text-2xl font-bold text-nerdix-blue mb-4">${item.price}</p>
                      <div className="text-sm text-gray-600 space-y-1">
                        <p>Seller: {item.seller}</p>
                        <p>Location: {item.location}</p>
                        <p>Posted: {item.postedDate}</p>
                      </div>
                      <Button className="w-full mt-4 bg-nerdix-blue hover:bg-nerdix-hoverBlue text-white">
                        Contact Seller
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="sell" className="space-y-8">
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-nerdix-blue mb-6">List Your Item</h2>
                <form className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Item Title
                    </label>
                    <Input type="text" placeholder="Enter item title" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Price
                    </label>
                    <Input type="number" placeholder="Enter price" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Condition
                    </label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-nerdix-blue focus:border-nerdix-blue">
                      <option>Like New</option>
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description
                    </label>
                    <textarea
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-nerdix-blue focus:border-nerdix-blue"
                      rows={4}
                      placeholder="Describe your item..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Upload Photos
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      <p className="text-gray-600">Drag and drop photos here or click to browse</p>
                    </div>
                  </div>
                  <Button className="w-full bg-nerdix-blue hover:bg-nerdix-hoverBlue text-white">
                    List Item
                  </Button>
                </form>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BuySellPage; 