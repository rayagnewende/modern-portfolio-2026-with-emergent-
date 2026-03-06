import React from 'react';
import { Card } from './ui/card';
import { Code, Database, Smartphone, Cloud, Layers } from 'lucide-react';
import { services } from '../mock';

const Services = () => {
  const iconMap = [
    Code,
    Database,
    Smartphone,
    Cloud,
    Layers
  ];

  return (
    <section id="services" className="py-20 bg-[#F8FAFC]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] mb-4">
              Mes Services
            </h2>
            <div className="w-20 h-1 bg-[#3B82F6] mx-auto mb-6"></div>
            <p className="text-lg text-[#334155] max-w-2xl mx-auto">
              Services de développement et de conseil pour accompagner vos projets digitaux
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = iconMap[index];
              return (
                <Card
                  key={service.id}
                  className="p-8 border-[#E2E8F0] hover:border-[#3B82F6] transition-all hover:shadow-xl group"
                >
                  <div className="w-14 h-14 bg-[#3B82F6]/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#3B82F6] transition-colors">
                    <Icon className="w-7 h-7 text-[#3B82F6] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0F172A] mb-4">
                    {service.title}
                  </h3>
                  <p className="text-[#334155] mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {service.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-[#3B82F6]/10 text-[#3B82F6] text-xs font-medium rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;