import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'

/**
 * Données seulement. Rattache les ventes Chariow aux tomes de la librairie :
 * identifiant du produit Chariow et lien de la page produit de chaque tome
 * (Librairie › Ouvrages › Édition numérique). Une valeur déjà saisie au
 * back-office n'est jamais remplacée.
 */
const PRODUITS = {
  'tome-i': { id: 'prd_tnir8r4b', lien: 'https://principes-retrouves.mychariow.store/prd_tnir8r4b' },
  'tome-ii': { id: 'prd_mb1x8m2v', lien: 'https://principes-retrouves.mychariow.store/prd_mb1x8m2v' },
} as const

type Numerique = { produit_chariow?: string | null; lien_chariow?: string | null } & Record<string, unknown>

export async function up({ payload }: MigrateUpArgs): Promise<void> {
  for (const [tome, produit] of Object.entries(PRODUITS)) {
    const { docs } = await payload.find({
      collection: 'ouvrages',
      where: { tome: { equals: tome } },
      limit: 1,
      depth: 0,
    })
    const doc = docs[0] as unknown as { id: string | number; numerique?: Numerique } | undefined
    if (!doc) {
      payload.logger.info(`Produits Chariow : ${tome} absent de la librairie, rien à faire`)
      continue
    }
    const numerique: Numerique = { ...(doc.numerique ?? {}) }
    const avant = JSON.stringify(numerique)
    if (!numerique.produit_chariow?.trim()) numerique.produit_chariow = produit.id
    if (!numerique.lien_chariow?.trim()) numerique.lien_chariow = produit.lien
    if (JSON.stringify(numerique) === avant) continue
    await payload.update({ collection: 'ouvrages', id: doc.id, data: { numerique } as never, depth: 0 })
    payload.logger.info(`Produits Chariow : ${tome} rattaché à ${produit.id}`)
  }
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  payload.logger.info('Produits Chariow : rien à annuler (valeurs modifiables au back-office).')
}
