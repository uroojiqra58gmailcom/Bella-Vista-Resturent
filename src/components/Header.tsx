import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, User, LogOut, ShoppingCart } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import AuthModal from './AuthModal';
import UserProfile from './UserProfile';
import Cart from './Cart';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { user, isAuthenticated, logout } = useAuth();
  const { totalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', 'about', 'menu', 'gallery', 'reservations', 'contact'];
    const handleScroll = () => {
      const scrollY = window.scrollY + 100;
      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) current = id;
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reservations', href: '#reservations' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'glass backdrop-blur-md bg-white/90 shadow-lg' : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <motion.div
              className="flex items-center cursor-pointer"
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
              onClick={() => scrollToSection('#home')}
            >
              <div>
                <h1 className="text-xl sm:text-2xl md:text-3xl font-serif font-black text-primary-600">
                  Bella Vista
                </h1>
                <p className="text-xs text-primary-500 hidden sm:block">Food & Drinks</p>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.replace('#', '');
                return (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.href)}
                    className="text-primary-700 hover:text-primary-600 font-medium transition-colors duration-200 relative pb-2 text-sm xl:text-base"
                  >
                    {item.name}
                    <span
                      className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-primary-600 transition-none ${
                        isActive ? 'w-full' : 'w-0'
                      }`}
                    />
                  </button>
                );
              })}
            </nav>

            {/* Desktop Auth + Cart */}
            <div className="hidden lg:flex items-center space-x-3">
              {isAuthenticated ? (
                <div className="flex items-center space-x-2">
                  <motion.button
                    onClick={() => setIsProfileOpen(true)}
                    className="flex items-center space-x-2 p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <img src={user?.avatar} alt={user?.name} className="w-6 h-6 rounded-full" />
                    <span className="text-sm font-medium hidden xl:block">{user?.name}</span>
                  </motion.button>
                  <motion.button
                    onClick={logout}
                    className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <LogOut className="w-4 h-4" />
                  </motion.button>
                </div>
              ) : (
                <motion.button
                  onClick={() => setIsAuthModalOpen(true)}
                  className="flex items-center space-x-2 bg-primary-600 text-white px-3 py-2 rounded-full font-medium hover:bg-primary-700 transition-all duration-300 text-sm"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <User className="w-4 h-4" />
                  <span>Sign In</span>
                </motion.button>
              )}

              <motion.button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 bg-primary-600 text-white rounded-full hover:bg-primary-700 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ShoppingCart className="w-5 h-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {totalItems}
                  </span>
                )}
              </motion.button>

              <motion.button
                className="bg-primary-600 text-white px-4 py-2 rounded-full font-medium hover:bg-primary-700 transition-all duration-300 text-sm xl:text-base xl:px-6 xl:py-3"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('#reservations')}
              >
                Reserve
              </motion.button>
            </div>

            {/* Mobile Right — cart + hamburger */}
            <div className="flex lg:hidden items-center space-x-2">
              <motion.button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 bg-primary-600 text-white rounded-full hover:bg-primary-700 transition-all duration-300"
                whileTap={{ scale: 0.95 }}
              >
                <ShoppingCart className="w-4 h-4" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold">
                    {totalItems}
                  </span>
                )}
              </motion.button>
              <motion.button
                className="p-2"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                whileTap={{ scale: 0.95 }}
              >
                {isMenuOpen ? (
                  <X className="w-6 h-6 text-primary-600" />
                ) : (
                  <Menu className="w-6 h-6 text-primary-600" />
                )}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              className="lg:hidden bg-secondary-900/95 backdrop-blur-md border-t border-white/10"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="container mx-auto px-4 py-4">
                <nav className="flex flex-col space-y-1">
                  {navItems.map((item, index) => {
                    const isActive = activeSection === item.href.replace('#', '');
                    return (
                      <motion.button
                        key={item.name}
                        onClick={() => scrollToSection(item.href)}
                        className={`text-left font-medium py-3 px-4 rounded-xl transition-all duration-300 border-l-4 ${
                          isActive
                            ? 'border-primary-500 text-white bg-white/10'
                            : 'border-transparent text-gray-300 hover:text-white hover:bg-white/5'
                        }`}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        {item.name}
                      </motion.button>
                    );
                  })}

                  <div className="pt-3 pb-1 flex flex-col space-y-2">
                    {!isAuthenticated ? (
                      <button
                        onClick={() => { setIsAuthModalOpen(true); setIsMenuOpen(false); }}
                        className="flex items-center justify-center space-x-2 bg-white/10 text-white py-3 rounded-full font-medium hover:bg-white/20 transition-all duration-300"
                      >
                        <User className="w-4 h-4" />
                        <span>Sign In</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => { setIsProfileOpen(true); setIsMenuOpen(false); }}
                        className="flex items-center justify-center space-x-2 bg-white/10 text-white py-3 rounded-full font-medium hover:bg-white/20 transition-all duration-300"
                      >
                        <User className="w-4 h-4" />
                        <span>My Profile</span>
                      </button>
                    )}
                    <button
                      className="bg-primary-600 text-white py-3 rounded-full font-medium hover:bg-primary-700 transition-all duration-300"
                      onClick={() => scrollToSection('#reservations')}
                    >
                      Make Reservation
                    </button>
                  </div>
                </nav>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
      <UserProfile isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};

export default Header;
