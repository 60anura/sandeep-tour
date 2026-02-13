
import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail, Palmtree, Sun, Waves } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="relative">
                <Palmtree className="h-8 w-8 text-blue-500" />
                <Sun className="absolute -top-1 -right-1 h-4 w-4 text-yellow-400 animate-pulse" />
                <Waves className="absolute -bottom-1 -left-1 h-4 w-4 text-cyan-400" />
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">
                Sandeep<span className="text-blue-500">Tours</span>
              </span>
            </div>
            <p className="mb-6 leading-relaxed">
              Crafting unforgettable travel experiences since 2010. We specialize in personalized luxury tours and adventure expeditions worldwide.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-blue-600 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-blue-600 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-blue-600 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-blue-600 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Explore</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/tours" className="hover:text-white transition-colors">Popular Tours</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">Guest Gallery</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">Our Story</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Help Center</Link></li>
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Top Destinations</h4>
            <ul className="space-y-4">
              <li><Link to="/tours" className="hover:text-white transition-colors">Kandy</Link></li>
			  <li><Link to="/tours" className="hover:text-white transition-colors">Trincomalee</Link></li>
			  <li><Link to="/tours" className="hover:text-white transition-colors">Yala Sanctuary</Link></li>
			  <li><Link to="/tours" className="hover:text-white transition-colors">Nuwara Eliya</Link></li>
			  <li><Link to="/tours" className="hover:text-white transition-colors">Udawalawe Sanctuary</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm">
                <MapPin className="h-5 w-5 text-blue-500 shrink-0" />
                <span>No. 45, Main Street, Kalutara, 12000, Sri Lanka</span>
              </li>
              <li className="flex gap-3 text-sm">
                <Phone className="h-5 w-5 text-blue-500 shrink-0" />
                <span>+94 77 800 7730</span>
              </li>
              <li className="flex gap-3 text-sm">
                <Mail className="h-5 w-5 text-blue-500 shrink-0" />
                <span>info@sandeeptourslk.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>© 2026 Sandeep Tours. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
