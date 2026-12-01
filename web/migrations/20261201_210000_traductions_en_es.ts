import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { appliquerTraductions } from '@/payload/parcours-traductions'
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
export async function up({ payload }: MigrateUpArgs): Promise<void> {
  await appliquerTraductions(payload, DICOS)
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  // Données seulement : les traductions restent modifiables au back-office.
  payload.logger.info('Traductions EN/ES : rien à annuler.')
}
