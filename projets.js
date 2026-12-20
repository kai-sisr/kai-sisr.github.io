/* ==========================================================
   LISTE DES PROJETS
   Pour ajouter un projet : copie un bloc { ... }, colle-le dans la liste
   et change les textes. Mets tes captures dans assets/img/.
   categorie : "reseau", "systeme", "dev", "securite" ou "web"
   ========================================================== */

const PROJETS = [
  {
    titre: "Mon portfolio en ligne",
    categorie: "web",
    date: "Décembre 2026",
    icone: "🌐",
    image: "", // ex. "assets/img/portfolio.png"
    resume: "Conception, développement et mise en ligne de ce site pour présenter mon parcours, mes projets et mes ressources CCF.",
    technos: ["HTML5", "CSS3", "JavaScript", "Git", "GitHub Pages"],
    contexte: "Projet demandé en première année de BTS SIO : chaque étudiant doit créer et publier son portfolio, puis le tenir à jour pendant les deux ans de formation. Il sert aussi de support pour l'épreuve E5.",
    objectifs: [
      "Présenter mon profil, ma formation, mes projets et mes compétences",
      "Rendre les ressources CCF faciles à trouver",
      "Avoir un site rapide, responsive (ordinateur et téléphone) et simple à mettre à jour",
    ],
    etapes: [
      "Analyse du barème et choix de la structure : une page par attente du professeur",
      "Maquette et charte graphique : thème sombre / clair, couleurs bleu et cyan",
      "Développement en HTML, CSS et JavaScript sans framework",
      "Les projets sont stockés dans un fichier JavaScript séparé pour pouvoir en ajouter facilement",
      "Versionnement avec Git et publication gratuite sur GitHub Pages",
    ],
    resultat: "Un site en ligne accessible à tous, que je mets à jour à chaque nouveau projet.",
    appris: "Structurer un site sur plusieurs pages, utiliser CSS Grid et Flexbox, rendre un site responsive, utiliser Git et publier un site sur Internet.",
    competences: ["Développer la présence en ligne de l'organisation", "Organiser son développement professionnel", "Travailler en mode projet"],
    captures: [
      { src: "", legende: "Page d'accueil" },
      { src: "", legende: "Version téléphone" },
    ],
    lien: "",     // lien vers le site ou le dépôt GitHub
  },
  {
    titre: "Stage CPAM · Déploiement et support des postes",
    categorie: "systeme",
    date: "Mai → juin 2026 · 7 semaines",
    icone: "🏥",
    image: "",
    resume: "Stage de 7 semaines au service informatique de la CPAM de Montauban : installation de postes, gestion de parc et assistance aux agents.",
    technos: ["Windows", "Gestion de parc", "Support utilisateurs"],
    contexte: "Stage effectué du 11 mai au 26 juin 2026 à la Caisse Primaire d'Assurance Maladie de Montauban.",
    objectifs: [
      "Installer, configurer et mettre en place des postes informatiques",
      "Tenir à jour le parc informatique",
      "Assister et dépanner les agents des différents services",
    ],
    etapes: [],
    resultat: "",
    appris: "",
    competences: ["Gérer le patrimoine informatique", "Répondre aux incidents et aux demandes d'assistance et d'évolution", "Mettre à disposition des utilisateurs un service informatique"],
    captures: [{ src: "", legende: "Poste préparé" }, { src: "", legende: "Outil de gestion de parc (anonymisé)" }],
    lien: "",
  },
  {
    titre: "Stage Mmicro · Maintenance et câblage réseau",
    categorie: "reseau",
    date: "2024 · 1 mois",
    icone: "🔌",
    image: "",
    resume: "Stage d'un mois chez Mmicro à Valdahon : maintenance de postes, câblage réseau et diagnostic de pannes.",
    technos: ["Câblage RJ45", "Matériel PC", "Windows", "Diagnostic"],
    contexte: "Stage réalisé pendant mon bac pro Systèmes Numériques chez Mmicro, une entreprise de services informatiques à Valdahon.",
    objectifs: [
      "Installer, configurer et entretenir des postes informatiques",
      "Participer au câblage réseau et à la mise en place d'équipements",
      "Diagnostiquer et résoudre des pannes matérielles et logicielles",
    ],
    etapes: [],
    resultat: "",
    appris: "",
    competences: ["Gérer le patrimoine informatique", "Répondre aux incidents et aux demandes d'assistance et d'évolution"],
    captures: [{ src: "", legende: "Baie de brassage" }, { src: "", legende: "Intervention sur un poste" }],
    lien: "",
  },
];
