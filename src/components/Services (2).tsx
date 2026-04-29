import React from 'react';
import { Droplet, Wrench, Thermometer, Waves, Zap, ShieldCheck } from 'lucide-react';

const services = [
  {
    title: "Water Leak Repair",
    description: "Expert leak detection and repair for your peace of mind.",
    icon: <Droplet className="text-blue-600" size={32} />,
    link: "/services/water-leak-repair.html",
    bg: "bg-blue-50"
  },
  {
    title: "Water Heaters",
    description: "Standard and tankless water heater installation and repair.",
    icon: <Thermometer className="text-orange-600" size={32} />,
    link: "/services/water-heaters.html",
    bg: "bg-orange-50"
  },
  {
    title: "Drain Cleaning",
    description: "Professional drain cleaning to keep your pipes flowing freely.",
    icon: <Waves className="text-teal-600" size={32} />,
    link: "/services/drains.html",
    bg: "bg-teal-50"
  },
  {
    title: "Gas Line Service",
    description: "Safe and certified gas line repairs and installations.",
    icon: <Zap className="text-amber-600" size={32} />,
    link: "/services/gas-lines.html",
    bg: "bg-amber-50"
  },
  {
    title: "Toilet & Sinks",
    description: "Reliable repairs for your daily plumbing fixtures.",
    icon: <Wrench className="text-indigo-600" size={32} />,
    link: "/services/toilets.html",
    bg: "bg-indigo-50"
  },
  {
    title: "Sewer Repair",
    description: "Advanced sewer replacement and repair solutions.",
    icon: <ShieldCheck className="text-purple-600" size={32} />,
    link: "/services/sewer-replacement.html",
    bg: "bg-purple-50"
  }
];

export const Services = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-6">Our Expert Plumbing Services</h2>
          <p className="text-lg text-slate-600">
            From emergency repairs to precision installations, we handle every plumbing puzzle with 30 years of master-level expertise.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <a 
              key={index} 
              href={service.link}
              className="group p-10 rounded-[32px] bg-slate-50 hover:bg-white hover:shadow-2xl hover:shadow-blue-900/5 border border-transparent hover:border-blue-100 transition-all duration-500"
            >
              <div className={`w-20 h-20 ${service.bg} rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
              <p className="text-slate-600 mb-8 leading-relaxed">
                {service.description}
              </p>
              <div className="flex items-center text-blue-600 font-bold gap-2">
                Learn More 
                <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
