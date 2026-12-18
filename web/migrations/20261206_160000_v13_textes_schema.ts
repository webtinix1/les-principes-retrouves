import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Maquette V13 : champs ajoutés aux pages Manifeste, Note, Concepts, Transmission et Déclaration.
 * Nommée avant les migrations de données V74 : celles-ci lisent les globals avec le schéma
 * complet du code, et échoueraient sur une base vide si ces colonnes arrivaient plus tard.
 * Son instantané (…_v13_textes_schema.json) porte le nom du jour de création pour rester le
 * plus récent. Les bases déjà migrées l'exécutent à leur prochain `migrate`.
 */

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "contenu_manifeste_diptyque_avancees" (
  	"_order" integer NOT NULL,
  	"_parent_id" uuid NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "contenu_manifeste_diptyque_avancees_locales" (
  	"terme" varchar,
  	"texte" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_contenu_manifeste_v_version_diptyque_avancees" (
  	"_order" integer NOT NULL,
  	"_parent_id" uuid NOT NULL,
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_contenu_manifeste_v_version_diptyque_avancees_locales" (
  	"terme" varchar,
  	"texte" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  ALTER TABLE "contenu_manifeste_2_locales" ADD COLUMN "diptyque_titre" varchar;
  ALTER TABLE "contenu_manifeste_2_locales" ADD COLUMN "diptyque_intro" varchar;
  ALTER TABLE "contenu_manifeste_2_locales" ADD COLUMN "diptyque_these" varchar;
  ALTER TABLE "contenu_manifeste_2_locales" ADD COLUMN "diptyque_these_suite" varchar;
  ALTER TABLE "contenu_manifeste_2_locales" ADD COLUMN "diptyque_reconnaissance" varchar;
  ALTER TABLE "contenu_manifeste_2_locales" ADD COLUMN "diptyque_reconnaissance_suite" varchar;
  ALTER TABLE "contenu_manifeste_2_locales" ADD COLUMN "diptyque_tomes_titre" varchar;
  ALTER TABLE "contenu_manifeste_2_locales" ADD COLUMN "diptyque_tome1_tag" varchar;
  ALTER TABLE "contenu_manifeste_2_locales" ADD COLUMN "diptyque_tome1_titre" varchar;
  ALTER TABLE "contenu_manifeste_2_locales" ADD COLUMN "diptyque_tome1_texte" varchar;
  ALTER TABLE "contenu_manifeste_2_locales" ADD COLUMN "diptyque_tome2_tag" varchar;
  ALTER TABLE "contenu_manifeste_2_locales" ADD COLUMN "diptyque_tome2_titre" varchar;
  ALTER TABLE "contenu_manifeste_2_locales" ADD COLUMN "diptyque_tome2_texte" varchar;
  ALTER TABLE "contenu_manifeste_2_locales" ADD COLUMN "diptyque_avancees_titre" varchar;
  ALTER TABLE "contenu_manifeste_2_locales" ADD COLUMN "diptyque_avancees_intro" varchar;
  ALTER TABLE "contenu_manifeste_2_locales" ADD COLUMN "diptyque_avancees_conclusion" varchar;
  ALTER TABLE "contenu_manifeste_2_locales" ADD COLUMN "diptyque_architecture_titre" varchar;
  ALTER TABLE "contenu_manifeste_2_locales" ADD COLUMN "diptyque_architecture_texte" varchar;
  ALTER TABLE "contenu_manifeste_2_locales" ADD COLUMN "diptyque_articles" varchar;
  ALTER TABLE "contenu_manifeste_2_locales" ADD COLUMN "diptyque_bande" varchar;
  ALTER TABLE "_contenu_manifeste_2_v_locales" ADD COLUMN "version_diptyque_titre" varchar;
  ALTER TABLE "_contenu_manifeste_2_v_locales" ADD COLUMN "version_diptyque_intro" varchar;
  ALTER TABLE "_contenu_manifeste_2_v_locales" ADD COLUMN "version_diptyque_these" varchar;
  ALTER TABLE "_contenu_manifeste_2_v_locales" ADD COLUMN "version_diptyque_these_suite" varchar;
  ALTER TABLE "_contenu_manifeste_2_v_locales" ADD COLUMN "version_diptyque_reconnaissance" varchar;
  ALTER TABLE "_contenu_manifeste_2_v_locales" ADD COLUMN "version_diptyque_reconnaissance_suite" varchar;
  ALTER TABLE "_contenu_manifeste_2_v_locales" ADD COLUMN "version_diptyque_tomes_titre" varchar;
  ALTER TABLE "_contenu_manifeste_2_v_locales" ADD COLUMN "version_diptyque_tome1_tag" varchar;
  ALTER TABLE "_contenu_manifeste_2_v_locales" ADD COLUMN "version_diptyque_tome1_titre" varchar;
  ALTER TABLE "_contenu_manifeste_2_v_locales" ADD COLUMN "version_diptyque_tome1_texte" varchar;
  ALTER TABLE "_contenu_manifeste_2_v_locales" ADD COLUMN "version_diptyque_tome2_tag" varchar;
  ALTER TABLE "_contenu_manifeste_2_v_locales" ADD COLUMN "version_diptyque_tome2_titre" varchar;
  ALTER TABLE "_contenu_manifeste_2_v_locales" ADD COLUMN "version_diptyque_tome2_texte" varchar;
  ALTER TABLE "_contenu_manifeste_2_v_locales" ADD COLUMN "version_diptyque_avancees_titre" varchar;
  ALTER TABLE "_contenu_manifeste_2_v_locales" ADD COLUMN "version_diptyque_avancees_intro" varchar;
  ALTER TABLE "_contenu_manifeste_2_v_locales" ADD COLUMN "version_diptyque_avancees_conclusion" varchar;
  ALTER TABLE "_contenu_manifeste_2_v_locales" ADD COLUMN "version_diptyque_architecture_titre" varchar;
  ALTER TABLE "_contenu_manifeste_2_v_locales" ADD COLUMN "version_diptyque_architecture_texte" varchar;
  ALTER TABLE "_contenu_manifeste_2_v_locales" ADD COLUMN "version_diptyque_articles" varchar;
  ALTER TABLE "_contenu_manifeste_2_v_locales" ADD COLUMN "version_diptyque_bande" varchar;
  ALTER TABLE "contenu_declaration_locales" ADD COLUMN "restauration_avant_1" varchar;
  ALTER TABLE "contenu_declaration_locales" ADD COLUMN "restauration_avant_2" varchar;
  ALTER TABLE "contenu_declaration_locales" ADD COLUMN "restauration_apres" varchar;
  ALTER TABLE "_contenu_declaration_v_locales" ADD COLUMN "version_restauration_avant_1" varchar;
  ALTER TABLE "_contenu_declaration_v_locales" ADD COLUMN "version_restauration_avant_2" varchar;
  ALTER TABLE "_contenu_declaration_v_locales" ADD COLUMN "version_restauration_apres" varchar;
  ALTER TABLE "contenu_note_epistemologique_locales" ADD COLUMN "introduction_suite" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v_locales" ADD COLUMN "version_introduction_suite" varchar;
  ALTER TABLE "contenu_note_epistemologique_2_locales" ADD COLUMN "livre_avertissement" varchar;
  ALTER TABLE "_contenu_note_epistemologique_2_v_locales" ADD COLUMN "version_livre_avertissement" varchar;
  ALTER TABLE "contenu_concepts_locales" ADD COLUMN "v16_ouverture_statut" varchar;
  ALTER TABLE "_contenu_concepts_v_locales" ADD COLUMN "version_v16_ouverture_statut" varchar;
  ALTER TABLE "contenu_transmission_locales" ADD COLUMN "v16_ouverture_suite_1" varchar;
  ALTER TABLE "contenu_transmission_locales" ADD COLUMN "v16_ouverture_suite_2" varchar;
  ALTER TABLE "_contenu_transmission_v_locales" ADD COLUMN "version_v16_ouverture_suite_1" varchar;
  ALTER TABLE "_contenu_transmission_v_locales" ADD COLUMN "version_v16_ouverture_suite_2" varchar;
  ALTER TABLE "contenu_manifeste_diptyque_avancees" ADD CONSTRAINT "contenu_manifeste_diptyque_avancees_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_manifeste"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_manifeste_diptyque_avancees_locales" ADD CONSTRAINT "contenu_manifeste_diptyque_avancees_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_manifeste_diptyque_avancees"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_manifeste_v_version_diptyque_avancees" ADD CONSTRAINT "_contenu_manifeste_v_version_diptyque_avancees_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_manifeste_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_manifeste_v_version_diptyque_avancees_locales" ADD CONSTRAINT "_contenu_manifeste_v_version_diptyque_avancees_locales_pa_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_manifeste_v_version_diptyque_avancees"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "contenu_manifeste_diptyque_avancees_order_idx" ON "contenu_manifeste_diptyque_avancees" USING btree ("_order");
  CREATE INDEX "contenu_manifeste_diptyque_avancees_parent_id_idx" ON "contenu_manifeste_diptyque_avancees" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_manifeste_diptyque_avancees_locales_locale_parent_id" ON "contenu_manifeste_diptyque_avancees_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_manifeste_diptyque_avancees_locales_parent_id_idx" ON "contenu_manifeste_diptyque_avancees_locales" USING btree ("_parent_id");
  CREATE INDEX "_contenu_manifeste_v_version_diptyque_avancees_order_idx" ON "_contenu_manifeste_v_version_diptyque_avancees" USING btree ("_order");
  CREATE INDEX "_contenu_manifeste_v_version_diptyque_avancees_parent_id_idx" ON "_contenu_manifeste_v_version_diptyque_avancees" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_manifeste_v_version_diptyque_avancees_locales_local" ON "_contenu_manifeste_v_version_diptyque_avancees_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_manifeste_v_version_diptyque_avancees_locales_p_idx" ON "_contenu_manifeste_v_version_diptyque_avancees_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "contenu_manifeste_diptyque_avancees" CASCADE;
  DROP TABLE "contenu_manifeste_diptyque_avancees_locales" CASCADE;
  DROP TABLE "_contenu_manifeste_v_version_diptyque_avancees" CASCADE;
  DROP TABLE "_contenu_manifeste_v_version_diptyque_avancees_locales" CASCADE;
  ALTER TABLE "contenu_manifeste_2_locales" DROP COLUMN "diptyque_titre";
  ALTER TABLE "contenu_manifeste_2_locales" DROP COLUMN "diptyque_intro";
  ALTER TABLE "contenu_manifeste_2_locales" DROP COLUMN "diptyque_these";
  ALTER TABLE "contenu_manifeste_2_locales" DROP COLUMN "diptyque_these_suite";
  ALTER TABLE "contenu_manifeste_2_locales" DROP COLUMN "diptyque_reconnaissance";
  ALTER TABLE "contenu_manifeste_2_locales" DROP COLUMN "diptyque_reconnaissance_suite";
  ALTER TABLE "contenu_manifeste_2_locales" DROP COLUMN "diptyque_tomes_titre";
  ALTER TABLE "contenu_manifeste_2_locales" DROP COLUMN "diptyque_tome1_tag";
  ALTER TABLE "contenu_manifeste_2_locales" DROP COLUMN "diptyque_tome1_titre";
  ALTER TABLE "contenu_manifeste_2_locales" DROP COLUMN "diptyque_tome1_texte";
  ALTER TABLE "contenu_manifeste_2_locales" DROP COLUMN "diptyque_tome2_tag";
  ALTER TABLE "contenu_manifeste_2_locales" DROP COLUMN "diptyque_tome2_titre";
  ALTER TABLE "contenu_manifeste_2_locales" DROP COLUMN "diptyque_tome2_texte";
  ALTER TABLE "contenu_manifeste_2_locales" DROP COLUMN "diptyque_avancees_titre";
  ALTER TABLE "contenu_manifeste_2_locales" DROP COLUMN "diptyque_avancees_intro";
  ALTER TABLE "contenu_manifeste_2_locales" DROP COLUMN "diptyque_avancees_conclusion";
  ALTER TABLE "contenu_manifeste_2_locales" DROP COLUMN "diptyque_architecture_titre";
  ALTER TABLE "contenu_manifeste_2_locales" DROP COLUMN "diptyque_architecture_texte";
  ALTER TABLE "contenu_manifeste_2_locales" DROP COLUMN "diptyque_articles";
  ALTER TABLE "contenu_manifeste_2_locales" DROP COLUMN "diptyque_bande";
  ALTER TABLE "_contenu_manifeste_2_v_locales" DROP COLUMN "version_diptyque_titre";
  ALTER TABLE "_contenu_manifeste_2_v_locales" DROP COLUMN "version_diptyque_intro";
  ALTER TABLE "_contenu_manifeste_2_v_locales" DROP COLUMN "version_diptyque_these";
  ALTER TABLE "_contenu_manifeste_2_v_locales" DROP COLUMN "version_diptyque_these_suite";
  ALTER TABLE "_contenu_manifeste_2_v_locales" DROP COLUMN "version_diptyque_reconnaissance";
  ALTER TABLE "_contenu_manifeste_2_v_locales" DROP COLUMN "version_diptyque_reconnaissance_suite";
  ALTER TABLE "_contenu_manifeste_2_v_locales" DROP COLUMN "version_diptyque_tomes_titre";
  ALTER TABLE "_contenu_manifeste_2_v_locales" DROP COLUMN "version_diptyque_tome1_tag";
  ALTER TABLE "_contenu_manifeste_2_v_locales" DROP COLUMN "version_diptyque_tome1_titre";
  ALTER TABLE "_contenu_manifeste_2_v_locales" DROP COLUMN "version_diptyque_tome1_texte";
  ALTER TABLE "_contenu_manifeste_2_v_locales" DROP COLUMN "version_diptyque_tome2_tag";
  ALTER TABLE "_contenu_manifeste_2_v_locales" DROP COLUMN "version_diptyque_tome2_titre";
  ALTER TABLE "_contenu_manifeste_2_v_locales" DROP COLUMN "version_diptyque_tome2_texte";
  ALTER TABLE "_contenu_manifeste_2_v_locales" DROP COLUMN "version_diptyque_avancees_titre";
  ALTER TABLE "_contenu_manifeste_2_v_locales" DROP COLUMN "version_diptyque_avancees_intro";
  ALTER TABLE "_contenu_manifeste_2_v_locales" DROP COLUMN "version_diptyque_avancees_conclusion";
  ALTER TABLE "_contenu_manifeste_2_v_locales" DROP COLUMN "version_diptyque_architecture_titre";
  ALTER TABLE "_contenu_manifeste_2_v_locales" DROP COLUMN "version_diptyque_architecture_texte";
  ALTER TABLE "_contenu_manifeste_2_v_locales" DROP COLUMN "version_diptyque_articles";
  ALTER TABLE "_contenu_manifeste_2_v_locales" DROP COLUMN "version_diptyque_bande";
  ALTER TABLE "contenu_declaration_locales" DROP COLUMN "restauration_avant_1";
  ALTER TABLE "contenu_declaration_locales" DROP COLUMN "restauration_avant_2";
  ALTER TABLE "contenu_declaration_locales" DROP COLUMN "restauration_apres";
  ALTER TABLE "_contenu_declaration_v_locales" DROP COLUMN "version_restauration_avant_1";
  ALTER TABLE "_contenu_declaration_v_locales" DROP COLUMN "version_restauration_avant_2";
  ALTER TABLE "_contenu_declaration_v_locales" DROP COLUMN "version_restauration_apres";
  ALTER TABLE "contenu_note_epistemologique_locales" DROP COLUMN "introduction_suite";
  ALTER TABLE "_contenu_note_epistemologique_v_locales" DROP COLUMN "version_introduction_suite";
  ALTER TABLE "contenu_note_epistemologique_2_locales" DROP COLUMN "livre_avertissement";
  ALTER TABLE "_contenu_note_epistemologique_2_v_locales" DROP COLUMN "version_livre_avertissement";
  ALTER TABLE "contenu_concepts_locales" DROP COLUMN "v16_ouverture_statut";
  ALTER TABLE "_contenu_concepts_v_locales" DROP COLUMN "version_v16_ouverture_statut";
  ALTER TABLE "contenu_transmission_locales" DROP COLUMN "v16_ouverture_suite_1";
  ALTER TABLE "contenu_transmission_locales" DROP COLUMN "v16_ouverture_suite_2";
  ALTER TABLE "_contenu_transmission_v_locales" DROP COLUMN "version_v16_ouverture_suite_1";
  ALTER TABLE "_contenu_transmission_v_locales" DROP COLUMN "version_v16_ouverture_suite_2";`)
}
