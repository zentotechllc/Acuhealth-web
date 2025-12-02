import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import Icon from './Icon';
import { useBooking } from '../context/BookingContext';

const Layout: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const location = useLocation();
  const { openBooking } = useBooking();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Handle scroll for "Scroll to Top" button visibility
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services' },
    { label: 'About', path: '/about' },
    { label: 'New Patients', path: '/new-patients' },
    { label: 'Resources', path: '/resources' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        {/* Header with Glass Effect */}
        <header className="fixed top-0 left-0 right-0 z-50 w-full bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-gray-200/50 dark:border-gray-700/50 shadow-sm transition-all duration-300">
          <div className="px-4 lg:px-10 flex justify-center">
            <div className="flex items-center justify-between whitespace-nowrap border-b border-transparent w-full max-w-7xl py-3">
              <Link to="/" className="flex items-center gap-4 text-[#111817] dark:text-white transition-opacity hover:opacity-80">
                <img 
                  src="https://www.acuhealthchiro.com/wp-content/uploads/acuhealthlogo-w-address-v3-12-font-340x200.png" 
                  alt="AcuHealth Chiropractic & Wellness" 
                  className="h-16 w-auto object-contain"
                />
              </Link>
              
              {/* Desktop Nav */}
              <div className="hidden lg:flex flex-1 justify-end gap-8">
                <div className="flex items-center gap-9">
                  {navLinks.map((link) => (
                    <Link 
                      key={link.path}
                      to={link.path} 
                      className={`text-sm font-medium leading-normal transition-colors duration-200 hover:text-primary dark:hover:text-primary ${location.pathname === link.path ? 'text-primary font-bold' : ''}`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
                <button 
                  onClick={openBooking}
                  className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] transition-transform duration-200 hover:scale-105 active:scale-95 shadow-md hover:shadow-lg"
                >
                  <span className="truncate">Request Appointment</span>
                </button>
              </div>

              {/* Mobile Menu Button */}
              <div className="lg:hidden">
                <button 
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="p-2 rounded-md hover:bg-gray-200/50 dark:hover:bg-gray-800/50 transition-colors"
                >
                  <Icon name={isMobileMenuOpen ? "close" : "menu"} className="text-2xl" />
                </button>
              </div>
            </div>
          </div>
          
          {/* Mobile Menu */}
          <div className={`lg:hidden absolute top-full left-0 w-full bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-xl border-b border-gray-200 dark:border-gray-700 shadow-xl transition-all duration-300 ease-in-out origin-top overflow-hidden ${isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
             <div className="p-4 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link 
                    key={link.path}
                    to={link.path} 
                    className={`text-lg font-medium leading-normal hover:text-primary transition-colors ${location.pathname === link.path ? 'text-primary font-bold' : ''}`}
                  >
                    {link.label}
                  </Link>
                ))}
                <button 
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    openBooking();
                  }}
                  className="w-full flex cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-4 bg-primary text-white text-base font-bold leading-normal hover:bg-primary/90 transition-colors"
                >
                  Request Appointment
                </button>
             </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex flex-col items-center flex-grow w-full pt-[89px]">
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="w-full bg-background-dark text-gray-300 mt-auto">
          <div className="max-w-7xl mx-auto px-4 lg:px-10 py-16">
            <div className="flex flex-col items-center justify-center text-center gap-8">
              <div className="flex flex-col gap-4">
                <h2 className="text-4xl font-black text-white">Ready to Start Feeling Better?</h2>
                <p className="max-w-xl">Take the first step towards a pain-free life. Schedule your appointment today and discover the AcuHealth difference.</p>
              </div>
              <div className="flex flex-wrap gap-4 justify-center">
                <button 
                  onClick={openBooking}
                  className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-5 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] transition-transform duration-200 hover:scale-105 shadow-lg shadow-primary/20"
                >
                  <span className="truncate">Request an Appointment</span>
                </button>
                <a 
                  href="tel:6144752992" 
                  className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-5 bg-gray-800 text-white text-base font-bold leading-normal tracking-[0.015em] transition-transform duration-200 hover:scale-105 border border-gray-700 hover:border-gray-600"
                >
                  <span className="truncate">Call (614) 475-2992</span>
                </a>
              </div>
              <div className="mt-8 pt-8 border-t border-gray-700 w-full flex flex-col md:flex-row justify-between items-center text-sm gap-8">
                <div className="text-center md:text-left">
                  <p className="font-bold text-white">Office Hours</p>
                  <p>Mon - Fri: 9am - 6pm</p>
                  <p>Sat: 10am - 2pm</p>
                </div>
                <div className="text-center">
                  <p className="font-bold text-white">AcuHealth Chiropractic & Wellness</p>
                  <p>123 Wellness Way, Columbus, OH 43215</p>
                </div>
                <div className="flex gap-4">
                  <a href="#" className="hover:text-primary transition-colors">Facebook</a>
                  <a href="#" className="hover:text-primary transition-colors">Instagram</a>
                </div>
              </div>
            </div>
          </div>
        </footer>

        {/* Scroll to Top Button (Bottom Left) */}
        <button
          onClick={scrollToTop}
          className={`fixed bottom-6 left-6 z-50 p-3 rounded-full bg-primary text-white shadow-lg transition-all duration-300 transform hover:scale-110 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary ${
            showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
          }`}
          aria-label="Scroll to top"
        >
          <Icon name="arrow_upward" className="text-xl font-bold" />
        </button>
      </div>
    </div>
  );
};

export default Layout;