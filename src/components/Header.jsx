import React from 'react';
import { Shield, Menu, User } from 'lucide-react';

function Header({ user, onViewChange, currentView }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', requiresAuth: true },
    { id: 'scripts', label: 'Scripts', requiresAuth: true },
    { id: 'guide', label: 'Legal Guide', requiresAuth: true },
    { id: 'record', label: 'Record', requiresAuth: true },
  ];

  return (
    <header className="relative z-50 bg-white/10 backdrop-blur-md border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div 
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => onViewChange('hero')}
          >
            <Shield className="h-8 w-8 text-white" />
            <span className="text-xl font-bold text-white">CiteRight</span>
          </div>

          {user && (
            <nav className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onViewChange(item.id)}
                  className={`text-sm font-medium transition-colors ${
                    currentView === item.id
                      ? 'text-white'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          )}

          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-2 text-white">
                <User className="h-5 w-5" />
                <span className="text-sm hidden sm:inline">
                  {user.subscriptionStatus === 'pro' ? 'Pro' : 'Free'}
                </span>
              </div>
            ) : (
              <button
                onClick={() => onViewChange('hero')}
                className="text-white/70 hover:text-white text-sm font-medium"
              >
                Sign In
              </button>
            )}
            <button className="md:hidden text-white">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;