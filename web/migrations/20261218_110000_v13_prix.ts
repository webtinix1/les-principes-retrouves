import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { PAGE_PAR_CLE } from '@/content/blocs'
import { nomChamp, slugGlobalDuBloc } from '@/payload/globals/contenu'

/**
 * Maquette V13 : prix de référence 69 € (Tome I), 79 € (Tome II), 129 € (diptyque),
 * et textes de la page « Acquérir les ouvrages » (données seulement, aucun champ créé).
 *
 * Une valeur n'est remplacée que si elle est vide ou si elle porte encore
 * l'ancien prix (59 pour le Tome II, 119 pour le diptyque) ou l'ancien texte ;
 * une valeur saisie au back-office est conservée.
 *   1. Boutique › Vente des ouvrages : « Prix affiché » de chaque offre (texte « 79 € ») ;
 *   2. Librairie › Ouvrages : Édition numérique › Prix affiché (nombre) ;
 *   3. Page Achat : prix, libellé des boutons et mention de fin (français, et
 *      autres langues quand elles portent encore l'ancien texte).
 * Les traductions des textes réécrits sont reprises par la migration suivante.
 */

const NOUVEAU = { 'tome-i': 69, 'tome-ii': 79, diptyque: 129 } as const
const ANCIEN: Record<keyof typeof NOUVEAU, number[]> = { 'tome-i': [], 'tome-ii': [59], diptyque: [119] }

/** « 59 € », « 59€ », « 59 » → 59 ; autre chose → null. */
function montant(v: unknown): number | null {
  if (typeof v === 'number') return v
  if (typeof v !== 'string') return null
  const m = v.replace(/[\s\u00a0\u202f]/g, '').match(/^(\d+(?:[.,]\d+)?)€?$/)
  return m ? Number(m[1].replace(',', '.')) : null
}

const vide = (v: unknown) => v === null || v === undefined || (typeof v === 'string' && v.trim() === '')
const remplacable = (tome: keyof typeof NOUVEAU, v: unknown) => vide(v) || ANCIEN[tome].includes(montant(v) ?? NaN)

type Remplacement = { cle: string; nouveau: string; anciens: string[]; vide?: boolean }

const REMPLACEMENTS: Remplacement[] = [
  { cle: 'achat.tome_i.prix', nouveau: '69 €', anciens: [], vide: true },
  { cle: 'achat.tome_ii.prix', nouveau: '79 €', anciens: ['59 €', '59€', '59\u00a0€', '59\u202f€'], vide: true },
  { cle: 'achat.diptyque.prix', nouveau: '129 €', anciens: ['119 €', '119€', '119\u00a0€', '119\u202f€'], vide: true },
  { cle: 'achat.tome_i.bouton', nouveau: 'Voir la fiche et acheter sur Chariow', anciens: ['Acheter le Tome I'] },
  { cle: 'achat.tome_ii.bouton', nouveau: 'Voir la fiche et acheter sur Chariow', anciens: ['Acheter le Tome II'] },
  {
    cle: 'achat.fin.mention',
    nouveau:
      'Les acquisitions individuelles des Tomes I et II sont accessibles sur Chariow. Les prix de référence de cette édition sont de 69 € pour le Tome I, 79 € pour le Tome II et 129 € pour le diptyque.',
    anciens: [
      'Éditions numériques proposées à l’acquisition. Les modalités de commande, de règlement et de délivrance sont précisées sur chaque fiche produit.',
    ],
  },
]

const LANGUES = ['fr', 'en', 'es', 'pt'] as const

export async function up({ payload }: MigrateUpArgs): Promise<void> {
  // 1. Vente des ouvrages (groupes tome_i / tome_ii / diptyque, champ texte « prix »).
  const vente = (await payload.findGlobal({ slug: 'vente-ouvrages', depth: 0 })) as unknown as Record<string, unknown>
  const data: Record<string, unknown> = {}
  for (const [tome, groupe] of [
    ['tome-i', 'tome_i'],
    ['tome-ii', 'tome_ii'],
    ['diptyque', 'diptyque'],
  ] as const) {
    const g = { ...((vente[groupe] as Record<string, unknown> | undefined) ?? {}) }
    if (!remplacable(tome, g.prix)) continue
    if (g.prix === `${NOUVEAU[tome]} €`) continue
    g.prix = `${NOUVEAU[tome]} €`
    data[groupe] = g
  }
  if (Object.keys(data).length) {
    await payload.updateGlobal({ slug: 'vente-ouvrages', data: data as never, depth: 0 })
    payload.logger.info(`Prix V13 : vente des ouvrages mise à jour (${Object.keys(data).join(', ')})`)
  }

  // 2. Librairie : prix de l'édition numérique (nombre).
  for (const tome of ['tome-i', 'tome-ii'] as const) {
    const { docs } = await payload.find({ collection: 'ouvrages', where: { tome: { equals: tome } }, limit: 1, depth: 0 })
    const doc = docs[0] as unknown as { id: string | number; numerique?: Record<string, unknown> } | undefined
    if (!doc) continue
    const numerique = { ...(doc.numerique ?? {}) }
    if (!remplacable(tome, numerique.prix) || numerique.prix === NOUVEAU[tome]) continue
    numerique.prix = NOUVEAU[tome]
    await payload.update({ collection: 'ouvrages', id: doc.id, data: { numerique } as never, depth: 0 })
    payload.logger.info(`Prix V13 : librairie, ${tome} à ${NOUVEAU[tome]} €`)
  }

  // 3. Textes de la page Achat.
  for (const r of REMPLACEMENTS) {
    const page = PAGE_PAR_CLE.get(r.cle)
    if (!page) throw new Error(`Bloc inconnu du registre : ${r.cle}`)
    const slug = slugGlobalDuBloc(page, r.cle)
    const champ = nomChamp(r.cle)
    for (const locale of LANGUES) {
      const actuel = (await payload.findGlobal({
        slug,
        locale,
        fallbackLocale: false as never,
        depth: 0,
      })) as unknown as Record<string, unknown>
      const valeur = typeof actuel?.[champ] === 'string' ? (actuel[champ] as string).trim() : ''
      if (valeur === r.nouveau) continue
      const ancien = r.anciens.includes(valeur)
      // Vide : seul le français est rempli, les autres langues retombent dessus.
      if (ancien || (valeur === '' && locale === 'fr' && r.vide)) {
        await payload.updateGlobal({ slug, locale, data: { [champ]: r.nouveau } as never, depth: 0 })
        payload.logger.info(`Prix V13 : ${r.cle} (${locale}) mis à jour`)
      }
    }
  }
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  // Données seulement : les prix et textes restent modifiables au back-office.
  payload.logger.info('Prix V13 : rien à annuler.')
}
