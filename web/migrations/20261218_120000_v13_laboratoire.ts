import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { PAGE_PAR_CLE } from '@/content/blocs'
import { nomChamp, slugGlobalDuBloc } from '@/payload/globals/contenu'

/**
 * Page « Le Laboratoire » : alignement sur la maquette V13 du client (données
 * seulement, les champs sont créés par la migration de schéma précédente).
 *
 * Les pages servent le texte du back-office dès qu'il diffère du texte
 * d'origine : une base qui porte encore l'ancien texte garderait l'ancien
 * affichage malgré le nouveau texte du code. Chaque texte ci-dessous n'est donc
 * remplacé que s'il est vide ou s'il porte encore l'ancien texte d'origine
 * (un texte modifié au back-office est conservé et journalisé). Les listes
 * suivent la même règle, ligne à ligne : les identifiants des lignes (donc
 * leurs traductions) sont conservés. Seule la langue « fr » est écrite ; les
 * traductions sont reprises par la migration suivante.
 */
type Remplacement = { cle: string; nouveau: string; anciens: string[] }
type Carte = { tag: string; titre: string; paragraphes: string[] }
type Terme = { terme: string; texte: string }
type Obj = Record<string, unknown>

const REMPLACEMENTS: Remplacement[] = [
  {
    "cle": "laboratoire.seo.description",
    "nouveau": "De l’anomalie juridictionnelle à la reconstruction du raisonnement et aux conditions juridiques de la rectification.",
    "anciens": [
      "Le Laboratoire : des faits juridictionnels à la matrice de Maât, puis à la reconstruction pratique des questions du droit contemporain."
    ]
  },
  {
    "cle": "laboratoire.v16_tete.surtitre",
    "nouveau": "Tome II · Laboratoire empirique, théorique et comparatif",
    "anciens": [
      "Espace d’application et de confrontation"
    ]
  },
  {
    "cle": "laboratoire.v16_tete.intro",
    "nouveau": "De l’anomalie juridictionnelle à la reconstruction du raisonnement et aux conditions juridiques de la rectification.",
    "anciens": [
      "Des faits juridictionnels à la matrice de Maât, puis à la reconstruction pratique des questions du droit contemporain."
    ]
  },
  {
    "cle": "laboratoire.v16_tete.embleme_alt",
    "nouveau": "Emblème de Maât : plume centrale et ailes dorées déployées",
    "anciens": []
  },
  {
    "cle": "laboratoire.v16_ouverture.chapeau",
    "nouveau": "Le Laboratoire est le lieu où l’architecture principielle du Tome I est éprouvée dans le champ du droit constitutionnel. Le Tome II ne part ni d’une théorie préalable de l’activisme judiciaire ni d’une conclusion générale sur l’ineffectivité du droit. Il prend appui sur des séquences contentieuses déterminées, distingue les réponses juridictionnelles, construit les difficultés qu’elles révèlent, puis confronte les hypothèses aux expériences comparées et aux exigences du droit positif.",
    "anciens": [
      "Le Laboratoire constitue l’espace d’application de la théorie. Le Tome II en représente la première application juridictionnelle développée. La démarche ne plaque pas une conclusion sur les faits : elle part d’un dossier déterminé, distingue les réponses juridictionnelles, formule ensuite la question scientifique et construit progressivement ses outils conceptuels et pratiques."
    ]
  },
  {
    "cle": "laboratoire.v16_s1.titre",
    "nouveau": "1. Le laboratoire congolais : trois séquences contentieuses distinctes",
    "anciens": [
      "1. Le laboratoire congolais : trois requêtes, trois réponses"
    ]
  },
  {
    "cle": "laboratoire.v16_s1.texte",
    "nouveau": "Le point de départ empirique est constitué par trois requêtes relatives à la loi n° 2-2000 du 1er février 2000 portant organisation de la pêche maritime. Leur succession ne doit pas être réduite à une réponse juridictionnelle uniforme : chaque séquence présente un requérant, un objet procédural, des moyens et des motifs qui lui sont propres.",
    "anciens": [
      "Les trois requêtes portent sur la loi n° 2-2000 du 1er février 2000 portant organisation de la pêche maritime. Leur succession constitue le matériau empirique initial. Les différences de requérants, de moyens et de motifs doivent être conservées."
    ]
  },
  {
    "cle": "laboratoire.v16_s1.constat_intitule",
    "nouveau": "Précaution de méthode :",
    "anciens": [
      "Constat de méthode :"
    ]
  },
  {
    "cle": "laboratoire.v16_s1.constat_texte",
    "nouveau": "ces trois réponses sont juridiquement différentes. Elles ne démontrent pas, à elles seules, une défaillance générale du contrôle de constitutionnalité. Elles font apparaître une question circonscrite : comment apprécier la portée d’une clôture lorsque la question effectivement tranchée et le grief ultérieurement présenté ne se recouvrent pas nécessairement ?",
    "anciens": [
      "la première décision porte sur la capacité de représentation ; la deuxième sur le droit constitutionnel applicable dans le temps ; la troisième sur la nouveauté d’un moyen et la clôture procédurale. Ces trois réponses ne sont ni identiques ni réductibles à un refus uniforme d’examiner le fond."
    ]
  },
  {
    "cle": "laboratoire.v16_s2.titre",
    "nouveau": "2. La cascade entropique du désordre juridique",
    "anciens": [
      "2. De l’observation à la question scientifique"
    ]
  },
  {
    "cle": "laboratoire.v16_s2.p1",
    "nouveau": "Le Tome II formalise une dynamique possible de dégradation de l’ordre juridique. Elle ne constitue ni une loi physique ni une évolution automatique : chaque transition doit être établie à partir des faits, des mécanismes institutionnels et du droit applicable.",
    "anciens": [
      "Ce n’est qu’après l’examen différencié des trois décisions que la question de recherche peut être formulée : dans quelles conditions la protection constitutionnelle peut-elle demeurer effective lorsque les mécanismes ordinaires de saisine et de traitement des recours ne permettent pas l’examen autonome de certains griefs ?"
    ]
  },
  {
    "cle": "laboratoire.v16_s2.sequence",
    "nouveau": "Injustice → Incorrection → Dysfonctionnement → Désordre → Chaos (Isfet)",
    "anciens": []
  },
  {
    "cle": "laboratoire.v16_s3.titre",
    "nouveau": "3. La Fiction de clôture : distinguer la fin de l’instance et l’épuisement de la question",
    "anciens": [
      "3. La matrice kémitique de Maât : fondements de la reconstruction"
    ]
  },
  {
    "cle": "laboratoire.v16_s3.p1",
    "nouveau": "La Fiction de clôture désigne, dans le vocabulaire analytique de l’ouvrage, la configuration dans laquelle la clôture procédurale produit les effets d’un épuisement de la question juridique alors qu’un fondement constitutionnel autonome et juridiquement pertinent peut demeurer sans examen distinct.",
    "anciens": [
      "La recherche remonte ensuite vers les matériaux historiques, lexicaux et institutionnels de Kemet. Maât n’est pas un ornement culturel ajouté à la démonstration, ni un simple synonyme de justice. Dans la reconstruction proposée, elle constitue un principe structurant de l’ordre juste, de la vérité, de la rectitude et de la cohérence."
    ]
  },
  {
    "cle": "laboratoire.v16_s3.p2",
    "nouveau": "Cette notion ne remet pas en cause par principe l’autorité de la chose jugée. Elle invite à vérifier la correspondance entre l’étendue de la clôture et les questions effectivement tranchées : identité de l’objet, des parties, des moyens, motifs nécessaires de la décision et existence éventuelle d’une voie de droit distincte. La nouveauté d’un moyen ne commande pas, à elle seule, la réouverture d’une instance.",
    "anciens": [
      "L’investigation distingue les attestations historiques des catégories doctrinales contemporaines. Elle examine les rapports entre principe, fonction, responsabilité, plainte, correction et restauration de l’ordre, sans assimiler les institutions anciennes aux juridictions constitutionnelles modernes."
    ]
  },
  {
    "cle": "laboratoire.v16_s4.titre",
    "nouveau": "4. Du Syllogisme Dégradé au Syllogisme Réel",
    "anciens": [
      "4. Les questions du droit contemporain : conceptualiser et prendre en charge"
    ]
  },
  {
    "cle": "laboratoire.v16_s4.note",
    "nouveau": "La qualification de Syllogisme Dégradé doit être démontrée à partir du droit applicable et des motifs de la décision. Elle ne peut résulter du seul désaccord avec la solution rendue.",
    "anciens": []
  },
  {
    "cle": "laboratoire.v16_s5.titre",
    "nouveau": "5. Maât et la reconstruction de la fonction corrective",
    "anciens": [
      "5. De la théorie à l’arsenal opérationnel"
    ]
  },
  {
    "cle": "laboratoire.v16_s5.p1",
    "nouveau": "La matrice kémitique de Maât fournit un horizon principiel de compréhension de l’ordre, de la rectitude, de la responsabilité attachée à la charge et de la restauration. Le Tome II en propose une transposition doctrinale contemporaine dans l’analyse de la fonction juridictionnelle.",
    "anciens": [
      "Le Tome II ne propose pas une permission générale d’agir au juge. Il organise une méthode de vérification des conditions et des limites de l’intervention. La nécessité de restaurer un ordre ne crée jamais, à elle seule, une compétence juridictionnelle nouvelle. Le Laboratoire met ainsi en relation reconstruction conceptuelle et prise en charge pratique, sans effacer les exigences du droit positif."
    ]
  },
  {
    "cle": "laboratoire.v16_s5.chaine",
    "nouveau": "Maât → Ir Maât → Oupet → Serekh → restauration de l’ordre",
    "anciens": []
  },
  {
    "cle": "laboratoire.v16_s5.p2",
    "nouveau": "Cette chaîne relie le principe, sa mise en œuvre, la charge fonctionnelle, l’opération corrective et le résultat recherché. Elle constitue une reconstruction contemporaine à partir de matériaux kémitiques contextualisés ; elle n’est pas présentée comme une formule juridictionnelle antique littéralement attestée et ne crée aucune compétence de droit positif.",
    "anciens": []
  },
  {
    "cle": "laboratoire.v16_s6.titre",
    "nouveau": "6. L’Imperium de la rectification et les trois niveaux de proactivité",
    "anciens": []
  },
  {
    "cle": "laboratoire.v16_s6.p1",
    "nouveau": "L’Imperium de la rectification est une catégorie doctrinale destinée à penser la fonction corrective de l’office juridictionnel. Il ne signifie pas que le juge pourrait tout faire : il n’est ni un pouvoir discrétionnaire ni une source autonome de compétence.",
    "anciens": []
  },
  {
    "cle": "laboratoire.v16_s6.p2",
    "nouveau": "Une éventuelle compétence constitutionnelle de sauvegarde en cas de paralysie systémique est étudiée comme hypothèse doctrinale exceptionnelle. Elle suppose notamment de démontrer l’insuffisance des voies disponibles, la gravité et l’irréversibilité de l’atteinte ainsi que les garanties d’impartialité et de contradictoire. Elle n’est pas présentée comme une habilitation générale déjà acquise en droit congolais.",
    "anciens": []
  },
  {
    "cle": "laboratoire.v16_s6.p3",
    "nouveau": "L’Urgence Caractérisée peut renforcer l’analyse contextuelle lorsque le temps compromet l’effectivité du droit. Elle ne crée ni compétence, ni voie de droit, ni pouvoir autonome d’autosaisine.",
    "anciens": []
  },
  {
    "cle": "laboratoire.v16_s7.titre",
    "nouveau": "7. Les laboratoires comparatifs et la contre-épreuve de Rivonia",
    "anciens": []
  },
  {
    "cle": "laboratoire.v16_s7.p1",
    "nouveau": "La comparaison confronte la grille de recherche à neuf expériences juridictionnelles : Inde, Afrique du Sud, Kenya, Bénin, Colombie, Mexique, Canada, Allemagne et États-Unis. Les mécanismes observés sont hétérogènes : accès élargi au juge, initiative expressément autorisée, contrôle structurel, suivi de l’exécution, réparation normative ou conservation d’une objection doctrinale. Ils ne sont ni interchangeables ni réductibles à un modèle institutionnel unique.",
    "anciens": []
  },
  {
    "cle": "laboratoire.v16_s7.p2",
    "nouveau": "Rivonia constitue une contre-épreuve historique distincte. Le procès pénal sous l’apartheid permet d’interroger rétrospectivement la tension entre cohérence formelle du raisonnement et légitimité de l’ordre juridique. Le Syllogisme Réel y est une reconstruction doctrinale de l’auteur : Rivonia n’est ni une jurisprudence constitutionnelle contemporaine, ni une procédure de saisine d’office, ni une preuve historique de la Méthode M.",
    "anciens": []
  },
  {
    "cle": "laboratoire.v16_s8.titre",
    "nouveau": "8. L’arsenal opérationnel : neuf étapes, sans compétence implicite",
    "anciens": []
  },
  {
    "cle": "laboratoire.v16_s8.chaine",
    "nouveau": "Anomalie → Nécessité → Compétence → Initiative → Contradictoire → Motivation → Proportionnalité → Restauration → Non-substitution",
    "anciens": []
  },
  {
    "cle": "laboratoire.v16_s8.p1",
    "nouveau": "Cette chaîne constitue une grille d’analyse et de construction contentieuse. Elle ne décrit pas une séquence procédurale codifiée à l’identique dans les neuf systèmes étudiés. Elle peut conduire à conclure qu’une juridiction ne dispose pas de la compétence ou du titre d’initiative requis.",
    "anciens": []
  },
  {
    "cle": "laboratoire.v16_s8.p2",
    "nouveau": "Le guide technique d’invocation, la grille de contrôle en neuf critères cumulatifs et le modèle fictif d’arrêt pilote traduisent la recherche en instruments destinés aux praticiens. Ils ne créent ni voie de recours, ni compétence, ni pouvoir d’initiative.",
    "anciens": []
  },
  {
    "cle": "laboratoire.v16_demarche.titre",
    "nouveau": "De l’observation à la reconstruction : l’architecture du Tome II",
    "anciens": [
      "De l’observation à la reconstruction : ordre de la démarche"
    ]
  },
  {
    "cle": "laboratoire.v16_demarche.p1",
    "nouveau": "Expérience congolaise → anomalie juridiquement qualifiée → cascade entropique → examen de la Fiction de clôture → reconstruction du raisonnement → matrice de Maât → confrontation comparative → contrôle de compétence et d’initiative → arsenal opérationnel.",
    "anciens": [
      "Le laboratoire ne commence pas par une conclusion générale sur l’ineffectivité du droit contemporain. Il restitue d’abord les faits, les requêtes et les réponses juridictionnelles dans leurs différences. C’est seulement après cette observation que l’anomalie peut être formulée et que la question scientifique peut être construite."
    ]
  },
  {
    "cle": "laboratoire.v16_demarche.p2",
    "nouveau": "Le Tome I fonde l’architecture de l’intelligibilité. Le Tome II en éprouve la portée dans le champ constitutionnel. Leur articulation ne fusionne pas les deux niveaux : le socle épistémologique éclaire la reconstruction, tandis que le droit positif demeure seul à déterminer les compétences, les procédures et les remèdes juridiquement disponibles.",
    "anciens": [
      "La progression est la suivante : faits et requêtes → décisions différenciées → difficultés révélées → formulation de la question scientifique → construction théorique → confrontation comparative → formalisation de la proactivité judiciaire encadrée."
    ]
  },
  {
    "cle": "laboratoire.v16_prudence.intitule",
    "nouveau": "Principe de prudence :",
    "anciens": []
  },
  {
    "cle": "laboratoire.v16_prudence.texte",
    "nouveau": "la nécessité de corriger une anomalie ne crée jamais, à elle seule, une compétence juridictionnelle. Toute initiative demeure subordonnée au fondement juridique applicable, au contradictoire, à la motivation, à la proportionnalité et à la non-substitution.",
    "anciens": []
  }
]

/** Cartes d'origine de la liste des requêtes avant la maquette V13. */
const ANCIENNES_REQUETES: Carte[] = [
  {
    "tag": "23 JUIN 2022 · PREMIÈRE REQUÊTE",
    "titre": "Première requête — représentation d’organisations professionnelles",
    "paragraphes": [
      "La requête a été introduite le 23 juin 2022 par Monsieur MAMBOU Gaudéric, agissant au nom de plusieurs organisations professionnelles. Décision n° 007/DCC/SVA/22 du 7 juillet 2022.",
      "Irrecevabilité liée à l’insuffisance des pièces établissant l’existence juridique et la capacité d’agir des organisations représentées. Le grief constitutionnel n’est pas examiné au fond."
    ]
  },
  {
    "tag": "2 SEPTEMBRE 2022 · DEUXIÈME REQUÊTE",
    "titre": "Deuxième requête — régime constitutionnel applicable dans le temps",
    "paragraphes": [
      "La requête a été introduite le 2 septembre 2022 par Monsieur KINOUANI Serge Florent. Décision n° 001/DCC/SVA/23 du 30 mars 2023.",
      "Examen du régime constitutionnel applicable dans le temps à une loi adoptée sous l’empire de l’Acte fondamental de transition de 1997. La Cour écarte l’application rétroactive des exigences procédurales de la Constitution de 2015 et rejette la requête."
    ]
  },
  {
    "tag": "3 AOÛT 2023 · TROISIÈME REQUÊTE",
    "titre": "Troisième requête — moyen manifestement nouveau",
    "paragraphes": [
      "Une nouvelle requête a été introduite le 3 août 2023 par Monsieur KINOUANI Serge Florent. Décision n° 006/DCC/SVA/23 du 6 septembre 2023.",
      "Un moyen notamment tiré de l’article 15 de la Constitution de 2015 est qualifié de « manifestement nouveau ». La Cour oppose néanmoins l’autorité de la décision antérieure et la concentration des moyens ; la requête est déclarée irrecevable sans examen autonome du grief nouveau au fond."
    ]
  }
]

const NOUVELLES_REQUETES: Carte[] = [
  {
    "tag": "23 JUIN 2022 · PREMIÈRE REQUÊTE",
    "titre": "Capacité et représentation",
    "paragraphes": [
      "La requête a été introduite par Gaudéric MAMBOU au nom de plusieurs organisations professionnelles. Décision n° 007/DCC/SVA/22 du 7 juillet 2022.",
      "La difficulté retenue concerne les pièces établissant l’existence juridique et la capacité d’agir des organisations représentées. Le grief constitutionnel n’est pas examiné au fond."
    ]
  },
  {
    "tag": "2 SEPTEMBRE 2022 · DEUXIÈME REQUÊTE",
    "titre": "Droit constitutionnel applicable dans le temps",
    "paragraphes": [
      "La requête a été introduite par KINOUANI Serge Florent. Décision n° 001/DCC/SVA/23 du 30 mars 2023.",
      "La Cour examine le régime constitutionnel applicable à une loi adoptée sous l’empire de l’Acte fondamental de transition de 1997 et écarte l’application rétroactive des exigences procédurales de la Constitution de 2015."
    ]
  },
  {
    "tag": "3 AOÛT 2023 · TROISIÈME REQUÊTE",
    "titre": "Moyen manifestement nouveau",
    "paragraphes": [
      "Une nouvelle requête a été introduite par KINOUANI Serge Florent. Décision n° 006/DCC/SVA/23 du 6 septembre 2023.",
      "Un moyen notamment tiré de l’article 15 de la Constitution de 2015 est qualifié de « manifestement nouveau ». La Cour oppose néanmoins l’autorité de la décision antérieure et la concentration des moyens, sans examen autonome du grief nouveau au fond."
    ]
  }
]

const NOUVEAUX_SYLLOGISMES: Carte[] = [
  {
    "tag": "COHÉRENCE LOCALE À EXAMINER",
    "titre": "Le Syllogisme Dégradé",
    "paragraphes": [
      "Il désigne un raisonnement qui peut demeurer formellement cohérent tout en laissant hors examen une prémisse pertinente, notamment lorsque la règle procédurale mobilisée n’est pas interrogée quant à son fondement, à son champ et à son rapport avec les normes supérieures applicables."
    ]
  },
  {
    "tag": "RECONSTRUCTION CRITIQUE",
    "titre": "Le Syllogisme Réel",
    "paragraphes": [
      "Il désigne l’opération de vérification et de reconstruction des prémisses : leur origine, leur pertinence, leur hiérarchie et leur adéquation à la question juridiquement soumise. Il complète le syllogisme juridique classique ; il ne l’abolit pas et n’autorise pas le juge à s’affranchir des textes."
    ]
  }
]

const NOUVELLE_CASCADE: Terme[] = [
  {
    "terme": "Injustice :",
    "texte": "situation initiale en contradiction avec un principe de justice ou une garantie normative pertinente."
  },
  {
    "terme": "Incorrection :",
    "texte": "absence ou insuffisance de la rectification normalement attendue."
  },
  {
    "terme": "Dysfonctionnement :",
    "texte": "défaillance du mécanisme institutionnel chargé de produire l’effet correctif."
  },
  {
    "terme": "Désordre :",
    "texte": "propagation ou répétition des défaillances, affectant durablement la cohérence du système."
  },
  {
    "terme": "Chaos (Isfet) :",
    "texte": "terme-limite symbolique de la rupture structurelle persistante, sans signifier un effondrement inévitable."
  }
]

const NOUVELLES_PROACTIVITES: Terme[] = [
  {
    "terme": "Proactivité interprétative :",
    "texte": "mobilisation des principes et critères pertinents dans une instance régulièrement ouverte."
  },
  {
    "terme": "Proactivité procédurale interne :",
    "texte": "exercice des pouvoirs d’instruction, de qualification et d’examen reconnus au juge dans cette même instance, sous réserve du contradictoire."
  },
  {
    "terme": "Proactivité d’ouverture d’instance :",
    "texte": "saisine d’office ou autosaisine lorsque le droit applicable attribue un titre juridique propre à cette initiative."
  }
]

const SLUG = () => {
  const page = PAGE_PAR_CLE.get('laboratoire.v16_tete.titre')
  if (!page) throw new Error('Page « laboratoire » inconnue du registre')
  return slugGlobalDuBloc(page, 'laboratoire.v16_tete.titre')
}

const ligneCarte = (c: Carte, base?: Obj): Obj => {
  const anc = Array.isArray(base?.paragraphes) ? (base!.paragraphes as Obj[]) : []
  return {
    ...(base?.id ? { id: base.id } : {}),
    tag: c.tag,
    titre: c.titre,
    paragraphes: c.paragraphes.map((texte, i) => (anc[i]?.id ? { id: anc[i].id, texte } : { texte })),
  }
}

const ligneTerme = (t: Terme, base?: Obj): Obj => ({
  ...(base?.id ? { id: base.id } : {}),
  terme: t.terme,
  texte: t.texte,
})

const memeCarte = (ligne: Obj, c: Carte): boolean => {
  const ps = Array.isArray(ligne.paragraphes) ? (ligne.paragraphes as Obj[]).map((p) => String(p.texte ?? '')) : []
  return (
    String(ligne.tag ?? '') === c.tag &&
    String(ligne.titre ?? '') === c.titre &&
    ps.length === c.paragraphes.length &&
    ps.every((p, i) => p === c.paragraphes[i])
  )
}

export async function up({ payload }: MigrateUpArgs): Promise<void> {
  const slug = SLUG()
  const lire = async (): Promise<Obj> =>
    (await payload.findGlobal({ slug, locale: 'fr', fallbackLocale: false as never, depth: 0 })) as unknown as Obj

  // 1. Textes simples.
  const actuel = await lire()
  const data: Obj = {}
  for (const r of REMPLACEMENTS) {
    const page = PAGE_PAR_CLE.get(r.cle)
    if (!page) throw new Error(`Bloc inconnu du registre : ${r.cle}`)
    if (slugGlobalDuBloc(page, r.cle) !== slug) throw new Error(`Bloc hors du global ${slug} : ${r.cle}`)
    const champ = nomChamp(r.cle)
    const valeur = typeof actuel?.[champ] === 'string' ? (actuel[champ] as string).trim() : ''
    if (valeur === r.nouveau) continue
    if (valeur === '' || r.anciens.includes(valeur)) {
      data[champ] = r.nouveau
      payload.logger.info(`Laboratoire V13 : ${r.cle} mis à jour`)
    } else {
      payload.logger.info(`Laboratoire V13 : ${r.cle} modifié au back-office, conservé`)
    }
  }
  if (Object.keys(data).length > 0) await payload.updateGlobal({ slug, locale: 'fr', data: data as never, depth: 0 })

  // 2. Listes.
  const listes = await lire()
  const dataListes: Obj = {}
  const lignes = (nom: string): Obj[] => (Array.isArray(listes[nom]) ? (listes[nom] as Obj[]) : [])

  const requetes = lignes('v16_requetes')
  if (requetes.length === 0) {
    dataListes.v16_requetes = NOUVELLES_REQUETES.map((c) => ligneCarte(c))
  } else if (requetes.length === ANCIENNES_REQUETES.length && requetes.every((l, i) => memeCarte(l, ANCIENNES_REQUETES[i]))) {
    dataListes.v16_requetes = NOUVELLES_REQUETES.map((c, i) => ligneCarte(c, requetes[i]))
  } else if (!requetes.every((l, i) => NOUVELLES_REQUETES[i] && memeCarte(l, NOUVELLES_REQUETES[i]))) {
    payload.logger.info('Laboratoire V13 : liste v16_requetes modifiée au back-office, conservée')
  }

  if (lignes('v16_syllo').length === 0) dataListes.v16_syllo = NOUVEAUX_SYLLOGISMES.map((c) => ligneCarte(c))
  if (lignes('v16_cascade_etapes').length === 0) dataListes.v16_cascade_etapes = NOUVELLE_CASCADE.map((t) => ligneTerme(t))
  if (lignes('v16_proactivites').length === 0) dataListes.v16_proactivites = NOUVELLES_PROACTIVITES.map((t) => ligneTerme(t))

  if (Object.keys(dataListes).length > 0) {
    await payload.updateGlobal({ slug, locale: 'fr', data: dataListes as never, depth: 0 })
    payload.logger.info(`Laboratoire V13 : listes mises à jour (${Object.keys(dataListes).join(', ')})`)
  }
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  // Données seulement : les textes restent modifiables au back-office.
  payload.logger.info('Laboratoire V13 : rien à annuler.')
}
