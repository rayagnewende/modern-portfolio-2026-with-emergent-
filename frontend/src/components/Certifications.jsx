import React from 'react';
import { Card } from './ui/card';
import { Award } from 'lucide-react';
import { certifications } from '../mock';

const Certifications = () => {
  return (
    <section id="certifications" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] mb-4">
              Certifications
            </h2>
            <div className="w-20 h-1 bg-[#3B82F6] mx-auto mb-6"></div>
            <p className="text-lg text-[#334155] max-w-2xl mx-auto">
              Formations et certifications professionnelles
            </p>
          </div>

          {/* Certifications Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {certifications.map((cert) => (
              <Card
                key={cert.id}
                className="p-6 border-[#E2E8F0] hover:border-[#3B82F6] transition-all hover:shadow-lg text-center group"
              >
                <div className="w-16 h-16 bg-[#3B82F6]/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-[#3B82F6] transition-colors">
                  <Award className="w-8 h-8 text-[#3B82F6] group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-base font-bold text-[#0F172A] mb-2">
                  {cert.title}
                </h3>
                <p className="text-sm text-[#334155] mb-1">{cert.issuer}</p>
                <p className="text-sm font-medium text-[#3B82F6]">{cert.year}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;