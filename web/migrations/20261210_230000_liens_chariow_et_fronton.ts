import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { PAGE_PAR_CLE } from '@/content/blocs'
import { nomChamp, slugGlobalDuBloc } from '@/payload/globals/contenu'

/**
 * Données seulement.
 *
 * 1. Liens d'achat Chariow des deux tomes (Boutique › Vente des ouvrages),
 *    fournis par l'auteur. Un lien déjà saisi au back-office n'est jamais
 *    remplacé ; le diptyque reste sans lien (pas encore de fiche produit).
 * 2. Titre du bandeau de la Nouvelle Thèbes sur le Fronton : « LA NOUVELLE
 *    THÈBES, CITÉ DU SAVOIR » (version française seulement), uniquement s'il
 *    porte encore l'ancien texte par défaut.
 */
const LIENS = {
  tome_i: 'https://principes-retrouves.mychariow.store/prd_tnir8r4b',
  tome_ii: 'https://principes-retrouves.mychariow.store/prd_mb1x8m2v',
} as const

const THEBES_CLE = 'fronton.thebes_titre'
const THEBES_ANCIEN = 'LA NOUVELLE THÈBES — CITÉ DU SAVOIR'
const THEBES_NOUVEAU = 'LA NOUVELLE THÈBES, CITÉ DU SAVOIR'

type Groupe = { lien_achat?: string | null } | null | undefined

export async function up({ payload }: MigrateUpArgs): Promise<void> {
  const vente = (await payload.findGlobal({ slug: 'vente-ouvrages', depth: 0 })) as unknown as Record<
    string,
    Groupe
  >
  const data: Record<string, Record<string, unknown>> = {}
  for (const [tome, lien] of Object.entries(LIENS)) {
    const actuel = vente?.[tome]?.lien_achat?.trim()
    if (!actuel) data[tome] = { ...(vente?.[tome] ?? {}), lien_achat: lien }
  }
  if (Object.keys(data).length) {
    await payload.updateGlobal({ slug: 'vente-ouvrages', data: data as never, depth: 0 })
    payload.logger.info(`Vente des ouvrages : liens Chariow renseignés (${Object.keys(data).join(', ')})`)
  } else payload.logger.info('Vente des ouvrages : liens déjà renseignés, rien à faire')

  const page = PAGE_PAR_CLE.get(THEBES_CLE)
  if (!page) return
  const slug = slugGlobalDuBloc(page, THEBES_CLE)
  const champ = nomChamp(THEBES_CLE)
  const g = (await payload.findGlobal({
    slug: slug as never,
    locale: 'fr',
    fallbackLocale: false as never,
    depth: 0,
  })) as unknown as Record<string, unknown>
  const valeur = g?.[champ]
  if (typeof valeur === 'string' && valeur.trim() === THEBES_ANCIEN) {
    await payload.updateGlobal({ slug: slug as never, locale: 'fr', data: { [champ]: THEBES_NOUVEAU } as never, depth: 0 })
    payload.logger.info('Fronton : titre de la Nouvelle Thèbes mis à jour')
  }
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  payload.logger.info('Liens Chariow et titre du Fronton : rien à annuler (valeurs modifiables au back-office).')
}
