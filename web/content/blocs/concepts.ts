import type { PageBlocs } from "./types";
import { listeCartes, listeTermes, simple as s } from "./fabrique-v16";

const SEO = "Référencement (Google)";
const ENTETE = "En-tête de page (bandeau bleu nuit)";
const OUV = "Ouverture";
const PLANS = "Trois plans à ne jamais confondre";
const SOCLE = "Le socle principiel et structurel";
const GENESE = "Genèse, symbolisation et formalisation";
const MESURE = "La reconstruction et la mesure";
const CASC = "La dynamique de décomposition : cascade entropique";
const JUR = "Les concepts du laboratoire juridique";
const META = "Science Métamoderne et École de pensée de Brazzaville";
const ELL = "L’ellipse méthodologique";
const DIAG = "La cascade entropique : structure du diagnostic";
const DECLIN = "Déclin et intelligibilité commune";
const OPS = "Les opérateurs de la matrice kémitique";
const CASC_JUR = "La cascade entropique du désordre juridique";
const PRO = "La proactivité judiciaire encadrée : guide technique";
const CANON = "Fin de page — Le Canon de la découverte";
const LIVRE = "Fin de page — Livre des livres et unité des sciences";
const ANCRE = "Chaque carte porte une ancre de lien stable (/concepts#…) : ne pas modifier le champ « Ancre ».";
const V74_RUBRIQUES = "Les dix rubriques conceptuelles";

/** Textes de la page « Concepts et vocabulaire de recherche » (prototype maître V16). */
export const CONCEPTS_BLOCS: PageBlocs = {
  page: "concepts",
  chemin: "/concepts",
  titre: "Concepts et vocabulaire de recherche",
  blocs: [
    s("concepts.seo.titre", "Titre (onglet et Google)", SEO, "Concepts et vocabulaire de recherche — Principes Retrouvés"),
    s(
      "concepts.seo.description",
      "Description (Google)",
      SEO,
      "Les notions qui structurent la reconstruction de l’intelligibilité et son application dans le champ juridique : Maât, Σ, CRGI, Méthode M, cascade entropique.",
    ),
    s("concepts.v16_tete.surtitre", "Surtitre doré", ENTETE, "Infrastructure conceptuelle"),
    s("concepts.v16_tete.titre", "Titre de la page (H1)", ENTETE, "Concepts et vocabulaire de recherche"),
    s(
      "concepts.v16_tete.intro",
      "Phrase d’introduction",
      ENTETE,
      "Une carte de pensée, non un simple glossaire : dix ensembles articulés pour retrouver les principes, les opérations et les conditions de l’intelligibilité.",
    ),
    s(
      "concepts.v16_ouverture.chapeau",
      "Chapeau (grand texte d’ouverture)",
      OUV,
      "Les notions qui structurent Les Principes Retrouvés sont présentées selon leur fonction et leur statut : concepts constitués, concepts en formalisation et programmes de recherche.",
    ),
    s(
      "concepts.v16_ouverture.statut",
      "Note sur le statut des notions du Tome II (sous le chapeau)",
      OUV,
      "Les notions du Tome II sont distinguées selon leur statut : certaines décrivent des mécanismes du droit positif ; d’autres sont des catégories doctrinales proposées par l’auteur ; les hypothèses de sauvegarde restent des programmes de recherche soumis à l’épreuve.",
    ),
    s("concepts.v16_plans.titre", "Titre de section", PLANS, "Trois plans à ne jamais confondre"),
    s("concepts.v16_socle.titre", "Titre de section", SOCLE, "Le socle principiel et structurel"),
    s("concepts.v16_genese.titre", "Titre de section", GENESE, "Genèse, symbolisation et formalisation"),
    s("concepts.v16_genese.surtitre", "Encadré — surtitre doré", GENESE, "CRGI · SÉQUENCE DE RÉFÉRENCE"),
    s(
      "concepts.v16_genese.sequence",
      "Encadré — séquence",
      GENESE,
      "Phénomène → Saisie de la relation → Interprétation → Détermination → Symbolisation → Formalisation",
    ),
    s(
      "concepts.v16_genese.texte",
      "Encadré — texte",
      GENESE,
      "La symbolisation est un moment propre de la genèse de l’intelligibilité. La formalisation en constitue une détermination ultérieure ; elle ne peut être rétroactivement traitée comme l’origine absolue de la relation exprimée.",
    ),
    s("concepts.v16_mesure.titre", "Titre de section", MESURE, "La reconstruction et la mesure"),
    s("concepts.v16_cascade.titre", "Titre de section", CASC, "La dynamique de décomposition : cascade entropique"),
    s("concepts.v16_cascade.carte_titre", "Carte — titre", CASC, "Cascade entropique"),
    s(
      "concepts.v16_cascade.carte_p1",
      "Carte — paragraphe 1",
      CASC,
      "Processus de décomposition organique qui apparaît lorsque la spécialisation, la segmentation, la fragmentation et la désarticulation conduisent à la perte de l’intelligibilité commune, à la désorientation puis à la décomposition. La cascade entropique ne concerne pas seulement la connaissance : elle peut également affecter l’organisation de la Cité et, plus généralement, toute organisation structurelle.",
    ),
    s(
      "concepts.v16_cascade.carte_p2",
      "Carte — paragraphe 2",
      CASC,
      "La dynamique n’est pas présentée comme une fatalité : la reconnaissance de l’écart ouvre la possibilité d’une correction avant son terme.",
    ),
    s("concepts.v16_juridique.titre", "Titre de section", JUR, "Les concepts du laboratoire juridique"),
    s("concepts.v16_metamoderne.titre", "Titre de section", META, "Science Métamoderne et École de pensée de Brazzaville"),
    s(
      "concepts.v16_metamoderne.texte",
      "Paragraphe",
      META,
      "La Science Métamoderne est un Organon de réintégration et de coordination des savoirs, non une discipline concurrente. La symbolisation y est une médiation nécessaire à la construction effective de la science de l’unité. L’École de pensée de Brazzaville constitue le lieu de structuration, de discussion et de transmission de cette reconstruction, sans revendiquer un monopole de l’universel.",
    ),
    s(
      "concepts.v16_metamoderne.note",
      "Note (petits caractères)",
      META,
      "Ce glossaire oriente la lecture ; il ne remplace pas les définitions et démonstrations des ouvrages maîtres. Les concepts du Tome II sont des catégories analytiques de la recherche, non des qualifications juridictionnelles.",
    ),
    s("concepts.v16_ellipse.titre", "Titre de section", ELL, "L’ellipse méthodologique"),
    s(
      "concepts.v16_ellipse.texte",
      "Paragraphe",
      ELL,
      "Passage insuffisamment explicité du phénomène ou du résultat à la formalisation, qui laisse dans l’ombre une ou plusieurs médiations de la genèse de la connaissance. Le CRGI permet d’examiner ces médiations : saisie de la relation, interprétation, détermination et symbolisation. L’ellipse n’est pas synonyme de toute abstraction ni de toute formalisation ; elle désigne une omission dans l’explicitation du processus.",
    ),
    s("concepts.v16_diagnostic.titre", "Titre de section", DIAG, "La cascade entropique : structure du diagnostic"),
    s(
      "concepts.v16_diagnostic.p1",
      "Paragraphe 1",
      DIAG,
      "Dynamique possible de désarticulation dans laquelle la différenciation des parties n’est plus accompagnée d’une reconstruction de leurs relations. La séquence de référence est : spécialisation → segmentation → fragmentation → désarticulation → désorientation → risque de décomposition. Elle constitue un schème diagnostique, non une loi physique universelle ni une fatalité historique.",
    ),
    s(
      "concepts.v16_diagnostic.p2",
      "Paragraphe 2",
      DIAG,
      "Dans le domaine des savoirs, elle met en évidence l’écart entre l’accumulation des résultats et leur réintégration. Dans le domaine institutionnel, elle invite à examiner la perte de cohérence entre fonctions, règles, responsabilités et finalités. Son usage exige de préciser le système étudié et les indices de désarticulation observés.",
    ),
    s("concepts.v16_declin.titre", "Titre de section", DECLIN, "Déclin et intelligibilité commune"),
    s(
      "concepts.v16_declin.texte",
      "Paragraphe",
      DECLIN,
      "Le déclin dont il est question ne doit pas être compris comme une prophétie indifférenciée. Il désigne le risque qu’un système perde la capacité de reconnaître, de relier et de corriger les écarts qui affectent sa propre organisation. Le diagnostic ouvre ainsi une question opératoire : quelles relations doivent être restituées pour empêcher que la fragmentation ne se transforme en désorganisation durable ?",
    ),
    s(
      "concepts.v16_operateurs.titre",
      "Titre de section",
      OPS,
      "Les opérateurs de la matrice kémitique mobilisés dans le laboratoire juridique",
    ),
    s(
      "concepts.v16_operateurs.conclusion",
      "Paragraphe après les opérateurs",
      OPS,
      "Ces opérateurs doivent être contextualisés à partir des sources kémitiques et distingués de leur formalisation doctrinale contemporaine.",
    ),
    s("concepts.v16_cascade_juridique.titre", "Titre de section", CASC_JUR, "La cascade entropique du désordre juridique"),
    s(
      "concepts.v16_cascade_juridique.sequence",
      "Séquence",
      CASC_JUR,
      "Injustice → Incorrection → Dysfonctionnement → Désordre → Chaos (Isfet)",
    ),
    s(
      "concepts.v16_cascade_juridique.texte",
      "Paragraphe",
      CASC_JUR,
      "Cette chaîne décrit une dynamique de dégradation et les conséquences possibles d'une absence de rectification. Elle ne constitue pas une équivalence automatique entre toute irrégularité et le chaos.",
    ),
    s(
      "concepts.v16_proactivite.titre",
      "Titre de section",
      PRO,
      "La proactivité judiciaire encadrée : guide technique d’invocation",
    ),
    s(
      "concepts.v16_proactivite.sequence",
      "Séquence",
      PRO,
      "Anomalie → Nécessité → Compétence → Initiative → Contradictoire → Motivation → Proportionnalité → Restauration → Non-substitution",
    ),
    s(
      "concepts.v16_proactivite.texte",
      "Paragraphe",
      PRO,
      "La nécessité n'engendre pas la compétence. La Méthode M ne crée ni pouvoir juridictionnel ni voie de recours. Chaque étape appelle une vérification propre au droit applicable.",
    ),
    s("concepts.v16_canon.titre", "Titre", CANON, "Le Canon de la découverte en sept principes"),
    s(
      "concepts.v16_canon.p1",
      "Paragraphe 1",
      CANON,
      "Primat de l’intelligibilité sur l’opératoire ; Théorème de la Genèse Scientifique ; nécessité heuristique ; reconstruction synthétique ; double respiration du réel et de la connaissance ; non-imposition ; démonstration catégorique. Le Canon est exposé intégralement dans la Note épistémologique et développé dans le Tome I.",
    ),
    s(
      "concepts.v16_canon.p2",
      "Paragraphe 2",
      CANON,
      "Principe V : les mouvements descendant ontologique et ascendant épistémologique sont complémentaires, mais non mécaniquement inverses. Cette formulation respecte l’arbitrage doctrinal retenu pour la présentation publique.",
    ),
    s("concepts.v16_livre.titre", "Titre", LIVRE, "Livre des livres et unité des sciences"),
    s(
      "concepts.v16_livre.p1",
      "Paragraphe 1",
      LIVRE,
      "Le Livre encyclopédique universel désigne l’ambition de rechercher les conditions communes d’intelligibilité des savoirs. Il ne vise ni la fusion des disciplines ni la réduction de leurs méthodes à un langage unique.",
    ),
    s(
      "concepts.v16_livre.p2",
      "Paragraphe 2",
      LIVRE,
      "La Science Métamoderne coordonne les sciences constituées à un niveau supérieur d’intelligibilité et réintègre leurs connaissances différenciées dans l’unité structurelle du réel et de la connaissance. Cette réintégration constitue son opération propre ; elle n’abolit pas la pluralité disciplinaire.",
    ),
    s(
      "concepts.v74_rubriques.sommaire",
      "Titre du sommaire",
      V74_RUBRIQUES,
      "Parcourir les dix rubriques",
    ),
  ],
  listes: [
    listeCartes(
      "v16_plans",
      "Les trois plans",
      `${PLANS} — cartes. ${ANCRE}`,
      [
        {
          ancre: "plan_ontologique",
          tag: "PLAN ONTOLOGIQUE",
          titre: "Architecture Préalable · Pyramide Maât–Σ",
          paragraphes: [
            "Elle exprime les conditions principielle et structurelle de la manifestation et de l’intelligibilité. La pyramide est la représentation canonique de cette architecture.",
          ],
        },
        {
          ancre: "plan_genetique",
          tag: "PLAN GÉNÉTIQUE",
          titre: "CRGI · Genèse de la connaissance",
          paragraphes: [
            "Il restitue les opérations constitutives de la connaissance : phénomène, saisie de la relation, interprétation, détermination, symbolisation, formalisation.",
          ],
        },
        {
          ancre: "plan_reconstructif",
          tag: "PLAN RECONSTRUCTIF",
          titre: "M · Reconstruction",
          paragraphes: [
            "La Méthode M travaille à partir du savoir constitué pour reconstruire les relations et principes devenus obscurcis. Elle ne se confond ni avec la pyramide ni avec le CRGI.",
          ],
        },
      ],
      { ancres: true },
    ),
    listeCartes(
      "v16_socle",
      "Le socle principiel et structurel",
      `${SOCLE} — cartes. ${ANCRE}`,
      [
        {
          ancre: "maat",
          titre: "Maât",
          paragraphes: [
            "Principe d’intelligibilité au niveau principiel, issu de la matrice kémitique. Maât ne se réduit pas à une traduction morale ou culturelle et ne se confond pas avec Σ.",
          ],
        },
        {
          ancre: "sigma",
          titre: "Σ",
          paragraphes: [
            "Formalisation contemporaine de l’unité structurelle recherchée. Σ n’est ni une discipline supplémentaire ni une opération méthodologique.",
          ],
        },
        {
          ancre: "substratum_commun",
          titre: "Substratum Commun",
          paragraphes: [
            "Unité structurelle recherchée à travers la diversité des systèmes et des phénomènes, sans abolir la spécificité des objets et des méthodes disciplinaires.",
          ],
        },
        {
          ancre: "pi1_pi2",
          titre: "π₁ / π₂",
          paragraphes: [
            "π₁ désigne la différenciation ; π₂, la corrélation. Leur articulation permet de penser ensemble distinction et relation.",
          ],
        },
        {
          ancre: "voile_ontologique",
          titre: "Voile (V)",
          paragraphes: [
            "Condition de manifestation. Il ne se confond pas avec le filtrage et ne doit pas être présenté comme une opération de sélection.",
          ],
        },
        {
          ancre: "filtrage_selectif",
          titre: "Filtrage (F)",
          paragraphes: ["Fonction de sélection et d’organisation des éléments manifestés dans la constitution du savoir."],
        },
      ],
      { ancres: true, tags: false },
    ),
    listeCartes(
      "v16_mesure",
      "La reconstruction et la mesure",
      `${MESURE} — cartes. ${ANCRE}`,
      [
        {
          ancre: "methode_m",
          titre: "M — Méthode reconstructive",
          paragraphes: [
            "M organise la reconstruction à partir du savoir disponible selon le principe de Non-Perte. Elle ne garantit ni récupération immédiate ni reconstruction infaillible.",
          ],
        },
        {
          ancre: "k_m_k_prime_sigma",
          titre: "K → M → K′ → Σ",
          paragraphes: [
            "K désigne la connaissance constituée ; M la méthode reconstructive ; K′ la connaissance reconstruite ; Σ la formalisation principielle vers laquelle s’oriente la remontée.",
          ],
        },
        {
          ancre: "referentiel_intelligibilite",
          titre: "R — Référentiel d’Intelligibilité",
          paragraphes: [
            "Projection opératoire de l’Architecture dans la recherche. R explicite les critères au regard desquels K peut être examiné. R n’est pas Σ.",
          ],
        },
        {
          ancre: "ecart_r_k",
          titre: "Δ(R,K)",
          paragraphes: [
            "Écart structurel entre l’état du savoir K et les conditions d’intelligibilité formulées par R. Il appelle examen et interprétation, non conclusion automatique.",
          ],
        },
        {
          ancre: "grandeur_et_quantite",
          titre: "Grandeur et quantité",
          paragraphes: [
            "Une grandeur n’est pas nécessairement une quantité. La mesure structurelle porte sur une relation de cohérence relativement à un référentiel explicite ; elle ne mesure pas directement le principe.",
          ],
        },
        {
          ancre: "desadherence_reflexive",
          titre: "Désadhérence réflexive",
          paragraphes: [
            "Prise de distance critique à l’égard des cadres conceptuels reçus afin de réexaminer les conditions de visibilité et de validité, sans abandonner l’exigence de démonstration.",
          ],
        },
      ],
      { ancres: true, tags: false },
    ),
    listeCartes(
      "v16_juridique",
      "Les concepts du laboratoire juridique",
      `${JUR} — cartes. ${ANCRE}`,
      [
        {
          ancre: "fiction_de_cloture",
          titre: "Fiction de clôture",
          paragraphes: [
            "Catégorie analytique désignant une situation dans laquelle les effets d’une clôture procédurale peuvent s’étendre à une question constitutionnelle distincte qui n’a pas été examinée au fond. Elle ne qualifie pas, à elle seule, la légalité de la décision.",
          ],
        },
        {
          ancre: "syllogisme_degrade",
          titre: "Syllogisme dégradé",
          paragraphes: [
            "Catégorie de recherche décrivant un raisonnement qui traite la majeure formelle comme si elle épuisait les conditions de légitimité et de cohérence de l’ordre juridique.",
          ],
        },
        {
          ancre: "syllogisme_reel",
          titre: "Syllogisme réel",
          paragraphes: [
            "Reconstruction du raisonnement par réintégration du contexte, du principe et de la cohérence du système : règle → fait → contexte → principe → cohérence du système.",
          ],
        },
        {
          ancre: "proactivite_judiciaire_encadree",
          titre: "Proactivité judiciaire encadrée",
          paragraphes: [
            "Proposition doctrinale d’une intervention juridictionnelle juridiquement fondée et procéduralement encadrée. Elle suppose une compétence existante et le respect des garanties ; la nécessité ne crée pas la compétence.",
          ],
        },
      ],
      { ancres: true, tags: false },
    ),
    listeTermes("v16_operateurs", "Les opérateurs de la matrice kémitique", `${OPS} — un paragraphe par opérateur (« Terme : texte »)`, [
      { terme: "Ir Maât", texte: "mise en œuvre active du principe, pratiquer la Maât et rétablir l’ordre." },
      { terme: "Oupet", texte: "charge ou mission fonctionnelle attachée à la fonction considérée." },
      { terme: "Serekh", texte: "redressement du tort et restauration de l’ordre lésé dans la reconstruction proposée." },
      { terme: "Isfet", texte: "chaos, antithèse de Maât et terme-limite de la dégradation." },
    ]),
    {
      nom: "v74_rubriques",
      label: "Les dix rubriques conceptuelles",
      element: "Notion",
      aide: "Une notion par ligne ; les notions d’une même rubrique se suivent et portent le même intitulé de rubrique (celui-ci alimente aussi le sommaire).",
      champs: [
        { nom: "rubrique", label: "Rubrique (avec son numéro, identique pour toutes les notions de la rubrique)" },
        { nom: "titre", label: "Intitulé de la notion" },
        { nom: "texte", label: "Texte", type: "zone" },
      ],
      origine: [
        { rubrique: "I. FONDEMENTS DE L’INTELLIGIBILITÉ", titre: "Maât et le Substratum Commun", texte: "Maât est abordée comme principe d’intelligibilité : elle permet de rechercher les relations et les conditions communes qui rendent le réel compréhensible. Σ en constitue la formalisation dans l’architecture des Principes retrouvés. Le Substratum Commun ne désigne pas une uniformité des choses, mais le niveau auquel leurs différences peuvent être comprises dans une relation structurante." },
        { rubrique: "I. FONDEMENTS DE L’INTELLIGIBILITÉ", titre: "Unité structurelle et généralisation suprême", texte: "La généralisation suprême recherche les conditions structurelles communes à des réalités différentes. Elle prend en considération les relations, les proportions, la constitution, les fonctions et les changements d’échelle, sans supposer que toutes les réalités possèdent une configuration identique." },
        { rubrique: "I. FONDEMENTS DE L’INTELLIGIBILITÉ", titre: "Architecture Préalable d’Intelligibilité", texte: "L’Architecture Préalable constitue un capital cognitif antérieur à l’hypothèse ponctuelle. Elle rend certaines questions pensables et permet à l’intelligence de reconnaître une anomalie, de formuler une hypothèse et d’engager une reconstruction." },
        { rubrique: "I. FONDEMENTS DE L’INTELLIGIBILITÉ", titre: "Principe directeur", texte: "Une même loi organique peut gouverner des réalités différentes sans abolir leurs configurations propres. L’unité recherchée est structurelle et relationnelle, non une identité de surface." },
        { rubrique: "II. OPÉRATIONS DE RECONSTRUCTION", titre: "Méthode M", texte: "La Méthode M est l’opérateur de reconstruction. Elle organise les opérations par lesquelles une connaissance peut être reprise, ses relations rendues visibles et son intelligibilité rétablie." },
        { rubrique: "II. OPÉRATIONS DE RECONSTRUCTION", titre: "Trois principes directeurs", texte: "Ce regroupement constitue une présentation structurante des principes mobilisés par la Méthode M." },
        { rubrique: "II. OPÉRATIONS DE RECONSTRUCTION", titre: "Voile et Filtrage", texte: "Le Voile (V) renvoie à la condition de manifestation ; le Filtrage (F) à la sélection et à l’organisation des éléments manifestés. Ces opérations sont distinctes et ne doivent pas être confondues." },
        { rubrique: "II. OPÉRATIONS DE RECONSTRUCTION", titre: "Non-Perte et désadhérence réflexive", texte: "« Aucun principe n’est jamais perdu. » La Non-Perte ne promet pas la récupération automatique de toute donnée ou trace. Elle oriente la recherche vers les principes et relations qui peuvent demeurer reconstructibles. La désadhérence réflexive permet de suspendre les automatismes conceptuels pour réexaminer les conditions du raisonnement." },
        { rubrique: "III. GENÈSE ET FORMALISATION DE LA CONNAISSANCE", titre: "Genèse de la connaissance", texte: "La connaissance ne procède pas d’une simple accumulation. Elle engage une suite d’opérations : phénomène, saisie d’une relation, interprétation, détermination et formalisation. L’expérimentation intervient dans l’épreuve et la validation des reconstructions." },
        { rubrique: "III. GENÈSE ET FORMALISATION DE LA CONNAISSANCE", titre: "Ellipse méthodologique", texte: "L’ellipse méthodologique apparaît lorsque les médiations qui ont conduit à une connaissance sont effacées et que sa formulation finale est traitée comme si elle était son origine." },
        { rubrique: "III. GENÈSE ET FORMALISATION DE LA CONNAISSANCE", titre: "Représentation, symbolisation et formalisation", texte: "La séquence distinction → représentation → symbolisation → formalisation décrit une autre chaîne, distincte de la genèse précédente. Les deux chaînes doivent être conservées sans fusion artificielle." },
        { rubrique: "III. GENÈSE ET FORMALISATION DE LA CONNAISSANCE", titre: "K, K′ et Σ", texte: "Le mouvement K → M → K′ → Σ exprime le passage d’un savoir constitué à sa reconstruction par la Méthode M, puis à la mise en évidence de conditions d’intelligibilité communes." },
        { rubrique: "IV. SYMBOLISATION ET SCIENCE DE L’UNITÉ", titre: "Le symbole comme forme de raisonnement", texte: "Le symbole n’est pas seulement une représentation. Il peut constituer une forme de raisonnement qui rassemble et rend accessibles des relations ou des déterminations." },
        { rubrique: "IV. SYMBOLISATION ET SCIENCE DE L’UNITÉ", titre: "Processus de symbolisation", texte: "La symbolisation est l’opération cognitive par laquelle des éléments, relations ou structures différenciés sont intégrés dans une forme symbolique qui n’efface pas leurs différences, mais restaure leur unité relationnelle." },
        { rubrique: "IV. SYMBOLISATION ET SCIENCE DE L’UNITÉ", titre: "De l’analyse à la synthèse suprême", texte: "L’analyse différencie et décompose ; la synthèse reconstructive rétablit les relations ; la synthèse suprême recherche le principe organisateur qui rend cette unité intelligible. La Science de l’Unité désigne cet horizon supérieur d’intégration, et non une simple juxtaposition interdisciplinaire." },
        { rubrique: "IV. SYMBOLISATION ET SCIENCE DE L’UNITÉ", titre: "Principe", texte: "« La science de l’unité n’abolit pas les différences ; elle les intègre. »" },
        { rubrique: "V. CONNAISSANCE AVANCÉE ET FORMULATIONS PRÉVISIONNELLES", titre: "Architecture préalable et anticipation", texte: "L’Architecture Préalable rend possible la formulation d’une hypothèse face à une anomalie. Elle ne se confond pas avec l’hypothèse ponctuelle, qui doit être explicitée et éprouvée." },
        { rubrique: "V. CONNAISSANCE AVANCÉE ET FORMULATIONS PRÉVISIONNELLES", titre: "Conjecture, anticipation et prévision", texte: "Il convient de distinguer la conjecture, l’anticipation structurelle et la prévision testée. Une formulation n’acquiert un statut de connaissance prévisionnelle qu’après confrontation au réel et évaluation de ses conséquences." },
        { rubrique: "V. CONNAISSANCE AVANCÉE ET FORMULATIONS PRÉVISIONNELLES", titre: "Témoins de convergence", texte: "Les exemples de Le Verrier, Christophe Colomb, Claude Bernard, Thomas Huxley et d’autres chercheurs sont mobilisés selon leur fonction méthodologique : anticipation, exploration, confrontation, rectification ou reconstruction. Ils ne valent pas comme preuves par prestige." },
        { rubrique: "V. CONNAISSANCE AVANCÉE ET FORMULATIONS PRÉVISIONNELLES", titre: "Programme kémitique", texte: "L’étude de formulations kémitiques ultrasynthétiques ou potentiellement prévisionnelles demeure un programme de recherche. Toute interprétation exige contexte documentaire, traduction justifiée, reconstruction des relations et confrontation contrôlable." },
        { rubrique: "VI. SCIENCE MÉTAMODERNE", titre: "Une architecture de réintégration", texte: "La Science Métamoderne n’est pas une discipline supplémentaire. Elle désigne un niveau supérieur d’intelligibilité où les savoirs différenciés peuvent être coordonnés et réintégrés sans que leurs objets ou méthodes soient uniformisés." },
        { rubrique: "VI. SCIENCE MÉTAMODERNE", titre: "L’Organon", texte: "L’Organon est l’instrument intellectuel qui rend repérables les opérations et conditions communes de reconstruction. Il ne remplace pas les sciences constituées et ne constitue pas un système fermé." },
        { rubrique: "VI. SCIENCE MÉTAMODERNE", titre: "Mouvement reconstructif", texte: "K → M → K′ → Σ : le savoir constitué est repris par la méthode, réarticulé, puis rapporté aux conditions communes de son intelligibilité." },
        { rubrique: "VI. SCIENCE MÉTAMODERNE", titre: "Épreuve et ouverture", texte: "Le Tome I établit l’architecture théorique ; le Tome II en éprouve la fécondité dans le champ juridique. Cette épreuve ouvre la possibilité de vérifications et de rectifications ultérieures." },
        { rubrique: "VII. DIAGNOSTIC DES PROCESSUS DE DÉCLIN ET AMNÉSIE OPÉRATOIRE", titre: "Cascade diagnostique", texte: "La chaîne de diagnostic distingue les étapes de la désarticulation et de la perte progressive de l’intelligibilité commune. L’inertie et l’involution demeurent des dynamiques associées, et non des étapes supplémentaires." },
        { rubrique: "VII. DIAGNOSTIC DES PROCESSUS DE DÉCLIN ET AMNÉSIE OPÉRATOIRE", titre: "Dynamiques associées", texte: "L’inertie et l’involution sont des dynamiques associées ; elles ne constituent pas des étapes supplémentaires de la cascade. La cascade n’est pas présentée comme une loi empirique universelle déjà démontrée." },
        { rubrique: "VII. DIAGNOSTIC DES PROCESSUS DE DÉCLIN ET AMNÉSIE OPÉRATOIRE", titre: "Amnésie opératoire", texte: "L’amnésie opératoire désigne l’obscurcissement ou l’oubli des opérations, médiations et conditions qui ont rendu possible une connaissance, alors même que certains résultats demeurent conservés." },
        { rubrique: "VII. DIAGNOSTIC DES PROCESSUS DE DÉCLIN ET AMNÉSIE OPÉRATOIRE", titre: "De la désarticulation à la reconstruction", texte: "Le diagnostic vise à rendre visibles les ruptures relationnelles et les médiations occultées afin d’ouvrir un travail de reconstruction de l’intelligibilité." },
        { rubrique: "VIII. LOCUS KONGO–KEMET : THÈSE DIRECTRICE ET RECONSTRUCTION DES ARTICULATIONS CIVILISATIONNELLES", titre: "Accroche publique", texte: "« LE XIVe SIÈCLE DATE UN ROYAUME. IL NE DATE PAS LA NAISSANCE DE L’ESPACE KONGO. » Le repère chronologique de la formation politique du Royaume du Kongo ne marque pas le commencement de l’histoire humaine et matérielle de cet espace." },
        { rubrique: "VIII. LOCUS KONGO–KEMET : THÈSE DIRECTRICE ET RECONSTRUCTION DES ARTICULATIONS CIVILISATIONNELLES", titre: "Thèse directrice", texte: "Le chantier prend pour point de départ la profondeur humaine, culturelle et civilisationnelle plurimillénaire de l’espace historique Kongo. Il assume la reconstruction des articulations civilisationnelles entre les matrices historiques et culturelles de cet espace et les foyers kémitiques de Thèbes, de Memphis et d’Alexandrie. Cette orientation constitue la thèse directrice du programme ; elle organise l’enquête, détermine ses objets et commande la confrontation des corpus.\n\nLes relations particulières de transmission, les continuités linguistiques et les filiations institutionnelles sont examinées à partir de leurs sources propres. Leur degré d’établissement se précise proposition par proposition : cette exigence de démonstration porte sur les articulations particulières, non sur la légitimité du programme de reconstruction lui-même." },
        { rubrique: "VIII. LOCUS KONGO–KEMET : THÈSE DIRECTRICE ET RECONSTRUCTION DES ARTICULATIONS CIVILISATIONNELLES", titre: "Dimensions d’enquête", texte: "L’étude confronte les données archéologiques et matérielles, institutionnelles, spatiales, linguistiques, symboliques et historiques. Elle distingue antériorité, substrat, relation structurelle, circulation, transmission et continuité." },
        { rubrique: "VIII. LOCUS KONGO–KEMET : THÈSE DIRECTRICE ET RECONSTRUCTION DES ARTICULATIONS CIVILISATIONNELLES", titre: "Discipline probatoire", texte: "« Une ressemblance n’est pas encore une filiation ; une contemporanéité n’est pas une preuve de contact ; une lacune documentaire n’est pas une preuve d’absence. » Cette règle ne relativise pas la thèse directrice : elle impose de qualifier avec précision chaque proposition particulière. Les observations documentées, reconstructions, comparaisons fonctionnelles et propositions de transmission conservent leurs statuts distincts, afin que la démonstration progresse sans confusion de niveaux." },
        { rubrique: "VIII. LOCUS KONGO–KEMET : THÈSE DIRECTRICE ET RECONSTRUCTION DES ARTICULATIONS CIVILISATIONNELLES", titre: "Invariant de recherche", texte: "L’« invariant de conservation fonctionnelle sous transformation institutionnelle » constitue une catégorie analytique en cours de formalisation. Il permet d’interroger la persistance de fonctions à travers des transformations de leurs supports et de leurs formes institutionnelles. Sa portée est évaluée à partir des corpus ; il ne dispense pas d’établir séparément les scénarios historiques de transmission." },
        { rubrique: "IX. RECONSTRUCTION DU RAISONNEMENT JURIDIQUE", titre: "Intelligibilité du droit", texte: "Le raisonnement juridique ne se réduit ni à l’énoncé des normes ni à leur application mécanique. Sa reconstruction examine les relations entre règle, fondement, faits, contexte, compétence, procédure, motifs et finalité. Elle distingue la régularité formelle d’une décision, la question effectivement tranchée et l’effectivité du droit invoqué." },
        { rubrique: "IX. RECONSTRUCTION DU RAISONNEMENT JURIDIQUE", titre: "Le laboratoire constitutionnel congolais", texte: "Le Tome II prend appui sur des séquences déterminées du contentieux constitutionnel congolais, notamment les requêtes relatives à la loi n° 2-2000 du 1er février 2000 portant organisation de la pêche maritime. Les décisions successives sont étudiées séparément : capacité et représentation, droit constitutionnel applicable dans le temps, puis qualification d’un moyen comme manifestement nouveau. Leur distinction évite de présenter comme identiques des motifs juridictionnels différents." },
        { rubrique: "IX. RECONSTRUCTION DU RAISONNEMENT JURIDIQUE", titre: "Cascade entropique du désordre juridique", texte: "La cascade entropique formalise une dynamique possible de dégradation de l’ordre juridique : **Injustice → Incorrection → Dysfonctionnement → Désordre → Chaos (Isfet)**. Chaque passage doit être établi à partir des faits et des mécanismes institutionnels. Cette chaîne est un instrument de diagnostic doctrinal ; elle n’est ni une loi physique, ni une évolution inévitable, ni une preuve autonome de défaillance." },
        { rubrique: "IX. RECONSTRUCTION DU RAISONNEMENT JURIDIQUE", titre: "Fiction de clôture", texte: "La Fiction de clôture désigne la configuration dans laquelle une clôture procédurale peut produire l’apparence d’un épuisement de la question juridique alors qu’un grief constitutionnel distinct et déterminant n’a pas fait l’objet d’un examen autonome. Elle invite à vérifier la correspondance entre les questions effectivement tranchées et la portée attribuée à la décision. Elle ne remet pas en cause par principe l’autorité de la chose jugée et ne commande pas automatiquement la réouverture d’une instance." },
        { rubrique: "IX. RECONSTRUCTION DU RAISONNEMENT JURIDIQUE", titre: "Syllogisme Dégradé et Syllogisme Réel", texte: "Le **Syllogisme Dégradé** désigne, dans la construction de l’auteur, un raisonnement qui peut demeurer formellement cohérent tout en laissant hors examen une prémisse juridiquement pertinente ou en mobilisant une règle procédurale sans examiner suffisamment son fondement, son champ et son rapport aux normes applicables.\n\nLe **Syllogisme Réel** désigne l’opération critique de vérification et de reconstruction des prémisses : leur origine, leur pertinence, leur hiérarchie et leur adéquation à la question soumise au juge. Il complète le raisonnement juridique classique ; il ne l’abolit pas et n’autorise pas le juge à s’affranchir du droit positif. Ces qualifications doivent être démontrées à partir des textes, des faits et des motifs de la décision, et non du seul désaccord avec la solution." },
        { rubrique: "IX. RECONSTRUCTION DU RAISONNEMENT JURIDIQUE", titre: "Proactivité judiciaire encadrée : trois niveaux distincts", texte: "La proactivité judiciaire est étudiée comme une activité juridictionnelle encadrée par le droit applicable. Le Tome II distingue :\n\n- **Proactivité interprétative :** mobilisation des principes et critères pertinents dans une instance régulièrement ouverte ;\n- **Proactivité procédurale interne :** exercice des pouvoirs d’instruction, de qualification et d’examen reconnus au juge dans cette instance, sous réserve du contradictoire ;\n- **Proactivité d’ouverture d’instance :** saisine d’office ou autosaisine lorsqu’un fondement juridique propre attribue au juge un titre pour prendre cette initiative.\n\nCes trois niveaux ne se confondent pas. La nécessité d’examiner une anomalie, la compétence de la juridiction et le titre juridique de l’initiative sont des questions distinctes." },
        { rubrique: "IX. RECONSTRUCTION DU RAISONNEMENT JURIDIQUE", titre: "Imperium de la rectification", texte: "L’Imperium de la rectification est une catégorie doctrinale qui exprime l’orientation fonctionnelle de la juridiction vers la correction d’une anomalie juridiquement établie, lorsque le droit lui en donne compétence et que les conditions procédurales sont réunies. Il ne constitue ni une source autonome de compétence, ni un pouvoir discrétionnaire général, ni une autorisation de substitution à l’office des autres pouvoirs publics." },
        { rubrique: "IX. RECONSTRUCTION DU RAISONNEMENT JURIDIQUE", titre: "Matrice kémitique de Maât dans le prétoire", texte: "Le Tome II propose une transposition contemporaine de la séquence **Maât → Ir Maât → Oupet → Serekh** dans l’analyse de la fonction juridictionnelle : principe, mise en œuvre, charge fonctionnelle, opération corrective et restauration recherchée. Cette formalisation est une reconstruction doctrinale contextualisée. Elle n’est pas présentée comme une formule juridictionnelle antique littéralement attestée et ne confère aucune compétence de droit positif." },
        { rubrique: "IX. RECONSTRUCTION DU RAISONNEMENT JURIDIQUE", titre: "Urgence Caractérisée et hypothèse de sauvegarde", texte: "L’Urgence Caractérisée désigne un élément de contexte pouvant renforcer l’examen de la nécessité et de la temporalité d’une réponse. Elle ne crée, à elle seule, ni compétence, ni voie de recours, ni pouvoir d’autosaisine. De même, l’hypothèse d’une initiative de sauvegarde en cas de paralysie systémique demeure une proposition doctrinale exceptionnelle, subordonnée à la démonstration de conditions strictes ; elle n’est pas présentée comme une habilitation générale déjà acquise en droit positif." },
        { rubrique: "IX. RECONSTRUCTION DU RAISONNEMENT JURIDIQUE", titre: "Guide technique d’invocation et chaîne canonique en neuf étapes", texte: "Le protocole d’analyse et de construction d’une demande comporte neuf étapes : **Anomalie → Nécessité → Compétence → Initiative → Contradictoire → Motivation → Proportionnalité → Restauration → Non-substitution**. Il aide à ordonner l’examen d’une difficulté et les conditions d’une éventuelle intervention. Il ne crée ni voie de recours autonome, ni compétence juridictionnelle, ni droit automatique à une mesure corrective." },
        { rubrique: "IX. RECONSTRUCTION DU RAISONNEMENT JURIDIQUE", titre: "Portée comparative et contre-épreuve de Rivonia", texte: "L’expérience congolaise constitue le laboratoire initial. Les expériences de l’Inde, de l’Afrique du Sud, du Kenya, du Bénin, de la Colombie, du Mexique, du Canada, de l’Allemagne et des États-Unis servent de terrains comparatifs hétérogènes : leurs mécanismes ne sont ni identiques ni interchangeables. Rivonia constitue une contre-épreuve historique distincte. Le Syllogisme Réel appliqué à cette séquence est une reconstruction doctrinale rétrospective, non une formule attribuée aux acteurs du procès." },
        { rubrique: "IX. RECONSTRUCTION DU RAISONNEMENT JURIDIQUE", titre: "Statut des notions juridiques du Tome II", texte: "Les expressions « Fiction de clôture », « Syllogisme Dégradé », « Syllogisme Réel », « Imperium de la rectification » et « chaîne canonique » sont employées comme catégories de la construction doctrinale développée dans le Tome II. Elles ne doivent pas être présentées comme des catégories légales consacrées par le droit positif. Leur valeur tient à la définition proposée, à la cohérence de leur emploi et à leur capacité à être discutées, éprouvées et éventuellement corrigées." },
        { rubrique: "X. TRANSMISSION ET INSTITUTIONNALISATION", titre: "Transmettre la capacité de reconstruire", texte: "La transmission ne consiste pas seulement à communiquer des résultats. Elle vise à transmettre les opérations, relations et principes qui permettent de reconnaître, d’interroger et de reconstruire les savoirs." },
        { rubrique: "X. TRANSMISSION ET INSTITUTIONNALISATION", titre: "L’Organon", texte: "L’Organon constitue l’instrument intellectuel de reconstruction et le point de départ de la chaîne de transmission." },
        { rubrique: "X. TRANSMISSION ET INSTITUTIONNALISATION", titre: "L’École de pensée de Brazzaville", texte: "L’École de pensée de Brazzaville est le lieu de transmission de l’architecture reconstructive. Sa vocation ne se réduit pas à l’enseignement d’un corpus supplémentaire : elle vise l’appropriation critique de la capacité de reconstruire." },
        { rubrique: "X. TRANSMISSION ET INSTITUTIONNALISATION", titre: "La Cité du Savoir — Nouvelle Thèbes", texte: "La Cité du Savoir, ou la Nouvelle Thèbes, désigne une même réalité intellectuelle, sociale, institutionnelle et architecturale : un milieu organisé dans lequel les connaissances peuvent circuler, être confrontées, rapprochées, reconstruites et transmises, selon un parcours fonctionnel qui ne se réduit ni à un décor ni à un simple projet immobilier." },
        { rubrique: "X. TRANSMISSION ET INSTITUTIONNALISATION", titre: "Institutionnaliser sans figer", texte: "L’institutionnalisation garantit la continuité de la recherche sans enfermer ses résultats dans une orthodoxie. L’institution conserve les conditions de la recherche et demeure ouverte à la critique, à l’épreuve et à la reprise." },
        { rubrique: "X. TRANSMISSION ET INSTITUTIONNALISATION", titre: "Cycle de transmission", texte: "Reconnaître → Reconstruire → Éprouver → Transmettre → Reconstruire à nouveau. La transmission ne clôt pas le cycle : elle en garantit la continuité." },
      ],
    },
  ],
};
