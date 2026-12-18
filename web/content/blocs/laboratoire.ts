import type { PageBlocs } from "./types";
import { listeCartes, listeTermes, simple as s } from "./fabrique-v16";

const SEO = "Référencement (Google)";
const ENTETE = "En-tête de page (bandeau bleu nuit)";
const OUV = "Ouverture";
const S1 = "1. Le laboratoire congolais";
const S2 = "2. La cascade entropique";
const S3 = "3. La Fiction de clôture";
const S4 = "4. Du Syllogisme Dégradé au Syllogisme Réel";
const S5 = "5. Maât et la fonction corrective";
const S6 = "6. L’Imperium de la rectification";
const S7 = "7. Les laboratoires comparatifs";
const S8 = "8. L’arsenal opérationnel";
const DEM = "Fin de page — architecture du Tome II";
const PRU = "Fin de page — principe de prudence";

/** Textes de la page « Le Laboratoire » (maquette V13 du client, source de vérité). */
export const LABORATOIRE_BLOCS: PageBlocs = {
  page: "laboratoire",
  chemin: "/laboratoire",
  titre: "Le Laboratoire",
  blocs: [
    s("laboratoire.seo.titre", "Titre (onglet et Google)", SEO, "Le Laboratoire — espace d’application et de confrontation"),
    s("laboratoire.seo.description", "Description (Google)", SEO, "De l’anomalie juridictionnelle à la reconstruction du raisonnement et aux conditions juridiques de la rectification."),
    s("laboratoire.v16_tete.surtitre", "Surtitre doré", ENTETE, "Tome II · Laboratoire empirique, théorique et comparatif"),
    s("laboratoire.v16_tete.titre", "Titre de la page (H1)", ENTETE, "Le Laboratoire"),
    s("laboratoire.v16_tete.intro", "Phrase d’introduction", ENTETE, "De l’anomalie juridictionnelle à la reconstruction du raisonnement et aux conditions juridiques de la rectification."),
    s("laboratoire.v16_tete.embleme_alt", "Emblème de Maât — texte alternatif de l’image", ENTETE, "Emblème de Maât : plume centrale et ailes dorées déployées"),
    s("laboratoire.v16_ouverture.chapeau", "Chapeau (grand texte d’ouverture)", OUV, "Le Laboratoire est le lieu où l’architecture principielle du Tome I est éprouvée dans le champ du droit constitutionnel. Le Tome II ne part ni d’une théorie préalable de l’activisme judiciaire ni d’une conclusion générale sur l’ineffectivité du droit. Il prend appui sur des séquences contentieuses déterminées, distingue les réponses juridictionnelles, construit les difficultés qu’elles révèlent, puis confronte les hypothèses aux expériences comparées et aux exigences du droit positif."),
    s("laboratoire.v16_s1.titre", "Titre de section", S1, "1. Le laboratoire congolais : trois séquences contentieuses distinctes"),
    s("laboratoire.v16_s1.texte", "Paragraphe d’introduction", S1, "Le point de départ empirique est constitué par trois requêtes relatives à la loi n° 2-2000 du 1er février 2000 portant organisation de la pêche maritime. Leur succession ne doit pas être réduite à une réponse juridictionnelle uniforme : chaque séquence présente un requérant, un objet procédural, des moyens et des motifs qui lui sont propres."),
    s("laboratoire.v16_s1.constat_intitule", "Encadré — intitulé en gras", S1, "Précaution de méthode :"),
    s("laboratoire.v16_s1.constat_texte", "Encadré — texte", S1, "ces trois réponses sont juridiquement différentes. Elles ne démontrent pas, à elles seules, une défaillance générale du contrôle de constitutionnalité. Elles font apparaître une question circonscrite : comment apprécier la portée d’une clôture lorsque la question effectivement tranchée et le grief ultérieurement présenté ne se recouvrent pas nécessairement ?"),
    s("laboratoire.v16_s2.titre", "Titre de section", S2, "2. La cascade entropique du désordre juridique"),
    s("laboratoire.v16_s2.p1", "Paragraphe d’introduction", S2, "Le Tome II formalise une dynamique possible de dégradation de l’ordre juridique. Elle ne constitue ni une loi physique ni une évolution automatique : chaque transition doit être établie à partir des faits, des mécanismes institutionnels et du droit applicable."),
    s("laboratoire.v16_s2.sequence", "Encadré — séquence (en gras)", S2, "Injustice → Incorrection → Dysfonctionnement → Désordre → Chaos (Isfet)"),
    s("laboratoire.v16_s3.titre", "Titre de section", S3, "3. La Fiction de clôture : distinguer la fin de l’instance et l’épuisement de la question"),
    s("laboratoire.v16_s3.p1", "Paragraphe 1", S3, "La Fiction de clôture désigne, dans le vocabulaire analytique de l’ouvrage, la configuration dans laquelle la clôture procédurale produit les effets d’un épuisement de la question juridique alors qu’un fondement constitutionnel autonome et juridiquement pertinent peut demeurer sans examen distinct."),
    s("laboratoire.v16_s3.p2", "Paragraphe 2", S3, "Cette notion ne remet pas en cause par principe l’autorité de la chose jugée. Elle invite à vérifier la correspondance entre l’étendue de la clôture et les questions effectivement tranchées : identité de l’objet, des parties, des moyens, motifs nécessaires de la décision et existence éventuelle d’une voie de droit distincte. La nouveauté d’un moyen ne commande pas, à elle seule, la réouverture d’une instance."),
    s("laboratoire.v16_s4.titre", "Titre de section", S4, "4. Du Syllogisme Dégradé au Syllogisme Réel"),
    s("laboratoire.v16_s4.note", "Note sous les deux cartes", S4, "La qualification de Syllogisme Dégradé doit être démontrée à partir du droit applicable et des motifs de la décision. Elle ne peut résulter du seul désaccord avec la solution rendue."),
    s("laboratoire.v16_s5.titre", "Titre de section", S5, "5. Maât et la reconstruction de la fonction corrective"),
    s("laboratoire.v16_s5.p1", "Paragraphe d’introduction", S5, "La matrice kémitique de Maât fournit un horizon principiel de compréhension de l’ordre, de la rectitude, de la responsabilité attachée à la charge et de la restauration. Le Tome II en propose une transposition doctrinale contemporaine dans l’analyse de la fonction juridictionnelle."),
    s("laboratoire.v16_s5.chaine", "Encadré — chaîne (en gras)", S5, "Maât → Ir Maât → Oupet → Serekh → restauration de l’ordre"),
    s("laboratoire.v16_s5.p2", "Paragraphe après l’encadré", S5, "Cette chaîne relie le principe, sa mise en œuvre, la charge fonctionnelle, l’opération corrective et le résultat recherché. Elle constitue une reconstruction contemporaine à partir de matériaux kémitiques contextualisés ; elle n’est pas présentée comme une formule juridictionnelle antique littéralement attestée et ne crée aucune compétence de droit positif."),
    s("laboratoire.v16_s6.titre", "Titre de section", S6, "6. L’Imperium de la rectification et les trois niveaux de proactivité"),
    s("laboratoire.v16_s6.p1", "Paragraphe d’introduction", S6, "L’Imperium de la rectification est une catégorie doctrinale destinée à penser la fonction corrective de l’office juridictionnel. Il ne signifie pas que le juge pourrait tout faire : il n’est ni un pouvoir discrétionnaire ni une source autonome de compétence."),
    s("laboratoire.v16_s6.p2", "Paragraphe après la liste numérotée", S6, "Une éventuelle compétence constitutionnelle de sauvegarde en cas de paralysie systémique est étudiée comme hypothèse doctrinale exceptionnelle. Elle suppose notamment de démontrer l’insuffisance des voies disponibles, la gravité et l’irréversibilité de l’atteinte ainsi que les garanties d’impartialité et de contradictoire. Elle n’est pas présentée comme une habilitation générale déjà acquise en droit congolais."),
    s("laboratoire.v16_s6.p3", "Dernier paragraphe", S6, "L’Urgence Caractérisée peut renforcer l’analyse contextuelle lorsque le temps compromet l’effectivité du droit. Elle ne crée ni compétence, ni voie de droit, ni pouvoir autonome d’autosaisine."),
    s("laboratoire.v16_s7.titre", "Titre de section", S7, "7. Les laboratoires comparatifs et la contre-épreuve de Rivonia"),
    s("laboratoire.v16_s7.p1", "Paragraphe 1", S7, "La comparaison confronte la grille de recherche à neuf expériences juridictionnelles : Inde, Afrique du Sud, Kenya, Bénin, Colombie, Mexique, Canada, Allemagne et États-Unis. Les mécanismes observés sont hétérogènes : accès élargi au juge, initiative expressément autorisée, contrôle structurel, suivi de l’exécution, réparation normative ou conservation d’une objection doctrinale. Ils ne sont ni interchangeables ni réductibles à un modèle institutionnel unique."),
    s("laboratoire.v16_s7.p2", "Paragraphe 2", S7, "Rivonia constitue une contre-épreuve historique distincte. Le procès pénal sous l’apartheid permet d’interroger rétrospectivement la tension entre cohérence formelle du raisonnement et légitimité de l’ordre juridique. Le Syllogisme Réel y est une reconstruction doctrinale de l’auteur : Rivonia n’est ni une jurisprudence constitutionnelle contemporaine, ni une procédure de saisine d’office, ni une preuve historique de la Méthode M."),
    s("laboratoire.v16_s8.titre", "Titre de section", S8, "8. L’arsenal opérationnel : neuf étapes, sans compétence implicite"),
    s("laboratoire.v16_s8.chaine", "Encadré — chaîne des neuf étapes (en gras)", S8, "Anomalie → Nécessité → Compétence → Initiative → Contradictoire → Motivation → Proportionnalité → Restauration → Non-substitution"),
    s("laboratoire.v16_s8.p1", "Paragraphe 1", S8, "Cette chaîne constitue une grille d’analyse et de construction contentieuse. Elle ne décrit pas une séquence procédurale codifiée à l’identique dans les neuf systèmes étudiés. Elle peut conduire à conclure qu’une juridiction ne dispose pas de la compétence ou du titre d’initiative requis."),
    s("laboratoire.v16_s8.p2", "Paragraphe 2", S8, "Le guide technique d’invocation, la grille de contrôle en neuf critères cumulatifs et le modèle fictif d’arrêt pilote traduisent la recherche en instruments destinés aux praticiens. Ils ne créent ni voie de recours, ni compétence, ni pouvoir d’initiative."),
    s("laboratoire.v16_demarche.titre", "Titre", DEM, "De l’observation à la reconstruction : l’architecture du Tome II"),
    s("laboratoire.v16_demarche.p1", "Paragraphe 1 (en gras)", DEM, "Expérience congolaise → anomalie juridiquement qualifiée → cascade entropique → examen de la Fiction de clôture → reconstruction du raisonnement → matrice de Maât → confrontation comparative → contrôle de compétence et d’initiative → arsenal opérationnel."),
    s("laboratoire.v16_demarche.p2", "Paragraphe 2", DEM, "Le Tome I fonde l’architecture de l’intelligibilité. Le Tome II en éprouve la portée dans le champ constitutionnel. Leur articulation ne fusionne pas les deux niveaux : le socle épistémologique éclaire la reconstruction, tandis que le droit positif demeure seul à déterminer les compétences, les procédures et les remèdes juridiquement disponibles."),
    s("laboratoire.v16_prudence.intitule", "Encadré — intitulé en gras", PRU, "Principe de prudence :"),
    s("laboratoire.v16_prudence.texte", "Encadré — texte", PRU, "la nécessité de corriger une anomalie ne crée jamais, à elle seule, une compétence juridictionnelle. Toute initiative demeure subordonnée au fondement juridique applicable, au contradictoire, à la motivation, à la proportionnalité et à la non-substitution."),
  ],
  listes: [
    listeCartes("v16_requetes", "Les trois requêtes", "1. Le laboratoire congolais — cartes", [
      {
        tag: "23 JUIN 2022 · PREMIÈRE REQUÊTE",
        titre: "Capacité et représentation",
        paragraphes: [
          "La requête a été introduite par Gaudéric MAMBOU au nom de plusieurs organisations professionnelles. Décision n° 007/DCC/SVA/22 du 7 juillet 2022.",
          "La difficulté retenue concerne les pièces établissant l’existence juridique et la capacité d’agir des organisations représentées. Le grief constitutionnel n’est pas examiné au fond.",
        ],
      },
      {
        tag: "2 SEPTEMBRE 2022 · DEUXIÈME REQUÊTE",
        titre: "Droit constitutionnel applicable dans le temps",
        paragraphes: [
          "La requête a été introduite par KINOUANI Serge Florent. Décision n° 001/DCC/SVA/23 du 30 mars 2023.",
          "La Cour examine le régime constitutionnel applicable à une loi adoptée sous l’empire de l’Acte fondamental de transition de 1997 et écarte l’application rétroactive des exigences procédurales de la Constitution de 2015.",
        ],
      },
      {
        tag: "3 AOÛT 2023 · TROISIÈME REQUÊTE",
        titre: "Moyen manifestement nouveau",
        paragraphes: [
          "Une nouvelle requête a été introduite par KINOUANI Serge Florent. Décision n° 006/DCC/SVA/23 du 6 septembre 2023.",
          "Un moyen notamment tiré de l’article 15 de la Constitution de 2015 est qualifié de « manifestement nouveau ». La Cour oppose néanmoins l’autorité de la décision antérieure et la concentration des moyens, sans examen autonome du grief nouveau au fond.",
        ],
      },
    ]),
    listeTermes("v16_cascade_etapes", "Les cinq étapes de la cascade", "2. La cascade entropique — liste à puces", [
      {
        terme: "Injustice :",
        texte: "situation initiale en contradiction avec un principe de justice ou une garantie normative pertinente.",
      },
      {
        terme: "Incorrection :",
        texte: "absence ou insuffisance de la rectification normalement attendue.",
      },
      {
        terme: "Dysfonctionnement :",
        texte: "défaillance du mécanisme institutionnel chargé de produire l’effet correctif.",
      },
      {
        terme: "Désordre :",
        texte: "propagation ou répétition des défaillances, affectant durablement la cohérence du système.",
      },
      {
        terme: "Chaos (Isfet) :",
        texte: "terme-limite symbolique de la rupture structurelle persistante, sans signifier un effondrement inévitable.",
      },
    ]),
    listeCartes("v16_syllo", "Syllogisme Dégradé et Syllogisme Réel", "4. Du Syllogisme Dégradé au Syllogisme Réel — cartes", [
      {
        tag: "COHÉRENCE LOCALE À EXAMINER",
        titre: "Le Syllogisme Dégradé",
        paragraphes: [
          "Il désigne un raisonnement qui peut demeurer formellement cohérent tout en laissant hors examen une prémisse pertinente, notamment lorsque la règle procédurale mobilisée n’est pas interrogée quant à son fondement, à son champ et à son rapport avec les normes supérieures applicables.",
        ],
      },
      {
        tag: "RECONSTRUCTION CRITIQUE",
        titre: "Le Syllogisme Réel",
        paragraphes: [
          "Il désigne l’opération de vérification et de reconstruction des prémisses : leur origine, leur pertinence, leur hiérarchie et leur adéquation à la question juridiquement soumise. Il complète le syllogisme juridique classique ; il ne l’abolit pas et n’autorise pas le juge à s’affranchir des textes.",
        ],
      },
    ]),
    listeTermes("v16_proactivites", "Les trois niveaux de proactivité", "6. L’Imperium de la rectification — liste numérotée", [
      {
        terme: "Proactivité interprétative :",
        texte: "mobilisation des principes et critères pertinents dans une instance régulièrement ouverte.",
      },
      {
        terme: "Proactivité procédurale interne :",
        texte: "exercice des pouvoirs d’instruction, de qualification et d’examen reconnus au juge dans cette même instance, sous réserve du contradictoire.",
      },
      {
        terme: "Proactivité d’ouverture d’instance :",
        texte: "saisine d’office ou autosaisine lorsque le droit applicable attribue un titre juridique propre à cette initiative.",
      },
    ]),
  ],
};
