import React from 'react';
import { Link } from 'react-router-dom';
import { UtensilsCrossed, Hotel, ChefHat, Flame, Box, Calendar, ArrowRight } from 'lucide-react';
import Button from '../components/UI/Button';
import { Card, CardContent } from '../components/UI/Card';
import restaurantImg from '../assets/serve_restaurants.png';

export const WhoWeServe: React.FC = () => {
  const clients = [
    {
      name: 'Restaurants',
      desc: 'Simplify fryer management with clean drum exchanges, regular log documentation, and instant payouts.',
      icon: <UtensilsCrossed size={20} />,
    },
    {
      name: 'Hotels',
      desc: 'Structured disposal schedules that align with strict hospitality environmental audits and compliance guidelines.',
      icon: <Hotel size={20} />,
    },
    {
      name: 'Caterers',
      desc: 'Flexible collection scheduling for post-event cleanups and high-volume seasonal cooking schedules.',
      icon: <ChefHat size={20} />,
    },
    {
      name: 'Commercial Kitchens',
      desc: 'Safe and high-volume aggregation logistics supporting food manufacturing and preparation plants.',
      icon: <Flame size={20} />,
    },
    {
      name: 'Cloud Kitchens',
      desc: 'Centralized UCO aggregation routines across multiple delivery-only brands under a single kitchen space.',
      icon: <Box size={20} />,
    },
  ];

  return (
    <div className="bg-bg-premium min-h-screen py-16 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="bg-navy-primary/5 border border-navy-primary/10 text-navy-primary text-xs font-heading font-extrabold tracking-widest uppercase px-3 py-1.5 rounded-full inline-block">
            Our Target Partners
          </span>
          <h1 className="text-4xl font-heading font-extrabold tracking-tight text-navy-primary mt-4">
            Built for Commercial Food Businesses
          </h1>
          <div className="w-16 h-1 bg-gold-primary mx-auto mt-4 rounded" />
          <p className="text-text-slate mt-4 text-sm sm:text-base leading-relaxed">
            PVS Bio Oils is the trusted aggregation link for kitchens of all sizes across East Godavari.
          </p>
        </div>

        {/* Highlight Image & Description */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mb-16">
          <div className="lg:col-span-5 relative flex">
            <div className="absolute -inset-2 bg-gold-primary/10 rounded-2xl filter blur-lg z-0" />
            <img
              src={restaurantImg}
              alt="Indian restaurant commercial kitchen chefs preparing food"
              className="relative rounded-2xl border border-border-soft shadow-xl z-10 w-full h-full object-cover min-h-[320px]"
            />
          </div>
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-navy-primary leading-tight">
              Professional Logistics for Food Operations
            </h2>
            <p className="text-text-slate text-sm sm:text-base leading-relaxed">
              Commercial kitchens produce significant volumes of used cooking oil, requiring clean, consistent disposal routes to prevent sewage blocks and maintain food safety records. We provide a seamless pathway that creates economic value directly out of kitchen waste.
            </p>
            <p className="text-text-slate text-sm sm:text-base leading-relaxed">
              We supply kitchens with dedicated collection drums, schedule pickups according to your low-traffic hours, and issue instant spot payouts on scale reading.
            </p>
          </div>
        </div>


        {/* Grid of Partners */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {clients.map((client) => (
            <Card key={client.name} className="flex flex-col h-full bg-white border border-border-soft hover:border-gold-primary/30 transition-all duration-300">
              <CardContent className="p-6 pt-6 flex flex-col justify-between h-full">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-navy-primary/5 text-gold-primary flex items-center justify-center mb-4">
                    {client.icon}
                  </div>
                  <h3 className="font-heading font-bold text-lg text-navy-primary mb-2">
                    {client.name}
                  </h3>
                  <p className="text-xs text-text-slate leading-relaxed">
                    {client.desc}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom banner */}
        <div className="mt-16 bg-navy-primary text-white rounded-2xl p-8 border border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 max-w-5xl mx-auto shadow-xl">
          <div className="space-y-1">
            <h3 className="font-heading font-bold text-lg text-white">Join the responsible disposal pathway today</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Book a scheduled UCO volume check and get immediate drum setups for your kitchen.
            </p>
          </div>
          <Link to="/contact" className="w-full md:w-auto shrink-0">
            <Button variant="primary" size="md" className="w-full md:w-auto flex items-center justify-center gap-2">
              <Calendar size={16} />
              Schedule a Pickup
              <ArrowRight size={14} />
            </Button>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default WhoWeServe;
