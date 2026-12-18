import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { appliquerTraductions } from '@/payload/parcours-traductions'
import en from '../content/traductions/en.json'
import es from '../content/traductions/es.json'
import pt from '../content/traductions/pt.json'
import v13en from '../content/traductions/v13-textes/en.json'
import v13es from '../content/traductions/v13-textes/es.json'
import v13pt from '../content/traductions/v13-textes/pt.json'
import reecrites from '../content/traductions/v13-textes/reecrites.json'

/**
 * Traduction (EN, ES, PT-PT) des textes français de la maquette V13 posés par
 * la migration précédente. Données seulement ; le français n'est jamais
 * modifié. Les dictionnaires existants sont complétés par ceux du lot V13
 * (content/traductions/v13-textes). Les textes de « reecrites.json » sont des
 * textes français réécrits : leur traduction remplace celle de l'ancien texte.
 * Une traduction saisie n'est jamais écrasée pour les autres textes. Rejouer
 * la migration est sans effet.
 */
export async function up({ payload }: MigrateUpArgs): Promise<void> {
  await appliquerTraductions(
    payload,
    {
      en: { ...(en as Record<string, string>), ...(v13en as Record<string, string>) },
      es: { ...(es as Record<string, string>), ...(v13es as Record<string, string>) },
      pt: { ...(pt as Record<string, string>), ...(v13pt as Record<string, string>) },
    },
    { reecrites: reecrites as string[] },
  )
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  payload.logger.info('Traductions V13 : rien à annuler.')
}
