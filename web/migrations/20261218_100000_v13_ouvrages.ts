import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { PAGE_PAR_CLE } from '@/content/blocs'
import { nomChamp, slugGlobalDuBloc } from '@/payload/globals/contenu'
import { appliquerTraductions } from '@/payload/parcours-traductions'
import en from '../content/traductions/v13-ouvrages/en.json'
import es from '../content/traductions/v13-ouvrages/es.json'
import pt from '../content/traductions/v13-ouvrages/pt.json'
import reecrites from '../content/traductions/v13-ouvrages/lot.json'

/**
 * Maquette V13 — page Les ouvrages : textes français (données seulement, aucun
 * champ créé), puis traductions EN / ES / PT-PT des textes réécrits.
 *
 * Les pages servent le texte du back-office dès qu'il diffère du texte
 * d'origine : chaque texte ci-dessous n'est remplacé que s'il est vide ou
 * s'il porte encore l'ancien texte (un texte modifié au back-office est
 * conservé).
 *   - carte du Tome II : description, prix 79 € et note de prix ;
 *   - « Partie II, chapitre IV — L’Imperium de la rectification » : titre et
 *     intitulé du texte de lecture (sans accent sur Imperium).
 */
type Remplacement = { cle: string; nouveau: string; anciens: string[] }

const REMPLACEMENTS: Remplacement[] = [
  {
    cle: 'ouvrage.tome_ii.description',
    nouveau:
      'Le second mouvement : cascade entropique, Fiction de clôture, Syllogisme Dégradé et Syllogisme Réel, trois niveaux de proactivité, matrice opératoire de Maât, neuf expériences juridictionnelles, contre-épreuve de Rivonia et arsenal en neuf étapes.',
    anciens: [
      'Le second mouvement : laboratoire congolais, théorie de la clôture procédurale, comparaisons juridictionnelles, Rivonia et arsenal opérationnel.',
    ],
  },
  { cle: 'ouvrage.tome_ii.prix', nouveau: '79 €', anciens: ['59 €'] },
  {
    cle: 'ouvrage.tome_ii.note',
    nouveau: 'Prix de l’édition numérique PDF : 79 €. Prix papier non déterminé.',
    anciens: ['Prix de l’édition numérique PDF : 59 €. Prix papier non déterminé.'],
  },
]

const TITRE_ANCIEN = 'Tome II — Chapitre IV : L’Impérium de la rectification'
const TITRE_NOUVEAU = 'Tome II — Chapitre IV : L’Imperium de la rectification'
const INTITULE_ANCIEN = 'Partie II, chapitre IV — L’Impérium de la rectification'
const INTITULE_NOUVEAU = 'Partie II, chapitre IV — L’Imperium de la rectification'

export async function up({ payload }: MigrateUpArgs): Promise<void> {
  for (const r of REMPLACEMENTS) {
    const page = PAGE_PAR_CLE.get(r.cle)
    if (!page) throw new Error(`Bloc inconnu du registre : ${r.cle}`)
    const slug = slugGlobalDuBloc(page, r.cle)
    const champ = nomChamp(r.cle)
    const actuel = (await payload.findGlobal({
      slug,
      locale: 'fr',
      fallbackLocale: false as never,
      depth: 0,
    })) as unknown as Record<string, unknown>
    const valeur = typeof actuel?.[champ] === 'string' ? (actuel[champ] as string).trim() : ''
    if (valeur === r.nouveau) continue
    if (valeur === '' || r.anciens.includes(valeur)) {
      await payload.updateGlobal({ slug, locale: 'fr', data: { [champ]: r.nouveau } as never, depth: 0 })
      payload.logger.info(`V13 ouvrages : ${r.cle} mis à jour`)
    } else {
      payload.logger.info(`V13 ouvrages : ${r.cle} modifié au back-office, conservé`)
    }
  }

  // Titre du chapitre IV du Tome II (collection vide : l'amorçage lit déjà le code à jour).
  const textes = await payload.find({
    collection: 'textes-lecture',
    where: { and: [{ tome: { equals: 'tome-ii' } }, { slug: { equals: 'chapitre-iv' } }] },
    pagination: false,
    depth: 0,
    locale: 'fr',
    fallbackLocale: false as never,
  })
  for (const d of textes.docs as unknown as { id: string | number; titre?: string; intitule?: string }[]) {
    const data: Record<string, string> = {}
    if (d.titre === TITRE_ANCIEN) data.titre = TITRE_NOUVEAU
    if (d.intitule === INTITULE_ANCIEN) data.intitule = INTITULE_NOUVEAU
    if (Object.keys(data).length === 0) continue
    await payload.update({ collection: 'textes-lecture', id: d.id, data: data as never, locale: 'fr', depth: 0 })
    payload.logger.info('V13 ouvrages : titre du chapitre IV du Tome II mis à jour')
  }

  await appliquerTraductions(
    payload,
    { en: en as Record<string, string>, es: es as Record<string, string>, pt: pt as Record<string, string> },
    { reecrites: reecrites as string[] },
  )
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  // Données seulement : les textes restent modifiables au back-office.
  payload.logger.info('V13 ouvrages : rien à annuler.')
}
