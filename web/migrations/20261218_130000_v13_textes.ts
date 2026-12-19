import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { LISTE_PAR_CLE, PAGE_PAR_CLE } from '@/content/blocs'
import { nomChamp, slugGlobalDuBloc, slugsGlobal } from '@/payload/globals/contenu'

/**
 * Textes français de la maquette V13 pour les pages Manifeste (section
 * « Un diptyque »), Note épistémologique, Concepts (rubrique IX et note de
 * statut), Transmission et Déclaration (données seulement : les champs sont
 * créés par la migration de schéma précédente).
 *
 * Les pages servent le texte du back-office dès qu'il diffère du texte
 * d'origine : chaque texte n'est donc remplacé que s'il est vide ou s'il porte
 * encore l'ancien texte ; un texte modifié au back-office est conservé et
 * journalisé. Seule la langue « fr » est écrite ; les traductions sont reprises
 * par la migration suivante.
 */
type Obj = Record<string, unknown>
type Remplacement = { cle: string; nouveau: string; anciens: string[] }

const REMPLACEMENTS: Remplacement[] = [
  { cle: "manifeste.diptyque.titre", nouveau: "Un diptyque : de l’intelligibilité à l’épreuve du droit", anciens: [] },
  { cle: "manifeste.diptyque.intro", nouveau: "Les Principes Retrouvés ne se réduisent ni à une théorie isolée ni à une critique sectorielle. Le projet articule une recherche sur les conditions de l’intelligibilité et leur mise à l’épreuve dans un champ déterminé : celui du raisonnement et de l’action du juge constitutionnel.", anciens: [] },
  { cle: "manifeste.diptyque.these", nouveau: "La science ne commence ni par l’Occident, ni par la formalisation.", anciens: [] },
  { cle: "manifeste.diptyque.these_suite", nouveau: "Cette proposition ne nie ni les apports des traditions scientifiques européennes ni la puissance des instruments de formalisation. Elle rappelle que l’intelligibilité ne se confond pas avec l’histoire particulière d’une méthode, d’une institution ou d’un langage formel. Elle invite à remonter aux conditions qui rendent possible la production du savoir, puis à soumettre les reconstructions proposées à l’examen critique.", anciens: [] },
  { cle: "manifeste.diptyque.reconnaissance", nouveau: "Toute connaissance est une reconnaissance.", anciens: [] },
  { cle: "manifeste.diptyque.reconnaissance_suite", nouveau: "Reconnaître ne signifie pas répéter un savoir reçu. Il s’agit de retrouver les relations, les principes et les conditions de cohérence qu’un savoir constitué peut avoir dispersés, masqués ou insuffisamment explicités. Le principe de Non-Perte oriente cette démarche sans promettre une restitution automatique : il commande la recherche, la confrontation et la vérification.", anciens: [] },
  { cle: "manifeste.diptyque.tomes_titre", nouveau: "Les deux tomes : deux moments d’une même recherche", anciens: [] },
  { cle: "manifeste.diptyque.tome1_tag", nouveau: "TOME I — FONDEMENT THÉORIQUE", anciens: [] },
  { cle: "manifeste.diptyque.tome1_titre", nouveau: "Maât : théorie de l’intelligibilité", anciens: [] },
  { cle: "manifeste.diptyque.tome1_texte", nouveau: "Le premier tome établit le socle principiel de la recherche. À partir de Kemet et de la matrice de Maât, il développe une théorie de l’intelligibilité, en distingue les niveaux et en propose une formalisation contemporaine par Σ. Il expose ainsi l’architecture à partir de laquelle la connaissance peut être interrogée et reconstruite.", anciens: [] },
  { cle: "manifeste.diptyque.tome2_tag", nouveau: "TOME II — ÉPREUVE JURIDICTIONNELLE", anciens: [] },
  { cle: "manifeste.diptyque.tome2_titre", nouveau: "La saisine d’office, l’autosaisine et l’action positive du juge constitutionnel", anciens: [] },
  { cle: "manifeste.diptyque.tome2_texte", nouveau: "Le second tome transpose l’exigence de reconstruction dans le champ constitutionnel. À partir du laboratoire congolais et d’expériences comparées, il examine les conditions dans lesquelles le juge peut contribuer à la rectification d’un raisonnement ou d’une situation juridique, sans confondre initiative, compétence, contradictoire et respect des limites de son office. Il formalise une théorie générale de la proactivité judiciaire encadrée.", anciens: [] },
  { cle: "manifeste.diptyque.avancees_titre", nouveau: "Les sept avancées doctrinales du Tome II", anciens: [] },
  { cle: "manifeste.diptyque.avancees_intro", nouveau: "Le second tome ne propose pas une simple exhortation à l’activisme juridictionnel. Il construit une grille d’analyse et de reconstruction autour de sept avancées liées entre elles :", anciens: [] },
  { cle: "manifeste.diptyque.avancees_conclusion", nouveau: "Ces avancées sont proposées comme des constructions doctrinales à discuter et à éprouver. Elles ne se substituent pas aux textes applicables et ne confèrent pas au juge une compétence que le droit positif ne lui reconnaîtrait pas. La nécessité de rectifier ne dispense jamais d’établir la compétence, de respecter le contradictoire, de motiver l’intervention et d’en mesurer la proportionnalité.", anciens: [] },
  { cle: "manifeste.diptyque.architecture_titre", nouveau: "Une architecture intellectuelle à plusieurs niveaux", anciens: [] },
  { cle: "manifeste.diptyque.architecture_texte", nouveau: "Le diptyque s’inscrit dans une architecture plus large. Le CRGI constitue le fondement de la dynamique intellectuelle de la recherche ; Maât en représente le socle principiel ; Σ en propose la formalisation structurelle ; la Science Métamoderne en constitue l’horizon de coordination et de réintégration des connaissances. Les deux tomes forment le premier corpus de transmission de cette architecture.", anciens: [] },
  { cle: "manifeste.diptyque.articles", nouveau: "Les articles *Le Déclin annoncé de l’Occident* et *Kongo–Kemet* prolongent cette réflexion sur les conditions historiques, civilisationnelles et épistémologiques de production et de reconnaissance du savoir. Ils ne remplacent pas les démonstrations des tomes : ils ouvrent des chantiers de réflexion complémentaires, qui demeurent soumis à l’examen des sources et à la discussion critique.", anciens: [] },
  { cle: "manifeste.diptyque.bande", nouveau: "Du principe à la formalisation, de la théorie à l’épreuve juridictionnelle : Les Principes Retrouvés proposent une même exigence de reconstruction, sans renoncer à la démonstration, à la critique ni aux limites du droit positif.", anciens: [] },
  { cle: "note_epistemologique.introduction.suite", nouveau: "Dans l’architecture générale des *Principes Retrouvés*, le CRGI constitue le fondement de la dynamique intellectuelle de la recherche. Maât en représente le socle principiel ; Σ en propose la formalisation contemporaine. L’Architecture Préalable d’Intelligibilité désigne ici l’ordre structurel que la recherche s’attache à expliciter, tandis que le Référentiel d’Intelligibilité en constitue une projection opératoire pour l’examen du savoir disponible.", anciens: [] },
  { cle: "note_epistemologique.livre.avertissement", nouveau: "La section précédente exposait la fonction de coordination et de réintégration. La présente section en examine le prolongement encyclopédique : l’organisation des connaissances différenciées dans un ensemble intelligible, sans réduction des disciplines à une méthode ou à un objet unique.", anciens: [] },
  { cle: "transmission.v16_ouverture.suite_1", nouveau: "Cette transmission suppose de distinguer trois opérations complémentaires : conserver les traces et les documents dans leur intégrité ; transmettre les principes, les méthodes et les conditions de leur examen ; permettre à d’autres chercheurs de reprendre, éprouver et, le cas échéant, corriger les reconstructions proposées. La conservation protège les supports ; elle ne garantit pas à elle seule la compréhension ni la transmission d’une capacité de recherche.", anciens: [] },
  { cle: "transmission.v16_ouverture.suite_2", nouveau: "Le principe de Non-Perte — « Aucun principe n’est jamais perdu » — oriente cette démarche comme exigence de recherche et de reconstruction. Il ne signifie ni que tous les documents ont matériellement été conservés, ni que toute connaissance ancienne est immédiatement accessible, ni que les lacunes des archives peuvent être comblées par conjecture. Toute restitution doit distinguer ce qui est attesté, ce qui est inféré et ce qui demeure à vérifier.", anciens: [] },
  { cle: "transmission.v16_capacite.p1", nouveau: "La transmission ne consiste pas à reproduire indéfiniment des résultats déjà acquis. Elle consiste à transmettre la capacité de reconstruire. La relation peut être formulée ainsi : résultat transmis ≠ capacité reconstructive transmise. Communiquer une conclusion ne suffit donc pas : il faut rendre accessibles les principes mobilisés, les opérations suivies, les sources utilisées et les limites reconnues.", anciens: ["La transmission ne consiste pas à reproduire indéfiniment des résultats déjà acquis. Elle consiste à transmettre la capacité de reconstruire. La relation peut être formulée ainsi : résultat transmis ≠ capacité reconstructive transmise."] },
  { cle: "declaration.restauration.avant_1", nouveau: "Dans le prolongement de cette distinction, la recherche propose une lecture fonctionnelle de Maât appliquée à la reconstruction : le principe est posé, l’écart à l’ordre est identifié, l’exigence de rectitude est mobilisée, puis la possibilité d’une restauration est examinée. Cette lecture est une construction doctrinale contemporaine ; elle ne prétend pas reproduire une formule rituelle ou institutionnelle ancienne dont l’attestation historique serait ici établie.", anciens: [] },
  { cle: "declaration.restauration.avant_2", nouveau: "La séquence de travail mobilisée dans le corpus — Maât, Ir Maât, Oupet, Serekh et restauration — doit ainsi être comprise comme un instrument de lecture et de reconstruction. Elle ne constitue ni une transcription littérale d’un protocole judiciaire de Kemet, ni la preuve que les institutions anciennes auraient connu les catégories actuelles de saisine, d’autosaisine ou de contrôle constitutionnel.", anciens: [] },
  { cle: "declaration.restauration.apres", nouveau: "Cette distinction permet également de comprendre le passage du Tome I au Tome II. Le premier établit le cadre principiel et la formalisation de l’intelligibilité ; le second met à l’épreuve, dans le champ constitutionnel, une exigence de rectification juridictionnelle encadrée. La matrice de Maât y fonctionne comme ressource de reconstruction et critère doctrinal d’examen, jamais comme source autonome de compétence du juge.", anciens: [] },
  { cle: "concepts.v16_ouverture.statut", nouveau: "Les notions du Tome II sont distinguées selon leur statut : certaines décrivent des mécanismes du droit positif ; d’autres sont des catégories doctrinales proposées par l’auteur ; les hypothèses de sauvegarde restent des programmes de recherche soumis à l’épreuve.", anciens: [] },
]

const DIPTYQUE_AVANCEES: { terme: string; texte: string }[] = [
  {
    "terme": "La cascade entropique du désordre juridique",
    "texte": "un modèle d’analyse des enchaînements possibles entre injustice, incorrection, dysfonctionnement, désordre et chaos, sans en faire une loi mécanique ou inévitable."
  },
  {
    "terme": "La fiction de clôture",
    "texte": "l’examen critique des mécanismes de fermeture procédurale lorsque leur portée excède les questions effectivement examinées, sans nier par principe l’autorité de la chose jugée."
  },
  {
    "terme": "La distinction entre Syllogisme Dégradé et Syllogisme Réel",
    "texte": "deux catégories de reconstruction destinées à mettre au jour les altérations du raisonnement et à restituer les conditions d’un examen juridictionnel effectif."
  },
  {
    "terme": "La proactivité judiciaire encadrée",
    "texte": "la distinction entre proactivité interprétative, proactivité procédurale interne et proactivité d’ouverture de l’instance, chacune soumise à ses conditions propres."
  },
  {
    "terme": "L’Imperium de la rectification",
    "texte": "une orientation doctrinale qui place la rectification au cœur de l’exigence juridictionnelle, sans la présenter comme une source autonome de compétence."
  },
  {
    "terme": "La matrice kémitique de Maât dans le prétoire",
    "texte": "une reconstruction contemporaine qui mobilise l’exigence de justesse et de rétablissement, sans projeter abusivement des catégories actuelles sur les institutions anciennes."
  },
  {
    "terme": "La reconstruction comparative et l’outillage opératoire",
    "texte": "la mise en regard d’expériences juridictionnelles étrangères, assortie d’un guide d’invocation et d’une chaîne de contrôle destinée à encadrer toute démarche de proactivité."
  }
]

const CARTE4 = {
  ancien: "Les textes, versions, références, manuscrits et documents de travail doivent être conservés avec leur statut, leur provenance et leur chronologie.",
  nouveau: "Les textes, versions, références, manuscrits et documents de travail doivent être conservés avec leur statut (publié, validé, provisoire ou abandonné), leur provenance, leur date et leur chronologie. Une version antérieure ne doit pas être confondue avec la version de référence ; toute modification doit rester traçable.",
}

const CRGI = {
  ancien: "remplit une autre fonction : il restitue les opérations par lesquelles une connaissance se constitue.",
  nouveau: "remplit une autre fonction : elle restitue les opérations par lesquelles une connaissance se constitue.",
}

const RUBRIQUE_IX = 'IX. RECONSTRUCTION DU RAISONNEMENT JURIDIQUE'
/** Textes précédents des notions de la rubrique IX (code, V74, V90). */
const ANCIENNES_IX: Record<string, string[]> = {
  "Intelligibilité du droit": [
    "Le raisonnement juridique ne se réduit pas à l’énoncé des normes ni à leur application mécanique. Sa reconstruction rétablit les relations entre règle, fondement, faits, contexte, compétence, procédure et finalité."
  ],
  "Méthode M et droit": [
    "La Méthode M permet d’identifier une difficulté, de rendre visibles les opérations occultées et de rechercher les réponses juridiquement disponibles. Elle ne crée aucune compétence juridictionnelle et ne transforme pas une anomalie en droit automatique à l’intervention."
  ],
  "Proactivité judiciaire encadrée": [
    "L’initiative juridictionnelle ne peut être examinée qu’en présence d’un fondement juridiquement disponible. Nécessité, compétence et initiative sont des questions distinctes."
  ],
  "Guide technique d’invocation": [
    "Le protocole canonique comporte neuf étapes : Anomalie → Nécessité → Compétence → Initiative → Contradictoire → Motivation → Proportionnalité → Restauration → Non-substitution. Il encadre la construction d’une demande ; il ne crée ni voie de recours autonome ni compétence nouvelle."
  ],
  "Portée comparative": [
    "L’expérience congolaise constitue le laboratoire initial ; les expériences comparatives et Rivonia servent de terrains de confrontation. Le Syllogisme Réel à Rivonia est une reconstruction doctrinale rétrospective, non une formule attribuée aux acteurs historiques."
  ]
}
const NOUVELLES_IX: { titre: string; texte: string }[] = [
  {
    "titre": "Intelligibilité du droit",
    "texte": "Le raisonnement juridique ne se réduit ni à l’énoncé des normes ni à leur application mécanique. Sa reconstruction examine les relations entre règle, fondement, faits, contexte, compétence, procédure, motifs et finalité. Elle distingue la régularité formelle d’une décision, la question effectivement tranchée et l’effectivité du droit invoqué."
  },
  {
    "titre": "Le laboratoire constitutionnel congolais",
    "texte": "Le Tome II prend appui sur des séquences déterminées du contentieux constitutionnel congolais, notamment les requêtes relatives à la loi n° 2-2000 du 1er février 2000 portant organisation de la pêche maritime. Les décisions successives sont étudiées séparément : capacité et représentation, droit constitutionnel applicable dans le temps, puis qualification d’un moyen comme manifestement nouveau. Leur distinction évite de présenter comme identiques des motifs juridictionnels différents."
  },
  {
    "titre": "Cascade entropique du désordre juridique",
    "texte": "La cascade entropique formalise une dynamique possible de dégradation de l’ordre juridique : **Injustice → Incorrection → Dysfonctionnement → Désordre → Chaos (Isfet)**. Chaque passage doit être établi à partir des faits et des mécanismes institutionnels. Cette chaîne est un instrument de diagnostic doctrinal ; elle n’est ni une loi physique, ni une évolution inévitable, ni une preuve autonome de défaillance."
  },
  {
    "titre": "Fiction de clôture",
    "texte": "La Fiction de clôture désigne la configuration dans laquelle une clôture procédurale peut produire l’apparence d’un épuisement de la question juridique alors qu’un grief constitutionnel distinct et déterminant n’a pas fait l’objet d’un examen autonome. Elle invite à vérifier la correspondance entre les questions effectivement tranchées et la portée attribuée à la décision. Elle ne remet pas en cause par principe l’autorité de la chose jugée et ne commande pas automatiquement la réouverture d’une instance."
  },
  {
    "titre": "Syllogisme Dégradé et Syllogisme Réel",
    "texte": "Le **Syllogisme Dégradé** désigne, dans la construction de l’auteur, un raisonnement qui peut demeurer formellement cohérent tout en laissant hors examen une prémisse juridiquement pertinente ou en mobilisant une règle procédurale sans examiner suffisamment son fondement, son champ et son rapport aux normes applicables.\n\nLe **Syllogisme Réel** désigne l’opération critique de vérification et de reconstruction des prémisses : leur origine, leur pertinence, leur hiérarchie et leur adéquation à la question soumise au juge. Il complète le raisonnement juridique classique ; il ne l’abolit pas et n’autorise pas le juge à s’affranchir du droit positif. Ces qualifications doivent être démontrées à partir des textes, des faits et des motifs de la décision, et non du seul désaccord avec la solution."
  },
  {
    "titre": "Proactivité judiciaire encadrée : trois niveaux distincts",
    "texte": "La proactivité judiciaire est étudiée comme une activité juridictionnelle encadrée par le droit applicable. Le Tome II distingue :\n\n- **Proactivité interprétative :** mobilisation des principes et critères pertinents dans une instance régulièrement ouverte ;\n- **Proactivité procédurale interne :** exercice des pouvoirs d’instruction, de qualification et d’examen reconnus au juge dans cette instance, sous réserve du contradictoire ;\n- **Proactivité d’ouverture d’instance :** saisine d’office ou autosaisine lorsqu’un fondement juridique propre attribue au juge un titre pour prendre cette initiative.\n\nCes trois niveaux ne se confondent pas. La nécessité d’examiner une anomalie, la compétence de la juridiction et le titre juridique de l’initiative sont des questions distinctes."
  },
  {
    "titre": "Imperium de la rectification",
    "texte": "L’Imperium de la rectification est une catégorie doctrinale qui exprime l’orientation fonctionnelle de la juridiction vers la correction d’une anomalie juridiquement établie, lorsque le droit lui en donne compétence et que les conditions procédurales sont réunies. Il ne constitue ni une source autonome de compétence, ni un pouvoir discrétionnaire général, ni une autorisation de substitution à l’office des autres pouvoirs publics."
  },
  {
    "titre": "Matrice kémitique de Maât dans le prétoire",
    "texte": "Le Tome II propose une transposition contemporaine de la séquence **Maât → Ir Maât → Oupet → Serekh** dans l’analyse de la fonction juridictionnelle : principe, mise en œuvre, charge fonctionnelle, opération corrective et restauration recherchée. Cette formalisation est une reconstruction doctrinale contextualisée. Elle n’est pas présentée comme une formule juridictionnelle antique littéralement attestée et ne confère aucune compétence de droit positif."
  },
  {
    "titre": "Urgence Caractérisée et hypothèse de sauvegarde",
    "texte": "L’Urgence Caractérisée désigne un élément de contexte pouvant renforcer l’examen de la nécessité et de la temporalité d’une réponse. Elle ne crée, à elle seule, ni compétence, ni voie de recours, ni pouvoir d’autosaisine. De même, l’hypothèse d’une initiative de sauvegarde en cas de paralysie systémique demeure une proposition doctrinale exceptionnelle, subordonnée à la démonstration de conditions strictes ; elle n’est pas présentée comme une habilitation générale déjà acquise en droit positif."
  },
  {
    "titre": "Guide technique d’invocation et chaîne canonique en neuf étapes",
    "texte": "Le protocole d’analyse et de construction d’une demande comporte neuf étapes : **Anomalie → Nécessité → Compétence → Initiative → Contradictoire → Motivation → Proportionnalité → Restauration → Non-substitution**. Il aide à ordonner l’examen d’une difficulté et les conditions d’une éventuelle intervention. Il ne crée ni voie de recours autonome, ni compétence juridictionnelle, ni droit automatique à une mesure corrective."
  },
  {
    "titre": "Portée comparative et contre-épreuve de Rivonia",
    "texte": "L’expérience congolaise constitue le laboratoire initial. Les expériences de l’Inde, de l’Afrique du Sud, du Kenya, du Bénin, de la Colombie, du Mexique, du Canada, de l’Allemagne et des États-Unis servent de terrains comparatifs hétérogènes : leurs mécanismes ne sont ni identiques ni interchangeables. Rivonia constitue une contre-épreuve historique distincte. Le Syllogisme Réel appliqué à cette séquence est une reconstruction doctrinale rétrospective, non une formule attribuée aux acteurs du procès."
  },
  {
    "titre": "Statut des notions juridiques du Tome II",
    "texte": "Les expressions « Fiction de clôture », « Syllogisme Dégradé », « Syllogisme Réel », « Imperium de la rectification » et « chaîne canonique » sont employées comme catégories de la construction doctrinale développée dans le Tome II. Elles ne doivent pas être présentées comme des catégories légales consacrées par le droit positif. Leur valeur tient à la définition proposée, à la cohérence de leur emploi et à leur capacité à être discutées, éprouvées et éventuellement corrigées."
  }
]

const SYSTEME = ['id', 'createdAt', 'updatedAt', 'globalType', '_status']

function remplacerTexteLexical(v: unknown, ancien: string, nouveau: string): { valeur: unknown; fait: boolean } {
  let fait = false
  const marche = (x: unknown): unknown => {
    if (Array.isArray(x)) return x.map(marche)
    if (x && typeof x === 'object') {
      const o = x as Obj
      const copie: Obj = {}
      for (const [k, y] of Object.entries(o)) {
        if (k === 'text' && o.type === 'text' && typeof y === 'string' && y.includes(ancien)) {
          fait = true
          copie[k] = y.replace(ancien, nouveau)
        } else copie[k] = marche(y)
      }
      return copie
    }
    return x
  }
  return { valeur: marche(v), fait }
}

export async function up({ payload }: MigrateUpArgs): Promise<void> {
  const lire = async (slug: never) =>
    (await payload.findGlobal({ slug, locale: 'fr', fallbackLocale: false as never, depth: 0 })) as unknown as Obj

  // 1. Textes simples.
  for (const r of REMPLACEMENTS) {
    const page = PAGE_PAR_CLE.get(r.cle)
    if (!page) throw new Error(`Bloc inconnu du registre : ${r.cle}`)
    const slug = slugGlobalDuBloc(page, r.cle)
    const champ = nomChamp(r.cle)
    const actuel = await lire(slug as never)
    const valeur = typeof actuel?.[champ] === 'string' ? (actuel[champ] as string).trim() : ''
    if (valeur === r.nouveau) continue
    if (valeur === '' || r.anciens.includes(valeur)) {
      await payload.updateGlobal({ slug, locale: 'fr', data: { [champ]: r.nouveau } as never, depth: 0 })
      payload.logger.info(`Textes V13 : ${r.cle} mis à jour`)
    } else payload.logger.info(`Textes V13 : ${r.cle} modifié au back-office, conservé`)
  }

  // 2. Note épistémologique : « il restitue » → « elle restitue » (bloc riche).
  {
    const cle = 'note_epistemologique.crgi.intro'
    const page = PAGE_PAR_CLE.get(cle)
    if (!page) throw new Error(`Bloc inconnu du registre : ${cle}`)
    const slug = slugGlobalDuBloc(page, cle)
    const champ = nomChamp(cle)
    const actuel = await lire(slug as never)
    if (actuel[champ]) {
      const { valeur, fait } = remplacerTexteLexical(actuel[champ], CRGI.ancien, CRGI.nouveau)
      if (fait) {
        await payload.updateGlobal({ slug, locale: 'fr', data: { [champ]: valeur } as never, depth: 0 })
        payload.logger.info(`Textes V13 : ${cle} mis à jour`)
      } else payload.logger.info(`Textes V13 : ${cle} déjà à jour ou modifié au back-office, conservé`)
    }
  }

  const entree = (cle: string) => {
    const e = LISTE_PAR_CLE.get(cle)
    if (!e) throw new Error(`Liste inconnue du registre : ${cle}`)
    return { slug: slugsGlobal(e.page)[0] as never, liste: e.liste }
  }

  // 3. Transmission : carte « Conservation documentaire ».
  {
    const { slug, liste } = entree('transmission.v16_supports')
    const actuel = await lire(slug)
    const lignes = Array.isArray(actuel[liste.nom]) ? (actuel[liste.nom] as Obj[]) : []
    const i = lignes.findIndex((l) => l.titre === 'Conservation documentaire')
    const para = i >= 0 && Array.isArray(lignes[i].paragraphes) ? (lignes[i].paragraphes as Obj[]) : []
    if (i >= 0 && para.length === 1 && para[0].texte === CARTE4.ancien) {
      para[0] = { ...para[0], texte: CARTE4.nouveau }
      const donnees = lignes.map((l) => {
        const c = { ...l }
        for (const k of SYSTEME) delete c[k]
        return c
      })
      await payload.updateGlobal({ slug, locale: 'fr', data: { [liste.nom]: donnees } as never, depth: 0 })
      payload.logger.info('Textes V13 : carte « Conservation documentaire » mise à jour')
    } else payload.logger.info('Textes V13 : carte « Conservation documentaire » absente, à jour ou modifiée, conservée')
  }

  // 4. Manifeste : les sept avancées (liste vide → remplie).
  {
    const { slug, liste } = entree('manifeste.diptyque_avancees')
    const actuel = await lire(slug)
    const lignes = Array.isArray(actuel[liste.nom]) ? (actuel[liste.nom] as Obj[]) : []
    if (lignes.length === 0) {
      await payload.updateGlobal({ slug, locale: 'fr', data: { [liste.nom]: DIPTYQUE_AVANCEES } as never, depth: 0 })
      payload.logger.info('Textes V13 : liste des sept avancées remplie')
    } else payload.logger.info('Textes V13 : liste des sept avancées déjà renseignée, conservée')
  }

  // 5. Concepts : la rubrique IX est remplacée par les douze notions de la maquette V13,
  //    si ses cinq notions portent encore un texte précédent.
  {
    const { slug, liste } = entree('concepts.v74_rubriques')
    const actuel = await lire(slug)
    const lignes = Array.isArray(actuel[liste.nom]) ? (actuel[liste.nom] as Obj[]) : []
    const idx = lignes.map((l, i) => (l.rubrique === RUBRIQUE_IX ? i : -1)).filter((i) => i >= 0)
    if (lignes.length === 0) {
      payload.logger.info('Textes V13 : liste des rubriques vide en base, laissée à l\'amorçage.')
    } else if (idx.length === 0) {
      payload.logger.info('Textes V13 : rubrique IX introuvable, conservée.')
    } else if (NOUVELLES_IX.every((n) => lignes.some((l) => l.rubrique === RUBRIQUE_IX && l.titre === n.titre && l.texte === n.texte))) {
      payload.logger.info('Textes V13 : rubrique IX déjà à jour.')
    } else if (idx.every((i) => (ANCIENNES_IX[String(lignes[i].titre)] ?? []).includes(String(lignes[i].texte)))) {
      const nettoyer = (l: Obj) => {
        const c = { ...l }
        for (const k of SYSTEME) delete c[k]
        return c
      }
      const nouvelles = NOUVELLES_IX.map((n) => ({ rubrique: RUBRIQUE_IX, titre: n.titre, texte: n.texte }))
      const donnees = [...lignes.slice(0, idx[0]).map(nettoyer), ...nouvelles, ...lignes.slice(idx[idx.length - 1] + 1).map(nettoyer)]
      await payload.updateGlobal({ slug, locale: 'fr', data: { [liste.nom]: donnees } as never, depth: 0 })
      payload.logger.info(`Textes V13 : rubrique IX remplacée (${NOUVELLES_IX.length} notions)`)
    } else payload.logger.info('Textes V13 : rubrique IX modifiée au back-office, conservée')
  }
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  // Données seulement : les textes restent modifiables au back-office.
  payload.logger.info('Textes V13 : rien à annuler.')
}
