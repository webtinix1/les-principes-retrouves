import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { appliquerTraductions } from '@/payload/parcours-traductions'
import en from '../content/traductions/en.json'
import es from '../content/traductions/es.json'
import pt from '../content/traductions/pt.json'
import enV13 from '../content/traductions/v13-achat/en.json'
import esV13 from '../content/traductions/v13-achat/es.json'
import ptV13 from '../content/traductions/v13-achat/pt.json'
import reecrites from '../content/traductions/v13-achat/reecrites.json'

/**
 * Traduction (EN, ES, PT-PT) des textes réécrits de la page « Acquérir les
 * ouvrages » (maquette V13) : libellé des boutons Tome I et Tome II, mention de fin.
 *
 * Données seulement. Le français n'est jamais modifié. Les textes de
 * v13-achat/reecrites.json remplacent l'ancienne traduction de l'ancien texte ;
 * toute autre traduction saisie est conservée. Rejouer la migration est sans effet.
 */
export async function up({ payload }: MigrateUpArgs): Promise<void> {
  await appliquerTraductions(
    payload,
    {
      en: { ...(en as Record<string, string>), ...(enV13 as Record<string, string>) },
      es: { ...(es as Record<string, string>), ...(esV13 as Record<string, string>) },
      pt: { ...(pt as Record<string, string>), ...(ptV13 as Record<string, string>) },
    },
    { reecrites: reecrites as string[] },
  )
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  payload.logger.info('Traductions V13 achat : rien à annuler.')
}
