import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import logoImg from '../assets/logo.jpg';

export const Footer: React.FC = () => {
  const currentYear = 2026;

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'How It Works', path: '/how-it-works' },
    { name: 'Who We Serve', path: '/who-we-serve' },
    { name: 'Compliance', path: '/compliance' },
    { name: 'Contact', path: '/contact' },
  ];

  const services = [
    { name: 'Free UCO Collection', path: '/services' },
    { name: 'Transparent Weighing & Payouts', path: '/services' },
    { name: 'FSSAI/RUCO Compliance Support', path: '/services' },
    { name: 'Mechanical Pre-Filtration', path: '/services' },
    { name: 'Bulk Clean Feedstock Supply', path: '/services' },
  ];

  return (
    <footer className="bg-navy-darkest text-slate-300 border-t border-white/5 font-sans">
      
      {/* Top Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Col */}
          <div className="flex flex-col space-y-6">
            <div className="flex items-center">
              <img
                src={logoImg}
                alt="PVS Bio Oils Logo"
                className="h-20 w-auto object-contain"
              />
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Responsible Used Cooking Oil (UCO) collection, aggregation, and pre-filtration enterprise helping commercial kitchens build sustainable pathways for kitchen waste.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.instagram.com/pvs_bio_oils?igsi=ZnJlYTczdTF0ajhm"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-navy-surface border border-white/5 flex items-center justify-center text-slate-400 hover:text-gold-bright hover:border-gold-bright transition-all"
                aria-label="Instagram"
              >
                <svg 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  className="w-[18px] h-[18px]"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </div>

          </div>

          {/* Quick Links Col */}
          <div className="flex flex-col space-y-5">
            <h4 className="text-white font-heading font-bold uppercase tracking-wider text-sm border-l-2 border-gold-primary pl-3">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="hover:text-gold-bright hover:translate-x-1 inline-flex items-center gap-1 transition-all duration-200"
                  >
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Col */}
          <div className="flex flex-col space-y-5">
            <h4 className="text-white font-heading font-bold uppercase tracking-wider text-sm border-l-2 border-gold-primary pl-3">
              Our Operations
            </h4>
            <ul className="space-y-3 text-sm">
              {services.map((svc) => (
                <li key={svc.name}>
                  <Link
                    to={svc.path}
                    className="hover:text-gold-bright hover:translate-x-1 inline-flex items-center gap-1 transition-all duration-200"
                  >
                    <span>{svc.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Col */}
          <div className="flex flex-col space-y-5">
            <h4 className="text-white font-heading font-bold uppercase tracking-wider text-sm border-l-2 border-gold-primary pl-3">
              Dispatch Hub
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="text-gold-primary shrink-0 mt-0.5" size={18} />
                <span className="text-slate-400">
                  East Godavari, Andhra Pradesh, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-gold-primary shrink-0" size={18} />
                <a href="tel:+919985174848" className="hover:text-gold-bright transition-colors">
                  +91 99851 74848
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-gold-primary shrink-0" size={18} />
                <a href="mailto:contact@pvsbiooils.in" className="hover:text-gold-bright transition-colors">
                  contact@pvsbiooils.in
                </a>
              </li>
            </ul>
            
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-navy-primary py-6 border-t border-white/5 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-center md:text-left">
            &copy; {currentYear} PVS Bio Oils. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/compliance" className="hover:text-gold-bright transition-colors">
              Compliance Pathway
            </Link>
            <Link to="/contact" className="hover:text-gold-bright transition-colors">
              Business Hours
            </Link>
            <span className="text-slate-600">|</span>
            <span className="flex items-center gap-1 text-[11px] text-slate-500">
              India RUCO Aggregator
            </span>
          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
