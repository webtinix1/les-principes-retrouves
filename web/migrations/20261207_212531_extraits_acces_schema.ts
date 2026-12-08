import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "contenu_ouvrage_2" (
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "contenu_ouvrage_2_locales" (
  	"acces_titre" varchar,
  	"acces_chapeau" varchar,
  	"acces_tome_i" varchar,
  	"acces_tome_ii" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_ouvrage_2_v" (
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_contenu_ouvrage_2_v_locales" (
  	"version_acces_titre" varchar,
  	"version_acces_chapeau" varchar,
  	"version_acces_tome_i" varchar,
  	"version_acces_tome_ii" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "contenu_achat" (
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "contenu_achat_locales" (
  	"seo_titre" varchar,
  	"seo_description" varchar,
  	"entete_surtitre" varchar,
  	"entete_titre" varchar,
  	"entete_texte" varchar,
  	"intro_chapeau" varchar,
  	"tome_i_rubrique" varchar,
  	"tome_i_titre" varchar,
  	"tome_i_description" varchar,
  	"tome_i_prix" varchar,
  	"tome_i_format" varchar,
  	"tome_i_bouton" varchar,
  	"tome_ii_rubrique" varchar,
  	"tome_ii_titre" varchar,
  	"tome_ii_description" varchar,
  	"tome_ii_prix" varchar,
  	"tome_ii_format" varchar,
  	"tome_ii_bouton" varchar,
  	"diptyque_rubrique" varchar,
  	"diptyque_titre" varchar,
  	"diptyque_description" varchar,
  	"diptyque_prix" varchar,
  	"diptyque_format" varchar,
  	"diptyque_bouton" varchar,
  	"fiche_lien" varchar,
  	"fin_mention" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_achat_v" (
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_contenu_achat_v_locales" (
  	"version_seo_titre" varchar,
  	"version_seo_description" varchar,
  	"version_entete_surtitre" varchar,
  	"version_entete_titre" varchar,
  	"version_entete_texte" varchar,
  	"version_intro_chapeau" varchar,
  	"version_tome_i_rubrique" varchar,
  	"version_tome_i_titre" varchar,
  	"version_tome_i_description" varchar,
  	"version_tome_i_prix" varchar,
  	"version_tome_i_format" varchar,
  	"version_tome_i_bouton" varchar,
  	"version_tome_ii_rubrique" varchar,
  	"version_tome_ii_titre" varchar,
  	"version_tome_ii_description" varchar,
  	"version_tome_ii_prix" varchar,
  	"version_tome_ii_format" varchar,
  	"version_tome_ii_bouton" varchar,
  	"version_diptyque_rubrique" varchar,
  	"version_diptyque_titre" varchar,
  	"version_diptyque_description" varchar,
  	"version_diptyque_prix" varchar,
  	"version_diptyque_format" varchar,
  	"version_diptyque_bouton" varchar,
  	"version_fiche_lien" varchar,
  	"version_fin_mention" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  ALTER TABLE "textes_lecture" ADD COLUMN "suite_reservee" boolean DEFAULT false;
  ALTER TABLE "textes_lecture_locales" ADD COLUMN "intitule" varchar;
  ALTER TABLE "contenu_site_lecture_locales" ADD COLUMN "suite_titre" varchar;
  ALTER TABLE "contenu_site_lecture_locales" ADD COLUMN "suite_texte" varchar;
  ALTER TABLE "contenu_site_lecture_locales" ADD COLUMN "suite_connexion" varchar;
  ALTER TABLE "contenu_site_lecture_locales" ADD COLUMN "suite_mention" varchar;
  ALTER TABLE "_contenu_site_lecture_v_locales" ADD COLUMN "version_suite_titre" varchar;
  ALTER TABLE "_contenu_site_lecture_v_locales" ADD COLUMN "version_suite_texte" varchar;
  ALTER TABLE "_contenu_site_lecture_v_locales" ADD COLUMN "version_suite_connexion" varchar;
  ALTER TABLE "_contenu_site_lecture_v_locales" ADD COLUMN "version_suite_mention" varchar;
  ALTER TABLE "vente_ouvrages" ADD COLUMN "diptyque_lien_achat" varchar;
  ALTER TABLE "vente_ouvrages" ADD COLUMN "diptyque_prix" varchar;
  ALTER TABLE "vente_ouvrages" ADD COLUMN "diptyque_format" varchar;
  ALTER TABLE "_vente_ouvrages_v" ADD COLUMN "version_diptyque_lien_achat" varchar;
  ALTER TABLE "_vente_ouvrages_v" ADD COLUMN "version_diptyque_prix" varchar;
  ALTER TABLE "_vente_ouvrages_v" ADD COLUMN "version_diptyque_format" varchar;
  ALTER TABLE "contenu_ouvrage_2_locales" ADD CONSTRAINT "contenu_ouvrage_2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_ouvrage_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_ouvrage_2_v_locales" ADD CONSTRAINT "_contenu_ouvrage_2_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_ouvrage_2_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_achat_locales" ADD CONSTRAINT "contenu_achat_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_achat"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_achat_v_locales" ADD CONSTRAINT "_contenu_achat_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_achat_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "contenu_ouvrage_2_locales_locale_parent_id_unique" ON "contenu_ouvrage_2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_ouvrage_2_locales_parent_id_idx" ON "contenu_ouvrage_2_locales" USING btree ("_parent_id");
  CREATE INDEX "_contenu_ouvrage_2_v_created_at_idx" ON "_contenu_ouvrage_2_v" USING btree ("created_at");
  CREATE INDEX "_contenu_ouvrage_2_v_updated_at_idx" ON "_contenu_ouvrage_2_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_contenu_ouvrage_2_v_locales_locale_parent_id_unique" ON "_contenu_ouvrage_2_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_ouvrage_2_v_locales_parent_id_idx" ON "_contenu_ouvrage_2_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_achat_locales_locale_parent_id_unique" ON "contenu_achat_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_achat_locales_parent_id_idx" ON "contenu_achat_locales" USING btree ("_parent_id");
  CREATE INDEX "_contenu_achat_v_created_at_idx" ON "_contenu_achat_v" USING btree ("created_at");
  CREATE INDEX "_contenu_achat_v_updated_at_idx" ON "_contenu_achat_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_contenu_achat_v_locales_locale_parent_id_unique" ON "_contenu_achat_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_achat_v_locales_parent_id_idx" ON "_contenu_achat_v_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "contenu_ouvrage_2" CASCADE;
  DROP TABLE "contenu_ouvrage_2_locales" CASCADE;
  DROP TABLE "_contenu_ouvrage_2_v" CASCADE;
  DROP TABLE "_contenu_ouvrage_2_v_locales" CASCADE;
  DROP TABLE "contenu_achat" CASCADE;
  DROP TABLE "contenu_achat_locales" CASCADE;
  DROP TABLE "_contenu_achat_v" CASCADE;
  DROP TABLE "_contenu_achat_v_locales" CASCADE;
  ALTER TABLE "textes_lecture" DROP COLUMN "suite_reservee";
  ALTER TABLE "textes_lecture_locales" DROP COLUMN "intitule";
  ALTER TABLE "contenu_site_lecture_locales" DROP COLUMN "suite_titre";
  ALTER TABLE "contenu_site_lecture_locales" DROP COLUMN "suite_texte";
  ALTER TABLE "contenu_site_lecture_locales" DROP COLUMN "suite_connexion";
  ALTER TABLE "contenu_site_lecture_locales" DROP COLUMN "suite_mention";
  ALTER TABLE "_contenu_site_lecture_v_locales" DROP COLUMN "version_suite_titre";
  ALTER TABLE "_contenu_site_lecture_v_locales" DROP COLUMN "version_suite_texte";
  ALTER TABLE "_contenu_site_lecture_v_locales" DROP COLUMN "version_suite_connexion";
  ALTER TABLE "_contenu_site_lecture_v_locales" DROP COLUMN "version_suite_mention";
  ALTER TABLE "vente_ouvrages" DROP COLUMN "diptyque_lien_achat";
  ALTER TABLE "vente_ouvrages" DROP COLUMN "diptyque_prix";
  ALTER TABLE "vente_ouvrages" DROP COLUMN "diptyque_format";
  ALTER TABLE "_vente_ouvrages_v" DROP COLUMN "version_diptyque_lien_achat";
  ALTER TABLE "_vente_ouvrages_v" DROP COLUMN "version_diptyque_prix";
  ALTER TABLE "_vente_ouvrages_v" DROP COLUMN "version_diptyque_format";`)
}
