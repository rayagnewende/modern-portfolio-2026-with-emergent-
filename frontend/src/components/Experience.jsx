import React from 'react';
import { Card } from './ui/card';
import { Briefcase } from 'lucide-react';
import { experiences } from '../mock';

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-[#F8FAFC]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] mb-4">
              Expériences Professionnelles
            </h2>
            <div className="w-20 h-1 bg-[#3B82F6] mx-auto mb-6"></div>
            <p className="text-lg text-[#334155] max-w-2xl mx-auto">
              Mon parcours professionnel en développement logiciel
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-[#E2E8F0]"></div>

            {/* Experience items */}
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div key={exp.id} className="relative pl-20">
                  {/* Timeline dot */}
                  <div className="absolute left-6 top-6 w-5 h-5 bg-[#3B82F6] rounded-full border-4 border-white shadow-md"></div>

                  <Card className="p-6 border-[#E2E8F0] hover:border-[#3B82F6] transition-all hover:shadow-lg">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 bg-[#3B82F6]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Briefcase className="w-6 h-6 text-[#3B82F6]" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-[#0F172A] mb-1">
                          {exp.title}
                        </h3>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-[#334155] mb-3">
                          <span className="font-medium">{exp.company}</span>
                          <span className="hidden sm:inline text-[#E2E8F0]">•</span>
                          <span className="text-sm text-[#3B82F6] font-medium">{exp.period}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-[#334155] mb-4 leading-relaxed">
                      {exp.description}
                    </p>

                    <div className="space-y-2">
                      {exp.achievements.map((achievement, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#3B82F6] rounded-full mt-2 flex-shrink-0"></div>
                          <p className="text-sm text-[#334155]">{achievement}</p>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;