import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, Scale, ShieldAlert, Filter, Database, Calendar, ArrowRight } from 'lucide-react';
import Button from '../components/UI/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '../components/UI/Card';

export const Services: React.FC = () => {
  const serviceItems = [
    {
      id: 1,
      title: 'Free Commercial Kitchen Oil Pickup',
      desc: 'No-cost, scheduled logistics tailored to your commercial kitchen. We handle the pickup process from start to finish, ensuring clean and efficient removal without disrupting your operations.',
      icon: <Truck size={28} />,
      cta: 'Schedule Pickup',
      link: '/contact',
    },
    {
      id: 2,
      title: 'Transparent Weighing & Spot Payouts',
      desc: 'No estimates or guesswork. We weigh your oil on-site using digital scales, and verify the weight in front of your kitchen staff. On confirmation, we issue immediate payouts.',
      icon: <Scale size={28} />,
      cta: 'Contact Logistics',
      link: '/contact',
    },
    {
      id: 3,
      title: 'FSSAI/RUCO Compliance Support',
      desc: 'We assist commercial kitchens in establishing proper disposal pathways, helping you compile necessary records and receipts aligned with FSSAI and RUCO requirements for trace audits.',
      icon: <ShieldAlert size={28} />,
      cta: 'Learn About RUCO',
      link: '/compliance',
    },
    {
      id: 4,
      title: 'Basic Straining & Pre-Filtration',
      desc: 'Collected oil undergoes mechanical straining and gravity dewatering at our East Godavari hub. We remove food sediment, carbon fragments, and moisture to stabilize the oil.',
      icon: <Filter size={28} />,
      cta: 'Read Our Process',
      link: '/about',
    },
    {
      id: 5,
      title: 'Bulk Clean UCO Feedstock Supply',
      desc: 'We supply high-grade, pre-filtered UCO as raw material to industrial bio-energy refineries, playing an active role in sustainable biodiesel production.',
      icon: <Database size={28} />,
      cta: 'Inquire for Supply',
      link: '/contact',
    },
  ];

  return (
    <div className="bg-bg-premium min-h-screen py-16 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="bg-navy-primary/5 border border-navy-primary/10 text-navy-primary text-xs font-heading font-extrabold tracking-widest uppercase px-3 py-1.5 rounded-full inline-block">
            What We Do
          </span>
          <h1 className="text-4xl font-heading font-extrabold tracking-tight text-navy-primary mt-4">
            Our UCO Services
          </h1>
          <div className="w-16 h-1 bg-gold-primary mx-auto mt-4 rounded" />
          <p className="text-text-slate mt-4 text-sm sm:text-base leading-relaxed">
            Simple, transparent, and responsible used cooking oil management for commercial food businesses.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceItems.map((item) => (
            <Card key={item.id} className="flex flex-col h-full bg-white border border-border-soft hover:shadow-lg hover:border-gold-primary/20 transition-all duration-300">
              <CardHeader className="flex-1">
                <div className="w-12 h-12 rounded-xl bg-navy-primary/5 flex items-center justify-center text-gold-primary mb-5">
                  {item.icon}
                </div>
                <CardTitle className="text-lg font-bold mb-2">
                  {item.title}
                </CardTitle>
                <CardDescription className="text-xs text-text-slate leading-relaxed pt-2">
                  {item.desc}
                </CardDescription>
              </CardHeader>
              <CardFooter className="pt-4 mt-auto">
                <Link to={item.link} className="w-full">
                  <Button variant="outline" size="sm" className="w-full justify-center flex items-center gap-2 group">
                    <span>{item.cta}</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Info card at the bottom */}
        <div className="mt-16 bg-navy-primary text-white rounded-2xl p-8 border border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 max-w-5xl mx-auto shadow-xl">
          <div className="space-y-2">
            <h3 className="font-heading font-bold text-lg text-white">Need a custom collection schedule?</h3>
            <p className="text-xs text-slate-400 max-w-xl leading-relaxed">
              We arrange daily, weekly, or custom pickup slots for large commercial kitchens, cloud kitchen groups, and hotels based on volume requirements.
            </p>
          </div>
          <Link to="/contact" className="w-full md:w-auto shrink-0">
            <Button variant="primary" size="md" className="w-full md:w-auto flex items-center justify-center gap-2">
              <Calendar size={16} />
              Book Free Call
            </Button>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Services;
