// Configuration du portfolio
const config = {
  // Informations personnelles
  personalInfo: {
    name: "Votre Nom",
    jobTitle: "Développeur Web",
    email: "votre.email@exemple.com",
    location: "Ville, Pays",
    about: "Une brève description de vous et de vos compétences.",
    avatar: "photo_large.jpeg",
    resume: "lien-vers-votre-cv.pdf"
  },

  // Réseaux sociaux
  socialLinks: [
    {
      name: "GitHub",
      icon: "lucide:github",
      url: "https://github.com/votre-username"
    },
    {
      name: "LinkedIn",
      icon: "lucide:linkedin",
      url: "https://linkedin.com/in/votre-username"
    },
    {
      name: "Twitter",
      icon: "lucide:twitter",
      url: "https://twitter.com/votre-username"
    }
  ],

  // Compétences
  skills: [
    {
      category: "Développement Frontend",
      items: ["HTML", "CSS", "JavaScript", "React", "Vue.js"]
    },
    {
      category: "Développement Backend",
      items: ["Node.js", "Express", "MongoDB", "PostgreSQL"]
    },
    {
      category: "Outils",
      items: ["Git", "Webpack", "Docker", "Figma"]
    }
  ],

  // Projets
  projects: [
    {
      title: "Projet 1",
      description: "Description du projet 1",
      tags: ["React", "Node.js", "MongoDB"],
      image: "projet1.jpg",
      links: [
        {
          name: "Voir en ligne",
          url: "#"
        },
        {
          name: "Code source",
          url: "#"
        }
      ]
    }
  ],

  // Expérience professionnelle
  experience: [
    {
      role: "Développeur Web",
      company: "Nom de l'entreprise",
      period: "2020 - Présent",
      description: "Description des responsabilités et réalisations."
    }
  ],

  // Éducation
  education: [
    {
      degree: "Diplôme",
      institution: "Nom de l'établissement",
      period: "2016 - 2020"
    }
  ],

  // Paramètres des effets
  effects: {
    particles: {
      enable: true,
      density: 80,
      color: "#7c5cff", // Couleur d'accent par défaut
      opacity: 0.5
    },
    animations: {
      enable: true,
      scroll: true,
      hover: true
    }
  },

  // Paramètres du formulaire de contact
  contact: {
    emailService: {
      serviceId: "votre_service_id",
      templateId: "votre_template_id",
      publicKey: "votre_cle_publique"
    },
    successMessage: "Merci pour votre message ! Je vous répondrai dès que possible.",
    errorMessage: "Une erreur s'est produite. Veuillez réessayer plus tard."
  }
};

// Export pour utilisation dans d'autres fichiers
if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
  module.exports = config;
} else {
  window.portfolioConfig = config;
}
