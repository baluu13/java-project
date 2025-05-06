import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate, useLocation } from 'react-router-dom';

interface AboutPageProps {
  defaultTab?: string;
}

const AboutPage: React.FC<AboutPageProps> = ({ defaultTab = 'story' }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleTabChange = (value: string) => {
    const path = `/about/${value}`;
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
            <h1 className="text-4xl font-bold mb-4">About Nerdix</h1>
            <p className="text-lg text-gray-200">Discover our story, join our team, and stay updated with our latest news.</p>
          </div>
        </div>
        
        <div className="container mx-auto px-4 py-12">
          <Tabs defaultValue={defaultTab} className="w-full" onValueChange={handleTabChange}>
            <TabsList className="w-full grid grid-cols-4 mb-8 bg-gray-100 p-1 rounded-lg">
              <TabsTrigger value="story" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
                Our Story
              </TabsTrigger>
              <TabsTrigger value="careers" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
                Careers
              </TabsTrigger>
              <TabsTrigger value="press" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
                Press
              </TabsTrigger>
              <TabsTrigger value="blog" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
                Blog
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="story" className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                  <p className="text-gray-700 text-lg mb-4">
                    Founded in 2024, Nerdix has grown from a small tech store to one of the leading e-commerce platforms for electronics and gadgets. Our mission is to provide the latest technology products with exceptional customer service.
                  </p>
                  <p className="text-gray-700 text-lg">
                    We believe in making technology accessible to everyone while maintaining the highest standards of quality and customer satisfaction.
                  </p>
                </div>
                <div className="relative h-[400px] rounded-lg overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3" 
                    alt="Our Story" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="careers" className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <h2 className="text-3xl font-bold mb-6">Careers at Nerdix</h2>
                  <p className="text-gray-700 text-lg mb-6">
                    Join our team and be part of an innovative company that's shaping the future of e-commerce. We offer exciting opportunities in technology, marketing, customer service, and more.
                  </p>
                  <div className="space-y-6">
                    <div className="bg-white p-6 rounded-lg shadow-sm">
                      <h3 className="text-xl font-semibold mb-4">Current Openings</h3>
                      <ul className="space-y-3">
                        <li className="flex items-center">
                          <span className="w-2 h-2 bg-nerdix-blue rounded-full mr-3"></span>
                          Software Engineers
                        </li>
                        <li className="flex items-center">
                          <span className="w-2 h-2 bg-nerdix-blue rounded-full mr-3"></span>
                          Product Managers
                        </li>
                        <li className="flex items-center">
                          <span className="w-2 h-2 bg-nerdix-blue rounded-full mr-3"></span>
                          Customer Support Specialists
                        </li>
                        <li className="flex items-center">
                          <span className="w-2 h-2 bg-nerdix-blue rounded-full mr-3"></span>
                          Marketing Analysts
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <h3 className="text-xl font-semibold mb-4">Benefits</h3>
                    <ul className="space-y-3">
                      <li className="flex items-center">
                        <span className="w-2 h-2 bg-nerdix-blue rounded-full mr-3"></span>
                        Competitive Salary
                      </li>
                      <li className="flex items-center">
                        <span className="w-2 h-2 bg-nerdix-blue rounded-full mr-3"></span>
                        Health Insurance
                      </li>
                      <li className="flex items-center">
                        <span className="w-2 h-2 bg-nerdix-blue rounded-full mr-3"></span>
                        Flexible Work Hours
                      </li>
                      <li className="flex items-center">
                        <span className="w-2 h-2 bg-nerdix-blue rounded-full mr-3"></span>
                        Professional Development
                      </li>
                    </ul>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <h3 className="text-xl font-semibold mb-4">Why Join Us?</h3>
                    <p className="text-gray-700">
                      At Nerdix, we foster a culture of innovation, collaboration, and continuous learning. Join us to work with cutting-edge technology and make a real impact in the e-commerce industry.
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="press" className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <h2 className="text-3xl font-bold mb-6">Press Room</h2>
                  <p className="text-gray-700 text-lg mb-6">
                    Stay updated with the latest news and announcements from Nerdix.
                  </p>
                  <div className="space-y-6">
                    <div className="bg-white p-6 rounded-lg shadow-sm">
                      <h3 className="text-xl font-semibold mb-4">Latest Press Releases</h3>
                      <div className="space-y-4">
                        <div className="border-b pb-4">
                          <h4 className="font-medium text-lg">Nerdix Launches New Mobile App</h4>
                          <p className="text-sm text-gray-600">March 15, 2024</p>
                          <p className="text-gray-700 mt-2">
                            Introducing our new mobile app with enhanced features and improved user experience.
                          </p>
                        </div>
                        <div className="border-b pb-4">
                          <h4 className="font-medium text-lg">Expansion to New Markets</h4>
                          <p className="text-sm text-gray-600">February 28, 2024</p>
                          <p className="text-gray-700 mt-2">
                            Nerdix expands its operations to new international markets.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <h3 className="text-xl font-semibold mb-4">Media Kit</h3>
                    <p className="text-gray-700 mb-6">
                      Download our media kit for logos, images, and company information.
                    </p>
                    <button className="bg-nerdix-blue text-white px-6 py-3 rounded-lg hover:bg-nerdix-hoverBlue transition-colors">
                      Download Media Kit
                    </button>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <h3 className="text-xl font-semibold mb-4">Contact Press</h3>
                    <p className="text-gray-700 mb-4">
                      For press inquiries, please contact our media relations team.
                    </p>
                    <a href="mailto:press@nerdix.com" className="text-nerdix-blue hover:underline">
                      press@nerdix.com
                    </a>
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="blog" className="space-y-8">
              <h2 className="text-3xl font-bold mb-6">Blog</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  <img 
                    src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3" 
                    alt="Tech Trends" 
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="font-semibold text-xl mb-2">Latest Tech Trends in 2024</h3>
                    <p className="text-sm text-gray-600 mb-4">March 10, 2024</p>
                    <p className="text-gray-700 mb-4">
                      Discover the most exciting technology trends shaping our future.
                    </p>
                    <a href="#" className="text-nerdix-blue hover:underline">Read More →</a>
                  </div>
                </div>
                <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  <img 
                    src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3" 
                    alt="Gadget Reviews" 
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="font-semibold text-xl mb-2">Top Gadgets of the Month</h3>
                    <p className="text-sm text-gray-600 mb-4">March 5, 2024</p>
                    <p className="text-gray-700 mb-4">
                      Our expert reviews of the best gadgets hitting the market.
                    </p>
                    <a href="#" className="text-nerdix-blue hover:underline">Read More →</a>
                  </div>
                </div>
                <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  <img 
                    src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3" 
                    alt="Photography Tips" 
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="font-semibold text-xl mb-2">Photography Tips & Tricks</h3>
                    <p className="text-sm text-gray-600 mb-4">February 28, 2024</p>
                    <p className="text-gray-700 mb-4">
                      Learn how to take better photos with your smartphone.
                    </p>
                    <a href="#" className="text-nerdix-blue hover:underline">Read More →</a>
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

export default AboutPage; 