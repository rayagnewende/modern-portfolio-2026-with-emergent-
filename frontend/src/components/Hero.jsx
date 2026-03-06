import React from 'react';
import { ArrowRight, Download, Code, Server } from 'lucide-react';
import { Button } from './ui/button';
import { personalInfo } from '../mock';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDownloadCV = () => {
    alert('Le téléchargement du CV sera disponible prochainement.');
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-[#F8FAFC] pt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-white rounded-full border border-[#3B82F6]/20 mb-8 shadow-sm">
            <span className="text-sm font-medium text-[#3B82F6]">Disponible pour de nouvelles opportunités</span>
          </div>

          {/* Main heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0F172A] mb-6 leading-tight">
            {personalInfo.name}
          </h1>

          {/* Title */}
          <div className="flex items-center justify-center gap-3 mb-8 flex-wrap">
            <div className="flex items-center gap-2 text-[#334155]">
              <Code className="w-5 h-5 text-[#3B82F6]" />
              <span className="text-lg font-medium">Java / Spring Boot</span>
            </div>
            <span className="text-[#334155]">•</span>
            <div className="flex items-center gap-2 text-[#334155]">
              <Server className="w-5 h-5 text-[#3B82F6]" />
              <span className="text-lg font-medium">React / Cloud</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-lg sm:text-xl text-[#334155] mb-12 max-w-3xl mx-auto leading-relaxed">
            {personalInfo.tagline}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              onClick={() => scrollToSection('#projects')}
              className="bg-[#3B82F6] hover:bg-[#2563EB] text-white px-8 py-6 text-base font-medium w-full sm:w-auto group"
            >
              Voir mes projets
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              onClick={() => scrollToSection('#services')}
              variant="outline"
              className="border-[#334155] text-[#334155] hover:bg-[#334155] hover:text-white px-8 py-6 text-base font-medium w-full sm:w-auto"
            >
              Découvrir mes services
            </Button>
            <Button
              onClick={handleDownloadCV}
              variant="outline"
              className="border-[#3B82F6] text-[#3B82F6] hover:bg-[#3B82F6] hover:text-white px-8 py-6 text-base font-medium w-full sm:w-auto"
            >
              <Download className="mr-2 w-5 h-5" />
              Télécharger mon CV
            </Button>
          </div>

          {/* Decorative elements */}
          <div className="mt-20 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-[#0F172A] mb-2">5+</div>
              <div className="text-sm text-[#334155]">Années d'expérience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[#0F172A] mb-2">20+</div>
              <div className="text-sm text-[#334155]">Projets réalisés</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[#0F172A] mb-2">15+</div>
              <div className="text-sm text-[#334155]">Développeurs mentorés</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;