import type { Lang } from "./LanguageContext";

export interface Translations {
  nav: {
    home: string; solutions: string; expertise: string;
    realisations: string; about: string; contact: string; cta: string;
  };
  home: {
    badge: string; h1a: string; h1b: string; h1c: string; sub: string;
    cta1: string; cta2: string;
    stat1val: string; stat1lbl: string;
    stat2val: string; stat2lbl: string;
    stat3val: string; stat3lbl: string;
    stat4val: string; stat4lbl: string;
    solvBadge: string; solvH2a: string; solvH2b: string; solvMore: string;
    ctaH2a: string; ctaH2b: string; ctaSub: string; ctaBtn: string;
  };
  sol: {
    badge: string; h1a: string; h1b: string; sub: string;
    ctaH2: string; ctaSub: string; ctaBtn: string;
    items: Array<{ title: string; desc: string; detail: string }>;
  };
  exp: {
    badge: string; h1a: string; h1b: string; sub: string;
    cats: Array<{ desc: string }>;
    ctaH2: string; ctaSub: string; ctaBtn: string;
  };
  real: {
    badge: string; h1a: string; h1b: string; sub: string;
    probLbl: string; solLbl: string;
    processBadge: string; processH2: string; ctaBtn: string;
    cases: Array<{ type: string; problem: string; solution: string; result: string }>;
    process: Array<{ title: string; desc: string }>;
  };
  about: {
    badge: string; h1: string; sub: string;
    p1: string; p2: string; p3: string;
    bars: Array<{ label: string }>;
    stat1val: string; stat1lbl: string;
    stat2val: string; stat2lbl: string;
    stat3val: string; stat3lbl: string;
    whyBadge: string; whyH2: string;
    why: Array<{ title: string; desc: string }>;
    ctaBtn: string;
  };
  contact: {
    badge: string; h1: string; sub: string;
    responseLbl: string; responseText: string; responseText2: string;
    nom: string; nomPh: string;
    entreprise: string; entreprisePh: string;
    email: string; emailPh: string;
    phone: string; phonePh: string;
    typeLbl: string; typePh: string;
    budgetLbl: string; budgetPh: string;
    besoinLbl: string; besoinPh: string;
    projectTypes: string[];
    budgets: string[];
    btnEmail: string; btnWa: string;
    sentH2: string; sentSub: string;
  };
  footer: {
    tagline: string; desc: string;
    navLabel: string; servicesLabel: string; rights: string;
    services: string[];
  };
}

export const T: Record<Lang, Translations> = {
  fr: {
    nav: {
      home: "Accueil", solutions: "Solutions", expertise: "Expertise",
      realisations: "Réalisations", about: "À propos", contact: "Contact",
      cta: "Parler de votre projet",
    },
    home: {
      badge: "Enterprise Software Development",
      h1a: "SOFTWARE", h1b: "THAT MOVES", h1c: "BUSINESS.",
      sub: "Nous concevons des logiciels sur mesure qui simplifient les opérations, structurent les données et font évoluer les entreprises.",
      cta1: "Parler de votre projet", cta2: "Découvrir nos réalisations",
      stat1val: "+50", stat1lbl: "Projets réalisés",
      stat2val: "+5", stat2lbl: "Années d'expérience",
      stat3val: "Mobile & Web", stat3lbl: "Solutions développées",
      stat4val: "ERP & Métier", stat4lbl: "Systèmes intégrés",
      solvBadge: "Nos services",
      solvH2a: "Des logiciels pensés", solvH2b: "pour votre métier.",
      solvMore: "Voir tous les services",
      ctaH2a: "Votre prochain système commence", ctaH2b: "par une conversation.",
      ctaSub: "Expliquez-nous votre besoin. Nous vous aiderons à transformer votre idée en solution concrète.",
      ctaBtn: "Parler de votre projet",
    },
    sol: {
      badge: "Nos services", h1a: "Des logiciels pensés", h1b: "pour votre métier.",
      sub: "Nous développons des solutions logicielles sur mesure pour chaque domaine — de l'ERP aux applications mobiles, en passant par l'IA et l'automatisation.",
      ctaH2: "Vous ne trouvez pas ce que vous cherchez ?",
      ctaSub: "Contactez-nous. Chaque projet est unique et nous pouvons adapter nos services à vos besoins spécifiques.",
      ctaBtn: "Parler de votre projet",
      items: [
        { title: "ERP & systèmes de gestion", desc: "Centralisez vos opérations, vos données et vos équipes dans un seul système.", detail: "ERP complets sur mesure couvrant stocks, comptabilité, RH, achats et production — avec tableaux de bord temps réel." },
        { title: "Applications mobiles", desc: "Des applications Android et iOS conçues autour de vos utilisateurs.", detail: "Développement cross-platform avec Flutter. Mode hors-ligne, synchronisation et publication sur Google Play & App Store." },
        { title: "Plateformes web", desc: "Des plateformes métier robustes, évolutives et adaptées à vos processus.", detail: "Full-stack React + Laravel. Dashboards, portails clients, back-offices et SaaS multi-tenant sécurisés." },
        { title: "Automatisation & IA", desc: "Automatisez les tâches répétitives et connectez vos outils grâce à l'IA.", detail: "IA générative, automatisation de workflows, connexion d'APIs tierces et bots intelligents pour optimiser vos processus." },
        { title: "Logiciels sur mesure", desc: "Nous transformons vos processus métier en solutions digitales adaptées.", detail: "Analyse approfondie, architecture scalable et développement itératif avec livraisons régulières et tests rigoureux." },
        { title: "UI/UX Design", desc: "Des interfaces pensées pour être simples, rapides et efficaces.", detail: "Design centré utilisateur, prototypage interactif, tests d'utilisabilité et systèmes de design cohérents." },
      ],
    },
    exp: {
      badge: "Écosystème technique", h1a: "Une architecture", h1b: "technologique maîtrisée.",
      sub: "Nous sélectionnons les technologies les plus adaptées à chaque projet — pas de stack unique imposée, mais une architecture choisie pour vos contraintes métier.",
      cats: [
        { desc: "Applications cross-platform iOS & Android performantes avec mode hors-ligne." },
        { desc: "APIs robustes, sécurisées et scalables pour tous types de systèmes." },
        { desc: "Interfaces modernes, rapides et accessibles sur tous les appareils." },
        { desc: "Infrastructure cloud, bases de données temps réel et intégrations d'APIs." },
        { desc: "IA générative, automatisation de processus et agents intelligents." },
      ],
      ctaH2: "Vous avez un projet en tête ?",
      ctaSub: "Nous choisissons ensemble les technologies adaptées à votre projet et à votre budget.",
      ctaBtn: "Parler de votre projet",
    },
    real: {
      badge: "Nos réalisations", h1a: "Des systèmes conçus pour", h1b: "des problèmes réels.",
      sub: "Chaque projet est une réponse à un problème métier concret. Découvrez comment nous avons transformé les processus de nos clients en solutions digitales.",
      probLbl: "Problème", solLbl: "Solution",
      processBadge: "Notre méthode", processH2: "De l'idée au système opérationnel.",
      ctaBtn: "Démarrer un projet",
      cases: [
        { type: "ERP Hospitalier", problem: "Un hôpital gérait patients, stocks et plannings sur des fichiers Excel éparpillés.", solution: "ERP couvrant admissions, dossiers médicaux, gestion des stocks et facturation.", result: "Gain de temps administratif de 60% dès le premier mois." },
        { type: "Gestion d'Entreprise", problem: "Une PME sans visibilité sur ses finances, achats et ressources humaines.", solution: "Système intégré avec tableaux de bord temps réel et alertes automatiques.", result: "Décisions prises 3x plus rapidement grâce à la centralisation." },
        { type: "Plateforme Transport", problem: "Aucun suivi de flotte ni d'optimisation des tournées pour une entreprise de transport.", solution: "Plateforme web + mobile avec tracking GPS et planification intelligente.", result: "Réduction des coûts carburant de 22% et meilleure satisfaction client." },
        { type: "Système Automobile", problem: "Un réseau de garages sans système unifié pour devis, réparations et pièces.", solution: "Application métier avec fiches véhicule, devis automatisés et gestion stocks.", result: "+40% de CA grâce à la traçabilité complète des interventions." },
        { type: "Plateforme Investissement", problem: "Gestion manuelle des dossiers de projets et d'investisseurs dans une société financière.", solution: "Portail sécurisé avec gestion de portefeuille, reporting et communication.", result: "Traitement de 5x plus de dossiers par mois avec le même effectif." },
        { type: "Application BTP", problem: "Impossible de suivre l'avancement de 30+ chantiers en temps réel.", solution: "Application mobile hors-ligne avec sync, photos géolocalisées et rapports auto.", result: "Zéro rapport papier, visibilité totale sur tous les chantiers." },
      ],
      process: [
        { title: "Comprendre", desc: "Analyse du besoin et des processus métier. Nous passons du temps avec vous avant d'écrire la première ligne de code." },
        { title: "Concevoir", desc: "Architecture technique, UX/UI et expérience utilisateur. Chaque décision est documentée et validée avec vous." },
        { title: "Développer", desc: "Développement itératif, intégrations et tests rigoureux. Livraisons régulières pour un suivi constant." },
        { title: "Déployer", desc: "Mise en production maîtrisée, accompagnement à la prise en main et plan d'évolution long terme." },
      ],
    },
    about: {
      badge: "À propos", h1: "HOSKA DEV.",
      sub: "Une société algérienne de développement logiciel qui accompagne les entreprises dans leur transformation digitale.",
      p1: "HOSKA DEV accompagne les entreprises dans la conception et le développement de solutions logicielles adaptées à leurs réalités métier.",
      p2: "Basée en Algérie, notre équipe intervient sur des ERP complexes, des applications mobiles grand public, des plateformes web professionnelles, des automatisations de processus et des intégrations IA — pour des PME comme pour de grandes organisations algériennes.",
      p3: "Notre approche est simple : comprendre avant de coder. Nous passons du temps à analyser vos processus, vos contraintes et vos objectifs avant de proposer une architecture adaptée. Chaque ligne de code est au service d'un besoin métier réel.",
      bars: [
        { label: "ERP & Gestion" }, { label: "Applications mobiles" },
        { label: "Plateformes web & SaaS" }, { label: "Automatisation & IA" },
      ],
      stat1val: "+50", stat1lbl: "Projets livrés",
      stat2val: "+5 ans", stat2lbl: "Expérience",
      stat3val: "2 villes", stat3lbl: "En Algérie",
      whyBadge: "Pourquoi HOSKA DEV", whyH2: "Ce qui nous différencie.",
      why: [
        { title: "Sur mesure", desc: "Aucune solution générique imposée. Chaque système est conçu pour vos processus." },
        { title: "Vision métier", desc: "Nous comprenons le problème avant de développer la solution." },
        { title: "Architecture évolutive", desc: "Des systèmes conçus pour accompagner votre croissance sans refonte coûteuse." },
        { title: "Accompagnement", desc: "Une relation durable au-delà de la livraison. Nous restons partenaires." },
      ],
      ctaBtn: "Travailler avec nous",
    },
    contact: {
      badge: "Contact", h1: "Parlons de votre projet.",
      sub: "Décrivez-nous votre besoin. Nous vous répondons dans les 24h pour discuter de la faisabilité et planifier un appel.",
      responseLbl: "Délais de réponse",
      responseText: "Nous répondons à toutes les demandes dans un délai de 24 heures ouvrables.",
      responseText2: "Un premier appel de cadrage est planifié pour mieux comprendre votre besoin avant toute proposition.",
      nom: "Nom complet", nomPh: "Votre nom",
      entreprise: "Entreprise", entreprisePh: "Nom de votre entreprise",
      email: "Email professionnel", emailPh: "email@entreprise.com",
      phone: "Téléphone", phonePh: "+213 5XX XXX XXX",
      typeLbl: "Type de projet", typePh: "Sélectionner...",
      budgetLbl: "Budget estimatif", budgetPh: "Sélectionner...",
      besoinLbl: "Décrivez votre besoin",
      besoinPh: "Décrivez brièvement votre projet, vos processus actuels et ce que vous souhaitez améliorer...",
      projectTypes: ["ERP / Système de gestion", "Application mobile", "Plateforme web", "Automatisation / IA", "Logiciel sur mesure", "UI/UX Design", "Autre"],
      budgets: ["Moins de 500 000 DA", "500 000 – 1 000 000 DA", "1 000 000 – 3 000 000 DA", "3 000 000 – 10 000 000 DA", "Plus de 10 000 000 DA"],
      btnEmail: "Envoyer par email", btnWa: "Envoyer via WhatsApp",
      sentH2: "Message envoyé !", sentSub: "Notre équipe vous contactera dans les 24 heures.",
    },
    footer: {
      tagline: "SOFTWARE THAT MOVES BUSINESS.",
      desc: "Solutions logicielles sur mesure pour les entreprises algériennes.",
      navLabel: "Navigation", servicesLabel: "Services",
      rights: "Tous droits réservés.",
      services: ["ERP & Gestion", "Applications mobiles", "Plateformes web", "Automatisation & IA", "Logiciels sur mesure", "UI/UX Design"],
    },
  },

  en: {
    nav: {
      home: "Home", solutions: "Solutions", expertise: "Expertise",
      realisations: "Projects", about: "About", contact: "Contact",
      cta: "Discuss your project",
    },
    home: {
      badge: "Enterprise Software Development",
      h1a: "SOFTWARE", h1b: "THAT MOVES", h1c: "BUSINESS.",
      sub: "We design custom software that simplifies operations, structures data, and grows businesses.",
      cta1: "Discuss your project", cta2: "Discover our projects",
      stat1val: "+50", stat1lbl: "Projects completed",
      stat2val: "+5", stat2lbl: "Years of experience",
      stat3val: "Mobile & Web", stat3lbl: "Solutions developed",
      stat4val: "ERP & Business", stat4lbl: "Integrated systems",
      solvBadge: "Our services",
      solvH2a: "Software designed", solvH2b: "for your business.",
      solvMore: "View all services",
      ctaH2a: "Your next system starts", ctaH2b: "with a conversation.",
      ctaSub: "Tell us your needs. We'll help you turn your idea into a concrete solution.",
      ctaBtn: "Discuss your project",
    },
    sol: {
      badge: "Our services", h1a: "Software designed", h1b: "for your business.",
      sub: "We develop custom software solutions for every domain — from ERP to mobile apps, AI and automation.",
      ctaH2: "Can't find what you're looking for?",
      ctaSub: "Contact us. Every project is unique and we can adapt our services to your specific needs.",
      ctaBtn: "Discuss your project",
      items: [
        { title: "ERP & Management Systems", desc: "Centralize your operations, data, and teams in one system.", detail: "Full custom ERP covering inventory, accounting, HR, procurement, and production — with real-time dashboards." },
        { title: "Mobile Applications", desc: "Android and iOS apps designed around your users.", detail: "Cross-platform development with Flutter. Offline mode, sync, and publishing on Google Play & App Store." },
        { title: "Web Platforms", desc: "Robust, scalable business platforms adapted to your processes.", detail: "Full-stack React + Laravel. Dashboards, client portals, back-offices and secure multi-tenant SaaS." },
        { title: "Automation & AI", desc: "Automate repetitive tasks and connect your tools with AI.", detail: "Generative AI, workflow automation, third-party API connections and intelligent bots to optimize your processes." },
        { title: "Custom Software", desc: "We transform your business processes into adapted digital solutions.", detail: "In-depth analysis, scalable architecture and iterative development with regular deliveries and rigorous testing." },
        { title: "UI/UX Design", desc: "Interfaces designed to be simple, fast, and efficient.", detail: "User-centered design, interactive prototyping, usability testing and consistent design systems." },
      ],
    },
    exp: {
      badge: "Technical ecosystem", h1a: "A mastered", h1b: "technological architecture.",
      sub: "We select the most suitable technologies for each project — no single stack imposed, but an architecture chosen for your business constraints.",
      cats: [
        { desc: "High-performance cross-platform iOS & Android apps with offline mode." },
        { desc: "Robust, secure, and scalable APIs for all types of systems." },
        { desc: "Modern, fast, and accessible interfaces on all devices." },
        { desc: "Cloud infrastructure, real-time databases, and API integrations." },
        { desc: "Generative AI, process automation, and intelligent agents." },
      ],
      ctaH2: "Have a project in mind?",
      ctaSub: "We choose the right technologies together for your project and budget.",
      ctaBtn: "Discuss your project",
    },
    real: {
      badge: "Our projects", h1a: "Systems designed for", h1b: "real problems.",
      sub: "Each project addresses a real business problem. Discover how we transformed our clients' processes into digital solutions.",
      probLbl: "Problem", solLbl: "Solution",
      processBadge: "Our method", processH2: "From idea to operational system.",
      ctaBtn: "Start a project",
      cases: [
        { type: "Hospital ERP", problem: "A hospital managed patients, stocks, and schedules on scattered Excel files.", solution: "ERP covering admissions, medical records, stock management, and billing.", result: "60% reduction in administrative time from the first month." },
        { type: "Business Management", problem: "An SME with no visibility on its finances, procurement, and HR.", solution: "Integrated system with real-time dashboards and automatic alerts.", result: "Decisions made 3x faster thanks to data centralization." },
        { type: "Transport Platform", problem: "No fleet tracking or route optimization for a transport company.", solution: "Web + mobile platform with GPS tracking and smart planning.", result: "22% fuel cost reduction and better customer satisfaction." },
        { type: "Automotive System", problem: "A garage network with no unified system for quotes, repairs, and parts.", solution: "Business app with vehicle records, automated quotes, and stock management.", result: "+40% revenue thanks to complete intervention traceability." },
        { type: "Investment Platform", problem: "Manual management of project and investor files in a financial firm.", solution: "Secure portal with portfolio management, reporting, and communication.", result: "Processing 5x more files per month with the same team." },
        { type: "Construction App", problem: "Impossible to track 30+ construction sites in real time.", solution: "Offline mobile app with sync, geotagged photos, and auto reports.", result: "Zero paper reports, full visibility across all sites." },
      ],
      process: [
        { title: "Understand", desc: "Analysis of needs and business processes. We spend time with you before writing the first line of code." },
        { title: "Design", desc: "Technical architecture, UX/UI and user experience. Every decision is documented and validated with you." },
        { title: "Develop", desc: "Iterative development, integrations, and rigorous testing. Regular deliveries for constant monitoring." },
        { title: "Deploy", desc: "Controlled production launch, onboarding support, and long-term evolution plan." },
      ],
    },
    about: {
      badge: "About", h1: "HOSKA DEV.",
      sub: "An Algerian software development company supporting businesses in their digital transformation.",
      p1: "HOSKA DEV supports companies in designing and developing software solutions adapted to their business realities.",
      p2: "Based in Algeria, our team works on complex ERPs, consumer mobile apps, professional web platforms, process automation, and AI integrations — for SMEs and large Algerian organizations alike.",
      p3: "Our approach is simple: understand before coding. We spend time analyzing your processes, constraints, and goals before proposing an adapted architecture. Every line of code serves a real business need.",
      bars: [
        { label: "ERP & Management" }, { label: "Mobile applications" },
        { label: "Web platforms & SaaS" }, { label: "Automation & AI" },
      ],
      stat1val: "+50", stat1lbl: "Projects delivered",
      stat2val: "+5 yrs", stat2lbl: "Experience",
      stat3val: "2 cities", stat3lbl: "In Algeria",
      whyBadge: "Why HOSKA DEV", whyH2: "What sets us apart.",
      why: [
        { title: "Custom-built", desc: "No generic solution imposed. Each system is designed for your processes." },
        { title: "Business vision", desc: "We understand the problem before developing the solution." },
        { title: "Scalable architecture", desc: "Systems designed to grow with you without costly redesigns." },
        { title: "Long-term support", desc: "A lasting relationship beyond delivery. We remain your partner." },
      ],
      ctaBtn: "Work with us",
    },
    contact: {
      badge: "Contact", h1: "Let's talk about your project.",
      sub: "Describe your need. We'll respond within 24h to discuss feasibility and schedule a call.",
      responseLbl: "Response time",
      responseText: "We respond to all requests within 24 business hours.",
      responseText2: "A scoping call is scheduled to better understand your needs before any proposal.",
      nom: "Full name", nomPh: "Your name",
      entreprise: "Company", entreprisePh: "Your company name",
      email: "Professional email", emailPh: "email@company.com",
      phone: "Phone", phonePh: "+213 5XX XXX XXX",
      typeLbl: "Project type", typePh: "Select...",
      budgetLbl: "Estimated budget", budgetPh: "Select...",
      besoinLbl: "Describe your need",
      besoinPh: "Briefly describe your project, current processes, and what you want to improve...",
      projectTypes: ["ERP / Management System", "Mobile application", "Web platform", "Automation / AI", "Custom software", "UI/UX Design", "Other"],
      budgets: ["Less than 500,000 DA", "500,000 – 1,000,000 DA", "1,000,000 – 3,000,000 DA", "3,000,000 – 10,000,000 DA", "More than 10,000,000 DA"],
      btnEmail: "Send by email", btnWa: "Send via WhatsApp",
      sentH2: "Message sent!", sentSub: "Our team will contact you within 24 hours.",
    },
    footer: {
      tagline: "SOFTWARE THAT MOVES BUSINESS.",
      desc: "Custom software solutions for Algerian companies.",
      navLabel: "Navigation", servicesLabel: "Services",
      rights: "All rights reserved.",
      services: ["ERP & Management", "Mobile applications", "Web platforms", "Automation & AI", "Custom software", "UI/UX Design"],
    },
  },

  ar: {
    nav: {
      home: "الرئيسية", solutions: "الحلول", expertise: "خبرتنا",
      realisations: "مشاريعنا", about: "من نحن", contact: "تواصل معنا",
      cta: "تحدث عن مشروعك",
    },
    home: {
      badge: "تطوير برمجيات المؤسسات",
      h1a: "برمجيات", h1b: "تُحرّك", h1c: "الأعمال.",
      sub: "نصمم برمجيات مخصصة تبسّط العمليات وتنظم البيانات وتطوّر الشركات.",
      cta1: "تحدث عن مشروعك", cta2: "اكتشف مشاريعنا",
      stat1val: "+50", stat1lbl: "مشروع منجز",
      stat2val: "+5", stat2lbl: "سنوات خبرة",
      stat3val: "جوال وويب", stat3lbl: "حلول مطورة",
      stat4val: "ERP وأعمال", stat4lbl: "أنظمة متكاملة",
      solvBadge: "خدماتنا",
      solvH2a: "برمجيات مصممة", solvH2b: "لأعمالك.",
      solvMore: "عرض جميع الخدمات",
      ctaH2a: "مشروعك القادم يبدأ", ctaH2b: "بمحادثة.",
      ctaSub: "أخبرنا باحتياجك. سنساعدك على تحويل فكرتك إلى حل ملموس.",
      ctaBtn: "تحدث عن مشروعك",
    },
    sol: {
      badge: "خدماتنا", h1a: "برمجيات مصممة", h1b: "لأعمالك.",
      sub: "نطور حلولاً برمجية مخصصة لكل مجال — من أنظمة ERP إلى التطبيقات الجوالة والأتمتة والذكاء الاصطناعي.",
      ctaH2: "لم تجد ما تبحث عنه؟",
      ctaSub: "تواصل معنا. كل مشروع فريد ويمكننا تكييف خدماتنا مع احتياجاتك الخاصة.",
      ctaBtn: "تحدث عن مشروعك",
      items: [
        { title: "أنظمة ERP والإدارة", desc: "مركزة عملياتك وبياناتك وفرقك في نظام واحد.", detail: "أنظمة ERP كاملة ومخصصة تشمل المخزون والمحاسبة والموارد البشرية والمشتريات والإنتاج — مع لوحات تحكم لحظية." },
        { title: "تطبيقات الجوال", desc: "تطبيقات أندرويد وiOS مصممة حول مستخدميك.", detail: "تطوير متعدد المنصات بـ Flutter. وضع غير متصل، مزامنة، ونشر على Google Play وApp Store." },
        { title: "منصات الويب", desc: "منصات أعمال قوية وقابلة للتطوير ومكيّفة مع عملياتك.", detail: "تقنيات React وLaravel الكاملة. لوحات تحكم، بوابات العملاء، Back-office وSaaS متعدد المستأجرين." },
        { title: "الأتمتة والذكاء الاصطناعي", desc: "أتمتة المهام المتكررة وربط أدواتك بالذكاء الاصطناعي.", detail: "ذكاء اصطناعي توليدي، أتمتة مهام سير العمل، ربط APIs وبوتات ذكية لتحسين عملياتك." },
        { title: "برمجيات مخصصة", desc: "نحول عملياتك التجارية إلى حلول رقمية مكيّفة.", detail: "تحليل معمق، بنية قابلة للتوسع وتطوير تكراري مع تسليمات منتظمة واختبارات صارمة." },
        { title: "تصميم UI/UX", desc: "واجهات مصممة لتكون بسيطة وسريعة وفعّالة.", detail: "تصميم متمحور حول المستخدم، نمذجة تفاعلية، اختبارات قابلية الاستخدام وأنظمة تصميم متسقة." },
      ],
    },
    exp: {
      badge: "النظام التقني", h1a: "بنية تقنية", h1b: "متقنة.",
      sub: "نختار التقنيات الأنسب لكل مشروع — لا نفرض حلاً واحداً، بل نبني بنية تقنية مصممة لقيودك التجارية.",
      cats: [
        { desc: "تطبيقات iOS وأندرويد متعددة المنصات عالية الأداء مع وضع غير متصل." },
        { desc: "واجهات برمجية قوية وآمنة وقابلة للتوسع لجميع أنواع الأنظمة." },
        { desc: "واجهات حديثة وسريعة وسهلة الوصول على جميع الأجهزة." },
        { desc: "بنية تحتية سحابية، قواعد بيانات لحظية وتكاملات APIs." },
        { desc: "ذكاء اصطناعي توليدي، أتمتة العمليات ووكلاء ذكيون." },
      ],
      ctaH2: "لديك مشروع في ذهنك؟",
      ctaSub: "نختار معاً التقنيات المناسبة لمشروعك وميزانيتك.",
      ctaBtn: "تحدث عن مشروعك",
    },
    real: {
      badge: "مشاريعنا", h1a: "أنظمة مصممة", h1b: "لمشاكل حقيقية.",
      sub: "كل مشروع هو إجابة على مشكلة عمل حقيقية. اكتشف كيف حوّلنا عمليات عملائنا إلى حلول رقمية.",
      probLbl: "المشكلة", solLbl: "الحل",
      processBadge: "منهجيتنا", processH2: "من الفكرة إلى النظام الجاهز.",
      ctaBtn: "ابدأ مشروعاً",
      cases: [
        { type: "نظام ERP للمستشفيات", problem: "كان مستشفى يدير مرضاه ومخازنه وجداوله على ملفات Excel متفرقة.", solution: "نظام ERP يشمل القبول والسجلات الطبية وإدارة المخزون والفوترة.", result: "توفير 60% من الوقت الإداري منذ الشهر الأول." },
        { type: "إدارة الشركات", problem: "شركة صغيرة بدون رؤية واضحة على ماليتها ومشترياتها ومواردها البشرية.", solution: "نظام متكامل مع لوحات تحكم لحظية وتنبيهات تلقائية.", result: "قرارات تُتخذ بسرعة 3 أضعاف بفضل مركزية البيانات." },
        { type: "منصة النقل", problem: "شركة نقل بدون تتبع للأسطول ولا تحسين للرحلات.", solution: "منصة ويب وجوال مع تتبع GPS وتخطيط ذكي.", result: "تخفيض تكاليف الوقود بـ 22% وتحسين رضا العملاء." },
        { type: "نظام قطاع السيارات", problem: "شبكة مرائب بدون نظام موحد للعروض والإصلاحات والقطع.", solution: "تطبيق مهني مع بطاقات السيارة وعروض الأسعار التلقائية وإدارة المخزون.", result: "زيادة رقم الأعمال بـ 40% بفضل التتبع الكامل للتدخلات." },
        { type: "منصة الاستثمار", problem: "إدارة يدوية لملفات المشاريع والمستثمرين في شركة مالية.", solution: "بوابة آمنة لإدارة المحافظ والتقارير والتواصل.", result: "معالجة 5 أضعاف الملفات شهرياً بنفس الفريق." },
        { type: "تطبيق البناء والأشغال", problem: "استحالة متابعة أكثر من 30 ورشة في الوقت الفعلي.", solution: "تطبيق جوال غير متصل مع مزامنة وصور بإحداثيات وتقارير تلقائية.", result: "صفر تقارير ورقية، رؤية كاملة على جميع الورشات." },
      ],
      process: [
        { title: "فهم", desc: "تحليل الاحتياجات والعمليات التجارية. نقضي الوقت معك قبل كتابة أول سطر كود." },
        { title: "تصميم", desc: "البنية التقنية وتجربة المستخدم. كل قرار موثق ومصادق عليه معك." },
        { title: "تطوير", desc: "تطوير تكراري وتكاملات واختبارات صارمة. تسليمات منتظمة لمتابعة مستمرة." },
        { title: "نشر", desc: "إطلاق محكوم، دعم في التكيف وخطة تطوير طويلة المدى." },
      ],
    },
    about: {
      badge: "من نحن", h1: "HOSKA DEV.",
      sub: "شركة جزائرية لتطوير البرمجيات تدعم الشركات في تحولها الرقمي.",
      p1: "HOSKA DEV تدعم الشركات في تصميم وتطوير حلول برمجية مكيّفة مع واقعها التجاري.",
      p2: "مقرها الجزائر، يعمل فريقنا على أنظمة ERP معقدة وتطبيقات جوال واسعة الانتشار ومنصات ويب مهنية وأتمتة العمليات وتكاملات الذكاء الاصطناعي — لصالح الشركات الصغيرة والمتوسطة والمؤسسات الكبيرة في الجزائر.",
      p3: "نهجنا بسيط: نفهم قبل أن نبرمج. نقضي الوقت في تحليل عملياتك وقيودك وأهدافك قبل اقتراح البنية التقنية المناسبة. كل سطر كود في خدمة احتياج تجاري حقيقي.",
      bars: [
        { label: "ERP والإدارة" }, { label: "تطبيقات الجوال" },
        { label: "منصات الويب والSaaS" }, { label: "الأتمتة والذكاء الاصطناعي" },
      ],
      stat1val: "+50", stat1lbl: "مشروع تم تسليمه",
      stat2val: "+5", stat2lbl: "سنوات خبرة",
      stat3val: "مدينتان", stat3lbl: "في الجزائر",
      whyBadge: "لماذا HOSKA DEV", whyH2: "ما يميزنا.",
      why: [
        { title: "مخصص", desc: "لا حلول عامة مفروضة. كل نظام مصمم لعملياتك الخاصة." },
        { title: "رؤية تجارية", desc: "نفهم المشكلة قبل تطوير الحل." },
        { title: "بنية قابلة للتوسع", desc: "أنظمة مصممة لمواكبة نموك دون إعادة بناء مكلفة." },
        { title: "الدعم المستمر", desc: "علاقة دائمة ما بعد التسليم. نبقى شريكاً لك." },
      ],
      ctaBtn: "اعمل معنا",
    },
    contact: {
      badge: "تواصل معنا", h1: "دعنا نتحدث عن مشروعك.",
      sub: "صف لنا احتياجك. سنرد عليك خلال 24 ساعة لنناقش الجدوى ونحدد موعد اتصال.",
      responseLbl: "وقت الرد",
      responseText: "نرد على جميع الطلبات خلال 24 ساعة عمل.",
      responseText2: "يُحدد اتصال أولي لفهم احتياجاتك بشكل أفضل قبل أي اقتراح.",
      nom: "الاسم الكامل", nomPh: "اسمك",
      entreprise: "الشركة", entreprisePh: "اسم شركتك",
      email: "البريد المهني", emailPh: "email@company.com",
      phone: "الهاتف", phonePh: "+213 5XX XXX XXX",
      typeLbl: "نوع المشروع", typePh: "اختر...",
      budgetLbl: "الميزانية التقديرية", budgetPh: "اختر...",
      besoinLbl: "صف احتياجك",
      besoinPh: "اصف مشروعك باختصار، عملياتك الحالية وما تريد تحسينه...",
      projectTypes: ["نظام ERP / الإدارة", "تطبيق جوال", "منصة ويب", "الأتمتة / الذكاء الاصطناعي", "برمجيات مخصصة", "تصميم UI/UX", "أخرى"],
      budgets: ["أقل من 500,000 دج", "500,000 – 1,000,000 دج", "1,000,000 – 3,000,000 دج", "3,000,000 – 10,000,000 دج", "أكثر من 10,000,000 دج"],
      btnEmail: "إرسال بالبريد الإلكتروني", btnWa: "إرسال عبر واتساب",
      sentH2: "تم الإرسال!", sentSub: "فريقنا سيتصل بك خلال 24 ساعة.",
    },
    footer: {
      tagline: "برمجيات تُحرّك الأعمال.",
      desc: "حلول برمجية مخصصة للشركات الجزائرية.",
      navLabel: "التنقل", servicesLabel: "الخدمات",
      rights: "جميع الحقوق محفوظة.",
      services: ["ERP والإدارة", "تطبيقات الجوال", "منصات الويب", "الأتمتة والذكاء الاصطناعي", "برمجيات مخصصة", "تصميم UI/UX"],
    },
  },
};
