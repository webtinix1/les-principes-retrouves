import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { cibles, remplir } from '@/payload/parcours-traductions'
import en from '../content/traductions/en.json'
import es from '../content/traductions/es.json'

/**
 * Traductions anglaise et espagnole de tous les contenus (pages, menus,
 * interface, formulaires, tomes, Laboratoire, blog, médias).
 *
 * Données seulement, aucun changement de schéma. Chaque texte français reçoit
 * sa traduction (content/traductions/en.json et es.json, « texte français →
 * traduction ») LÀ OÙ la langue est encore vide : une traduction déjà saisie
 * au back-office n'est jamais écrasée, et le français n'est jamais modifié.
 * Un texte français modifié depuis (absent du dictionnaire) reste en repli
 * français, à traduire au back-office.
 */

const DICOS = { en: en as Record<string, string>, es: es as Record<string, string> }
const SYSTEME = ['id', 'createdAt', 'updatedAt', 'globalType', '_status']

function sansSysteme(d: unknown): Record<string, unknown> {
  const o = { ...(d as Record<string, unknown>) }
  for (const k of SYSTEME) delete o[k]
  return o
}

export async function up({ payload }: MigrateUpArgs): Promise<void> {
  const { globals, collections } = cibles(payload)
  const bilan = { en: { remplis: 0, manquants: 0, erreurs: 0 }, es: { remplis: 0, manquants: 0, erreurs: 0 } }

  for (const langue of ['en', 'es'] as const) {
    const dico = DICOS[langue]
    const b = bilan[langue]

    for (const g of globals) {
      try {
        const fr = await payload.findGlobal({ slug: g.slug as never, locale: 'fr', fallbackLocale: false as never, depth: 0 })
        const cible = await payload.findGlobal({ slug: g.slug as never, locale: langue, fallbackLocale: false as never, depth: 0 })
        const r = remplir(g.fields, fr, cible, dico)
        b.manquants += r.manquants
        if (r.remplis === 0) continue
        await payload.updateGlobal({ slug: g.slug as never, locale: langue, data: sansSysteme(r.donnees) as never, depth: 0 })
        b.remplis += r.remplis
      } catch (err) {
        b.erreurs++
        payload.logger.warn(`Traductions ${langue} : global ${g.slug} non rempli (${(err as Error).message})`)
      }
    }

    for (const c of collections) {
      const { docs } = await payload.find({
        collection: c.slug as never,
        locale: 'fr',
        fallbackLocale: false as never,
        depth: 0,
        pagination: false,
      })
      for (const fr of docs as { id: string | number }[]) {
        try {
          const cible = await payload.findByID({
            collection: c.slug as never,
            id: fr.id,
            locale: langue,
            fallbackLocale: false as never,
            depth: 0,
          })
          const r = remplir(c.fields, fr, cible, dico)
          b.manquants += r.manquants
          if (r.remplis === 0) continue
          await payload.update({
            collection: c.slug as never,
            id: fr.id,
            locale: langue,
            data: sansSysteme(r.donnees) as never,
            depth: 0,
          })
          b.remplis += r.remplis
        } catch (err) {
          b.erreurs++
          payload.logger.warn(`Traductions ${langue} : ${c.slug} ${fr.id} non rempli (${(err as Error).message})`)
        }
      }
    }
  }
  payload.logger.info(`Traductions : ${JSON.stringify(bilan)}`)
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  // Données seulement : les traductions restent modifiables au back-office.
  payload.logger.info('Traductions EN/ES : rien à annuler.')
}
