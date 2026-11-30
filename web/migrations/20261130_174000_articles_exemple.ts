import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'

/**
 * Remplacée par 20261130_183000_articles_exemple_trilingue. Cette migration
 * passait avant la localisation tout en écrivant avec la configuration
 * localisée, ce qui échouait sur une base neuve. Elle ne fait plus rien ; les
 * articles déjà créés en production sont conservés (la nouvelle migration ne
 * recrée pas une adresse existante).
 */
export async function up(_args: MigrateUpArgs): Promise<void> {}

export async function down(_args: MigrateDownArgs): Promise<void> {}
