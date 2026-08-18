import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, FileText, ClipboardList, Info, CheckCircle } from 'lucide-react';
import Button from '../components/UI/Button';
import { Card, CardHeader, CardTitle, CardDescription } from '../components/UI/Card';

export const Compliance: React.FC = () => {
  return (
    <div className="bg-bg-premium min-h-screen py-16 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="bg-navy-primary/5 border border-navy-primary/10 text-navy-primary text-xs font-heading font-extrabold tracking-widest uppercase px-3 py-1.5 rounded-full inline-block">
            Regulatory Framework
          </span>
          <h1 className="text-4xl font-heading font-extrabold tracking-tight text-navy-primary mt-4">
            Supporting Responsible UCO Management
          </h1>
          <div className="w-16 h-1 bg-gold-primary mx-auto mt-4 rounded" />
          <p className="text-text-slate mt-4 text-sm sm:text-base leading-relaxed">
            Helping commercial food operators implement stable, traceable used cooking oil disposal pathways.
          </p>
        </div>

        {/* Introduction Section */}
        <div className="max-w-4xl mx-auto bg-white border border-border-soft rounded-2xl p-8 sm:p-12 mb-16 shadow-sm">
          <div className="flex items-start gap-4 mb-6">
            <div className="p-3 bg-gold-primary/10 rounded-xl text-gold-primary shrink-0 mt-1">
              <Info size={24} />
            </div>
            <div>
              <h2 className="font-heading font-extrabold text-xl text-navy-primary">
                Food Safety and Traceability Mandate
              </h2>
              <p className="text-text-slate text-sm sm:text-base leading-relaxed mt-2">
                Commercial food businesses in India have a strict responsibility to manage used cooking oil (UCO) appropriately. To prevent the unsafe reentry of degraded oil into the human food chain and reduce environmental damage, regulations discourage repeated frying and promote structured disposal.
              </p>
              <p className="text-text-slate text-sm sm:text-base leading-relaxed mt-2">
                PVS Bio Oils is an FSSAI-registered aggregator. We help restaurants, hotels, and caterers establish a structured collection pathway that conforms to FSSAI standards and supports the national goals of the RUCO (Repurpose Used Cooking Oil) ecosystem.
              </p>
            </div>
          </div>

          <div className="border-t border-border-soft/60 pt-6 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="text-emerald-500 shrink-0" size={16} />
              <span className="text-xs font-heading font-bold text-navy-primary uppercase tracking-wide">
                FSSAI Aggregation Registration Aligned
              </span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="text-emerald-500 shrink-0" size={16} />
              <span className="text-xs font-heading font-bold text-navy-primary uppercase tracking-wide">
                RUCO Traceability Compliance
              </span>
            </div>
          </div>
        </div>

        {/* 3 Pillars Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 max-w-5xl mx-auto">
          {/* Pillar 1 */}
          <Card className="flex flex-col h-full bg-white border border-border-soft">
            <CardHeader>
              <div className="w-10 h-10 rounded-xl bg-navy-primary/5 text-gold-primary flex items-center justify-center mb-4">
                <ShieldCheck size={22} />
              </div>
              <CardTitle className="text-base font-bold">
                Responsible Collection
              </CardTitle>
              <CardDescription className="text-xs text-text-slate leading-relaxed pt-2">
                Establish structured aggregation routes that divert food oil from sewers or unauthorized recycling loops, protecting municipal infrastructure.
              </CardDescription>
            </CardHeader>
          </Card>

          {/* Pillar 2 */}
          <Card className="flex flex-col h-full bg-white border border-border-soft">
            <CardHeader>
              <div className="w-10 h-10 rounded-xl bg-navy-primary/5 text-gold-primary flex items-center justify-center mb-4">
                <FileText size={22} />
              </div>
              <CardTitle className="text-base font-bold">
                Transparent Records
              </CardTitle>
              <CardDescription className="text-xs text-text-slate leading-relaxed pt-2">
                Maintain clear collection receipts, digital weighing records, and disposal logs showing physical traces of collection for verification during regulatory audits.
              </CardDescription>
            </CardHeader>
          </Card>

          {/* Pillar 3 */}
          <Card className="flex flex-col h-full bg-white border border-border-soft">
            <CardHeader>
              <div className="w-10 h-10 rounded-xl bg-navy-primary/5 text-gold-primary flex items-center justify-center mb-4">
                <ClipboardList size={22} />
              </div>
              <CardTitle className="text-base font-bold">
                Responsible Downstream Use
              </CardTitle>
              <CardDescription className="text-xs text-text-slate leading-relaxed pt-2">
                We guarantee that 100% of the UCO collected from your establishment is processed and funneled strictly as industrial feedstock for biodiesel manufacturing.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Summary Statement Block */}
        <div className="bg-navy-primary text-white border border-white/5 rounded-2xl p-8 max-w-4xl mx-auto shadow-xl text-center">
          <h3 className="font-heading font-bold text-lg text-white mb-3">
            Maintain Your Disposal Audit Trail
          </h3>
          <p className="text-xs text-slate-400 max-w-2xl mx-auto leading-relaxed mb-6">
            PVS Bio Oils provides digital receipt records for every liter of oil collected. This ensures your kitchen remains audit-ready and demonstrates compliance with local environmental guidelines.
          </p>
          <Link to="/contact">
            <Button variant="primary" size="md">
              Talk to Us About UCO Compliance
            </Button>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Compliance;
