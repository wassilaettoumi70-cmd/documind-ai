export const currentUser = {
  name: "Yasmine Alaoui",
  initials: "YA",
  plan: "Plan gratuit",
};

export const projects = [
  { id: 1, name: "Mémoire de fin d'études", count: 8, color: "text-primary" },
  { id: 2, name: "Recherche marketing", count: 4, color: "text-emerald-500" },
  { id: 3, name: "Documents personnels", count: 3, color: "text-orange-400" },
];

export const storage = { used: 1.2, total: 5 };



export const currentDocument = {
  id: 1,
  title: "L'intelligence artificielle dans l'éducation.pdf",
  coverTitle: "L'INTELLIGENCE ARTIFICIELLE DANS L'ÉDUCATION",
  summary: {
    short: [
      {
        title: "Transformation de l'apprentissage",
        text: "L'IA personnalise les parcours éducatifs en adaptant le contenu au niveau et au rythme de chaque étudiant.",
      },
      {
        title: "Rôle de l'enseignant",
        text: "L'enseignant devient un guide qui accompagne les étudiants, pendant que l'IA automatise les tâches répétitives.",
      },
      {
        title: "Défis et éthique",
        text: "Protection des données, biais des algorithmes et égalité d'accès restent des enjeux majeurs.",
      },
    ],
    long: [
      {
        title: "Transformation de l'apprentissage",
        text: "L'IA personnalise les parcours éducatifs en adaptant le contenu au niveau et au rythme de chaque étudiant. Les plateformes adaptatives analysent les réponses pour proposer des exercices ciblés.",
      },
      {
        title: "Rôle de l'enseignant",
        text: "L'enseignant devient un guide qui accompagne les étudiants. L'IA automatise la correction, le suivi des progrès et la création de supports pédagogiques.",
      },
      {
        title: "Outils et applications",
        text: "Assistants virtuels, correction automatique, traduction et tuteurs intelligents sont déjà utilisés dans de nombreux établissements.",
      },
      {
        title: "Défis et éthique",
        text: "Protection des données personnelles, biais des algorithmes, dépendance à la technologie et égalité d'accès restent des enjeux majeurs.",
      },
    ],
  },
};


export const documents = [
  { id: 1, title: "L'intelligence artificielle dans l'éducation.pdf", projectId: 1, date: "2026-11-30", pages: 42 },
  { id: 2, title: "Méthodologie de recherche.pdf", projectId: 1, date: "2026-11-27", pages: 28 },
  { id: 3, title: "Étude de marché 2026.pdf", projectId: 2, date: "2026-11-25", pages: 56 },
  { id: 4, title: "Analyse des concurrents.pdf", projectId: 2, date: "2026-11-20", pages: 19 },
  { id: 5, title: "Contrat de location.pdf", projectId: 3, date: "2026-11-15", pages: 6 },
  { id: 6, title: "Bibliographie finale.pdf", projectId: 1, date: "2026-11-10", pages: 12 },
];