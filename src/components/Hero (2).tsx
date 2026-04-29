import React from 'react';
import { ShieldCheck, Clock, Award } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative overflow-hidden pt-16 pb-24 lg:pt-24 lg:pb-32 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 font-bold text-sm mb-6 uppercase tracking-wider">
              <ShieldCheck size={16} />
              Licensed & Insured Master Plumbers
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-8">
              Premium Plumbing Services in <span className="text-blue-600">Houston.</span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed">
              With over 30 years of expertise, Texas Master Plumber provides top-tier residential and commercial plumbing solutions. We get it right, fast, and on time.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-12">
              <a href="tel:8327369561" className="bg-slate-900 text-white font-bold py-5 px-10 rounded-full hover:bg-slate-800 transition-all transform hover:-translate-y-1 shadow-2xl">
                Schedule Service
              </a>
              <a href="/about.html" className="bg-white text-slate-900 font-bold py-5 px-10 rounded-full border border-slate-200 hover:border-blue-600 hover:text-blue-600 transition-all transform hover:-translate-y-1">
                About Our Team
              </a>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-slate-100">
              <div>
                <div className="text-3xl font-black text-slate-900 mb-1">30+</div>
                <div className="text-sm text-slate-500 font-medium">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-black text-slate-900 mb-1">24/7</div>
                <div className="text-sm text-slate-500 font-medium">Support Ready</div>
              </div>
              <div>
                <div className="text-3xl font-black text-slate-900 mb-1">100%</div>
                <div className="text-sm text-slate-500 font-medium">Loyalty Guarantee</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute -top-12 -left-12 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
            <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-slate-400/10 rounded-full blur-3xl -z-10 animate-pulse delay-700"></div>
            <img 
              src="/images/plumbing-service.jpg" 
              alt="Professional Plumbing Service" 
              className="rounded-[40px] shadow-2xl shadow-blue-900/10 rotate-2 hover:rotate-0 transition-transform duration-700 w-full object-cover"
              onError={(e) => {
                e.currentTarget.src = "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=800";
              }}
            />
            
            <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 animate-bounce-slow">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white italic font-bold">
                  TMP
                </div>
                <div>
                  <div className="font-bold text-slate-900 italic">Loyalty Guarantee</div>
                  <div className="text-sm text-slate-500 italic">On-time Every Time</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
