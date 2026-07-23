export interface Project {
  id: number
  title: string
  shortDescription: string
  fullDescription: string
  image: string
  category: string
  tags: string[]
}

export const projects: Project[] = [
  {
    id: 1,
    title: "E-Commerce Dashboard",
    shortDescription: "Interface d'administration complète pour gestion de boutique.",
    fullDescription: "Une application complète de gestion e-commerce comprenant le suivi des commandes, la gestion des stocks, des graphiques analytiques en temps réel et un système de gestion des clients.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
    category: "Web App",
    tags: ["React", "Tailwind", "TypeScript"]
  },
  {
    id: 2,
    title: "Application Mobile Santé",
    shortDescription: "Suivi quotidien des habitudes de vie et de nutrition.",
    fullDescription: "Application dédiée au bien-être permettant aux utilisateurs de suivre leur consommation d'eau, leurs séances de sport, leur sommeil et d'obtenir des conseils personnalisés.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80",
    category: "Mobile",
    tags: ["React Native", "Health"]
  },
  {
    id: 3,
    title: "Plateforme SaaS Analytics",
    shortDescription: "Visualisation de métriques de performance web en direct.",
    fullDescription: "Outil d'analyse web permettant de visualiser le trafic, le taux de conversion et les comportements utilisateurs avec des rapports exportables et configurables.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
    category: "SaaS",
    tags: ["Analytics", "Recharts", "UI/UX"]
  },
  {
    id: 4,
    title: "Portfolio Interactif 3D",
    shortDescription: "Site vitrine moderne intégrant des éléments visuels 3D.",
    fullDescription: "Portfolio haute performance utilisant le rendu WebGL pour offrir une expérience immersive aux visiteurs avec des animations fluides et interactives.",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80",
    category: "Design",
    tags: ["Three.js", "Animation"]
  },
  {
    id: 5,
    title: "Gestionnaire de Tâches Agile",
    shortDescription: "Outil collaboratif de gestion de projet type Kanban.",
    fullDescription: "Application de productivité permettant la création de tableaux Kanban, l'assignation de tâches, la gestion de milestones et la collaboration d'équipe en direct.",
    image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=600&q=80",
    category: "Productivité",
    tags: ["Drag & Drop", "Agile"]
  },
  {
    id: 6,
    title: "Réseau Social Développeurs",
    shortDescription: "Communauté de partage de snippets et d'entraide.",
    fullDescription: "Espace communautaire où les développeurs peuvent partager des extraits de code, poser des questions techniques et collaborer sur des projets open-source.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80",
    category: "Communauté",
    tags: ["API", "Social"]
  }
]