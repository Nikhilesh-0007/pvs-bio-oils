import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Truck, 
  Scale, 
  Coins, 
  RefreshCw, 
  ArrowRight, 
  ShieldCheck, 
  Trash2, 
  Leaf, 
  ArrowUpRight 
} from 'lucide-react';
import Button from '../components/UI/Button';

// Asset Imports
import heroImg from '../assets/hero_kitchen.png';
import bioenergyImg from '../assets/bioenergy_plant.png';

export const Home: React.FC = () => {
  // Animation presets
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* 1. Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-white text-text-charcoal overflow-hidden py-20">
        
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImg}
            alt="Commercial kitchen stainless steel oil collection drums"
            className="w-full h-full object-cover object-center opacity-95 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
        </div>

        {/* Floating Oil Droplets Animation (Subtle) */}
        <div className="absolute inset-0 z-10 pointer-events-none opacity-25">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute bg-gold-primary rounded-full filter blur-[1px]"
              style={{
                width: Math.random() * 12 + 6,
                height: Math.random() * 12 + 6,
                left: `${Math.random() * 80 + 10}%`,
                top: `${Math.random() * 80 + 10}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: Math.random() * 4 + 4,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.5,
              }}
            />
          ))}
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
          <div className="max-w-3xl">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="flex flex-col space-y-6"
            >
              <motion.div variants={fadeInUp}>
                <span className="bg-gold-primary/10 border border-gold-primary/20 text-gold-primary text-xs font-heading font-extrabold tracking-widest uppercase px-3 py-1.5 rounded-full inline-block">
                  FSSAI Registered UCO Aggregator
                </span>
              </motion.div>

              <motion.h1 
                variants={fadeInUp}
                className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold tracking-tight leading-tight text-navy-primary"
              >
                Turn Used Cooking Oil Into a <span className="text-gold-primary">Responsible Resource</span>
              </motion.h1>

              <motion.p 
                variants={fadeInUp}
                className="text-lg sm:text-xl text-text-slate font-sans leading-relaxed"
              >
                PVS Bio Oils collects used cooking oil from commercial kitchens, provides transparent weighing and spot payouts, and prepares clean UCO feedstock for the bio-energy industry.
              </motion.p>

              <motion.div 
                variants={fadeInUp}
                className="flex flex-col sm:flex-row gap-4 pt-4"
              >
                <Link to="/contact">
                  <Button variant="primary" size="lg" className="w-full sm:w-auto justify-center">
                    Schedule a Free Pickup
                  </Button>
                </Link>
                <Link to="/services">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto justify-center">
                    Explore Our Services
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Trust Strip */}
      <section className="bg-navy-primary py-12 relative z-20 border-y border-white/5 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {/* Card 1 */}
            <motion.div variants={fadeInUp}>
              <div className="bg-navy-surface border border-white/5 rounded-2xl p-6 flex items-start gap-4 hover:border-gold-primary/30 transition-all duration-300 group hover:-translate-y-1">
                <div className="p-3 bg-gold-primary/10 rounded-xl text-gold-bright group-hover:bg-gold-primary/20 transition-all">
                  <Truck size={24} />
                </div>
                <div>
                  <h4 className="text-white font-heading font-bold text-base">Free Commercial Pickup</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">No-cost logistics from restaurants & kitchens.</p>
                </div>
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div variants={fadeInUp}>
              <div className="bg-navy-surface border border-white/5 rounded-2xl p-6 flex items-start gap-4 hover:border-gold-primary/30 transition-all duration-300 group hover:-translate-y-1">
                <div className="p-3 bg-gold-primary/10 rounded-xl text-gold-bright group-hover:bg-gold-primary/20 transition-all">
                  <Scale size={24} />
                </div>
                <div>
                  <h4 className="text-white font-heading font-bold text-base">Transparent Weighing</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">Accurate digital scale calculations on-site.</p>
                </div>
              </div>
            </motion.div>

            {/* Card 3 */}
            <motion.div variants={fadeInUp}>
              <div className="bg-navy-surface border border-white/5 rounded-2xl p-6 flex items-start gap-4 hover:border-gold-primary/30 transition-all duration-300 group hover:-translate-y-1">
                <div className="p-3 bg-gold-primary/10 rounded-xl text-gold-bright group-hover:bg-gold-primary/20 transition-all">
                  <Coins size={24} />
                </div>
                <div>
                  <h4 className="text-white font-heading font-bold text-base">Spot Payouts</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">Immediate payouts on successful collection.</p>
                </div>
              </div>
            </motion.div>

            {/* Card 4 */}
            <motion.div variants={fadeInUp}>
              <div className="bg-navy-surface border border-white/5 rounded-2xl p-6 flex items-start gap-4 hover:border-gold-primary/30 transition-all duration-300 group hover:-translate-y-1">
                <div className="p-3 bg-gold-primary/10 rounded-xl text-gold-bright group-hover:bg-gold-primary/20 transition-all">
                  <RefreshCw size={24} />
                </div>
                <div>
                  <h4 className="text-white font-heading font-bold text-base">Responsible Recycling</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">100% of UCO processed into bio-energy feedstock.</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 3. About Preview Section */}
      <section className="py-24 bg-bg-premium text-text-charcoal font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="lg:col-span-7 flex flex-col space-y-6"
            >
              <span className="text-gold-primary font-heading font-extrabold text-xs uppercase tracking-widest">
                Our Mandate
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-navy-primary leading-tight">
                Building a Cleaner UCO Supply Chain
              </h2>
              <div className="w-16 h-1 bg-gold-primary rounded" />
              <p className="text-text-slate text-base leading-relaxed">
                PVS Bio Oils is an FSSAI-registered Used Cooking Oil aggregation and pre-filtration enterprise based in East Godavari, Andhra Pradesh. We connect commercial food businesses with the bio-energy ecosystem by collecting used cooking oil and preparing it for responsible downstream use.
              </p>
              <p className="text-text-slate text-base leading-relaxed">
                We work with restaurants, hotels, caterers, and commercial kitchens to simplify UCO disposal, improve traceability, and create value from waste cooking oil. Our operations include collection, transparent weighing, basic mechanical straining, and dewatering, followed by supply of cleaner UCO feedstock to bio-energy producers.
              </p>
              
              <div className="bg-white border border-border-soft p-4 rounded-xl flex items-center gap-3 shadow-sm max-w-lg mt-4">
                <div className="w-2 h-2 rounded-full bg-gold-primary shrink-0 animate-ping" />
                <span className="font-heading font-bold text-navy-primary text-sm">
                  From Kitchen Waste to Renewable Energy Feedstock.
                </span>
              </div>

              <div className="pt-4">
                <Link to="/about">
                  <Button variant="outline" className="flex items-center gap-2">
                    Learn More About Us
                    <ArrowRight size={16} />
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="lg:col-span-5 relative"
            >
              <div className="absolute -inset-4 bg-gold-light/20 rounded-2xl filter blur-xl z-0" />
              <div className="relative border border-border-soft/60 bg-white p-6 rounded-2xl shadow-xl z-10">
                <h4 className="font-heading font-bold text-navy-primary text-lg mb-4">Core Operational Pillars</h4>
                <div className="space-y-4">
                  {[
                    { title: 'FSSAI Registered Aggregator', desc: 'Operating with structured compliance alignment.' },
                    { title: 'Mechanical Pre-Filtration', desc: 'Straining and dewatering to meet raw material guidelines.' },
                    { title: 'East Godavari Logistical Network', desc: 'Serving the commercial kitchens across the region.' }
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-3 items-start border-b border-border-soft/55 pb-3 last:border-0 last:pb-0">
                      <div className="w-5 h-5 rounded-full bg-navy-primary/5 flex items-center justify-center text-gold-primary shrink-0 mt-0.5">
                        <ShieldCheck size={14} />
                      </div>
                      <div>
                        <h5 className="font-heading font-bold text-xs text-navy-primary uppercase tracking-wider">{item.title}</h5>
                        <p className="text-xs text-text-slate mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 4. Responsible UCO Disposal Section */}
      <section className="py-24 bg-navy-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none z-0">
          <img
            src={bioenergyImg}
            alt="Biodiesel bioenergy plant"
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-gold-light font-heading font-extrabold text-xs uppercase tracking-widest">
              Impact Strategy
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white mt-3">
              Don't Let Used Cooking Oil Become Waste
            </h2>
            <p className="text-slate-400 mt-4 text-sm sm:text-base leading-relaxed">
              Improperly discarded oil clogs commercial sewers, pollutes local water bodies, and leads to expensive plumbing failures. Responsible collection routes it directly into the bio-energy supply chain instead.
            </p>
          </div>

          {/* Visual Comparison Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto">
            
            {/* Improper Disposal (Red theme) */}
            <div className="lg:col-span-5 bg-navy-surface border border-red-500/20 rounded-2xl p-8 hover:border-red-500/40 transition-colors">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-red-500/10 rounded-xl text-red-400">
                  <Trash2 size={24} />
                </div>
                <h3 className="font-heading font-bold text-lg text-white">Improper Disposal</h3>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-2 text-xs">
                  <span className="text-slate-400">Disposal Pathway</span>
                  <span className="text-red-400 font-semibold">Drains / Standard Landfills</span>
                </div>
                <div className="flex items-center justify-between border-b border-white/5 pb-2 text-xs">
                  <span className="text-slate-400">Environmental Impact</span>
                  <span className="text-red-400 font-semibold">Clogged Sewers & Polluted Waters</span>
                </div>
                <div className="flex items-center justify-between pb-2 text-xs">
                  <span className="text-slate-400">Kitchen Cost</span>
                  <span className="text-red-400 font-semibold">Plumbing Repairs & Penalties</span>
                </div>
              </div>

              {/* Progress Flow */}
              <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between text-xs font-semibold text-slate-400 bg-navy-darkest/40 p-4 rounded-xl">
                <span>Used Oil</span>
                <span className="text-red-400">&rarr;</span>
                <span>Drain</span>
                <span className="text-red-400">&rarr;</span>
                <span className="text-red-400">Pollution</span>
              </div>
            </div>

            {/* Connecting Indicator */}
            <div className="flex lg:col-span-2 flex-col items-center justify-center text-slate-500 font-heading text-xs uppercase font-extrabold tracking-wider py-4 lg:py-0">
              <span>VS</span>
            </div>

            {/* Responsible Collection (Gold theme) */}
            <div className="lg:col-span-5 bg-navy-surface border border-gold-primary/20 rounded-2xl p-8 hover:border-gold-primary/40 transition-colors">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-gold-primary/10 rounded-xl text-gold-bright">
                  <Leaf size={24} />
                </div>
                <h3 className="font-heading font-bold text-lg text-white">Responsible Pathway</h3>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-2 text-xs">
                  <span className="text-slate-400">Disposal Pathway</span>
                  <span className="text-gold-light font-semibold">PVS Bio Oils Collection</span>
                </div>
                <div className="flex items-center justify-between border-b border-white/5 pb-2 text-xs">
                  <span className="text-slate-400">Environmental Impact</span>
                  <span className="text-gold-light font-semibold">Bio-Energy Feedstock Production</span>
                </div>
                <div className="flex items-center justify-between pb-2 text-xs">
                  <span className="text-slate-400">Kitchen Cost</span>
                  <span className="text-gold-light font-semibold">Zero Costs + Instant Spot Payouts</span>
                </div>
              </div>

              {/* Progress Flow */}
              <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between text-xs font-semibold text-slate-300 bg-gold-primary/10 p-4 rounded-xl border border-gold-primary/20">
                <span>PVS Collection</span>
                <span className="text-gold-bright">&rarr;</span>
                <span>Pre-Filtration</span>
                <span className="text-gold-bright">&rarr;</span>
                <span className="text-gold-bright">Bio-Energy</span>
              </div>
            </div>

          </div>

          <div className="mt-12 text-center">
            <Link to="/compliance">
              <Button variant="primary" size="md" className="inline-flex items-center gap-2">
                <span>Read About RUCO Compliance</span>
                <ArrowUpRight size={16} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Direct UCO CTA Banner (Full Width) */}
      <section className="bg-gold-primary py-16 text-navy-primary font-sans relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-3xl flex flex-col space-y-4">
              <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-navy-primary">
                Have Used Cooking Oil From Your Commercial Kitchen?
              </h2>
              <p className="text-sm font-semibold opacity-85 leading-relaxed">
                Let PVS Bio Oils handle your UCO collection responsibly. We serve Restaurants, Hotels, Caterers, Commercial Kitchens, and Cloud Kitchens across East Godavari.
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-bold uppercase tracking-wider opacity-90 pt-1">
                <span>Restaurants</span>
                <span>•</span>
                <span>Hotels</span>
                <span>•</span>
                <span>Caterers</span>
                <span>•</span>
                <span>Commercial Kitchens</span>
                <span>•</span>
                <span>Cloud Kitchens</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full lg:w-auto">
              <Link to="/contact" className="w-full sm:w-auto">
                <Button variant="navy" size="lg" className="w-full justify-center">
                  Schedule a Free Pickup
                </Button>
              </Link>
              <Link to="/contact" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full justify-center border-navy-primary text-navy-primary hover:bg-navy-primary hover:text-white">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
