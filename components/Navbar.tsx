import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-2' : 'bg-transparent py-4'
    }`}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center">
          {/* Logo Section - Optimized with explicit dimensions to prevent CLS */}
          <Link to="/" className="flex items-center transition-transform hover:scale-105">
            <img 
              src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiHURAVLyS06823QCcXC-h4OgyrTO9D8smIQg0JBgeTb_9YK_Hp6rJAhyphenhyphenr9Yl6VEoX5-hyliVWiQ4u7VpWDidW5y-atGsMU_BibS4k9vJV8FWijO-XIsPSFoaEM3E9Td4LpqtlBHqiXMOpb5446upYgg1jE97dzrljV4vfn8t_8ViWr3VFvWn-11VgcgM3S/s320/logo1.png" 
              alt="Sandeep Tours - Luxury Travel Partner" 
              width="200"
              height="80"
              className={`${
                scrolled 
                  ? 'h-14 sm:h-16 md:h-16 lg:h-18' 
                  : 'h-14 sm:h-16 md:h-24 lg:h-26'
              } w-auto object-contain transition-all duration-500 drop-shadow-xl`}
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={`text-sm font-bold uppercase tracking-wider transition-colors hover:text-blue-500 ${
                  scrolled ? 'text-slate-700' : 'text-white drop-shadow-md'
                } ${location.pathname === link.href ? 'text-blue-500' : ''}`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/tours"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full text-sm font-black transition-all hover:scale-105 active:scale-95 shadow-lg shadow-blue-500/30"
            >
              BOOK NOW
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className={scrolled ? 'text-slate-900 h-6 w-6' : 'text-white h-6 w-6'} />
            ) : (
              <Menu className={scrolled ? 'text-slate-900 h-6 w-6' : 'text-white h-6 w-6'} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 bg-white rounded-3xl shadow-2xl border border-slate-100 p-6 absolute top-full left-4 right-4 animate-in fade-in zoom-in duration-200">
            <div className="flex flex-col space-y-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`font-bold text-lg px-4 py-3 rounded-2xl transition-colors ${
                    location.pathname === link.href ? 'bg-blue-50 text-blue-600' : 'text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/tours"
                className="w-full text-center px-4 py-4 bg-blue-600 text-white rounded-2xl font-black text-lg hover:bg-blue-700 transition-colors"
              >
                Book Your Tour
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;