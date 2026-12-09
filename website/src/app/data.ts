import { Database, Smartphone, Globe, Zap, Code2, Layers, Settings, Building2, TrendingUp, Shield } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface Solution { n: string; Icon: LucideIcon; title: string; desc: string; detail: string; tags: string[]; }
export interface Tech { name: string; cat: string; c: string; }
export interface Case { type: string; problem: string; solution: string; result: string; c: string; tags: string[]; }
export interface ProcessStep { n: string; title: string; desc: string; }
export interface Why { title: string; desc: string; Icon: LucideIcon; }

export const SOLUTIONS: Solution[] = [
  { n: "01", Icon: Database, title: "ERP & systèmes de gestion", desc: "Centralisez vos opérations, vos données et vos équipes dans un seul système.", detail: "ERP complets sur mesure couvrant stocks, comptabilité, RH, achats et production — avec tableaux de bord temps réel.", tags: ["Gestion", "Reporting", "Multi-sites"] },
  { n: "02", Icon: Smartphone, title: "Applications mobiles", desc: "Des applications Android et iOS conçues autour de vos utilisateurs.", detail: "Développement cross-platform avec Flutter. Mode hors-ligne, synchronisation et publication sur Google Play & App Store.", tags: ["Flutter", "iOS", "Android"] },
  { n: "03", Icon: Globe, title: "Plateformes web", desc: "Des plateformes métier robustes, évolutives et adaptées à vos processus.", detail: "Full-stack React + Laravel. Dashboards, portails clients, back-offices et SaaS multi-tenant sécurisés.", tags: ["React", "Laravel", "SaaS"] },
  { n: "04", Icon: Zap, title: "Automatisation & IA", desc: "Automatisez les tâches répétitives et connectez vos outils grâce à l'IA.", detail: "IA générative, automatisation de workflows, connexion d'APIs tierces et bots intelligents pour optimiser vos processus.", tags: ["IA", "APIs", "Workflows"] },
  { n: "05", Icon: Code2, title: "Logiciels sur mesure", desc: "Nous transformons vos processus métier en solutions digitales adaptées.", detail: "Analyse approfondie, architecture scalable et développement itératif avec livraisons régulières et tests rigoureux.", tags: ["Sur mesure", "Intégration", "B2B"] },
  { n: "06", Icon: Layers, title: "UI/UX Design", desc: "Des interfaces pensées pour être simples, rapides et efficaces.", detail: "Design centré utilisateur, prototypage interactif, tests d'utilisabilité et systèmes de design cohérents.", tags: ["Design", "UX", "Prototypage"] },
];

export const TECH: Tech[] = [
  { name: "Flutter", cat: "Mobile", c: "#54C5F8" },
  { name: "Laravel", cat: "Backend", c: "#FF5A5F" },
  { name: "React", cat: "Frontend", c: "#61DAFB" },
  { name: "Firebase", cat: "Cloud", c: "#FFCA28" },
  { name: "Node.js", cat: "Backend", c: "#6CC24A" },
  { name: "AI & ML", cat: "Intelligence", c: "#B060FF" },
  { name: "Automation", cat: "Workflows", c: "#F59E0B" },
  { name: "REST APIs", cat: "Intégration", c: "#34D399" },
  { name: "Cloud", cat: "Infrastructure", c: "#60A5FA" },
];

export const CASES: Case[] = [
  { type: "ERP Hospitalier", problem: "Un hôpital gérait patients, stocks et plannings sur des fichiers Excel éparpillés.", solution: "ERP couvrant admissions, dossiers médicaux, gestion des stocks et facturation.", result: "Gain de temps administratif de 60% dès le premier mois.", c: "#4f46e5", tags: ["ERP", "Santé", "Web"] },
  { type: "Gestion d'Entreprise", problem: "Une PME sans visibilité sur ses finances, achats et ressources humaines.", solution: "Système intégré avec tableaux de bord temps réel et alertes automatiques.", result: "Décisions prises 3x plus rapidement grâce à la centralisation.", c: "#0891b2", tags: ["ERP", "Finance", "RH"] },
  { type: "Plateforme Transport", problem: "Aucun suivi de flotte ni d'optimisation des tournées pour une entreprise de transport.", solution: "Plateforme web + mobile avec tracking GPS et planification intelligente.", result: "Réduction des coûts carburant de 22% et meilleure satisfaction client.", c: "#059669", tags: ["Mobile", "Web", "GPS"] },
  { type: "Système Automobile", problem: "Un réseau de garages sans système unifié pour devis, réparations et pièces.", solution: "Application métier avec fiches véhicule, devis automatisés et gestion stocks.", result: "+40% de CA grâce à la traçabilité complète des interventions.", c: "#d97706", tags: ["Métier", "Mobile", "Web"] },
  { type: "Plateforme Investissement", problem: "Gestion manuelle des dossiers de projets et d'investisseurs dans une société financière.", solution: "Portail sécurisé avec gestion de portefeuille, reporting et communication.", result: "Traitement de 5x plus de dossiers par mois avec le même effectif.", c: "#9400FF", tags: ["Fintech", "Web", "Sécurité"] },
  { type: "Application BTP", problem: "Impossible de suivre l'avancement de 30+ chantiers en temps réel.", solution: "Application mobile hors-ligne avec sync, photos géolocalisées et rapports auto.", result: "Zéro rapport papier, visibilité totale sur tous les chantiers.", c: "#be185d", tags: ["Mobile", "BTP", "Offline"] },
];

export const PROCESS: ProcessStep[] = [
  { n: "01", title: "Comprendre", desc: "Analyse du besoin et des processus métier. Nous passons du temps avec vous avant d'écrire la première ligne de code." },
  { n: "02", title: "Concevoir", desc: "Architecture technique, UX/UI et expérience utilisateur. Chaque décision est documentée et validée avec vous." },
  { n: "03", title: "Développer", desc: "Développement itératif, intégrations et tests rigoureux. Livraisons régulières pour un suivi constant." },
  { n: "04", title: "Déployer", desc: "Mise en production maîtrisée, accompagnement à la prise en main et plan d'évolution long terme." },
];

export const WHY: Why[] = [
  { title: "Sur mesure", desc: "Aucune solution générique imposée. Chaque système est conçu pour vos processus.", Icon: Settings },
  { title: "Vision métier", desc: "Nous comprenons le problème avant de développer la solution.", Icon: Building2 },
  { title: "Architecture évolutive", desc: "Des systèmes conçus pour accompagner votre croissance sans refonte coûteuse.", Icon: TrendingUp },
  { title: "Accompagnement", desc: "Une relation durable au-delà de la livraison. Nous restons partenaires.", Icon: Shield },
];
