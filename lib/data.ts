// ============================================================
// DONNÉES DU SITE — Landais Cordiste & Élagueur, La Flèche (72)
// ------------------------------------------------------------
// PHOTOS : toutes les URLs pointent vers le CDN Unsplash.
// Chaque entrée indique en commentaire la recherche Unsplash
// exacte pour la remplacer par une photo encore plus ciblée
// (unsplash.com → recherche → clic droit sur l'image → copier
// l'URL images.unsplash.com et coller ici).
// ============================================================

export const CONTACT = {
  phone: "06 77 47 41 31",
  phoneHref: "tel:+33677474131",
  email: "landais.cordiste.elagueur@gmail.com",
  ville: "La Flèche (72)",
};

// --- Photos -------------------------------------------------
const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const IMAGES = {
  // Recherche : "arborist tree climbing rope professional" / "tree surgeon climbing"
  hero: u("photo-1513836279014-a89f7a76ae86", 2000),
  // Recherche : "tree pruning professional arborist"
  elagage: u("photo-1502082553048-f009c37129b9", 900),
  // Recherche : "tree felling chainsaw professional forest"
  abattage: u("photo-1542273917363-3b1817f69a2d", 900),
  // Recherche : "climbing harness rope arborist equipment"
  cordiste: u("photo-1448375240586-882707db888b", 900),
  // Recherche : "wood chipper machine branches"
  broyage: u("photo-1473448912268-2022ce9509d8", 900),
  // Recherche : "tree care treatment bark"
  soins: u("photo-1518495973542-4542c06a5843", 900),
  // Recherche : "forest clearing brush cutting"
  debroussaillage: u("photo-1441974231531-c6227db76b6e", 900),
  // Recherche : "forest canopy green light"
  canopee: u("photo-1523712999610-f77fbcfc3843", 1600),
};

// --- Services -----------------------------------------------
export type Service = {
  slug: string;
  titre: string;
  description: string;
  points: string[];
  image: string;
  icone: "elagage" | "abattage" | "cordiste" | "broyage" | "soins" | "debroussaillage";
};

export const SERVICES: Service[] = [
  {
    slug: "elagage",
    titre: "Élagage & taille",
    description:
      "Une taille raisonnée qui respecte la physiologie de l'arbre et sécurise votre terrain.",
    points: ["Réduction de couronne", "Dégagement de bâtiments et lignes", "Taille douce"],
    image: IMAGES.elagage,
    icone: "elagage",
  },
  {
    slug: "abattage",
    titre: "Abattage",
    description:
      "Abattage maîtrisé, même au-dessus d'une toiture, d'une serre ou d'un jardin aménagé.",
    points: ["Abattage directionnel", "Milieu contraint", "Démontage pièce par pièce"],
    image: IMAGES.abattage,
    icone: "abattage",
  },
  {
    slug: "cordiste",
    titre: "Élagage cordiste",
    description:
      "La grimpe sur corde permet d'intervenir là où aucune nacelle ne passe, sans abîmer le sol.",
    points: ["Technique de grimpe certifiée", "Accès difficiles", "Zones inaccessibles aux nacelles"],
    image: IMAGES.cordiste,
    icone: "cordiste",
  },
  {
    slug: "broyage",
    titre: "Broyage & déchiquetage",
    description:
      "Vos branchages valorisés sur place : un chantier propre, sans aller-retour en déchetterie.",
    points: ["Broyage sur place", "Évacuation des rémanents", "Paillage offert"],
    image: IMAGES.broyage,
    icone: "broyage",
  },
  {
    slug: "soins",
    titre: "Soins aux arbres",
    description:
      "Diagnostic et traitements pour prolonger la vie de vos sujets remarquables.",
    points: ["Diagnostic phytosanitaire", "Traitements adaptés", "Câblage de soutien"],
    image: IMAGES.soins,
    icone: "soins",
  },
  {
    slug: "debroussaillage",
    titre: "Débroussaillage",
    description:
      "Remise au propre de parcelles enfrichées, y compris en pente ou en zone naturelle.",
    points: ["Entretien de parcelles", "Zones naturelles", "Accès difficiles"],
    image: IMAGES.debroussaillage,
    icone: "debroussaillage",
  },
];

// --- Réalisations -------------------------------------------
export type Categorie = "Élagage" | "Abattage" | "Cordiste";

export type Realisation = {
  titre: string;
  lieu: string;
  categorie: Categorie;
  image: string;
};

export const REALISATIONS: Realisation[] = [
  { titre: "Réduction de couronne — chêne centenaire", lieu: "La Flèche", categorie: "Élagage", image: IMAGES.elagage },
  { titre: "Démontage pièce par pièce au-dessus d'une toiture", lieu: "Le Mans", categorie: "Abattage", image: IMAGES.abattage },
  { titre: "Grimpe sur peuplier de 28 m — accès impossible en nacelle", lieu: "Saumur", categorie: "Cordiste", image: IMAGES.cordiste },
  { titre: "Taille douce d'un alignement de tilleuls", lieu: "Baugé-en-Anjou", categorie: "Élagage", image: IMAGES.soins },
  { titre: "Abattage directionnel en lisière de forêt", lieu: "Château-du-Loir", categorie: "Abattage", image: IMAGES.debroussaillage },
  { titre: "Dégagement de ligne électrique sur corde", lieu: "La Flèche", categorie: "Cordiste", image: IMAGES.canopee },
];

// --- Témoignages --------------------------------------------
export const TEMOIGNAGES = [
  {
    nom: "M. Dupont",
    ville: "La Flèche",
    note: 5,
    texte:
      "Un pin penchait dangereusement vers la maison après la tempête. Appelé le lundi, intervention le mercredi matin. Travail propre, terrain nettoyé, et des explications claires à chaque étape. Je recommande sans hésiter.",
  },
  {
    nom: "Mme Martin",
    ville: "Saumur",
    note: 5,
    texte:
      "Élagage de mes 5 arbres fruitiers avec de vrais conseils sur la taille et les périodes à respecter. Prix correct annoncé dès le devis, rien de plus à payer à la fin. Mes pommiers n'ont jamais été aussi beaux.",
  },
  {
    nom: "M. Leroux",
    ville: "Le Mans",
    note: 5,
    texte:
      "Abattage d'un grand chêne coincé entre la maison et le garage du voisin. Démontage pièce par pièce sur corde, pas une tuile touchée. Impressionnant de maîtrise du début à la fin.",
  },
];

// --- Blog ----------------------------------------------------
export const ARTICLES = [
  {
    slug: "quand-elaguer-ses-arbres",
    titre: "Quand faire élaguer ses arbres ? Le guide complet",
    extrait:
      "Hiver, été, montée de sève… chaque essence a sa période idéale. Le calendrier d'élagage pour la Sarthe, arbre par arbre.",
    date: "12 juin 2026",
    lecture: "6 min",
    image: IMAGES.canopee,
    tag: "Conseils",
  },
  {
    slug: "cordiste-vs-nacelle",
    titre: "Élagage cordiste vs nacelle : quelle technique choisir ?",
    extrait:
      "Coût, accès, impact sur le terrain : on compare honnêtement les deux méthodes pour vous aider à choisir la bonne.",
    date: "28 mai 2026",
    lecture: "5 min",
    image: IMAGES.cordiste,
    tag: "Technique",
  },
  {
    slug: "arbre-dangereux-comment-reagir",
    titre: "Arbre dangereux : comment réagir rapidement ?",
    extrait:
      "Branche fendue, arbre penché après un coup de vent : les bons réflexes, ce qu'il ne faut surtout pas faire, et qui appeler.",
    date: "9 mai 2026",
    lecture: "4 min",
    image: IMAGES.abattage,
    tag: "Urgence",
  },
];

// --- Zone d'intervention ------------------------------------
export const VILLES = [
  { nom: "La Flèche", detail: "Siège de l'entreprise", principale: true },
  { nom: "Le Mans", detail: "≈ 45 min", principale: false },
  { nom: "Saumur", detail: "≈ 40 min", principale: false },
  { nom: "Château-du-Loir", detail: "≈ 30 min", principale: false },
  { nom: "Baugé-en-Anjou", detail: "≈ 20 min", principale: false },
];

export const NAV_LINKS = [
  { label: "Accueil", href: "#accueil" },
  { label: "Services", href: "#services" },
  { label: "Réalisations", href: "#realisations" },
  { label: "Blog", href: "#blog" },
];
