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
                href="[ADD LINK]"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-navy-surface border border-white/5 flex items-center justify-center text-slate-400 hover:text-gold-bright hover:border-gold-bright transition-all"
                aria-label="Facebook"
              >
                <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
              </a>
              <a
                href="[ADD LINK]"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-navy-surface border border-white/5 flex items-center justify-center text-slate-400 hover:text-gold-bright hover:border-gold-bright transition-all"
                aria-label="Instagram"
              >
                <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.008 3.885.058 1.085.048 1.73.227 2.124.381.52.203.947.518 1.348.919.401.401.716.828.919 1.348.154.393.333 1.039.381 2.124.05 1.101.058 1.455.058 3.885 0 2.43-.008 2.784-.058 3.885-.048 1.085-.227 1.73-.381 2.124a3.86 3.86 0 01-.919 1.348 3.86 3.86 0 01-1.348.919c-.393.154-1.039.333-2.124.381-1.101.05-1.455.058-3.885.058-2.43 0-2.784-.008-3.885-.058-1.085-.048-1.73-.227-2.124-.381a3.86 3.86 0 01-1.348-.919 3.86 3.86 0 01-.919-1.348c-.154-.393-.333-1.039-.381-2.124-.05-1.101-.058-1.455-.058-3.885 0-2.43.008-2.784.058-3.885.048-1.085.227-1.73.381-2.124.203-.52.518-.947.919-1.348.401-.401.828-.716 1.348-.919.393-.154 1.039-.333 2.124-.381 1.101-.05 1.455-.058 3.885-.058zm0 1.902c-2.39 0-2.673.008-3.616.052-.871.04-1.342.185-1.657.307-.417.162-.714.356-.1.03.73-.102 1.096-.102 1.348.163.417.162.714.356.919.73.122.315.267.786.307 1.657.044.943.052 1.226.052 3.616s-.008 2.673-.052 3.616c-.04.871-.185 1.342-.307 1.657-.162.417-.356.714-.73.919-.315.122-.786.267-1.657.307-.943.044-1.226.052-3.616.052s-2.673-.008-3.616-.052c-.871-.04-1.342-.185-1.657-.307a2.008 2.008 0 01-.919-.73 2.008 2.008 0 01-.307-1.657c-.044-.943-.052-1.226-.052-3.616s.008-2.673.052-3.616c.04-.871.185-1.342.307-1.657.162-.417.356-.714.73-.919.315-.122.786-.267 1.657-.307.943-.044 1.226-.052 3.616-.052zm0 2.946a5.152 5.152 0 100 10.304 5.152 5.152 0 000-10.304zm0 8.402a3.25 3.25 0 110-6.5 3.25 3.25 0 010 6.5zm5.793-9.529a1.208 1.208 0 11-2.417 0 1.208 1.208 0 012.417 0z" clipRule="evenodd" />
                </svg>
              </a>
              <a
                href="[ADD LINK]"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-navy-surface border border-white/5 flex items-center justify-center text-slate-400 hover:text-gold-bright hover:border-gold-bright transition-all"
                aria-label="LinkedIn"
              >
                <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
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
                <a href="tel:+919133659999" className="hover:text-gold-bright transition-colors">
                  +91 91336 59999
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-gold-primary shrink-0" size={18} />
                <a href="mailto:[ADD EMAIL]" className="hover:text-gold-bright transition-colors">
                  [ADD EMAIL]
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
