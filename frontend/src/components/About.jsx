import React from 'react';
import { Award, Code2, Users, Zap } from 'lucide-react';
import { Card } from './ui/card';
import { aboutText } from '../mock';

const About = () => {
  const highlights = [
    {
      icon: Code2,
      title: "Clean Code",
      description: "Code propre et maintenable"
    },
    {
      icon: Zap,
      title: "Architecture Scalable",
      description: "Solutions évolutives"
    },
    {
      icon: Award,
      title: "Microservices",
      description: "Architectures modernes"
    },
    {
      icon: Users,
      title: "Méthodologies Agile",
      description: "Développement itératif"
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] mb-4">
              À propos de moi
            </h2>
            <div className="w-20 h-1 bg-[#3B82F6] mx-auto"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Column - Text Content */}
            <div className="space-y-6">
              <p className="text-lg text-[#334155] leading-relaxed">
                {aboutText.intro}
              </p>
              <p className="text-lg text-[#334155] leading-relaxed">
                {aboutText.expertise}
              </p>
              <p className="text-lg text-[#334155] leading-relaxed">
                {aboutText.mentoring}
              </p>

              {/* Key Points */}
              <div className="pt-6 space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#3B82F6] rounded-full mt-2"></div>
                  <p className="text-[#334155]">Double diplôme d'ingénieur MIAGE</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#3B82F6] rounded-full mt-2"></div>
                  <p className="text-[#334155]">Expérience en développement backend Java et Spring Boot</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#3B82F6] rounded-full mt-2"></div>
                  <p className="text-[#334155]">Expertise en React et frameworks frontend modernes</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#3B82F6] rounded-full mt-2"></div>
                  <p className="text-[#334155]">Déploiement sur AWS et expertise DevOps</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#3B82F6] rounded-full mt-2"></div>
                  <p className="text-[#334155]">Expérience en mentorat et encadrement technique</p>
                </div>
              </div>
            </div>

            {/* Right Column - Highlights */}
            <div className="grid grid-cols-2 gap-6">
              {highlights.map((highlight, index) => {
                const Icon = highlight.icon;
                return (
                  <Card
                    key={index}
                    className="p-6 border-[#E2E8F0] hover:border-[#3B82F6] transition-all hover:shadow-lg"
                  >
                    <div className="w-12 h-12 bg-[#3B82F6]/10 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-[#3B82F6]" />
                    </div>
                    <h3 className="text-base font-semibold text-[#0F172A] mb-2">
                      {highlight.title}
                    </h3>
                    <p className="text-sm text-[#334155]">
                      {highlight.description}
                    </p>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;