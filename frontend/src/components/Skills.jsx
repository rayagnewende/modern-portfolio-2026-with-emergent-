import React from 'react';
import { Card } from './ui/card';
import { skills } from '../mock';

const Skills = () => {
  const skillCategories = [
    {
      title: "Backend",
      skills: skills.backend,
      color: "bg-blue-500"
    },
    {
      title: "Frontend",
      skills: skills.frontend,
      color: "bg-cyan-500"
    },
    {
      title: "Mobile",
      skills: skills.mobile,
      color: "bg-purple-500"
    },
    {
      title: "Cloud & DevOps",
      skills: skills.cloudDevOps,
      color: "bg-orange-500"
    },
    {
      title: "Bases de données",
      skills: skills.databases,
      color: "bg-green-500"
    },
    {
      title: "Architecture",
      skills: skills.architecture,
      color: "bg-pink-500"
    }
  ];

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] mb-4">
              Compétences Techniques
            </h2>
            <div className="w-20 h-1 bg-[#3B82F6] mx-auto mb-6"></div>
            <p className="text-lg text-[#334155] max-w-2xl mx-auto">
              Technologies et outils que je maîtrise pour réaliser vos projets
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <Card
                key={index}
                className="p-6 border-[#E2E8F0] hover:border-[#3B82F6] transition-all hover:shadow-lg"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-1 h-8 ${category.color} rounded-full`}></div>
                  <h3 className="text-lg font-bold text-[#0F172A]">
                    {category.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-2 bg-[#F8FAFC] text-[#334155] text-sm font-medium rounded-lg border border-[#E2E8F0] hover:border-[#3B82F6] hover:text-[#3B82F6] transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;