import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "contenu_accueil_2" (
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "contenu_accueil_2_locales" (
  	"v74_editorial_surtitre" varchar,
  	"v74_editorial_titre" varchar,
  	"v74_editorial_chapeau" varchar,
  	"v74_editorial_introduction" varchar,
  	"v74_editorial_statuts" varchar,
  	"v74_blog_surtitre" varchar,
  	"v74_blog_titre" varchar,
  	"v74_blog_texte" varchar,
  	"v74_blog_vide" varchar,
  	"v74_blog_bouton_blog" varchar,
  	"v74_blog_bouton_carnet" varchar,
  	"v74_une_surtitre" varchar,
  	"v74_une_etiquette" varchar,
  	"v74_une_titre" varchar,
  	"v74_une_p1" varchar,
  	"v74_une_p2" varchar,
  	"v74_une_bouton" varchar,
  	"v74_une_citation_etiquette" varchar,
  	"v74_une_citation" varchar,
  	"v74_une_citation_note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_accueil_2_v" (
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_contenu_accueil_2_v_locales" (
  	"version_v74_editorial_surtitre" varchar,
  	"version_v74_editorial_titre" varchar,
  	"version_v74_editorial_chapeau" varchar,
  	"version_v74_editorial_introduction" varchar,
  	"version_v74_editorial_statuts" varchar,
  	"version_v74_blog_surtitre" varchar,
  	"version_v74_blog_titre" varchar,
  	"version_v74_blog_texte" varchar,
  	"version_v74_blog_vide" varchar,
  	"version_v74_blog_bouton_blog" varchar,
  	"version_v74_blog_bouton_carnet" varchar,
  	"version_v74_une_surtitre" varchar,
  	"version_v74_une_etiquette" varchar,
  	"version_v74_une_titre" varchar,
  	"version_v74_une_p1" varchar,
  	"version_v74_une_p2" varchar,
  	"version_v74_une_bouton" varchar,
  	"version_v74_une_citation_etiquette" varchar,
  	"version_v74_une_citation" varchar,
  	"version_v74_une_citation_note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "contenu_accueil_3" (
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "contenu_accueil_3_locales" (
  	"v74_articles_surtitre" varchar,
  	"v74_articles_titre" varchar,
  	"v74_articles_chapeau" varchar,
  	"v74_articles_a1_etiquette" varchar,
  	"v74_articles_a1_titre" varchar,
  	"v74_articles_a1_texte" varchar,
  	"v74_articles_a1_lien" varchar,
  	"v74_articles_a2_etiquette" varchar,
  	"v74_articles_a2_titre" varchar,
  	"v74_articles_a2_texte" varchar,
  	"v74_articles_a2_lien" varchar,
  	"v74_articles_a3_etiquette" varchar,
  	"v74_articles_a3_titre" varchar,
  	"v74_articles_a3_texte" varchar,
  	"v74_articles_a3_lien" varchar,
  	"v74_articles_a4_etiquette" varchar,
  	"v74_articles_a4_titre" varchar,
  	"v74_articles_a4_texte" varchar,
  	"v74_articles_a4_lien" varchar,
  	"v74_articles_a5_etiquette" varchar,
  	"v74_articles_a5_titre" varchar,
  	"v74_articles_a5_texte" varchar,
  	"v74_articles_a5_lien" varchar,
  	"v74_articles_a6_etiquette" varchar,
  	"v74_articles_a6_titre" varchar,
  	"v74_articles_a6_texte" varchar,
  	"v74_articles_a6_lien" varchar,
  	"v74_science_surtitre" varchar,
  	"v74_science_titre" varchar,
  	"v74_science_introduction" varchar,
  	"v74_science_these" varchar,
  	"v74_science_precision" varchar,
  	"v74_science_question_repere" varchar,
  	"v74_science_question_titre" varchar,
  	"v74_science_question_texte" varchar,
  	"v74_science_chaine_repere" varchar,
  	"v74_science_chaine_titre" varchar,
  	"v74_science_chaine" varchar,
  	"v74_science_pied" varchar,
  	"v74_science_invitation" varchar,
  	"v74_science_bouton_note" varchar,
  	"v74_science_bouton_laboratoire" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_accueil_3_v" (
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_contenu_accueil_3_v_locales" (
  	"version_v74_articles_surtitre" varchar,
  	"version_v74_articles_titre" varchar,
  	"version_v74_articles_chapeau" varchar,
  	"version_v74_articles_a1_etiquette" varchar,
  	"version_v74_articles_a1_titre" varchar,
  	"version_v74_articles_a1_texte" varchar,
  	"version_v74_articles_a1_lien" varchar,
  	"version_v74_articles_a2_etiquette" varchar,
  	"version_v74_articles_a2_titre" varchar,
  	"version_v74_articles_a2_texte" varchar,
  	"version_v74_articles_a2_lien" varchar,
  	"version_v74_articles_a3_etiquette" varchar,
  	"version_v74_articles_a3_titre" varchar,
  	"version_v74_articles_a3_texte" varchar,
  	"version_v74_articles_a3_lien" varchar,
  	"version_v74_articles_a4_etiquette" varchar,
  	"version_v74_articles_a4_titre" varchar,
  	"version_v74_articles_a4_texte" varchar,
  	"version_v74_articles_a4_lien" varchar,
  	"version_v74_articles_a5_etiquette" varchar,
  	"version_v74_articles_a5_titre" varchar,
  	"version_v74_articles_a5_texte" varchar,
  	"version_v74_articles_a5_lien" varchar,
  	"version_v74_articles_a6_etiquette" varchar,
  	"version_v74_articles_a6_titre" varchar,
  	"version_v74_articles_a6_texte" varchar,
  	"version_v74_articles_a6_lien" varchar,
  	"version_v74_science_surtitre" varchar,
  	"version_v74_science_titre" varchar,
  	"version_v74_science_introduction" varchar,
  	"version_v74_science_these" varchar,
  	"version_v74_science_precision" varchar,
  	"version_v74_science_question_repere" varchar,
  	"version_v74_science_question_titre" varchar,
  	"version_v74_science_question_texte" varchar,
  	"version_v74_science_chaine_repere" varchar,
  	"version_v74_science_chaine_titre" varchar,
  	"version_v74_science_chaine" varchar,
  	"version_v74_science_pied" varchar,
  	"version_v74_science_invitation" varchar,
  	"version_v74_science_bouton_note" varchar,
  	"version_v74_science_bouton_laboratoire" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "contenu_accueil_4" (
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "contenu_accueil_4_locales" (
  	"v74_diptyque_surtitre" varchar,
  	"v74_diptyque_note" varchar,
  	"v74_diptyque_fascicule_etiquette" varchar,
  	"v74_diptyque_fascicule_texte" varchar,
  	"v74_portes_surtitre" varchar,
  	"v74_portes_titre" varchar,
  	"v74_portes_p1_numero" varchar,
  	"v74_portes_p1_titre" varchar,
  	"v74_portes_p1_texte" varchar,
  	"v74_portes_p1_lien" varchar,
  	"v74_portes_p2_numero" varchar,
  	"v74_portes_p2_titre" varchar,
  	"v74_portes_p2_texte" varchar,
  	"v74_portes_p2_lien" varchar,
  	"v74_portes_p3_numero" varchar,
  	"v74_portes_p3_titre" varchar,
  	"v74_portes_p3_texte" varchar,
  	"v74_portes_p3_lien" varchar,
  	"v74_portes_p4_numero" varchar,
  	"v74_portes_p4_titre" varchar,
  	"v74_portes_p4_texte" varchar,
  	"v74_portes_p4_lien" varchar,
  	"v74_portes_chaine_1" varchar,
  	"v74_portes_chaine_2" varchar,
  	"v74_portes_chaine_3" varchar,
  	"v74_kongo_surtitre" varchar,
  	"v74_kongo_titre" varchar,
  	"v74_kongo_texte" varchar,
  	"v74_kongo_bouton" varchar,
  	"v74_lieu_surtitre" varchar,
  	"v74_lieu_titre" varchar,
  	"v74_lieu_chapeau" varchar,
  	"v74_lieu_texte" varchar,
  	"v74_lieu_signature_nom" varchar,
  	"v74_lieu_signature_fonction" varchar,
  	"v74_lieu_signature_lieu" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_accueil_4_v" (
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_contenu_accueil_4_v_locales" (
  	"version_v74_diptyque_surtitre" varchar,
  	"version_v74_diptyque_note" varchar,
  	"version_v74_diptyque_fascicule_etiquette" varchar,
  	"version_v74_diptyque_fascicule_texte" varchar,
  	"version_v74_portes_surtitre" varchar,
  	"version_v74_portes_titre" varchar,
  	"version_v74_portes_p1_numero" varchar,
  	"version_v74_portes_p1_titre" varchar,
  	"version_v74_portes_p1_texte" varchar,
  	"version_v74_portes_p1_lien" varchar,
  	"version_v74_portes_p2_numero" varchar,
  	"version_v74_portes_p2_titre" varchar,
  	"version_v74_portes_p2_texte" varchar,
  	"version_v74_portes_p2_lien" varchar,
  	"version_v74_portes_p3_numero" varchar,
  	"version_v74_portes_p3_titre" varchar,
  	"version_v74_portes_p3_texte" varchar,
  	"version_v74_portes_p3_lien" varchar,
  	"version_v74_portes_p4_numero" varchar,
  	"version_v74_portes_p4_titre" varchar,
  	"version_v74_portes_p4_texte" varchar,
  	"version_v74_portes_p4_lien" varchar,
  	"version_v74_portes_chaine_1" varchar,
  	"version_v74_portes_chaine_2" varchar,
  	"version_v74_portes_chaine_3" varchar,
  	"version_v74_kongo_surtitre" varchar,
  	"version_v74_kongo_titre" varchar,
  	"version_v74_kongo_texte" varchar,
  	"version_v74_kongo_bouton" varchar,
  	"version_v74_lieu_surtitre" varchar,
  	"version_v74_lieu_titre" varchar,
  	"version_v74_lieu_chapeau" varchar,
  	"version_v74_lieu_texte" varchar,
  	"version_v74_lieu_signature_nom" varchar,
  	"version_v74_lieu_signature_fonction" varchar,
  	"version_v74_lieu_signature_lieu" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "contenu_manifeste_2" (
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "contenu_manifeste_2_locales" (
  	"plans_titre" varchar,
  	"plans_ontologique_tag" varchar,
  	"plans_ontologique_titre" varchar,
  	"plans_ontologique_texte" varchar,
  	"plans_genese_tag" varchar,
  	"plans_genese_titre" varchar,
  	"plans_genese_texte" varchar,
  	"plans_reconstruction_tag" varchar,
  	"plans_reconstruction_titre" varchar,
  	"plans_reconstruction_texte" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_manifeste_2_v" (
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_contenu_manifeste_2_v_locales" (
  	"version_plans_titre" varchar,
  	"version_plans_ontologique_tag" varchar,
  	"version_plans_ontologique_titre" varchar,
  	"version_plans_ontologique_texte" varchar,
  	"version_plans_genese_tag" varchar,
  	"version_plans_genese_titre" varchar,
  	"version_plans_genese_texte" varchar,
  	"version_plans_reconstruction_tag" varchar,
  	"version_plans_reconstruction_titre" varchar,
  	"version_plans_reconstruction_texte" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "contenu_concepts_v74_rubriques" (
  	"_order" integer NOT NULL,
  	"_parent_id" uuid NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "contenu_concepts_v74_rubriques_locales" (
  	"rubrique" varchar,
  	"titre" varchar,
  	"texte" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_contenu_concepts_v_version_v74_rubriques" (
  	"_order" integer NOT NULL,
  	"_parent_id" uuid NOT NULL,
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_contenu_concepts_v_version_v74_rubriques_locales" (
  	"rubrique" varchar,
  	"titre" varchar,
  	"texte" varchar,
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
  
  ALTER TABLE "contenu_manifeste_locales" ADD COLUMN "genealogie_titre" varchar;
  ALTER TABLE "contenu_manifeste_locales" ADD COLUMN "genealogie_corps" jsonb;
  ALTER TABLE "contenu_manifeste_locales" ADD COLUMN "decoloniser_titre" varchar;
  ALTER TABLE "contenu_manifeste_locales" ADD COLUMN "decoloniser_corps" jsonb;
  ALTER TABLE "contenu_manifeste_locales" ADD COLUMN "locus_titre" varchar;
  ALTER TABLE "contenu_manifeste_locales" ADD COLUMN "locus_corps" jsonb;
  ALTER TABLE "contenu_manifeste_locales" ADD COLUMN "relativisme_titre" varchar;
  ALTER TABLE "contenu_manifeste_locales" ADD COLUMN "relativisme_corps" jsonb;
  ALTER TABLE "contenu_manifeste_locales" ADD COLUMN "formalisation_these" varchar;
  ALTER TABLE "contenu_manifeste_locales" ADD COLUMN "formalisation_complement" varchar;
  ALTER TABLE "_contenu_manifeste_v_locales" ADD COLUMN "version_genealogie_titre" varchar;
  ALTER TABLE "_contenu_manifeste_v_locales" ADD COLUMN "version_genealogie_corps" jsonb;
  ALTER TABLE "_contenu_manifeste_v_locales" ADD COLUMN "version_decoloniser_titre" varchar;
  ALTER TABLE "_contenu_manifeste_v_locales" ADD COLUMN "version_decoloniser_corps" jsonb;
  ALTER TABLE "_contenu_manifeste_v_locales" ADD COLUMN "version_locus_titre" varchar;
  ALTER TABLE "_contenu_manifeste_v_locales" ADD COLUMN "version_locus_corps" jsonb;
  ALTER TABLE "_contenu_manifeste_v_locales" ADD COLUMN "version_relativisme_titre" varchar;
  ALTER TABLE "_contenu_manifeste_v_locales" ADD COLUMN "version_relativisme_corps" jsonb;
  ALTER TABLE "_contenu_manifeste_v_locales" ADD COLUMN "version_formalisation_these" varchar;
  ALTER TABLE "_contenu_manifeste_v_locales" ADD COLUMN "version_formalisation_complement" varchar;
  ALTER TABLE "contenu_concepts_locales" ADD COLUMN "v74_rubriques_sommaire" varchar;
  ALTER TABLE "_contenu_concepts_v_locales" ADD COLUMN "version_v74_rubriques_sommaire" varchar;
  ALTER TABLE "contenu_ouvrage_locales" ADD COLUMN "extraits_titre" varchar;
  ALTER TABLE "contenu_ouvrage_locales" ADD COLUMN "extraits_chapeau" varchar;
  ALTER TABLE "contenu_ouvrage_locales" ADD COLUMN "extraits_integralite" varchar;
  ALTER TABLE "contenu_ouvrage_locales" ADD COLUMN "extraits_bouton" varchar;
  ALTER TABLE "_contenu_ouvrage_v_locales" ADD COLUMN "version_extraits_titre" varchar;
  ALTER TABLE "_contenu_ouvrage_v_locales" ADD COLUMN "version_extraits_chapeau" varchar;
  ALTER TABLE "_contenu_ouvrage_v_locales" ADD COLUMN "version_extraits_integralite" varchar;
  ALTER TABLE "_contenu_ouvrage_v_locales" ADD COLUMN "version_extraits_bouton" varchar;
  ALTER TABLE "contenu_blog_locales" ADD COLUMN "index_regle" varchar;
  ALTER TABLE "contenu_blog_locales" ADD COLUMN "index_articles_titre" varchar;
  ALTER TABLE "contenu_blog_locales" ADD COLUMN "index_carnet_avant" varchar;
  ALTER TABLE "contenu_blog_locales" ADD COLUMN "index_carnet_lien" varchar;
  ALTER TABLE "_contenu_blog_v_locales" ADD COLUMN "version_index_regle" varchar;
  ALTER TABLE "_contenu_blog_v_locales" ADD COLUMN "version_index_articles_titre" varchar;
  ALTER TABLE "_contenu_blog_v_locales" ADD COLUMN "version_index_carnet_avant" varchar;
  ALTER TABLE "_contenu_blog_v_locales" ADD COLUMN "version_index_carnet_lien" varchar;
  ALTER TABLE "contenu_transmission_locales" ADD COLUMN "v16_etat_texte" varchar;
  ALTER TABLE "_contenu_transmission_v_locales" ADD COLUMN "version_v16_etat_texte" varchar;
  ALTER TABLE "contenu_accueil_2_locales" ADD CONSTRAINT "contenu_accueil_2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_accueil_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_accueil_2_v_locales" ADD CONSTRAINT "_contenu_accueil_2_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_accueil_2_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_accueil_3_locales" ADD CONSTRAINT "contenu_accueil_3_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_accueil_3"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_accueil_3_v_locales" ADD CONSTRAINT "_contenu_accueil_3_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_accueil_3_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_accueil_4_locales" ADD CONSTRAINT "contenu_accueil_4_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_accueil_4"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_accueil_4_v_locales" ADD CONSTRAINT "_contenu_accueil_4_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_accueil_4_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_manifeste_2_locales" ADD CONSTRAINT "contenu_manifeste_2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_manifeste_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_manifeste_2_v_locales" ADD CONSTRAINT "_contenu_manifeste_2_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_manifeste_2_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_concepts_v74_rubriques" ADD CONSTRAINT "contenu_concepts_v74_rubriques_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_concepts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_concepts_v74_rubriques_locales" ADD CONSTRAINT "contenu_concepts_v74_rubriques_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_concepts_v74_rubriques"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_concepts_v_version_v74_rubriques" ADD CONSTRAINT "_contenu_concepts_v_version_v74_rubriques_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_concepts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_concepts_v_version_v74_rubriques_locales" ADD CONSTRAINT "_contenu_concepts_v_version_v74_rubriques_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_concepts_v_version_v74_rubriques"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_laboratoire_2_locales" ADD CONSTRAINT "contenu_laboratoire_2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_laboratoire_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_laboratoire_2_v_locales" ADD CONSTRAINT "_contenu_laboratoire_2_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_laboratoire_2_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "contenu_accueil_2_locales_locale_parent_id_unique" ON "contenu_accueil_2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_accueil_2_locales_parent_id_idx" ON "contenu_accueil_2_locales" USING btree ("_parent_id");
  CREATE INDEX "_contenu_accueil_2_v_created_at_idx" ON "_contenu_accueil_2_v" USING btree ("created_at");
  CREATE INDEX "_contenu_accueil_2_v_updated_at_idx" ON "_contenu_accueil_2_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_contenu_accueil_2_v_locales_locale_parent_id_unique" ON "_contenu_accueil_2_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_accueil_2_v_locales_parent_id_idx" ON "_contenu_accueil_2_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_accueil_3_locales_locale_parent_id_unique" ON "contenu_accueil_3_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_accueil_3_locales_parent_id_idx" ON "contenu_accueil_3_locales" USING btree ("_parent_id");
  CREATE INDEX "_contenu_accueil_3_v_created_at_idx" ON "_contenu_accueil_3_v" USING btree ("created_at");
  CREATE INDEX "_contenu_accueil_3_v_updated_at_idx" ON "_contenu_accueil_3_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_contenu_accueil_3_v_locales_locale_parent_id_unique" ON "_contenu_accueil_3_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_accueil_3_v_locales_parent_id_idx" ON "_contenu_accueil_3_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_accueil_4_locales_locale_parent_id_unique" ON "contenu_accueil_4_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_accueil_4_locales_parent_id_idx" ON "contenu_accueil_4_locales" USING btree ("_parent_id");
  CREATE INDEX "_contenu_accueil_4_v_created_at_idx" ON "_contenu_accueil_4_v" USING btree ("created_at");
  CREATE INDEX "_contenu_accueil_4_v_updated_at_idx" ON "_contenu_accueil_4_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_contenu_accueil_4_v_locales_locale_parent_id_unique" ON "_contenu_accueil_4_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_accueil_4_v_locales_parent_id_idx" ON "_contenu_accueil_4_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_manifeste_2_locales_locale_parent_id_unique" ON "contenu_manifeste_2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_manifeste_2_locales_parent_id_idx" ON "contenu_manifeste_2_locales" USING btree ("_parent_id");
  CREATE INDEX "_contenu_manifeste_2_v_created_at_idx" ON "_contenu_manifeste_2_v" USING btree ("created_at");
  CREATE INDEX "_contenu_manifeste_2_v_updated_at_idx" ON "_contenu_manifeste_2_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_contenu_manifeste_2_v_locales_locale_parent_id_unique" ON "_contenu_manifeste_2_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_manifeste_2_v_locales_parent_id_idx" ON "_contenu_manifeste_2_v_locales" USING btree ("_parent_id");
  CREATE INDEX "contenu_concepts_v74_rubriques_order_idx" ON "contenu_concepts_v74_rubriques" USING btree ("_order");
  CREATE INDEX "contenu_concepts_v74_rubriques_parent_id_idx" ON "contenu_concepts_v74_rubriques" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_concepts_v74_rubriques_locales_locale_parent_id_uniq" ON "contenu_concepts_v74_rubriques_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_concepts_v74_rubriques_locales_parent_id_idx" ON "contenu_concepts_v74_rubriques_locales" USING btree ("_parent_id");
  CREATE INDEX "_contenu_concepts_v_version_v74_rubriques_order_idx" ON "_contenu_concepts_v_version_v74_rubriques" USING btree ("_order");
  CREATE INDEX "_contenu_concepts_v_version_v74_rubriques_parent_id_idx" ON "_contenu_concepts_v_version_v74_rubriques" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_concepts_v_version_v74_rubriques_locales_locale_par" ON "_contenu_concepts_v_version_v74_rubriques_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_concepts_v_version_v74_rubriques_locales_parent_idx" ON "_contenu_concepts_v_version_v74_rubriques_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_laboratoire_2_locales_locale_parent_id_unique" ON "contenu_laboratoire_2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_laboratoire_2_locales_parent_id_idx" ON "contenu_laboratoire_2_locales" USING btree ("_parent_id");
  CREATE INDEX "_contenu_laboratoire_2_v_created_at_idx" ON "_contenu_laboratoire_2_v" USING btree ("created_at");
  CREATE INDEX "_contenu_laboratoire_2_v_updated_at_idx" ON "_contenu_laboratoire_2_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_contenu_laboratoire_2_v_locales_locale_parent_id_unique" ON "_contenu_laboratoire_2_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_laboratoire_2_v_locales_parent_id_idx" ON "_contenu_laboratoire_2_v_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "contenu_accueil_2" CASCADE;
  DROP TABLE "contenu_accueil_2_locales" CASCADE;
  DROP TABLE "_contenu_accueil_2_v" CASCADE;
  DROP TABLE "_contenu_accueil_2_v_locales" CASCADE;
  DROP TABLE "contenu_accueil_3" CASCADE;
  DROP TABLE "contenu_accueil_3_locales" CASCADE;
  DROP TABLE "_contenu_accueil_3_v" CASCADE;
  DROP TABLE "_contenu_accueil_3_v_locales" CASCADE;
  DROP TABLE "contenu_accueil_4" CASCADE;
  DROP TABLE "contenu_accueil_4_locales" CASCADE;
  DROP TABLE "_contenu_accueil_4_v" CASCADE;
  DROP TABLE "_contenu_accueil_4_v_locales" CASCADE;
  DROP TABLE "contenu_manifeste_2" CASCADE;
  DROP TABLE "contenu_manifeste_2_locales" CASCADE;
  DROP TABLE "_contenu_manifeste_2_v" CASCADE;
  DROP TABLE "_contenu_manifeste_2_v_locales" CASCADE;
  DROP TABLE "contenu_concepts_v74_rubriques" CASCADE;
  DROP TABLE "contenu_concepts_v74_rubriques_locales" CASCADE;
  DROP TABLE "_contenu_concepts_v_version_v74_rubriques" CASCADE;
  DROP TABLE "_contenu_concepts_v_version_v74_rubriques_locales" CASCADE;
  DROP TABLE "contenu_laboratoire_2" CASCADE;
  DROP TABLE "contenu_laboratoire_2_locales" CASCADE;
  DROP TABLE "_contenu_laboratoire_2_v" CASCADE;
  DROP TABLE "_contenu_laboratoire_2_v_locales" CASCADE;
  ALTER TABLE "contenu_manifeste_locales" DROP COLUMN "genealogie_titre";
  ALTER TABLE "contenu_manifeste_locales" DROP COLUMN "genealogie_corps";
  ALTER TABLE "contenu_manifeste_locales" DROP COLUMN "decoloniser_titre";
  ALTER TABLE "contenu_manifeste_locales" DROP COLUMN "decoloniser_corps";
  ALTER TABLE "contenu_manifeste_locales" DROP COLUMN "locus_titre";
  ALTER TABLE "contenu_manifeste_locales" DROP COLUMN "locus_corps";
  ALTER TABLE "contenu_manifeste_locales" DROP COLUMN "relativisme_titre";
  ALTER TABLE "contenu_manifeste_locales" DROP COLUMN "relativisme_corps";
  ALTER TABLE "contenu_manifeste_locales" DROP COLUMN "formalisation_these";
  ALTER TABLE "contenu_manifeste_locales" DROP COLUMN "formalisation_complement";
  ALTER TABLE "_contenu_manifeste_v_locales" DROP COLUMN "version_genealogie_titre";
  ALTER TABLE "_contenu_manifeste_v_locales" DROP COLUMN "version_genealogie_corps";
  ALTER TABLE "_contenu_manifeste_v_locales" DROP COLUMN "version_decoloniser_titre";
  ALTER TABLE "_contenu_manifeste_v_locales" DROP COLUMN "version_decoloniser_corps";
  ALTER TABLE "_contenu_manifeste_v_locales" DROP COLUMN "version_locus_titre";
  ALTER TABLE "_contenu_manifeste_v_locales" DROP COLUMN "version_locus_corps";
  ALTER TABLE "_contenu_manifeste_v_locales" DROP COLUMN "version_relativisme_titre";
  ALTER TABLE "_contenu_manifeste_v_locales" DROP COLUMN "version_relativisme_corps";
  ALTER TABLE "_contenu_manifeste_v_locales" DROP COLUMN "version_formalisation_these";
  ALTER TABLE "_contenu_manifeste_v_locales" DROP COLUMN "version_formalisation_complement";
  ALTER TABLE "contenu_concepts_locales" DROP COLUMN "v74_rubriques_sommaire";
  ALTER TABLE "_contenu_concepts_v_locales" DROP COLUMN "version_v74_rubriques_sommaire";
  ALTER TABLE "contenu_ouvrage_locales" DROP COLUMN "extraits_titre";
  ALTER TABLE "contenu_ouvrage_locales" DROP COLUMN "extraits_chapeau";
  ALTER TABLE "contenu_ouvrage_locales" DROP COLUMN "extraits_integralite";
  ALTER TABLE "contenu_ouvrage_locales" DROP COLUMN "extraits_bouton";
  ALTER TABLE "_contenu_ouvrage_v_locales" DROP COLUMN "version_extraits_titre";
  ALTER TABLE "_contenu_ouvrage_v_locales" DROP COLUMN "version_extraits_chapeau";
  ALTER TABLE "_contenu_ouvrage_v_locales" DROP COLUMN "version_extraits_integralite";
  ALTER TABLE "_contenu_ouvrage_v_locales" DROP COLUMN "version_extraits_bouton";
  ALTER TABLE "contenu_blog_locales" DROP COLUMN "index_regle";
  ALTER TABLE "contenu_blog_locales" DROP COLUMN "index_articles_titre";
  ALTER TABLE "contenu_blog_locales" DROP COLUMN "index_carnet_avant";
  ALTER TABLE "contenu_blog_locales" DROP COLUMN "index_carnet_lien";
  ALTER TABLE "_contenu_blog_v_locales" DROP COLUMN "version_index_regle";
  ALTER TABLE "_contenu_blog_v_locales" DROP COLUMN "version_index_articles_titre";
  ALTER TABLE "_contenu_blog_v_locales" DROP COLUMN "version_index_carnet_avant";
  ALTER TABLE "_contenu_blog_v_locales" DROP COLUMN "version_index_carnet_lien";
  ALTER TABLE "contenu_transmission_locales" DROP COLUMN "v16_etat_texte";
  ALTER TABLE "_contenu_transmission_v_locales" DROP COLUMN "version_v16_etat_texte";`)
}
