export type Lang = "FR" | "EN";

export const translations = {
  FR: {
    header: {
      cta:         "Me contacter",
      explore:     "Explorez",
      downloadCv:  "Télécharger mon CV",
      appearance:  "Apparence",
      themeLight:  "Mode clair",
      themeDark:   "Mode sombre",
      themeSystem: "Système",
      langLabel:   "Langue",
    },
    nav: [
      { label: "À propos",      href: "#about"          },
      { label: "Compétences",   href: "#skills"         },
      { label: "Projets",       href: "#projects"       },
      { label: "Parcours",      href: "#experience"     },
      { label: "Certifications",href: "#certifications" },
      { label: "Témoignages",   href: "#testimonials"   },
      { label: "Contact",       href: "#contact"        },
    ],
    hero: {
      role:         "Développeur Full-Stack",
      tagline:      "Spécialisé en Frontend moderne avec expérience Backend performante.",
      ctaPrimary:   "Voir mes projets",
      ctaSecondary: "Discutons ensemble",
    },
    about: {
      eyebrow: "À propos",
      title:   "Une approche produit, technique et humaine",
      description: [
        "Je conçois et développe des produits web complets qui transforment des idées en solutions fiables, performantes et prêtes à évoluer. De l'architecture backend avec NestJS et TypeScript jusqu'à l'expérience utilisateur avec Next.js, je construis des applications pensées pour être maintenables, sécurisées et utiles dès le premier jour.",
        "Au-delà du code, j'accorde une attention particulière à la clarté des échanges, à l'expérience utilisateur et aux choix techniques qui apportent une vraie valeur produit — parce qu'une bonne application ne se limite pas à fonctionner : elle doit résoudre un problème réel.",
      ],
    },
    skills: {
      title:    "Compétences",
      subtitle: "Technologies et outils du quotidien",
    },
    footer: {
      rights:    "Tous droits réservés.",
      scrollTop: "Retour en haut",
    },
    testimonials: {
      eyebrow:  "Témoignages",
      title:    "Ce qu'ils en disent",
      outro:    "Des projets appréciés par leurs utilisateurs et conçus avec soin. Le prochain pourrait être le vôtre.",
      ariaLabel: "Témoignages clients — défilement continu",
      items: [
        { role: "Fondatrice & Gérante",                           quote: "Mon Bara a de l'allure !" },
        { role: "Co-fondateur",                                   quote: "On commence à sentir la synergie d'une équipe sur votre production." },
        { role: "Proxy Market Group",                             quote: "Les gens apprécient ton travail. Bravo en tout cas." },
        { role: "Directeur de l'Informatique et des TIC au CSCTICAO", quote: "Beau travail, mes félicitations." },
      ],
    },
    contact: {
      subtitle:     "Un projet, une idée, une collaboration ?",
      description:  "Basé en",
      availability: "Disponible pour des missions freelance, des collaborations produit ou un échange autour de vos besoins techniques.",
      downloadCv:   "Télécharger mon CV",
      form: {
        eyebrow:      "Formulaire",
        title:        "Parlons de votre projet",
        labelName:    "Nom",
        placeholderName:  "Votre nom",
        labelEmail:   "Email",
        placeholderEmail: "vous@exemple.com",
        labelSubject: "Sujet",
        selectDefault: "Sélectionnez un sujet",
        options: ["Freelance", "Opportunités Full-time", "Collaboration internationale", "Projets startups"],
        labelMessage: "Message",
        placeholderMessage: "Décrivez votre besoin, vos objectifs ou votre idée de projet…",
        hint:         "Réponse sous 48 h. Aucune donnée n'est stockée pour le moment.",
        submit:       "Envoyer le message",
        successTitle: "Message envoyé",
        successText:  "Merci pour votre message. Je vous répondrai dans les plus brefs délais.",
      },
    },
    certifications: {
      title:           "Formation",
      subtitle:        "Certifications obtenues",
      certTitle:       "Full Stack Web & Mobile",
      certDescription: "Formation pratique axée sur le développement d'applications web complètes : conception d'APIs, architecture backend, interfaces modernes et travail sur des projets collaboratifs.",
      validation:      "Validation des compétences acquises.",
      viewCert:        "Voir le certificat",
      certSoon:        "Certificat bientôt disponible",
      comingSoon:      "Prochainement",
      upcoming:        "Certification à venir",
    },
    experience: {
      title:    "Parcours",
      subtitle: "Expériences professionnelles",
      duration: "Durée",
      items: [
        {
          role:          "Développeur Full-Stack Junior",
          company:       "Entreprise / Freelance",
          period:        "Avril 2026 — Présent",
          durationCycle: ["2 Mois", "En cours"] as [string, string],
          description:   "Conception d'architectures scalables, développement d'API REST et de services backend, modélisation de données avec Prisma/PostgreSQL et livraison de features critiques en production.",
        },
        {
          role:          "Développeur Fullstack Junior",
          company:       "Startup Tech",
          period:        "Novembre 2025 — Mai 2026",
          durationCycle: undefined,
          description:   "Refonte UI et design system interne, intégration d'APIs backend, endpoints NestJS/Node, optimisation des requêtes et amélioration des Core Web Vitals sur l'ensemble du produit.",
        },
        {
          role:          "Développeur web Junior",
          company:       "infrastructure",
          period:        "Mai 2025 — Novembre 2025",
          durationCycle: undefined,
          description:   "Sites vitrines et applications sur mesure pour clients variés : brief, développement frontend, intégration de formulaires et APIs, scripts backend légers et mise en production.",
        },
      ],
    },
    projects: {
      title:       "Projets",
      subtitle:    "Réalisations récentes",
      viewProject: "Voir le projet",
      items: [
        {
          description:
            "Plateforme web pour la mise en relation et la réservation de services, avec parcours utilisateur fluide et interface moderne.",
        },
        {
          description:
            "Application de réservation en ligne avec gestion des créneaux, interface claire et expérience optimisée mobile-first.",
        },
        {
          description:
            "Produit orienté authentification et validation par code OTP, avec parcours sécurisé et interface épurée.",
        },
        {
          description:
            "Application de découverte et suivi de contenus, interface sombre soignée et navigation rapide.",
        },
      ],
    },
  },

  EN: {
    header: {
      cta:         "Contact me",
      explore:     "Explore",
      downloadCv:  "Download my CV",
      appearance:  "Appearance",
      themeLight:  "Light mode",
      themeDark:   "Dark mode",
      themeSystem: "System",
      langLabel:   "Language",
    },
    nav: [
      { label: "About",         href: "#about"          },
      { label: "Skills",        href: "#skills"         },
      { label: "Projects",      href: "#projects"       },
      { label: "Experience",    href: "#experience"     },
      { label: "Certifications",href: "#certifications" },
      { label: "Testimonials",  href: "#testimonials"   },
      { label: "Contact",       href: "#contact"        },
    ],
    hero: {
      role:         "Full-Stack Developer",
      tagline:      "Specialized in modern Frontend with solid Backend experience.",
      ctaPrimary:   "View my projects",
      ctaSecondary: "Let's talk",
    },
    about: {
      eyebrow: "About",
      title:   "A product, technical, and human approach",
      description: [
        "I design and build complete web products that turn ideas into reliable, high-performance solutions ready to scale. From backend architecture with NestJS and TypeScript to user experience with Next.js, I build applications built to be maintainable, secure, and useful from day one.",
        "Beyond code, I pay close attention to clear communication, user experience, and technical decisions that deliver real product value — because a great application isn't just about working: it must solve a real problem.",
      ],
    },
    skills: {
      title:    "Skills",
      subtitle: "Daily technologies & tools",
    },
    footer: {
      rights:    "All rights reserved.",
      scrollTop: "Back to top",
    },
    testimonials: {
      eyebrow:   "Testimonials",
      title:     "What they say",
      outro:     "Projects appreciated by their users and crafted with care. The next one could be yours.",
      ariaLabel: "Client testimonials — continuous scroll",
      items: [
        { role: "Founder & Manager",                          quote: "My guy has flair!" },
        { role: "Co-founder",                                 quote: "We're starting to feel the synergy of a team in your work." },
        { role: "Proxy Market Group",                         quote: "People appreciate your work. Well done." },
        { role: "Director of IT and ICT at CSCTICAO",         quote: "Great work, congratulations." },
      ],
    },
    contact: {
      subtitle:     "A project, an idea, a collaboration?",
      description:  "Based in",
      availability: "Available for freelance missions, product collaborations, or a conversation about your technical needs.",
      downloadCv:   "Download my CV",
      form: {
        eyebrow:      "Form",
        title:        "Let's talk about your project",
        labelName:    "Name",
        placeholderName:  "Your name",
        labelEmail:   "Email",
        placeholderEmail: "you@example.com",
        labelSubject: "Subject",
        selectDefault: "Select a subject",
        options: ["Freelance", "Full-time opportunities", "International collaboration", "Startup projects"],
        labelMessage: "Message",
        placeholderMessage: "Describe your need, goals, or project idea…",
        hint:         "Response within 48 h. No data is stored at the moment.",
        submit:       "Send message",
        successTitle: "Message sent",
        successText:  "Thank you for your message. I'll get back to you as soon as possible.",
      },
    },
    certifications: {
      title:           "Training",
      subtitle:        "Certifications",
      certTitle:       "Full Stack Web & Mobile",
      certDescription: "Hands-on training focused on building complete web applications: API design, backend architecture, modern interfaces and collaborative project work.",
      validation:      "Skills validation.",
      viewCert:        "View certificate",
      certSoon:        "Certificate coming soon",
      comingSoon:      "Coming soon",
      upcoming:        "Upcoming certification",
    },
    experience: {
      title:    "Experience",
      subtitle: "Professional experience",
      duration: "Duration",
      items: [
        {
          role:          "Junior Full-Stack Developer",
          company:       "Company / Freelance",
          period:        "April 2026 — Present",
          durationCycle: ["2 Months", "Ongoing"] as [string, string],
          description:   "Designing scalable architectures, building REST APIs and backend services, data modeling with Prisma/PostgreSQL and delivering critical features in production.",
        },
        {
          role:          "Junior Fullstack Developer",
          company:       "Tech Startup",
          period:        "November 2025 — May 2026",
          durationCycle: undefined,
          description:   "UI redesign and internal design system, backend API integration, NestJS/Node endpoints, query optimization and Core Web Vitals improvement across the full product.",
        },
        {
          role:          "Junior Web Developer",
          company:       "Infrastructure",
          period:        "May 2025 — November 2025",
          durationCycle: undefined,
          description:   "Custom websites and applications for various clients: briefing, frontend development, form and API integration, lightweight backend scripts, and production deployment.",
        },
      ],
    },
    projects: {
      title:       "Projects",
      subtitle:    "Recent work",
      viewProject: "View project",
      items: [
        {
          description:
            "Web platform for connecting users and booking services, with a smooth user journey and modern interface.",
        },
        {
          description:
            "Online booking application with slot management, clean interface, and optimized mobile-first experience.",
        },
        {
          description:
            "Authentication-focused product with OTP code validation, secure flow, and minimal interface.",
        },
        {
          description:
            "Content discovery and tracking app, clean dark interface and fast navigation.",
        },
      ],
    },
  },
} as const;

export type Translations = typeof translations["FR"];
