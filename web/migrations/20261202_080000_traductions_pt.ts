import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { appliquerTraductions } from '@/payload/parcours-traductions'
import pt from '../content/traductions/pt.json'

/**
 * Traduction portugaise (pt-PT) de tous les contenus : chaque texte français
 * reçoit sa traduction (content/traductions/pt.json) là où le portugais est
 * vide ou n'est qu'une copie du français. Le français et les autres langues ne
 * sont jamais modifiés. Données seulement ; la langue « pt » elle-même est
 * ajoutée par la migration précédente (20261202_074331_langue_portugais).
 */
export async function up({ payload }: MigrateUpArgs): Promise<void> {
  await appliquerTraductions(payload, { pt: pt as Record<string, string> })
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  payload.logger.info('Traductions PT : rien à annuler.')
}
