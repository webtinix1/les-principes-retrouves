import type { BlocDef, PageBlocs } from "./types";

/** Bloc « simple » (texte court sans mise en forme) avec son texte d'origine. */
const s = (cle: string, label: string, aide: string, defaut: string): BlocDef => ({
  cle: `achat.${cle}`,
  label,
  type: "simple",
  aide,
  defaut,
});

const SEO = "Référencement (Google)";
const ENTETE = "En-tête de page";
const INTRO = "Introduction, sous l’en-tête";
const TOME_I = "Carte « Tome I »";
const TOME_II = "Carte « Tome II »";
const DIPTYQUE = "Carte « Le diptyque »";
const FIN = "Mention de fin de page";

const BOUTON = " — le bouton n’apparaît que si le lien est saisi dans Boutique › Vente des ouvrages";

/**
 * Textes de la page « Acquérir les ouvrages » (/achat). Les liens d'achat
 * (pages produit Chariow) sont dans Boutique › Vente des ouvrages : un tome
 * n'a de bouton que si son lien est renseigné ; le diptyque affiche, sans lien,
 * le bouton désactivé « Offre groupée bientôt disponible » (texte en dur, 4 langues).
 */
export const ACHAT_BLOCS: PageBlocs = {
  page: "achat",
  chemin: "/achat",
  titre: "Acquérir les ouvrages",
  blocs: [
    s("seo.titre", "Titre (onglet et Google)", SEO, "Acquérir les ouvrages — Éditions numériques"),
    s(
      "seo.description",
      "Description (Google)",
      SEO,
      "Les deux volumes des Principes Retrouvés en édition numérique PDF : Tome I, Tome II ou le diptyque.",
    ),

    s("entete.surtitre", "Surtitre", ENTETE, "Éditions numériques · Les Principes Retrouvés"),
    s("entete.titre", "Titre de la page (H1)", ENTETE, "Acquérir les ouvrages"),
    s(
      "entete.texte",
      "Texte sous le titre",
      ENTETE,
      "Découvrez les deux volumes des Principes Retrouvés et accédez à leur édition numérique.",
    ),

    s(
      "intro.chapeau",
      "Chapeau",
      INTRO,
      "Chaque tome constitue une œuvre autonome et complémentaire. Choisissez le volume qui correspond à votre recherche ou réunissez les deux dans le diptyque.",
    ),

    s("tome_i.rubrique", "Rubrique", TOME_I, "TOME I · MAÂT"),
    s("tome_i.titre", "Titre", TOME_I, "Maât : théorie de l’intelligibilité"),
    s(
      "tome_i.description",
      "Description",
      TOME_I,
      "Ouvrage fondateur — architecture préalable de l’intelligibilité et fondation de la Science Métamoderne.",
    ),
    s("tome_i.prix", "Prix", TOME_I, "69 €"),
    s("tome_i.format", "Format (à côté du prix)", TOME_I, "Édition numérique PDF"),
    s("tome_i.bouton", "Bouton d’achat", `${TOME_I}${BOUTON}`, "Voir la fiche et acheter sur Chariow"),

    s("tome_ii.rubrique", "Rubrique", TOME_II, "TOME II · PROACTIVITÉ JUDICIAIRE"),
    s(
      "tome_ii.titre",
      "Titre",
      TOME_II,
      "La saisine d’office, l’autosaisine et l’action positive du juge constitutionnel",
    ),
    s(
      "tome_ii.description",
      "Description",
      TOME_II,
      "Théorie générale et formalisation d’un principe universel de proactivité judiciaire encadrée.",
    ),
    s("tome_ii.prix", "Prix", TOME_II, "79 €"),
    s("tome_ii.format", "Format (à côté du prix)", TOME_II, "Édition numérique PDF"),
    s("tome_ii.bouton", "Bouton d’achat", `${TOME_II}${BOUTON}`, "Voir la fiche et acheter sur Chariow"),

    s("diptyque.rubrique", "Rubrique", DIPTYQUE, "LE DIPTYQUE · TOME I + TOME II"),
    s("diptyque.titre", "Titre", DIPTYQUE, "Les deux volumes réunis"),
    s(
      "diptyque.description",
      "Description",
      DIPTYQUE,
      "Une lecture d’ensemble, de la théorie de l’intelligibilité à sa formalisation dans le champ juridictionnel.",
    ),
    s("diptyque.prix", "Prix", DIPTYQUE, "129 €"),
    s("diptyque.format", "Format (à côté du prix)", DIPTYQUE, "Les deux éditions numériques PDF"),
    s("diptyque.bouton", "Bouton d’achat", `${DIPTYQUE}${BOUTON}`, "Acquérir le diptyque"),

    s(
      "fiche.lien",
      "Lien vers la fiche de l’ouvrage",
      "Cartes des tomes — sous le prix, quand le lien d’achat n’est pas saisi (mène à la fiche de la librairie)",
      "Consulter la fiche de l’ouvrage",
    ),
    s(
      "fin.mention",
      "Mention de fin",
      FIN,
      "Les acquisitions individuelles des Tomes I et II sont accessibles sur Chariow. Les prix de référence de cette édition sont de 69 € pour le Tome I, 79 € pour le Tome II et 129 € pour le diptyque.",
    ),
  ],
};
