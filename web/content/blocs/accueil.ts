import type { BlocDef, PageBlocs } from "./types";

const s = (cle: string, label: string, aide: string, defaut: string): BlocDef => ({
  cle,
  label,
  type: "simple",
  aide,
  defaut,
});
const r = (cle: string, label: string, aide: string): BlocDef => ({ cle, label, type: "riche", aide });

const SEO = "Référencement (Google)";
const ENTREE = "Ouverture (bandeau bleu)";
const DIAG = "Le diagnostic central";
const ELLIPSE = "Le point aveugle : l’ellipse méthodologique";
const RUPTURE = "La rupture épistémologique";
const SOCLE = "Carte « Maât : une matrice pour reconstruire l’ordre »";
const SCIENCE = "Carte « La Science Métamoderne »";
const DIPTYQUE = "Le diptyque fondateur";
const TRANSMISSION = "Bandeau « Transmettre à l’Afrique et au monde »";
const RENCONTRE = "Carte « Rencontre doctrinale et scientifique »";
const LIVRE = "Section « Le Livre des livres »";
const BRAZZA = "Section « Brazzaville : lieu d’énonciation »";
const V74_EDITORIAL = "V74 · Repères et parcours (en-tête de l’Accueil)";
const V74_BLOG = "V74 · Blog — Publications (encart de l’Accueil)";
const V74_UNE = "V74 · À la une — le centre doctrinal";
const V74_ARTICLES = "V74 · Articles et chantiers de réflexion";
const V74_SCIENCE = "V74 · Ouverture scientifique — Science métamoderne";
const V74_DIPTYQUE = "V74 · Le corpus fondateur — notes sous les deux cartes";
const V74_PORTES = "V74 · Les portes d’entrée";
const V74_KONGO = "V74 · Le locus de recherche (Kongo–Kemet)";
const V74_LIEU = "V74 · Le lieu d’énonciation";

/** Textes de l'Accueil (« /accueil »), prototype maître V16. */
export const ACCUEIL_BLOCS: PageBlocs = {
  page: "accueil",
  chemin: "/accueil",
  titre: "Accueil",
  blocs: [
    s("accueil.seo.titre", "Titre (onglet et Google)", SEO, "Accueil — Les Principes Retrouvés : Maât et intelligibilité"),
    s(
      "accueil.seo.description",
      "Description (Google)",
      SEO,
      "Le Tome I établit la théorie de l’intelligibilité ; le Tome II en confronte la portée dans le champ du droit constitutionnel. Depuis Brazzaville.",
    ),

    s("accueil.entree.eyebrow", "Surtitre", ENTREE, "Les Principes Retrouvés"),
    s(
      "accueil.entree.diptyque",
      "Phrase de présentation du diptyque",
      ENTREE,
      "Le Tome I établit la théorie de l’intelligibilité ; le Tome II en confronte la portée dans le champ du droit constitutionnel, à travers la saisine d’office, l’autosaisine et l’action positive du juge constitutionnel.",
    ),
    s("accueil.entree.bouton_tome_i", "Bouton 1 (vers les Ouvrages)", ENTREE, "Découvrir le Tome I"),
    s("accueil.entree.bouton_tome_ii", "Bouton 2 (vers les Ouvrages)", ENTREE, "Découvrir le Tome II"),
    s("accueil.entree.bouton_architecture", "Bouton 3 (vers l’Institution)", ENTREE, "Explorer l’architecture"),
    s("accueil.entree.signature_auteur", "Signature — auteur", ENTREE, "Gaudéric MAMBOU"),
    s("accueil.entree.signature_lieu", "Signature — lieu et date", ENTREE, "Brazzaville — Novembre 2026"),

    s(
      "accueil.introduction.lead",
      "Paragraphe d’introduction (grand corps)",
      "Introduction",
      "L’humanité contemporaine n’est pas menacée seulement par un manque de connaissances. Elle est confrontée à un risque plus profond : celui de voir la différenciation de ses savoirs, de ses compétences et de ses institutions cesser de reconstruire l’unité qui les rend intelligibles. Lorsque les parties se multiplient sans que leurs relations soient restaurées, la désarticulation peut gagner l’ensemble et conduire au déclin organique ou social, jusqu’au chaos.",
    ),

    s("accueil.diagnostic.tag", "Étiquette", DIAG, "LE DIAGNOSTIC CENTRAL"),
    s(
      "accueil.diagnostic.titre",
      "Titre",
      DIAG,
      "Quand la différenciation cesse de reconstruire l’unité et mène au déclin",
    ),
    r("accueil.diagnostic.corps", "Texte du bandeau", DIAG),

    s("accueil.ellipse.titre", "Titre", ELLIPSE, "Le point aveugle : l’ellipse méthodologique"),
    s(
      "accueil.ellipse.texte",
      "Paragraphe avant la formule",
      ELLIPSE,
      "La connaissance ne commence pas avec l’équation qui la formalise. Entre le phénomène et la forme achevée se déploient des opérations qui rendent la connaissance possible : observer, saisir une relation, interpréter, déterminer, symboliser, puis formaliser. Lorsque ces médiations disparaissent du récit de la connaissance, la formalisation est prise à tort pour son origine absolue.",
    ),
    s(
      "accueil.ellipse.equation",
      "Formule",
      ELLIPSE,
      "Phénomène → Saisie de la relation → Interprétation → Détermination → Symbolisation → Formalisation",
    ),
    s(
      "accueil.ellipse.suite",
      "Paragraphe après la formule",
      ELLIPSE,
      "L’enfant voit avant de nommer, saisit avant de décrire, distingue avant de définir, reconnaît avant de formaliser. Une équation exprime une relation ; elle ne crée pas l’ordre intelligible dont elle procède.",
    ),

    s(
      "accueil.rupture.titre",
      "Titre",
      RUPTURE,
      "La rupture épistémologique : sortir du monopole de l’universel",
    ),
    r("accueil.rupture.corps", "Texte", RUPTURE),

    s("accueil.socle.tag", "Étiquette", SOCLE, "LE SOCLE PRINCIPIEL · KEMET"),
    s("accueil.socle.titre", "Titre", SOCLE, "Maât : une matrice pour reconstruire l’ordre"),
    r("accueil.socle.corps", "Texte", SOCLE),
    s("accueil.socle.bouton", "Bouton (vers la Déclaration)", SOCLE, "Entrer dans la Déclaration sur Maât"),

    s("accueil.science.tag", "Étiquette", SCIENCE, "L’AMBITION SCIENTIFIQUE CENTRALE"),
    s("accueil.science.titre", "Titre", SCIENCE, "La Science Métamoderne"),
    r("accueil.science.corps", "Texte avant la première formule", SCIENCE),
    s("accueil.science.equation_1", "Première formule", SCIENCE, "K → M → K′ → Σ"),
    s(
      "accueil.science.mesure",
      "Paragraphe entre les deux formules",
      SCIENCE,
      "La mesure structurelle examine la cohérence des manifestations relativement à un référentiel explicite. Elle ne prétend pas mesurer directement le principe lui-même.",
    ),
    s(
      "accueil.science.equation_2",
      "Seconde formule",
      SCIENCE,
      "Manifestation → Référentiel → Mesure de cohérence → Structure génératrice",
    ),
    s(
      "accueil.science.bouton",
      "Bouton (vers la Note épistémologique)",
      SCIENCE,
      "Découvrir l’architecture de la Science Métamoderne",
    ),

    s(
      "accueil.diptyque_fondateur.titre",
      "Titre (les deux cartes des Tomes sont dans « Listes »)",
      DIPTYQUE,
      "Deux tomes, une articulation : fonder et éprouver",
    ),

    s(
      "accueil.transmission.titre",
      "Titre",
      TRANSMISSION,
      "Transmettre à l’Afrique et au monde la capacité de reconstruire",
    ),
    r("accueil.transmission.corps", "Texte", TRANSMISSION),
    s(
      "accueil.transmission.bouton",
      "Bouton (vers la Transmission)",
      TRANSMISSION,
      "Découvrir l’ambition de transmission",
    ),

    s("accueil.rencontre.tag", "Étiquette", RENCONTRE, "RENCONTRE DOCTRINALE ET SCIENTIFIQUE"),
    s(
      "accueil.rencontre.titre",
      "Titre",
      RENCONTRE,
      "Première rencontre doctrinale et scientifique de Brazzaville",
    ),
    s(
      "accueil.rencontre.texte",
      "Texte",
      RENCONTRE,
      "La rencontre initialement envisagée à Brazzaville a été reportée faute de soutien financier. Sa préparation scientifique et institutionnelle se poursuit. Une nouvelle date sera annoncée lorsque les conditions de tenue seront réunies.",
    ),

    s("accueil.livre.titre", "Titre", LIVRE, "Le Livre des livres : une ambition encyclopédique universelle"),
    r("accueil.livre.corps", "Texte", LIVRE),

    s(
      "accueil.brazzaville.titre",
      "Titre",
      BRAZZA,
      "Brazzaville : lieu d’énonciation et de production théorique",
    ),
    r("accueil.brazzaville.corps", "Texte", BRAZZA),
    s(
      "accueil.v74_editorial.surtitre",
      "Surtitre",
      V74_EDITORIAL,
      "LES PRINCIPES RETROUVÉS — REPÈRES ET PARCOURS",
    ),
    s(
      "accueil.v74_editorial.titre",
      "Titre",
      V74_EDITORIAL,
      "Retrouver les principes. Reconstruire l’intelligibilité.",
    ),
    s(
      "accueil.v74_editorial.chapeau",
      "Chapeau (grand texte)",
      V74_EDITORIAL,
      "Les Principes Retrouvés constituent une entreprise de reconstruction théorique et de recherche. Leur centre doctrinal est la matrice Maât–Σ : Maât comme principe d’intelligibilité, Σ comme formalisation contemporaine de son architecture. Le projet interroge les principes, les relations et les médiations qui rendent les savoirs intelligibles, sans confondre leurs objets ni leurs méthodes.",
    ),
    s(
      "accueil.v74_editorial.introduction",
      "Paragraphe d’introduction",
      V74_EDITORIAL,
      "Depuis Brazzaville, le chantier articule un corpus fondateur, une méthode de reconstruction, des applications juridiques et des programmes de recherche. Les repères ci-dessous proposent un parcours progressif, du principe aux espaces de mise à l’épreuve et de transmission.",
    ),
    s(
      "accueil.v74_editorial.statuts",
      "Repères de lecture",
      V74_EDITORIAL,
      "Repères de lecture : Corpus établi · Construction théorique · Programme de recherche · Recherche en cours · Perspective prospective",
    ),
    s(
      "accueil.v74_blog.surtitre",
      "Surtitre",
      V74_BLOG,
      "BLOG · PUBLICATIONS",
    ),
    s(
      "accueil.v74_blog.titre",
      "Titre",
      V74_BLOG,
      "Articles et analyses publiés",
    ),
    s(
      "accueil.v74_blog.texte",
      "Texte",
      V74_BLOG,
      "Le Blog accueille les articles achevés, les analyses éditoriales et les contributions retenues pour publication. Les notes de travail et pistes en cours relèvent du Carnet de recherche.",
    ),
    s(
      "accueil.v74_blog.vide",
      "Message quand aucun article n’est publié",
      V74_BLOG,
      "Les premières publications du Blog seront présentées ici après validation éditoriale.",
    ),
    s(
      "accueil.v74_blog.bouton_blog",
      "Bouton vers le Blog",
      V74_BLOG,
      "Consulter le Blog",
    ),
    s(
      "accueil.v74_blog.bouton_carnet",
      "Bouton vers le Carnet de recherche",
      V74_BLOG,
      "Voir le Carnet de recherche",
    ),
    s(
      "accueil.v74_une.surtitre",
      "Surtitre",
      V74_UNE,
      "À LA UNE — LE CENTRE DOCTRINAL",
    ),
    s(
      "accueil.v74_une.etiquette",
      "Étiquette",
      V74_UNE,
      "MAÂT · Σ · MÉTHODE M",
    ),
    s(
      "accueil.v74_une.titre",
      "Titre",
      V74_UNE,
      "Une architecture de l’intelligibilité, du principe aux savoirs",
    ),
    s(
      "accueil.v74_une.p1",
      "Paragraphe 1",
      V74_UNE,
      "Maât est le principe d’intelligibilité ; Σ en formalise l’architecture contemporaine. La matrice Maât–Σ constitue le centre doctrinal du projet : elle permet de penser l’unité structurelle sans abolir la diversité des déterminations.",
    ),
    s(
      "accueil.v74_une.p2",
      "Paragraphe 2",
      V74_UNE,
      "La différenciation (π₁) rend les déterminations discernables ; la corrélation (π₂) reconstruit les rapports qui les articulent. L’enjeu n’est pas de fusionner les domaines du savoir, mais de rendre leurs relations intelligibles tout en respectant leurs exigences propres.",
    ),
    s(
      "accueil.v74_une.bouton",
      "Bouton (vers le Manifeste)",
      V74_UNE,
      "Entrer dans le Manifeste",
    ),
    s(
      "accueil.v74_une.citation_etiquette",
      "Encadré — étiquette",
      V74_UNE,
      "PRINCIPE DIRECTEUR",
    ),
    s(
      "accueil.v74_une.citation",
      "Encadré — citation",
      V74_UNE,
      "« Aucun principe n’est jamais perdu. »",
    ),
    s(
      "accueil.v74_une.citation_note",
      "Encadré — note",
      V74_UNE,
      "La Non-Perte comme orientation principielle et méthodologique.",
    ),
    s(
      "accueil.v74_articles.surtitre",
      "Surtitre",
      V74_ARTICLES,
      "ARTICLES ET CHANTIERS DE RÉFLEXION",
    ),
    s(
      "accueil.v74_articles.titre",
      "Titre",
      V74_ARTICLES,
      "Entrer dans la pensée des Principes Retrouvés",
    ),
    s(
      "accueil.v74_articles.chapeau",
      "Chapeau",
      V74_ARTICLES,
      "Six articles introductifs présentent les principales articulations du programme. Ils orientent vers les espaces du site où chaque question est développée.",
    ),
    s(
      "accueil.v74_articles.a1_etiquette",
      "Article 1 — étiquette",
      V74_ARTICLES,
      "01 · FONDEMENT",
    ),
    s(
      "accueil.v74_articles.a1_titre",
      "Article 1 — titre",
      V74_ARTICLES,
      "Maât : retrouver le principe d’intelligibilité",
    ),
    s(
      "accueil.v74_articles.a1_texte",
      "Article 1 — texte",
      V74_ARTICLES,
      "Maât est mobilisée comme principe d’intelligibilité et de reconstruction. Le travail examine sa portée principielle et les conditions de sa formalisation contemporaine, sans la réduire à un emblème culturel.",
    ),
    s(
      "accueil.v74_articles.a1_lien",
      "Article 1 — texte du lien",
      V74_ARTICLES,
      "Explorer le principe",
    ),
    s(
      "accueil.v74_articles.a2_etiquette",
      "Article 2 — étiquette",
      V74_ARTICLES,
      "02 · FORMALISATION",
    ),
    s(
      "accueil.v74_articles.a2_titre",
      "Article 2 — titre",
      V74_ARTICLES,
      "De Maât à Σ : penser l’unité sans abolir les différences",
    ),
    s(
      "accueil.v74_articles.a2_texte",
      "Article 2 — texte",
      V74_ARTICLES,
      "La matrice Maât–Σ articule unité structurelle, différenciation (π₁) et corrélation (π₂). La différenciation rend les déterminations discernables ; la corrélation reconstruit les rapports qui les relient.",
    ),
    s(
      "accueil.v74_articles.a2_lien",
      "Article 2 — texte du lien",
      V74_ARTICLES,
      "Explorer la matrice",
    ),
    s(
      "accueil.v74_articles.a3_etiquette",
      "Article 3 — étiquette",
      V74_ARTICLES,
      "03 · GENÈSE",
    ),
    s(
      "accueil.v74_articles.a3_titre",
      "Article 3 — titre",
      V74_ARTICLES,
      "La Chaîne Reconstructive de la Genèse de l’Intelligibilité",
    ),
    s(
      "accueil.v74_articles.a3_texte",
      "Article 3 — texte",
      V74_ARTICLES,
      "Une connaissance peut conserver son résultat alors que sa genèse, ses médiations et ses opérations deviennent obscures. Ce chantier vise à restituer le chemin reconstructif qui rend la connaissance intelligible.",
    ),
    s(
      "accueil.v74_articles.a3_lien",
      "Article 3 — texte du lien",
      V74_ARTICLES,
      "Suivre la chaîne reconstructive",
    ),
    s(
      "accueil.v74_articles.a4_etiquette",
      "Article 4 — étiquette",
      V74_ARTICLES,
      "04 · MÉTHODE",
    ),
    s(
      "accueil.v74_articles.a4_titre",
      "Article 4 — titre",
      V74_ARTICLES,
      "La Méthode M : le principe de Non-Perte",
    ),
    s(
      "accueil.v74_articles.a4_texte",
      "Article 4 — texte",
      V74_ARTICLES,
      "« Aucun principe n’est jamais perdu. » La Méthode M oriente la recherche des principes et la reconstruction de leurs articulations. La Non-Perte n’est ni une récupération automatique de toute trace ni une promesse sans examen.",
    ),
    s(
      "accueil.v74_articles.a4_lien",
      "Article 4 — texte du lien",
      V74_ARTICLES,
      "Explorer la Méthode M",
    ),
    s(
      "accueil.v74_articles.a5_etiquette",
      "Article 5 — étiquette",
      V74_ARTICLES,
      "05 · MESURE ET CONNAISSANCE",
    ),
    s(
      "accueil.v74_articles.a5_titre",
      "Article 5 — titre",
      V74_ARTICLES,
      "Science métamoderne : élargir l’examen du mesurable",
    ),
    s(
      "accueil.v74_articles.a5_texte",
      "Article 5 — texte",
      V74_ARTICLES,
      "Ce chantier examine comment une grandeur peut être appréhendée au-delà de sa seule quantification et selon quelles conditions un référentiel explicite permet d’en apprécier la cohérence. Il distingue la mesure structurelle de la seule mesure instrumentale.",
    ),
    s(
      "accueil.v74_articles.a5_lien",
      "Article 5 — texte du lien",
      V74_ARTICLES,
      "Lire l’axe métamoderne",
    ),
    s(
      "accueil.v74_articles.a6_etiquette",
      "Article 6 — étiquette",
      V74_ARTICLES,
      "06 · DIAGNOSTIC",
    ),
    s(
      "accueil.v74_articles.a6_titre",
      "Article 6 — titre",
      V74_ARTICLES,
      "Le déclin annoncé de l’Occident",
    ),
    s(
      "accueil.v74_articles.a6_texte",
      "Article 6 — texte",
      V74_ARTICLES,
      "Un diagnostic des crises de fondements, de la différenciation non corrélée, de la fragmentation et de l’obscurcissement des médiations. Il interroge les conditions d’une reconstruction de l’intelligibilité.",
    ),
    s(
      "accueil.v74_articles.a6_lien",
      "Article 6 — texte du lien",
      V74_ARTICLES,
      "Lire le diagnostic",
    ),
    s(
      "accueil.v74_science.surtitre",
      "Surtitre",
      V74_SCIENCE,
      "OUVERTURE SCIENTIFIQUE · TOME I",
    ),
    s(
      "accueil.v74_science.titre",
      "Titre",
      V74_SCIENCE,
      "La science ne commence ni par l’Occident, ni par la formalisation.",
    ),
    s(
      "accueil.v74_science.introduction",
      "Introduction",
      V74_SCIENCE,
      "Elle commence par l’interrogation des conditions du connaissable, du déterminable et du mesurable. La Science métamoderne ouvre ainsi un chantier sur les formes de mesure et les conditions de l’intelligibilité.",
    ),
    s(
      "accueil.v74_science.these",
      "Thèse",
      V74_SCIENCE,
      "Une grandeur n’est pas nécessairement une quantité.",
    ),
    s(
      "accueil.v74_science.precision",
      "Précision sous la thèse",
      V74_SCIENCE,
      "Cette proposition interroge le monopole épistémique de la mesure instrumentale ; elle ne rejette ni l’expérimentation ni les sciences expérimentales.",
    ),
    s(
      "accueil.v74_science.question_repere",
      "Question — repère",
      V74_SCIENCE,
      "LA QUESTION DIRECTRICE",
    ),
    s(
      "accueil.v74_science.question_titre",
      "Question — titre",
      V74_SCIENCE,
      "Qui fixe les frontières du mesurable ?",
    ),
    s(
      "accueil.v74_science.question_texte",
      "Question — texte",
      V74_SCIENCE,
      "Une grandeur non directement quantifiable est-elle nécessairement hors de portée de la mesure scientifique ? La proposition consiste à examiner les manifestations au regard d’un référentiel explicite, sans prétendre mesurer directement le principe lui-même.",
    ),
    s(
      "accueil.v74_science.chaine_repere",
      "Chaîne — repère",
      V74_SCIENCE,
      "REPÈRE DE LECTURE",
    ),
    s(
      "accueil.v74_science.chaine_titre",
      "Chaîne — intitulé",
      V74_SCIENCE,
      "De la manifestation à la structure génératrice",
    ),
    s(
      "accueil.v74_science.chaine",
      "Chaîne — séquence",
      V74_SCIENCE,
      "Manifestation → Référentiel → Mesure de cohérence → Structure génératrice",
    ),
    s(
      "accueil.v74_science.pied",
      "Pied — texte",
      V74_SCIENCE,
      "La Note épistémologique expose le développement complet : rupture métrologique, distinction entre grandeur et quantité, mesure structurelle, référentiel R, savoir disponible K, écart Δ(R,K) et processus reconstructif.",
    ),
    s(
      "accueil.v74_science.invitation",
      "Pied — invitation",
      V74_SCIENCE,
      "Chercheurs, philosophes, épistémologues et scientifiques : vos analyses, objections et propositions sont les bienvenues.",
    ),
    s(
      "accueil.v74_science.bouton_note",
      "Bouton (vers la Note épistémologique)",
      V74_SCIENCE,
      "Consulter la Note épistémologique",
    ),
    s(
      "accueil.v74_science.bouton_laboratoire",
      "Bouton (vers le Laboratoire)",
      V74_SCIENCE,
      "Entrer au Laboratoire",
    ),
    s(
      "accueil.v74_diptyque.surtitre",
      "Surtitre",
      V74_DIPTYQUE,
      "LE CORPUS FONDATEUR",
    ),
    s(
      "accueil.v74_diptyque.note",
      "Note",
      V74_DIPTYQUE,
      "Le Tome I constitue le fondement théorique ; le Tome II en éprouve la portée dans le champ juridique. Les deux ouvrages demeurent distincts par leur objet et leur fonction.",
    ),
    s(
      "accueil.v74_diptyque.fascicule_etiquette",
      "Publication autonome — intitulé",
      V74_DIPTYQUE,
      "Publication autonome :",
    ),
    s(
      "accueil.v74_diptyque.fascicule_texte",
      "Publication autonome — texte",
      V74_DIPTYQUE,
      "Fascicule 01 — Kongo–Thèbes–Memphis–Alexandrie · consulter l’édition consolidée (PDF)",
    ),
    s(
      "accueil.v74_portes.surtitre",
      "Surtitre",
      V74_PORTES,
      "LES PORTES D’ENTRÉE",
    ),
    s(
      "accueil.v74_portes.titre",
      "Titre",
      V74_PORTES,
      "Un corpus, des espaces de recherche, une institution de transmission",
    ),
    s(
      "accueil.v74_portes.p1_numero",
      "Porte 1 — numéro",
      V74_PORTES,
      "01",
    ),
    s(
      "accueil.v74_portes.p1_titre",
      "Porte 1 — titre",
      V74_PORTES,
      "Le Laboratoire",
    ),
    s(
      "accueil.v74_portes.p1_texte",
      "Porte 1 — texte",
      V74_PORTES,
      "Mettre les principes et les opérations de reconstruction à l’épreuve de problèmes déterminés, suivre les analyses et confronter les résultats.",
    ),
    s(
      "accueil.v74_portes.p1_lien",
      "Porte 1 — texte du lien",
      V74_PORTES,
      "Entrer au Laboratoire",
    ),
    s(
      "accueil.v74_portes.p2_numero",
      "Porte 2 — numéro",
      V74_PORTES,
      "02",
    ),
    s(
      "accueil.v74_portes.p2_titre",
      "Porte 2 — titre",
      V74_PORTES,
      "Les Concepts",
    ),
    s(
      "accueil.v74_portes.p2_texte",
      "Porte 2 — texte",
      V74_PORTES,
      "Consulter les notions, distinctions et formalismes qui structurent la matrice Maât–Σ, la Méthode M et les programmes de recherche.",
    ),
    s(
      "accueil.v74_portes.p2_lien",
      "Porte 2 — texte du lien",
      V74_PORTES,
      "Consulter les Concepts",
    ),
    s(
      "accueil.v74_portes.p3_numero",
      "Porte 3 — numéro",
      V74_PORTES,
      "03",
    ),
    s(
      "accueil.v74_portes.p3_titre",
      "Porte 3 — titre",
      V74_PORTES,
      "L’École de pensée de Brazzaville",
    ),
    s(
      "accueil.v74_portes.p3_texte",
      "Porte 3 — texte",
      V74_PORTES,
      "Découvrir le projet de structuration scientifique, de recherche autonome et de transmission porté depuis Brazzaville.",
    ),
    s(
      "accueil.v74_portes.p3_lien",
      "Porte 3 — texte du lien",
      V74_PORTES,
      "Découvrir l’École",
    ),
    s(
      "accueil.v74_portes.p4_numero",
      "Porte 4 — numéro",
      V74_PORTES,
      "04",
    ),
    s(
      "accueil.v74_portes.p4_titre",
      "Porte 4 — titre",
      V74_PORTES,
      "La Nouvelle Thèbes — Cité du Savoir",
    ),
    s(
      "accueil.v74_portes.p4_texte",
      "Porte 4 — texte",
      V74_PORTES,
      "Explorer l’horizon institutionnel et architectural de transmission, dans son articulation avec l’Organon et l’École de pensée.",
    ),
    s(
      "accueil.v74_portes.p4_lien",
      "Porte 4 — texte du lien",
      V74_PORTES,
      "Explorer la Transmission",
    ),
    s(
      "accueil.v74_portes.chaine_1",
      "Chaîne institutionnelle — terme 1",
      V74_PORTES,
      "ORGANON",
    ),
    s(
      "accueil.v74_portes.chaine_2",
      "Chaîne institutionnelle — terme 2",
      V74_PORTES,
      "ÉCOLE DE PENSÉE DE BRAZZAVILLE",
    ),
    s(
      "accueil.v74_portes.chaine_3",
      "Chaîne institutionnelle — terme 3",
      V74_PORTES,
      "CITÉ DU SAVOIR — NOUVELLE THÈBES",
    ),
    s(
      "accueil.v74_kongo.surtitre",
      "Surtitre",
      V74_KONGO,
      "LE LOCUS DE RECHERCHE",
    ),
    s(
      "accueil.v74_kongo.titre",
      "Titre",
      V74_KONGO,
      "Le XIVe siècle date un royaume. Il ne date pas la naissance de l’espace Kongo.",
    ),
    s(
      "accueil.v74_kongo.texte",
      "Texte",
      V74_KONGO,
      "La formation politique du Royaume du Kongo, généralement située autour du XIVe siècle de notre ère, ne marque pas le commencement de l’histoire humaine et matérielle de cet espace. Le programme Kongo–Kemet assume une thèse directrice de reconstruction civilisationnelle ; les relations historiques particulières sont établies à partir des corpus et des méthodes propres à chaque discipline.",
    ),
    s(
      "accueil.v74_kongo.bouton",
      "Bouton (vers le programme Kongo–Kemet)",
      V74_KONGO,
      "Découvrir le programme Kongo–Kemet",
    ),
    s(
      "accueil.v74_lieu.surtitre",
      "Surtitre",
      V74_LIEU,
      "LE LIEU D’ÉNONCIATION",
    ),
    s(
      "accueil.v74_lieu.titre",
      "Titre",
      V74_LIEU,
      "Brazzaville : produire, depuis l’Afrique, une réflexion théorique autonome",
    ),
    s(
      "accueil.v74_lieu.chapeau",
      "Chapeau",
      V74_LIEU,
      "Brazzaville n’est ni un simple repère biographique ni un centre exclusif de l’universel. Le lieu manifeste la possibilité de formuler des questions fondamentales depuis un espace africain, de réexaminer les généalogies du savoir et de reconstruire de manière critique les conditions de l’universalité.",
    ),
    s(
      "accueil.v74_lieu.texte",
      "Texte",
      V74_LIEU,
      "La portée de cette démarche tient au déplacement du lieu d’énonciation et à l’exigence de démonstration : l’universel ne se décrète pas, il se reconstruit et s’éprouve.",
    ),
    s(
      "accueil.v74_lieu.signature_nom",
      "Signature — nom",
      V74_LIEU,
      "Gaudéric MAMBOU",
    ),
    s(
      "accueil.v74_lieu.signature_fonction",
      "Signature — fonction",
      V74_LIEU,
      "Juriste, Chercheur indépendant en épistémologie juridique",
    ),
    s(
      "accueil.v74_lieu.signature_lieu",
      "Signature — lieu",
      V74_LIEU,
      "Brazzaville — République du Congo",
    ),
  ],
  listes: [
    {
      nom: "tomes",
      label: "Le diptyque fondateur — cartes des Tomes",
      element: "Tome",
      aide: "Les deux cartes côte à côte (Tome I, Tome II). Champs facultatifs laissés vides : non affichés.",
      champs: [
        { nom: "etiquette", label: "Étiquette" },
        { nom: "designation", label: "Désignation de l’auteur sous l’étiquette (facultatif)", type: "zone" },
        { nom: "titre", label: "Titre" },
        { nom: "texte", label: "Texte", type: "zone" },
        { nom: "signature", label: "Signature en gras (facultatif)", type: "zone" },
        { nom: "bouton", label: "Libellé du bouton" },
        { nom: "lien", label: "Adresse du bouton (ex. /ouvrage)" },
      ],
      origine: [
        {
          etiquette: "TOME I · FONDATION",
          designation: "",
          titre: "Les Principes Retrouvés — Maât : théorie de l’intelligibilité",
          texte:
            "Le socle épistémologique : Architecture Préalable, formalisation Σ, genèse de la connaissance et reconstruction de l’intelligibilité.",
          signature: "",
          bouton: "Découvrir le Tome I",
          lien: "/ouvrage",
        },
        {
          etiquette: "TOME II · APPLICATION JURIDIQUE",
          designation: "",
          titre: "La saisine d’office, l’autosaisine et l’action positive du juge constitutionnel",
          texte:
            "L’épreuve juridique : une théorie générale de la proactivité judiciaire encadrée, construite à partir d’expériences juridictionnelles.",
          signature: "",
          bouton: "Découvrir le Tome II",
          lien: "/ouvrage",
        },
      ],
    },
  ],
};
