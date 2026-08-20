import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './UI/Button';
import logoImg from '../assets/logo.jpg';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Close drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Handle scroll shadow/opacity effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'How It Works', path: '/how-it-works' },
    { name: 'Who We Serve', path: '/who-we-serve' },
    { name: 'Compliance', path: '/compliance' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <nav
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-navy-primary/95 shadow-xl border-b border-white/5 backdrop-blur-md py-3'
            : 'bg-navy-primary border-b border-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo Section */}
            <Link to="/" className="flex items-center group">
              <img
                src={logoImg}
                alt="PVS Bio Oils Logo"
                className="h-16 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
              />
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-lg text-sm font-heading font-semibold tracking-wide transition-all duration-200 ${
                      isActive
                        ? 'text-gold-primary bg-white/5 shadow-inner'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            {/* Schedule Pickup CTA (Desktop) */}
            <div className="hidden lg:flex items-center">
              <Link to="/contact">
                <Button variant="primary" size="md" className="flex items-center gap-2">
                  <Calendar size={16} />
                  Schedule a Pickup
                </Button>
              </Link>
            </div>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center gap-3">
              <Link to="/contact" className="xs:inline-block">
                <Button variant="primary" size="sm" className="flex items-center gap-1 px-3 py-2 text-xs">
                  <Calendar size={14} />
                  <span>Pickup</span>
                </Button>
              </Link>
              
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-slate-300 hover:text-white p-2 rounded-lg hover:bg-white/5 transition-colors focus:outline-none"
                aria-label="Toggle menu"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* Mobile Drawer (Menu Overlay) */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-30 lg:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-navy-darkest/60 backdrop-blur-sm"
            />

            {/* Content Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-navy-primary shadow-2xl border-l border-white/5 flex flex-col p-6 z-40"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-5 mb-6 mt-4">
                <div className="flex items-center">
                  <img
                    src={logoImg}
                    alt="PVS Bio Oils Logo"
                    className="h-14 w-auto object-contain"
                  />
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-white/5 transition-colors"
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Navigation Links (Mobile) */}
              <div className="flex flex-col gap-2 overflow-y-auto flex-1 mb-8">
                {navLinks.map((link, idx) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <NavLink
                      to={link.path}
                      onClick={() => setIsOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center px-4 py-3 rounded-xl text-base font-heading font-semibold tracking-wide transition-all ${
                          isActive
                            ? 'text-gold-primary bg-white/5 border-l-4 border-gold-primary pl-3'
                            : 'text-slate-300 hover:text-white hover:bg-white/5 pl-4'
                        }`
                      }
                    >
                      {link.name}
                    </NavLink>
                  </motion.div>
                ))}
              </div>

              {/* Drawer Bottom CTA */}
              <div className="border-t border-white/10 pt-6">
                <Link to="/contact" onClick={() => setIsOpen(false)}>
                  <Button variant="primary" size="lg" className="w-full justify-center flex items-center gap-2">
                    <Calendar size={18} />
                    Schedule a Free Pickup
                  </Button>
                </Link>
                <p className="text-[10px] text-center text-slate-400 mt-3 font-medium uppercase tracking-widest">
                  East Godavari, AP
                </p>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
