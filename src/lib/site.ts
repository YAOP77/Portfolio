export type Project = {
  title: string;
  description: string;
  stack: string[];
  href: string;
  image: string;
  featured?: boolean;
};

export type Experience = {
  period: string;
  duration: string;
  durationCycle?: [string, string];
  role: string;
  company: string;
  stack: string[];
  description: string;
};

export const siteConfig = {
  name: "Pascal Yao",
  role: "Développeur Full-Stack",
  tagline:
    "Spécialisé en Frontend moderne avec expérience Backend performante.",
  email: "yaopascal91@gmail.com",
  location: "France",
  social: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
  },
  nav: [
    { label: "À propos", href: "#about" },
    { label: "Compétences", href: "#skills" },
    { label: "Projets", href: "#projects" },
    { label: "Parcours", href: "#experience" },
    { label: "Certifications", href: "#certifications" },
    { label: "Témoignages", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ],
};

export const aboutContent = {
  title: "À propos",
  description: [
    "Je conçois et développe des produits web complets qui transforment des idées en solutions fiables, performantes et prêtes à évoluer. De l'architecture backend avec NestJS et TypeScript jusqu'à l'expérience utilisateur avec Next.js, je construis des applications pensées pour être maintenables, sécurisées et utiles dès le premier jour.",
    "Au-delà du code, j'accorde une attention particulière à la clarté des échanges, à l'expérience utilisateur et aux choix techniques qui apportent une vraie valeur produit — parce qu'une bonne application ne se limite pas à fonctionner : elle doit résoudre un problème réel.",
  ],
};

export const projects: Project[] = [
  {
    title: "Monbara",
    description:
      "Plateforme web pour la mise en relation et la réservation de services, avec parcours utilisateur fluide et interface moderne.",
    stack: ["Next.js", "Nest.js", "TypeScript", "Tailwind CSS", "Swagger"],
    href: "https://staging.monbara.africa/fr",
    image: "/Projet Images/MonBara.jpeg",
    featured: true,
  },
  {
    title: "Reservababi",
    description:
      "Application de réservation en ligne avec gestion des créneaux, interface claire et expérience optimisée mobile-first.",
    stack: ["Next.js", "Node.js", "TypeScript", "Tailwind CSS", "Swagger"],
    href: "https://test.reservababi.com/fr",
    image: "/Projet Images/ReservaBabi.jpeg",
    featured: true,
  },
  {
    title: "Hora — OTP",
    description:
      "Produit orienté authentification et validation par code OTP, avec parcours sécurisé et interface épurée.",
    stack: ["Next.js", "Node.js", "TypeScript", "Tailwind CSS", "Postman"],
    href: "https://hora.ngoni.app/",
    image: "/Projet Images/OtpHora.jpeg",
    featured: false,
  },
  {
    title: "Next Watch",
    description:
      "Application de découverte et suivi de contenus, interface sombre soignée et navigation rapide.",
    stack: ["React.js", "Node.js", "Tailwind CSS", "Postman", "Figma"],
    href: "https://next-watch-nine.vercel.app/",
    image: "/Projet Images/NextWatch.jpeg",
    featured: false,
  },
];

export const experiences: Experience[] = [
  {
    period: "Avril 2026 — Présent",
    duration: "2 Mois",
    durationCycle: ["2 Mois", "En cours"],
    role: "Développeur Full-Stack Junior",
    company: "Entreprise / Freelance",
    stack: ["Next.js", "Node.js", "Tailwind CSS", "Nest.js"],
    description:
      "Conception d'architectures scalables, développement d'API REST et de services backend, modélisation de données avec Prisma/PostgreSQL et livraison de features critiques en production.",
  },
  {
    period: "Novembre 2025 — Mai 2026",
    duration: "7 Mois",
    role: "Développeur Fullstack Junior",
    company: "Startup Tech",
    stack: ["React.js", "Next.js", "Node.js", "Tailwind CSS", "Figma"],
    description:
      "Refonte UI et design system interne, intégration d'APIs backend, endpoints NestJS/Node, optimisation des requêtes et amélioration des Core Web Vitals sur l'ensemble du produit.",
  },
  {
    period: "Mai 2025 — Novembre 2025",
    duration: "6 mois",
    role: "Développeur web Junior",
    company: "infrastructure",
    stack: ["React.js", "Node.js", "Tailwind CSS"],
    description:
      "Sites vitrines et applications sur mesure pour clients variés : brief, développement frontend, intégration de formulaires et APIs, scripts backend légers et mise en production.",
  },
];
