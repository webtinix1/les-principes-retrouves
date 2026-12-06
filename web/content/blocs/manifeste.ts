import type { BlocDef, PageBlocs } from "./types";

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
  ],
};
