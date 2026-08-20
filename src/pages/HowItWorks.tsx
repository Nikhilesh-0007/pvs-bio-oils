import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Truck, Scale, Coins, ShieldCheck, ArrowRight, ArrowDown } from 'lucide-react';
import Button from '../components/UI/Button';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Schedule',
      icon: <Calendar size={22} />,
      desc: 'Submit a pickup request online or call us. We align on a time slot that matches your kitchen\'s low-activity hours.',
      stage: 'Kitchen',
    },
    {
      num: '02',
      title: 'Collect',
      icon: <Truck size={22} />,
      desc: 'Our logistics vehicle arrives on site. We retrieve your accumulated used cooking oil safely using neat transfer drums.',
      stage: 'Collection',
    },
    {
      num: '03',
      title: 'Weigh',
      icon: <Scale size={22} />,
      desc: 'We weigh your UCO container on-site using calibrated digital scales, confirming the exact weight in front of your staff.',
      stage: 'Weighing',
    },
    {
      num: '04',
      title: 'Pay',
      icon: <Coins size={22} />,
      desc: 'Receive immediate spot payout based on the recorded weight. We issue transparent electronic receipts and logs.',
      stage: 'Processing',
    },
    {
      num: '05',
      title: 'Pre-Filter & Supply',
      icon: <ShieldCheck size={22} />,
      desc: 'The oil is mechanically strained and dewatered at our hub, then supplied as clean feedstock to biodiesel refineries.',
      stage: 'Bio-Energy',
    },
  ];

  // Container motion variant
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.25,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 80, damping: 15 } },
  };

  return (
    <div className="bg-bg-premium min-h-screen py-16 font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="bg-navy-primary/5 border border-navy-primary/10 text-navy-primary text-xs font-heading font-extrabold tracking-widest uppercase px-3 py-1.5 rounded-full inline-block">
            Our Operations
          </span>
          <h1 className="text-4xl font-heading font-extrabold tracking-tight text-navy-primary mt-4">
            How It Works
          </h1>
          <div className="w-16 h-1 bg-gold-primary mx-auto mt-4 rounded" />
          <p className="text-text-slate mt-4 text-sm sm:text-base leading-relaxed">
            From your kitchen fryer directly into clean fuel refining. We make the entire cycle transparent and compliant.
          </p>
        </div>

        {/* Operational Flow Summary Badge */}
        <div className="max-w-4xl mx-auto bg-white border border-border-soft rounded-2xl p-4 mb-16 text-center shadow-sm">
          <span className="text-xs font-heading font-bold text-navy-primary uppercase tracking-widest block mb-2">
            Operations Lifecycle
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs font-semibold text-text-slate">
            <span className="bg-navy-primary/5 text-navy-primary px-3 py-1.5 rounded-lg border border-navy-primary/10">Kitchen</span>
            <span className="text-gold-primary font-bold">&rarr;</span>
            <span className="bg-navy-primary/5 text-navy-primary px-3 py-1.5 rounded-lg border border-navy-primary/10">Collection</span>
            <span className="text-gold-primary font-bold">&rarr;</span>
            <span className="bg-navy-primary/5 text-navy-primary px-3 py-1.5 rounded-lg border border-navy-primary/10">Weighing</span>
            <span className="text-gold-primary font-bold">&rarr;</span>
            <span className="bg-navy-primary/5 text-navy-primary px-3 py-1.5 rounded-lg border border-navy-primary/10">Processing</span>
            <span className="text-gold-primary font-bold">&rarr;</span>
            <span className="bg-navy-primary/5 text-navy-primary px-3 py-1.5 rounded-lg border border-navy-primary/10">Bio-Energy</span>
          </div>
        </div>

        {/* Horizontal Timeline (Desktop) & Vertical Timeline (Mobile) */}
        <div className="relative my-20">
          {/* Timeline Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-[40px] left-12 right-12 h-1 bg-border-soft z-0">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
              className="h-full bg-gradient-to-r from-gold-primary to-gold-bright"
            />
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-4 relative z-10"
          >
            {steps.map((step, idx) => (
              <motion.div
                key={step.num}
                variants={itemVariants}
                className="flex flex-col items-center text-center px-4 relative group"
              >
                {/* Step Icon */}
                <div className="w-20 h-20 rounded-full bg-white border-2 border-border-soft flex items-center justify-center text-navy-primary group-hover:border-gold-primary group-hover:text-gold-primary group-hover:scale-105 transition-all duration-300 shadow-sm relative">
                  {step.icon}
                  
                  {/* Step counter badge */}
                  <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-gold-primary text-navy-primary font-heading font-extrabold text-xs flex items-center justify-center border border-white">
                    {step.num}
                  </span>
                </div>

                {/* Content */}
                <h3 className="font-heading font-bold text-lg text-navy-primary mt-6 mb-2">
                  {step.title}
                </h3>
                
                <span className="text-[10px] uppercase font-bold text-gold-primary bg-gold-primary/5 px-2 py-0.5 rounded border border-gold-primary/10 mb-3">
                  {step.stage}
                </span>

                <p className="text-xs text-text-slate leading-relaxed max-w-[240px]">
                  {step.desc}
                </p>

                {/* Arrow down for mobile connector */}
                {idx < steps.length - 1 && (
                  <div className="lg:hidden mt-6 text-gold-primary animate-bounce">
                    <ArrowDown size={20} />
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* CTA section */}
        <div className="mt-20 text-center">
          <Link to="/contact">
            <Button variant="primary" size="lg" className="inline-flex items-center gap-2">
              <span>Ready? Schedule a Pickup</span>
              <ArrowRight size={18} />
            </Button>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default HowItWorks;
