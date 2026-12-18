import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { appliquerTraductions } from '@/payload/parcours-traductions'
import en from '../content/traductions/en.json'
import es from '../content/traductions/es.json'
import pt from '../content/traductions/pt.json'
import enLabo from '../content/traductions/v13-laboratoire/en.json'
import esLabo from '../content/traductions/v13-laboratoire/es.json'
import ptLabo from '../content/traductions/v13-laboratoire/pt.json'
import reecrites from '../content/traductions/v13-laboratoire/reecrites.json'

/**
 * Traduction (EN, ES, PT-PT) des textes de la page « Le Laboratoire » alignés
 * sur la maquette V13 par la migration précédente.
 *
 * Données seulement. Le français n'est jamais modifié. Le dictionnaire de la
 * page (content/traductions/v13-laboratoire/) complète les dictionnaires
 * généraux : les textes listés dans `reecrites.json` sont des textes français
 * réécrits, dont la traduction remplace celle de l'ancien texte. Tous les
 * autres textes suivent la règle habituelle (une traduction saisie n'est
 * jamais écrasée). Rejouer la migration est sans effet.
 */
export async function up({ payload }: MigrateUpArgs): Promise<void> {
  await appliquerTraductions(
    payload,
    {
      en: { ...(en as Record<string, string>), ...(enLabo as Record<string, string>) },
      es: { ...(es as Record<string, string>), ...(esLabo as Record<string, string>) },
      pt: { ...(pt as Record<string, string>), ...(ptLabo as Record<string, string>) },
    },
    { reecrites: reecrites as string[] },
  )
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  payload.logger.info('Traductions Laboratoire V13 : rien à annuler.')
}
