import React from 'react';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CartPage from "./pages/CartPage";
import AccountPage from "./pages/AccountPage";
import OrdersPage from "./pages/OrdersPage";
import NotFound from "./pages/NotFound";
import AboutPage from "./pages/AboutPage";
import CustomerServicePage from "./pages/CustomerServicePage";
import SignInPage from "./pages/SignInPage";
import WishlistPage from "./pages/WishlistPage";
import BuySellPage from "./pages/BuySellPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/category/:categoryId" element={<ProductsPage />} />
          <Route path="/product/:productId" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          
          {/* Account Routes */}
          <Route path="/account" element={<AccountPage />} />
          <Route path="/signin" element={<SignInPage />} />
          <Route path="/account/profile" element={<AccountPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/deals" element={<ProductsPage />} />
          <Route path="/buy-sell" element={<BuySellPage />} />
          
          {/* About Section Routes */}
          <Route path="/about" element={<AboutPage />} />
          <Route path="/about/story" element={<AboutPage />} />
          <Route path="/about/careers" element={<AboutPage />} />
          <Route path="/about/press" element={<AboutPage />} />
          <Route path="/about/blog" element={<AboutPage />} />
          
          {/* Customer Service Routes */}
          <Route path="/contact" element={<CustomerServicePage />} />
          <Route path="/faqs" element={<CustomerServicePage />} />
          <Route path="/shipping" element={<CustomerServicePage />} />
          <Route path="/orders/status" element={<CustomerServicePage />} />
          
          {/* Redirects for better UX */}
          <Route path="/careers" element={<Navigate to="/about/careers" replace />} />
          <Route path="/press" element={<Navigate to="/about/press" replace />} />
          <Route path="/blog" element={<Navigate to="/about/blog" replace />} />
          <Route path="/faqs" element={<Navigate to="/faqs" replace />} />
          
          {/* Catch-all route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
