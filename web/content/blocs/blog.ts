import type { BlocDef, PageBlocs } from "./types";

/** Bloc « simple » : texte court avec son texte d'origine. */
const s = (cle: string, label: string, aide: string, defaut: string): BlocDef => ({
  cle: `blog.${cle}`,
  label,
  type: "simple",
  aide,
  defaut,
});

const SEO = "Référencement (Google)";
const INDEX = "Page « Le blog » (/blog)";
const ARTICLE = "Page d’un article (/blog/…)";
const V74_REGLE = "Page « Le blog » — règle éditoriale et renvoi au Carnet";

/**
 * Textes d'interface du blog. Les articles eux-mêmes sont dans la collection
 * « Blog › Articles ».
 */
export const BLOG_BLOCS: PageBlocs = {
  page: "blog",
  chemin: "/blog",
  titre: "Le blog",
  groupe: "Blog",
  blocs: [
    s("seo.titre", "Titre (onglet et Google)", SEO, "Le blog — Les Principes Retrouvés"),
    s("seo.description", "Description (Google)", SEO, "Les articles du blog des Principes Retrouvés."),

    s("index.surtitre", "Surtitre", INDEX, "PUBLICATIONS · ANALYSES · CONTRIBUTIONS"),
    s("index.titre", "Titre de la page (H1)", INDEX, "Le Blog"),
    s("index.texte", "Texte sous le titre", INDEX, "Un espace de publication consacré aux articles achevés, aux analyses et aux contributions éditoriales autour des Principes Retrouvés."),
    s("index.vide", "Message quand aucun article n’est publié", INDEX, "Aucun article n’est encore publié dans cette rubrique. Les publications apparaîtront ici après leur validation et leur mise en ligne depuis le back-office."),
    s("index.lire", "Lien vers un article", INDEX, "Lire l’article"),

    s("article.retour", "Lien de retour", ARTICLE, "← Tous les articles"),
    s("article.par", "Mention de l’auteur (marqueur {auteur} à conserver)", ARTICLE, "Par {auteur}"),
    s(
      "index.regle",
      "Règle éditoriale (encadré sous le titre)",
      V74_REGLE,
      "Règle éditoriale : le Blog accueille des textes sélectionnés, relus et validés pour publication. Les notes exploratoires, hypothèses de travail et matériaux non stabilisés demeurent dans le Carnet de recherche.",
    ),
    s(
      "index.articles_titre",
      "Titre de la liste des articles",
      V74_REGLE,
      "Articles publiés",
    ),
    s(
      "index.carnet_avant",
      "Renvoi au Carnet — texte avant le lien",
      V74_REGLE,
      "Pour consulter les pistes, notes et chantiers de recherche en cours, accéder au",
    ),
    s(
      "index.carnet_lien",
      "Renvoi au Carnet — texte du lien",
      V74_REGLE,
      "Carnet de recherche",
    ),
  ],
};
