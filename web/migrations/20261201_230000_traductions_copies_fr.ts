import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { appliquerTraductions } from '@/payload/parcours-traductions'
import en from '../content/traductions/en.json'
import es from '../content/traductions/es.json'

/**
 * Seconde passe des traductions EN/ES : en production, certains champs anglais
 * (titres d'onglet notamment) contenaient une COPIE du texte français, ce que
 * la première passe a pris pour une traduction existante. Une valeur identique
 * au français est désormais traitée comme non traduite et reçoit sa
 * traduction. Toute vraie traduction (différente du français) est conservée ;
 * le français n'est jamais modifié.
 */
export async function up({ payload }: MigrateUpArgs): Promise<void> {
  await appliquerTraductions(payload, { en: en as Record<string, string>, es: es as Record<string, string> })
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  payload.logger.info('Traductions EN/ES (copies du français) : rien à annuler.')
}
