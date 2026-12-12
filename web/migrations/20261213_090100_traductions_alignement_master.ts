import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { appliquerTraductions } from '@/payload/parcours-traductions'
import en from '../content/traductions/en.json'
import es from '../content/traductions/es.json'
import pt from '../content/traductions/pt.json'
import reecrites from '../content/traductions/lot-alignement-master.json'

/**
 * Traduction (EN, ES, PT-PT) des textes français alignés sur le fichier maître
 * par la migration précédente (Les ouvrages, Lecture des tomes, Blog).
 *
 * Données seulement. Le français n'est jamais modifié. Les textes du lot
 * (content/traductions/lot-alignement-master.json) sont des textes français
 * réécrits : leur traduction du dictionnaire remplace l'ancienne traduction de
 * l'ancien texte. Tous les autres textes suivent la règle habituelle (une
 * traduction saisie n'est jamais écrasée). Rejouer la migration est sans effet.
 */
export async function up({ payload }: MigrateUpArgs): Promise<void> {
  await appliquerTraductions(
    payload,
    { en: en as Record<string, string>, es: es as Record<string, string>, pt: pt as Record<string, string> },
    { reecrites: reecrites as string[] },
  )
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  payload.logger.info('Traductions alignement maître : rien à annuler.')
}
