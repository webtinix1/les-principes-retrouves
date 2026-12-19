import type { BlocDef, PageBlocs } from "./types";
import { listeTermes } from "./fabrique-v16";

/** Texte court (titre, formule, libellé) avec son texte d'origine. */
const s = (cle: string, label: string, aide: string, defaut: string): BlocDef => ({
  cle: `manifeste.${cle}`,
  label,
  type: "simple",
  aide,
  defaut,
});

/** Paragraphes (gras, italique, liens) : le texte d'origine est le JSX de la page. */
const r = (cle: string, label: string, aide: string): BlocDef => ({
  cle: `manifeste.${cle}`,
  label,
  type: "riche",
  aide,
});

const V74_GENEALOGIE = "Section « La généalogie historique n’est pas l’origine »";
const V74_DECOLONISER = "Section « Décoloniser : remonter aux conditions de production du savoir »";
const V74_LOCUS = "Section « Brazzaville : un locus énonciatif »";
const V74_RELATIVISME = "Section « Le refus du relativisme »";
const V74_FOND = "Section « La genèse de la connaissance » — suite (le fond précède la forme)";
const V74_PLANS = "Section « Trois plans distincts »";
const DIPTYQUE = "Section « Un diptyque : de l’intelligibilité à l’épreuve du droit »";

/** Blocs éditables de la page « Manifeste intellectuel » (prototype maître V16). */
export const MANIFESTE_BLOCS: PageBlocs = {
  page: "manifeste",
  chemin: "/manifeste",
  titre: "Manifeste intellectuel",
  blocs: [
    s(
      "seo.titre",
      "Titre (onglet et Google)",
      "Référencement (Google)",
      "Manifeste intellectuel — Reconstruire l’intelligibilité",
    ),
    s(
      "seo.description",
      "Description (Google)",
      "Référencement (Google)",
      "Reconstruire l’intelligibilité. Décoloniser l’universel. Réorienter la connaissance. Une rupture épistémologique contre l’occidentalisation exclusive du savoir.",
    ),
    s("entete.surtitre", "Surtitre", "En-tête de page", "Positionnement épistémologique"),
    s("entete.titre", "Titre principal (H1)", "En-tête de page", "Manifeste intellectuel"),
    s(
      "entete.chapo",
      "Phrase sous le titre",
      "En-tête de page",
      "Reconstruire l’intelligibilité. Décoloniser l’universel. Réorienter la connaissance.",
    ),
    r("introduction", "Paragraphe d’introduction (en grand)", "Début de la page"),
    s(
      "declin.titre",
      "Intertitre",
      "Section « Le diagnostic »",
      "Le diagnostic : la différenciation qui mène au déclin",
    ),
    r("declin.corps", "Texte", "Section « Le diagnostic »"),
    s(
      "formalisation.titre",
      "Intertitre",
      "Section « La formalisation n’est pas l’origine »",
      "La genèse de la connaissance : fond, symbole et forme",
    ),
    r("formalisation.intro", "Texte avant la formule", "Section « La formalisation n’est pas l’origine »"),
    s(
      "formalisation.formule",
      "Formule",
      "Section « La formalisation n’est pas l’origine »",
      "Phénomène → Saisie de la relation → Interprétation → Détermination → Symbolisation → Formalisation",
    ),
    r("formalisation.suite", "Texte après la formule", "Section « La formalisation n’est pas l’origine »"),
    s(
      "ellipse.titre",
      "Intertitre",
      "Section « L’ellipse méthodologique »",
      "L’ellipse méthodologique : le point aveugle",
    ),
    r("ellipse.corps", "Texte", "Section « L’ellipse méthodologique »"),
    s(
      "brazzaville.titre",
      "Intertitre",
      "Section « De Brazzaville »",
      "De Brazzaville, reconstruire l’universel",
    ),
    r("brazzaville.corps", "Texte", "Section « De Brazzaville »"),
    s(
      "maat.titre",
      "Intertitre",
      "Section « Maât »",
      "Kemet, Maât et Σ",
    ),
    r("maat.corps", "Texte", "Section « Maât »"),
    s(
      "metamoderne.titre",
      "Intertitre",
      "Section « La Science Métamoderne »",
      "Vers une Science Métamoderne",
    ),
    r("metamoderne.intro", "Texte avant la formule", "Section « La Science Métamoderne »"),
    s("metamoderne.formule", "Formule", "Section « La Science Métamoderne »", "K → M → K′ → Σ"),
    r("metamoderne.suite", "Texte après la formule", "Section « La Science Métamoderne »"),
    s(
      "proactivite.titre",
      "Intertitre",
      "Section « De Maât à la proactivité judiciaire »",
      "De Maât à la proactivité judiciaire encadrée",
    ),
    r("proactivite.corps", "Texte", "Section « De Maât à la proactivité judiciaire »"),
    s("examen.titre", "Intertitre", "Section « Une rupture ouverte à l’examen »", "Une rupture ouverte à l’examen"),
    r("examen.corps", "Texte", "Section « Une rupture ouverte à l’examen »"),
    s(
      "universel.titre",
      "Titre",
      "Grande section finale",
      "Déplacer le lieu de formulation de l’universel",
    ),
    r("universel.corps", "Texte", "Grande section finale"),
    s(
      "genealogie.titre",
      "Intertitre",
      V74_GENEALOGIE,
      "La généalogie historique n’est pas l’origine de l’intelligibilité",
    ),
    r("genealogie.corps", "Texte", V74_GENEALOGIE),
    s(
      "decoloniser.titre",
      "Intertitre",
      V74_DECOLONISER,
      "Décoloniser : remonter aux conditions de production du savoir",
    ),
    r("decoloniser.corps", "Texte", V74_DECOLONISER),
    s(
      "locus.titre",
      "Intertitre",
      V74_LOCUS,
      "Brazzaville : un locus énonciatif",
    ),
    r("locus.corps", "Texte", V74_LOCUS),
    s(
      "relativisme.titre",
      "Intertitre",
      V74_RELATIVISME,
      "Le refus du relativisme",
    ),
    r("relativisme.corps", "Texte", V74_RELATIVISME),
    s(
      "formalisation.these",
      "Thèse",
      V74_FOND,
      "Le fond précède la forme. Une équation exprime une relation ; elle ne crée pas, par sa seule écriture, le principe d’intelligibilité dont cette relation procède.",
    ),
    s(
      "formalisation.complement",
      "Paragraphe après la thèse",
      V74_FOND,
      "Une équation peut déterminer avec rigueur une relation, organiser des variables et rendre explicite une structure. Elle demeure une forme de formalisation. Il faut donc distinguer le fond qui rend la relation intelligible, la symbolisation qui lui donne une expression structurée et la formalisation qui organise explicitement cette relation.",
    ),
    s(
      "plans.titre",
      "Intertitre",
      V74_PLANS,
      "Une genèse, une architecture, une reconstruction : trois plans distincts",
    ),
    s(
      "plans.ontologique_tag",
      "Carte 1 — surtitre",
      V74_PLANS,
      "ARCHITECTURE ONTOLOGIQUE",
    ),
    s(
      "plans.ontologique_titre",
      "Carte 1 — titre",
      V74_PLANS,
      "La pyramide Maât–Σ",
    ),
    s(
      "plans.ontologique_texte",
      "Carte 1 — texte",
      V74_PLANS,
      "Elle exprime l’Architecture Préalable d’Intelligibilité et les rapports constitutifs de la manifestation et de la connaissance. Elle demeure le visuel canonique et ne doit pas être redessinée.",
    ),
    s(
      "plans.genese_tag",
      "Carte 2 — surtitre",
      V74_PLANS,
      "GENÈSE DES OPÉRATIONS",
    ),
    s(
      "plans.genese_titre",
      "Carte 2 — titre",
      V74_PLANS,
      "La Chaîne reconstructive",
    ),
    s(
      "plans.genese_texte",
      "Carte 2 — texte",
      V74_PLANS,
      "Il restitue les opérations par lesquelles une connaissance se constitue, de la saisie du phénomène à la formalisation. Il ne remplace pas la pyramide.",
    ),
    s(
      "plans.reconstruction_tag",
      "Carte 3 — surtitre",
      V74_PLANS,
      "RECONSTRUCTION",
    ),
    s(
      "plans.reconstruction_titre",
      "Carte 3 — titre",
      V74_PLANS,
      "La Méthode M",
    ),
    s(
      "plans.reconstruction_texte",
      "Carte 3 — texte",
      V74_PLANS,
      "Elle organise la remontée à partir du savoir constitué, selon le principe de Non-Perte, sans confondre reconstruction et genèse initiale.",
    ),
    s(
      "diptyque.titre",
      "Titre de la section (H2)",
      DIPTYQUE,
      "Un diptyque : de l’intelligibilité à l’épreuve du droit",
    ),
    s(
      "diptyque.intro",
      "Paragraphe d’introduction",
      DIPTYQUE,
      "Les Principes Retrouvés ne se réduisent ni à une théorie isolée ni à une critique sectorielle. Le projet articule une recherche sur les conditions de l’intelligibilité et leur mise à l’épreuve dans un champ déterminé : celui du raisonnement et de l’action du juge constitutionnel.",
    ),
    s(
      "diptyque.these",
      "Thèse (encadré doré)",
      DIPTYQUE,
      "La science ne commence ni par l’Occident, ni par la formalisation.",
    ),
    s(
      "diptyque.these_suite",
      "Paragraphe après la thèse",
      DIPTYQUE,
      "Cette proposition ne nie ni les apports des traditions scientifiques européennes ni la puissance des instruments de formalisation. Elle rappelle que l’intelligibilité ne se confond pas avec l’histoire particulière d’une méthode, d’une institution ou d’un langage formel. Elle invite à remonter aux conditions qui rendent possible la production du savoir, puis à soumettre les reconstructions proposées à l’examen critique.",
    ),
    s(
      "diptyque.reconnaissance",
      "Phrase en grand (connaissance et reconnaissance)",
      DIPTYQUE,
      "Toute connaissance est une reconnaissance.",
    ),
    s(
      "diptyque.reconnaissance_suite",
      "Paragraphe après la phrase en grand",
      DIPTYQUE,
      "Reconnaître ne signifie pas répéter un savoir reçu. Il s’agit de retrouver les relations, les principes et les conditions de cohérence qu’un savoir constitué peut avoir dispersés, masqués ou insuffisamment explicités. Le principe de Non-Perte oriente cette démarche sans promettre une restitution automatique : il commande la recherche, la confrontation et la vérification.",
    ),
    s(
      "diptyque.tomes_titre",
      "Intertitre des deux tomes",
      DIPTYQUE,
      "Les deux tomes : deux moments d’une même recherche",
    ),
    s(
      "diptyque.tome1_tag",
      "Carte Tome I — surtitre",
      DIPTYQUE,
      "TOME I — FONDEMENT THÉORIQUE",
    ),
    s(
      "diptyque.tome1_titre",
      "Carte Tome I — titre (en italique)",
      DIPTYQUE,
      "Maât : théorie de l’intelligibilité",
    ),
    s(
      "diptyque.tome1_texte",
      "Carte Tome I — texte",
      DIPTYQUE,
      "Le premier tome établit le socle principiel de la recherche. À partir de Kemet et de la matrice de Maât, il développe une théorie de l’intelligibilité, en distingue les niveaux et en propose une formalisation contemporaine par Σ. Il expose ainsi l’architecture à partir de laquelle la connaissance peut être interrogée et reconstruite.",
    ),
    s(
      "diptyque.tome2_tag",
      "Carte Tome II — surtitre",
      DIPTYQUE,
      "TOME II — ÉPREUVE JURIDICTIONNELLE",
    ),
    s(
      "diptyque.tome2_titre",
      "Carte Tome II — titre (en italique)",
      DIPTYQUE,
      "La saisine d’office, l’autosaisine et l’action positive du juge constitutionnel",
    ),
    s(
      "diptyque.tome2_texte",
      "Carte Tome II — texte",
      DIPTYQUE,
      "Le second tome transpose l’exigence de reconstruction dans le champ constitutionnel. À partir du laboratoire congolais et d’expériences comparées, il examine les conditions dans lesquelles le juge peut contribuer à la rectification d’un raisonnement ou d’une situation juridique, sans confondre initiative, compétence, contradictoire et respect des limites de son office. Il formalise une théorie générale de la proactivité judiciaire encadrée.",
    ),
    s(
      "diptyque.avancees_titre",
      "Intertitre des sept avancées",
      DIPTYQUE,
      "Les sept avancées doctrinales du Tome II",
    ),
    s(
      "diptyque.avancees_intro",
      "Paragraphe avant la liste des sept avancées",
      DIPTYQUE,
      "Le second tome ne propose pas une simple exhortation à l’activisme juridictionnel. Il construit une grille d’analyse et de reconstruction autour de sept avancées liées entre elles :",
    ),
    s(
      "diptyque.avancees_conclusion",
      "Paragraphe après la liste des sept avancées",
      DIPTYQUE,
      "Ces avancées sont proposées comme des constructions doctrinales à discuter et à éprouver. Elles ne se substituent pas aux textes applicables et ne confèrent pas au juge une compétence que le droit positif ne lui reconnaîtrait pas. La nécessité de rectifier ne dispense jamais d’établir la compétence, de respecter le contradictoire, de motiver l’intervention et d’en mesurer la proportionnalité.",
    ),
    s(
      "diptyque.architecture_titre",
      "Intertitre de l’architecture à plusieurs niveaux",
      DIPTYQUE,
      "Une architecture intellectuelle à plusieurs niveaux",
    ),
    s(
      "diptyque.architecture_texte",
      "Paragraphe de l’architecture à plusieurs niveaux",
      DIPTYQUE,
      "Le diptyque s’inscrit dans une architecture plus large. Le CRGI constitue le fondement de la dynamique intellectuelle de la recherche ; Maât en représente le socle principiel ; Σ en propose la formalisation structurelle ; la Science Métamoderne en constitue l’horizon de coordination et de réintégration des connaissances. Les deux tomes forment le premier corpus de transmission de cette architecture.",
    ),
    s(
      "diptyque.articles",
      "Paragraphe sur les articles (*italique* entre astérisques)",
      DIPTYQUE,
      "Les articles *Le Déclin annoncé de l’Occident* et *Kongo–Kemet* prolongent cette réflexion sur les conditions historiques, civilisationnelles et épistémologiques de production et de reconnaissance du savoir. Ils ne remplacent pas les démonstrations des tomes : ils ouvrent des chantiers de réflexion complémentaires, qui demeurent soumis à l’examen des sources et à la discussion critique.",
    ),
    s(
      "diptyque.bande",
      "Encadré final (en gras)",
      DIPTYQUE,
      "Du principe à la formalisation, de la théorie à l’épreuve juridictionnelle : Les Principes Retrouvés proposent une même exigence de reconstruction, sans renoncer à la démonstration, à la critique ni aux limites du droit positif.",
    ),
  ],
  listes: [
    listeTermes("diptyque_avancees", "Les sept avancées doctrinales du Tome II", DIPTYQUE+" — liste numérotée", [
      { terme: "La cascade entropique du désordre juridique", texte: "un modèle d’analyse des enchaînements possibles entre injustice, incorrection, dysfonctionnement, désordre et chaos, sans en faire une loi mécanique ou inévitable." },
      { terme: "La fiction de clôture", texte: "l’examen critique des mécanismes de fermeture procédurale lorsque leur portée excède les questions effectivement examinées, sans nier par principe l’autorité de la chose jugée." },
      { terme: "La distinction entre Syllogisme Dégradé et Syllogisme Réel", texte: "deux catégories de reconstruction destinées à mettre au jour les altérations du raisonnement et à restituer les conditions d’un examen juridictionnel effectif." },
      { terme: "La proactivité judiciaire encadrée", texte: "la distinction entre proactivité interprétative, proactivité procédurale interne et proactivité d’ouverture de l’instance, chacune soumise à ses conditions propres." },
      { terme: "L’Imperium de la rectification", texte: "une orientation doctrinale qui place la rectification au cœur de l’exigence juridictionnelle, sans la présenter comme une source autonome de compétence." },
      { terme: "La matrice kémitique de Maât dans le prétoire", texte: "une reconstruction contemporaine qui mobilise l’exigence de justesse et de rétablissement, sans projeter abusivement des catégories actuelles sur les institutions anciennes." },
      { terme: "La reconstruction comparative et l’outillage opératoire", texte: "la mise en regard d’expériences juridictionnelles étrangères, assortie d’un guide d’invocation et d’une chaîne de contrôle destinée à encadrer toute démarche de proactivité." },
    ]),
  ],
};
