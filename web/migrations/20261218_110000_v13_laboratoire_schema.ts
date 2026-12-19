import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "contenu_laboratoire_v16_cascade_etapes" (
  	"_order" integer NOT NULL,
  	"_parent_id" uuid NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "contenu_laboratoire_v16_cascade_etapes_locales" (
  	"terme" varchar,
  	"texte" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_laboratoire_v16_syllo_paragraphes" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "contenu_laboratoire_v16_syllo_paragraphes_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_laboratoire_v16_syllo" (
  	"_order" integer NOT NULL,
  	"_parent_id" uuid NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "contenu_laboratoire_v16_syllo_locales" (
  	"tag" varchar,
  	"titre" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_laboratoire_v16_proactivites" (
  	"_order" integer NOT NULL,
  	"_parent_id" uuid NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "contenu_laboratoire_v16_proactivites_locales" (
  	"terme" varchar,
  	"texte" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_contenu_laboratoire_v_version_v16_cascade_etapes" (
  	"_order" integer NOT NULL,
  	"_parent_id" uuid NOT NULL,
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_contenu_laboratoire_v_version_v16_cascade_etapes_locales" (
  	"terme" varchar,
  	"texte" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_laboratoire_v_version_v16_syllo_paragraphes" (
  	"_order" integer NOT NULL,
  	"_parent_id" uuid NOT NULL,
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_contenu_laboratoire_v_version_v16_syllo_paragraphes_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_laboratoire_v_version_v16_syllo" (
  	"_order" integer NOT NULL,
  	"_parent_id" uuid NOT NULL,
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_contenu_laboratoire_v_version_v16_syllo_locales" (
  	"tag" varchar,
  	"titre" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_laboratoire_v_version_v16_proactivites" (
  	"_order" integer NOT NULL,
  	"_parent_id" uuid NOT NULL,
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_contenu_laboratoire_v_version_v16_proactivites_locales" (
  	"terme" varchar,
  	"texte" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  DROP TABLE "contenu_laboratoire_v16_fondements_paragraphes" CASCADE;
  DROP TABLE "contenu_laboratoire_v16_fondements_paragraphes_locales" CASCADE;
  DROP TABLE "contenu_laboratoire_v16_fondements" CASCADE;
  DROP TABLE "contenu_laboratoire_v16_fondements_locales" CASCADE;
  DROP TABLE "contenu_laboratoire_v16_notions" CASCADE;
  DROP TABLE "contenu_laboratoire_v16_notions_locales" CASCADE;
  DROP TABLE "contenu_laboratoire_v16_operateurs_paragraphes" CASCADE;
  DROP TABLE "contenu_laboratoire_v16_operateurs_paragraphes_locales" CASCADE;
  DROP TABLE "contenu_laboratoire_v16_operateurs" CASCADE;
  DROP TABLE "contenu_laboratoire_v16_operateurs_locales" CASCADE;
  DROP TABLE "_contenu_laboratoire_v_version_v16_fondements_paragraphes" CASCADE;
  DROP TABLE "_contenu_laboratoire_v_version_v16_fondements_paragraphes_locales" CASCADE;
  DROP TABLE "_contenu_laboratoire_v_version_v16_fondements" CASCADE;
  DROP TABLE "_contenu_laboratoire_v_version_v16_fondements_locales" CASCADE;
  DROP TABLE "_contenu_laboratoire_v_version_v16_notions" CASCADE;
  DROP TABLE "_contenu_laboratoire_v_version_v16_notions_locales" CASCADE;
  DROP TABLE "_contenu_laboratoire_v_version_v16_operateurs_paragraphes" CASCADE;
  DROP TABLE "_contenu_laboratoire_v_version_v16_operateurs_paragraphes_locales" CASCADE;
  DROP TABLE "_contenu_laboratoire_v_version_v16_operateurs" CASCADE;
  DROP TABLE "_contenu_laboratoire_v_version_v16_operateurs_locales" CASCADE;
  DROP TABLE "contenu_laboratoire_2" CASCADE;
  DROP TABLE "contenu_laboratoire_2_locales" CASCADE;
  DROP TABLE "_contenu_laboratoire_2_v" CASCADE;
  DROP TABLE "_contenu_laboratoire_2_v_locales" CASCADE;
  ALTER TABLE "contenu_laboratoire_locales" ADD COLUMN "v16_tete_embleme_alt" varchar;
  ALTER TABLE "contenu_laboratoire_locales" ADD COLUMN "v16_s2_sequence" varchar;
  ALTER TABLE "contenu_laboratoire_locales" ADD COLUMN "v16_s4_note" varchar;
  ALTER TABLE "contenu_laboratoire_locales" ADD COLUMN "v16_s5_chaine" varchar;
  ALTER TABLE "contenu_laboratoire_locales" ADD COLUMN "v16_s5_p2" varchar;
  ALTER TABLE "contenu_laboratoire_locales" ADD COLUMN "v16_s6_titre" varchar;
  ALTER TABLE "contenu_laboratoire_locales" ADD COLUMN "v16_s6_p1" varchar;
  ALTER TABLE "contenu_laboratoire_locales" ADD COLUMN "v16_s6_p2" varchar;
  ALTER TABLE "contenu_laboratoire_locales" ADD COLUMN "v16_s6_p3" varchar;
  ALTER TABLE "contenu_laboratoire_locales" ADD COLUMN "v16_s7_titre" varchar;
  ALTER TABLE "contenu_laboratoire_locales" ADD COLUMN "v16_s7_p1" varchar;
  ALTER TABLE "contenu_laboratoire_locales" ADD COLUMN "v16_s7_p2" varchar;
  ALTER TABLE "contenu_laboratoire_locales" ADD COLUMN "v16_s8_titre" varchar;
  ALTER TABLE "contenu_laboratoire_locales" ADD COLUMN "v16_s8_chaine" varchar;
  ALTER TABLE "contenu_laboratoire_locales" ADD COLUMN "v16_s8_p1" varchar;
  ALTER TABLE "contenu_laboratoire_locales" ADD COLUMN "v16_s8_p2" varchar;
  ALTER TABLE "contenu_laboratoire_locales" ADD COLUMN "v16_prudence_intitule" varchar;
  ALTER TABLE "contenu_laboratoire_locales" ADD COLUMN "v16_prudence_texte" varchar;
  ALTER TABLE "_contenu_laboratoire_v_locales" ADD COLUMN "version_v16_tete_embleme_alt" varchar;
  ALTER TABLE "_contenu_laboratoire_v_locales" ADD COLUMN "version_v16_s2_sequence" varchar;
  ALTER TABLE "_contenu_laboratoire_v_locales" ADD COLUMN "version_v16_s4_note" varchar;
  ALTER TABLE "_contenu_laboratoire_v_locales" ADD COLUMN "version_v16_s5_chaine" varchar;
  ALTER TABLE "_contenu_laboratoire_v_locales" ADD COLUMN "version_v16_s5_p2" varchar;
  ALTER TABLE "_contenu_laboratoire_v_locales" ADD COLUMN "version_v16_s6_titre" varchar;
  ALTER TABLE "_contenu_laboratoire_v_locales" ADD COLUMN "version_v16_s6_p1" varchar;
  ALTER TABLE "_contenu_laboratoire_v_locales" ADD COLUMN "version_v16_s6_p2" varchar;
  ALTER TABLE "_contenu_laboratoire_v_locales" ADD COLUMN "version_v16_s6_p3" varchar;
  ALTER TABLE "_contenu_laboratoire_v_locales" ADD COLUMN "version_v16_s7_titre" varchar;
  ALTER TABLE "_contenu_laboratoire_v_locales" ADD COLUMN "version_v16_s7_p1" varchar;
  ALTER TABLE "_contenu_laboratoire_v_locales" ADD COLUMN "version_v16_s7_p2" varchar;
  ALTER TABLE "_contenu_laboratoire_v_locales" ADD COLUMN "version_v16_s8_titre" varchar;
  ALTER TABLE "_contenu_laboratoire_v_locales" ADD COLUMN "version_v16_s8_chaine" varchar;
  ALTER TABLE "_contenu_laboratoire_v_locales" ADD COLUMN "version_v16_s8_p1" varchar;
  ALTER TABLE "_contenu_laboratoire_v_locales" ADD COLUMN "version_v16_s8_p2" varchar;
  ALTER TABLE "_contenu_laboratoire_v_locales" ADD COLUMN "version_v16_prudence_intitule" varchar;
  ALTER TABLE "_contenu_laboratoire_v_locales" ADD COLUMN "version_v16_prudence_texte" varchar;
  ALTER TABLE "contenu_laboratoire_v16_cascade_etapes" ADD CONSTRAINT "contenu_laboratoire_v16_cascade_etapes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_laboratoire"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_laboratoire_v16_cascade_etapes_locales" ADD CONSTRAINT "contenu_laboratoire_v16_cascade_etapes_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_laboratoire_v16_cascade_etapes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_laboratoire_v16_syllo_paragraphes" ADD CONSTRAINT "contenu_laboratoire_v16_syllo_paragraphes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_laboratoire_v16_syllo"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_laboratoire_v16_syllo_paragraphes_locales" ADD CONSTRAINT "contenu_laboratoire_v16_syllo_paragraphes_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_laboratoire_v16_syllo_paragraphes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_laboratoire_v16_syllo" ADD CONSTRAINT "contenu_laboratoire_v16_syllo_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_laboratoire"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_laboratoire_v16_syllo_locales" ADD CONSTRAINT "contenu_laboratoire_v16_syllo_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_laboratoire_v16_syllo"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_laboratoire_v16_proactivites" ADD CONSTRAINT "contenu_laboratoire_v16_proactivites_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_laboratoire"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_laboratoire_v16_proactivites_locales" ADD CONSTRAINT "contenu_laboratoire_v16_proactivites_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_laboratoire_v16_proactivites"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_cascade_etapes" ADD CONSTRAINT "_contenu_laboratoire_v_version_v16_cascade_etapes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_laboratoire_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_cascade_etapes_locales" ADD CONSTRAINT "_contenu_laboratoire_v_version_v16_cascade_etapes_locales_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_laboratoire_v_version_v16_cascade_etapes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_syllo_paragraphes" ADD CONSTRAINT "_contenu_laboratoire_v_version_v16_syllo_paragraphes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_laboratoire_v_version_v16_syllo"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_syllo_paragraphes_locales" ADD CONSTRAINT "_contenu_laboratoire_v_version_v16_syllo_paragraphes_loca_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_laboratoire_v_version_v16_syllo_paragraphes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_syllo" ADD CONSTRAINT "_contenu_laboratoire_v_version_v16_syllo_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_laboratoire_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_syllo_locales" ADD CONSTRAINT "_contenu_laboratoire_v_version_v16_syllo_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_laboratoire_v_version_v16_syllo"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_proactivites" ADD CONSTRAINT "_contenu_laboratoire_v_version_v16_proactivites_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_laboratoire_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_proactivites_locales" ADD CONSTRAINT "_contenu_laboratoire_v_version_v16_proactivites_locales_p_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_laboratoire_v_version_v16_proactivites"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "contenu_laboratoire_v16_cascade_etapes_order_idx" ON "contenu_laboratoire_v16_cascade_etapes" USING btree ("_order");
  CREATE INDEX "contenu_laboratoire_v16_cascade_etapes_parent_id_idx" ON "contenu_laboratoire_v16_cascade_etapes" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_laboratoire_v16_cascade_etapes_locales_locale_parent" ON "contenu_laboratoire_v16_cascade_etapes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_laboratoire_v16_cascade_etapes_locales_parent_id_idx" ON "contenu_laboratoire_v16_cascade_etapes_locales" USING btree ("_parent_id");
  CREATE INDEX "contenu_laboratoire_v16_syllo_paragraphes_order_idx" ON "contenu_laboratoire_v16_syllo_paragraphes" USING btree ("_order");
  CREATE INDEX "contenu_laboratoire_v16_syllo_paragraphes_parent_id_idx" ON "contenu_laboratoire_v16_syllo_paragraphes" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_laboratoire_v16_syllo_paragraphes_locales_locale_par" ON "contenu_laboratoire_v16_syllo_paragraphes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_laboratoire_v16_syllo_paragraphes_locales_parent_idx" ON "contenu_laboratoire_v16_syllo_paragraphes_locales" USING btree ("_parent_id");
  CREATE INDEX "contenu_laboratoire_v16_syllo_order_idx" ON "contenu_laboratoire_v16_syllo" USING btree ("_order");
  CREATE INDEX "contenu_laboratoire_v16_syllo_parent_id_idx" ON "contenu_laboratoire_v16_syllo" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_laboratoire_v16_syllo_locales_locale_parent_id_uniqu" ON "contenu_laboratoire_v16_syllo_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_laboratoire_v16_syllo_locales_parent_id_idx" ON "contenu_laboratoire_v16_syllo_locales" USING btree ("_parent_id");
  CREATE INDEX "contenu_laboratoire_v16_proactivites_order_idx" ON "contenu_laboratoire_v16_proactivites" USING btree ("_order");
  CREATE INDEX "contenu_laboratoire_v16_proactivites_parent_id_idx" ON "contenu_laboratoire_v16_proactivites" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_laboratoire_v16_proactivites_locales_locale_parent_i" ON "contenu_laboratoire_v16_proactivites_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_laboratoire_v16_proactivites_locales_parent_id_idx" ON "contenu_laboratoire_v16_proactivites_locales" USING btree ("_parent_id");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_cascade_etapes_order_idx" ON "_contenu_laboratoire_v_version_v16_cascade_etapes" USING btree ("_order");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_cascade_etapes_parent_id_idx" ON "_contenu_laboratoire_v_version_v16_cascade_etapes" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_laboratoire_v_version_v16_cascade_etapes_locales_lo" ON "_contenu_laboratoire_v_version_v16_cascade_etapes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_cascade_etapes_locale_idx" ON "_contenu_laboratoire_v_version_v16_cascade_etapes_locales" USING btree ("_parent_id");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_syllo_paragraphes_order_idx" ON "_contenu_laboratoire_v_version_v16_syllo_paragraphes" USING btree ("_order");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_syllo_paragraphes_parent_id_idx" ON "_contenu_laboratoire_v_version_v16_syllo_paragraphes" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_laboratoire_v_version_v16_syllo_paragraphes_local_1" ON "_contenu_laboratoire_v_version_v16_syllo_paragraphes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_syllo_paragraphes_loc_idx" ON "_contenu_laboratoire_v_version_v16_syllo_paragraphes_locales" USING btree ("_parent_id");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_syllo_order_idx" ON "_contenu_laboratoire_v_version_v16_syllo" USING btree ("_order");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_syllo_parent_id_idx" ON "_contenu_laboratoire_v_version_v16_syllo" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_laboratoire_v_version_v16_syllo_locales_locale_pare" ON "_contenu_laboratoire_v_version_v16_syllo_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_syllo_locales_parent__idx" ON "_contenu_laboratoire_v_version_v16_syllo_locales" USING btree ("_parent_id");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_proactivites_order_idx" ON "_contenu_laboratoire_v_version_v16_proactivites" USING btree ("_order");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_proactivites_parent_id_idx" ON "_contenu_laboratoire_v_version_v16_proactivites" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_laboratoire_v_version_v16_proactivites_locales_loca" ON "_contenu_laboratoire_v_version_v16_proactivites_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_proactivites_locales__idx" ON "_contenu_laboratoire_v_version_v16_proactivites_locales" USING btree ("_parent_id");
  ALTER TABLE "contenu_laboratoire_locales" DROP COLUMN "v16_s2_p2";
  ALTER TABLE "contenu_laboratoire_locales" DROP COLUMN "v16_s4_p1";
  ALTER TABLE "contenu_laboratoire_locales" DROP COLUMN "v16_s4_p2";
  ALTER TABLE "contenu_laboratoire_locales" DROP COLUMN "v16_s5_encadre";
  ALTER TABLE "contenu_laboratoire_locales" DROP COLUMN "v16_operateurs_titre";
  ALTER TABLE "contenu_laboratoire_locales" DROP COLUMN "v16_operateurs_intro";
  ALTER TABLE "contenu_laboratoire_locales" DROP COLUMN "v16_operateurs_legende";
  ALTER TABLE "contenu_laboratoire_locales" DROP COLUMN "v16_cascade_titre";
  ALTER TABLE "contenu_laboratoire_locales" DROP COLUMN "v16_cascade_sequence";
  ALTER TABLE "contenu_laboratoire_locales" DROP COLUMN "v16_cascade_texte";
  ALTER TABLE "contenu_laboratoire_locales" DROP COLUMN "v16_guide_titre";
  ALTER TABLE "contenu_laboratoire_locales" DROP COLUMN "v16_guide_sequence";
  ALTER TABLE "contenu_laboratoire_locales" DROP COLUMN "v16_guide_texte";
  ALTER TABLE "contenu_laboratoire_locales" DROP COLUMN "v16_demarche_p3";
  ALTER TABLE "_contenu_laboratoire_v_locales" DROP COLUMN "version_v16_s2_p2";
  ALTER TABLE "_contenu_laboratoire_v_locales" DROP COLUMN "version_v16_s4_p1";
  ALTER TABLE "_contenu_laboratoire_v_locales" DROP COLUMN "version_v16_s4_p2";
  ALTER TABLE "_contenu_laboratoire_v_locales" DROP COLUMN "version_v16_s5_encadre";
  ALTER TABLE "_contenu_laboratoire_v_locales" DROP COLUMN "version_v16_operateurs_titre";
  ALTER TABLE "_contenu_laboratoire_v_locales" DROP COLUMN "version_v16_operateurs_intro";
  ALTER TABLE "_contenu_laboratoire_v_locales" DROP COLUMN "version_v16_operateurs_legende";
  ALTER TABLE "_contenu_laboratoire_v_locales" DROP COLUMN "version_v16_cascade_titre";
  ALTER TABLE "_contenu_laboratoire_v_locales" DROP COLUMN "version_v16_cascade_sequence";
  ALTER TABLE "_contenu_laboratoire_v_locales" DROP COLUMN "version_v16_cascade_texte";
  ALTER TABLE "_contenu_laboratoire_v_locales" DROP COLUMN "version_v16_guide_titre";
  ALTER TABLE "_contenu_laboratoire_v_locales" DROP COLUMN "version_v16_guide_sequence";
  ALTER TABLE "_contenu_laboratoire_v_locales" DROP COLUMN "version_v16_guide_texte";
  ALTER TABLE "_contenu_laboratoire_v_locales" DROP COLUMN "version_v16_demarche_p3";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "contenu_laboratoire_v16_fondements_paragraphes" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "contenu_laboratoire_v16_fondements_paragraphes_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_laboratoire_v16_fondements" (
  	"_order" integer NOT NULL,
  	"_parent_id" uuid NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "contenu_laboratoire_v16_fondements_locales" (
  	"tag" varchar,
  	"titre" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_laboratoire_v16_notions" (
  	"_order" integer NOT NULL,
  	"_parent_id" uuid NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "contenu_laboratoire_v16_notions_locales" (
  	"terme" varchar,
  	"texte" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_laboratoire_v16_operateurs_paragraphes" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "contenu_laboratoire_v16_operateurs_paragraphes_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_laboratoire_v16_operateurs" (
  	"_order" integer NOT NULL,
  	"_parent_id" uuid NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "contenu_laboratoire_v16_operateurs_locales" (
  	"tag" varchar,
  	"titre" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_contenu_laboratoire_v_version_v16_fondements_paragraphes" (
  	"_order" integer NOT NULL,
  	"_parent_id" uuid NOT NULL,
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_contenu_laboratoire_v_version_v16_fondements_paragraphes_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_laboratoire_v_version_v16_fondements" (
  	"_order" integer NOT NULL,
  	"_parent_id" uuid NOT NULL,
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_contenu_laboratoire_v_version_v16_fondements_locales" (
  	"tag" varchar,
  	"titre" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_laboratoire_v_version_v16_notions" (
  	"_order" integer NOT NULL,
  	"_parent_id" uuid NOT NULL,
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_contenu_laboratoire_v_version_v16_notions_locales" (
  	"terme" varchar,
  	"texte" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_laboratoire_v_version_v16_operateurs_paragraphes" (
  	"_order" integer NOT NULL,
  	"_parent_id" uuid NOT NULL,
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_contenu_laboratoire_v_version_v16_operateurs_paragraphes_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_laboratoire_v_version_v16_operateurs" (
  	"_order" integer NOT NULL,
  	"_parent_id" uuid NOT NULL,
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_contenu_laboratoire_v_version_v16_operateurs_locales" (
  	"tag" varchar,
  	"titre" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "contenu_laboratoire_2" (
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "contenu_laboratoire_2_locales" (
  	"v16_chaine_titre" varchar,
  	"v16_chaine_intro" varchar,
  	"v16_chaine_degradation_tag" varchar,
  	"v16_chaine_degradation_titre" varchar,
  	"v16_chaine_degradation_sequence" varchar,
  	"v16_chaine_degradation_texte" varchar,
  	"v16_chaine_fonction_tag" varchar,
  	"v16_chaine_fonction_titre" varchar,
  	"v16_chaine_fonction_sequence" varchar,
  	"v16_chaine_terme_1" varchar,
  	"v16_chaine_definition_1" varchar,
  	"v16_chaine_terme_2" varchar,
  	"v16_chaine_definition_2" varchar,
  	"v16_chaine_terme_3" varchar,
  	"v16_chaine_definition_3" varchar,
  	"v16_chaine_terme_4" varchar,
  	"v16_chaine_definition_4" varchar,
  	"v16_chaine_note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_laboratoire_2_v" (
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_contenu_laboratoire_2_v_locales" (
  	"version_v16_chaine_titre" varchar,
  	"version_v16_chaine_intro" varchar,
  	"version_v16_chaine_degradation_tag" varchar,
  	"version_v16_chaine_degradation_titre" varchar,
  	"version_v16_chaine_degradation_sequence" varchar,
  	"version_v16_chaine_degradation_texte" varchar,
  	"version_v16_chaine_fonction_tag" varchar,
  	"version_v16_chaine_fonction_titre" varchar,
  	"version_v16_chaine_fonction_sequence" varchar,
  	"version_v16_chaine_terme_1" varchar,
  	"version_v16_chaine_definition_1" varchar,
  	"version_v16_chaine_terme_2" varchar,
  	"version_v16_chaine_definition_2" varchar,
  	"version_v16_chaine_terme_3" varchar,
  	"version_v16_chaine_definition_3" varchar,
  	"version_v16_chaine_terme_4" varchar,
  	"version_v16_chaine_definition_4" varchar,
  	"version_v16_chaine_note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  DROP TABLE "contenu_laboratoire_v16_cascade_etapes" CASCADE;
  DROP TABLE "contenu_laboratoire_v16_cascade_etapes_locales" CASCADE;
  DROP TABLE "contenu_laboratoire_v16_syllo_paragraphes" CASCADE;
  DROP TABLE "contenu_laboratoire_v16_syllo_paragraphes_locales" CASCADE;
  DROP TABLE "contenu_laboratoire_v16_syllo" CASCADE;
  DROP TABLE "contenu_laboratoire_v16_syllo_locales" CASCADE;
  DROP TABLE "contenu_laboratoire_v16_proactivites" CASCADE;
  DROP TABLE "contenu_laboratoire_v16_proactivites_locales" CASCADE;
  DROP TABLE "_contenu_laboratoire_v_version_v16_cascade_etapes" CASCADE;
  DROP TABLE "_contenu_laboratoire_v_version_v16_cascade_etapes_locales" CASCADE;
  DROP TABLE "_contenu_laboratoire_v_version_v16_syllo_paragraphes" CASCADE;
  DROP TABLE "_contenu_laboratoire_v_version_v16_syllo_paragraphes_locales" CASCADE;
  DROP TABLE "_contenu_laboratoire_v_version_v16_syllo" CASCADE;
  DROP TABLE "_contenu_laboratoire_v_version_v16_syllo_locales" CASCADE;
  DROP TABLE "_contenu_laboratoire_v_version_v16_proactivites" CASCADE;
  DROP TABLE "_contenu_laboratoire_v_version_v16_proactivites_locales" CASCADE;
  ALTER TABLE "contenu_laboratoire_locales" ADD COLUMN "v16_s2_p2" varchar;
  ALTER TABLE "contenu_laboratoire_locales" ADD COLUMN "v16_s4_p1" varchar;
  ALTER TABLE "contenu_laboratoire_locales" ADD COLUMN "v16_s4_p2" varchar;
  ALTER TABLE "contenu_laboratoire_locales" ADD COLUMN "v16_s5_encadre" varchar;
  ALTER TABLE "contenu_laboratoire_locales" ADD COLUMN "v16_operateurs_titre" varchar;
  ALTER TABLE "contenu_laboratoire_locales" ADD COLUMN "v16_operateurs_intro" varchar;
  ALTER TABLE "contenu_laboratoire_locales" ADD COLUMN "v16_operateurs_legende" varchar;
  ALTER TABLE "contenu_laboratoire_locales" ADD COLUMN "v16_cascade_titre" varchar;
  ALTER TABLE "contenu_laboratoire_locales" ADD COLUMN "v16_cascade_sequence" varchar;
  ALTER TABLE "contenu_laboratoire_locales" ADD COLUMN "v16_cascade_texte" varchar;
  ALTER TABLE "contenu_laboratoire_locales" ADD COLUMN "v16_guide_titre" varchar;
  ALTER TABLE "contenu_laboratoire_locales" ADD COLUMN "v16_guide_sequence" varchar;
  ALTER TABLE "contenu_laboratoire_locales" ADD COLUMN "v16_guide_texte" varchar;
  ALTER TABLE "contenu_laboratoire_locales" ADD COLUMN "v16_demarche_p3" varchar;
  ALTER TABLE "_contenu_laboratoire_v_locales" ADD COLUMN "version_v16_s2_p2" varchar;
  ALTER TABLE "_contenu_laboratoire_v_locales" ADD COLUMN "version_v16_s4_p1" varchar;
  ALTER TABLE "_contenu_laboratoire_v_locales" ADD COLUMN "version_v16_s4_p2" varchar;
  ALTER TABLE "_contenu_laboratoire_v_locales" ADD COLUMN "version_v16_s5_encadre" varchar;
  ALTER TABLE "_contenu_laboratoire_v_locales" ADD COLUMN "version_v16_operateurs_titre" varchar;
  ALTER TABLE "_contenu_laboratoire_v_locales" ADD COLUMN "version_v16_operateurs_intro" varchar;
  ALTER TABLE "_contenu_laboratoire_v_locales" ADD COLUMN "version_v16_operateurs_legende" varchar;
  ALTER TABLE "_contenu_laboratoire_v_locales" ADD COLUMN "version_v16_cascade_titre" varchar;
  ALTER TABLE "_contenu_laboratoire_v_locales" ADD COLUMN "version_v16_cascade_sequence" varchar;
  ALTER TABLE "_contenu_laboratoire_v_locales" ADD COLUMN "version_v16_cascade_texte" varchar;
  ALTER TABLE "_contenu_laboratoire_v_locales" ADD COLUMN "version_v16_guide_titre" varchar;
  ALTER TABLE "_contenu_laboratoire_v_locales" ADD COLUMN "version_v16_guide_sequence" varchar;
  ALTER TABLE "_contenu_laboratoire_v_locales" ADD COLUMN "version_v16_guide_texte" varchar;
  ALTER TABLE "_contenu_laboratoire_v_locales" ADD COLUMN "version_v16_demarche_p3" varchar;
  ALTER TABLE "contenu_laboratoire_v16_fondements_paragraphes" ADD CONSTRAINT "contenu_laboratoire_v16_fondements_paragraphes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_laboratoire_v16_fondements"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_laboratoire_v16_fondements_paragraphes_locales" ADD CONSTRAINT "contenu_laboratoire_v16_fondements_paragraphes_locales_pa_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_laboratoire_v16_fondements_paragraphes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_laboratoire_v16_fondements" ADD CONSTRAINT "contenu_laboratoire_v16_fondements_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_laboratoire"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_laboratoire_v16_fondements_locales" ADD CONSTRAINT "contenu_laboratoire_v16_fondements_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_laboratoire_v16_fondements"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_laboratoire_v16_notions" ADD CONSTRAINT "contenu_laboratoire_v16_notions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_laboratoire"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_laboratoire_v16_notions_locales" ADD CONSTRAINT "contenu_laboratoire_v16_notions_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_laboratoire_v16_notions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_laboratoire_v16_operateurs_paragraphes" ADD CONSTRAINT "contenu_laboratoire_v16_operateurs_paragraphes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_laboratoire_v16_operateurs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_laboratoire_v16_operateurs_paragraphes_locales" ADD CONSTRAINT "contenu_laboratoire_v16_operateurs_paragraphes_locales_pa_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_laboratoire_v16_operateurs_paragraphes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_laboratoire_v16_operateurs" ADD CONSTRAINT "contenu_laboratoire_v16_operateurs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_laboratoire"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_laboratoire_v16_operateurs_locales" ADD CONSTRAINT "contenu_laboratoire_v16_operateurs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_laboratoire_v16_operateurs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_fondements_paragraphes" ADD CONSTRAINT "_contenu_laboratoire_v_version_v16_fondements_paragraphes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_laboratoire_v_version_v16_fondements"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_fondements_paragraphes_locales" ADD CONSTRAINT "_contenu_laboratoire_v_version_v16_fondements_paragraphes_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_laboratoire_v_version_v16_fondements_paragraphes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_fondements" ADD CONSTRAINT "_contenu_laboratoire_v_version_v16_fondements_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_laboratoire_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_fondements_locales" ADD CONSTRAINT "_contenu_laboratoire_v_version_v16_fondements_locales_par_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_laboratoire_v_version_v16_fondements"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_notions" ADD CONSTRAINT "_contenu_laboratoire_v_version_v16_notions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_laboratoire_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_notions_locales" ADD CONSTRAINT "_contenu_laboratoire_v_version_v16_notions_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_laboratoire_v_version_v16_notions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_operateurs_paragraphes" ADD CONSTRAINT "_contenu_laboratoire_v_version_v16_operateurs_paragraphes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_laboratoire_v_version_v16_operateurs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_operateurs_paragraphes_locales" ADD CONSTRAINT "_contenu_laboratoire_v_version_v16_operateurs_paragraphes_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_laboratoire_v_version_v16_operateurs_paragraphes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_operateurs" ADD CONSTRAINT "_contenu_laboratoire_v_version_v16_operateurs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_laboratoire_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_operateurs_locales" ADD CONSTRAINT "_contenu_laboratoire_v_version_v16_operateurs_locales_par_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_laboratoire_v_version_v16_operateurs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_laboratoire_2_locales" ADD CONSTRAINT "contenu_laboratoire_2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_laboratoire_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_laboratoire_2_v_locales" ADD CONSTRAINT "_contenu_laboratoire_2_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_laboratoire_2_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "contenu_laboratoire_v16_fondements_paragraphes_order_idx" ON "contenu_laboratoire_v16_fondements_paragraphes" USING btree ("_order");
  CREATE INDEX "contenu_laboratoire_v16_fondements_paragraphes_parent_id_idx" ON "contenu_laboratoire_v16_fondements_paragraphes" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_laboratoire_v16_fondements_paragraphes_locales_local" ON "contenu_laboratoire_v16_fondements_paragraphes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_laboratoire_v16_fondements_paragraphes_locales_p_idx" ON "contenu_laboratoire_v16_fondements_paragraphes_locales" USING btree ("_parent_id");
  CREATE INDEX "contenu_laboratoire_v16_fondements_order_idx" ON "contenu_laboratoire_v16_fondements" USING btree ("_order");
  CREATE INDEX "contenu_laboratoire_v16_fondements_parent_id_idx" ON "contenu_laboratoire_v16_fondements" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_laboratoire_v16_fondements_locales_locale_parent_id_" ON "contenu_laboratoire_v16_fondements_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_laboratoire_v16_fondements_locales_parent_id_idx" ON "contenu_laboratoire_v16_fondements_locales" USING btree ("_parent_id");
  CREATE INDEX "contenu_laboratoire_v16_notions_order_idx" ON "contenu_laboratoire_v16_notions" USING btree ("_order");
  CREATE INDEX "contenu_laboratoire_v16_notions_parent_id_idx" ON "contenu_laboratoire_v16_notions" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_laboratoire_v16_notions_locales_locale_parent_id_uni" ON "contenu_laboratoire_v16_notions_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_laboratoire_v16_notions_locales_parent_id_idx" ON "contenu_laboratoire_v16_notions_locales" USING btree ("_parent_id");
  CREATE INDEX "contenu_laboratoire_v16_operateurs_paragraphes_order_idx" ON "contenu_laboratoire_v16_operateurs_paragraphes" USING btree ("_order");
  CREATE INDEX "contenu_laboratoire_v16_operateurs_paragraphes_parent_id_idx" ON "contenu_laboratoire_v16_operateurs_paragraphes" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_laboratoire_v16_operateurs_paragraphes_locales_local" ON "contenu_laboratoire_v16_operateurs_paragraphes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_laboratoire_v16_operateurs_paragraphes_locales_p_idx" ON "contenu_laboratoire_v16_operateurs_paragraphes_locales" USING btree ("_parent_id");
  CREATE INDEX "contenu_laboratoire_v16_operateurs_order_idx" ON "contenu_laboratoire_v16_operateurs" USING btree ("_order");
  CREATE INDEX "contenu_laboratoire_v16_operateurs_parent_id_idx" ON "contenu_laboratoire_v16_operateurs" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_laboratoire_v16_operateurs_locales_locale_parent_id_" ON "contenu_laboratoire_v16_operateurs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_laboratoire_v16_operateurs_locales_parent_id_idx" ON "contenu_laboratoire_v16_operateurs_locales" USING btree ("_parent_id");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_fondements_paragraphes_order_idx" ON "_contenu_laboratoire_v_version_v16_fondements_paragraphes" USING btree ("_order");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_fondements_paragraphes_parent_id_idx" ON "_contenu_laboratoire_v_version_v16_fondements_paragraphes" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_laboratoire_v_version_v16_fondements_paragraphes_lo" ON "_contenu_laboratoire_v_version_v16_fondements_paragraphes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_fondements_paragraphe_idx" ON "_contenu_laboratoire_v_version_v16_fondements_paragraphes_locales" USING btree ("_parent_id");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_fondements_order_idx" ON "_contenu_laboratoire_v_version_v16_fondements" USING btree ("_order");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_fondements_parent_id_idx" ON "_contenu_laboratoire_v_version_v16_fondements" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_laboratoire_v_version_v16_fondements_locales_locale" ON "_contenu_laboratoire_v_version_v16_fondements_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_fondements_locales_pa_idx" ON "_contenu_laboratoire_v_version_v16_fondements_locales" USING btree ("_parent_id");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_notions_order_idx" ON "_contenu_laboratoire_v_version_v16_notions" USING btree ("_order");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_notions_parent_id_idx" ON "_contenu_laboratoire_v_version_v16_notions" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_laboratoire_v_version_v16_notions_locales_locale_pa" ON "_contenu_laboratoire_v_version_v16_notions_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_notions_locales_paren_idx" ON "_contenu_laboratoire_v_version_v16_notions_locales" USING btree ("_parent_id");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_operateurs_paragraphes_order_idx" ON "_contenu_laboratoire_v_version_v16_operateurs_paragraphes" USING btree ("_order");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_operateurs_paragraphes_parent_id_idx" ON "_contenu_laboratoire_v_version_v16_operateurs_paragraphes" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_laboratoire_v_version_v16_operateurs_paragraphes_lo" ON "_contenu_laboratoire_v_version_v16_operateurs_paragraphes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_operateurs_paragraphe_idx" ON "_contenu_laboratoire_v_version_v16_operateurs_paragraphes_locales" USING btree ("_parent_id");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_operateurs_order_idx" ON "_contenu_laboratoire_v_version_v16_operateurs" USING btree ("_order");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_operateurs_parent_id_idx" ON "_contenu_laboratoire_v_version_v16_operateurs" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_laboratoire_v_version_v16_operateurs_locales_locale" ON "_contenu_laboratoire_v_version_v16_operateurs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_operateurs_locales_pa_idx" ON "_contenu_laboratoire_v_version_v16_operateurs_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_laboratoire_2_locales_locale_parent_id_unique" ON "contenu_laboratoire_2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_laboratoire_2_locales_parent_id_idx" ON "contenu_laboratoire_2_locales" USING btree ("_parent_id");
  CREATE INDEX "_contenu_laboratoire_2_v_created_at_idx" ON "_contenu_laboratoire_2_v" USING btree ("created_at");
  CREATE INDEX "_contenu_laboratoire_2_v_updated_at_idx" ON "_contenu_laboratoire_2_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_contenu_laboratoire_2_v_locales_locale_parent_id_unique" ON "_contenu_laboratoire_2_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_laboratoire_2_v_locales_parent_id_idx" ON "_contenu_laboratoire_2_v_locales" USING btree ("_parent_id");
  ALTER TABLE "contenu_laboratoire_locales" DROP COLUMN "v16_tete_embleme_alt";
  ALTER TABLE "contenu_laboratoire_locales" DROP COLUMN "v16_s2_sequence";
  ALTER TABLE "contenu_laboratoire_locales" DROP COLUMN "v16_s4_note";
  ALTER TABLE "contenu_laboratoire_locales" DROP COLUMN "v16_s5_chaine";
  ALTER TABLE "contenu_laboratoire_locales" DROP COLUMN "v16_s5_p2";
  ALTER TABLE "contenu_laboratoire_locales" DROP COLUMN "v16_s6_titre";
  ALTER TABLE "contenu_laboratoire_locales" DROP COLUMN "v16_s6_p1";
  ALTER TABLE "contenu_laboratoire_locales" DROP COLUMN "v16_s6_p2";
  ALTER TABLE "contenu_laboratoire_locales" DROP COLUMN "v16_s6_p3";
  ALTER TABLE "contenu_laboratoire_locales" DROP COLUMN "v16_s7_titre";
  ALTER TABLE "contenu_laboratoire_locales" DROP COLUMN "v16_s7_p1";
  ALTER TABLE "contenu_laboratoire_locales" DROP COLUMN "v16_s7_p2";
  ALTER TABLE "contenu_laboratoire_locales" DROP COLUMN "v16_s8_titre";
  ALTER TABLE "contenu_laboratoire_locales" DROP COLUMN "v16_s8_chaine";
  ALTER TABLE "contenu_laboratoire_locales" DROP COLUMN "v16_s8_p1";
  ALTER TABLE "contenu_laboratoire_locales" DROP COLUMN "v16_s8_p2";
  ALTER TABLE "contenu_laboratoire_locales" DROP COLUMN "v16_prudence_intitule";
  ALTER TABLE "contenu_laboratoire_locales" DROP COLUMN "v16_prudence_texte";
  ALTER TABLE "_contenu_laboratoire_v_locales" DROP COLUMN "version_v16_tete_embleme_alt";
  ALTER TABLE "_contenu_laboratoire_v_locales" DROP COLUMN "version_v16_s2_sequence";
  ALTER TABLE "_contenu_laboratoire_v_locales" DROP COLUMN "version_v16_s4_note";
  ALTER TABLE "_contenu_laboratoire_v_locales" DROP COLUMN "version_v16_s5_chaine";
  ALTER TABLE "_contenu_laboratoire_v_locales" DROP COLUMN "version_v16_s5_p2";
  ALTER TABLE "_contenu_laboratoire_v_locales" DROP COLUMN "version_v16_s6_titre";
  ALTER TABLE "_contenu_laboratoire_v_locales" DROP COLUMN "version_v16_s6_p1";
  ALTER TABLE "_contenu_laboratoire_v_locales" DROP COLUMN "version_v16_s6_p2";
  ALTER TABLE "_contenu_laboratoire_v_locales" DROP COLUMN "version_v16_s6_p3";
  ALTER TABLE "_contenu_laboratoire_v_locales" DROP COLUMN "version_v16_s7_titre";
  ALTER TABLE "_contenu_laboratoire_v_locales" DROP COLUMN "version_v16_s7_p1";
  ALTER TABLE "_contenu_laboratoire_v_locales" DROP COLUMN "version_v16_s7_p2";
  ALTER TABLE "_contenu_laboratoire_v_locales" DROP COLUMN "version_v16_s8_titre";
  ALTER TABLE "_contenu_laboratoire_v_locales" DROP COLUMN "version_v16_s8_chaine";
  ALTER TABLE "_contenu_laboratoire_v_locales" DROP COLUMN "version_v16_s8_p1";
  ALTER TABLE "_contenu_laboratoire_v_locales" DROP COLUMN "version_v16_s8_p2";
  ALTER TABLE "_contenu_laboratoire_v_locales" DROP COLUMN "version_v16_prudence_intitule";
  ALTER TABLE "_contenu_laboratoire_v_locales" DROP COLUMN "version_v16_prudence_texte";`)
}
