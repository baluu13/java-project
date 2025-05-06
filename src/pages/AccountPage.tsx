import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Button } from "@/components/ui/button";

interface AccountCard {
  id: string;
  title: string;
  description: string;
  icon: string;
  action: string;
  link: string;
}

const accountCards: AccountCard[] = [
  {
    id: 'orders',
    title: 'Your Orders',
    description: 'Track, return, or buy things again',
    icon: '📦',
    action: 'View Orders',
    link: '/orders'
  },
  {
    id: 'security',
    title: 'Login & Security',
    description: 'Edit login, name, and mobile number',
    icon: '🔐',
    action: 'Manage Security',
    link: '/account/security'
  },
  {
    id: 'wishlist',
    title: 'My Wishlist',
    description: 'View and manage your saved items',
    icon: '❤️',
    action: 'View Wishlist',
    link: '/account/wishlist'
  },
  {
    id: 'addresses',
    title: 'Your Addresses',
    description: 'Manage your delivery addresses',
    icon: '📍',
    action: 'Manage Addresses',
    link: '/account/addresses'
  },
  {
    id: 'balance',
    title: 'N-Pay Balance',
    description: 'Add money to your balance',
    icon: '💰',
    action: 'View Balance',
    link: '/account/balance'
  },
  {
    id: 'contact',
    title: 'Contact Us',
    description: 'Chat or call customer service',
    icon: '📞',
    action: 'Get Support',
    link: '/contact'
  }
];

const AccountPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activePage, setActivePage] = useState<string | null>(null);

  useEffect(() => {
    const hash = location.hash.substring(1);
    if (hash) {
      setActivePage(hash);
    }
  }, [location]);

  const handleCardClick = (card: AccountCard) => {
    if (card.id === 'orders') {
      navigate(card.link);
    } else {
      setActivePage(card.id);
    }
  };

  const handleBackClick = () => {
    setActivePage(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-nerdix-blue mb-6 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-20 after:h-1 after:bg-nerdix-accent after:rounded">
            Your Account
          </h1>

          {!activePage ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {accountCards.map((card) => (
                <div
                  key={card.id}
                  onClick={() => handleCardClick(card)}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer"
                >
                  <div className="p-6">
                    <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-2xl mb-4">
                      {card.icon}
                    </div>
                    <h2 className="text-xl font-semibold text-gray-900 mb-2">{card.title}</h2>
                    <p className="text-gray-600 text-sm">{card.description}</p>
                  </div>
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
                    <span className="text-nerdix-blue font-semibold">{card.action}</span>
                    <span className="text-nerdix-blue transform transition-transform group-hover:translate-x-1">→</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-nerdix-blue mb-4">
                {accountCards.find(card => card.id === activePage)?.title}
              </h2>
              <p className="text-gray-600 mb-6">
                {accountCards.find(card => card.id === activePage)?.description}
              </p>
              <div className="space-y-4">
                {activePage === 'security' && (
                  <>
                    <p>Your account is currently secured with password protection.</p>
                    <Button className="bg-nerdix-blue hover:bg-nerdix-hoverBlue text-white">
                      Update Password
                    </Button>
                  </>
                )}
                {activePage === 'wishlist' && (
                  <>
                    <p>You haven't added any items to your wishlist yet.</p>
                    <Button className="bg-nerdix-blue hover:bg-nerdix-hoverBlue text-white">
                      Start Shopping
                    </Button>
                  </>
                )}
                {activePage === 'addresses' && (
                  <>
                    <p>You haven't added any delivery addresses yet.</p>
                    <Button className="bg-nerdix-blue hover:bg-nerdix-hoverBlue text-white">
                      Add New Address
                    </Button>
                  </>
                )}
                {activePage === 'balance' && (
                  <>
                    <p>Your current N-Pay balance: $0.00</p>
                    <Button className="bg-nerdix-blue hover:bg-nerdix-hoverBlue text-white">
                      Add Funds
                    </Button>
                  </>
                )}
              </div>
              <Button
                onClick={handleBackClick}
                className="mt-6 bg-gray-100 hover:bg-gray-200 text-gray-700"
              >
                Back to Account
              </Button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AccountPage;
