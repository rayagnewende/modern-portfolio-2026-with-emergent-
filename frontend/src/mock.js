// Mock data for portfolio

export const personalInfo = {
  name: "Rayagnéwendé Evariste KABORE",
  title: "Développeur Full Stack – Java / Spring Boot / React – Cloud & Microservices",
  tagline: "Développeur Full Stack spécialisé dans le développement backend avec Java et Spring Boot, le développement frontend moderne avec React, et la création d'applications cloud scalables.",
  location: "France – Région Parisienne",
  email: "contact@evaristekabore.fr",
  github: "https://github.com/evaristekabore",
  linkedin: "https://linkedin.com/in/evariste-kabore"
};

export const services = [
  {
    id: 1,
    title: "Développement Web Full Stack",
    description: "Conception et développement d'applications web modernes et scalables.",
    technologies: ["Java", "Spring Boot", "React", "Angular", "TypeScript", "API REST"]
  },
  {
    id: 2,
    title: "Développement Backend & API",
    description: "Conception et développement d'API sécurisées et de systèmes backend robustes.",
    technologies: ["Spring Boot", "Microservices", "Spring Security", "JWT", "API REST"]
  },
  {
    id: 3,
    title: "Développement d'Applications Mobiles",
    description: "Création d'applications mobiles multiplateformes.",
    technologies: ["React Native", "Expo", "Intégration d'API"]
  },
  {
    id: 4,
    title: "Cloud & DevOps",
    description: "Déploiement d'applications et mise en place de pipelines CI/CD.",
    technologies: ["AWS", "Docker", "GitHub Actions", "CI/CD"]
  },
  {
    id: 5,
    title: "Architecture Logicielle & Conseil Technique",
    description: "Accompagnement des entreprises dans la conception d'architectures logicielles modernes.",
    technologies: ["Architecture microservices", "Clean architecture", "Conception d'API", "Modélisation BDD"]
  }
];

export const skills = {
  backend: ["Java", "Spring Boot", "Spring Security", "Hibernate / JPA", "API REST", "Microservices"],
  frontend: ["React", "Angular", "TypeScript", "Redux", "TailwindCSS"],
  mobile: ["React Native"],
  cloudDevOps: ["Docker", "AWS", "CI/CD", "GitHub Actions"],
  databases: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
  architecture: ["Microservices", "Architecture N-tiers", "Conception d'API", "Clean architecture"]
};

export const projects = [
  {
    id: 1,
    title: "Plateforme E-commerce",
    description: "Application e-commerce full stack avec backend sécurisé et frontend moderne. Architecture microservices avec gestion des paiements, gestion de stock et système d'authentification avancé.",
    technologies: ["Spring Boot", "React", "PostgreSQL", "Docker", "Stripe API"],
    github: "https://github.com/evaristekabore/ecommerce-platform",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop"
  },
  {
    id: 2,
    title: "API de gestion de compétition sportive",
    description: "API REST conçue avec une architecture HATEOAS et documentée avec Swagger. Gestion complète des compétitions, des équipes, des joueurs et des résultats en temps réel.",
    technologies: ["Java", "Spring Boot", "REST", "Swagger", "PostgreSQL"],
    github: "https://github.com/evaristekabore/sports-api",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=600&fit=crop"
  },
  {
    id: 3,
    title: "Application mobile",
    description: "Application mobile multiplateforme pour la gestion de tâches et la collaboration d'équipe. Interface intuitive avec synchronisation cloud et notifications push.",
    technologies: ["React Native", "Expo", "Firebase", "Redux"],
    github: "https://github.com/evaristekabore/mobile-app",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop"
  }
];

export const certifications = [
  {
    id: 1,
    title: "Certification Spring Boot",
    issuer: "Spring.io",
    year: "2023"
  },
  {
    id: 2,
    title: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "2023"
  },
  {
    id: 3,
    title: "Certification Développeur Web & Mobile Full Stack",
    issuer: "OpenClassrooms",
    year: "2022"
  }
];

export const experiences = [
  {
    id: 1,
    title: "Développeur Full Stack Java / React",
    company: "Freelance",
    period: "2023 - Présent",
    description: "Développement d'applications web et mobiles pour diverses entreprises. Conception d'API backend, déploiement cloud et mise en place de pipelines CI/CD.",
    achievements: [
      "Développement d'API backend scalables",
      "Déploiement d'applications sur AWS",
      "Mise en place de pipelines CI/CD"
    ]
  },
  {
    id: 2,
    title: "Développeur Full Stack",
    company: "CGI France",
    period: "2021 - 2023",
    description: "Travail sur des projets d'automatisation de tests et de développement d'API pour des clients du secteur bancaire.",
    achievements: [
      "Automatisation de tests avec Selenium",
      "Développement d'API REST",
      "Intégration CI/CD avec Jenkins"
    ]
  },
  {
    id: 3,
    title: "Mentor technique / Développeur Full Stack",
    company: "OpenClassrooms",
    period: "2020 - 2021",
    description: "Encadrement de développeurs juniors et mise en place de bonnes pratiques de développement.",
    achievements: [
      "Mentorat de 15+ développeurs juniors",
      "Formation aux bonnes pratiques de code",
      "Revue de code et accompagnement technique"
    ]
  }
];

export const aboutText = {
  intro: "Ingénieur logiciel passionné avec un double diplôme d'ingénieur MIAGE, je suis spécialisé dans le développement d'applications web et mobiles modernes. Fort d'une expérience significative en développement backend avec Java et Spring Boot, je maîtrise également les frameworks frontend modernes comme React et Angular.",
  expertise: "Mon expertise couvre l'ensemble du cycle de développement logiciel, de la conception d'architectures scalables au déploiement sur AWS, en passant par la mise en place de pipelines CI/CD. Je suis particulièrement attaché aux principes du Clean Code et aux méthodologies Agile.",
  mentoring: "Au-delà du développement, j'ai une forte expérience en mentorat et encadrement technique, ayant accompagné de nombreux développeurs juniors dans leur montée en compétences."
};