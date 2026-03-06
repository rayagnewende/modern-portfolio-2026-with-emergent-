import React from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { ExternalLink, Github } from 'lucide-react';
import { projects } from '../mock';

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-[#F8FAFC]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] mb-4">
              Projets Réalisés
            </h2>
            <div className="w-20 h-1 bg-[#3B82F6] mx-auto mb-6"></div>
            <p className="text-lg text-[#334155] max-w-2xl mx-auto">
              Une sélection de mes réalisations techniques
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Card
                key={project.id}
                className="overflow-hidden border-[#E2E8F0] hover:border-[#3B82F6] transition-all hover:shadow-xl group"
              >
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden bg-[#0F172A]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 to-transparent"></div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#0F172A] mb-3">
                    {project.title}
                  </h3>
                  <p className="text-[#334155] mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-[#3B82F6]/10 text-[#3B82F6] text-xs font-medium rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <Button
                      onClick={() => window.open(project.github, '_blank')}
                      variant="outline"
                      size="sm"
                      className="flex-1 border-[#334155] text-[#334155] hover:bg-[#334155] hover:text-white"
                    >
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1 bg-[#3B82F6] hover:bg-[#2563EB] text-white"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Démo
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;