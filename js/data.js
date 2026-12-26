export const SITE_CONFIG = {
  brandName: "SYTECH Digital Business",
  slogan: "Apprends. Entreprends. Évolue.",
  whatsappPhone: "+221 77 241 79 18",
  whatsappRaw: "221772417918",
  whatsappMessage:
    "Bonjour, je souhaite obtenir des informations sur vos formations et eBooks SYTECH Digital Business.",
  get whatsappUrl() {
    return `https://wa.me/${this.whatsappRaw}?text=${encodeURIComponent(this.whatsappMessage)}`;
  },
  facebookUrl: "https://www.facebook.com/profile.php?id=61597222271690",
  chariowStoreUrl: "https://ssjeukly.mychariow.com",
  packWebUrl: "https://ssjeukly.mychariow.com/prd_crqq1hvq",
  packWebImage:
    "https://assets.chariowcdn.com/assets/store_45p0bnhgd7g3/F0jpiaydaOoE2kDnnMqGdCAc3bmxRz3xF6Uxip0W.jpg",
};

export const CATEGORIES = [
  { id: "all", label: "Toutes les ressources" },
  { id: "web", label: "Développement Web" },
  { id: "informatique", label: "Informatique" },
  { id: "securite", label: "Cybersécurité" },
  { id: "business", label: "Business Digital" },
];

export const PRODUCTS = [
  {
    id: "developpement-web",
    category: "web",
    titre: "Développement Web – Pack de Formation",
    sousTitre: "De débutant à créateur de sites web",
    description:
      "Le pack complet pour apprendre HTML5, CSS3, JavaScript, PHP, Python, React JS, No-Code et coder plus vite avec l'IA.",
    prix: 1200,
    image: SITE_CONFIG.packWebImage,
    imageAlt:
      "Couverture officielle — Pack complet de formation Développement Web — SYTECH Digital Business",
    url: SITE_CONFIG.packWebUrl,
    badge: "🌐 Développement Web",
    points: [
      "7 modules complets",
      "E-book PDF + formations vidéo",
      "Accès à vie",
    ],
  },
  {
    id: "protection-vie-privee",
    category: "securite",
    titre: "Protection de la vie privée dans le monde numérique",
    sousTitre: "Sécurise tes données et navigue en sécurité",
    description:
      "Le guide pratique pour protéger vos données personnelles, sécuriser vos comptes et naviguer en toute sécurité sur Internet.",
    prix: 1200,
    image:
      "https://assets.chariowcdn.com/assets/store_45p0bnhgd7g3/HWvnKdlKbaf025VUTpfGQMg8HcRv0SJ0D8AYVyTO.jpg",
    imageAlt:
      "Protection de la vie privée dans le monde numérique — SYTECH Digital Business",
    url: "https://ssjeukly.mychariow.com/prd_thf9h29r",
    badge: "🔐 Cybersécurité",
    points: [
      "9 modules de formation",
      "Guide PDF pratique",
      "Accessible aux débutants",
    ],
  },
  {
    id: "informatique-windows-11",
    category: "informatique",
    titre: "Informatique – Windows 11 : de débutant à Pro",
    sousTitre: "Apprendre et maîtriser les bases de Windows 11",
    description:
      "Un e-book illustré pour maîtriser l'ordinateur, Windows 11, Internet, la gestion des fichiers et les logiciels essentiels.",
    prix: 1000,
    image:
      "https://assets.chariowcdn.com/assets/store_45p0bnhgd7g3/pd7VkNPzfCkmFyacLXZz3QW5Cfb6oXutl56nwZ84.jpg",
    imageAlt:
      "Informatique Windows 11 : de débutant à Pro — SYTECH Digital Business",
    url: "https://ssjeukly.mychariow.com/prd_67fmqf1t",
    badge: "💻 Informatique",
    points: [
      "De zéro à autonome",
      "Pas à pas et illustré",
      "Word, Excel, PowerPoint",
    ],
  },
  {
    id: "debuter-business-digital",
    category: "business",
    titre: "Débuter dans le business digital",
    sousTitre: "Guide pratique pour débutants",
    description:
      "Découvrez le business digital et les premières étapes pour lancer votre activité en ligne et réussir votre projet numérique.",
    prix: 1000,
    image:
      "https://assets.chariowcdn.com/assets/store_45p0bnhgd7g3/DW8V6RwfEoKi0uF4KEpmDJLiyz89dHAcOqFAykm9.jpg",
    imageAlt:
      "Débuter dans le business digital — SYTECH Digital Business",
    url: "https://ssjeukly.mychariow.com/prd_erysetvl",
    badge: "🚀 Business en ligne",
    points: [
      "Idéal pour débutants",
      "Guide PDF pratique",
      "Marketing & vente en ligne",
    ],
  },
];

export const DOMAINS = [
  {
    icone: "🌐",
    titre: "Développement Web",
    description:
      "HTML5, CSS3, JavaScript, PHP, Python, React JS, No-Code et IA : créez vos propres sites web.",
    lien: "#developpement-web",
  },
  {
    icone: "💻",
    titre: "Informatique & Windows 11",
    description:
      "Ordinateur, fichiers, Internet, e-mails, Word, Excel et PowerPoint : devenez autonome.",
    lien: "#produit-informatique-windows-11",
  },
  {
    icone: "🔐",
    titre: "Sécurité numérique",
    description:
      "Données personnelles, mots de passe, réseaux sociaux et arnaques en ligne : protégez-vous.",
    lien: "#produit-protection-vie-privee",
  },
  {
    icone: "🚀",
    titre: "Business digital",
    description:
      "Marketing digital, vente en ligne et stratégies : faites vos premiers pas en ligne.",
    lien: "#produit-debuter-business-digital",
  },
];

export const WEB_MODULES = [
  {
    icon: "🌐",
    title: "HTML5 & CSS3",
    desc: "Structurez et stylisez des pages web modernes et responsives.",
  },
  {
    icon: "⚡",
    title: "JavaScript",
    desc: "Rendez vos pages interactives et dynamiques.",
  },
  {
    icon: "🐘",
    title: "PHP",
    desc: "Créez des sites dynamiques côté serveur.",
  },
  {
    icon: "🐍",
    title: "Python",
    desc: "Maîtrisez les bases de la programmation.",
  },
  {
    icon: "⚛️",
    title: "React JS, Redux & API",
    desc: "Construisez des interfaces web modernes et puissantes.",
  },
  {
    icon: "🧩",
    title: "No-Code",
    desc: "Réalisez des sites internet sans écrire une ligne de code.",
  },
  {
    icon: "🤖",
    title: "GitHub Copilot & IA",
    desc: "Codez plus vite grâce à l'intelligence artificielle.",
  },
  {
    icon: "🚀",
    title: "Projets concrets",
    desc: "Apprenez étape par étape avec des mises en pratique réelles.",
  },
];

export const TARGET_AUDIENCE = [
  {
    icon: "🌱",
    title: "Débutants curieux",
    desc: "Vous voulez découvrir le développement web sans vous perdre.",
  },
  {
    icon: "🎓",
    title: "Étudiants & passionnés",
    desc: "Vous aimez l'informatique et souhaitez aller plus loin.",
  },
  {
    icon: "💻",
    title: "Futurs développeurs",
    desc: "Vous préparez votre entrée dans le métier.",
  },
  {
    icon: "📈",
    title: "Compétences numériques",
    desc: "Vous voulez renforcer votre profil professionnel.",
  },
];

export const FORMAT_FEATURES = [
  "E-book PDF téléchargeable après achat",
  "Lisible sur téléphone et ordinateur",
  "Accès à vie aux formations vidéo",
  "Apprentissage progressif, même si vous débutez",
  "Des projets concrets pour pratiquer",
];
