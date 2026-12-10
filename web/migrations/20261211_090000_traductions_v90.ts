import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { appliquerTraductions } from '@/payload/parcours-traductions'
import en from '../content/traductions/en.json'
import es from '../content/traductions/es.json'
import pt from '../content/traductions/pt.json'
import reecrites from '../content/traductions/lot-v90.json'

/**
 * Traduction (EN, ES, PT-PT) des textes des globals et collections de contenu
 * modifiés ou ajoutés par les maquettes V74 et V90 (Fronton, Accueil,
 * Concepts, Manifeste, Achat, Blog, Laboratoire, Transmission, Kongo–Kemet…).
 * Sont exclus : le corps des extraits de lecture (collection « textes-lecture »).
 *
 * Données seulement. Le français n'est jamais modifié.
 *
 * Les textes du lot (content/traductions/lot-v90.json) sont des textes
 * français réécrits ou nouveaux. Quand un texte a été réécrit, la base porte
 * encore l'ancienne traduction de l'ANCIEN texte : elle n'est ni vide ni une
 * copie du français et la règle habituelle (ne jamais écraser une traduction
 * existante) la laisserait en place. On passe donc la liste du lot en option
 * (`reecrites`) : pour ces seuls textes, la traduction du dictionnaire remplace
 * la valeur de la langue cible. Tous les autres textes suivent la règle
 * habituelle : une traduction saisie pour un texte français inchangé n'est
 * jamais touchée. Rejouer la migration est sans effet (même valeur).
 */
export async function up({ payload }: MigrateUpArgs): Promise<void> {
  await appliquerTraductions(
    payload,
    { en: en as Record<string, string>, es: es as Record<string, string>, pt: pt as Record<string, string> },
    { reecrites: reecrites as string[] },
  )
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  payload.logger.info('Traductions V90 : rien à annuler.')
}
