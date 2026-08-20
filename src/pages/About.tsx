import React from 'react';
import { Link } from 'react-router-dom';
import { Target, Eye, Calendar, ArrowRight } from 'lucide-react';
import Button from '../components/UI/Button';
import { Card, CardContent } from '../components/UI/Card';
import aboutImg from '../assets/about_filtration.png';

export const About: React.FC = () => {
  return (
    <div className="bg-bg-premium min-h-screen py-16 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="bg-navy-primary/5 border border-navy-primary/10 text-navy-primary text-xs font-heading font-extrabold tracking-widest uppercase px-3 py-1.5 rounded-full inline-block">
            About PVS Bio Oils
          </span>
          <h1 className="text-4xl font-heading font-extrabold tracking-tight text-navy-primary mt-4">
            Building a Cleaner UCO Supply Chain
          </h1>
          <div className="w-16 h-1 bg-gold-primary mx-auto mt-4 rounded" />
          <p className="text-text-slate mt-4 text-sm sm:text-base leading-relaxed">
            Connecting commercial food operators with the bio-energy ecosystem in East Godavari through transparent collection pathways.
          </p>
        </div>

        {/* Two-Column Intro Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mb-20">
          {/* Text block */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-navy-primary leading-tight">
              An FSSAI-Registered Aggregation & Pre-Filtration Enterprise
            </h2>
            <p className="text-text-slate text-sm sm:text-base leading-relaxed">
              Based in East Godavari, Andhra Pradesh, **PVS Bio Oils** bridges the gap between commercial kitchens and bio-energy producers. We work directly with restaurants, hotels, caterers, and commercial food facilities to collect used cooking oil (UCO) and convert it into a viable feedstock for biodiesel and energy generation.
            </p>
            <p className="text-text-slate text-sm sm:text-base leading-relaxed">
              Our core work consists of establishing compliant logistics routes, verifying quantities using calibrated digital scales, providing spot payouts, and bringing the collected oil back to our dispatch hub. There, we perform basic mechanical straining and dewatering to prepare high-quality raw materials for downstream refiners.
            </p>

            <blockquote className="border-l-4 border-gold-primary bg-navy-primary/5 p-4 rounded-r-xl">
              <p className="font-heading font-bold text-navy-primary text-sm leading-relaxed">
                "From Kitchen Waste to Renewable Energy Feedstock. We make UCO aggregation transparent, simple, and clean."
              </p>
            </blockquote>
          </div>

          {/* Visual block */}
          <div className="lg:col-span-5 relative flex">
            <div className="absolute -inset-2 bg-gold-primary/10 rounded-2xl filter blur-lg z-0" />
            <img
              src={aboutImg}
              alt="Industrial oil filtration equipment stainless"
              className="relative rounded-2xl border border-border-soft shadow-xl z-10 w-full h-full object-cover object-center min-h-[320px]"
            />
          </div>
        </div>

        {/* Mission and Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {/* Mission Card */}
          <Card className="flex flex-col h-full border border-border-soft bg-white">
            <CardContent className="p-8 pt-8 flex-1 flex flex-col">
              <div className="w-12 h-12 rounded-xl bg-gold-primary/10 flex items-center justify-center text-gold-primary mb-6">
                <Target size={24} />
              </div>
              <h3 className="font-heading font-bold text-xl text-navy-primary mb-3">Our Mission</h3>
              <p className="text-text-slate text-sm leading-relaxed flex-1">
                To simplify used cooking oil management for commercial kitchens by offering reliable collection, transparent pricing, and digital tracing. By processing oil through mechanical straining and dewatering, we guarantee high-grade feedstocks for India's growing bio-energy network.
              </p>
            </CardContent>
          </Card>

          {/* Vision Card */}
          <Card className="flex flex-col h-full border border-border-soft bg-white">
            <CardContent className="p-8 pt-8 flex-1 flex flex-col">
              <div className="w-12 h-12 rounded-xl bg-gold-primary/10 flex items-center justify-center text-gold-primary mb-6">
                <Eye size={24} />
              </div>
              <h3 className="font-heading font-bold text-xl text-navy-primary mb-3">Our Vision</h3>
              <p className="text-text-slate text-sm leading-relaxed flex-1">
                To become the most trusted aggregation partner in Andhra Pradesh, recognized for integrity, ecological stewardship, and strict compliance with national health regulations and RUCO standards.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Core Values / Operational Process */}
        <div className="bg-navy-primary text-white rounded-2xl p-8 sm:p-12 border border-white/5 relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="font-heading font-bold text-2xl text-center mb-10 text-white">Our Operational Flow</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { step: '01', title: 'Compliant Aggregation', desc: 'Sourcing strictly from registered commercial vendors, verifying logs, and supporting the FSSAI compliance pathway.' },
                { step: '02', title: 'Mechanical Straining', desc: 'Removing food crumbs and solid organic material from the oil through specialized mechanical filter screens.' },
                { step: '03', title: 'Feedstock Supply', desc: 'Supplying clarified, low-moisture UCO to biorefineries to produce cleaner-burning biodiesel.' }
              ].map((val) => (
                <div key={val.step} className="flex flex-col space-y-3">
                  <span className="font-heading font-extrabold text-4xl text-gold-primary/30">
                    {val.step}
                  </span>
                  <h4 className="font-heading font-bold text-base text-white">
                    {val.title}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA banner */}
        <div className="mt-16 text-center">
          <Link to="/contact">
            <Button variant="primary" size="lg" className="inline-flex items-center gap-2">
              <Calendar size={18} />
              Schedule a Free UCO Pickup
              <ArrowRight size={18} />
            </Button>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default About;
