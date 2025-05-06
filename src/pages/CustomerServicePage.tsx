import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from 'react-router-dom';

interface CustomerServicePageProps {
  defaultTab?: string;
}

const CustomerServicePage: React.FC<CustomerServicePageProps> = ({ defaultTab = 'contact' }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleTabChange = (value: string) => {
    const path = `/${value}`;
    if (location.pathname !== path) {
      navigate(path);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <div className="bg-nerdix-blue text-white py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold mb-4">Customer Service</h1>
            <p className="text-lg text-gray-200">We're here to help with any questions or concerns you may have.</p>
          </div>
        </div>
        
        <div className="container mx-auto px-4 py-12">
          <Tabs defaultValue={defaultTab} className="w-full" onValueChange={handleTabChange}>
            <TabsList className="w-full grid grid-cols-4 mb-8 bg-gray-100 p-1 rounded-lg">
              <TabsTrigger value="contact" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
                Contact Us
              </TabsTrigger>
              <TabsTrigger value="faq" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
                FAQs
              </TabsTrigger>
              <TabsTrigger value="shipping" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
                Shipping & Returns
              </TabsTrigger>
              <TabsTrigger value="order" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
                Order Status
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="contact" className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <div>
                    <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
                    <p className="text-gray-700 text-lg">
                      Have questions? We're here to help! Fill out the form and we'll get back to you as soon as possible.
                    </p>
                  </div>
                  <div className="bg-white p-8 rounded-lg shadow-sm space-y-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Name</label>
                      <Input type="text" placeholder="Your name" className="w-full" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Email</label>
                      <Input type="email" placeholder="your.email@example.com" className="w-full" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Subject</label>
                      <Input type="text" placeholder="What's this about?" className="w-full" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Message</label>
                      <Textarea placeholder="Your message" rows={6} className="w-full" />
                    </div>
                    <Button className="w-full bg-nerdix-blue hover:bg-nerdix-hoverBlue text-white py-3">
                      Send Message
                    </Button>
                  </div>
                </div>
                <div className="space-y-8">
                  <div>
                    <h2 className="text-3xl font-bold mb-6">Other Ways to Reach Us</h2>
                    <div className="bg-white p-8 rounded-lg shadow-sm space-y-8">
                      <div>
                        <h3 className="text-xl font-semibold mb-4">Customer Support</h3>
                        <div className="space-y-2">
                          <p className="text-gray-700">Email: support@nerdix.com</p>
                          <p className="text-gray-700">Phone: +1 (555) 123-4567</p>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-4">Business Hours</h3>
                        <div className="space-y-2">
                          <p className="text-gray-700">Monday - Friday: 9:00 AM - 6:00 PM</p>
                          <p className="text-gray-700">Saturday: 10:00 AM - 4:00 PM</p>
                          <p className="text-gray-700">Sunday: Closed</p>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-4">Location</h3>
                        <p className="text-gray-700">
                          123 Tech Street<br />
                          San Francisco, CA 94105<br />
                          United States
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="faq" className="space-y-8">
              <h2 className="text-3xl font-bold mb-6">Frequently Asked Questions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-lg shadow-sm">
                  <h3 className="text-xl font-semibold mb-6">Ordering & Payment</h3>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-medium text-lg mb-2">How do I place an order?</h4>
                      <p className="text-gray-700">
                        Browse our products, add items to your cart, and proceed to checkout. Follow the steps to enter your shipping and payment information.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium text-lg mb-2">What payment methods do you accept?</h4>
                      <p className="text-gray-700">
                        We accept all major credit cards, PayPal, and other digital payment methods.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium text-lg mb-2">Is my payment information secure?</h4>
                      <p className="text-gray-700">
                        Yes, we use industry-standard encryption to protect your payment information.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-white p-8 rounded-lg shadow-sm">
                  <h3 className="text-xl font-semibold mb-6">Shipping & Delivery</h3>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-medium text-lg mb-2">How long does shipping take?</h4>
                      <p className="text-gray-700">
                        Standard shipping takes 3-5 business days. Express shipping is available for 1-2 day delivery.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium text-lg mb-2">Do you ship internationally?</h4>
                      <p className="text-gray-700">
                        Yes, we ship to most countries worldwide. Shipping times and costs vary by location.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium text-lg mb-2">How can I track my order?</h4>
                      <p className="text-gray-700">
                        Once your order ships, you'll receive a tracking number via email. You can also track your order in your account.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="shipping" className="space-y-8">
              <h2 className="text-3xl font-bold mb-6">Shipping & Returns</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-lg shadow-sm">
                  <h3 className="text-xl font-semibold mb-6">Shipping Information</h3>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-medium text-lg mb-4">Shipping Methods</h4>
                      <ul className="space-y-3">
                        <li className="flex items-center">
                          <span className="w-2 h-2 bg-nerdix-blue rounded-full mr-3"></span>
                          Standard Shipping (3-5 business days)
                        </li>
                        <li className="flex items-center">
                          <span className="w-2 h-2 bg-nerdix-blue rounded-full mr-3"></span>
                          Express Shipping (1-2 business days)
                        </li>
                        <li className="flex items-center">
                          <span className="w-2 h-2 bg-nerdix-blue rounded-full mr-3"></span>
                          International Shipping (5-10 business days)
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium text-lg mb-2">Shipping Costs</h4>
                      <p className="text-gray-700">
                        Free shipping on orders over $50. Standard shipping starts at $5.99.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-white p-8 rounded-lg shadow-sm">
                  <h3 className="text-xl font-semibold mb-6">Returns & Refunds</h3>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-medium text-lg mb-4">Return Policy</h4>
                      <p className="text-gray-700 mb-4">
                        We accept returns within 30 days of delivery. Items must be unused and in original packaging.
                      </p>
                      <h4 className="font-medium text-lg mb-4">How to Return</h4>
                      <ol className="space-y-3">
                        <li className="flex items-center">
                          <span className="w-6 h-6 bg-nerdix-blue text-white rounded-full flex items-center justify-center mr-3">1</span>
                          Contact customer service
                        </li>
                        <li className="flex items-center">
                          <span className="w-6 h-6 bg-nerdix-blue text-white rounded-full flex items-center justify-center mr-3">2</span>
                          Print return label
                        </li>
                        <li className="flex items-center">
                          <span className="w-6 h-6 bg-nerdix-blue text-white rounded-full flex items-center justify-center mr-3">3</span>
                          Package item securely
                        </li>
                        <li className="flex items-center">
                          <span className="w-6 h-6 bg-nerdix-blue text-white rounded-full flex items-center justify-center mr-3">4</span>
                          Drop off at carrier location
                        </li>
                      </ol>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="order" className="space-y-8">
              <div className="max-w-2xl mx-auto">
                <h2 className="text-3xl font-bold mb-6">Order Status</h2>
                <div className="bg-white p-8 rounded-lg shadow-sm space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Order Number</label>
                    <Input type="text" placeholder="Enter your order number" className="w-full" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email Address</label>
                    <Input type="email" placeholder="Enter your email" className="w-full" />
                  </div>
                  <Button className="w-full bg-nerdix-blue hover:bg-nerdix-hoverBlue text-white py-3">
                    Track Order
                  </Button>
                </div>
                <div className="mt-12">
                  <h3 className="text-xl font-semibold mb-6">Order Status Guide</h3>
                  <div className="bg-white p-8 rounded-lg shadow-sm space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <div>
                        <p className="font-medium">Order Confirmed</p>
                        <p className="text-sm text-gray-600">Your order has been received</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <div>
                        <p className="font-medium">Processing</p>
                        <p className="text-sm text-gray-600">Your order is being prepared</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div>
                        <p className="font-medium">Shipped</p>
                        <p className="text-sm text-gray-600">Your order is on its way</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                      <div>
                        <p className="font-medium">Delivered</p>
                        <p className="text-sm text-gray-600">Your order has been delivered</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CustomerServicePage; 