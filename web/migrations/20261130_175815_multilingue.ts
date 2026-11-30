import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."_locales" AS ENUM('fr', 'en', 'es');
  CREATE TABLE "ouvrages_bibliographie_locales" (
  	"libelle" varchar NOT NULL,
  	"valeur" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "ouvrages_locales" (
  	"titre_complet" varchar NOT NULL,
  	"sous_titre" varchar,
  	"auteur" varchar DEFAULT 'Gaudéric MAMBOU — Juriste, Chercheur indépendant en épistémologie juridique' NOT NULL,
  	"numerique_note_interne" varchar,
  	"imprime_delai_production" varchar,
  	"conditions_numerique" varchar,
  	"conditions_imprime" varchar,
  	"conditions_livraison" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "modules_sessions_points_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "modules_sessions_locales" (
  	"titre" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "modules_livrables_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "modules_locales" (
  	"titre" varchar NOT NULL,
  	"public_cible" varchar NOT NULL,
  	"duree" varchar NOT NULL,
  	"prerequis" varchar NOT NULL,
  	"tarif_devis" varchar,
  	"cta_label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "ressources_resume_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "ressources_concepts_mobilises_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "ressources_locales" (
  	"reference" varchar NOT NULL,
  	"titre" varchar NOT NULL,
  	"classification" varchar NOT NULL,
  	"volume" varchar NOT NULL,
  	"statut" varchar NOT NULL,
  	"soumission" varchar,
  	"resume_label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "strates_locales" (
  	"titre" varchar NOT NULL,
  	"sous_titre" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "concepts_locales" (
  	"titre" varchar NOT NULL,
  	"definition" varchar NOT NULL,
  	"portee" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "autorites_locales" (
  	"nom" varchar NOT NULL,
  	"pays" varchar NOT NULL,
  	"apport" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "textes_lecture_blocks_paragraphe_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "textes_lecture_blocks_intertitre_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "textes_lecture_blocks_formule_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "textes_lecture_blocks_liste_items_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "textes_lecture_blocks_citation_locales" (
  	"texte" varchar NOT NULL,
  	"source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "textes_lecture_blocks_note_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "textes_lecture_locales" (
  	"titre" varchar NOT NULL,
  	"sous_titre" varchar,
  	"etiquette" varchar,
  	"extrait" varchar,
  	"exergue" varchar,
  	"exergue_source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "articles_locales" (
  	"titre" varchar NOT NULL,
  	"chapo" varchar NOT NULL,
  	"corps" jsonb NOT NULL,
  	"auteur" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "medias_locales" (
  	"alt" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "contenu_fronton_locales" (
  	"seo_titre" varchar,
  	"seo_description" varchar,
  	"titre" varchar,
  	"dedicace_1" varchar,
  	"dedicace_2" varchar,
  	"dedicace_3" varchar,
  	"embleme_alt" varchar,
  	"pyramide_alt" varchar,
  	"thebes_titre" varchar,
  	"thebes_aria" varchar,
  	"balance_alt" varchar,
  	"blog_surtitre" varchar,
  	"blog_titre" varchar,
  	"blog_lire" varchar,
  	"blog_tous" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_fronton_v_locales" (
  	"version_seo_titre" varchar,
  	"version_seo_description" varchar,
  	"version_titre" varchar,
  	"version_dedicace_1" varchar,
  	"version_dedicace_2" varchar,
  	"version_dedicace_3" varchar,
  	"version_embleme_alt" varchar,
  	"version_pyramide_alt" varchar,
  	"version_thebes_titre" varchar,
  	"version_thebes_aria" varchar,
  	"version_balance_alt" varchar,
  	"version_blog_surtitre" varchar,
  	"version_blog_titre" varchar,
  	"version_blog_lire" varchar,
  	"version_blog_tous" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "contenu_accueil_tomes_locales" (
  	"etiquette" varchar,
  	"designation" varchar,
  	"titre" varchar,
  	"texte" varchar,
  	"signature" varchar,
  	"bouton" varchar,
  	"lien" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_accueil_locales" (
  	"seo_titre" varchar,
  	"seo_description" varchar,
  	"entree_eyebrow" varchar,
  	"entree_diptyque" varchar,
  	"entree_bouton_tome_i" varchar,
  	"entree_bouton_tome_ii" varchar,
  	"entree_bouton_architecture" varchar,
  	"entree_signature_auteur" varchar,
  	"entree_signature_lieu" varchar,
  	"introduction_lead" varchar,
  	"diagnostic_tag" varchar,
  	"diagnostic_titre" varchar,
  	"diagnostic_corps" jsonb,
  	"ellipse_titre" varchar,
  	"ellipse_texte" varchar,
  	"ellipse_equation" varchar,
  	"ellipse_suite" varchar,
  	"rupture_titre" varchar,
  	"rupture_corps" jsonb,
  	"socle_tag" varchar,
  	"socle_titre" varchar,
  	"socle_corps" jsonb,
  	"socle_bouton" varchar,
  	"science_tag" varchar,
  	"science_titre" varchar,
  	"science_corps" jsonb,
  	"science_equation_1" varchar,
  	"science_mesure" varchar,
  	"science_equation_2" varchar,
  	"science_bouton" varchar,
  	"diptyque_fondateur_titre" varchar,
  	"transmission_titre" varchar,
  	"transmission_corps" jsonb,
  	"transmission_bouton" varchar,
  	"rencontre_tag" varchar,
  	"rencontre_titre" varchar,
  	"rencontre_texte" varchar,
  	"livre_titre" varchar,
  	"livre_corps" jsonb,
  	"brazzaville_titre" varchar,
  	"brazzaville_corps" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_accueil_v_version_tomes_locales" (
  	"etiquette" varchar,
  	"designation" varchar,
  	"titre" varchar,
  	"texte" varchar,
  	"signature" varchar,
  	"bouton" varchar,
  	"lien" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_accueil_v_locales" (
  	"version_seo_titre" varchar,
  	"version_seo_description" varchar,
  	"version_entree_eyebrow" varchar,
  	"version_entree_diptyque" varchar,
  	"version_entree_bouton_tome_i" varchar,
  	"version_entree_bouton_tome_ii" varchar,
  	"version_entree_bouton_architecture" varchar,
  	"version_entree_signature_auteur" varchar,
  	"version_entree_signature_lieu" varchar,
  	"version_introduction_lead" varchar,
  	"version_diagnostic_tag" varchar,
  	"version_diagnostic_titre" varchar,
  	"version_diagnostic_corps" jsonb,
  	"version_ellipse_titre" varchar,
  	"version_ellipse_texte" varchar,
  	"version_ellipse_equation" varchar,
  	"version_ellipse_suite" varchar,
  	"version_rupture_titre" varchar,
  	"version_rupture_corps" jsonb,
  	"version_socle_tag" varchar,
  	"version_socle_titre" varchar,
  	"version_socle_corps" jsonb,
  	"version_socle_bouton" varchar,
  	"version_science_tag" varchar,
  	"version_science_titre" varchar,
  	"version_science_corps" jsonb,
  	"version_science_equation_1" varchar,
  	"version_science_mesure" varchar,
  	"version_science_equation_2" varchar,
  	"version_science_bouton" varchar,
  	"version_diptyque_fondateur_titre" varchar,
  	"version_transmission_titre" varchar,
  	"version_transmission_corps" jsonb,
  	"version_transmission_bouton" varchar,
  	"version_rencontre_tag" varchar,
  	"version_rencontre_titre" varchar,
  	"version_rencontre_texte" varchar,
  	"version_livre_titre" varchar,
  	"version_livre_corps" jsonb,
  	"version_brazzaville_titre" varchar,
  	"version_brazzaville_corps" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "contenu_manifeste_locales" (
  	"seo_titre" varchar,
  	"seo_description" varchar,
  	"entete_surtitre" varchar,
  	"entete_titre" varchar,
  	"entete_chapo" varchar,
  	"introduction" jsonb,
  	"declin_titre" varchar,
  	"declin_corps" jsonb,
  	"formalisation_titre" varchar,
  	"formalisation_intro" jsonb,
  	"formalisation_formule" varchar,
  	"formalisation_suite" jsonb,
  	"ellipse_titre" varchar,
  	"ellipse_corps" jsonb,
  	"brazzaville_titre" varchar,
  	"brazzaville_corps" jsonb,
  	"maat_titre" varchar,
  	"maat_corps" jsonb,
  	"metamoderne_titre" varchar,
  	"metamoderne_intro" jsonb,
  	"metamoderne_formule" varchar,
  	"metamoderne_suite" jsonb,
  	"proactivite_titre" varchar,
  	"proactivite_corps" jsonb,
  	"examen_titre" varchar,
  	"examen_corps" jsonb,
  	"universel_titre" varchar,
  	"universel_corps" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_manifeste_v_locales" (
  	"version_seo_titre" varchar,
  	"version_seo_description" varchar,
  	"version_entete_surtitre" varchar,
  	"version_entete_titre" varchar,
  	"version_entete_chapo" varchar,
  	"version_introduction" jsonb,
  	"version_declin_titre" varchar,
  	"version_declin_corps" jsonb,
  	"version_formalisation_titre" varchar,
  	"version_formalisation_intro" jsonb,
  	"version_formalisation_formule" varchar,
  	"version_formalisation_suite" jsonb,
  	"version_ellipse_titre" varchar,
  	"version_ellipse_corps" jsonb,
  	"version_brazzaville_titre" varchar,
  	"version_brazzaville_corps" jsonb,
  	"version_maat_titre" varchar,
  	"version_maat_corps" jsonb,
  	"version_metamoderne_titre" varchar,
  	"version_metamoderne_intro" jsonb,
  	"version_metamoderne_formule" varchar,
  	"version_metamoderne_suite" jsonb,
  	"version_proactivite_titre" varchar,
  	"version_proactivite_corps" jsonb,
  	"version_examen_titre" varchar,
  	"version_examen_corps" jsonb,
  	"version_universel_titre" varchar,
  	"version_universel_corps" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "contenu_declaration_locales" (
  	"seo_titre" varchar,
  	"seo_description" varchar,
  	"entete_surtitre" varchar,
  	"entete_titre" varchar,
  	"entete_chapo" varchar,
  	"auteur" varchar,
  	"embleme_alt" varchar,
  	"introduction" jsonb,
  	"kemet_titre" varchar,
  	"kemet_corps" jsonb,
  	"sigma_titre" varchar,
  	"sigma_intro" jsonb,
  	"sigma_these" varchar,
  	"sigma_suite" jsonb,
  	"restauration_titre" varchar,
  	"restauration_corps" jsonb,
  	"decolonisation_titre" varchar,
  	"decolonisation_corps" jsonb,
  	"examen_titre" varchar,
  	"examen_corps" jsonb,
  	"examen_encadre" varchar,
  	"desarticulation_titre" varchar,
  	"desarticulation_corps" jsonb,
  	"demonstration_titre" varchar,
  	"demonstration_corps" jsonb,
  	"droit_titre" varchar,
  	"droit_corps" jsonb,
  	"reintegration_titre" varchar,
  	"reintegration_corps" jsonb,
  	"transmission_titre" varchar,
  	"transmission_corps" jsonb,
  	"universel_titre" varchar,
  	"universel_corps" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_declaration_v_locales" (
  	"version_seo_titre" varchar,
  	"version_seo_description" varchar,
  	"version_entete_surtitre" varchar,
  	"version_entete_titre" varchar,
  	"version_entete_chapo" varchar,
  	"version_auteur" varchar,
  	"version_embleme_alt" varchar,
  	"version_introduction" jsonb,
  	"version_kemet_titre" varchar,
  	"version_kemet_corps" jsonb,
  	"version_sigma_titre" varchar,
  	"version_sigma_intro" jsonb,
  	"version_sigma_these" varchar,
  	"version_sigma_suite" jsonb,
  	"version_restauration_titre" varchar,
  	"version_restauration_corps" jsonb,
  	"version_decolonisation_titre" varchar,
  	"version_decolonisation_corps" jsonb,
  	"version_examen_titre" varchar,
  	"version_examen_corps" jsonb,
  	"version_examen_encadre" varchar,
  	"version_desarticulation_titre" varchar,
  	"version_desarticulation_corps" jsonb,
  	"version_demonstration_titre" varchar,
  	"version_demonstration_corps" jsonb,
  	"version_droit_titre" varchar,
  	"version_droit_corps" jsonb,
  	"version_reintegration_titre" varchar,
  	"version_reintegration_corps" jsonb,
  	"version_transmission_titre" varchar,
  	"version_transmission_corps" jsonb,
  	"version_universel_titre" varchar,
  	"version_universel_corps" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "contenu_constitution_articles_methode_locales" (
  	"titre" varchar,
  	"texte" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_constitution_locales" (
  	"seo_titre" varchar,
  	"seo_description" varchar,
  	"entete_eyebrow" varchar,
  	"entete_titre" varchar,
  	"entete_intro" varchar,
  	"introduction_lead" varchar,
  	"introduction_note" varchar,
  	"degradation_titre" varchar,
  	"degradation_corps" jsonb,
  	"regles_titre" varchar,
  	"regles_corps" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_constitution_v_version_articles_methode_locales" (
  	"titre" varchar,
  	"texte" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_constitution_v_locales" (
  	"version_seo_titre" varchar,
  	"version_seo_description" varchar,
  	"version_entete_eyebrow" varchar,
  	"version_entete_titre" varchar,
  	"version_entete_intro" varchar,
  	"version_introduction_lead" varchar,
  	"version_introduction_note" varchar,
  	"version_degradation_titre" varchar,
  	"version_degradation_corps" jsonb,
  	"version_regles_titre" varchar,
  	"version_regles_corps" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "contenu_institution_cartes_niveaux_locales" (
  	"etiquette" varchar,
  	"titre" varchar,
  	"texte" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_institution_locales" (
  	"seo_titre" varchar,
  	"seo_description" varchar,
  	"entete_eyebrow" varchar,
  	"entete_titre" varchar,
  	"entete_intro" varchar,
  	"entete_auteur" varchar,
  	"entete_embleme_alt" varchar,
  	"horizon_tag" varchar,
  	"horizon_titre" varchar,
  	"horizon_corps" jsonb,
  	"horizon_equation" varchar,
  	"horizon_suite" varchar,
  	"rupture_titre" varchar,
  	"rupture_corps" jsonb,
  	"programme_lead" varchar,
  	"programme_statuts" varchar,
  	"maat_droit_titre" varchar,
  	"maat_droit_corps" jsonb,
  	"science_texte" varchar,
  	"quatre_niveaux_titre" varchar,
  	"prolongements_titre" varchar,
  	"prolongements_texte" varchar,
  	"prolongements_chantier" jsonb,
  	"brazzaville_titre" varchar,
  	"brazzaville_texte" varchar,
  	"brazzaville_note" varchar,
  	"ecole_titre" varchar,
  	"ecole_corps" jsonb,
  	"corpus_titre" varchar,
  	"corpus_corps" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_institution_v_version_cartes_niveaux_locales" (
  	"etiquette" varchar,
  	"titre" varchar,
  	"texte" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_institution_v_locales" (
  	"version_seo_titre" varchar,
  	"version_seo_description" varchar,
  	"version_entete_eyebrow" varchar,
  	"version_entete_titre" varchar,
  	"version_entete_intro" varchar,
  	"version_entete_auteur" varchar,
  	"version_entete_embleme_alt" varchar,
  	"version_horizon_tag" varchar,
  	"version_horizon_titre" varchar,
  	"version_horizon_corps" jsonb,
  	"version_horizon_equation" varchar,
  	"version_horizon_suite" varchar,
  	"version_rupture_titre" varchar,
  	"version_rupture_corps" jsonb,
  	"version_programme_lead" varchar,
  	"version_programme_statuts" varchar,
  	"version_maat_droit_titre" varchar,
  	"version_maat_droit_corps" jsonb,
  	"version_science_texte" varchar,
  	"version_quatre_niveaux_titre" varchar,
  	"version_prolongements_titre" varchar,
  	"version_prolongements_texte" varchar,
  	"version_prolongements_chantier" jsonb,
  	"version_brazzaville_titre" varchar,
  	"version_brazzaville_texte" varchar,
  	"version_brazzaville_note" varchar,
  	"version_ecole_titre" varchar,
  	"version_ecole_corps" jsonb,
  	"version_corpus_titre" varchar,
  	"version_corpus_corps" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "contenu_note_epistemologique_canon_sept_principes_locales" (
  	"texte" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_note_epistemologique_locales" (
  	"seo_titre" varchar,
  	"seo_description" varchar,
  	"entete_surtitre" varchar,
  	"entete_titre" varchar,
  	"entete_chapo" varchar,
  	"embleme_alt" varchar,
  	"introduction" jsonb,
  	"architecture_titre" varchar,
  	"architecture_corps" jsonb,
  	"architecture_encadre" varchar,
  	"ordre_titre" varchar,
  	"ordre_formule" varchar,
  	"ordre_corps" jsonb,
  	"crgi_titre" varchar,
  	"crgi_intro" jsonb,
  	"crgi_formule" varchar,
  	"crgi_suite" jsonb,
  	"reconstruction_titre" varchar,
  	"reconstruction_these" varchar,
  	"reconstruction_corps" jsonb,
  	"reconstruction_formule" varchar,
  	"reconstruction_suite" jsonb,
  	"metrologie_titre" varchar,
  	"metrologie_bandeau_titre" varchar,
  	"metrologie_bandeau_ligne" varchar,
  	"metrologie_corps" jsonb,
  	"metrologie_formule" varchar,
  	"metrologie_suite" jsonb,
  	"mecanisme_titre" varchar,
  	"mecanisme_formule" varchar,
  	"mecanisme_corps" jsonb,
  	"mecanisme_citation" varchar,
  	"organon_titre" varchar,
  	"organon_corps" jsonb,
  	"organon_encadre" varchar,
  	"organon_note" varchar,
  	"cascade_titre" varchar,
  	"cascade_intro" jsonb,
  	"cascade_formule" varchar,
  	"cascade_suite" jsonb,
  	"ellipse_titre" varchar,
  	"ellipse_corps" jsonb,
  	"crise_titre" varchar,
  	"crise_corps" jsonb,
  	"unite_titre" varchar,
  	"unite_corps" jsonb,
  	"unite_formule" varchar,
  	"unite_suite" jsonb,
  	"unite_formule_2" varchar,
  	"acte_deces_titre" varchar,
  	"acte_deces_corps" jsonb,
  	"grandeur_titre" varchar,
  	"grandeur_corps" jsonb,
  	"canon_sept_titre" varchar,
  	"canon_sept_intro" jsonb,
  	"canon_sept_conclusion" jsonb,
  	"livre_titre" varchar,
  	"livre_corps" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_note_epistemologique_v_version_canon_sept_principes_locales" (
  	"texte" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_note_epistemologique_v_locales" (
  	"version_seo_titre" varchar,
  	"version_seo_description" varchar,
  	"version_entete_surtitre" varchar,
  	"version_entete_titre" varchar,
  	"version_entete_chapo" varchar,
  	"version_embleme_alt" varchar,
  	"version_introduction" jsonb,
  	"version_architecture_titre" varchar,
  	"version_architecture_corps" jsonb,
  	"version_architecture_encadre" varchar,
  	"version_ordre_titre" varchar,
  	"version_ordre_formule" varchar,
  	"version_ordre_corps" jsonb,
  	"version_crgi_titre" varchar,
  	"version_crgi_intro" jsonb,
  	"version_crgi_formule" varchar,
  	"version_crgi_suite" jsonb,
  	"version_reconstruction_titre" varchar,
  	"version_reconstruction_these" varchar,
  	"version_reconstruction_corps" jsonb,
  	"version_reconstruction_formule" varchar,
  	"version_reconstruction_suite" jsonb,
  	"version_metrologie_titre" varchar,
  	"version_metrologie_bandeau_titre" varchar,
  	"version_metrologie_bandeau_ligne" varchar,
  	"version_metrologie_corps" jsonb,
  	"version_metrologie_formule" varchar,
  	"version_metrologie_suite" jsonb,
  	"version_mecanisme_titre" varchar,
  	"version_mecanisme_formule" varchar,
  	"version_mecanisme_corps" jsonb,
  	"version_mecanisme_citation" varchar,
  	"version_organon_titre" varchar,
  	"version_organon_corps" jsonb,
  	"version_organon_encadre" varchar,
  	"version_organon_note" varchar,
  	"version_cascade_titre" varchar,
  	"version_cascade_intro" jsonb,
  	"version_cascade_formule" varchar,
  	"version_cascade_suite" jsonb,
  	"version_ellipse_titre" varchar,
  	"version_ellipse_corps" jsonb,
  	"version_crise_titre" varchar,
  	"version_crise_corps" jsonb,
  	"version_unite_titre" varchar,
  	"version_unite_corps" jsonb,
  	"version_unite_formule" varchar,
  	"version_unite_suite" jsonb,
  	"version_unite_formule_2" varchar,
  	"version_acte_deces_titre" varchar,
  	"version_acte_deces_corps" jsonb,
  	"version_grandeur_titre" varchar,
  	"version_grandeur_corps" jsonb,
  	"version_canon_sept_titre" varchar,
  	"version_canon_sept_intro" jsonb,
  	"version_canon_sept_conclusion" jsonb,
  	"version_livre_titre" varchar,
  	"version_livre_corps" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "contenu_concepts_v16_plans_paragraphes_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_concepts_v16_plans_locales" (
  	"tag" varchar,
  	"titre" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_concepts_v16_socle_paragraphes_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_concepts_v16_socle_locales" (
  	"titre" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_concepts_v16_mesure_paragraphes_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_concepts_v16_mesure_locales" (
  	"titre" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_concepts_v16_juridique_paragraphes_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_concepts_v16_juridique_locales" (
  	"titre" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_concepts_v16_operateurs_locales" (
  	"terme" varchar,
  	"texte" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_concepts_locales" (
  	"seo_titre" varchar,
  	"seo_description" varchar,
  	"v16_tete_surtitre" varchar,
  	"v16_tete_titre" varchar,
  	"v16_tete_intro" varchar,
  	"v16_ouverture_chapeau" varchar,
  	"v16_plans_titre" varchar,
  	"v16_socle_titre" varchar,
  	"v16_genese_titre" varchar,
  	"v16_genese_surtitre" varchar,
  	"v16_genese_sequence" varchar,
  	"v16_genese_texte" varchar,
  	"v16_mesure_titre" varchar,
  	"v16_cascade_titre" varchar,
  	"v16_cascade_carte_titre" varchar,
  	"v16_cascade_carte_p1" varchar,
  	"v16_cascade_carte_p2" varchar,
  	"v16_juridique_titre" varchar,
  	"v16_metamoderne_titre" varchar,
  	"v16_metamoderne_texte" varchar,
  	"v16_metamoderne_note" varchar,
  	"v16_ellipse_titre" varchar,
  	"v16_ellipse_texte" varchar,
  	"v16_diagnostic_titre" varchar,
  	"v16_diagnostic_p1" varchar,
  	"v16_diagnostic_p2" varchar,
  	"v16_declin_titre" varchar,
  	"v16_declin_texte" varchar,
  	"v16_operateurs_titre" varchar,
  	"v16_operateurs_conclusion" varchar,
  	"v16_cascade_juridique_titre" varchar,
  	"v16_cascade_juridique_sequence" varchar,
  	"v16_cascade_juridique_texte" varchar,
  	"v16_proactivite_titre" varchar,
  	"v16_proactivite_sequence" varchar,
  	"v16_proactivite_texte" varchar,
  	"v16_canon_titre" varchar,
  	"v16_canon_p1" varchar,
  	"v16_canon_p2" varchar,
  	"v16_livre_titre" varchar,
  	"v16_livre_p1" varchar,
  	"v16_livre_p2" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_concepts_v_version_v16_plans_paragraphes_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_concepts_v_version_v16_plans_locales" (
  	"tag" varchar,
  	"titre" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_concepts_v_version_v16_socle_paragraphes_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_concepts_v_version_v16_socle_locales" (
  	"titre" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_concepts_v_version_v16_mesure_paragraphes_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_concepts_v_version_v16_mesure_locales" (
  	"titre" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_concepts_v_version_v16_juridique_paragraphes_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_concepts_v_version_v16_juridique_locales" (
  	"titre" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_concepts_v_version_v16_operateurs_locales" (
  	"terme" varchar,
  	"texte" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_concepts_v_locales" (
  	"version_seo_titre" varchar,
  	"version_seo_description" varchar,
  	"version_v16_tete_surtitre" varchar,
  	"version_v16_tete_titre" varchar,
  	"version_v16_tete_intro" varchar,
  	"version_v16_ouverture_chapeau" varchar,
  	"version_v16_plans_titre" varchar,
  	"version_v16_socle_titre" varchar,
  	"version_v16_genese_titre" varchar,
  	"version_v16_genese_surtitre" varchar,
  	"version_v16_genese_sequence" varchar,
  	"version_v16_genese_texte" varchar,
  	"version_v16_mesure_titre" varchar,
  	"version_v16_cascade_titre" varchar,
  	"version_v16_cascade_carte_titre" varchar,
  	"version_v16_cascade_carte_p1" varchar,
  	"version_v16_cascade_carte_p2" varchar,
  	"version_v16_juridique_titre" varchar,
  	"version_v16_metamoderne_titre" varchar,
  	"version_v16_metamoderne_texte" varchar,
  	"version_v16_metamoderne_note" varchar,
  	"version_v16_ellipse_titre" varchar,
  	"version_v16_ellipse_texte" varchar,
  	"version_v16_diagnostic_titre" varchar,
  	"version_v16_diagnostic_p1" varchar,
  	"version_v16_diagnostic_p2" varchar,
  	"version_v16_declin_titre" varchar,
  	"version_v16_declin_texte" varchar,
  	"version_v16_operateurs_titre" varchar,
  	"version_v16_operateurs_conclusion" varchar,
  	"version_v16_cascade_juridique_titre" varchar,
  	"version_v16_cascade_juridique_sequence" varchar,
  	"version_v16_cascade_juridique_texte" varchar,
  	"version_v16_proactivite_titre" varchar,
  	"version_v16_proactivite_sequence" varchar,
  	"version_v16_proactivite_texte" varchar,
  	"version_v16_canon_titre" varchar,
  	"version_v16_canon_p1" varchar,
  	"version_v16_canon_p2" varchar,
  	"version_v16_livre_titre" varchar,
  	"version_v16_livre_p1" varchar,
  	"version_v16_livre_p2" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "contenu_ouvrage_locales" (
  	"seo_titre" varchar,
  	"seo_description" varchar,
  	"entete_surtitre" varchar,
  	"entete_titre" varchar,
  	"entete_texte" varchar,
  	"intro_chapeau" varchar,
  	"intro_statuts" varchar,
  	"tome_i_couverture_alt" varchar,
  	"tome_i_rubrique" varchar,
  	"tome_i_titre" varchar,
  	"tome_i_description" varchar,
  	"tome_i_prix" varchar,
  	"tome_i_prix_format" varchar,
  	"tome_i_note" varchar,
  	"tome_i_bouton" varchar,
  	"tome_ii_couverture_alt" varchar,
  	"tome_ii_rubrique" varchar,
  	"tome_ii_auteur" varchar,
  	"tome_ii_titre" varchar,
  	"tome_ii_sous_titre" varchar,
  	"tome_ii_description" varchar,
  	"tome_ii_prix" varchar,
  	"tome_ii_prix_format" varchar,
  	"tome_ii_note" varchar,
  	"tome_ii_bouton" varchar,
  	"lecteur_titre" varchar,
  	"lecteur_chapeau" varchar,
  	"lecteur_tome_i" varchar,
  	"lecteur_tome_ii" varchar,
  	"lecteur_tomes_aria" varchar,
  	"lecteur_consigne" varchar,
  	"lecteur_textes_aria" varchar,
  	"lecteur_lire_integral" varchar,
  	"lecteur_ouvrir_integral" varchar,
  	"lecteur_retour" varchar,
  	"lecteur_note" varchar,
  	"diptyque_titre" varchar,
  	"diptyque_tome_i" varchar,
  	"diptyque_tome_ii" varchar,
  	"diptyque_corpus" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_ouvrage_v_locales" (
  	"version_seo_titre" varchar,
  	"version_seo_description" varchar,
  	"version_entete_surtitre" varchar,
  	"version_entete_titre" varchar,
  	"version_entete_texte" varchar,
  	"version_intro_chapeau" varchar,
  	"version_intro_statuts" varchar,
  	"version_tome_i_couverture_alt" varchar,
  	"version_tome_i_rubrique" varchar,
  	"version_tome_i_titre" varchar,
  	"version_tome_i_description" varchar,
  	"version_tome_i_prix" varchar,
  	"version_tome_i_prix_format" varchar,
  	"version_tome_i_note" varchar,
  	"version_tome_i_bouton" varchar,
  	"version_tome_ii_couverture_alt" varchar,
  	"version_tome_ii_rubrique" varchar,
  	"version_tome_ii_auteur" varchar,
  	"version_tome_ii_titre" varchar,
  	"version_tome_ii_sous_titre" varchar,
  	"version_tome_ii_description" varchar,
  	"version_tome_ii_prix" varchar,
  	"version_tome_ii_prix_format" varchar,
  	"version_tome_ii_note" varchar,
  	"version_tome_ii_bouton" varchar,
  	"version_lecteur_titre" varchar,
  	"version_lecteur_chapeau" varchar,
  	"version_lecteur_tome_i" varchar,
  	"version_lecteur_tome_ii" varchar,
  	"version_lecteur_tomes_aria" varchar,
  	"version_lecteur_consigne" varchar,
  	"version_lecteur_textes_aria" varchar,
  	"version_lecteur_lire_integral" varchar,
  	"version_lecteur_ouvrir_integral" varchar,
  	"version_lecteur_retour" varchar,
  	"version_lecteur_note" varchar,
  	"version_diptyque_titre" varchar,
  	"version_diptyque_tome_i" varchar,
  	"version_diptyque_tome_ii" varchar,
  	"version_diptyque_corpus" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "contenu_librairie_locales" (
  	"seo_titre" varchar,
  	"seo_description" varchar,
  	"index_surtitre" varchar,
  	"index_titre" varchar,
  	"index_texte" varchar,
  	"index_voir_fiche" varchar,
  	"fiche_surtitre" varchar,
  	"fiche_retour" varchar,
  	"fiche_lien_lecture" varchar,
  	"fiche_lien_fiche" varchar,
  	"fiche_presentation" varchar,
  	"fiche_apport" varchar,
  	"fiche_biblio" varchar,
  	"fiche_biblio_reference" varchar,
  	"fiche_formats" varchar,
  	"fiche_num_titre" varchar,
  	"fiche_num_texte" varchar,
  	"fiche_num_prix" varchar,
  	"fiche_num_bouton" varchar,
  	"fiche_num_indisponible" varchar,
  	"fiche_imp_titre" varchar,
  	"fiche_imp_texte" varchar,
  	"fiche_imp_prix" varchar,
  	"fiche_imp_bouton" varchar,
  	"fiche_imp_indisponible" varchar,
  	"fiche_frais_titre" varchar,
  	"fiche_frais_texte" varchar,
  	"fiche_conditions" varchar,
  	"fiche_cond_numerique" varchar,
  	"fiche_cond_imprime" varchar,
  	"fiche_cond_livraison" varchar,
  	"fiche_reclamation" varchar,
  	"conditions_numerique" varchar,
  	"conditions_imprime" varchar,
  	"conditions_livraison" varchar,
  	"commande_seo_titre" varchar,
  	"commande_surtitre" varchar,
  	"commande_titre" varchar,
  	"commande_intro" varchar,
  	"commande_retour" varchar,
  	"commande_ouvrage" varchar,
  	"commande_quantite" varchar,
  	"commande_coordonnees" varchar,
  	"commande_nom" varchar,
  	"commande_email" varchar,
  	"commande_telephone" varchar,
  	"commande_adresse_titre" varchar,
  	"commande_adresse1" varchar,
  	"commande_adresse2" varchar,
  	"commande_code_postal" varchar,
  	"commande_ville" varchar,
  	"commande_pays" varchar,
  	"commande_recap" varchar,
  	"commande_recap_exemplaires" varchar,
  	"commande_recap_livraison" varchar,
  	"commande_recap_total" varchar,
  	"commande_recap_delai" varchar,
  	"commande_livraison_indisponible" varchar,
  	"commande_consentement" varchar,
  	"commande_bouton" varchar,
  	"commande_traitement" varchar,
  	"commande_erreur" varchar,
  	"commande_ferme" varchar,
  	"suivi_titre" varchar,
  	"suivi_surtitre" varchar,
  	"suivi_statut" varchar,
  	"suivi_attente" varchar,
  	"suivi_payee" varchar,
  	"suivi_en_impression" varchar,
  	"suivi_expediee" varchar,
  	"suivi_livree" varchar,
  	"suivi_annulee" varchar,
  	"suivi_remboursee" varchar,
  	"suivi_transporteur" varchar,
  	"suivi_numero_suivi" varchar,
  	"suivi_total" varchar,
  	"suivi_libelle_en_attente_paiement" varchar,
  	"suivi_libelle_payee" varchar,
  	"suivi_libelle_en_impression" varchar,
  	"suivi_libelle_expediee" varchar,
  	"suivi_libelle_livree" varchar,
  	"suivi_libelle_annulee" varchar,
  	"suivi_libelle_remboursee" varchar,
  	"suivi_reclamation" varchar,
  	"reclamation_seo_titre" varchar,
  	"reclamation_titre" varchar,
  	"reclamation_intro" varchar,
  	"reclamation_nom" varchar,
  	"reclamation_email" varchar,
  	"reclamation_reference" varchar,
  	"reclamation_objet" varchar,
  	"reclamation_message" varchar,
  	"reclamation_bouton" varchar,
  	"reclamation_succes" varchar,
  	"reclamation_erreur" varchar,
  	"mail_acheteur_objet" varchar,
  	"mail_acheteur_corps" varchar,
  	"mail_expedition_objet" varchar,
  	"mail_expedition_corps" varchar,
  	"mail_auteur_objet" varchar,
  	"mail_auteur_corps" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_librairie_v_locales" (
  	"version_seo_titre" varchar,
  	"version_seo_description" varchar,
  	"version_index_surtitre" varchar,
  	"version_index_titre" varchar,
  	"version_index_texte" varchar,
  	"version_index_voir_fiche" varchar,
  	"version_fiche_surtitre" varchar,
  	"version_fiche_retour" varchar,
  	"version_fiche_lien_lecture" varchar,
  	"version_fiche_lien_fiche" varchar,
  	"version_fiche_presentation" varchar,
  	"version_fiche_apport" varchar,
  	"version_fiche_biblio" varchar,
  	"version_fiche_biblio_reference" varchar,
  	"version_fiche_formats" varchar,
  	"version_fiche_num_titre" varchar,
  	"version_fiche_num_texte" varchar,
  	"version_fiche_num_prix" varchar,
  	"version_fiche_num_bouton" varchar,
  	"version_fiche_num_indisponible" varchar,
  	"version_fiche_imp_titre" varchar,
  	"version_fiche_imp_texte" varchar,
  	"version_fiche_imp_prix" varchar,
  	"version_fiche_imp_bouton" varchar,
  	"version_fiche_imp_indisponible" varchar,
  	"version_fiche_frais_titre" varchar,
  	"version_fiche_frais_texte" varchar,
  	"version_fiche_conditions" varchar,
  	"version_fiche_cond_numerique" varchar,
  	"version_fiche_cond_imprime" varchar,
  	"version_fiche_cond_livraison" varchar,
  	"version_fiche_reclamation" varchar,
  	"version_conditions_numerique" varchar,
  	"version_conditions_imprime" varchar,
  	"version_conditions_livraison" varchar,
  	"version_commande_seo_titre" varchar,
  	"version_commande_surtitre" varchar,
  	"version_commande_titre" varchar,
  	"version_commande_intro" varchar,
  	"version_commande_retour" varchar,
  	"version_commande_ouvrage" varchar,
  	"version_commande_quantite" varchar,
  	"version_commande_coordonnees" varchar,
  	"version_commande_nom" varchar,
  	"version_commande_email" varchar,
  	"version_commande_telephone" varchar,
  	"version_commande_adresse_titre" varchar,
  	"version_commande_adresse1" varchar,
  	"version_commande_adresse2" varchar,
  	"version_commande_code_postal" varchar,
  	"version_commande_ville" varchar,
  	"version_commande_pays" varchar,
  	"version_commande_recap" varchar,
  	"version_commande_recap_exemplaires" varchar,
  	"version_commande_recap_livraison" varchar,
  	"version_commande_recap_total" varchar,
  	"version_commande_recap_delai" varchar,
  	"version_commande_livraison_indisponible" varchar,
  	"version_commande_consentement" varchar,
  	"version_commande_bouton" varchar,
  	"version_commande_traitement" varchar,
  	"version_commande_erreur" varchar,
  	"version_commande_ferme" varchar,
  	"version_suivi_titre" varchar,
  	"version_suivi_surtitre" varchar,
  	"version_suivi_statut" varchar,
  	"version_suivi_attente" varchar,
  	"version_suivi_payee" varchar,
  	"version_suivi_en_impression" varchar,
  	"version_suivi_expediee" varchar,
  	"version_suivi_livree" varchar,
  	"version_suivi_annulee" varchar,
  	"version_suivi_remboursee" varchar,
  	"version_suivi_transporteur" varchar,
  	"version_suivi_numero_suivi" varchar,
  	"version_suivi_total" varchar,
  	"version_suivi_libelle_en_attente_paiement" varchar,
  	"version_suivi_libelle_payee" varchar,
  	"version_suivi_libelle_en_impression" varchar,
  	"version_suivi_libelle_expediee" varchar,
  	"version_suivi_libelle_livree" varchar,
  	"version_suivi_libelle_annulee" varchar,
  	"version_suivi_libelle_remboursee" varchar,
  	"version_suivi_reclamation" varchar,
  	"version_reclamation_seo_titre" varchar,
  	"version_reclamation_titre" varchar,
  	"version_reclamation_intro" varchar,
  	"version_reclamation_nom" varchar,
  	"version_reclamation_email" varchar,
  	"version_reclamation_reference" varchar,
  	"version_reclamation_objet" varchar,
  	"version_reclamation_message" varchar,
  	"version_reclamation_bouton" varchar,
  	"version_reclamation_succes" varchar,
  	"version_reclamation_erreur" varchar,
  	"version_mail_acheteur_objet" varchar,
  	"version_mail_acheteur_corps" varchar,
  	"version_mail_expedition_objet" varchar,
  	"version_mail_expedition_corps" varchar,
  	"version_mail_auteur_objet" varchar,
  	"version_mail_auteur_corps" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "contenu_blog_locales" (
  	"seo_titre" varchar,
  	"seo_description" varchar,
  	"index_surtitre" varchar,
  	"index_titre" varchar,
  	"index_texte" varchar,
  	"index_vide" varchar,
  	"index_lire" varchar,
  	"article_retour" varchar,
  	"article_par" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_blog_v_locales" (
  	"version_seo_titre" varchar,
  	"version_seo_description" varchar,
  	"version_index_surtitre" varchar,
  	"version_index_titre" varchar,
  	"version_index_texte" varchar,
  	"version_index_vide" varchar,
  	"version_index_lire" varchar,
  	"version_article_retour" varchar,
  	"version_article_par" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "contenu_laboratoire_v16_requetes_paragraphes_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_laboratoire_v16_requetes_locales" (
  	"tag" varchar,
  	"titre" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_laboratoire_v16_fondements_paragraphes_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_laboratoire_v16_fondements_locales" (
  	"tag" varchar,
  	"titre" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_laboratoire_v16_notions_locales" (
  	"terme" varchar,
  	"texte" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_laboratoire_v16_operateurs_paragraphes_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_laboratoire_v16_operateurs_locales" (
  	"tag" varchar,
  	"titre" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_laboratoire_locales" (
  	"seo_titre" varchar,
  	"seo_description" varchar,
  	"v16_tete_surtitre" varchar,
  	"v16_tete_titre" varchar,
  	"v16_tete_intro" varchar,
  	"v16_ouverture_chapeau" varchar,
  	"v16_s1_titre" varchar,
  	"v16_s1_texte" varchar,
  	"v16_s1_constat_intitule" varchar,
  	"v16_s1_constat_texte" varchar,
  	"v16_s2_titre" varchar,
  	"v16_s2_p1" varchar,
  	"v16_s2_p2" varchar,
  	"v16_s3_titre" varchar,
  	"v16_s3_p1" varchar,
  	"v16_s3_p2" varchar,
  	"v16_s4_titre" varchar,
  	"v16_s4_p1" varchar,
  	"v16_s4_p2" varchar,
  	"v16_s5_titre" varchar,
  	"v16_s5_p1" varchar,
  	"v16_s5_encadre" varchar,
  	"v16_operateurs_titre" varchar,
  	"v16_operateurs_intro" varchar,
  	"v16_operateurs_legende" varchar,
  	"v16_cascade_titre" varchar,
  	"v16_cascade_sequence" varchar,
  	"v16_cascade_texte" varchar,
  	"v16_guide_titre" varchar,
  	"v16_guide_sequence" varchar,
  	"v16_guide_texte" varchar,
  	"v16_demarche_titre" varchar,
  	"v16_demarche_p1" varchar,
  	"v16_demarche_p2" varchar,
  	"v16_demarche_p3" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_laboratoire_v_version_v16_requetes_paragraphes_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_laboratoire_v_version_v16_requetes_locales" (
  	"tag" varchar,
  	"titre" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_laboratoire_v_version_v16_fondements_paragraphes_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_laboratoire_v_version_v16_fondements_locales" (
  	"tag" varchar,
  	"titre" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_laboratoire_v_version_v16_notions_locales" (
  	"terme" varchar,
  	"texte" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_laboratoire_v_version_v16_operateurs_paragraphes_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_laboratoire_v_version_v16_operateurs_locales" (
  	"tag" varchar,
  	"titre" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_laboratoire_v_locales" (
  	"version_seo_titre" varchar,
  	"version_seo_description" varchar,
  	"version_v16_tete_surtitre" varchar,
  	"version_v16_tete_titre" varchar,
  	"version_v16_tete_intro" varchar,
  	"version_v16_ouverture_chapeau" varchar,
  	"version_v16_s1_titre" varchar,
  	"version_v16_s1_texte" varchar,
  	"version_v16_s1_constat_intitule" varchar,
  	"version_v16_s1_constat_texte" varchar,
  	"version_v16_s2_titre" varchar,
  	"version_v16_s2_p1" varchar,
  	"version_v16_s2_p2" varchar,
  	"version_v16_s3_titre" varchar,
  	"version_v16_s3_p1" varchar,
  	"version_v16_s3_p2" varchar,
  	"version_v16_s4_titre" varchar,
  	"version_v16_s4_p1" varchar,
  	"version_v16_s4_p2" varchar,
  	"version_v16_s5_titre" varchar,
  	"version_v16_s5_p1" varchar,
  	"version_v16_s5_encadre" varchar,
  	"version_v16_operateurs_titre" varchar,
  	"version_v16_operateurs_intro" varchar,
  	"version_v16_operateurs_legende" varchar,
  	"version_v16_cascade_titre" varchar,
  	"version_v16_cascade_sequence" varchar,
  	"version_v16_cascade_texte" varchar,
  	"version_v16_guide_titre" varchar,
  	"version_v16_guide_sequence" varchar,
  	"version_v16_guide_texte" varchar,
  	"version_v16_demarche_titre" varchar,
  	"version_v16_demarche_p1" varchar,
  	"version_v16_demarche_p2" varchar,
  	"version_v16_demarche_p3" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "contenu_transmission_v16_supports_paragraphes_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_transmission_v16_supports_locales" (
  	"tag" varchar,
  	"titre" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_transmission_v16_atlas_paragraphes_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_transmission_v16_atlas_locales" (
  	"tag" varchar,
  	"titre" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_transmission_v16_bibliotheques_paragraphes_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_transmission_v16_bibliotheques_locales" (
  	"titre" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_transmission_locales" (
  	"seo_titre" varchar,
  	"seo_description" varchar,
  	"v16_tete_surtitre" varchar,
  	"v16_tete_titre" varchar,
  	"v16_tete_intro" varchar,
  	"v16_ouverture_chapeau" varchar,
  	"v16_ouverture_sequence" varchar,
  	"v16_supports_titre" varchar,
  	"v16_thebes_titre" varchar,
  	"v16_thebes_texte" varchar,
  	"v16_bibliotheques_titre" varchar,
  	"v16_rencontre_titre" varchar,
  	"v16_rencontre_p1" varchar,
  	"v16_rencontre_p2" varchar,
  	"v16_rupture_titre" varchar,
  	"v16_rupture_p1" varchar,
  	"v16_rupture_p2" varchar,
  	"v16_bande_titre" varchar,
  	"v16_bande_p1" varchar,
  	"v16_bande_sequence" varchar,
  	"v16_bande_p2" varchar,
  	"v16_matrice_titre" varchar,
  	"v16_matrice_texte" varchar,
  	"v16_capacite_titre" varchar,
  	"v16_capacite_p1" varchar,
  	"v16_capacite_p2" varchar,
  	"v16_capacite_p3" varchar,
  	"v16_horizon_titre" varchar,
  	"v16_horizon_p1" varchar,
  	"v16_horizon_p2" varchar,
  	"v16_horizon_p3" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_transmission_v_version_v16_supports_paragraphes_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_transmission_v_version_v16_supports_locales" (
  	"tag" varchar,
  	"titre" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_transmission_v_version_v16_atlas_paragraphes_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_transmission_v_version_v16_atlas_locales" (
  	"tag" varchar,
  	"titre" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_transmission_v_version_v16_bibliotheques_paragraphes_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_transmission_v_version_v16_bibliotheques_locales" (
  	"titre" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_transmission_v_locales" (
  	"version_seo_titre" varchar,
  	"version_seo_description" varchar,
  	"version_v16_tete_surtitre" varchar,
  	"version_v16_tete_titre" varchar,
  	"version_v16_tete_intro" varchar,
  	"version_v16_ouverture_chapeau" varchar,
  	"version_v16_ouverture_sequence" varchar,
  	"version_v16_supports_titre" varchar,
  	"version_v16_thebes_titre" varchar,
  	"version_v16_thebes_texte" varchar,
  	"version_v16_bibliotheques_titre" varchar,
  	"version_v16_rencontre_titre" varchar,
  	"version_v16_rencontre_p1" varchar,
  	"version_v16_rencontre_p2" varchar,
  	"version_v16_rupture_titre" varchar,
  	"version_v16_rupture_p1" varchar,
  	"version_v16_rupture_p2" varchar,
  	"version_v16_bande_titre" varchar,
  	"version_v16_bande_p1" varchar,
  	"version_v16_bande_sequence" varchar,
  	"version_v16_bande_p2" varchar,
  	"version_v16_matrice_titre" varchar,
  	"version_v16_matrice_texte" varchar,
  	"version_v16_capacite_titre" varchar,
  	"version_v16_capacite_p1" varchar,
  	"version_v16_capacite_p2" varchar,
  	"version_v16_capacite_p3" varchar,
  	"version_v16_horizon_titre" varchar,
  	"version_v16_horizon_p1" varchar,
  	"version_v16_horizon_p2" varchar,
  	"version_v16_horizon_p3" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "contenu_utilisateurs_locales" (
  	"seo_titre" varchar,
  	"seo_description" varchar,
  	"tete_surtitre" varchar,
  	"tete_titre" varchar,
  	"tete_intro" varchar,
  	"intro_titre" varchar,
  	"intro_texte" varchar,
  	"carte_compte_titre" varchar,
  	"carte_compte_texte" varchar,
  	"carte_compte_creer" varchar,
  	"carte_compte_connexion" varchar,
  	"carte_services_titre" varchar,
  	"carte_services_texte" varchar,
  	"carte_services_bouton" varchar,
  	"carte_collaborations_titre" varchar,
  	"carte_collaborations_texte" varchar,
  	"carte_collaborations_bouton" varchar,
  	"carte_lecteur_titre" varchar,
  	"carte_lecteur_texte" varchar,
  	"carte_lecteur_bouton" varchar,
  	"carte_donnees_titre" varchar,
  	"carte_donnees_texte" varchar,
  	"carte_donnees_bouton" varchar,
  	"retour" varchar,
  	"inscription_titre" varchar,
  	"inscription_intro" varchar,
  	"inscription_nom" varchar,
  	"inscription_prenoms" varchar,
  	"inscription_email" varchar,
  	"inscription_pays" varchar,
  	"inscription_ville" varchar,
  	"inscription_profession" varchar,
  	"inscription_interet" varchar,
  	"inscription_interet_choisir" varchar,
  	"inscription_mot_de_passe" varchar,
  	"inscription_mot_de_passe_aide" varchar,
  	"inscription_protection" varchar,
  	"inscription_protection_titre" varchar,
  	"inscription_consentement" varchar,
  	"inscription_bouton" varchar,
  	"connexion_titre" varchar,
  	"connexion_email" varchar,
  	"connexion_mot_de_passe" varchar,
  	"connexion_bouton" varchar,
  	"connexion_oubli" varchar,
  	"oubli_titre" varchar,
  	"oubli_bouton" varchar,
  	"oubli_confirmation" varchar,
  	"reinit_titre" varchar,
  	"reinit_champ" varchar,
  	"reinit_bouton" varchar,
  	"reinit_succes" varchar,
  	"reinit_invalide" varchar,
  	"verif_succes" varchar,
  	"verif_invalide" varchar,
  	"moncompte_titre" varchar,
  	"moncompte_identifie" varchar,
  	"moncompte_enregistrer" varchar,
  	"moncompte_enregistre" varchar,
  	"moncompte_deconnexion" varchar,
  	"moncompte_suppression_titre" varchar,
  	"moncompte_suppression_texte" varchar,
  	"moncompte_suppression_mdp" varchar,
  	"moncompte_suppression_bouton" varchar,
  	"moncompte_supprime" varchar,
  	"service_titre" varchar,
  	"service_nom" varchar,
  	"service_email" varchar,
  	"service_nature" varchar,
  	"service_nature_choisir" varchar,
  	"service_message" varchar,
  	"service_bouton" varchar,
  	"collaboration_titre" varchar,
  	"collaboration_nom" varchar,
  	"collaboration_email" varchar,
  	"collaboration_institution" varchar,
  	"collaboration_type" varchar,
  	"collaboration_type_choisir" varchar,
  	"collaboration_presentation" varchar,
  	"collaboration_bouton" varchar,
  	"lecteur_titre" varchar,
  	"lecteur_texte" varchar,
  	"lecteur_demandes" varchar,
  	"lecteur_aucune_demande" varchar,
  	"lecteur_ressources" varchar,
  	"lecteur_aucune_ressource" varchar,
  	"lecteur_col_identifiant" varchar,
  	"lecteur_col_nature" varchar,
  	"lecteur_col_date" varchar,
  	"lecteur_col_statut" varchar,
  	"donnees_titre" varchar,
  	"donnees_intro" varchar,
  	"donnees_profils_titre" varchar,
  	"donnees_profils_texte" varchar,
  	"donnees_activites_titre" varchar,
  	"donnees_activites_texte" varchar,
  	"donnees_interets_titre" varchar,
  	"donnees_interets_texte" varchar,
  	"donnees_consentements_titre" varchar,
  	"donnees_consentements_texte" varchar,
  	"donnees_commandes_titre" varchar,
  	"donnees_commandes_texte" varchar,
  	"donnees_soutiens_titre" varchar,
  	"donnees_soutiens_texte" varchar,
  	"donnees_statuts_titre" varchar,
  	"donnees_statuts_texte" varchar,
  	"fin_titre" varchar,
  	"fin_texte" varchar,
  	"message_inscription_ok" varchar,
  	"message_demande_ok" varchar,
  	"message_collaboration_ok" varchar,
  	"message_envoi" varchar,
  	"message_erreur_champs" varchar,
  	"message_erreur_mot_de_passe" varchar,
  	"message_erreur_identifiants" varchar,
  	"message_erreur_non_verifie" varchar,
  	"message_erreur_verrouille" varchar,
  	"message_erreur_limite" varchar,
  	"message_erreur_robot" varchar,
  	"message_erreur_connexion_requise" varchar,
  	"message_erreur_generique" varchar,
  	"opt_nature_information" varchar,
  	"opt_nature_documentaire" varchar,
  	"opt_nature_institutionnelle" varchar,
  	"opt_nature_ouvrages" varchar,
  	"opt_nature_autre" varchar,
  	"opt_collaboration_scientifique" varchar,
  	"opt_collaboration_universitaire" varchar,
  	"opt_collaboration_institutionnelle" varchar,
  	"opt_collaboration_editoriale" varchar,
  	"opt_collaboration_autre" varchar,
  	"opt_interet_recherche" varchar,
  	"opt_interet_droit" varchar,
  	"opt_interet_epistemologie" varchar,
  	"opt_interet_ouvrages" varchar,
  	"opt_interet_autre" varchar,
  	"opt_statut_nouvelle" varchar,
  	"opt_statut_en_cours" varchar,
  	"opt_statut_traitee" varchar,
  	"opt_statut_classee" varchar,
  	"mail_verification_objet" varchar,
  	"mail_verification_corps" varchar,
  	"mail_reinitialisation_objet" varchar,
  	"mail_reinitialisation_corps" varchar,
  	"mail_existant_objet" varchar,
  	"mail_existant_corps" varchar,
  	"mail_service_objet" varchar,
  	"mail_service_corps" varchar,
  	"mail_collaboration_objet" varchar,
  	"mail_collaboration_corps" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_utilisateurs_v_locales" (
  	"version_seo_titre" varchar,
  	"version_seo_description" varchar,
  	"version_tete_surtitre" varchar,
  	"version_tete_titre" varchar,
  	"version_tete_intro" varchar,
  	"version_intro_titre" varchar,
  	"version_intro_texte" varchar,
  	"version_carte_compte_titre" varchar,
  	"version_carte_compte_texte" varchar,
  	"version_carte_compte_creer" varchar,
  	"version_carte_compte_connexion" varchar,
  	"version_carte_services_titre" varchar,
  	"version_carte_services_texte" varchar,
  	"version_carte_services_bouton" varchar,
  	"version_carte_collaborations_titre" varchar,
  	"version_carte_collaborations_texte" varchar,
  	"version_carte_collaborations_bouton" varchar,
  	"version_carte_lecteur_titre" varchar,
  	"version_carte_lecteur_texte" varchar,
  	"version_carte_lecteur_bouton" varchar,
  	"version_carte_donnees_titre" varchar,
  	"version_carte_donnees_texte" varchar,
  	"version_carte_donnees_bouton" varchar,
  	"version_retour" varchar,
  	"version_inscription_titre" varchar,
  	"version_inscription_intro" varchar,
  	"version_inscription_nom" varchar,
  	"version_inscription_prenoms" varchar,
  	"version_inscription_email" varchar,
  	"version_inscription_pays" varchar,
  	"version_inscription_ville" varchar,
  	"version_inscription_profession" varchar,
  	"version_inscription_interet" varchar,
  	"version_inscription_interet_choisir" varchar,
  	"version_inscription_mot_de_passe" varchar,
  	"version_inscription_mot_de_passe_aide" varchar,
  	"version_inscription_protection" varchar,
  	"version_inscription_protection_titre" varchar,
  	"version_inscription_consentement" varchar,
  	"version_inscription_bouton" varchar,
  	"version_connexion_titre" varchar,
  	"version_connexion_email" varchar,
  	"version_connexion_mot_de_passe" varchar,
  	"version_connexion_bouton" varchar,
  	"version_connexion_oubli" varchar,
  	"version_oubli_titre" varchar,
  	"version_oubli_bouton" varchar,
  	"version_oubli_confirmation" varchar,
  	"version_reinit_titre" varchar,
  	"version_reinit_champ" varchar,
  	"version_reinit_bouton" varchar,
  	"version_reinit_succes" varchar,
  	"version_reinit_invalide" varchar,
  	"version_verif_succes" varchar,
  	"version_verif_invalide" varchar,
  	"version_moncompte_titre" varchar,
  	"version_moncompte_identifie" varchar,
  	"version_moncompte_enregistrer" varchar,
  	"version_moncompte_enregistre" varchar,
  	"version_moncompte_deconnexion" varchar,
  	"version_moncompte_suppression_titre" varchar,
  	"version_moncompte_suppression_texte" varchar,
  	"version_moncompte_suppression_mdp" varchar,
  	"version_moncompte_suppression_bouton" varchar,
  	"version_moncompte_supprime" varchar,
  	"version_service_titre" varchar,
  	"version_service_nom" varchar,
  	"version_service_email" varchar,
  	"version_service_nature" varchar,
  	"version_service_nature_choisir" varchar,
  	"version_service_message" varchar,
  	"version_service_bouton" varchar,
  	"version_collaboration_titre" varchar,
  	"version_collaboration_nom" varchar,
  	"version_collaboration_email" varchar,
  	"version_collaboration_institution" varchar,
  	"version_collaboration_type" varchar,
  	"version_collaboration_type_choisir" varchar,
  	"version_collaboration_presentation" varchar,
  	"version_collaboration_bouton" varchar,
  	"version_lecteur_titre" varchar,
  	"version_lecteur_texte" varchar,
  	"version_lecteur_demandes" varchar,
  	"version_lecteur_aucune_demande" varchar,
  	"version_lecteur_ressources" varchar,
  	"version_lecteur_aucune_ressource" varchar,
  	"version_lecteur_col_identifiant" varchar,
  	"version_lecteur_col_nature" varchar,
  	"version_lecteur_col_date" varchar,
  	"version_lecteur_col_statut" varchar,
  	"version_donnees_titre" varchar,
  	"version_donnees_intro" varchar,
  	"version_donnees_profils_titre" varchar,
  	"version_donnees_profils_texte" varchar,
  	"version_donnees_activites_titre" varchar,
  	"version_donnees_activites_texte" varchar,
  	"version_donnees_interets_titre" varchar,
  	"version_donnees_interets_texte" varchar,
  	"version_donnees_consentements_titre" varchar,
  	"version_donnees_consentements_texte" varchar,
  	"version_donnees_commandes_titre" varchar,
  	"version_donnees_commandes_texte" varchar,
  	"version_donnees_soutiens_titre" varchar,
  	"version_donnees_soutiens_texte" varchar,
  	"version_donnees_statuts_titre" varchar,
  	"version_donnees_statuts_texte" varchar,
  	"version_fin_titre" varchar,
  	"version_fin_texte" varchar,
  	"version_message_inscription_ok" varchar,
  	"version_message_demande_ok" varchar,
  	"version_message_collaboration_ok" varchar,
  	"version_message_envoi" varchar,
  	"version_message_erreur_champs" varchar,
  	"version_message_erreur_mot_de_passe" varchar,
  	"version_message_erreur_identifiants" varchar,
  	"version_message_erreur_non_verifie" varchar,
  	"version_message_erreur_verrouille" varchar,
  	"version_message_erreur_limite" varchar,
  	"version_message_erreur_robot" varchar,
  	"version_message_erreur_connexion_requise" varchar,
  	"version_message_erreur_generique" varchar,
  	"version_opt_nature_information" varchar,
  	"version_opt_nature_documentaire" varchar,
  	"version_opt_nature_institutionnelle" varchar,
  	"version_opt_nature_ouvrages" varchar,
  	"version_opt_nature_autre" varchar,
  	"version_opt_collaboration_scientifique" varchar,
  	"version_opt_collaboration_universitaire" varchar,
  	"version_opt_collaboration_institutionnelle" varchar,
  	"version_opt_collaboration_editoriale" varchar,
  	"version_opt_collaboration_autre" varchar,
  	"version_opt_interet_recherche" varchar,
  	"version_opt_interet_droit" varchar,
  	"version_opt_interet_epistemologie" varchar,
  	"version_opt_interet_ouvrages" varchar,
  	"version_opt_interet_autre" varchar,
  	"version_opt_statut_nouvelle" varchar,
  	"version_opt_statut_en_cours" varchar,
  	"version_opt_statut_traitee" varchar,
  	"version_opt_statut_classee" varchar,
  	"version_mail_verification_objet" varchar,
  	"version_mail_verification_corps" varchar,
  	"version_mail_reinitialisation_objet" varchar,
  	"version_mail_reinitialisation_corps" varchar,
  	"version_mail_existant_objet" varchar,
  	"version_mail_existant_corps" varchar,
  	"version_mail_service_objet" varchar,
  	"version_mail_service_corps" varchar,
  	"version_mail_collaboration_objet" varchar,
  	"version_mail_collaboration_corps" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "contenu_mentions_legales_locales" (
  	"hero_titre" varchar,
  	"avertissement_corps" jsonb,
  	"texte_corps" jsonb,
  	"seo_titre" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_mentions_legales_v_locales" (
  	"version_hero_titre" varchar,
  	"version_avertissement_corps" jsonb,
  	"version_texte_corps" jsonb,
  	"version_seo_titre" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "contenu_confidentialite_locales" (
  	"hero_titre" varchar,
  	"avertissement_corps" jsonb,
  	"texte_corps" jsonb,
  	"seo_titre" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_confidentialite_v_locales" (
  	"version_hero_titre" varchar,
  	"version_avertissement_corps" jsonb,
  	"version_texte_corps" jsonb,
  	"version_seo_titre" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "contenu_cgv_locales" (
  	"hero_titre" varchar,
  	"hero_sous_titre" varchar,
  	"avertissement_corps" jsonb,
  	"texte_corps" jsonb,
  	"seo_titre" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_cgv_v_locales" (
  	"version_hero_titre" varchar,
  	"version_hero_sous_titre" varchar,
  	"version_avertissement_corps" jsonb,
  	"version_texte_corps" jsonb,
  	"version_seo_titre" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "contenu_site_navigation_contacts_locales" (
  	"titre" varchar,
  	"texte" varchar,
  	"lien" varchar,
  	"aria" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_site_navigation_locales" (
  	"v16_marque_nom" varchar,
  	"v16_marque_devise" varchar,
  	"v16_marque_symbole" varchar,
  	"v16_menu" varchar,
  	"v16_contact_titre" varchar,
  	"v16_contact_intro" varchar,
  	"v16_signature_nom" varchar,
  	"v16_signature_devise" varchar,
  	"v16_auteur" varchar,
  	"v16_lieu" varchar,
  	"acces_aller_au_contenu" varchar,
  	"marque_nom" varchar,
  	"marque_devise" varchar,
  	"marque_logo_aria" varchar,
  	"entete_contact" varchar,
  	"entete_menu_ouvrir" varchar,
  	"entete_menu_fermer" varchar,
  	"entete_nav_aria" varchar,
  	"menu_fronton" varchar,
  	"menu_seuil" varchar,
  	"menu_institution" varchar,
  	"menu_constitution" varchar,
  	"menu_manifeste" varchar,
  	"menu_note_epistemologique" varchar,
  	"menu_ouvrage" varchar,
  	"menu_laboratoire" varchar,
  	"menu_concepts" varchar,
  	"menu_transmission" varchar,
  	"menu_declaration" varchar,
  	"menu_utilisateurs" varchar,
  	"position_sur_total" varchar,
  	"position_precedente_aria" varchar,
  	"position_suivante_aria" varchar,
  	"familles_seuil" varchar,
  	"familles_fondements" varchar,
  	"familles_savoir" varchar,
  	"familles_parcours" varchar,
  	"titre_fronton" varchar,
  	"titre_seuil" varchar,
  	"titre_institution" varchar,
  	"titre_constitution" varchar,
  	"titre_manifeste" varchar,
  	"titre_note_epistemologique" varchar,
  	"titre_ouvrage" varchar,
  	"titre_laboratoire" varchar,
  	"titre_concepts" varchar,
  	"titre_transmission" varchar,
  	"titre_declaration" varchar,
  	"titre_utilisateurs" varchar,
  	"pagination_nav_aria" varchar,
  	"pagination_precedente" varchar,
  	"pagination_suivante" varchar,
  	"pagination_retour_debut" varchar,
  	"sommaire_titre" varchar,
  	"pied_adresse" varchar,
  	"pied_email" varchar,
  	"pied_colonne_seuil" varchar,
  	"pied_fronton" varchar,
  	"pied_mentions" varchar,
  	"pied_lien_mentions_legales" varchar,
  	"pied_lien_confidentialite" varchar,
  	"pied_lien_librairie" varchar,
  	"pied_lien_blog" varchar,
  	"pied_lien_cgv" varchar,
  	"seo_titre_defaut" varchar,
  	"seo_modele_titre" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_site_navigation_v_version_contacts_locales" (
  	"titre" varchar,
  	"texte" varchar,
  	"lien" varchar,
  	"aria" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_site_navigation_v_locales" (
  	"version_v16_marque_nom" varchar,
  	"version_v16_marque_devise" varchar,
  	"version_v16_marque_symbole" varchar,
  	"version_v16_menu" varchar,
  	"version_v16_contact_titre" varchar,
  	"version_v16_contact_intro" varchar,
  	"version_v16_signature_nom" varchar,
  	"version_v16_signature_devise" varchar,
  	"version_v16_auteur" varchar,
  	"version_v16_lieu" varchar,
  	"version_acces_aller_au_contenu" varchar,
  	"version_marque_nom" varchar,
  	"version_marque_devise" varchar,
  	"version_marque_logo_aria" varchar,
  	"version_entete_contact" varchar,
  	"version_entete_menu_ouvrir" varchar,
  	"version_entete_menu_fermer" varchar,
  	"version_entete_nav_aria" varchar,
  	"version_menu_fronton" varchar,
  	"version_menu_seuil" varchar,
  	"version_menu_institution" varchar,
  	"version_menu_constitution" varchar,
  	"version_menu_manifeste" varchar,
  	"version_menu_note_epistemologique" varchar,
  	"version_menu_ouvrage" varchar,
  	"version_menu_laboratoire" varchar,
  	"version_menu_concepts" varchar,
  	"version_menu_transmission" varchar,
  	"version_menu_declaration" varchar,
  	"version_menu_utilisateurs" varchar,
  	"version_position_sur_total" varchar,
  	"version_position_precedente_aria" varchar,
  	"version_position_suivante_aria" varchar,
  	"version_familles_seuil" varchar,
  	"version_familles_fondements" varchar,
  	"version_familles_savoir" varchar,
  	"version_familles_parcours" varchar,
  	"version_titre_fronton" varchar,
  	"version_titre_seuil" varchar,
  	"version_titre_institution" varchar,
  	"version_titre_constitution" varchar,
  	"version_titre_manifeste" varchar,
  	"version_titre_note_epistemologique" varchar,
  	"version_titre_ouvrage" varchar,
  	"version_titre_laboratoire" varchar,
  	"version_titre_concepts" varchar,
  	"version_titre_transmission" varchar,
  	"version_titre_declaration" varchar,
  	"version_titre_utilisateurs" varchar,
  	"version_pagination_nav_aria" varchar,
  	"version_pagination_precedente" varchar,
  	"version_pagination_suivante" varchar,
  	"version_pagination_retour_debut" varchar,
  	"version_sommaire_titre" varchar,
  	"version_pied_adresse" varchar,
  	"version_pied_email" varchar,
  	"version_pied_colonne_seuil" varchar,
  	"version_pied_fronton" varchar,
  	"version_pied_mentions" varchar,
  	"version_pied_lien_mentions_legales" varchar,
  	"version_pied_lien_confidentialite" varchar,
  	"version_pied_lien_librairie" varchar,
  	"version_pied_lien_blog" varchar,
  	"version_pied_lien_cgv" varchar,
  	"version_seo_titre_defaut" varchar,
  	"version_seo_modele_titre" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "contenu_site_interface_boucle_etapes_locales" (
  	"repere" varchar,
  	"texte" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_site_interface_commander_etapes_paiement_locales" (
  	"texte" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_site_interface_commander_etapes_devis_locales" (
  	"texte" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_site_interface_commander_moyens_locales" (
  	"titre" varchar,
  	"detail" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_site_interface_locales" (
  	"sommaire_titre" varchar,
  	"badge_acces_libre" varchar,
  	"badge_dans_ouvrage" varchar,
  	"fil_ariane_aria" varchar,
  	"concept_definition" varchar,
  	"concept_portee" varchar,
  	"ressource_debloque" varchar,
  	"ressource_en_preparation" varchar,
  	"ressource_classification" varchar,
  	"ressource_volume" varchar,
  	"ressource_statut" varchar,
  	"ressource_soumission" varchar,
  	"ressource_resume_suffixe" varchar,
  	"ressource_concepts_mobilises" varchar,
  	"ressource_telecharger" varchar,
  	"ressource_bientot" varchar,
  	"ressource_reserve_titre" varchar,
  	"ressource_reserve" varchar,
  	"ressource_saisir_code" varchar,
  	"niveau_module_i" varchar,
  	"niveau_module_ii" varchar,
  	"niveau_module_iii" varchar,
  	"niveau_inconnu" varchar,
  	"boucle_aria" varchar,
  	"boucle_ici" varchar,
  	"boucle_legende" varchar,
  	"code_copier" varchar,
  	"code_copie" varchar,
  	"legal_fil_accueil" varchar,
  	"comparaison_legende" varchar,
  	"comparaison_comparer" varchar,
  	"comparaison_public_cible" varchar,
  	"comparaison_duree" varchar,
  	"comparaison_prerequis" varchar,
  	"comparaison_regime_b2b" varchar,
  	"comparaison_regime_b2c" varchar,
  	"comparaison_acces" varchar,
  	"comparaison_programme" varchar,
  	"comparaison_tarifs" varchar,
  	"comparaison_programme_ouvrir" varchar,
  	"comparaison_programme_fermer" varchar,
  	"comparaison_livrables" varchar,
  	"comparaison_onglets_aria" varchar,
  	"commander_seo_titre" varchar,
  	"commander_seo_description" varchar,
  	"commander_fil_transmission" varchar,
  	"commander_duree" varchar,
  	"commander_prerequis" varchar,
  	"commander_ce_que_vous_recevez" varchar,
  	"commander_voir_programme" varchar,
  	"commander_bientot_titre" varchar,
  	"commander_bientot_texte" varchar,
  	"commander_bientot_lien" varchar,
  	"commander_formulaire_titre" varchar,
  	"commander_devis_titre" varchar,
  	"commander_apres_demande" varchar,
  	"commander_paiement_securise" varchar,
  	"commander_question" varchar,
  	"commander_question_lien" varchar,
  	"confirmation_seo_titre" varchar,
  	"confirmation_fil_transmission" varchar,
  	"confirmation_fil_confirmation" varchar,
  	"confirmation_introuvable_titre" varchar,
  	"confirmation_introuvable_texte" varchar,
  	"confirmation_devis_titre" varchar,
  	"confirmation_devis_texte" varchar,
  	"confirmation_confirmee_titre" varchar,
  	"confirmation_confirmee_texte" varchar,
  	"confirmation_votre_code" varchar,
  	"confirmation_acceder_laboratoire" varchar,
  	"confirmation_attente_titre" varchar,
  	"confirmation_attente_texte" varchar,
  	"erreur404_surtitre" varchar,
  	"erreur404_titre" varchar,
  	"erreur404_texte" varchar,
  	"erreur404_accueil" varchar,
  	"erreur404_tomes" varchar,
  	"erreur404_plan" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_site_interface_v_version_boucle_etapes_locales" (
  	"repere" varchar,
  	"texte" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_site_interface_v_version_commander_etapes_paiement_locales" (
  	"texte" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_site_interface_v_version_commander_etapes_devis_locales" (
  	"texte" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_site_interface_v_version_commander_moyens_locales" (
  	"titre" varchar,
  	"detail" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_site_interface_v_locales" (
  	"version_sommaire_titre" varchar,
  	"version_badge_acces_libre" varchar,
  	"version_badge_dans_ouvrage" varchar,
  	"version_fil_ariane_aria" varchar,
  	"version_concept_definition" varchar,
  	"version_concept_portee" varchar,
  	"version_ressource_debloque" varchar,
  	"version_ressource_en_preparation" varchar,
  	"version_ressource_classification" varchar,
  	"version_ressource_volume" varchar,
  	"version_ressource_statut" varchar,
  	"version_ressource_soumission" varchar,
  	"version_ressource_resume_suffixe" varchar,
  	"version_ressource_concepts_mobilises" varchar,
  	"version_ressource_telecharger" varchar,
  	"version_ressource_bientot" varchar,
  	"version_ressource_reserve_titre" varchar,
  	"version_ressource_reserve" varchar,
  	"version_ressource_saisir_code" varchar,
  	"version_niveau_module_i" varchar,
  	"version_niveau_module_ii" varchar,
  	"version_niveau_module_iii" varchar,
  	"version_niveau_inconnu" varchar,
  	"version_boucle_aria" varchar,
  	"version_boucle_ici" varchar,
  	"version_boucle_legende" varchar,
  	"version_code_copier" varchar,
  	"version_code_copie" varchar,
  	"version_legal_fil_accueil" varchar,
  	"version_comparaison_legende" varchar,
  	"version_comparaison_comparer" varchar,
  	"version_comparaison_public_cible" varchar,
  	"version_comparaison_duree" varchar,
  	"version_comparaison_prerequis" varchar,
  	"version_comparaison_regime_b2b" varchar,
  	"version_comparaison_regime_b2c" varchar,
  	"version_comparaison_acces" varchar,
  	"version_comparaison_programme" varchar,
  	"version_comparaison_tarifs" varchar,
  	"version_comparaison_programme_ouvrir" varchar,
  	"version_comparaison_programme_fermer" varchar,
  	"version_comparaison_livrables" varchar,
  	"version_comparaison_onglets_aria" varchar,
  	"version_commander_seo_titre" varchar,
  	"version_commander_seo_description" varchar,
  	"version_commander_fil_transmission" varchar,
  	"version_commander_duree" varchar,
  	"version_commander_prerequis" varchar,
  	"version_commander_ce_que_vous_recevez" varchar,
  	"version_commander_voir_programme" varchar,
  	"version_commander_bientot_titre" varchar,
  	"version_commander_bientot_texte" varchar,
  	"version_commander_bientot_lien" varchar,
  	"version_commander_formulaire_titre" varchar,
  	"version_commander_devis_titre" varchar,
  	"version_commander_apres_demande" varchar,
  	"version_commander_paiement_securise" varchar,
  	"version_commander_question" varchar,
  	"version_commander_question_lien" varchar,
  	"version_confirmation_seo_titre" varchar,
  	"version_confirmation_fil_transmission" varchar,
  	"version_confirmation_fil_confirmation" varchar,
  	"version_confirmation_introuvable_titre" varchar,
  	"version_confirmation_introuvable_texte" varchar,
  	"version_confirmation_devis_titre" varchar,
  	"version_confirmation_devis_texte" varchar,
  	"version_confirmation_confirmee_titre" varchar,
  	"version_confirmation_confirmee_texte" varchar,
  	"version_confirmation_votre_code" varchar,
  	"version_confirmation_acceder_laboratoire" varchar,
  	"version_confirmation_attente_titre" varchar,
  	"version_confirmation_attente_texte" varchar,
  	"version_erreur404_surtitre" varchar,
  	"version_erreur404_titre" varchar,
  	"version_erreur404_texte" varchar,
  	"version_erreur404_accueil" varchar,
  	"version_erreur404_tomes" varchar,
  	"version_erreur404_plan" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "contenu_site_formulaires_pays_locales" (
  	"code" varchar,
  	"libelle" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contenu_site_formulaires_locales" (
  	"commun_nom" varchar,
  	"commun_email" varchar,
  	"commun_organisation" varchar,
  	"commun_champ_obligatoire" varchar,
  	"commun_erreur" varchar,
  	"commun_indisponible" varchar,
  	"contact_facultatif" varchar,
  	"contact_objet" varchar,
  	"contact_message" varchar,
  	"contact_consentement" varchar,
  	"contact_envoi" varchar,
  	"contact_bouton" varchar,
  	"contact_succes_titre" varchar,
  	"contact_succes_texte" varchar,
  	"inscription_regime_choix" varchar,
  	"inscription_regime" varchar,
  	"inscription_regime_b2b" varchar,
  	"inscription_regime_b2c" varchar,
  	"inscription_telephone" varchar,
  	"inscription_telephone_exemple" varchar,
  	"inscription_pays" varchar,
  	"inscription_consentement" varchar,
  	"inscription_recapitulatif" varchar,
  	"inscription_paiement_securise" varchar,
  	"inscription_traitement" varchar,
  	"inscription_payer" varchar,
  	"inscription_devis" varchar,
  	"acces_code" varchar,
  	"acces_exemple" varchar,
  	"acces_verification" varchar,
  	"acces_debloquer" varchar,
  	"acces_actif" varchar,
  	"acces_retirer" varchar,
  	"acces_erreur" varchar,
  	"acces_indisponible" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_site_formulaires_v_version_pays_locales" (
  	"code" varchar,
  	"libelle" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_site_formulaires_v_locales" (
  	"version_commun_nom" varchar,
  	"version_commun_email" varchar,
  	"version_commun_organisation" varchar,
  	"version_commun_champ_obligatoire" varchar,
  	"version_commun_erreur" varchar,
  	"version_commun_indisponible" varchar,
  	"version_contact_facultatif" varchar,
  	"version_contact_objet" varchar,
  	"version_contact_message" varchar,
  	"version_contact_consentement" varchar,
  	"version_contact_envoi" varchar,
  	"version_contact_bouton" varchar,
  	"version_contact_succes_titre" varchar,
  	"version_contact_succes_texte" varchar,
  	"version_inscription_regime_choix" varchar,
  	"version_inscription_regime" varchar,
  	"version_inscription_regime_b2b" varchar,
  	"version_inscription_regime_b2c" varchar,
  	"version_inscription_telephone" varchar,
  	"version_inscription_telephone_exemple" varchar,
  	"version_inscription_pays" varchar,
  	"version_inscription_consentement" varchar,
  	"version_inscription_recapitulatif" varchar,
  	"version_inscription_paiement_securise" varchar,
  	"version_inscription_traitement" varchar,
  	"version_inscription_payer" varchar,
  	"version_inscription_devis" varchar,
  	"version_acces_code" varchar,
  	"version_acces_exemple" varchar,
  	"version_acces_verification" varchar,
  	"version_acces_debloquer" varchar,
  	"version_acces_actif" varchar,
  	"version_acces_retirer" varchar,
  	"version_acces_erreur" varchar,
  	"version_acces_indisponible" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "contenu_site_lecture_locales" (
  	"seo_tome_titre" varchar,
  	"seo_tome_description" varchar,
  	"seo_texte_titre" varchar,
  	"seo_texte_description" varchar,
  	"sommaire_surtitre" varchar,
  	"sommaire_commencer" varchar,
  	"sommaire_compteur" varchar,
  	"sommaire_plan_titre" varchar,
  	"sommaire_lire_integral" varchar,
  	"sommaire_plan_note" varchar,
  	"texte_position" varchar,
  	"texte_duree" varchar,
  	"rail_sommaire" varchar,
  	"navigation_aria" varchar,
  	"navigation_ouvrages" varchar,
  	"navigation_suivant_titre" varchar,
  	"navigation_precedent" varchar,
  	"citer_titre" varchar,
  	"citer_reference" varchar,
  	"citer_copier" varchar,
  	"citer_copiee" varchar,
  	"acquerir_bouton" varchar,
  	"acquerir_nouvel_onglet" varchar,
  	"acquerir_paiement" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_site_lecture_v_locales" (
  	"version_seo_tome_titre" varchar,
  	"version_seo_tome_description" varchar,
  	"version_seo_texte_titre" varchar,
  	"version_seo_texte_description" varchar,
  	"version_sommaire_surtitre" varchar,
  	"version_sommaire_commencer" varchar,
  	"version_sommaire_compteur" varchar,
  	"version_sommaire_plan_titre" varchar,
  	"version_sommaire_lire_integral" varchar,
  	"version_sommaire_plan_note" varchar,
  	"version_texte_position" varchar,
  	"version_texte_duree" varchar,
  	"version_rail_sommaire" varchar,
  	"version_navigation_aria" varchar,
  	"version_navigation_ouvrages" varchar,
  	"version_navigation_suivant_titre" varchar,
  	"version_navigation_precedent" varchar,
  	"version_citer_titre" varchar,
  	"version_citer_reference" varchar,
  	"version_citer_copier" varchar,
  	"version_citer_copiee" varchar,
  	"version_acquerir_bouton" varchar,
  	"version_acquerir_nouvel_onglet" varchar,
  	"version_acquerir_paiement" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "recueils_tome_i_presentation_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "recueils_tome_i_parties_locales" (
  	"titre" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "recueils_tome_i_plan_locales" (
  	"titre" varchar NOT NULL,
  	"libre" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "recueils_tome_ii_presentation_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "recueils_tome_ii_parties_locales" (
  	"titre" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "recueils_tome_ii_plan_locales" (
  	"titre" varchar NOT NULL,
  	"libre" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "recueils_locales" (
  	"tome_i_etiquette" varchar,
  	"tome_i_titre" varchar,
  	"tome_i_sous_titre" varchar,
  	"tome_ii_etiquette" varchar,
  	"tome_ii_titre" varchar,
  	"tome_ii_sous_titre" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_recueils_v_version_tome_i_presentation_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_recueils_v_version_tome_i_parties_locales" (
  	"titre" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_recueils_v_version_tome_i_plan_locales" (
  	"titre" varchar NOT NULL,
  	"libre" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_recueils_v_version_tome_ii_presentation_locales" (
  	"texte" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_recueils_v_version_tome_ii_parties_locales" (
  	"titre" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_recueils_v_version_tome_ii_plan_locales" (
  	"titre" varchar NOT NULL,
  	"libre" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_recueils_v_locales" (
  	"version_tome_i_etiquette" varchar,
  	"version_tome_i_titre" varchar,
  	"version_tome_i_sous_titre" varchar,
  	"version_tome_ii_etiquette" varchar,
  	"version_tome_ii_titre" varchar,
  	"version_tome_ii_sous_titre" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  ALTER TABLE "ouvrages_bibliographie_locales" ADD CONSTRAINT "ouvrages_bibliographie_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ouvrages_bibliographie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ouvrages_locales" ADD CONSTRAINT "ouvrages_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ouvrages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "modules_sessions_points_locales" ADD CONSTRAINT "modules_sessions_points_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."modules_sessions_points"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "modules_sessions_locales" ADD CONSTRAINT "modules_sessions_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."modules_sessions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "modules_livrables_locales" ADD CONSTRAINT "modules_livrables_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."modules_livrables"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "modules_locales" ADD CONSTRAINT "modules_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ressources_resume_locales" ADD CONSTRAINT "ressources_resume_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ressources_resume"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ressources_concepts_mobilises_locales" ADD CONSTRAINT "ressources_concepts_mobilises_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ressources_concepts_mobilises"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ressources_locales" ADD CONSTRAINT "ressources_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ressources"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "strates_locales" ADD CONSTRAINT "strates_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."strates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "concepts_locales" ADD CONSTRAINT "concepts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."concepts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "autorites_locales" ADD CONSTRAINT "autorites_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."autorites"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "textes_lecture_blocks_paragraphe_locales" ADD CONSTRAINT "textes_lecture_blocks_paragraphe_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."textes_lecture_blocks_paragraphe"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "textes_lecture_blocks_intertitre_locales" ADD CONSTRAINT "textes_lecture_blocks_intertitre_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."textes_lecture_blocks_intertitre"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "textes_lecture_blocks_formule_locales" ADD CONSTRAINT "textes_lecture_blocks_formule_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."textes_lecture_blocks_formule"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "textes_lecture_blocks_liste_items_locales" ADD CONSTRAINT "textes_lecture_blocks_liste_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."textes_lecture_blocks_liste_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "textes_lecture_blocks_citation_locales" ADD CONSTRAINT "textes_lecture_blocks_citation_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."textes_lecture_blocks_citation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "textes_lecture_blocks_note_locales" ADD CONSTRAINT "textes_lecture_blocks_note_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."textes_lecture_blocks_note"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "textes_lecture_locales" ADD CONSTRAINT "textes_lecture_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."textes_lecture"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_locales" ADD CONSTRAINT "articles_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "medias_locales" ADD CONSTRAINT "medias_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."medias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_fronton_locales" ADD CONSTRAINT "contenu_fronton_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_fronton"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_fronton_v_locales" ADD CONSTRAINT "_contenu_fronton_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_fronton_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_accueil_tomes_locales" ADD CONSTRAINT "contenu_accueil_tomes_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_accueil_tomes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_accueil_locales" ADD CONSTRAINT "contenu_accueil_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_accueil"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_accueil_v_version_tomes_locales" ADD CONSTRAINT "_contenu_accueil_v_version_tomes_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_accueil_v_version_tomes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_accueil_v_locales" ADD CONSTRAINT "_contenu_accueil_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_accueil_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_manifeste_locales" ADD CONSTRAINT "contenu_manifeste_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_manifeste"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_manifeste_v_locales" ADD CONSTRAINT "_contenu_manifeste_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_manifeste_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_declaration_locales" ADD CONSTRAINT "contenu_declaration_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_declaration"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_declaration_v_locales" ADD CONSTRAINT "_contenu_declaration_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_declaration_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_constitution_articles_methode_locales" ADD CONSTRAINT "contenu_constitution_articles_methode_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_constitution_articles_methode"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_constitution_locales" ADD CONSTRAINT "contenu_constitution_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_constitution"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_constitution_v_version_articles_methode_locales" ADD CONSTRAINT "_contenu_constitution_v_version_articles_methode_locales__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_constitution_v_version_articles_methode"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_constitution_v_locales" ADD CONSTRAINT "_contenu_constitution_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_constitution_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_institution_cartes_niveaux_locales" ADD CONSTRAINT "contenu_institution_cartes_niveaux_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_institution_cartes_niveaux"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_institution_locales" ADD CONSTRAINT "contenu_institution_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_institution"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_institution_v_version_cartes_niveaux_locales" ADD CONSTRAINT "_contenu_institution_v_version_cartes_niveaux_locales_par_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_institution_v_version_cartes_niveaux"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_institution_v_locales" ADD CONSTRAINT "_contenu_institution_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_institution_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_note_epistemologique_canon_sept_principes_locales" ADD CONSTRAINT "contenu_note_epistemologique_canon_sept_principes_locales_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_note_epistemologique_canon_sept_principes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_note_epistemologique_locales" ADD CONSTRAINT "contenu_note_epistemologique_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_note_epistemologique"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_note_epistemologique_v_version_canon_sept_principes_locales" ADD CONSTRAINT "_contenu_note_epistemologique_v_version_canon_sept_princi_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_note_epistemologique_v_version_canon_sept_principes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_note_epistemologique_v_locales" ADD CONSTRAINT "_contenu_note_epistemologique_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_note_epistemologique_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_concepts_v16_plans_paragraphes_locales" ADD CONSTRAINT "contenu_concepts_v16_plans_paragraphes_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_concepts_v16_plans_paragraphes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_concepts_v16_plans_locales" ADD CONSTRAINT "contenu_concepts_v16_plans_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_concepts_v16_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_concepts_v16_socle_paragraphes_locales" ADD CONSTRAINT "contenu_concepts_v16_socle_paragraphes_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_concepts_v16_socle_paragraphes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_concepts_v16_socle_locales" ADD CONSTRAINT "contenu_concepts_v16_socle_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_concepts_v16_socle"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_concepts_v16_mesure_paragraphes_locales" ADD CONSTRAINT "contenu_concepts_v16_mesure_paragraphes_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_concepts_v16_mesure_paragraphes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_concepts_v16_mesure_locales" ADD CONSTRAINT "contenu_concepts_v16_mesure_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_concepts_v16_mesure"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_concepts_v16_juridique_paragraphes_locales" ADD CONSTRAINT "contenu_concepts_v16_juridique_paragraphes_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_concepts_v16_juridique_paragraphes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_concepts_v16_juridique_locales" ADD CONSTRAINT "contenu_concepts_v16_juridique_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_concepts_v16_juridique"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_concepts_v16_operateurs_locales" ADD CONSTRAINT "contenu_concepts_v16_operateurs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_concepts_v16_operateurs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_concepts_locales" ADD CONSTRAINT "contenu_concepts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_concepts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_concepts_v_version_v16_plans_paragraphes_locales" ADD CONSTRAINT "_contenu_concepts_v_version_v16_plans_paragraphes_locales_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_concepts_v_version_v16_plans_paragraphes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_concepts_v_version_v16_plans_locales" ADD CONSTRAINT "_contenu_concepts_v_version_v16_plans_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_concepts_v_version_v16_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_concepts_v_version_v16_socle_paragraphes_locales" ADD CONSTRAINT "_contenu_concepts_v_version_v16_socle_paragraphes_locales_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_concepts_v_version_v16_socle_paragraphes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_concepts_v_version_v16_socle_locales" ADD CONSTRAINT "_contenu_concepts_v_version_v16_socle_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_concepts_v_version_v16_socle"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_concepts_v_version_v16_mesure_paragraphes_locales" ADD CONSTRAINT "_contenu_concepts_v_version_v16_mesure_paragraphes_locale_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_concepts_v_version_v16_mesure_paragraphes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_concepts_v_version_v16_mesure_locales" ADD CONSTRAINT "_contenu_concepts_v_version_v16_mesure_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_concepts_v_version_v16_mesure"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_concepts_v_version_v16_juridique_paragraphes_locales" ADD CONSTRAINT "_contenu_concepts_v_version_v16_juridique_paragraphes_loc_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_concepts_v_version_v16_juridique_paragraphes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_concepts_v_version_v16_juridique_locales" ADD CONSTRAINT "_contenu_concepts_v_version_v16_juridique_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_concepts_v_version_v16_juridique"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_concepts_v_version_v16_operateurs_locales" ADD CONSTRAINT "_contenu_concepts_v_version_v16_operateurs_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_concepts_v_version_v16_operateurs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_concepts_v_locales" ADD CONSTRAINT "_contenu_concepts_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_concepts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_ouvrage_locales" ADD CONSTRAINT "contenu_ouvrage_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_ouvrage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_ouvrage_v_locales" ADD CONSTRAINT "_contenu_ouvrage_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_ouvrage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_librairie_locales" ADD CONSTRAINT "contenu_librairie_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_librairie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_librairie_v_locales" ADD CONSTRAINT "_contenu_librairie_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_librairie_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_blog_locales" ADD CONSTRAINT "contenu_blog_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_blog"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_blog_v_locales" ADD CONSTRAINT "_contenu_blog_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_blog_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_laboratoire_v16_requetes_paragraphes_locales" ADD CONSTRAINT "contenu_laboratoire_v16_requetes_paragraphes_locales_pare_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_laboratoire_v16_requetes_paragraphes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_laboratoire_v16_requetes_locales" ADD CONSTRAINT "contenu_laboratoire_v16_requetes_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_laboratoire_v16_requetes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_laboratoire_v16_fondements_paragraphes_locales" ADD CONSTRAINT "contenu_laboratoire_v16_fondements_paragraphes_locales_pa_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_laboratoire_v16_fondements_paragraphes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_laboratoire_v16_fondements_locales" ADD CONSTRAINT "contenu_laboratoire_v16_fondements_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_laboratoire_v16_fondements"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_laboratoire_v16_notions_locales" ADD CONSTRAINT "contenu_laboratoire_v16_notions_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_laboratoire_v16_notions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_laboratoire_v16_operateurs_paragraphes_locales" ADD CONSTRAINT "contenu_laboratoire_v16_operateurs_paragraphes_locales_pa_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_laboratoire_v16_operateurs_paragraphes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_laboratoire_v16_operateurs_locales" ADD CONSTRAINT "contenu_laboratoire_v16_operateurs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_laboratoire_v16_operateurs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_laboratoire_locales" ADD CONSTRAINT "contenu_laboratoire_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_laboratoire"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_requetes_paragraphes_locales" ADD CONSTRAINT "_contenu_laboratoire_v_version_v16_requetes_paragraphes_l_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_laboratoire_v_version_v16_requetes_paragraphes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_requetes_locales" ADD CONSTRAINT "_contenu_laboratoire_v_version_v16_requetes_locales_paren_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_laboratoire_v_version_v16_requetes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_fondements_paragraphes_locales" ADD CONSTRAINT "_contenu_laboratoire_v_version_v16_fondements_paragraphes_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_laboratoire_v_version_v16_fondements_paragraphes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_fondements_locales" ADD CONSTRAINT "_contenu_laboratoire_v_version_v16_fondements_locales_par_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_laboratoire_v_version_v16_fondements"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_notions_locales" ADD CONSTRAINT "_contenu_laboratoire_v_version_v16_notions_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_laboratoire_v_version_v16_notions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_operateurs_paragraphes_locales" ADD CONSTRAINT "_contenu_laboratoire_v_version_v16_operateurs_paragraphes_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_laboratoire_v_version_v16_operateurs_paragraphes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_operateurs_locales" ADD CONSTRAINT "_contenu_laboratoire_v_version_v16_operateurs_locales_par_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_laboratoire_v_version_v16_operateurs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_laboratoire_v_locales" ADD CONSTRAINT "_contenu_laboratoire_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_laboratoire_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_transmission_v16_supports_paragraphes_locales" ADD CONSTRAINT "contenu_transmission_v16_supports_paragraphes_locales_par_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_transmission_v16_supports_paragraphes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_transmission_v16_supports_locales" ADD CONSTRAINT "contenu_transmission_v16_supports_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_transmission_v16_supports"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_transmission_v16_atlas_paragraphes_locales" ADD CONSTRAINT "contenu_transmission_v16_atlas_paragraphes_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_transmission_v16_atlas_paragraphes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_transmission_v16_atlas_locales" ADD CONSTRAINT "contenu_transmission_v16_atlas_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_transmission_v16_atlas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_transmission_v16_bibliotheques_paragraphes_locales" ADD CONSTRAINT "contenu_transmission_v16_bibliotheques_paragraphes_locale_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_transmission_v16_bibliotheques_paragraphes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_transmission_v16_bibliotheques_locales" ADD CONSTRAINT "contenu_transmission_v16_bibliotheques_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_transmission_v16_bibliotheques"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_transmission_locales" ADD CONSTRAINT "contenu_transmission_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_transmission"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_transmission_v_version_v16_supports_paragraphes_locales" ADD CONSTRAINT "_contenu_transmission_v_version_v16_supports_paragraphes__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_transmission_v_version_v16_supports_paragraphes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_transmission_v_version_v16_supports_locales" ADD CONSTRAINT "_contenu_transmission_v_version_v16_supports_locales_pare_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_transmission_v_version_v16_supports"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_transmission_v_version_v16_atlas_paragraphes_locales" ADD CONSTRAINT "_contenu_transmission_v_version_v16_atlas_paragraphes_loc_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_transmission_v_version_v16_atlas_paragraphes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_transmission_v_version_v16_atlas_locales" ADD CONSTRAINT "_contenu_transmission_v_version_v16_atlas_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_transmission_v_version_v16_atlas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_transmission_v_version_v16_bibliotheques_paragraphes_locales" ADD CONSTRAINT "_contenu_transmission_v_version_v16_bibliotheques_paragra_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_transmission_v_version_v16_bibliotheques_paragraphes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_transmission_v_version_v16_bibliotheques_locales" ADD CONSTRAINT "_contenu_transmission_v_version_v16_bibliotheques_locales_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_transmission_v_version_v16_bibliotheques"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_transmission_v_locales" ADD CONSTRAINT "_contenu_transmission_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_transmission_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_utilisateurs_locales" ADD CONSTRAINT "contenu_utilisateurs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_utilisateurs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD CONSTRAINT "_contenu_utilisateurs_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_utilisateurs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_mentions_legales_locales" ADD CONSTRAINT "contenu_mentions_legales_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_mentions_legales"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_mentions_legales_v_locales" ADD CONSTRAINT "_contenu_mentions_legales_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_mentions_legales_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_confidentialite_locales" ADD CONSTRAINT "contenu_confidentialite_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_confidentialite"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_confidentialite_v_locales" ADD CONSTRAINT "_contenu_confidentialite_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_confidentialite_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_cgv_locales" ADD CONSTRAINT "contenu_cgv_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_cgv"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_cgv_v_locales" ADD CONSTRAINT "_contenu_cgv_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_cgv_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_site_navigation_contacts_locales" ADD CONSTRAINT "contenu_site_navigation_contacts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_site_navigation_contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_site_navigation_locales" ADD CONSTRAINT "contenu_site_navigation_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_site_navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_site_navigation_v_version_contacts_locales" ADD CONSTRAINT "_contenu_site_navigation_v_version_contacts_locales_paren_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_site_navigation_v_version_contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_site_navigation_v_locales" ADD CONSTRAINT "_contenu_site_navigation_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_site_navigation_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_site_interface_boucle_etapes_locales" ADD CONSTRAINT "contenu_site_interface_boucle_etapes_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_site_interface_boucle_etapes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_site_interface_commander_etapes_paiement_locales" ADD CONSTRAINT "contenu_site_interface_commander_etapes_paiement_locales__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_site_interface_commander_etapes_paiement"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_site_interface_commander_etapes_devis_locales" ADD CONSTRAINT "contenu_site_interface_commander_etapes_devis_locales_par_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_site_interface_commander_etapes_devis"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_site_interface_commander_moyens_locales" ADD CONSTRAINT "contenu_site_interface_commander_moyens_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_site_interface_commander_moyens"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_site_interface_locales" ADD CONSTRAINT "contenu_site_interface_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_site_interface"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_site_interface_v_version_boucle_etapes_locales" ADD CONSTRAINT "_contenu_site_interface_v_version_boucle_etapes_locales_p_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_site_interface_v_version_boucle_etapes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_site_interface_v_version_commander_etapes_paiement_locales" ADD CONSTRAINT "_contenu_site_interface_v_version_commander_etapes_paieme_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_site_interface_v_version_commander_etapes_paiement"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_site_interface_v_version_commander_etapes_devis_locales" ADD CONSTRAINT "_contenu_site_interface_v_version_commander_etapes_devis__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_site_interface_v_version_commander_etapes_devis"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_site_interface_v_version_commander_moyens_locales" ADD CONSTRAINT "_contenu_site_interface_v_version_commander_moyens_locale_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_site_interface_v_version_commander_moyens"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD CONSTRAINT "_contenu_site_interface_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_site_interface_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_site_formulaires_pays_locales" ADD CONSTRAINT "contenu_site_formulaires_pays_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_site_formulaires_pays"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_site_formulaires_locales" ADD CONSTRAINT "contenu_site_formulaires_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_site_formulaires"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_site_formulaires_v_version_pays_locales" ADD CONSTRAINT "_contenu_site_formulaires_v_version_pays_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_site_formulaires_v_version_pays"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_site_formulaires_v_locales" ADD CONSTRAINT "_contenu_site_formulaires_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_site_formulaires_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_site_lecture_locales" ADD CONSTRAINT "contenu_site_lecture_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_site_lecture"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_site_lecture_v_locales" ADD CONSTRAINT "_contenu_site_lecture_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_site_lecture_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "recueils_tome_i_presentation_locales" ADD CONSTRAINT "recueils_tome_i_presentation_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."recueils_tome_i_presentation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "recueils_tome_i_parties_locales" ADD CONSTRAINT "recueils_tome_i_parties_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."recueils_tome_i_parties"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "recueils_tome_i_plan_locales" ADD CONSTRAINT "recueils_tome_i_plan_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."recueils_tome_i_plan"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "recueils_tome_ii_presentation_locales" ADD CONSTRAINT "recueils_tome_ii_presentation_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."recueils_tome_ii_presentation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "recueils_tome_ii_parties_locales" ADD CONSTRAINT "recueils_tome_ii_parties_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."recueils_tome_ii_parties"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "recueils_tome_ii_plan_locales" ADD CONSTRAINT "recueils_tome_ii_plan_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."recueils_tome_ii_plan"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "recueils_locales" ADD CONSTRAINT "recueils_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."recueils"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_recueils_v_version_tome_i_presentation_locales" ADD CONSTRAINT "_recueils_v_version_tome_i_presentation_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_recueils_v_version_tome_i_presentation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_recueils_v_version_tome_i_parties_locales" ADD CONSTRAINT "_recueils_v_version_tome_i_parties_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_recueils_v_version_tome_i_parties"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_recueils_v_version_tome_i_plan_locales" ADD CONSTRAINT "_recueils_v_version_tome_i_plan_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_recueils_v_version_tome_i_plan"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_recueils_v_version_tome_ii_presentation_locales" ADD CONSTRAINT "_recueils_v_version_tome_ii_presentation_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_recueils_v_version_tome_ii_presentation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_recueils_v_version_tome_ii_parties_locales" ADD CONSTRAINT "_recueils_v_version_tome_ii_parties_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_recueils_v_version_tome_ii_parties"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_recueils_v_version_tome_ii_plan_locales" ADD CONSTRAINT "_recueils_v_version_tome_ii_plan_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_recueils_v_version_tome_ii_plan"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_recueils_v_locales" ADD CONSTRAINT "_recueils_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_recueils_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "ouvrages_bibliographie_locales_locale_parent_id_unique" ON "ouvrages_bibliographie_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "ouvrages_bibliographie_locales_parent_id_idx" ON "ouvrages_bibliographie_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "ouvrages_locales_locale_parent_id_unique" ON "ouvrages_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "ouvrages_locales_parent_id_idx" ON "ouvrages_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "modules_sessions_points_locales_locale_parent_id_unique" ON "modules_sessions_points_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "modules_sessions_points_locales_parent_id_idx" ON "modules_sessions_points_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "modules_sessions_locales_locale_parent_id_unique" ON "modules_sessions_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "modules_sessions_locales_parent_id_idx" ON "modules_sessions_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "modules_livrables_locales_locale_parent_id_unique" ON "modules_livrables_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "modules_livrables_locales_parent_id_idx" ON "modules_livrables_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "modules_locales_locale_parent_id_unique" ON "modules_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "modules_locales_parent_id_idx" ON "modules_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "ressources_resume_locales_locale_parent_id_unique" ON "ressources_resume_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "ressources_resume_locales_parent_id_idx" ON "ressources_resume_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "ressources_concepts_mobilises_locales_locale_parent_id_uniqu" ON "ressources_concepts_mobilises_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "ressources_concepts_mobilises_locales_parent_id_idx" ON "ressources_concepts_mobilises_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "ressources_locales_locale_parent_id_unique" ON "ressources_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "ressources_locales_parent_id_idx" ON "ressources_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "strates_locales_locale_parent_id_unique" ON "strates_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "strates_locales_parent_id_idx" ON "strates_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "concepts_locales_locale_parent_id_unique" ON "concepts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "concepts_locales_parent_id_idx" ON "concepts_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "autorites_locales_locale_parent_id_unique" ON "autorites_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "autorites_locales_parent_id_idx" ON "autorites_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "textes_lecture_blocks_paragraphe_locales_locale_parent_id_un" ON "textes_lecture_blocks_paragraphe_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "textes_lecture_blocks_paragraphe_locales_parent_id_idx" ON "textes_lecture_blocks_paragraphe_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "textes_lecture_blocks_intertitre_locales_locale_parent_id_un" ON "textes_lecture_blocks_intertitre_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "textes_lecture_blocks_intertitre_locales_parent_id_idx" ON "textes_lecture_blocks_intertitre_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "textes_lecture_blocks_formule_locales_locale_parent_id_uniqu" ON "textes_lecture_blocks_formule_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "textes_lecture_blocks_formule_locales_parent_id_idx" ON "textes_lecture_blocks_formule_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "textes_lecture_blocks_liste_items_locales_locale_parent_id_u" ON "textes_lecture_blocks_liste_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "textes_lecture_blocks_liste_items_locales_parent_id_idx" ON "textes_lecture_blocks_liste_items_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "textes_lecture_blocks_citation_locales_locale_parent_id_uniq" ON "textes_lecture_blocks_citation_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "textes_lecture_blocks_citation_locales_parent_id_idx" ON "textes_lecture_blocks_citation_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "textes_lecture_blocks_note_locales_locale_parent_id_unique" ON "textes_lecture_blocks_note_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "textes_lecture_blocks_note_locales_parent_id_idx" ON "textes_lecture_blocks_note_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "textes_lecture_locales_locale_parent_id_unique" ON "textes_lecture_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "textes_lecture_locales_parent_id_idx" ON "textes_lecture_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "articles_locales_locale_parent_id_unique" ON "articles_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "articles_locales_parent_id_idx" ON "articles_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "medias_locales_locale_parent_id_unique" ON "medias_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "medias_locales_parent_id_idx" ON "medias_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_fronton_locales_locale_parent_id_unique" ON "contenu_fronton_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_fronton_locales_parent_id_idx" ON "contenu_fronton_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_fronton_v_locales_locale_parent_id_unique" ON "_contenu_fronton_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_fronton_v_locales_parent_id_idx" ON "_contenu_fronton_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_accueil_tomes_locales_locale_parent_id_unique" ON "contenu_accueil_tomes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_accueil_tomes_locales_parent_id_idx" ON "contenu_accueil_tomes_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_accueil_locales_locale_parent_id_unique" ON "contenu_accueil_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_accueil_locales_parent_id_idx" ON "contenu_accueil_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_accueil_v_version_tomes_locales_locale_parent_id_un" ON "_contenu_accueil_v_version_tomes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_accueil_v_version_tomes_locales_parent_id_idx" ON "_contenu_accueil_v_version_tomes_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_accueil_v_locales_locale_parent_id_unique" ON "_contenu_accueil_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_accueil_v_locales_parent_id_idx" ON "_contenu_accueil_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_manifeste_locales_locale_parent_id_unique" ON "contenu_manifeste_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_manifeste_locales_parent_id_idx" ON "contenu_manifeste_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_manifeste_v_locales_locale_parent_id_unique" ON "_contenu_manifeste_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_manifeste_v_locales_parent_id_idx" ON "_contenu_manifeste_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_declaration_locales_locale_parent_id_unique" ON "contenu_declaration_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_declaration_locales_parent_id_idx" ON "contenu_declaration_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_declaration_v_locales_locale_parent_id_unique" ON "_contenu_declaration_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_declaration_v_locales_parent_id_idx" ON "_contenu_declaration_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_constitution_articles_methode_locales_locale_parent_" ON "contenu_constitution_articles_methode_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_constitution_articles_methode_locales_parent_id_idx" ON "contenu_constitution_articles_methode_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_constitution_locales_locale_parent_id_unique" ON "contenu_constitution_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_constitution_locales_parent_id_idx" ON "contenu_constitution_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_constitution_v_version_articles_methode_locales_loc" ON "_contenu_constitution_v_version_articles_methode_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_constitution_v_version_articles_methode_locales_idx" ON "_contenu_constitution_v_version_articles_methode_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_constitution_v_locales_locale_parent_id_unique" ON "_contenu_constitution_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_constitution_v_locales_parent_id_idx" ON "_contenu_constitution_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_institution_cartes_niveaux_locales_locale_parent_id_" ON "contenu_institution_cartes_niveaux_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_institution_cartes_niveaux_locales_parent_id_idx" ON "contenu_institution_cartes_niveaux_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_institution_locales_locale_parent_id_unique" ON "contenu_institution_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_institution_locales_parent_id_idx" ON "contenu_institution_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_institution_v_version_cartes_niveaux_locales_locale" ON "_contenu_institution_v_version_cartes_niveaux_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_institution_v_version_cartes_niveaux_locales_pa_idx" ON "_contenu_institution_v_version_cartes_niveaux_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_institution_v_locales_locale_parent_id_unique" ON "_contenu_institution_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_institution_v_locales_parent_id_idx" ON "_contenu_institution_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_note_epistemologique_canon_sept_principes_locales_lo" ON "contenu_note_epistemologique_canon_sept_principes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_note_epistemologique_canon_sept_principes_locale_idx" ON "contenu_note_epistemologique_canon_sept_principes_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_note_epistemologique_locales_locale_parent_id_unique" ON "contenu_note_epistemologique_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_note_epistemologique_locales_parent_id_idx" ON "contenu_note_epistemologique_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_note_epistemologique_v_version_canon_sept_princip_1" ON "_contenu_note_epistemologique_v_version_canon_sept_principes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_note_epistemologique_v_version_canon_sept_princ_idx" ON "_contenu_note_epistemologique_v_version_canon_sept_principes_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_note_epistemologique_v_locales_locale_parent_id_uni" ON "_contenu_note_epistemologique_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_note_epistemologique_v_locales_parent_id_idx" ON "_contenu_note_epistemologique_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_concepts_v16_plans_paragraphes_locales_locale_parent" ON "contenu_concepts_v16_plans_paragraphes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_concepts_v16_plans_paragraphes_locales_parent_id_idx" ON "contenu_concepts_v16_plans_paragraphes_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_concepts_v16_plans_locales_locale_parent_id_unique" ON "contenu_concepts_v16_plans_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_concepts_v16_plans_locales_parent_id_idx" ON "contenu_concepts_v16_plans_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_concepts_v16_socle_paragraphes_locales_locale_parent" ON "contenu_concepts_v16_socle_paragraphes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_concepts_v16_socle_paragraphes_locales_parent_id_idx" ON "contenu_concepts_v16_socle_paragraphes_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_concepts_v16_socle_locales_locale_parent_id_unique" ON "contenu_concepts_v16_socle_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_concepts_v16_socle_locales_parent_id_idx" ON "contenu_concepts_v16_socle_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_concepts_v16_mesure_paragraphes_locales_locale_paren" ON "contenu_concepts_v16_mesure_paragraphes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_concepts_v16_mesure_paragraphes_locales_parent_i_idx" ON "contenu_concepts_v16_mesure_paragraphes_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_concepts_v16_mesure_locales_locale_parent_id_unique" ON "contenu_concepts_v16_mesure_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_concepts_v16_mesure_locales_parent_id_idx" ON "contenu_concepts_v16_mesure_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_concepts_v16_juridique_paragraphes_locales_locale_pa" ON "contenu_concepts_v16_juridique_paragraphes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_concepts_v16_juridique_paragraphes_locales_paren_idx" ON "contenu_concepts_v16_juridique_paragraphes_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_concepts_v16_juridique_locales_locale_parent_id_uniq" ON "contenu_concepts_v16_juridique_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_concepts_v16_juridique_locales_parent_id_idx" ON "contenu_concepts_v16_juridique_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_concepts_v16_operateurs_locales_locale_parent_id_uni" ON "contenu_concepts_v16_operateurs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_concepts_v16_operateurs_locales_parent_id_idx" ON "contenu_concepts_v16_operateurs_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_concepts_locales_locale_parent_id_unique" ON "contenu_concepts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_concepts_locales_parent_id_idx" ON "contenu_concepts_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_concepts_v_version_v16_plans_paragraphes_locales_lo" ON "_contenu_concepts_v_version_v16_plans_paragraphes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_concepts_v_version_v16_plans_paragraphes_locale_idx" ON "_contenu_concepts_v_version_v16_plans_paragraphes_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_concepts_v_version_v16_plans_locales_locale_parent_" ON "_contenu_concepts_v_version_v16_plans_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_concepts_v_version_v16_plans_locales_parent_id_idx" ON "_contenu_concepts_v_version_v16_plans_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_concepts_v_version_v16_socle_paragraphes_locales_lo" ON "_contenu_concepts_v_version_v16_socle_paragraphes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_concepts_v_version_v16_socle_paragraphes_locale_idx" ON "_contenu_concepts_v_version_v16_socle_paragraphes_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_concepts_v_version_v16_socle_locales_locale_parent_" ON "_contenu_concepts_v_version_v16_socle_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_concepts_v_version_v16_socle_locales_parent_id_idx" ON "_contenu_concepts_v_version_v16_socle_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_concepts_v_version_v16_mesure_paragraphes_locales_l" ON "_contenu_concepts_v_version_v16_mesure_paragraphes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_concepts_v_version_v16_mesure_paragraphes_local_idx" ON "_contenu_concepts_v_version_v16_mesure_paragraphes_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_concepts_v_version_v16_mesure_locales_locale_parent" ON "_contenu_concepts_v_version_v16_mesure_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_concepts_v_version_v16_mesure_locales_parent_id_idx" ON "_contenu_concepts_v_version_v16_mesure_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_concepts_v_version_v16_juridique_paragraphes_locale" ON "_contenu_concepts_v_version_v16_juridique_paragraphes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_concepts_v_version_v16_juridique_paragraphes_lo_idx" ON "_contenu_concepts_v_version_v16_juridique_paragraphes_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_concepts_v_version_v16_juridique_locales_locale_par" ON "_contenu_concepts_v_version_v16_juridique_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_concepts_v_version_v16_juridique_locales_parent_idx" ON "_contenu_concepts_v_version_v16_juridique_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_concepts_v_version_v16_operateurs_locales_locale_pa" ON "_contenu_concepts_v_version_v16_operateurs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_concepts_v_version_v16_operateurs_locales_paren_idx" ON "_contenu_concepts_v_version_v16_operateurs_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_concepts_v_locales_locale_parent_id_unique" ON "_contenu_concepts_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_concepts_v_locales_parent_id_idx" ON "_contenu_concepts_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_ouvrage_locales_locale_parent_id_unique" ON "contenu_ouvrage_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_ouvrage_locales_parent_id_idx" ON "contenu_ouvrage_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_ouvrage_v_locales_locale_parent_id_unique" ON "_contenu_ouvrage_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_ouvrage_v_locales_parent_id_idx" ON "_contenu_ouvrage_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_librairie_locales_locale_parent_id_unique" ON "contenu_librairie_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_librairie_locales_parent_id_idx" ON "contenu_librairie_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_librairie_v_locales_locale_parent_id_unique" ON "_contenu_librairie_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_librairie_v_locales_parent_id_idx" ON "_contenu_librairie_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_blog_locales_locale_parent_id_unique" ON "contenu_blog_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_blog_locales_parent_id_idx" ON "contenu_blog_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_blog_v_locales_locale_parent_id_unique" ON "_contenu_blog_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_blog_v_locales_parent_id_idx" ON "_contenu_blog_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_laboratoire_v16_requetes_paragraphes_locales_locale_" ON "contenu_laboratoire_v16_requetes_paragraphes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_laboratoire_v16_requetes_paragraphes_locales_par_idx" ON "contenu_laboratoire_v16_requetes_paragraphes_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_laboratoire_v16_requetes_locales_locale_parent_id_un" ON "contenu_laboratoire_v16_requetes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_laboratoire_v16_requetes_locales_parent_id_idx" ON "contenu_laboratoire_v16_requetes_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_laboratoire_v16_fondements_paragraphes_locales_local" ON "contenu_laboratoire_v16_fondements_paragraphes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_laboratoire_v16_fondements_paragraphes_locales_p_idx" ON "contenu_laboratoire_v16_fondements_paragraphes_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_laboratoire_v16_fondements_locales_locale_parent_id_" ON "contenu_laboratoire_v16_fondements_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_laboratoire_v16_fondements_locales_parent_id_idx" ON "contenu_laboratoire_v16_fondements_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_laboratoire_v16_notions_locales_locale_parent_id_uni" ON "contenu_laboratoire_v16_notions_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_laboratoire_v16_notions_locales_parent_id_idx" ON "contenu_laboratoire_v16_notions_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_laboratoire_v16_operateurs_paragraphes_locales_local" ON "contenu_laboratoire_v16_operateurs_paragraphes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_laboratoire_v16_operateurs_paragraphes_locales_p_idx" ON "contenu_laboratoire_v16_operateurs_paragraphes_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_laboratoire_v16_operateurs_locales_locale_parent_id_" ON "contenu_laboratoire_v16_operateurs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_laboratoire_v16_operateurs_locales_parent_id_idx" ON "contenu_laboratoire_v16_operateurs_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_laboratoire_locales_locale_parent_id_unique" ON "contenu_laboratoire_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_laboratoire_locales_parent_id_idx" ON "contenu_laboratoire_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_laboratoire_v_version_v16_requetes_paragraphes_loca" ON "_contenu_laboratoire_v_version_v16_requetes_paragraphes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_requetes_paragraphes__idx" ON "_contenu_laboratoire_v_version_v16_requetes_paragraphes_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_laboratoire_v_version_v16_requetes_locales_locale_p" ON "_contenu_laboratoire_v_version_v16_requetes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_requetes_locales_pare_idx" ON "_contenu_laboratoire_v_version_v16_requetes_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_laboratoire_v_version_v16_fondements_paragraphes_lo" ON "_contenu_laboratoire_v_version_v16_fondements_paragraphes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_fondements_paragraphe_idx" ON "_contenu_laboratoire_v_version_v16_fondements_paragraphes_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_laboratoire_v_version_v16_fondements_locales_locale" ON "_contenu_laboratoire_v_version_v16_fondements_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_fondements_locales_pa_idx" ON "_contenu_laboratoire_v_version_v16_fondements_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_laboratoire_v_version_v16_notions_locales_locale_pa" ON "_contenu_laboratoire_v_version_v16_notions_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_notions_locales_paren_idx" ON "_contenu_laboratoire_v_version_v16_notions_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_laboratoire_v_version_v16_operateurs_paragraphes_lo" ON "_contenu_laboratoire_v_version_v16_operateurs_paragraphes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_operateurs_paragraphe_idx" ON "_contenu_laboratoire_v_version_v16_operateurs_paragraphes_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_laboratoire_v_version_v16_operateurs_locales_locale" ON "_contenu_laboratoire_v_version_v16_operateurs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_laboratoire_v_version_v16_operateurs_locales_pa_idx" ON "_contenu_laboratoire_v_version_v16_operateurs_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_laboratoire_v_locales_locale_parent_id_unique" ON "_contenu_laboratoire_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_laboratoire_v_locales_parent_id_idx" ON "_contenu_laboratoire_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_transmission_v16_supports_paragraphes_locales_locale" ON "contenu_transmission_v16_supports_paragraphes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_transmission_v16_supports_paragraphes_locales_pa_idx" ON "contenu_transmission_v16_supports_paragraphes_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_transmission_v16_supports_locales_locale_parent_id_u" ON "contenu_transmission_v16_supports_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_transmission_v16_supports_locales_parent_id_idx" ON "contenu_transmission_v16_supports_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_transmission_v16_atlas_paragraphes_locales_locale_pa" ON "contenu_transmission_v16_atlas_paragraphes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_transmission_v16_atlas_paragraphes_locales_paren_idx" ON "contenu_transmission_v16_atlas_paragraphes_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_transmission_v16_atlas_locales_locale_parent_id_uniq" ON "contenu_transmission_v16_atlas_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_transmission_v16_atlas_locales_parent_id_idx" ON "contenu_transmission_v16_atlas_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_transmission_v16_bibliotheques_paragraphes_locales_l" ON "contenu_transmission_v16_bibliotheques_paragraphes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_transmission_v16_bibliotheques_paragraphes_local_idx" ON "contenu_transmission_v16_bibliotheques_paragraphes_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_transmission_v16_bibliotheques_locales_locale_parent" ON "contenu_transmission_v16_bibliotheques_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_transmission_v16_bibliotheques_locales_parent_id_idx" ON "contenu_transmission_v16_bibliotheques_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_transmission_locales_locale_parent_id_unique" ON "contenu_transmission_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_transmission_locales_parent_id_idx" ON "contenu_transmission_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_transmission_v_version_v16_supports_paragraphes_loc" ON "_contenu_transmission_v_version_v16_supports_paragraphes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_transmission_v_version_v16_supports_paragraphes_idx" ON "_contenu_transmission_v_version_v16_supports_paragraphes_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_transmission_v_version_v16_supports_locales_locale_" ON "_contenu_transmission_v_version_v16_supports_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_transmission_v_version_v16_supports_locales_par_idx" ON "_contenu_transmission_v_version_v16_supports_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_transmission_v_version_v16_atlas_paragraphes_locale" ON "_contenu_transmission_v_version_v16_atlas_paragraphes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_transmission_v_version_v16_atlas_paragraphes_lo_idx" ON "_contenu_transmission_v_version_v16_atlas_paragraphes_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_transmission_v_version_v16_atlas_locales_locale_par" ON "_contenu_transmission_v_version_v16_atlas_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_transmission_v_version_v16_atlas_locales_parent_idx" ON "_contenu_transmission_v_version_v16_atlas_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_transmission_v_version_v16_bibliotheques_paragraphe" ON "_contenu_transmission_v_version_v16_bibliotheques_paragraphes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_transmission_v_version_v16_bibliotheques_paragr_idx" ON "_contenu_transmission_v_version_v16_bibliotheques_paragraphes_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_transmission_v_version_v16_bibliotheques_locales_lo" ON "_contenu_transmission_v_version_v16_bibliotheques_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_transmission_v_version_v16_bibliotheques_locale_idx" ON "_contenu_transmission_v_version_v16_bibliotheques_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_transmission_v_locales_locale_parent_id_unique" ON "_contenu_transmission_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_transmission_v_locales_parent_id_idx" ON "_contenu_transmission_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_utilisateurs_locales_locale_parent_id_unique" ON "contenu_utilisateurs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_utilisateurs_locales_parent_id_idx" ON "contenu_utilisateurs_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_utilisateurs_v_locales_locale_parent_id_unique" ON "_contenu_utilisateurs_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_utilisateurs_v_locales_parent_id_idx" ON "_contenu_utilisateurs_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_mentions_legales_locales_locale_parent_id_unique" ON "contenu_mentions_legales_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_mentions_legales_locales_parent_id_idx" ON "contenu_mentions_legales_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_mentions_legales_v_locales_locale_parent_id_unique" ON "_contenu_mentions_legales_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_mentions_legales_v_locales_parent_id_idx" ON "_contenu_mentions_legales_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_confidentialite_locales_locale_parent_id_unique" ON "contenu_confidentialite_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_confidentialite_locales_parent_id_idx" ON "contenu_confidentialite_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_confidentialite_v_locales_locale_parent_id_unique" ON "_contenu_confidentialite_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_confidentialite_v_locales_parent_id_idx" ON "_contenu_confidentialite_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_cgv_locales_locale_parent_id_unique" ON "contenu_cgv_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_cgv_locales_parent_id_idx" ON "contenu_cgv_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_cgv_v_locales_locale_parent_id_unique" ON "_contenu_cgv_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_cgv_v_locales_parent_id_idx" ON "_contenu_cgv_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_site_navigation_contacts_locales_locale_parent_id_un" ON "contenu_site_navigation_contacts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_site_navigation_contacts_locales_parent_id_idx" ON "contenu_site_navigation_contacts_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_site_navigation_locales_locale_parent_id_unique" ON "contenu_site_navigation_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_site_navigation_locales_parent_id_idx" ON "contenu_site_navigation_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_site_navigation_v_version_contacts_locales_locale_p" ON "_contenu_site_navigation_v_version_contacts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_site_navigation_v_version_contacts_locales_pare_idx" ON "_contenu_site_navigation_v_version_contacts_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_site_navigation_v_locales_locale_parent_id_unique" ON "_contenu_site_navigation_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_site_navigation_v_locales_parent_id_idx" ON "_contenu_site_navigation_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_site_interface_boucle_etapes_locales_locale_parent_i" ON "contenu_site_interface_boucle_etapes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_site_interface_boucle_etapes_locales_parent_id_idx" ON "contenu_site_interface_boucle_etapes_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_site_interface_commander_etapes_paiement_locales_loc" ON "contenu_site_interface_commander_etapes_paiement_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_site_interface_commander_etapes_paiement_locales_idx" ON "contenu_site_interface_commander_etapes_paiement_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_site_interface_commander_etapes_devis_locales_locale" ON "contenu_site_interface_commander_etapes_devis_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_site_interface_commander_etapes_devis_locales_pa_idx" ON "contenu_site_interface_commander_etapes_devis_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_site_interface_commander_moyens_locales_locale_paren" ON "contenu_site_interface_commander_moyens_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_site_interface_commander_moyens_locales_parent_i_idx" ON "contenu_site_interface_commander_moyens_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_site_interface_locales_locale_parent_id_unique" ON "contenu_site_interface_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_site_interface_locales_parent_id_idx" ON "contenu_site_interface_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_site_interface_v_version_boucle_etapes_locales_loca" ON "_contenu_site_interface_v_version_boucle_etapes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_site_interface_v_version_boucle_etapes_locales__idx" ON "_contenu_site_interface_v_version_boucle_etapes_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_site_interface_v_version_commander_etapes_paiement_" ON "_contenu_site_interface_v_version_commander_etapes_paiement_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_site_interface_v_version_commander_etapes_paiem_idx" ON "_contenu_site_interface_v_version_commander_etapes_paiement_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_site_interface_v_version_commander_etapes_devis_loc" ON "_contenu_site_interface_v_version_commander_etapes_devis_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_site_interface_v_version_commander_etapes_devis_idx" ON "_contenu_site_interface_v_version_commander_etapes_devis_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_site_interface_v_version_commander_moyens_locales_l" ON "_contenu_site_interface_v_version_commander_moyens_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_site_interface_v_version_commander_moyens_local_idx" ON "_contenu_site_interface_v_version_commander_moyens_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_site_interface_v_locales_locale_parent_id_unique" ON "_contenu_site_interface_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_site_interface_v_locales_parent_id_idx" ON "_contenu_site_interface_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_site_formulaires_pays_locales_locale_parent_id_uniqu" ON "contenu_site_formulaires_pays_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_site_formulaires_pays_locales_parent_id_idx" ON "contenu_site_formulaires_pays_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_site_formulaires_locales_locale_parent_id_unique" ON "contenu_site_formulaires_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_site_formulaires_locales_parent_id_idx" ON "contenu_site_formulaires_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_site_formulaires_v_version_pays_locales_locale_pare" ON "_contenu_site_formulaires_v_version_pays_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_site_formulaires_v_version_pays_locales_parent__idx" ON "_contenu_site_formulaires_v_version_pays_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_site_formulaires_v_locales_locale_parent_id_unique" ON "_contenu_site_formulaires_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_site_formulaires_v_locales_parent_id_idx" ON "_contenu_site_formulaires_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_site_lecture_locales_locale_parent_id_unique" ON "contenu_site_lecture_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_site_lecture_locales_parent_id_idx" ON "contenu_site_lecture_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contenu_site_lecture_v_locales_locale_parent_id_unique" ON "_contenu_site_lecture_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_site_lecture_v_locales_parent_id_idx" ON "_contenu_site_lecture_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "recueils_tome_i_presentation_locales_locale_parent_id_unique" ON "recueils_tome_i_presentation_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "recueils_tome_i_presentation_locales_parent_id_idx" ON "recueils_tome_i_presentation_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "recueils_tome_i_parties_locales_locale_parent_id_unique" ON "recueils_tome_i_parties_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "recueils_tome_i_parties_locales_parent_id_idx" ON "recueils_tome_i_parties_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "recueils_tome_i_plan_locales_locale_parent_id_unique" ON "recueils_tome_i_plan_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "recueils_tome_i_plan_locales_parent_id_idx" ON "recueils_tome_i_plan_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "recueils_tome_ii_presentation_locales_locale_parent_id_uniqu" ON "recueils_tome_ii_presentation_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "recueils_tome_ii_presentation_locales_parent_id_idx" ON "recueils_tome_ii_presentation_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "recueils_tome_ii_parties_locales_locale_parent_id_unique" ON "recueils_tome_ii_parties_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "recueils_tome_ii_parties_locales_parent_id_idx" ON "recueils_tome_ii_parties_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "recueils_tome_ii_plan_locales_locale_parent_id_unique" ON "recueils_tome_ii_plan_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "recueils_tome_ii_plan_locales_parent_id_idx" ON "recueils_tome_ii_plan_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "recueils_locales_locale_parent_id_unique" ON "recueils_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "recueils_locales_parent_id_idx" ON "recueils_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_recueils_v_version_tome_i_presentation_locales_locale_paren" ON "_recueils_v_version_tome_i_presentation_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_recueils_v_version_tome_i_presentation_locales_parent_i_idx" ON "_recueils_v_version_tome_i_presentation_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_recueils_v_version_tome_i_parties_locales_locale_parent_id_" ON "_recueils_v_version_tome_i_parties_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_recueils_v_version_tome_i_parties_locales_parent_id_idx" ON "_recueils_v_version_tome_i_parties_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_recueils_v_version_tome_i_plan_locales_locale_parent_id_uni" ON "_recueils_v_version_tome_i_plan_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_recueils_v_version_tome_i_plan_locales_parent_id_idx" ON "_recueils_v_version_tome_i_plan_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_recueils_v_version_tome_ii_presentation_locales_locale_pare" ON "_recueils_v_version_tome_ii_presentation_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_recueils_v_version_tome_ii_presentation_locales_parent__idx" ON "_recueils_v_version_tome_ii_presentation_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_recueils_v_version_tome_ii_parties_locales_locale_parent_id" ON "_recueils_v_version_tome_ii_parties_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_recueils_v_version_tome_ii_parties_locales_parent_id_idx" ON "_recueils_v_version_tome_ii_parties_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_recueils_v_version_tome_ii_plan_locales_locale_parent_id_un" ON "_recueils_v_version_tome_ii_plan_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_recueils_v_version_tome_ii_plan_locales_parent_id_idx" ON "_recueils_v_version_tome_ii_plan_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_recueils_v_locales_locale_parent_id_unique" ON "_recueils_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_recueils_v_locales_parent_id_idx" ON "_recueils_v_locales" USING btree ("_parent_id");
  -- Recopie des textes existants dans la langue de référence (fr) AVANT la
  -- suppression des colonnes d'origine : pour chaque table « <parent>_locales »,
  -- les colonnes présentes aussi dans <parent> sont copiées avec _locale = 'fr'.
  DO $$
  DECLARE
    t record;
    parent text;
    cols text;
  BEGIN
    FOR t IN
      SELECT table_name FROM information_schema.tables
      WHERE table_schema = 'public' AND table_name LIKE '%!_locales' ESCAPE '!'
    LOOP
      parent := left(t.table_name, length(t.table_name) - 8);
      SELECT string_agg(quote_ident(c.column_name), ', ' ORDER BY c.ordinal_position) INTO cols
      FROM information_schema.columns c
      WHERE c.table_schema = 'public' AND c.table_name = t.table_name
        AND c.column_name NOT IN ('id', '_locale', '_parent_id')
        AND EXISTS (
          SELECT 1 FROM information_schema.columns p
          WHERE p.table_schema = 'public' AND p.table_name = parent AND p.column_name = c.column_name
        );
      IF cols IS NOT NULL THEN
        EXECUTE format(
          'INSERT INTO %I (%s, "_locale", "_parent_id") SELECT %s, %L, "id" FROM %I ON CONFLICT DO NOTHING',
          t.table_name, cols, cols, 'fr', parent
        );
      END IF;
    END LOOP;
  END $$;

  ALTER TABLE "ouvrages_bibliographie" DROP COLUMN "libelle";
  ALTER TABLE "ouvrages_bibliographie" DROP COLUMN "valeur";
  ALTER TABLE "ouvrages" DROP COLUMN "titre_complet";
  ALTER TABLE "ouvrages" DROP COLUMN "sous_titre";
  ALTER TABLE "ouvrages" DROP COLUMN "auteur";
  ALTER TABLE "ouvrages" DROP COLUMN "numerique_note_interne";
  ALTER TABLE "ouvrages" DROP COLUMN "imprime_delai_production";
  ALTER TABLE "ouvrages" DROP COLUMN "conditions_numerique";
  ALTER TABLE "ouvrages" DROP COLUMN "conditions_imprime";
  ALTER TABLE "ouvrages" DROP COLUMN "conditions_livraison";
  ALTER TABLE "modules_sessions_points" DROP COLUMN "texte";
  ALTER TABLE "modules_sessions" DROP COLUMN "titre";
  ALTER TABLE "modules_livrables" DROP COLUMN "texte";
  ALTER TABLE "modules" DROP COLUMN "titre";
  ALTER TABLE "modules" DROP COLUMN "public_cible";
  ALTER TABLE "modules" DROP COLUMN "duree";
  ALTER TABLE "modules" DROP COLUMN "prerequis";
  ALTER TABLE "modules" DROP COLUMN "tarif_devis";
  ALTER TABLE "modules" DROP COLUMN "cta_label";
  ALTER TABLE "ressources_resume" DROP COLUMN "texte";
  ALTER TABLE "ressources_concepts_mobilises" DROP COLUMN "texte";
  ALTER TABLE "ressources" DROP COLUMN "reference";
  ALTER TABLE "ressources" DROP COLUMN "titre";
  ALTER TABLE "ressources" DROP COLUMN "classification";
  ALTER TABLE "ressources" DROP COLUMN "volume";
  ALTER TABLE "ressources" DROP COLUMN "statut";
  ALTER TABLE "ressources" DROP COLUMN "soumission";
  ALTER TABLE "ressources" DROP COLUMN "resume_label";
  ALTER TABLE "strates" DROP COLUMN "titre";
  ALTER TABLE "strates" DROP COLUMN "sous_titre";
  ALTER TABLE "concepts" DROP COLUMN "titre";
  ALTER TABLE "concepts" DROP COLUMN "definition";
  ALTER TABLE "concepts" DROP COLUMN "portee";
  ALTER TABLE "autorites" DROP COLUMN "nom";
  ALTER TABLE "autorites" DROP COLUMN "pays";
  ALTER TABLE "autorites" DROP COLUMN "apport";
  ALTER TABLE "textes_lecture_blocks_paragraphe" DROP COLUMN "texte";
  ALTER TABLE "textes_lecture_blocks_intertitre" DROP COLUMN "texte";
  ALTER TABLE "textes_lecture_blocks_formule" DROP COLUMN "texte";
  ALTER TABLE "textes_lecture_blocks_liste_items" DROP COLUMN "texte";
  ALTER TABLE "textes_lecture_blocks_citation" DROP COLUMN "texte";
  ALTER TABLE "textes_lecture_blocks_citation" DROP COLUMN "source";
  ALTER TABLE "textes_lecture_blocks_note" DROP COLUMN "texte";
  ALTER TABLE "textes_lecture" DROP COLUMN "titre";
  ALTER TABLE "textes_lecture" DROP COLUMN "sous_titre";
  ALTER TABLE "textes_lecture" DROP COLUMN "etiquette";
  ALTER TABLE "textes_lecture" DROP COLUMN "extrait";
  ALTER TABLE "textes_lecture" DROP COLUMN "exergue";
  ALTER TABLE "textes_lecture" DROP COLUMN "exergue_source";
  ALTER TABLE "articles" DROP COLUMN "titre";
  ALTER TABLE "articles" DROP COLUMN "chapo";
  ALTER TABLE "articles" DROP COLUMN "corps";
  ALTER TABLE "articles" DROP COLUMN "auteur";
  ALTER TABLE "medias" DROP COLUMN "alt";
  ALTER TABLE "contenu_fronton" DROP COLUMN "seo_titre";
  ALTER TABLE "contenu_fronton" DROP COLUMN "seo_description";
  ALTER TABLE "contenu_fronton" DROP COLUMN "titre";
  ALTER TABLE "contenu_fronton" DROP COLUMN "dedicace_1";
  ALTER TABLE "contenu_fronton" DROP COLUMN "dedicace_2";
  ALTER TABLE "contenu_fronton" DROP COLUMN "dedicace_3";
  ALTER TABLE "contenu_fronton" DROP COLUMN "embleme_alt";
  ALTER TABLE "contenu_fronton" DROP COLUMN "pyramide_alt";
  ALTER TABLE "contenu_fronton" DROP COLUMN "thebes_titre";
  ALTER TABLE "contenu_fronton" DROP COLUMN "thebes_aria";
  ALTER TABLE "contenu_fronton" DROP COLUMN "balance_alt";
  ALTER TABLE "contenu_fronton" DROP COLUMN "blog_surtitre";
  ALTER TABLE "contenu_fronton" DROP COLUMN "blog_titre";
  ALTER TABLE "contenu_fronton" DROP COLUMN "blog_lire";
  ALTER TABLE "contenu_fronton" DROP COLUMN "blog_tous";
  ALTER TABLE "_contenu_fronton_v" DROP COLUMN "version_seo_titre";
  ALTER TABLE "_contenu_fronton_v" DROP COLUMN "version_seo_description";
  ALTER TABLE "_contenu_fronton_v" DROP COLUMN "version_titre";
  ALTER TABLE "_contenu_fronton_v" DROP COLUMN "version_dedicace_1";
  ALTER TABLE "_contenu_fronton_v" DROP COLUMN "version_dedicace_2";
  ALTER TABLE "_contenu_fronton_v" DROP COLUMN "version_dedicace_3";
  ALTER TABLE "_contenu_fronton_v" DROP COLUMN "version_embleme_alt";
  ALTER TABLE "_contenu_fronton_v" DROP COLUMN "version_pyramide_alt";
  ALTER TABLE "_contenu_fronton_v" DROP COLUMN "version_thebes_titre";
  ALTER TABLE "_contenu_fronton_v" DROP COLUMN "version_thebes_aria";
  ALTER TABLE "_contenu_fronton_v" DROP COLUMN "version_balance_alt";
  ALTER TABLE "_contenu_fronton_v" DROP COLUMN "version_blog_surtitre";
  ALTER TABLE "_contenu_fronton_v" DROP COLUMN "version_blog_titre";
  ALTER TABLE "_contenu_fronton_v" DROP COLUMN "version_blog_lire";
  ALTER TABLE "_contenu_fronton_v" DROP COLUMN "version_blog_tous";
  ALTER TABLE "contenu_accueil_tomes" DROP COLUMN "etiquette";
  ALTER TABLE "contenu_accueil_tomes" DROP COLUMN "designation";
  ALTER TABLE "contenu_accueil_tomes" DROP COLUMN "titre";
  ALTER TABLE "contenu_accueil_tomes" DROP COLUMN "texte";
  ALTER TABLE "contenu_accueil_tomes" DROP COLUMN "signature";
  ALTER TABLE "contenu_accueil_tomes" DROP COLUMN "bouton";
  ALTER TABLE "contenu_accueil_tomes" DROP COLUMN "lien";
  ALTER TABLE "contenu_accueil" DROP COLUMN "seo_titre";
  ALTER TABLE "contenu_accueil" DROP COLUMN "seo_description";
  ALTER TABLE "contenu_accueil" DROP COLUMN "entree_eyebrow";
  ALTER TABLE "contenu_accueil" DROP COLUMN "entree_diptyque";
  ALTER TABLE "contenu_accueil" DROP COLUMN "entree_bouton_tome_i";
  ALTER TABLE "contenu_accueil" DROP COLUMN "entree_bouton_tome_ii";
  ALTER TABLE "contenu_accueil" DROP COLUMN "entree_bouton_architecture";
  ALTER TABLE "contenu_accueil" DROP COLUMN "entree_signature_auteur";
  ALTER TABLE "contenu_accueil" DROP COLUMN "entree_signature_lieu";
  ALTER TABLE "contenu_accueil" DROP COLUMN "introduction_lead";
  ALTER TABLE "contenu_accueil" DROP COLUMN "diagnostic_tag";
  ALTER TABLE "contenu_accueil" DROP COLUMN "diagnostic_titre";
  ALTER TABLE "contenu_accueil" DROP COLUMN "diagnostic_corps";
  ALTER TABLE "contenu_accueil" DROP COLUMN "ellipse_titre";
  ALTER TABLE "contenu_accueil" DROP COLUMN "ellipse_texte";
  ALTER TABLE "contenu_accueil" DROP COLUMN "ellipse_equation";
  ALTER TABLE "contenu_accueil" DROP COLUMN "ellipse_suite";
  ALTER TABLE "contenu_accueil" DROP COLUMN "rupture_titre";
  ALTER TABLE "contenu_accueil" DROP COLUMN "rupture_corps";
  ALTER TABLE "contenu_accueil" DROP COLUMN "socle_tag";
  ALTER TABLE "contenu_accueil" DROP COLUMN "socle_titre";
  ALTER TABLE "contenu_accueil" DROP COLUMN "socle_corps";
  ALTER TABLE "contenu_accueil" DROP COLUMN "socle_bouton";
  ALTER TABLE "contenu_accueil" DROP COLUMN "science_tag";
  ALTER TABLE "contenu_accueil" DROP COLUMN "science_titre";
  ALTER TABLE "contenu_accueil" DROP COLUMN "science_corps";
  ALTER TABLE "contenu_accueil" DROP COLUMN "science_equation_1";
  ALTER TABLE "contenu_accueil" DROP COLUMN "science_mesure";
  ALTER TABLE "contenu_accueil" DROP COLUMN "science_equation_2";
  ALTER TABLE "contenu_accueil" DROP COLUMN "science_bouton";
  ALTER TABLE "contenu_accueil" DROP COLUMN "diptyque_fondateur_titre";
  ALTER TABLE "contenu_accueil" DROP COLUMN "transmission_titre";
  ALTER TABLE "contenu_accueil" DROP COLUMN "transmission_corps";
  ALTER TABLE "contenu_accueil" DROP COLUMN "transmission_bouton";
  ALTER TABLE "contenu_accueil" DROP COLUMN "rencontre_tag";
  ALTER TABLE "contenu_accueil" DROP COLUMN "rencontre_titre";
  ALTER TABLE "contenu_accueil" DROP COLUMN "rencontre_texte";
  ALTER TABLE "contenu_accueil" DROP COLUMN "livre_titre";
  ALTER TABLE "contenu_accueil" DROP COLUMN "livre_corps";
  ALTER TABLE "contenu_accueil" DROP COLUMN "brazzaville_titre";
  ALTER TABLE "contenu_accueil" DROP COLUMN "brazzaville_corps";
  ALTER TABLE "_contenu_accueil_v_version_tomes" DROP COLUMN "etiquette";
  ALTER TABLE "_contenu_accueil_v_version_tomes" DROP COLUMN "designation";
  ALTER TABLE "_contenu_accueil_v_version_tomes" DROP COLUMN "titre";
  ALTER TABLE "_contenu_accueil_v_version_tomes" DROP COLUMN "texte";
  ALTER TABLE "_contenu_accueil_v_version_tomes" DROP COLUMN "signature";
  ALTER TABLE "_contenu_accueil_v_version_tomes" DROP COLUMN "bouton";
  ALTER TABLE "_contenu_accueil_v_version_tomes" DROP COLUMN "lien";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_seo_titre";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_seo_description";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_entree_eyebrow";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_entree_diptyque";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_entree_bouton_tome_i";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_entree_bouton_tome_ii";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_entree_bouton_architecture";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_entree_signature_auteur";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_entree_signature_lieu";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_introduction_lead";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_diagnostic_tag";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_diagnostic_titre";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_diagnostic_corps";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_ellipse_titre";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_ellipse_texte";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_ellipse_equation";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_ellipse_suite";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_rupture_titre";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_rupture_corps";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_socle_tag";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_socle_titre";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_socle_corps";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_socle_bouton";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_science_tag";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_science_titre";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_science_corps";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_science_equation_1";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_science_mesure";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_science_equation_2";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_science_bouton";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_diptyque_fondateur_titre";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_transmission_titre";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_transmission_corps";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_transmission_bouton";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_rencontre_tag";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_rencontre_titre";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_rencontre_texte";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_livre_titre";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_livre_corps";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_brazzaville_titre";
  ALTER TABLE "_contenu_accueil_v" DROP COLUMN "version_brazzaville_corps";
  ALTER TABLE "contenu_manifeste" DROP COLUMN "seo_titre";
  ALTER TABLE "contenu_manifeste" DROP COLUMN "seo_description";
  ALTER TABLE "contenu_manifeste" DROP COLUMN "entete_surtitre";
  ALTER TABLE "contenu_manifeste" DROP COLUMN "entete_titre";
  ALTER TABLE "contenu_manifeste" DROP COLUMN "entete_chapo";
  ALTER TABLE "contenu_manifeste" DROP COLUMN "introduction";
  ALTER TABLE "contenu_manifeste" DROP COLUMN "declin_titre";
  ALTER TABLE "contenu_manifeste" DROP COLUMN "declin_corps";
  ALTER TABLE "contenu_manifeste" DROP COLUMN "formalisation_titre";
  ALTER TABLE "contenu_manifeste" DROP COLUMN "formalisation_intro";
  ALTER TABLE "contenu_manifeste" DROP COLUMN "formalisation_formule";
  ALTER TABLE "contenu_manifeste" DROP COLUMN "formalisation_suite";
  ALTER TABLE "contenu_manifeste" DROP COLUMN "ellipse_titre";
  ALTER TABLE "contenu_manifeste" DROP COLUMN "ellipse_corps";
  ALTER TABLE "contenu_manifeste" DROP COLUMN "brazzaville_titre";
  ALTER TABLE "contenu_manifeste" DROP COLUMN "brazzaville_corps";
  ALTER TABLE "contenu_manifeste" DROP COLUMN "maat_titre";
  ALTER TABLE "contenu_manifeste" DROP COLUMN "maat_corps";
  ALTER TABLE "contenu_manifeste" DROP COLUMN "metamoderne_titre";
  ALTER TABLE "contenu_manifeste" DROP COLUMN "metamoderne_intro";
  ALTER TABLE "contenu_manifeste" DROP COLUMN "metamoderne_formule";
  ALTER TABLE "contenu_manifeste" DROP COLUMN "metamoderne_suite";
  ALTER TABLE "contenu_manifeste" DROP COLUMN "proactivite_titre";
  ALTER TABLE "contenu_manifeste" DROP COLUMN "proactivite_corps";
  ALTER TABLE "contenu_manifeste" DROP COLUMN "examen_titre";
  ALTER TABLE "contenu_manifeste" DROP COLUMN "examen_corps";
  ALTER TABLE "contenu_manifeste" DROP COLUMN "universel_titre";
  ALTER TABLE "contenu_manifeste" DROP COLUMN "universel_corps";
  ALTER TABLE "_contenu_manifeste_v" DROP COLUMN "version_seo_titre";
  ALTER TABLE "_contenu_manifeste_v" DROP COLUMN "version_seo_description";
  ALTER TABLE "_contenu_manifeste_v" DROP COLUMN "version_entete_surtitre";
  ALTER TABLE "_contenu_manifeste_v" DROP COLUMN "version_entete_titre";
  ALTER TABLE "_contenu_manifeste_v" DROP COLUMN "version_entete_chapo";
  ALTER TABLE "_contenu_manifeste_v" DROP COLUMN "version_introduction";
  ALTER TABLE "_contenu_manifeste_v" DROP COLUMN "version_declin_titre";
  ALTER TABLE "_contenu_manifeste_v" DROP COLUMN "version_declin_corps";
  ALTER TABLE "_contenu_manifeste_v" DROP COLUMN "version_formalisation_titre";
  ALTER TABLE "_contenu_manifeste_v" DROP COLUMN "version_formalisation_intro";
  ALTER TABLE "_contenu_manifeste_v" DROP COLUMN "version_formalisation_formule";
  ALTER TABLE "_contenu_manifeste_v" DROP COLUMN "version_formalisation_suite";
  ALTER TABLE "_contenu_manifeste_v" DROP COLUMN "version_ellipse_titre";
  ALTER TABLE "_contenu_manifeste_v" DROP COLUMN "version_ellipse_corps";
  ALTER TABLE "_contenu_manifeste_v" DROP COLUMN "version_brazzaville_titre";
  ALTER TABLE "_contenu_manifeste_v" DROP COLUMN "version_brazzaville_corps";
  ALTER TABLE "_contenu_manifeste_v" DROP COLUMN "version_maat_titre";
  ALTER TABLE "_contenu_manifeste_v" DROP COLUMN "version_maat_corps";
  ALTER TABLE "_contenu_manifeste_v" DROP COLUMN "version_metamoderne_titre";
  ALTER TABLE "_contenu_manifeste_v" DROP COLUMN "version_metamoderne_intro";
  ALTER TABLE "_contenu_manifeste_v" DROP COLUMN "version_metamoderne_formule";
  ALTER TABLE "_contenu_manifeste_v" DROP COLUMN "version_metamoderne_suite";
  ALTER TABLE "_contenu_manifeste_v" DROP COLUMN "version_proactivite_titre";
  ALTER TABLE "_contenu_manifeste_v" DROP COLUMN "version_proactivite_corps";
  ALTER TABLE "_contenu_manifeste_v" DROP COLUMN "version_examen_titre";
  ALTER TABLE "_contenu_manifeste_v" DROP COLUMN "version_examen_corps";
  ALTER TABLE "_contenu_manifeste_v" DROP COLUMN "version_universel_titre";
  ALTER TABLE "_contenu_manifeste_v" DROP COLUMN "version_universel_corps";
  ALTER TABLE "contenu_declaration" DROP COLUMN "seo_titre";
  ALTER TABLE "contenu_declaration" DROP COLUMN "seo_description";
  ALTER TABLE "contenu_declaration" DROP COLUMN "entete_surtitre";
  ALTER TABLE "contenu_declaration" DROP COLUMN "entete_titre";
  ALTER TABLE "contenu_declaration" DROP COLUMN "entete_chapo";
  ALTER TABLE "contenu_declaration" DROP COLUMN "auteur";
  ALTER TABLE "contenu_declaration" DROP COLUMN "embleme_alt";
  ALTER TABLE "contenu_declaration" DROP COLUMN "introduction";
  ALTER TABLE "contenu_declaration" DROP COLUMN "kemet_titre";
  ALTER TABLE "contenu_declaration" DROP COLUMN "kemet_corps";
  ALTER TABLE "contenu_declaration" DROP COLUMN "sigma_titre";
  ALTER TABLE "contenu_declaration" DROP COLUMN "sigma_intro";
  ALTER TABLE "contenu_declaration" DROP COLUMN "sigma_these";
  ALTER TABLE "contenu_declaration" DROP COLUMN "sigma_suite";
  ALTER TABLE "contenu_declaration" DROP COLUMN "restauration_titre";
  ALTER TABLE "contenu_declaration" DROP COLUMN "restauration_corps";
  ALTER TABLE "contenu_declaration" DROP COLUMN "decolonisation_titre";
  ALTER TABLE "contenu_declaration" DROP COLUMN "decolonisation_corps";
  ALTER TABLE "contenu_declaration" DROP COLUMN "examen_titre";
  ALTER TABLE "contenu_declaration" DROP COLUMN "examen_corps";
  ALTER TABLE "contenu_declaration" DROP COLUMN "examen_encadre";
  ALTER TABLE "contenu_declaration" DROP COLUMN "desarticulation_titre";
  ALTER TABLE "contenu_declaration" DROP COLUMN "desarticulation_corps";
  ALTER TABLE "contenu_declaration" DROP COLUMN "demonstration_titre";
  ALTER TABLE "contenu_declaration" DROP COLUMN "demonstration_corps";
  ALTER TABLE "contenu_declaration" DROP COLUMN "droit_titre";
  ALTER TABLE "contenu_declaration" DROP COLUMN "droit_corps";
  ALTER TABLE "contenu_declaration" DROP COLUMN "reintegration_titre";
  ALTER TABLE "contenu_declaration" DROP COLUMN "reintegration_corps";
  ALTER TABLE "contenu_declaration" DROP COLUMN "transmission_titre";
  ALTER TABLE "contenu_declaration" DROP COLUMN "transmission_corps";
  ALTER TABLE "contenu_declaration" DROP COLUMN "universel_titre";
  ALTER TABLE "contenu_declaration" DROP COLUMN "universel_corps";
  ALTER TABLE "_contenu_declaration_v" DROP COLUMN "version_seo_titre";
  ALTER TABLE "_contenu_declaration_v" DROP COLUMN "version_seo_description";
  ALTER TABLE "_contenu_declaration_v" DROP COLUMN "version_entete_surtitre";
  ALTER TABLE "_contenu_declaration_v" DROP COLUMN "version_entete_titre";
  ALTER TABLE "_contenu_declaration_v" DROP COLUMN "version_entete_chapo";
  ALTER TABLE "_contenu_declaration_v" DROP COLUMN "version_auteur";
  ALTER TABLE "_contenu_declaration_v" DROP COLUMN "version_embleme_alt";
  ALTER TABLE "_contenu_declaration_v" DROP COLUMN "version_introduction";
  ALTER TABLE "_contenu_declaration_v" DROP COLUMN "version_kemet_titre";
  ALTER TABLE "_contenu_declaration_v" DROP COLUMN "version_kemet_corps";
  ALTER TABLE "_contenu_declaration_v" DROP COLUMN "version_sigma_titre";
  ALTER TABLE "_contenu_declaration_v" DROP COLUMN "version_sigma_intro";
  ALTER TABLE "_contenu_declaration_v" DROP COLUMN "version_sigma_these";
  ALTER TABLE "_contenu_declaration_v" DROP COLUMN "version_sigma_suite";
  ALTER TABLE "_contenu_declaration_v" DROP COLUMN "version_restauration_titre";
  ALTER TABLE "_contenu_declaration_v" DROP COLUMN "version_restauration_corps";
  ALTER TABLE "_contenu_declaration_v" DROP COLUMN "version_decolonisation_titre";
  ALTER TABLE "_contenu_declaration_v" DROP COLUMN "version_decolonisation_corps";
  ALTER TABLE "_contenu_declaration_v" DROP COLUMN "version_examen_titre";
  ALTER TABLE "_contenu_declaration_v" DROP COLUMN "version_examen_corps";
  ALTER TABLE "_contenu_declaration_v" DROP COLUMN "version_examen_encadre";
  ALTER TABLE "_contenu_declaration_v" DROP COLUMN "version_desarticulation_titre";
  ALTER TABLE "_contenu_declaration_v" DROP COLUMN "version_desarticulation_corps";
  ALTER TABLE "_contenu_declaration_v" DROP COLUMN "version_demonstration_titre";
  ALTER TABLE "_contenu_declaration_v" DROP COLUMN "version_demonstration_corps";
  ALTER TABLE "_contenu_declaration_v" DROP COLUMN "version_droit_titre";
  ALTER TABLE "_contenu_declaration_v" DROP COLUMN "version_droit_corps";
  ALTER TABLE "_contenu_declaration_v" DROP COLUMN "version_reintegration_titre";
  ALTER TABLE "_contenu_declaration_v" DROP COLUMN "version_reintegration_corps";
  ALTER TABLE "_contenu_declaration_v" DROP COLUMN "version_transmission_titre";
  ALTER TABLE "_contenu_declaration_v" DROP COLUMN "version_transmission_corps";
  ALTER TABLE "_contenu_declaration_v" DROP COLUMN "version_universel_titre";
  ALTER TABLE "_contenu_declaration_v" DROP COLUMN "version_universel_corps";
  ALTER TABLE "contenu_constitution_articles_methode" DROP COLUMN "titre";
  ALTER TABLE "contenu_constitution_articles_methode" DROP COLUMN "texte";
  ALTER TABLE "contenu_constitution" DROP COLUMN "seo_titre";
  ALTER TABLE "contenu_constitution" DROP COLUMN "seo_description";
  ALTER TABLE "contenu_constitution" DROP COLUMN "entete_eyebrow";
  ALTER TABLE "contenu_constitution" DROP COLUMN "entete_titre";
  ALTER TABLE "contenu_constitution" DROP COLUMN "entete_intro";
  ALTER TABLE "contenu_constitution" DROP COLUMN "introduction_lead";
  ALTER TABLE "contenu_constitution" DROP COLUMN "introduction_note";
  ALTER TABLE "contenu_constitution" DROP COLUMN "degradation_titre";
  ALTER TABLE "contenu_constitution" DROP COLUMN "degradation_corps";
  ALTER TABLE "contenu_constitution" DROP COLUMN "regles_titre";
  ALTER TABLE "contenu_constitution" DROP COLUMN "regles_corps";
  ALTER TABLE "_contenu_constitution_v_version_articles_methode" DROP COLUMN "titre";
  ALTER TABLE "_contenu_constitution_v_version_articles_methode" DROP COLUMN "texte";
  ALTER TABLE "_contenu_constitution_v" DROP COLUMN "version_seo_titre";
  ALTER TABLE "_contenu_constitution_v" DROP COLUMN "version_seo_description";
  ALTER TABLE "_contenu_constitution_v" DROP COLUMN "version_entete_eyebrow";
  ALTER TABLE "_contenu_constitution_v" DROP COLUMN "version_entete_titre";
  ALTER TABLE "_contenu_constitution_v" DROP COLUMN "version_entete_intro";
  ALTER TABLE "_contenu_constitution_v" DROP COLUMN "version_introduction_lead";
  ALTER TABLE "_contenu_constitution_v" DROP COLUMN "version_introduction_note";
  ALTER TABLE "_contenu_constitution_v" DROP COLUMN "version_degradation_titre";
  ALTER TABLE "_contenu_constitution_v" DROP COLUMN "version_degradation_corps";
  ALTER TABLE "_contenu_constitution_v" DROP COLUMN "version_regles_titre";
  ALTER TABLE "_contenu_constitution_v" DROP COLUMN "version_regles_corps";
  ALTER TABLE "contenu_institution_cartes_niveaux" DROP COLUMN "etiquette";
  ALTER TABLE "contenu_institution_cartes_niveaux" DROP COLUMN "titre";
  ALTER TABLE "contenu_institution_cartes_niveaux" DROP COLUMN "texte";
  ALTER TABLE "contenu_institution" DROP COLUMN "seo_titre";
  ALTER TABLE "contenu_institution" DROP COLUMN "seo_description";
  ALTER TABLE "contenu_institution" DROP COLUMN "entete_eyebrow";
  ALTER TABLE "contenu_institution" DROP COLUMN "entete_titre";
  ALTER TABLE "contenu_institution" DROP COLUMN "entete_intro";
  ALTER TABLE "contenu_institution" DROP COLUMN "entete_auteur";
  ALTER TABLE "contenu_institution" DROP COLUMN "entete_embleme_alt";
  ALTER TABLE "contenu_institution" DROP COLUMN "horizon_tag";
  ALTER TABLE "contenu_institution" DROP COLUMN "horizon_titre";
  ALTER TABLE "contenu_institution" DROP COLUMN "horizon_corps";
  ALTER TABLE "contenu_institution" DROP COLUMN "horizon_equation";
  ALTER TABLE "contenu_institution" DROP COLUMN "horizon_suite";
  ALTER TABLE "contenu_institution" DROP COLUMN "rupture_titre";
  ALTER TABLE "contenu_institution" DROP COLUMN "rupture_corps";
  ALTER TABLE "contenu_institution" DROP COLUMN "programme_lead";
  ALTER TABLE "contenu_institution" DROP COLUMN "programme_statuts";
  ALTER TABLE "contenu_institution" DROP COLUMN "maat_droit_titre";
  ALTER TABLE "contenu_institution" DROP COLUMN "maat_droit_corps";
  ALTER TABLE "contenu_institution" DROP COLUMN "science_texte";
  ALTER TABLE "contenu_institution" DROP COLUMN "quatre_niveaux_titre";
  ALTER TABLE "contenu_institution" DROP COLUMN "prolongements_titre";
  ALTER TABLE "contenu_institution" DROP COLUMN "prolongements_texte";
  ALTER TABLE "contenu_institution" DROP COLUMN "prolongements_chantier";
  ALTER TABLE "contenu_institution" DROP COLUMN "brazzaville_titre";
  ALTER TABLE "contenu_institution" DROP COLUMN "brazzaville_texte";
  ALTER TABLE "contenu_institution" DROP COLUMN "brazzaville_note";
  ALTER TABLE "contenu_institution" DROP COLUMN "ecole_titre";
  ALTER TABLE "contenu_institution" DROP COLUMN "ecole_corps";
  ALTER TABLE "contenu_institution" DROP COLUMN "corpus_titre";
  ALTER TABLE "contenu_institution" DROP COLUMN "corpus_corps";
  ALTER TABLE "_contenu_institution_v_version_cartes_niveaux" DROP COLUMN "etiquette";
  ALTER TABLE "_contenu_institution_v_version_cartes_niveaux" DROP COLUMN "titre";
  ALTER TABLE "_contenu_institution_v_version_cartes_niveaux" DROP COLUMN "texte";
  ALTER TABLE "_contenu_institution_v" DROP COLUMN "version_seo_titre";
  ALTER TABLE "_contenu_institution_v" DROP COLUMN "version_seo_description";
  ALTER TABLE "_contenu_institution_v" DROP COLUMN "version_entete_eyebrow";
  ALTER TABLE "_contenu_institution_v" DROP COLUMN "version_entete_titre";
  ALTER TABLE "_contenu_institution_v" DROP COLUMN "version_entete_intro";
  ALTER TABLE "_contenu_institution_v" DROP COLUMN "version_entete_auteur";
  ALTER TABLE "_contenu_institution_v" DROP COLUMN "version_entete_embleme_alt";
  ALTER TABLE "_contenu_institution_v" DROP COLUMN "version_horizon_tag";
  ALTER TABLE "_contenu_institution_v" DROP COLUMN "version_horizon_titre";
  ALTER TABLE "_contenu_institution_v" DROP COLUMN "version_horizon_corps";
  ALTER TABLE "_contenu_institution_v" DROP COLUMN "version_horizon_equation";
  ALTER TABLE "_contenu_institution_v" DROP COLUMN "version_horizon_suite";
  ALTER TABLE "_contenu_institution_v" DROP COLUMN "version_rupture_titre";
  ALTER TABLE "_contenu_institution_v" DROP COLUMN "version_rupture_corps";
  ALTER TABLE "_contenu_institution_v" DROP COLUMN "version_programme_lead";
  ALTER TABLE "_contenu_institution_v" DROP COLUMN "version_programme_statuts";
  ALTER TABLE "_contenu_institution_v" DROP COLUMN "version_maat_droit_titre";
  ALTER TABLE "_contenu_institution_v" DROP COLUMN "version_maat_droit_corps";
  ALTER TABLE "_contenu_institution_v" DROP COLUMN "version_science_texte";
  ALTER TABLE "_contenu_institution_v" DROP COLUMN "version_quatre_niveaux_titre";
  ALTER TABLE "_contenu_institution_v" DROP COLUMN "version_prolongements_titre";
  ALTER TABLE "_contenu_institution_v" DROP COLUMN "version_prolongements_texte";
  ALTER TABLE "_contenu_institution_v" DROP COLUMN "version_prolongements_chantier";
  ALTER TABLE "_contenu_institution_v" DROP COLUMN "version_brazzaville_titre";
  ALTER TABLE "_contenu_institution_v" DROP COLUMN "version_brazzaville_texte";
  ALTER TABLE "_contenu_institution_v" DROP COLUMN "version_brazzaville_note";
  ALTER TABLE "_contenu_institution_v" DROP COLUMN "version_ecole_titre";
  ALTER TABLE "_contenu_institution_v" DROP COLUMN "version_ecole_corps";
  ALTER TABLE "_contenu_institution_v" DROP COLUMN "version_corpus_titre";
  ALTER TABLE "_contenu_institution_v" DROP COLUMN "version_corpus_corps";
  ALTER TABLE "contenu_note_epistemologique_canon_sept_principes" DROP COLUMN "texte";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "seo_titre";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "seo_description";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "entete_surtitre";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "entete_titre";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "entete_chapo";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "embleme_alt";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "introduction";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "architecture_titre";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "architecture_corps";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "architecture_encadre";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "ordre_titre";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "ordre_formule";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "ordre_corps";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "crgi_titre";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "crgi_intro";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "crgi_formule";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "crgi_suite";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "reconstruction_titre";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "reconstruction_these";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "reconstruction_corps";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "reconstruction_formule";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "reconstruction_suite";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "metrologie_titre";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "metrologie_bandeau_titre";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "metrologie_bandeau_ligne";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "metrologie_corps";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "metrologie_formule";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "metrologie_suite";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "mecanisme_titre";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "mecanisme_formule";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "mecanisme_corps";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "mecanisme_citation";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "organon_titre";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "organon_corps";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "organon_encadre";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "organon_note";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "cascade_titre";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "cascade_intro";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "cascade_formule";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "cascade_suite";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "ellipse_titre";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "ellipse_corps";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "crise_titre";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "crise_corps";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "unite_titre";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "unite_corps";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "unite_formule";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "unite_suite";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "unite_formule_2";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "acte_deces_titre";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "acte_deces_corps";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "grandeur_titre";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "grandeur_corps";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "canon_sept_titre";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "canon_sept_intro";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "canon_sept_conclusion";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "livre_titre";
  ALTER TABLE "contenu_note_epistemologique" DROP COLUMN "livre_corps";
  ALTER TABLE "_contenu_note_epistemologique_v_version_canon_sept_principes" DROP COLUMN "texte";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_seo_titre";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_seo_description";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_entete_surtitre";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_entete_titre";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_entete_chapo";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_embleme_alt";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_introduction";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_architecture_titre";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_architecture_corps";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_architecture_encadre";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_ordre_titre";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_ordre_formule";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_ordre_corps";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_crgi_titre";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_crgi_intro";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_crgi_formule";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_crgi_suite";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_reconstruction_titre";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_reconstruction_these";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_reconstruction_corps";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_reconstruction_formule";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_reconstruction_suite";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_metrologie_titre";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_metrologie_bandeau_titre";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_metrologie_bandeau_ligne";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_metrologie_corps";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_metrologie_formule";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_metrologie_suite";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_mecanisme_titre";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_mecanisme_formule";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_mecanisme_corps";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_mecanisme_citation";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_organon_titre";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_organon_corps";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_organon_encadre";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_organon_note";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_cascade_titre";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_cascade_intro";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_cascade_formule";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_cascade_suite";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_ellipse_titre";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_ellipse_corps";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_crise_titre";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_crise_corps";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_unite_titre";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_unite_corps";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_unite_formule";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_unite_suite";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_unite_formule_2";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_acte_deces_titre";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_acte_deces_corps";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_grandeur_titre";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_grandeur_corps";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_canon_sept_titre";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_canon_sept_intro";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_canon_sept_conclusion";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_livre_titre";
  ALTER TABLE "_contenu_note_epistemologique_v" DROP COLUMN "version_livre_corps";
  ALTER TABLE "contenu_concepts_v16_plans_paragraphes" DROP COLUMN "texte";
  ALTER TABLE "contenu_concepts_v16_plans" DROP COLUMN "tag";
  ALTER TABLE "contenu_concepts_v16_plans" DROP COLUMN "titre";
  ALTER TABLE "contenu_concepts_v16_socle_paragraphes" DROP COLUMN "texte";
  ALTER TABLE "contenu_concepts_v16_socle" DROP COLUMN "titre";
  ALTER TABLE "contenu_concepts_v16_mesure_paragraphes" DROP COLUMN "texte";
  ALTER TABLE "contenu_concepts_v16_mesure" DROP COLUMN "titre";
  ALTER TABLE "contenu_concepts_v16_juridique_paragraphes" DROP COLUMN "texte";
  ALTER TABLE "contenu_concepts_v16_juridique" DROP COLUMN "titre";
  ALTER TABLE "contenu_concepts_v16_operateurs" DROP COLUMN "terme";
  ALTER TABLE "contenu_concepts_v16_operateurs" DROP COLUMN "texte";
  ALTER TABLE "contenu_concepts" DROP COLUMN "seo_titre";
  ALTER TABLE "contenu_concepts" DROP COLUMN "seo_description";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_tete_surtitre";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_tete_titre";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_tete_intro";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_ouverture_chapeau";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_plans_titre";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_socle_titre";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_genese_titre";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_genese_surtitre";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_genese_sequence";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_genese_texte";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_mesure_titre";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_cascade_titre";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_cascade_carte_titre";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_cascade_carte_p1";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_cascade_carte_p2";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_juridique_titre";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_metamoderne_titre";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_metamoderne_texte";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_metamoderne_note";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_ellipse_titre";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_ellipse_texte";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_diagnostic_titre";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_diagnostic_p1";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_diagnostic_p2";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_declin_titre";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_declin_texte";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_operateurs_titre";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_operateurs_conclusion";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_cascade_juridique_titre";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_cascade_juridique_sequence";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_cascade_juridique_texte";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_proactivite_titre";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_proactivite_sequence";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_proactivite_texte";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_canon_titre";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_canon_p1";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_canon_p2";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_livre_titre";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_livre_p1";
  ALTER TABLE "contenu_concepts" DROP COLUMN "v16_livre_p2";
  ALTER TABLE "_contenu_concepts_v_version_v16_plans_paragraphes" DROP COLUMN "texte";
  ALTER TABLE "_contenu_concepts_v_version_v16_plans" DROP COLUMN "tag";
  ALTER TABLE "_contenu_concepts_v_version_v16_plans" DROP COLUMN "titre";
  ALTER TABLE "_contenu_concepts_v_version_v16_socle_paragraphes" DROP COLUMN "texte";
  ALTER TABLE "_contenu_concepts_v_version_v16_socle" DROP COLUMN "titre";
  ALTER TABLE "_contenu_concepts_v_version_v16_mesure_paragraphes" DROP COLUMN "texte";
  ALTER TABLE "_contenu_concepts_v_version_v16_mesure" DROP COLUMN "titre";
  ALTER TABLE "_contenu_concepts_v_version_v16_juridique_paragraphes" DROP COLUMN "texte";
  ALTER TABLE "_contenu_concepts_v_version_v16_juridique" DROP COLUMN "titre";
  ALTER TABLE "_contenu_concepts_v_version_v16_operateurs" DROP COLUMN "terme";
  ALTER TABLE "_contenu_concepts_v_version_v16_operateurs" DROP COLUMN "texte";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_seo_titre";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_seo_description";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_tete_surtitre";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_tete_titre";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_tete_intro";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_ouverture_chapeau";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_plans_titre";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_socle_titre";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_genese_titre";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_genese_surtitre";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_genese_sequence";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_genese_texte";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_mesure_titre";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_cascade_titre";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_cascade_carte_titre";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_cascade_carte_p1";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_cascade_carte_p2";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_juridique_titre";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_metamoderne_titre";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_metamoderne_texte";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_metamoderne_note";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_ellipse_titre";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_ellipse_texte";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_diagnostic_titre";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_diagnostic_p1";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_diagnostic_p2";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_declin_titre";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_declin_texte";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_operateurs_titre";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_operateurs_conclusion";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_cascade_juridique_titre";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_cascade_juridique_sequence";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_cascade_juridique_texte";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_proactivite_titre";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_proactivite_sequence";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_proactivite_texte";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_canon_titre";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_canon_p1";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_canon_p2";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_livre_titre";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_livre_p1";
  ALTER TABLE "_contenu_concepts_v" DROP COLUMN "version_v16_livre_p2";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "seo_titre";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "seo_description";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "entete_surtitre";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "entete_titre";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "entete_texte";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "intro_chapeau";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "intro_statuts";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "tome_i_couverture_alt";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "tome_i_rubrique";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "tome_i_titre";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "tome_i_description";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "tome_i_prix";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "tome_i_prix_format";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "tome_i_note";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "tome_i_bouton";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "tome_ii_couverture_alt";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "tome_ii_rubrique";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "tome_ii_auteur";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "tome_ii_titre";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "tome_ii_sous_titre";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "tome_ii_description";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "tome_ii_prix";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "tome_ii_prix_format";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "tome_ii_note";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "tome_ii_bouton";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "lecteur_titre";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "lecteur_chapeau";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "lecteur_tome_i";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "lecteur_tome_ii";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "lecteur_tomes_aria";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "lecteur_consigne";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "lecteur_textes_aria";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "lecteur_lire_integral";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "lecteur_ouvrir_integral";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "lecteur_retour";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "lecteur_note";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "diptyque_titre";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "diptyque_tome_i";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "diptyque_tome_ii";
  ALTER TABLE "contenu_ouvrage" DROP COLUMN "diptyque_corpus";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_seo_titre";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_seo_description";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_entete_surtitre";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_entete_titre";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_entete_texte";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_intro_chapeau";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_intro_statuts";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_tome_i_couverture_alt";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_tome_i_rubrique";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_tome_i_titre";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_tome_i_description";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_tome_i_prix";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_tome_i_prix_format";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_tome_i_note";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_tome_i_bouton";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_tome_ii_couverture_alt";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_tome_ii_rubrique";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_tome_ii_auteur";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_tome_ii_titre";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_tome_ii_sous_titre";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_tome_ii_description";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_tome_ii_prix";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_tome_ii_prix_format";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_tome_ii_note";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_tome_ii_bouton";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_lecteur_titre";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_lecteur_chapeau";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_lecteur_tome_i";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_lecteur_tome_ii";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_lecteur_tomes_aria";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_lecteur_consigne";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_lecteur_textes_aria";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_lecteur_lire_integral";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_lecteur_ouvrir_integral";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_lecteur_retour";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_lecteur_note";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_diptyque_titre";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_diptyque_tome_i";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_diptyque_tome_ii";
  ALTER TABLE "_contenu_ouvrage_v" DROP COLUMN "version_diptyque_corpus";
  ALTER TABLE "contenu_librairie" DROP COLUMN "seo_titre";
  ALTER TABLE "contenu_librairie" DROP COLUMN "seo_description";
  ALTER TABLE "contenu_librairie" DROP COLUMN "index_surtitre";
  ALTER TABLE "contenu_librairie" DROP COLUMN "index_titre";
  ALTER TABLE "contenu_librairie" DROP COLUMN "index_texte";
  ALTER TABLE "contenu_librairie" DROP COLUMN "index_voir_fiche";
  ALTER TABLE "contenu_librairie" DROP COLUMN "fiche_surtitre";
  ALTER TABLE "contenu_librairie" DROP COLUMN "fiche_retour";
  ALTER TABLE "contenu_librairie" DROP COLUMN "fiche_lien_lecture";
  ALTER TABLE "contenu_librairie" DROP COLUMN "fiche_lien_fiche";
  ALTER TABLE "contenu_librairie" DROP COLUMN "fiche_presentation";
  ALTER TABLE "contenu_librairie" DROP COLUMN "fiche_apport";
  ALTER TABLE "contenu_librairie" DROP COLUMN "fiche_biblio";
  ALTER TABLE "contenu_librairie" DROP COLUMN "fiche_biblio_reference";
  ALTER TABLE "contenu_librairie" DROP COLUMN "fiche_formats";
  ALTER TABLE "contenu_librairie" DROP COLUMN "fiche_num_titre";
  ALTER TABLE "contenu_librairie" DROP COLUMN "fiche_num_texte";
  ALTER TABLE "contenu_librairie" DROP COLUMN "fiche_num_prix";
  ALTER TABLE "contenu_librairie" DROP COLUMN "fiche_num_bouton";
  ALTER TABLE "contenu_librairie" DROP COLUMN "fiche_num_indisponible";
  ALTER TABLE "contenu_librairie" DROP COLUMN "fiche_imp_titre";
  ALTER TABLE "contenu_librairie" DROP COLUMN "fiche_imp_texte";
  ALTER TABLE "contenu_librairie" DROP COLUMN "fiche_imp_prix";
  ALTER TABLE "contenu_librairie" DROP COLUMN "fiche_imp_bouton";
  ALTER TABLE "contenu_librairie" DROP COLUMN "fiche_imp_indisponible";
  ALTER TABLE "contenu_librairie" DROP COLUMN "fiche_frais_titre";
  ALTER TABLE "contenu_librairie" DROP COLUMN "fiche_frais_texte";
  ALTER TABLE "contenu_librairie" DROP COLUMN "fiche_conditions";
  ALTER TABLE "contenu_librairie" DROP COLUMN "fiche_cond_numerique";
  ALTER TABLE "contenu_librairie" DROP COLUMN "fiche_cond_imprime";
  ALTER TABLE "contenu_librairie" DROP COLUMN "fiche_cond_livraison";
  ALTER TABLE "contenu_librairie" DROP COLUMN "fiche_reclamation";
  ALTER TABLE "contenu_librairie" DROP COLUMN "conditions_numerique";
  ALTER TABLE "contenu_librairie" DROP COLUMN "conditions_imprime";
  ALTER TABLE "contenu_librairie" DROP COLUMN "conditions_livraison";
  ALTER TABLE "contenu_librairie" DROP COLUMN "commande_seo_titre";
  ALTER TABLE "contenu_librairie" DROP COLUMN "commande_surtitre";
  ALTER TABLE "contenu_librairie" DROP COLUMN "commande_titre";
  ALTER TABLE "contenu_librairie" DROP COLUMN "commande_intro";
  ALTER TABLE "contenu_librairie" DROP COLUMN "commande_retour";
  ALTER TABLE "contenu_librairie" DROP COLUMN "commande_ouvrage";
  ALTER TABLE "contenu_librairie" DROP COLUMN "commande_quantite";
  ALTER TABLE "contenu_librairie" DROP COLUMN "commande_coordonnees";
  ALTER TABLE "contenu_librairie" DROP COLUMN "commande_nom";
  ALTER TABLE "contenu_librairie" DROP COLUMN "commande_email";
  ALTER TABLE "contenu_librairie" DROP COLUMN "commande_telephone";
  ALTER TABLE "contenu_librairie" DROP COLUMN "commande_adresse_titre";
  ALTER TABLE "contenu_librairie" DROP COLUMN "commande_adresse1";
  ALTER TABLE "contenu_librairie" DROP COLUMN "commande_adresse2";
  ALTER TABLE "contenu_librairie" DROP COLUMN "commande_code_postal";
  ALTER TABLE "contenu_librairie" DROP COLUMN "commande_ville";
  ALTER TABLE "contenu_librairie" DROP COLUMN "commande_pays";
  ALTER TABLE "contenu_librairie" DROP COLUMN "commande_recap";
  ALTER TABLE "contenu_librairie" DROP COLUMN "commande_recap_exemplaires";
  ALTER TABLE "contenu_librairie" DROP COLUMN "commande_recap_livraison";
  ALTER TABLE "contenu_librairie" DROP COLUMN "commande_recap_total";
  ALTER TABLE "contenu_librairie" DROP COLUMN "commande_recap_delai";
  ALTER TABLE "contenu_librairie" DROP COLUMN "commande_livraison_indisponible";
  ALTER TABLE "contenu_librairie" DROP COLUMN "commande_consentement";
  ALTER TABLE "contenu_librairie" DROP COLUMN "commande_bouton";
  ALTER TABLE "contenu_librairie" DROP COLUMN "commande_traitement";
  ALTER TABLE "contenu_librairie" DROP COLUMN "commande_erreur";
  ALTER TABLE "contenu_librairie" DROP COLUMN "commande_ferme";
  ALTER TABLE "contenu_librairie" DROP COLUMN "suivi_titre";
  ALTER TABLE "contenu_librairie" DROP COLUMN "suivi_surtitre";
  ALTER TABLE "contenu_librairie" DROP COLUMN "suivi_statut";
  ALTER TABLE "contenu_librairie" DROP COLUMN "suivi_attente";
  ALTER TABLE "contenu_librairie" DROP COLUMN "suivi_payee";
  ALTER TABLE "contenu_librairie" DROP COLUMN "suivi_en_impression";
  ALTER TABLE "contenu_librairie" DROP COLUMN "suivi_expediee";
  ALTER TABLE "contenu_librairie" DROP COLUMN "suivi_livree";
  ALTER TABLE "contenu_librairie" DROP COLUMN "suivi_annulee";
  ALTER TABLE "contenu_librairie" DROP COLUMN "suivi_remboursee";
  ALTER TABLE "contenu_librairie" DROP COLUMN "suivi_transporteur";
  ALTER TABLE "contenu_librairie" DROP COLUMN "suivi_numero_suivi";
  ALTER TABLE "contenu_librairie" DROP COLUMN "suivi_total";
  ALTER TABLE "contenu_librairie" DROP COLUMN "suivi_libelle_en_attente_paiement";
  ALTER TABLE "contenu_librairie" DROP COLUMN "suivi_libelle_payee";
  ALTER TABLE "contenu_librairie" DROP COLUMN "suivi_libelle_en_impression";
  ALTER TABLE "contenu_librairie" DROP COLUMN "suivi_libelle_expediee";
  ALTER TABLE "contenu_librairie" DROP COLUMN "suivi_libelle_livree";
  ALTER TABLE "contenu_librairie" DROP COLUMN "suivi_libelle_annulee";
  ALTER TABLE "contenu_librairie" DROP COLUMN "suivi_libelle_remboursee";
  ALTER TABLE "contenu_librairie" DROP COLUMN "suivi_reclamation";
  ALTER TABLE "contenu_librairie" DROP COLUMN "reclamation_seo_titre";
  ALTER TABLE "contenu_librairie" DROP COLUMN "reclamation_titre";
  ALTER TABLE "contenu_librairie" DROP COLUMN "reclamation_intro";
  ALTER TABLE "contenu_librairie" DROP COLUMN "reclamation_nom";
  ALTER TABLE "contenu_librairie" DROP COLUMN "reclamation_email";
  ALTER TABLE "contenu_librairie" DROP COLUMN "reclamation_reference";
  ALTER TABLE "contenu_librairie" DROP COLUMN "reclamation_objet";
  ALTER TABLE "contenu_librairie" DROP COLUMN "reclamation_message";
  ALTER TABLE "contenu_librairie" DROP COLUMN "reclamation_bouton";
  ALTER TABLE "contenu_librairie" DROP COLUMN "reclamation_succes";
  ALTER TABLE "contenu_librairie" DROP COLUMN "reclamation_erreur";
  ALTER TABLE "contenu_librairie" DROP COLUMN "mail_acheteur_objet";
  ALTER TABLE "contenu_librairie" DROP COLUMN "mail_acheteur_corps";
  ALTER TABLE "contenu_librairie" DROP COLUMN "mail_expedition_objet";
  ALTER TABLE "contenu_librairie" DROP COLUMN "mail_expedition_corps";
  ALTER TABLE "contenu_librairie" DROP COLUMN "mail_auteur_objet";
  ALTER TABLE "contenu_librairie" DROP COLUMN "mail_auteur_corps";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_seo_titre";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_seo_description";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_index_surtitre";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_index_titre";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_index_texte";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_index_voir_fiche";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_fiche_surtitre";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_fiche_retour";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_fiche_lien_lecture";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_fiche_lien_fiche";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_fiche_presentation";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_fiche_apport";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_fiche_biblio";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_fiche_biblio_reference";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_fiche_formats";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_fiche_num_titre";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_fiche_num_texte";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_fiche_num_prix";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_fiche_num_bouton";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_fiche_num_indisponible";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_fiche_imp_titre";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_fiche_imp_texte";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_fiche_imp_prix";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_fiche_imp_bouton";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_fiche_imp_indisponible";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_fiche_frais_titre";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_fiche_frais_texte";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_fiche_conditions";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_fiche_cond_numerique";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_fiche_cond_imprime";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_fiche_cond_livraison";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_fiche_reclamation";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_conditions_numerique";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_conditions_imprime";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_conditions_livraison";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_commande_seo_titre";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_commande_surtitre";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_commande_titre";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_commande_intro";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_commande_retour";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_commande_ouvrage";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_commande_quantite";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_commande_coordonnees";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_commande_nom";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_commande_email";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_commande_telephone";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_commande_adresse_titre";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_commande_adresse1";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_commande_adresse2";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_commande_code_postal";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_commande_ville";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_commande_pays";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_commande_recap";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_commande_recap_exemplaires";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_commande_recap_livraison";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_commande_recap_total";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_commande_recap_delai";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_commande_livraison_indisponible";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_commande_consentement";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_commande_bouton";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_commande_traitement";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_commande_erreur";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_commande_ferme";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_suivi_titre";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_suivi_surtitre";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_suivi_statut";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_suivi_attente";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_suivi_payee";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_suivi_en_impression";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_suivi_expediee";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_suivi_livree";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_suivi_annulee";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_suivi_remboursee";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_suivi_transporteur";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_suivi_numero_suivi";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_suivi_total";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_suivi_libelle_en_attente_paiement";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_suivi_libelle_payee";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_suivi_libelle_en_impression";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_suivi_libelle_expediee";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_suivi_libelle_livree";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_suivi_libelle_annulee";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_suivi_libelle_remboursee";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_suivi_reclamation";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_reclamation_seo_titre";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_reclamation_titre";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_reclamation_intro";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_reclamation_nom";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_reclamation_email";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_reclamation_reference";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_reclamation_objet";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_reclamation_message";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_reclamation_bouton";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_reclamation_succes";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_reclamation_erreur";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_mail_acheteur_objet";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_mail_acheteur_corps";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_mail_expedition_objet";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_mail_expedition_corps";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_mail_auteur_objet";
  ALTER TABLE "_contenu_librairie_v" DROP COLUMN "version_mail_auteur_corps";
  ALTER TABLE "contenu_blog" DROP COLUMN "seo_titre";
  ALTER TABLE "contenu_blog" DROP COLUMN "seo_description";
  ALTER TABLE "contenu_blog" DROP COLUMN "index_surtitre";
  ALTER TABLE "contenu_blog" DROP COLUMN "index_titre";
  ALTER TABLE "contenu_blog" DROP COLUMN "index_texte";
  ALTER TABLE "contenu_blog" DROP COLUMN "index_vide";
  ALTER TABLE "contenu_blog" DROP COLUMN "index_lire";
  ALTER TABLE "contenu_blog" DROP COLUMN "article_retour";
  ALTER TABLE "contenu_blog" DROP COLUMN "article_par";
  ALTER TABLE "_contenu_blog_v" DROP COLUMN "version_seo_titre";
  ALTER TABLE "_contenu_blog_v" DROP COLUMN "version_seo_description";
  ALTER TABLE "_contenu_blog_v" DROP COLUMN "version_index_surtitre";
  ALTER TABLE "_contenu_blog_v" DROP COLUMN "version_index_titre";
  ALTER TABLE "_contenu_blog_v" DROP COLUMN "version_index_texte";
  ALTER TABLE "_contenu_blog_v" DROP COLUMN "version_index_vide";
  ALTER TABLE "_contenu_blog_v" DROP COLUMN "version_index_lire";
  ALTER TABLE "_contenu_blog_v" DROP COLUMN "version_article_retour";
  ALTER TABLE "_contenu_blog_v" DROP COLUMN "version_article_par";
  ALTER TABLE "contenu_laboratoire_v16_requetes_paragraphes" DROP COLUMN "texte";
  ALTER TABLE "contenu_laboratoire_v16_requetes" DROP COLUMN "tag";
  ALTER TABLE "contenu_laboratoire_v16_requetes" DROP COLUMN "titre";
  ALTER TABLE "contenu_laboratoire_v16_fondements_paragraphes" DROP COLUMN "texte";
  ALTER TABLE "contenu_laboratoire_v16_fondements" DROP COLUMN "tag";
  ALTER TABLE "contenu_laboratoire_v16_fondements" DROP COLUMN "titre";
  ALTER TABLE "contenu_laboratoire_v16_notions" DROP COLUMN "terme";
  ALTER TABLE "contenu_laboratoire_v16_notions" DROP COLUMN "texte";
  ALTER TABLE "contenu_laboratoire_v16_operateurs_paragraphes" DROP COLUMN "texte";
  ALTER TABLE "contenu_laboratoire_v16_operateurs" DROP COLUMN "tag";
  ALTER TABLE "contenu_laboratoire_v16_operateurs" DROP COLUMN "titre";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "seo_titre";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "seo_description";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "v16_tete_surtitre";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "v16_tete_titre";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "v16_tete_intro";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "v16_ouverture_chapeau";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "v16_s1_titre";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "v16_s1_texte";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "v16_s1_constat_intitule";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "v16_s1_constat_texte";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "v16_s2_titre";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "v16_s2_p1";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "v16_s2_p2";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "v16_s3_titre";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "v16_s3_p1";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "v16_s3_p2";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "v16_s4_titre";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "v16_s4_p1";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "v16_s4_p2";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "v16_s5_titre";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "v16_s5_p1";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "v16_s5_encadre";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "v16_operateurs_titre";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "v16_operateurs_intro";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "v16_operateurs_legende";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "v16_cascade_titre";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "v16_cascade_sequence";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "v16_cascade_texte";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "v16_guide_titre";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "v16_guide_sequence";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "v16_guide_texte";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "v16_demarche_titre";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "v16_demarche_p1";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "v16_demarche_p2";
  ALTER TABLE "contenu_laboratoire" DROP COLUMN "v16_demarche_p3";
  ALTER TABLE "_contenu_laboratoire_v_version_v16_requetes_paragraphes" DROP COLUMN "texte";
  ALTER TABLE "_contenu_laboratoire_v_version_v16_requetes" DROP COLUMN "tag";
  ALTER TABLE "_contenu_laboratoire_v_version_v16_requetes" DROP COLUMN "titre";
  ALTER TABLE "_contenu_laboratoire_v_version_v16_fondements_paragraphes" DROP COLUMN "texte";
  ALTER TABLE "_contenu_laboratoire_v_version_v16_fondements" DROP COLUMN "tag";
  ALTER TABLE "_contenu_laboratoire_v_version_v16_fondements" DROP COLUMN "titre";
  ALTER TABLE "_contenu_laboratoire_v_version_v16_notions" DROP COLUMN "terme";
  ALTER TABLE "_contenu_laboratoire_v_version_v16_notions" DROP COLUMN "texte";
  ALTER TABLE "_contenu_laboratoire_v_version_v16_operateurs_paragraphes" DROP COLUMN "texte";
  ALTER TABLE "_contenu_laboratoire_v_version_v16_operateurs" DROP COLUMN "tag";
  ALTER TABLE "_contenu_laboratoire_v_version_v16_operateurs" DROP COLUMN "titre";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_seo_titre";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_seo_description";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_v16_tete_surtitre";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_v16_tete_titre";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_v16_tete_intro";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_v16_ouverture_chapeau";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_v16_s1_titre";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_v16_s1_texte";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_v16_s1_constat_intitule";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_v16_s1_constat_texte";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_v16_s2_titre";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_v16_s2_p1";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_v16_s2_p2";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_v16_s3_titre";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_v16_s3_p1";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_v16_s3_p2";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_v16_s4_titre";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_v16_s4_p1";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_v16_s4_p2";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_v16_s5_titre";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_v16_s5_p1";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_v16_s5_encadre";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_v16_operateurs_titre";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_v16_operateurs_intro";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_v16_operateurs_legende";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_v16_cascade_titre";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_v16_cascade_sequence";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_v16_cascade_texte";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_v16_guide_titre";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_v16_guide_sequence";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_v16_guide_texte";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_v16_demarche_titre";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_v16_demarche_p1";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_v16_demarche_p2";
  ALTER TABLE "_contenu_laboratoire_v" DROP COLUMN "version_v16_demarche_p3";
  ALTER TABLE "contenu_transmission_v16_supports_paragraphes" DROP COLUMN "texte";
  ALTER TABLE "contenu_transmission_v16_supports" DROP COLUMN "tag";
  ALTER TABLE "contenu_transmission_v16_supports" DROP COLUMN "titre";
  ALTER TABLE "contenu_transmission_v16_atlas_paragraphes" DROP COLUMN "texte";
  ALTER TABLE "contenu_transmission_v16_atlas" DROP COLUMN "tag";
  ALTER TABLE "contenu_transmission_v16_atlas" DROP COLUMN "titre";
  ALTER TABLE "contenu_transmission_v16_bibliotheques_paragraphes" DROP COLUMN "texte";
  ALTER TABLE "contenu_transmission_v16_bibliotheques" DROP COLUMN "titre";
  ALTER TABLE "contenu_transmission" DROP COLUMN "seo_titre";
  ALTER TABLE "contenu_transmission" DROP COLUMN "seo_description";
  ALTER TABLE "contenu_transmission" DROP COLUMN "v16_tete_surtitre";
  ALTER TABLE "contenu_transmission" DROP COLUMN "v16_tete_titre";
  ALTER TABLE "contenu_transmission" DROP COLUMN "v16_tete_intro";
  ALTER TABLE "contenu_transmission" DROP COLUMN "v16_ouverture_chapeau";
  ALTER TABLE "contenu_transmission" DROP COLUMN "v16_ouverture_sequence";
  ALTER TABLE "contenu_transmission" DROP COLUMN "v16_supports_titre";
  ALTER TABLE "contenu_transmission" DROP COLUMN "v16_thebes_titre";
  ALTER TABLE "contenu_transmission" DROP COLUMN "v16_thebes_texte";
  ALTER TABLE "contenu_transmission" DROP COLUMN "v16_bibliotheques_titre";
  ALTER TABLE "contenu_transmission" DROP COLUMN "v16_rencontre_titre";
  ALTER TABLE "contenu_transmission" DROP COLUMN "v16_rencontre_p1";
  ALTER TABLE "contenu_transmission" DROP COLUMN "v16_rencontre_p2";
  ALTER TABLE "contenu_transmission" DROP COLUMN "v16_rupture_titre";
  ALTER TABLE "contenu_transmission" DROP COLUMN "v16_rupture_p1";
  ALTER TABLE "contenu_transmission" DROP COLUMN "v16_rupture_p2";
  ALTER TABLE "contenu_transmission" DROP COLUMN "v16_bande_titre";
  ALTER TABLE "contenu_transmission" DROP COLUMN "v16_bande_p1";
  ALTER TABLE "contenu_transmission" DROP COLUMN "v16_bande_sequence";
  ALTER TABLE "contenu_transmission" DROP COLUMN "v16_bande_p2";
  ALTER TABLE "contenu_transmission" DROP COLUMN "v16_matrice_titre";
  ALTER TABLE "contenu_transmission" DROP COLUMN "v16_matrice_texte";
  ALTER TABLE "contenu_transmission" DROP COLUMN "v16_capacite_titre";
  ALTER TABLE "contenu_transmission" DROP COLUMN "v16_capacite_p1";
  ALTER TABLE "contenu_transmission" DROP COLUMN "v16_capacite_p2";
  ALTER TABLE "contenu_transmission" DROP COLUMN "v16_capacite_p3";
  ALTER TABLE "contenu_transmission" DROP COLUMN "v16_horizon_titre";
  ALTER TABLE "contenu_transmission" DROP COLUMN "v16_horizon_p1";
  ALTER TABLE "contenu_transmission" DROP COLUMN "v16_horizon_p2";
  ALTER TABLE "contenu_transmission" DROP COLUMN "v16_horizon_p3";
  ALTER TABLE "_contenu_transmission_v_version_v16_supports_paragraphes" DROP COLUMN "texte";
  ALTER TABLE "_contenu_transmission_v_version_v16_supports" DROP COLUMN "tag";
  ALTER TABLE "_contenu_transmission_v_version_v16_supports" DROP COLUMN "titre";
  ALTER TABLE "_contenu_transmission_v_version_v16_atlas_paragraphes" DROP COLUMN "texte";
  ALTER TABLE "_contenu_transmission_v_version_v16_atlas" DROP COLUMN "tag";
  ALTER TABLE "_contenu_transmission_v_version_v16_atlas" DROP COLUMN "titre";
  ALTER TABLE "_contenu_transmission_v_version_v16_bibliotheques_paragraphes" DROP COLUMN "texte";
  ALTER TABLE "_contenu_transmission_v_version_v16_bibliotheques" DROP COLUMN "titre";
  ALTER TABLE "_contenu_transmission_v" DROP COLUMN "version_seo_titre";
  ALTER TABLE "_contenu_transmission_v" DROP COLUMN "version_seo_description";
  ALTER TABLE "_contenu_transmission_v" DROP COLUMN "version_v16_tete_surtitre";
  ALTER TABLE "_contenu_transmission_v" DROP COLUMN "version_v16_tete_titre";
  ALTER TABLE "_contenu_transmission_v" DROP COLUMN "version_v16_tete_intro";
  ALTER TABLE "_contenu_transmission_v" DROP COLUMN "version_v16_ouverture_chapeau";
  ALTER TABLE "_contenu_transmission_v" DROP COLUMN "version_v16_ouverture_sequence";
  ALTER TABLE "_contenu_transmission_v" DROP COLUMN "version_v16_supports_titre";
  ALTER TABLE "_contenu_transmission_v" DROP COLUMN "version_v16_thebes_titre";
  ALTER TABLE "_contenu_transmission_v" DROP COLUMN "version_v16_thebes_texte";
  ALTER TABLE "_contenu_transmission_v" DROP COLUMN "version_v16_bibliotheques_titre";
  ALTER TABLE "_contenu_transmission_v" DROP COLUMN "version_v16_rencontre_titre";
  ALTER TABLE "_contenu_transmission_v" DROP COLUMN "version_v16_rencontre_p1";
  ALTER TABLE "_contenu_transmission_v" DROP COLUMN "version_v16_rencontre_p2";
  ALTER TABLE "_contenu_transmission_v" DROP COLUMN "version_v16_rupture_titre";
  ALTER TABLE "_contenu_transmission_v" DROP COLUMN "version_v16_rupture_p1";
  ALTER TABLE "_contenu_transmission_v" DROP COLUMN "version_v16_rupture_p2";
  ALTER TABLE "_contenu_transmission_v" DROP COLUMN "version_v16_bande_titre";
  ALTER TABLE "_contenu_transmission_v" DROP COLUMN "version_v16_bande_p1";
  ALTER TABLE "_contenu_transmission_v" DROP COLUMN "version_v16_bande_sequence";
  ALTER TABLE "_contenu_transmission_v" DROP COLUMN "version_v16_bande_p2";
  ALTER TABLE "_contenu_transmission_v" DROP COLUMN "version_v16_matrice_titre";
  ALTER TABLE "_contenu_transmission_v" DROP COLUMN "version_v16_matrice_texte";
  ALTER TABLE "_contenu_transmission_v" DROP COLUMN "version_v16_capacite_titre";
  ALTER TABLE "_contenu_transmission_v" DROP COLUMN "version_v16_capacite_p1";
  ALTER TABLE "_contenu_transmission_v" DROP COLUMN "version_v16_capacite_p2";
  ALTER TABLE "_contenu_transmission_v" DROP COLUMN "version_v16_capacite_p3";
  ALTER TABLE "_contenu_transmission_v" DROP COLUMN "version_v16_horizon_titre";
  ALTER TABLE "_contenu_transmission_v" DROP COLUMN "version_v16_horizon_p1";
  ALTER TABLE "_contenu_transmission_v" DROP COLUMN "version_v16_horizon_p2";
  ALTER TABLE "_contenu_transmission_v" DROP COLUMN "version_v16_horizon_p3";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "seo_titre";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "seo_description";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "tete_surtitre";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "tete_titre";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "tete_intro";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "intro_titre";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "intro_texte";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "carte_compte_titre";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "carte_compte_texte";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "carte_compte_creer";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "carte_compte_connexion";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "carte_services_titre";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "carte_services_texte";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "carte_services_bouton";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "carte_collaborations_titre";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "carte_collaborations_texte";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "carte_collaborations_bouton";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "carte_lecteur_titre";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "carte_lecteur_texte";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "carte_lecteur_bouton";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "carte_donnees_titre";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "carte_donnees_texte";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "carte_donnees_bouton";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "retour";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "inscription_titre";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "inscription_intro";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "inscription_nom";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "inscription_prenoms";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "inscription_email";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "inscription_pays";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "inscription_ville";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "inscription_profession";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "inscription_interet";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "inscription_interet_choisir";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "inscription_mot_de_passe";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "inscription_mot_de_passe_aide";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "inscription_protection";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "inscription_protection_titre";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "inscription_consentement";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "inscription_bouton";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "connexion_titre";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "connexion_email";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "connexion_mot_de_passe";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "connexion_bouton";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "connexion_oubli";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "oubli_titre";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "oubli_bouton";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "oubli_confirmation";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "reinit_titre";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "reinit_champ";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "reinit_bouton";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "reinit_succes";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "reinit_invalide";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "verif_succes";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "verif_invalide";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "moncompte_titre";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "moncompte_identifie";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "moncompte_enregistrer";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "moncompte_enregistre";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "moncompte_deconnexion";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "moncompte_suppression_titre";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "moncompte_suppression_texte";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "moncompte_suppression_mdp";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "moncompte_suppression_bouton";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "moncompte_supprime";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "service_titre";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "service_nom";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "service_email";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "service_nature";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "service_nature_choisir";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "service_message";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "service_bouton";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "collaboration_titre";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "collaboration_nom";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "collaboration_email";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "collaboration_institution";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "collaboration_type";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "collaboration_type_choisir";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "collaboration_presentation";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "collaboration_bouton";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "lecteur_titre";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "lecteur_texte";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "lecteur_demandes";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "lecteur_aucune_demande";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "lecteur_ressources";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "lecteur_aucune_ressource";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "lecteur_col_identifiant";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "lecteur_col_nature";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "lecteur_col_date";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "lecteur_col_statut";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "donnees_titre";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "donnees_intro";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "donnees_profils_titre";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "donnees_profils_texte";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "donnees_activites_titre";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "donnees_activites_texte";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "donnees_interets_titre";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "donnees_interets_texte";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "donnees_consentements_titre";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "donnees_consentements_texte";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "donnees_commandes_titre";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "donnees_commandes_texte";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "donnees_soutiens_titre";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "donnees_soutiens_texte";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "donnees_statuts_titre";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "donnees_statuts_texte";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "fin_titre";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "fin_texte";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "message_inscription_ok";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "message_demande_ok";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "message_collaboration_ok";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "message_envoi";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "message_erreur_champs";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "message_erreur_mot_de_passe";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "message_erreur_identifiants";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "message_erreur_non_verifie";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "message_erreur_verrouille";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "message_erreur_limite";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "message_erreur_robot";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "message_erreur_connexion_requise";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "message_erreur_generique";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "opt_nature_information";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "opt_nature_documentaire";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "opt_nature_institutionnelle";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "opt_nature_ouvrages";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "opt_nature_autre";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "opt_collaboration_scientifique";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "opt_collaboration_universitaire";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "opt_collaboration_institutionnelle";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "opt_collaboration_editoriale";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "opt_collaboration_autre";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "opt_interet_recherche";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "opt_interet_droit";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "opt_interet_epistemologie";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "opt_interet_ouvrages";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "opt_interet_autre";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "opt_statut_nouvelle";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "opt_statut_en_cours";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "opt_statut_traitee";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "opt_statut_classee";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "mail_verification_objet";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "mail_verification_corps";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "mail_reinitialisation_objet";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "mail_reinitialisation_corps";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "mail_existant_objet";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "mail_existant_corps";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "mail_service_objet";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "mail_service_corps";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "mail_collaboration_objet";
  ALTER TABLE "contenu_utilisateurs" DROP COLUMN "mail_collaboration_corps";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_seo_titre";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_seo_description";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_tete_surtitre";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_tete_titre";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_tete_intro";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_intro_titre";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_intro_texte";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_carte_compte_titre";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_carte_compte_texte";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_carte_compte_creer";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_carte_compte_connexion";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_carte_services_titre";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_carte_services_texte";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_carte_services_bouton";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_carte_collaborations_titre";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_carte_collaborations_texte";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_carte_collaborations_bouton";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_carte_lecteur_titre";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_carte_lecteur_texte";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_carte_lecteur_bouton";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_carte_donnees_titre";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_carte_donnees_texte";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_carte_donnees_bouton";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_retour";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_inscription_titre";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_inscription_intro";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_inscription_nom";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_inscription_prenoms";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_inscription_email";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_inscription_pays";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_inscription_ville";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_inscription_profession";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_inscription_interet";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_inscription_interet_choisir";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_inscription_mot_de_passe";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_inscription_mot_de_passe_aide";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_inscription_protection";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_inscription_protection_titre";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_inscription_consentement";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_inscription_bouton";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_connexion_titre";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_connexion_email";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_connexion_mot_de_passe";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_connexion_bouton";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_connexion_oubli";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_oubli_titre";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_oubli_bouton";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_oubli_confirmation";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_reinit_titre";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_reinit_champ";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_reinit_bouton";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_reinit_succes";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_reinit_invalide";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_verif_succes";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_verif_invalide";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_moncompte_titre";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_moncompte_identifie";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_moncompte_enregistrer";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_moncompte_enregistre";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_moncompte_deconnexion";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_moncompte_suppression_titre";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_moncompte_suppression_texte";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_moncompte_suppression_mdp";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_moncompte_suppression_bouton";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_moncompte_supprime";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_service_titre";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_service_nom";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_service_email";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_service_nature";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_service_nature_choisir";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_service_message";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_service_bouton";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_collaboration_titre";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_collaboration_nom";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_collaboration_email";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_collaboration_institution";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_collaboration_type";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_collaboration_type_choisir";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_collaboration_presentation";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_collaboration_bouton";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_lecteur_titre";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_lecteur_texte";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_lecteur_demandes";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_lecteur_aucune_demande";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_lecteur_ressources";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_lecteur_aucune_ressource";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_lecteur_col_identifiant";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_lecteur_col_nature";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_lecteur_col_date";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_lecteur_col_statut";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_donnees_titre";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_donnees_intro";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_donnees_profils_titre";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_donnees_profils_texte";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_donnees_activites_titre";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_donnees_activites_texte";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_donnees_interets_titre";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_donnees_interets_texte";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_donnees_consentements_titre";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_donnees_consentements_texte";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_donnees_commandes_titre";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_donnees_commandes_texte";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_donnees_soutiens_titre";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_donnees_soutiens_texte";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_donnees_statuts_titre";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_donnees_statuts_texte";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_fin_titre";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_fin_texte";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_message_inscription_ok";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_message_demande_ok";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_message_collaboration_ok";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_message_envoi";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_message_erreur_champs";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_message_erreur_mot_de_passe";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_message_erreur_identifiants";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_message_erreur_non_verifie";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_message_erreur_verrouille";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_message_erreur_limite";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_message_erreur_robot";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_message_erreur_connexion_requise";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_message_erreur_generique";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_opt_nature_information";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_opt_nature_documentaire";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_opt_nature_institutionnelle";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_opt_nature_ouvrages";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_opt_nature_autre";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_opt_collaboration_scientifique";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_opt_collaboration_universitaire";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_opt_collaboration_institutionnelle";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_opt_collaboration_editoriale";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_opt_collaboration_autre";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_opt_interet_recherche";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_opt_interet_droit";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_opt_interet_epistemologie";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_opt_interet_ouvrages";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_opt_interet_autre";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_opt_statut_nouvelle";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_opt_statut_en_cours";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_opt_statut_traitee";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_opt_statut_classee";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_mail_verification_objet";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_mail_verification_corps";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_mail_reinitialisation_objet";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_mail_reinitialisation_corps";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_mail_existant_objet";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_mail_existant_corps";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_mail_service_objet";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_mail_service_corps";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_mail_collaboration_objet";
  ALTER TABLE "_contenu_utilisateurs_v" DROP COLUMN "version_mail_collaboration_corps";
  ALTER TABLE "contenu_mentions_legales" DROP COLUMN "hero_titre";
  ALTER TABLE "contenu_mentions_legales" DROP COLUMN "avertissement_corps";
  ALTER TABLE "contenu_mentions_legales" DROP COLUMN "texte_corps";
  ALTER TABLE "contenu_mentions_legales" DROP COLUMN "seo_titre";
  ALTER TABLE "contenu_mentions_legales" DROP COLUMN "seo_description";
  ALTER TABLE "_contenu_mentions_legales_v" DROP COLUMN "version_hero_titre";
  ALTER TABLE "_contenu_mentions_legales_v" DROP COLUMN "version_avertissement_corps";
  ALTER TABLE "_contenu_mentions_legales_v" DROP COLUMN "version_texte_corps";
  ALTER TABLE "_contenu_mentions_legales_v" DROP COLUMN "version_seo_titre";
  ALTER TABLE "_contenu_mentions_legales_v" DROP COLUMN "version_seo_description";
  ALTER TABLE "contenu_confidentialite" DROP COLUMN "hero_titre";
  ALTER TABLE "contenu_confidentialite" DROP COLUMN "avertissement_corps";
  ALTER TABLE "contenu_confidentialite" DROP COLUMN "texte_corps";
  ALTER TABLE "contenu_confidentialite" DROP COLUMN "seo_titre";
  ALTER TABLE "contenu_confidentialite" DROP COLUMN "seo_description";
  ALTER TABLE "_contenu_confidentialite_v" DROP COLUMN "version_hero_titre";
  ALTER TABLE "_contenu_confidentialite_v" DROP COLUMN "version_avertissement_corps";
  ALTER TABLE "_contenu_confidentialite_v" DROP COLUMN "version_texte_corps";
  ALTER TABLE "_contenu_confidentialite_v" DROP COLUMN "version_seo_titre";
  ALTER TABLE "_contenu_confidentialite_v" DROP COLUMN "version_seo_description";
  ALTER TABLE "contenu_cgv" DROP COLUMN "hero_titre";
  ALTER TABLE "contenu_cgv" DROP COLUMN "hero_sous_titre";
  ALTER TABLE "contenu_cgv" DROP COLUMN "avertissement_corps";
  ALTER TABLE "contenu_cgv" DROP COLUMN "texte_corps";
  ALTER TABLE "contenu_cgv" DROP COLUMN "seo_titre";
  ALTER TABLE "contenu_cgv" DROP COLUMN "seo_description";
  ALTER TABLE "_contenu_cgv_v" DROP COLUMN "version_hero_titre";
  ALTER TABLE "_contenu_cgv_v" DROP COLUMN "version_hero_sous_titre";
  ALTER TABLE "_contenu_cgv_v" DROP COLUMN "version_avertissement_corps";
  ALTER TABLE "_contenu_cgv_v" DROP COLUMN "version_texte_corps";
  ALTER TABLE "_contenu_cgv_v" DROP COLUMN "version_seo_titre";
  ALTER TABLE "_contenu_cgv_v" DROP COLUMN "version_seo_description";
  ALTER TABLE "contenu_site_navigation_contacts" DROP COLUMN "titre";
  ALTER TABLE "contenu_site_navigation_contacts" DROP COLUMN "texte";
  ALTER TABLE "contenu_site_navigation_contacts" DROP COLUMN "lien";
  ALTER TABLE "contenu_site_navigation_contacts" DROP COLUMN "aria";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "v16_marque_nom";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "v16_marque_devise";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "v16_marque_symbole";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "v16_menu";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "v16_contact_titre";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "v16_contact_intro";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "v16_signature_nom";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "v16_signature_devise";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "v16_auteur";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "v16_lieu";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "acces_aller_au_contenu";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "marque_nom";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "marque_devise";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "marque_logo_aria";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "entete_contact";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "entete_menu_ouvrir";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "entete_menu_fermer";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "entete_nav_aria";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "menu_fronton";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "menu_seuil";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "menu_institution";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "menu_constitution";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "menu_manifeste";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "menu_note_epistemologique";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "menu_ouvrage";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "menu_laboratoire";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "menu_concepts";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "menu_transmission";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "menu_declaration";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "menu_utilisateurs";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "position_sur_total";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "position_precedente_aria";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "position_suivante_aria";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "familles_seuil";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "familles_fondements";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "familles_savoir";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "familles_parcours";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "titre_fronton";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "titre_seuil";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "titre_institution";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "titre_constitution";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "titre_manifeste";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "titre_note_epistemologique";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "titre_ouvrage";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "titre_laboratoire";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "titre_concepts";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "titre_transmission";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "titre_declaration";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "titre_utilisateurs";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "pagination_nav_aria";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "pagination_precedente";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "pagination_suivante";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "pagination_retour_debut";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "sommaire_titre";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "pied_adresse";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "pied_email";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "pied_colonne_seuil";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "pied_fronton";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "pied_mentions";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "pied_lien_mentions_legales";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "pied_lien_confidentialite";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "pied_lien_librairie";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "pied_lien_blog";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "pied_lien_cgv";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "seo_titre_defaut";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "seo_modele_titre";
  ALTER TABLE "contenu_site_navigation" DROP COLUMN "seo_description";
  ALTER TABLE "_contenu_site_navigation_v_version_contacts" DROP COLUMN "titre";
  ALTER TABLE "_contenu_site_navigation_v_version_contacts" DROP COLUMN "texte";
  ALTER TABLE "_contenu_site_navigation_v_version_contacts" DROP COLUMN "lien";
  ALTER TABLE "_contenu_site_navigation_v_version_contacts" DROP COLUMN "aria";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_v16_marque_nom";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_v16_marque_devise";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_v16_marque_symbole";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_v16_menu";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_v16_contact_titre";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_v16_contact_intro";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_v16_signature_nom";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_v16_signature_devise";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_v16_auteur";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_v16_lieu";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_acces_aller_au_contenu";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_marque_nom";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_marque_devise";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_marque_logo_aria";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_entete_contact";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_entete_menu_ouvrir";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_entete_menu_fermer";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_entete_nav_aria";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_menu_fronton";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_menu_seuil";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_menu_institution";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_menu_constitution";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_menu_manifeste";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_menu_note_epistemologique";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_menu_ouvrage";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_menu_laboratoire";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_menu_concepts";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_menu_transmission";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_menu_declaration";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_menu_utilisateurs";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_position_sur_total";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_position_precedente_aria";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_position_suivante_aria";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_familles_seuil";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_familles_fondements";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_familles_savoir";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_familles_parcours";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_titre_fronton";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_titre_seuil";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_titre_institution";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_titre_constitution";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_titre_manifeste";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_titre_note_epistemologique";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_titre_ouvrage";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_titre_laboratoire";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_titre_concepts";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_titre_transmission";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_titre_declaration";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_titre_utilisateurs";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_pagination_nav_aria";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_pagination_precedente";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_pagination_suivante";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_pagination_retour_debut";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_sommaire_titre";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_pied_adresse";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_pied_email";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_pied_colonne_seuil";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_pied_fronton";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_pied_mentions";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_pied_lien_mentions_legales";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_pied_lien_confidentialite";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_pied_lien_librairie";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_pied_lien_blog";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_pied_lien_cgv";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_seo_titre_defaut";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_seo_modele_titre";
  ALTER TABLE "_contenu_site_navigation_v" DROP COLUMN "version_seo_description";
  ALTER TABLE "contenu_site_interface_boucle_etapes" DROP COLUMN "repere";
  ALTER TABLE "contenu_site_interface_boucle_etapes" DROP COLUMN "texte";
  ALTER TABLE "contenu_site_interface_commander_etapes_paiement" DROP COLUMN "texte";
  ALTER TABLE "contenu_site_interface_commander_etapes_devis" DROP COLUMN "texte";
  ALTER TABLE "contenu_site_interface_commander_moyens" DROP COLUMN "titre";
  ALTER TABLE "contenu_site_interface_commander_moyens" DROP COLUMN "detail";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "sommaire_titre";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "badge_acces_libre";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "badge_dans_ouvrage";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "fil_ariane_aria";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "concept_definition";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "concept_portee";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "ressource_debloque";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "ressource_en_preparation";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "ressource_classification";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "ressource_volume";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "ressource_statut";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "ressource_soumission";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "ressource_resume_suffixe";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "ressource_concepts_mobilises";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "ressource_telecharger";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "ressource_bientot";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "ressource_reserve_titre";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "ressource_reserve";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "ressource_saisir_code";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "niveau_module_i";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "niveau_module_ii";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "niveau_module_iii";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "niveau_inconnu";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "boucle_aria";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "boucle_ici";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "boucle_legende";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "code_copier";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "code_copie";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "legal_fil_accueil";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "comparaison_legende";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "comparaison_comparer";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "comparaison_public_cible";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "comparaison_duree";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "comparaison_prerequis";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "comparaison_regime_b2b";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "comparaison_regime_b2c";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "comparaison_acces";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "comparaison_programme";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "comparaison_tarifs";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "comparaison_programme_ouvrir";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "comparaison_programme_fermer";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "comparaison_livrables";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "comparaison_onglets_aria";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "commander_seo_titre";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "commander_seo_description";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "commander_fil_transmission";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "commander_duree";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "commander_prerequis";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "commander_ce_que_vous_recevez";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "commander_voir_programme";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "commander_bientot_titre";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "commander_bientot_texte";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "commander_bientot_lien";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "commander_formulaire_titre";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "commander_devis_titre";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "commander_apres_demande";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "commander_paiement_securise";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "commander_question";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "commander_question_lien";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "confirmation_seo_titre";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "confirmation_fil_transmission";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "confirmation_fil_confirmation";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "confirmation_introuvable_titre";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "confirmation_introuvable_texte";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "confirmation_devis_titre";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "confirmation_devis_texte";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "confirmation_confirmee_titre";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "confirmation_confirmee_texte";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "confirmation_votre_code";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "confirmation_acceder_laboratoire";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "confirmation_attente_titre";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "confirmation_attente_texte";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "erreur404_surtitre";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "erreur404_titre";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "erreur404_texte";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "erreur404_accueil";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "erreur404_tomes";
  ALTER TABLE "contenu_site_interface" DROP COLUMN "erreur404_plan";
  ALTER TABLE "_contenu_site_interface_v_version_boucle_etapes" DROP COLUMN "repere";
  ALTER TABLE "_contenu_site_interface_v_version_boucle_etapes" DROP COLUMN "texte";
  ALTER TABLE "_contenu_site_interface_v_version_commander_etapes_paiement" DROP COLUMN "texte";
  ALTER TABLE "_contenu_site_interface_v_version_commander_etapes_devis" DROP COLUMN "texte";
  ALTER TABLE "_contenu_site_interface_v_version_commander_moyens" DROP COLUMN "titre";
  ALTER TABLE "_contenu_site_interface_v_version_commander_moyens" DROP COLUMN "detail";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_sommaire_titre";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_badge_acces_libre";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_badge_dans_ouvrage";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_fil_ariane_aria";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_concept_definition";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_concept_portee";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_ressource_debloque";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_ressource_en_preparation";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_ressource_classification";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_ressource_volume";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_ressource_statut";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_ressource_soumission";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_ressource_resume_suffixe";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_ressource_concepts_mobilises";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_ressource_telecharger";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_ressource_bientot";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_ressource_reserve_titre";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_ressource_reserve";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_ressource_saisir_code";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_niveau_module_i";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_niveau_module_ii";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_niveau_module_iii";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_niveau_inconnu";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_boucle_aria";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_boucle_ici";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_boucle_legende";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_code_copier";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_code_copie";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_legal_fil_accueil";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_comparaison_legende";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_comparaison_comparer";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_comparaison_public_cible";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_comparaison_duree";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_comparaison_prerequis";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_comparaison_regime_b2b";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_comparaison_regime_b2c";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_comparaison_acces";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_comparaison_programme";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_comparaison_tarifs";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_comparaison_programme_ouvrir";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_comparaison_programme_fermer";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_comparaison_livrables";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_comparaison_onglets_aria";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_commander_seo_titre";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_commander_seo_description";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_commander_fil_transmission";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_commander_duree";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_commander_prerequis";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_commander_ce_que_vous_recevez";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_commander_voir_programme";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_commander_bientot_titre";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_commander_bientot_texte";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_commander_bientot_lien";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_commander_formulaire_titre";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_commander_devis_titre";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_commander_apres_demande";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_commander_paiement_securise";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_commander_question";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_commander_question_lien";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_confirmation_seo_titre";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_confirmation_fil_transmission";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_confirmation_fil_confirmation";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_confirmation_introuvable_titre";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_confirmation_introuvable_texte";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_confirmation_devis_titre";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_confirmation_devis_texte";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_confirmation_confirmee_titre";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_confirmation_confirmee_texte";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_confirmation_votre_code";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_confirmation_acceder_laboratoire";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_confirmation_attente_titre";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_confirmation_attente_texte";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_erreur404_surtitre";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_erreur404_titre";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_erreur404_texte";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_erreur404_accueil";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_erreur404_tomes";
  ALTER TABLE "_contenu_site_interface_v" DROP COLUMN "version_erreur404_plan";
  ALTER TABLE "contenu_site_formulaires_pays" DROP COLUMN "code";
  ALTER TABLE "contenu_site_formulaires_pays" DROP COLUMN "libelle";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "commun_nom";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "commun_email";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "commun_organisation";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "commun_champ_obligatoire";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "commun_erreur";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "commun_indisponible";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "contact_facultatif";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "contact_objet";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "contact_message";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "contact_consentement";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "contact_envoi";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "contact_bouton";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "contact_succes_titre";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "contact_succes_texte";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "inscription_regime_choix";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "inscription_regime";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "inscription_regime_b2b";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "inscription_regime_b2c";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "inscription_telephone";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "inscription_telephone_exemple";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "inscription_pays";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "inscription_consentement";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "inscription_recapitulatif";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "inscription_paiement_securise";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "inscription_traitement";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "inscription_payer";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "inscription_devis";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "acces_code";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "acces_exemple";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "acces_verification";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "acces_debloquer";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "acces_actif";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "acces_retirer";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "acces_erreur";
  ALTER TABLE "contenu_site_formulaires" DROP COLUMN "acces_indisponible";
  ALTER TABLE "_contenu_site_formulaires_v_version_pays" DROP COLUMN "code";
  ALTER TABLE "_contenu_site_formulaires_v_version_pays" DROP COLUMN "libelle";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_commun_nom";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_commun_email";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_commun_organisation";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_commun_champ_obligatoire";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_commun_erreur";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_commun_indisponible";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_contact_facultatif";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_contact_objet";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_contact_message";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_contact_consentement";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_contact_envoi";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_contact_bouton";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_contact_succes_titre";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_contact_succes_texte";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_inscription_regime_choix";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_inscription_regime";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_inscription_regime_b2b";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_inscription_regime_b2c";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_inscription_telephone";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_inscription_telephone_exemple";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_inscription_pays";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_inscription_consentement";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_inscription_recapitulatif";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_inscription_paiement_securise";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_inscription_traitement";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_inscription_payer";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_inscription_devis";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_acces_code";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_acces_exemple";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_acces_verification";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_acces_debloquer";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_acces_actif";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_acces_retirer";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_acces_erreur";
  ALTER TABLE "_contenu_site_formulaires_v" DROP COLUMN "version_acces_indisponible";
  ALTER TABLE "contenu_site_lecture" DROP COLUMN "seo_tome_titre";
  ALTER TABLE "contenu_site_lecture" DROP COLUMN "seo_tome_description";
  ALTER TABLE "contenu_site_lecture" DROP COLUMN "seo_texte_titre";
  ALTER TABLE "contenu_site_lecture" DROP COLUMN "seo_texte_description";
  ALTER TABLE "contenu_site_lecture" DROP COLUMN "sommaire_surtitre";
  ALTER TABLE "contenu_site_lecture" DROP COLUMN "sommaire_commencer";
  ALTER TABLE "contenu_site_lecture" DROP COLUMN "sommaire_compteur";
  ALTER TABLE "contenu_site_lecture" DROP COLUMN "sommaire_plan_titre";
  ALTER TABLE "contenu_site_lecture" DROP COLUMN "sommaire_lire_integral";
  ALTER TABLE "contenu_site_lecture" DROP COLUMN "sommaire_plan_note";
  ALTER TABLE "contenu_site_lecture" DROP COLUMN "texte_position";
  ALTER TABLE "contenu_site_lecture" DROP COLUMN "texte_duree";
  ALTER TABLE "contenu_site_lecture" DROP COLUMN "rail_sommaire";
  ALTER TABLE "contenu_site_lecture" DROP COLUMN "navigation_aria";
  ALTER TABLE "contenu_site_lecture" DROP COLUMN "navigation_ouvrages";
  ALTER TABLE "contenu_site_lecture" DROP COLUMN "navigation_suivant_titre";
  ALTER TABLE "contenu_site_lecture" DROP COLUMN "navigation_precedent";
  ALTER TABLE "contenu_site_lecture" DROP COLUMN "citer_titre";
  ALTER TABLE "contenu_site_lecture" DROP COLUMN "citer_reference";
  ALTER TABLE "contenu_site_lecture" DROP COLUMN "citer_copier";
  ALTER TABLE "contenu_site_lecture" DROP COLUMN "citer_copiee";
  ALTER TABLE "contenu_site_lecture" DROP COLUMN "acquerir_bouton";
  ALTER TABLE "contenu_site_lecture" DROP COLUMN "acquerir_nouvel_onglet";
  ALTER TABLE "contenu_site_lecture" DROP COLUMN "acquerir_paiement";
  ALTER TABLE "_contenu_site_lecture_v" DROP COLUMN "version_seo_tome_titre";
  ALTER TABLE "_contenu_site_lecture_v" DROP COLUMN "version_seo_tome_description";
  ALTER TABLE "_contenu_site_lecture_v" DROP COLUMN "version_seo_texte_titre";
  ALTER TABLE "_contenu_site_lecture_v" DROP COLUMN "version_seo_texte_description";
  ALTER TABLE "_contenu_site_lecture_v" DROP COLUMN "version_sommaire_surtitre";
  ALTER TABLE "_contenu_site_lecture_v" DROP COLUMN "version_sommaire_commencer";
  ALTER TABLE "_contenu_site_lecture_v" DROP COLUMN "version_sommaire_compteur";
  ALTER TABLE "_contenu_site_lecture_v" DROP COLUMN "version_sommaire_plan_titre";
  ALTER TABLE "_contenu_site_lecture_v" DROP COLUMN "version_sommaire_lire_integral";
  ALTER TABLE "_contenu_site_lecture_v" DROP COLUMN "version_sommaire_plan_note";
  ALTER TABLE "_contenu_site_lecture_v" DROP COLUMN "version_texte_position";
  ALTER TABLE "_contenu_site_lecture_v" DROP COLUMN "version_texte_duree";
  ALTER TABLE "_contenu_site_lecture_v" DROP COLUMN "version_rail_sommaire";
  ALTER TABLE "_contenu_site_lecture_v" DROP COLUMN "version_navigation_aria";
  ALTER TABLE "_contenu_site_lecture_v" DROP COLUMN "version_navigation_ouvrages";
  ALTER TABLE "_contenu_site_lecture_v" DROP COLUMN "version_navigation_suivant_titre";
  ALTER TABLE "_contenu_site_lecture_v" DROP COLUMN "version_navigation_precedent";
  ALTER TABLE "_contenu_site_lecture_v" DROP COLUMN "version_citer_titre";
  ALTER TABLE "_contenu_site_lecture_v" DROP COLUMN "version_citer_reference";
  ALTER TABLE "_contenu_site_lecture_v" DROP COLUMN "version_citer_copier";
  ALTER TABLE "_contenu_site_lecture_v" DROP COLUMN "version_citer_copiee";
  ALTER TABLE "_contenu_site_lecture_v" DROP COLUMN "version_acquerir_bouton";
  ALTER TABLE "_contenu_site_lecture_v" DROP COLUMN "version_acquerir_nouvel_onglet";
  ALTER TABLE "_contenu_site_lecture_v" DROP COLUMN "version_acquerir_paiement";
  ALTER TABLE "recueils_tome_i_presentation" DROP COLUMN "texte";
  ALTER TABLE "recueils_tome_i_parties" DROP COLUMN "titre";
  ALTER TABLE "recueils_tome_i_parties" DROP COLUMN "description";
  ALTER TABLE "recueils_tome_i_plan" DROP COLUMN "titre";
  ALTER TABLE "recueils_tome_i_plan" DROP COLUMN "libre";
  ALTER TABLE "recueils_tome_ii_presentation" DROP COLUMN "texte";
  ALTER TABLE "recueils_tome_ii_parties" DROP COLUMN "titre";
  ALTER TABLE "recueils_tome_ii_parties" DROP COLUMN "description";
  ALTER TABLE "recueils_tome_ii_plan" DROP COLUMN "titre";
  ALTER TABLE "recueils_tome_ii_plan" DROP COLUMN "libre";
  ALTER TABLE "recueils" DROP COLUMN "tome_i_etiquette";
  ALTER TABLE "recueils" DROP COLUMN "tome_i_titre";
  ALTER TABLE "recueils" DROP COLUMN "tome_i_sous_titre";
  ALTER TABLE "recueils" DROP COLUMN "tome_ii_etiquette";
  ALTER TABLE "recueils" DROP COLUMN "tome_ii_titre";
  ALTER TABLE "recueils" DROP COLUMN "tome_ii_sous_titre";
  ALTER TABLE "_recueils_v_version_tome_i_presentation" DROP COLUMN "texte";
  ALTER TABLE "_recueils_v_version_tome_i_parties" DROP COLUMN "titre";
  ALTER TABLE "_recueils_v_version_tome_i_parties" DROP COLUMN "description";
  ALTER TABLE "_recueils_v_version_tome_i_plan" DROP COLUMN "titre";
  ALTER TABLE "_recueils_v_version_tome_i_plan" DROP COLUMN "libre";
  ALTER TABLE "_recueils_v_version_tome_ii_presentation" DROP COLUMN "texte";
  ALTER TABLE "_recueils_v_version_tome_ii_parties" DROP COLUMN "titre";
  ALTER TABLE "_recueils_v_version_tome_ii_parties" DROP COLUMN "description";
  ALTER TABLE "_recueils_v_version_tome_ii_plan" DROP COLUMN "titre";
  ALTER TABLE "_recueils_v_version_tome_ii_plan" DROP COLUMN "libre";
  ALTER TABLE "_recueils_v" DROP COLUMN "version_tome_i_etiquette";
  ALTER TABLE "_recueils_v" DROP COLUMN "version_tome_i_titre";
  ALTER TABLE "_recueils_v" DROP COLUMN "version_tome_i_sous_titre";
  ALTER TABLE "_recueils_v" DROP COLUMN "version_tome_ii_etiquette";
  ALTER TABLE "_recueils_v" DROP COLUMN "version_tome_ii_titre";
  ALTER TABLE "_recueils_v" DROP COLUMN "version_tome_ii_sous_titre";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "ouvrages_bibliographie_locales" CASCADE;
  DROP TABLE "ouvrages_locales" CASCADE;
  DROP TABLE "modules_sessions_points_locales" CASCADE;
  DROP TABLE "modules_sessions_locales" CASCADE;
  DROP TABLE "modules_livrables_locales" CASCADE;
  DROP TABLE "modules_locales" CASCADE;
  DROP TABLE "ressources_resume_locales" CASCADE;
  DROP TABLE "ressources_concepts_mobilises_locales" CASCADE;
  DROP TABLE "ressources_locales" CASCADE;
  DROP TABLE "strates_locales" CASCADE;
  DROP TABLE "concepts_locales" CASCADE;
  DROP TABLE "autorites_locales" CASCADE;
  DROP TABLE "textes_lecture_blocks_paragraphe_locales" CASCADE;
  DROP TABLE "textes_lecture_blocks_intertitre_locales" CASCADE;
  DROP TABLE "textes_lecture_blocks_formule_locales" CASCADE;
  DROP TABLE "textes_lecture_blocks_liste_items_locales" CASCADE;
  DROP TABLE "textes_lecture_blocks_citation_locales" CASCADE;
  DROP TABLE "textes_lecture_blocks_note_locales" CASCADE;
  DROP TABLE "textes_lecture_locales" CASCADE;
  DROP TABLE "articles_locales" CASCADE;
  DROP TABLE "medias_locales" CASCADE;
  DROP TABLE "contenu_fronton_locales" CASCADE;
  DROP TABLE "_contenu_fronton_v_locales" CASCADE;
  DROP TABLE "contenu_accueil_tomes_locales" CASCADE;
  DROP TABLE "contenu_accueil_locales" CASCADE;
  DROP TABLE "_contenu_accueil_v_version_tomes_locales" CASCADE;
  DROP TABLE "_contenu_accueil_v_locales" CASCADE;
  DROP TABLE "contenu_manifeste_locales" CASCADE;
  DROP TABLE "_contenu_manifeste_v_locales" CASCADE;
  DROP TABLE "contenu_declaration_locales" CASCADE;
  DROP TABLE "_contenu_declaration_v_locales" CASCADE;
  DROP TABLE "contenu_constitution_articles_methode_locales" CASCADE;
  DROP TABLE "contenu_constitution_locales" CASCADE;
  DROP TABLE "_contenu_constitution_v_version_articles_methode_locales" CASCADE;
  DROP TABLE "_contenu_constitution_v_locales" CASCADE;
  DROP TABLE "contenu_institution_cartes_niveaux_locales" CASCADE;
  DROP TABLE "contenu_institution_locales" CASCADE;
  DROP TABLE "_contenu_institution_v_version_cartes_niveaux_locales" CASCADE;
  DROP TABLE "_contenu_institution_v_locales" CASCADE;
  DROP TABLE "contenu_note_epistemologique_canon_sept_principes_locales" CASCADE;
  DROP TABLE "contenu_note_epistemologique_locales" CASCADE;
  DROP TABLE "_contenu_note_epistemologique_v_version_canon_sept_principes_locales" CASCADE;
  DROP TABLE "_contenu_note_epistemologique_v_locales" CASCADE;
  DROP TABLE "contenu_concepts_v16_plans_paragraphes_locales" CASCADE;
  DROP TABLE "contenu_concepts_v16_plans_locales" CASCADE;
  DROP TABLE "contenu_concepts_v16_socle_paragraphes_locales" CASCADE;
  DROP TABLE "contenu_concepts_v16_socle_locales" CASCADE;
  DROP TABLE "contenu_concepts_v16_mesure_paragraphes_locales" CASCADE;
  DROP TABLE "contenu_concepts_v16_mesure_locales" CASCADE;
  DROP TABLE "contenu_concepts_v16_juridique_paragraphes_locales" CASCADE;
  DROP TABLE "contenu_concepts_v16_juridique_locales" CASCADE;
  DROP TABLE "contenu_concepts_v16_operateurs_locales" CASCADE;
  DROP TABLE "contenu_concepts_locales" CASCADE;
  DROP TABLE "_contenu_concepts_v_version_v16_plans_paragraphes_locales" CASCADE;
  DROP TABLE "_contenu_concepts_v_version_v16_plans_locales" CASCADE;
  DROP TABLE "_contenu_concepts_v_version_v16_socle_paragraphes_locales" CASCADE;
  DROP TABLE "_contenu_concepts_v_version_v16_socle_locales" CASCADE;
  DROP TABLE "_contenu_concepts_v_version_v16_mesure_paragraphes_locales" CASCADE;
  DROP TABLE "_contenu_concepts_v_version_v16_mesure_locales" CASCADE;
  DROP TABLE "_contenu_concepts_v_version_v16_juridique_paragraphes_locales" CASCADE;
  DROP TABLE "_contenu_concepts_v_version_v16_juridique_locales" CASCADE;
  DROP TABLE "_contenu_concepts_v_version_v16_operateurs_locales" CASCADE;
  DROP TABLE "_contenu_concepts_v_locales" CASCADE;
  DROP TABLE "contenu_ouvrage_locales" CASCADE;
  DROP TABLE "_contenu_ouvrage_v_locales" CASCADE;
  DROP TABLE "contenu_librairie_locales" CASCADE;
  DROP TABLE "_contenu_librairie_v_locales" CASCADE;
  DROP TABLE "contenu_blog_locales" CASCADE;
  DROP TABLE "_contenu_blog_v_locales" CASCADE;
  DROP TABLE "contenu_laboratoire_v16_requetes_paragraphes_locales" CASCADE;
  DROP TABLE "contenu_laboratoire_v16_requetes_locales" CASCADE;
  DROP TABLE "contenu_laboratoire_v16_fondements_paragraphes_locales" CASCADE;
  DROP TABLE "contenu_laboratoire_v16_fondements_locales" CASCADE;
  DROP TABLE "contenu_laboratoire_v16_notions_locales" CASCADE;
  DROP TABLE "contenu_laboratoire_v16_operateurs_paragraphes_locales" CASCADE;
  DROP TABLE "contenu_laboratoire_v16_operateurs_locales" CASCADE;
  DROP TABLE "contenu_laboratoire_locales" CASCADE;
  DROP TABLE "_contenu_laboratoire_v_version_v16_requetes_paragraphes_locales" CASCADE;
  DROP TABLE "_contenu_laboratoire_v_version_v16_requetes_locales" CASCADE;
  DROP TABLE "_contenu_laboratoire_v_version_v16_fondements_paragraphes_locales" CASCADE;
  DROP TABLE "_contenu_laboratoire_v_version_v16_fondements_locales" CASCADE;
  DROP TABLE "_contenu_laboratoire_v_version_v16_notions_locales" CASCADE;
  DROP TABLE "_contenu_laboratoire_v_version_v16_operateurs_paragraphes_locales" CASCADE;
  DROP TABLE "_contenu_laboratoire_v_version_v16_operateurs_locales" CASCADE;
  DROP TABLE "_contenu_laboratoire_v_locales" CASCADE;
  DROP TABLE "contenu_transmission_v16_supports_paragraphes_locales" CASCADE;
  DROP TABLE "contenu_transmission_v16_supports_locales" CASCADE;
  DROP TABLE "contenu_transmission_v16_atlas_paragraphes_locales" CASCADE;
  DROP TABLE "contenu_transmission_v16_atlas_locales" CASCADE;
  DROP TABLE "contenu_transmission_v16_bibliotheques_paragraphes_locales" CASCADE;
  DROP TABLE "contenu_transmission_v16_bibliotheques_locales" CASCADE;
  DROP TABLE "contenu_transmission_locales" CASCADE;
  DROP TABLE "_contenu_transmission_v_version_v16_supports_paragraphes_locales" CASCADE;
  DROP TABLE "_contenu_transmission_v_version_v16_supports_locales" CASCADE;
  DROP TABLE "_contenu_transmission_v_version_v16_atlas_paragraphes_locales" CASCADE;
  DROP TABLE "_contenu_transmission_v_version_v16_atlas_locales" CASCADE;
  DROP TABLE "_contenu_transmission_v_version_v16_bibliotheques_paragraphes_locales" CASCADE;
  DROP TABLE "_contenu_transmission_v_version_v16_bibliotheques_locales" CASCADE;
  DROP TABLE "_contenu_transmission_v_locales" CASCADE;
  DROP TABLE "contenu_utilisateurs_locales" CASCADE;
  DROP TABLE "_contenu_utilisateurs_v_locales" CASCADE;
  DROP TABLE "contenu_mentions_legales_locales" CASCADE;
  DROP TABLE "_contenu_mentions_legales_v_locales" CASCADE;
  DROP TABLE "contenu_confidentialite_locales" CASCADE;
  DROP TABLE "_contenu_confidentialite_v_locales" CASCADE;
  DROP TABLE "contenu_cgv_locales" CASCADE;
  DROP TABLE "_contenu_cgv_v_locales" CASCADE;
  DROP TABLE "contenu_site_navigation_contacts_locales" CASCADE;
  DROP TABLE "contenu_site_navigation_locales" CASCADE;
  DROP TABLE "_contenu_site_navigation_v_version_contacts_locales" CASCADE;
  DROP TABLE "_contenu_site_navigation_v_locales" CASCADE;
  DROP TABLE "contenu_site_interface_boucle_etapes_locales" CASCADE;
  DROP TABLE "contenu_site_interface_commander_etapes_paiement_locales" CASCADE;
  DROP TABLE "contenu_site_interface_commander_etapes_devis_locales" CASCADE;
  DROP TABLE "contenu_site_interface_commander_moyens_locales" CASCADE;
  DROP TABLE "contenu_site_interface_locales" CASCADE;
  DROP TABLE "_contenu_site_interface_v_version_boucle_etapes_locales" CASCADE;
  DROP TABLE "_contenu_site_interface_v_version_commander_etapes_paiement_locales" CASCADE;
  DROP TABLE "_contenu_site_interface_v_version_commander_etapes_devis_locales" CASCADE;
  DROP TABLE "_contenu_site_interface_v_version_commander_moyens_locales" CASCADE;
  DROP TABLE "_contenu_site_interface_v_locales" CASCADE;
  DROP TABLE "contenu_site_formulaires_pays_locales" CASCADE;
  DROP TABLE "contenu_site_formulaires_locales" CASCADE;
  DROP TABLE "_contenu_site_formulaires_v_version_pays_locales" CASCADE;
  DROP TABLE "_contenu_site_formulaires_v_locales" CASCADE;
  DROP TABLE "contenu_site_lecture_locales" CASCADE;
  DROP TABLE "_contenu_site_lecture_v_locales" CASCADE;
  DROP TABLE "recueils_tome_i_presentation_locales" CASCADE;
  DROP TABLE "recueils_tome_i_parties_locales" CASCADE;
  DROP TABLE "recueils_tome_i_plan_locales" CASCADE;
  DROP TABLE "recueils_tome_ii_presentation_locales" CASCADE;
  DROP TABLE "recueils_tome_ii_parties_locales" CASCADE;
  DROP TABLE "recueils_tome_ii_plan_locales" CASCADE;
  DROP TABLE "recueils_locales" CASCADE;
  DROP TABLE "_recueils_v_version_tome_i_presentation_locales" CASCADE;
  DROP TABLE "_recueils_v_version_tome_i_parties_locales" CASCADE;
  DROP TABLE "_recueils_v_version_tome_i_plan_locales" CASCADE;
  DROP TABLE "_recueils_v_version_tome_ii_presentation_locales" CASCADE;
  DROP TABLE "_recueils_v_version_tome_ii_parties_locales" CASCADE;
  DROP TABLE "_recueils_v_version_tome_ii_plan_locales" CASCADE;
  DROP TABLE "_recueils_v_locales" CASCADE;
  ALTER TABLE "ouvrages_bibliographie" ADD COLUMN "libelle" varchar NOT NULL;
  ALTER TABLE "ouvrages_bibliographie" ADD COLUMN "valeur" varchar NOT NULL;
  ALTER TABLE "ouvrages" ADD COLUMN "titre_complet" varchar NOT NULL;
  ALTER TABLE "ouvrages" ADD COLUMN "sous_titre" varchar;
  ALTER TABLE "ouvrages" ADD COLUMN "auteur" varchar DEFAULT 'Gaudéric MAMBOU — Juriste, Chercheur indépendant en épistémologie juridique' NOT NULL;
  ALTER TABLE "ouvrages" ADD COLUMN "numerique_note_interne" varchar;
  ALTER TABLE "ouvrages" ADD COLUMN "imprime_delai_production" varchar;
  ALTER TABLE "ouvrages" ADD COLUMN "conditions_numerique" varchar;
  ALTER TABLE "ouvrages" ADD COLUMN "conditions_imprime" varchar;
  ALTER TABLE "ouvrages" ADD COLUMN "conditions_livraison" varchar;
  ALTER TABLE "modules_sessions_points" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "modules_sessions" ADD COLUMN "titre" varchar NOT NULL;
  ALTER TABLE "modules_livrables" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "modules" ADD COLUMN "titre" varchar NOT NULL;
  ALTER TABLE "modules" ADD COLUMN "public_cible" varchar NOT NULL;
  ALTER TABLE "modules" ADD COLUMN "duree" varchar NOT NULL;
  ALTER TABLE "modules" ADD COLUMN "prerequis" varchar NOT NULL;
  ALTER TABLE "modules" ADD COLUMN "tarif_devis" varchar;
  ALTER TABLE "modules" ADD COLUMN "cta_label" varchar NOT NULL;
  ALTER TABLE "ressources_resume" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "ressources_concepts_mobilises" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "ressources" ADD COLUMN "reference" varchar NOT NULL;
  ALTER TABLE "ressources" ADD COLUMN "titre" varchar NOT NULL;
  ALTER TABLE "ressources" ADD COLUMN "classification" varchar NOT NULL;
  ALTER TABLE "ressources" ADD COLUMN "volume" varchar NOT NULL;
  ALTER TABLE "ressources" ADD COLUMN "statut" varchar NOT NULL;
  ALTER TABLE "ressources" ADD COLUMN "soumission" varchar;
  ALTER TABLE "ressources" ADD COLUMN "resume_label" varchar NOT NULL;
  ALTER TABLE "strates" ADD COLUMN "titre" varchar NOT NULL;
  ALTER TABLE "strates" ADD COLUMN "sous_titre" varchar NOT NULL;
  ALTER TABLE "concepts" ADD COLUMN "titre" varchar NOT NULL;
  ALTER TABLE "concepts" ADD COLUMN "definition" varchar NOT NULL;
  ALTER TABLE "concepts" ADD COLUMN "portee" varchar NOT NULL;
  ALTER TABLE "autorites" ADD COLUMN "nom" varchar NOT NULL;
  ALTER TABLE "autorites" ADD COLUMN "pays" varchar NOT NULL;
  ALTER TABLE "autorites" ADD COLUMN "apport" varchar NOT NULL;
  ALTER TABLE "textes_lecture_blocks_paragraphe" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "textes_lecture_blocks_intertitre" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "textes_lecture_blocks_formule" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "textes_lecture_blocks_liste_items" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "textes_lecture_blocks_citation" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "textes_lecture_blocks_citation" ADD COLUMN "source" varchar;
  ALTER TABLE "textes_lecture_blocks_note" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "textes_lecture" ADD COLUMN "titre" varchar NOT NULL;
  ALTER TABLE "textes_lecture" ADD COLUMN "sous_titre" varchar;
  ALTER TABLE "textes_lecture" ADD COLUMN "etiquette" varchar;
  ALTER TABLE "textes_lecture" ADD COLUMN "extrait" varchar;
  ALTER TABLE "textes_lecture" ADD COLUMN "exergue" varchar;
  ALTER TABLE "textes_lecture" ADD COLUMN "exergue_source" varchar;
  ALTER TABLE "articles" ADD COLUMN "titre" varchar NOT NULL;
  ALTER TABLE "articles" ADD COLUMN "chapo" varchar NOT NULL;
  ALTER TABLE "articles" ADD COLUMN "corps" jsonb NOT NULL;
  ALTER TABLE "articles" ADD COLUMN "auteur" varchar;
  ALTER TABLE "medias" ADD COLUMN "alt" varchar NOT NULL;
  ALTER TABLE "contenu_fronton" ADD COLUMN "seo_titre" varchar;
  ALTER TABLE "contenu_fronton" ADD COLUMN "seo_description" varchar;
  ALTER TABLE "contenu_fronton" ADD COLUMN "titre" varchar;
  ALTER TABLE "contenu_fronton" ADD COLUMN "dedicace_1" varchar;
  ALTER TABLE "contenu_fronton" ADD COLUMN "dedicace_2" varchar;
  ALTER TABLE "contenu_fronton" ADD COLUMN "dedicace_3" varchar;
  ALTER TABLE "contenu_fronton" ADD COLUMN "embleme_alt" varchar;
  ALTER TABLE "contenu_fronton" ADD COLUMN "pyramide_alt" varchar;
  ALTER TABLE "contenu_fronton" ADD COLUMN "thebes_titre" varchar;
  ALTER TABLE "contenu_fronton" ADD COLUMN "thebes_aria" varchar;
  ALTER TABLE "contenu_fronton" ADD COLUMN "balance_alt" varchar;
  ALTER TABLE "contenu_fronton" ADD COLUMN "blog_surtitre" varchar;
  ALTER TABLE "contenu_fronton" ADD COLUMN "blog_titre" varchar;
  ALTER TABLE "contenu_fronton" ADD COLUMN "blog_lire" varchar;
  ALTER TABLE "contenu_fronton" ADD COLUMN "blog_tous" varchar;
  ALTER TABLE "_contenu_fronton_v" ADD COLUMN "version_seo_titre" varchar;
  ALTER TABLE "_contenu_fronton_v" ADD COLUMN "version_seo_description" varchar;
  ALTER TABLE "_contenu_fronton_v" ADD COLUMN "version_titre" varchar;
  ALTER TABLE "_contenu_fronton_v" ADD COLUMN "version_dedicace_1" varchar;
  ALTER TABLE "_contenu_fronton_v" ADD COLUMN "version_dedicace_2" varchar;
  ALTER TABLE "_contenu_fronton_v" ADD COLUMN "version_dedicace_3" varchar;
  ALTER TABLE "_contenu_fronton_v" ADD COLUMN "version_embleme_alt" varchar;
  ALTER TABLE "_contenu_fronton_v" ADD COLUMN "version_pyramide_alt" varchar;
  ALTER TABLE "_contenu_fronton_v" ADD COLUMN "version_thebes_titre" varchar;
  ALTER TABLE "_contenu_fronton_v" ADD COLUMN "version_thebes_aria" varchar;
  ALTER TABLE "_contenu_fronton_v" ADD COLUMN "version_balance_alt" varchar;
  ALTER TABLE "_contenu_fronton_v" ADD COLUMN "version_blog_surtitre" varchar;
  ALTER TABLE "_contenu_fronton_v" ADD COLUMN "version_blog_titre" varchar;
  ALTER TABLE "_contenu_fronton_v" ADD COLUMN "version_blog_lire" varchar;
  ALTER TABLE "_contenu_fronton_v" ADD COLUMN "version_blog_tous" varchar;
  ALTER TABLE "contenu_accueil_tomes" ADD COLUMN "etiquette" varchar;
  ALTER TABLE "contenu_accueil_tomes" ADD COLUMN "designation" varchar;
  ALTER TABLE "contenu_accueil_tomes" ADD COLUMN "titre" varchar;
  ALTER TABLE "contenu_accueil_tomes" ADD COLUMN "texte" varchar;
  ALTER TABLE "contenu_accueil_tomes" ADD COLUMN "signature" varchar;
  ALTER TABLE "contenu_accueil_tomes" ADD COLUMN "bouton" varchar;
  ALTER TABLE "contenu_accueil_tomes" ADD COLUMN "lien" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "seo_titre" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "seo_description" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "entree_eyebrow" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "entree_diptyque" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "entree_bouton_tome_i" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "entree_bouton_tome_ii" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "entree_bouton_architecture" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "entree_signature_auteur" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "entree_signature_lieu" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "introduction_lead" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "diagnostic_tag" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "diagnostic_titre" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "diagnostic_corps" jsonb;
  ALTER TABLE "contenu_accueil" ADD COLUMN "ellipse_titre" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "ellipse_texte" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "ellipse_equation" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "ellipse_suite" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "rupture_titre" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "rupture_corps" jsonb;
  ALTER TABLE "contenu_accueil" ADD COLUMN "socle_tag" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "socle_titre" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "socle_corps" jsonb;
  ALTER TABLE "contenu_accueil" ADD COLUMN "socle_bouton" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "science_tag" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "science_titre" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "science_corps" jsonb;
  ALTER TABLE "contenu_accueil" ADD COLUMN "science_equation_1" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "science_mesure" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "science_equation_2" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "science_bouton" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "diptyque_fondateur_titre" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "transmission_titre" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "transmission_corps" jsonb;
  ALTER TABLE "contenu_accueil" ADD COLUMN "transmission_bouton" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "rencontre_tag" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "rencontre_titre" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "rencontre_texte" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "livre_titre" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "livre_corps" jsonb;
  ALTER TABLE "contenu_accueil" ADD COLUMN "brazzaville_titre" varchar;
  ALTER TABLE "contenu_accueil" ADD COLUMN "brazzaville_corps" jsonb;
  ALTER TABLE "_contenu_accueil_v_version_tomes" ADD COLUMN "etiquette" varchar;
  ALTER TABLE "_contenu_accueil_v_version_tomes" ADD COLUMN "designation" varchar;
  ALTER TABLE "_contenu_accueil_v_version_tomes" ADD COLUMN "titre" varchar;
  ALTER TABLE "_contenu_accueil_v_version_tomes" ADD COLUMN "texte" varchar;
  ALTER TABLE "_contenu_accueil_v_version_tomes" ADD COLUMN "signature" varchar;
  ALTER TABLE "_contenu_accueil_v_version_tomes" ADD COLUMN "bouton" varchar;
  ALTER TABLE "_contenu_accueil_v_version_tomes" ADD COLUMN "lien" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_seo_titre" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_seo_description" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_entree_eyebrow" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_entree_diptyque" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_entree_bouton_tome_i" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_entree_bouton_tome_ii" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_entree_bouton_architecture" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_entree_signature_auteur" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_entree_signature_lieu" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_introduction_lead" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_diagnostic_tag" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_diagnostic_titre" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_diagnostic_corps" jsonb;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_ellipse_titre" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_ellipse_texte" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_ellipse_equation" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_ellipse_suite" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_rupture_titre" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_rupture_corps" jsonb;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_socle_tag" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_socle_titre" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_socle_corps" jsonb;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_socle_bouton" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_science_tag" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_science_titre" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_science_corps" jsonb;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_science_equation_1" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_science_mesure" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_science_equation_2" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_science_bouton" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_diptyque_fondateur_titre" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_transmission_titre" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_transmission_corps" jsonb;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_transmission_bouton" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_rencontre_tag" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_rencontre_titre" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_rencontre_texte" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_livre_titre" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_livre_corps" jsonb;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_brazzaville_titre" varchar;
  ALTER TABLE "_contenu_accueil_v" ADD COLUMN "version_brazzaville_corps" jsonb;
  ALTER TABLE "contenu_manifeste" ADD COLUMN "seo_titre" varchar;
  ALTER TABLE "contenu_manifeste" ADD COLUMN "seo_description" varchar;
  ALTER TABLE "contenu_manifeste" ADD COLUMN "entete_surtitre" varchar;
  ALTER TABLE "contenu_manifeste" ADD COLUMN "entete_titre" varchar;
  ALTER TABLE "contenu_manifeste" ADD COLUMN "entete_chapo" varchar;
  ALTER TABLE "contenu_manifeste" ADD COLUMN "introduction" jsonb;
  ALTER TABLE "contenu_manifeste" ADD COLUMN "declin_titre" varchar;
  ALTER TABLE "contenu_manifeste" ADD COLUMN "declin_corps" jsonb;
  ALTER TABLE "contenu_manifeste" ADD COLUMN "formalisation_titre" varchar;
  ALTER TABLE "contenu_manifeste" ADD COLUMN "formalisation_intro" jsonb;
  ALTER TABLE "contenu_manifeste" ADD COLUMN "formalisation_formule" varchar;
  ALTER TABLE "contenu_manifeste" ADD COLUMN "formalisation_suite" jsonb;
  ALTER TABLE "contenu_manifeste" ADD COLUMN "ellipse_titre" varchar;
  ALTER TABLE "contenu_manifeste" ADD COLUMN "ellipse_corps" jsonb;
  ALTER TABLE "contenu_manifeste" ADD COLUMN "brazzaville_titre" varchar;
  ALTER TABLE "contenu_manifeste" ADD COLUMN "brazzaville_corps" jsonb;
  ALTER TABLE "contenu_manifeste" ADD COLUMN "maat_titre" varchar;
  ALTER TABLE "contenu_manifeste" ADD COLUMN "maat_corps" jsonb;
  ALTER TABLE "contenu_manifeste" ADD COLUMN "metamoderne_titre" varchar;
  ALTER TABLE "contenu_manifeste" ADD COLUMN "metamoderne_intro" jsonb;
  ALTER TABLE "contenu_manifeste" ADD COLUMN "metamoderne_formule" varchar;
  ALTER TABLE "contenu_manifeste" ADD COLUMN "metamoderne_suite" jsonb;
  ALTER TABLE "contenu_manifeste" ADD COLUMN "proactivite_titre" varchar;
  ALTER TABLE "contenu_manifeste" ADD COLUMN "proactivite_corps" jsonb;
  ALTER TABLE "contenu_manifeste" ADD COLUMN "examen_titre" varchar;
  ALTER TABLE "contenu_manifeste" ADD COLUMN "examen_corps" jsonb;
  ALTER TABLE "contenu_manifeste" ADD COLUMN "universel_titre" varchar;
  ALTER TABLE "contenu_manifeste" ADD COLUMN "universel_corps" jsonb;
  ALTER TABLE "_contenu_manifeste_v" ADD COLUMN "version_seo_titre" varchar;
  ALTER TABLE "_contenu_manifeste_v" ADD COLUMN "version_seo_description" varchar;
  ALTER TABLE "_contenu_manifeste_v" ADD COLUMN "version_entete_surtitre" varchar;
  ALTER TABLE "_contenu_manifeste_v" ADD COLUMN "version_entete_titre" varchar;
  ALTER TABLE "_contenu_manifeste_v" ADD COLUMN "version_entete_chapo" varchar;
  ALTER TABLE "_contenu_manifeste_v" ADD COLUMN "version_introduction" jsonb;
  ALTER TABLE "_contenu_manifeste_v" ADD COLUMN "version_declin_titre" varchar;
  ALTER TABLE "_contenu_manifeste_v" ADD COLUMN "version_declin_corps" jsonb;
  ALTER TABLE "_contenu_manifeste_v" ADD COLUMN "version_formalisation_titre" varchar;
  ALTER TABLE "_contenu_manifeste_v" ADD COLUMN "version_formalisation_intro" jsonb;
  ALTER TABLE "_contenu_manifeste_v" ADD COLUMN "version_formalisation_formule" varchar;
  ALTER TABLE "_contenu_manifeste_v" ADD COLUMN "version_formalisation_suite" jsonb;
  ALTER TABLE "_contenu_manifeste_v" ADD COLUMN "version_ellipse_titre" varchar;
  ALTER TABLE "_contenu_manifeste_v" ADD COLUMN "version_ellipse_corps" jsonb;
  ALTER TABLE "_contenu_manifeste_v" ADD COLUMN "version_brazzaville_titre" varchar;
  ALTER TABLE "_contenu_manifeste_v" ADD COLUMN "version_brazzaville_corps" jsonb;
  ALTER TABLE "_contenu_manifeste_v" ADD COLUMN "version_maat_titre" varchar;
  ALTER TABLE "_contenu_manifeste_v" ADD COLUMN "version_maat_corps" jsonb;
  ALTER TABLE "_contenu_manifeste_v" ADD COLUMN "version_metamoderne_titre" varchar;
  ALTER TABLE "_contenu_manifeste_v" ADD COLUMN "version_metamoderne_intro" jsonb;
  ALTER TABLE "_contenu_manifeste_v" ADD COLUMN "version_metamoderne_formule" varchar;
  ALTER TABLE "_contenu_manifeste_v" ADD COLUMN "version_metamoderne_suite" jsonb;
  ALTER TABLE "_contenu_manifeste_v" ADD COLUMN "version_proactivite_titre" varchar;
  ALTER TABLE "_contenu_manifeste_v" ADD COLUMN "version_proactivite_corps" jsonb;
  ALTER TABLE "_contenu_manifeste_v" ADD COLUMN "version_examen_titre" varchar;
  ALTER TABLE "_contenu_manifeste_v" ADD COLUMN "version_examen_corps" jsonb;
  ALTER TABLE "_contenu_manifeste_v" ADD COLUMN "version_universel_titre" varchar;
  ALTER TABLE "_contenu_manifeste_v" ADD COLUMN "version_universel_corps" jsonb;
  ALTER TABLE "contenu_declaration" ADD COLUMN "seo_titre" varchar;
  ALTER TABLE "contenu_declaration" ADD COLUMN "seo_description" varchar;
  ALTER TABLE "contenu_declaration" ADD COLUMN "entete_surtitre" varchar;
  ALTER TABLE "contenu_declaration" ADD COLUMN "entete_titre" varchar;
  ALTER TABLE "contenu_declaration" ADD COLUMN "entete_chapo" varchar;
  ALTER TABLE "contenu_declaration" ADD COLUMN "auteur" varchar;
  ALTER TABLE "contenu_declaration" ADD COLUMN "embleme_alt" varchar;
  ALTER TABLE "contenu_declaration" ADD COLUMN "introduction" jsonb;
  ALTER TABLE "contenu_declaration" ADD COLUMN "kemet_titre" varchar;
  ALTER TABLE "contenu_declaration" ADD COLUMN "kemet_corps" jsonb;
  ALTER TABLE "contenu_declaration" ADD COLUMN "sigma_titre" varchar;
  ALTER TABLE "contenu_declaration" ADD COLUMN "sigma_intro" jsonb;
  ALTER TABLE "contenu_declaration" ADD COLUMN "sigma_these" varchar;
  ALTER TABLE "contenu_declaration" ADD COLUMN "sigma_suite" jsonb;
  ALTER TABLE "contenu_declaration" ADD COLUMN "restauration_titre" varchar;
  ALTER TABLE "contenu_declaration" ADD COLUMN "restauration_corps" jsonb;
  ALTER TABLE "contenu_declaration" ADD COLUMN "decolonisation_titre" varchar;
  ALTER TABLE "contenu_declaration" ADD COLUMN "decolonisation_corps" jsonb;
  ALTER TABLE "contenu_declaration" ADD COLUMN "examen_titre" varchar;
  ALTER TABLE "contenu_declaration" ADD COLUMN "examen_corps" jsonb;
  ALTER TABLE "contenu_declaration" ADD COLUMN "examen_encadre" varchar;
  ALTER TABLE "contenu_declaration" ADD COLUMN "desarticulation_titre" varchar;
  ALTER TABLE "contenu_declaration" ADD COLUMN "desarticulation_corps" jsonb;
  ALTER TABLE "contenu_declaration" ADD COLUMN "demonstration_titre" varchar;
  ALTER TABLE "contenu_declaration" ADD COLUMN "demonstration_corps" jsonb;
  ALTER TABLE "contenu_declaration" ADD COLUMN "droit_titre" varchar;
  ALTER TABLE "contenu_declaration" ADD COLUMN "droit_corps" jsonb;
  ALTER TABLE "contenu_declaration" ADD COLUMN "reintegration_titre" varchar;
  ALTER TABLE "contenu_declaration" ADD COLUMN "reintegration_corps" jsonb;
  ALTER TABLE "contenu_declaration" ADD COLUMN "transmission_titre" varchar;
  ALTER TABLE "contenu_declaration" ADD COLUMN "transmission_corps" jsonb;
  ALTER TABLE "contenu_declaration" ADD COLUMN "universel_titre" varchar;
  ALTER TABLE "contenu_declaration" ADD COLUMN "universel_corps" jsonb;
  ALTER TABLE "_contenu_declaration_v" ADD COLUMN "version_seo_titre" varchar;
  ALTER TABLE "_contenu_declaration_v" ADD COLUMN "version_seo_description" varchar;
  ALTER TABLE "_contenu_declaration_v" ADD COLUMN "version_entete_surtitre" varchar;
  ALTER TABLE "_contenu_declaration_v" ADD COLUMN "version_entete_titre" varchar;
  ALTER TABLE "_contenu_declaration_v" ADD COLUMN "version_entete_chapo" varchar;
  ALTER TABLE "_contenu_declaration_v" ADD COLUMN "version_auteur" varchar;
  ALTER TABLE "_contenu_declaration_v" ADD COLUMN "version_embleme_alt" varchar;
  ALTER TABLE "_contenu_declaration_v" ADD COLUMN "version_introduction" jsonb;
  ALTER TABLE "_contenu_declaration_v" ADD COLUMN "version_kemet_titre" varchar;
  ALTER TABLE "_contenu_declaration_v" ADD COLUMN "version_kemet_corps" jsonb;
  ALTER TABLE "_contenu_declaration_v" ADD COLUMN "version_sigma_titre" varchar;
  ALTER TABLE "_contenu_declaration_v" ADD COLUMN "version_sigma_intro" jsonb;
  ALTER TABLE "_contenu_declaration_v" ADD COLUMN "version_sigma_these" varchar;
  ALTER TABLE "_contenu_declaration_v" ADD COLUMN "version_sigma_suite" jsonb;
  ALTER TABLE "_contenu_declaration_v" ADD COLUMN "version_restauration_titre" varchar;
  ALTER TABLE "_contenu_declaration_v" ADD COLUMN "version_restauration_corps" jsonb;
  ALTER TABLE "_contenu_declaration_v" ADD COLUMN "version_decolonisation_titre" varchar;
  ALTER TABLE "_contenu_declaration_v" ADD COLUMN "version_decolonisation_corps" jsonb;
  ALTER TABLE "_contenu_declaration_v" ADD COLUMN "version_examen_titre" varchar;
  ALTER TABLE "_contenu_declaration_v" ADD COLUMN "version_examen_corps" jsonb;
  ALTER TABLE "_contenu_declaration_v" ADD COLUMN "version_examen_encadre" varchar;
  ALTER TABLE "_contenu_declaration_v" ADD COLUMN "version_desarticulation_titre" varchar;
  ALTER TABLE "_contenu_declaration_v" ADD COLUMN "version_desarticulation_corps" jsonb;
  ALTER TABLE "_contenu_declaration_v" ADD COLUMN "version_demonstration_titre" varchar;
  ALTER TABLE "_contenu_declaration_v" ADD COLUMN "version_demonstration_corps" jsonb;
  ALTER TABLE "_contenu_declaration_v" ADD COLUMN "version_droit_titre" varchar;
  ALTER TABLE "_contenu_declaration_v" ADD COLUMN "version_droit_corps" jsonb;
  ALTER TABLE "_contenu_declaration_v" ADD COLUMN "version_reintegration_titre" varchar;
  ALTER TABLE "_contenu_declaration_v" ADD COLUMN "version_reintegration_corps" jsonb;
  ALTER TABLE "_contenu_declaration_v" ADD COLUMN "version_transmission_titre" varchar;
  ALTER TABLE "_contenu_declaration_v" ADD COLUMN "version_transmission_corps" jsonb;
  ALTER TABLE "_contenu_declaration_v" ADD COLUMN "version_universel_titre" varchar;
  ALTER TABLE "_contenu_declaration_v" ADD COLUMN "version_universel_corps" jsonb;
  ALTER TABLE "contenu_constitution_articles_methode" ADD COLUMN "titre" varchar;
  ALTER TABLE "contenu_constitution_articles_methode" ADD COLUMN "texte" varchar;
  ALTER TABLE "contenu_constitution" ADD COLUMN "seo_titre" varchar;
  ALTER TABLE "contenu_constitution" ADD COLUMN "seo_description" varchar;
  ALTER TABLE "contenu_constitution" ADD COLUMN "entete_eyebrow" varchar;
  ALTER TABLE "contenu_constitution" ADD COLUMN "entete_titre" varchar;
  ALTER TABLE "contenu_constitution" ADD COLUMN "entete_intro" varchar;
  ALTER TABLE "contenu_constitution" ADD COLUMN "introduction_lead" varchar;
  ALTER TABLE "contenu_constitution" ADD COLUMN "introduction_note" varchar;
  ALTER TABLE "contenu_constitution" ADD COLUMN "degradation_titre" varchar;
  ALTER TABLE "contenu_constitution" ADD COLUMN "degradation_corps" jsonb;
  ALTER TABLE "contenu_constitution" ADD COLUMN "regles_titre" varchar;
  ALTER TABLE "contenu_constitution" ADD COLUMN "regles_corps" jsonb;
  ALTER TABLE "_contenu_constitution_v_version_articles_methode" ADD COLUMN "titre" varchar;
  ALTER TABLE "_contenu_constitution_v_version_articles_methode" ADD COLUMN "texte" varchar;
  ALTER TABLE "_contenu_constitution_v" ADD COLUMN "version_seo_titre" varchar;
  ALTER TABLE "_contenu_constitution_v" ADD COLUMN "version_seo_description" varchar;
  ALTER TABLE "_contenu_constitution_v" ADD COLUMN "version_entete_eyebrow" varchar;
  ALTER TABLE "_contenu_constitution_v" ADD COLUMN "version_entete_titre" varchar;
  ALTER TABLE "_contenu_constitution_v" ADD COLUMN "version_entete_intro" varchar;
  ALTER TABLE "_contenu_constitution_v" ADD COLUMN "version_introduction_lead" varchar;
  ALTER TABLE "_contenu_constitution_v" ADD COLUMN "version_introduction_note" varchar;
  ALTER TABLE "_contenu_constitution_v" ADD COLUMN "version_degradation_titre" varchar;
  ALTER TABLE "_contenu_constitution_v" ADD COLUMN "version_degradation_corps" jsonb;
  ALTER TABLE "_contenu_constitution_v" ADD COLUMN "version_regles_titre" varchar;
  ALTER TABLE "_contenu_constitution_v" ADD COLUMN "version_regles_corps" jsonb;
  ALTER TABLE "contenu_institution_cartes_niveaux" ADD COLUMN "etiquette" varchar;
  ALTER TABLE "contenu_institution_cartes_niveaux" ADD COLUMN "titre" varchar;
  ALTER TABLE "contenu_institution_cartes_niveaux" ADD COLUMN "texte" varchar;
  ALTER TABLE "contenu_institution" ADD COLUMN "seo_titre" varchar;
  ALTER TABLE "contenu_institution" ADD COLUMN "seo_description" varchar;
  ALTER TABLE "contenu_institution" ADD COLUMN "entete_eyebrow" varchar;
  ALTER TABLE "contenu_institution" ADD COLUMN "entete_titre" varchar;
  ALTER TABLE "contenu_institution" ADD COLUMN "entete_intro" varchar;
  ALTER TABLE "contenu_institution" ADD COLUMN "entete_auteur" varchar;
  ALTER TABLE "contenu_institution" ADD COLUMN "entete_embleme_alt" varchar;
  ALTER TABLE "contenu_institution" ADD COLUMN "horizon_tag" varchar;
  ALTER TABLE "contenu_institution" ADD COLUMN "horizon_titre" varchar;
  ALTER TABLE "contenu_institution" ADD COLUMN "horizon_corps" jsonb;
  ALTER TABLE "contenu_institution" ADD COLUMN "horizon_equation" varchar;
  ALTER TABLE "contenu_institution" ADD COLUMN "horizon_suite" varchar;
  ALTER TABLE "contenu_institution" ADD COLUMN "rupture_titre" varchar;
  ALTER TABLE "contenu_institution" ADD COLUMN "rupture_corps" jsonb;
  ALTER TABLE "contenu_institution" ADD COLUMN "programme_lead" varchar;
  ALTER TABLE "contenu_institution" ADD COLUMN "programme_statuts" varchar;
  ALTER TABLE "contenu_institution" ADD COLUMN "maat_droit_titre" varchar;
  ALTER TABLE "contenu_institution" ADD COLUMN "maat_droit_corps" jsonb;
  ALTER TABLE "contenu_institution" ADD COLUMN "science_texte" varchar;
  ALTER TABLE "contenu_institution" ADD COLUMN "quatre_niveaux_titre" varchar;
  ALTER TABLE "contenu_institution" ADD COLUMN "prolongements_titre" varchar;
  ALTER TABLE "contenu_institution" ADD COLUMN "prolongements_texte" varchar;
  ALTER TABLE "contenu_institution" ADD COLUMN "prolongements_chantier" jsonb;
  ALTER TABLE "contenu_institution" ADD COLUMN "brazzaville_titre" varchar;
  ALTER TABLE "contenu_institution" ADD COLUMN "brazzaville_texte" varchar;
  ALTER TABLE "contenu_institution" ADD COLUMN "brazzaville_note" varchar;
  ALTER TABLE "contenu_institution" ADD COLUMN "ecole_titre" varchar;
  ALTER TABLE "contenu_institution" ADD COLUMN "ecole_corps" jsonb;
  ALTER TABLE "contenu_institution" ADD COLUMN "corpus_titre" varchar;
  ALTER TABLE "contenu_institution" ADD COLUMN "corpus_corps" jsonb;
  ALTER TABLE "_contenu_institution_v_version_cartes_niveaux" ADD COLUMN "etiquette" varchar;
  ALTER TABLE "_contenu_institution_v_version_cartes_niveaux" ADD COLUMN "titre" varchar;
  ALTER TABLE "_contenu_institution_v_version_cartes_niveaux" ADD COLUMN "texte" varchar;
  ALTER TABLE "_contenu_institution_v" ADD COLUMN "version_seo_titre" varchar;
  ALTER TABLE "_contenu_institution_v" ADD COLUMN "version_seo_description" varchar;
  ALTER TABLE "_contenu_institution_v" ADD COLUMN "version_entete_eyebrow" varchar;
  ALTER TABLE "_contenu_institution_v" ADD COLUMN "version_entete_titre" varchar;
  ALTER TABLE "_contenu_institution_v" ADD COLUMN "version_entete_intro" varchar;
  ALTER TABLE "_contenu_institution_v" ADD COLUMN "version_entete_auteur" varchar;
  ALTER TABLE "_contenu_institution_v" ADD COLUMN "version_entete_embleme_alt" varchar;
  ALTER TABLE "_contenu_institution_v" ADD COLUMN "version_horizon_tag" varchar;
  ALTER TABLE "_contenu_institution_v" ADD COLUMN "version_horizon_titre" varchar;
  ALTER TABLE "_contenu_institution_v" ADD COLUMN "version_horizon_corps" jsonb;
  ALTER TABLE "_contenu_institution_v" ADD COLUMN "version_horizon_equation" varchar;
  ALTER TABLE "_contenu_institution_v" ADD COLUMN "version_horizon_suite" varchar;
  ALTER TABLE "_contenu_institution_v" ADD COLUMN "version_rupture_titre" varchar;
  ALTER TABLE "_contenu_institution_v" ADD COLUMN "version_rupture_corps" jsonb;
  ALTER TABLE "_contenu_institution_v" ADD COLUMN "version_programme_lead" varchar;
  ALTER TABLE "_contenu_institution_v" ADD COLUMN "version_programme_statuts" varchar;
  ALTER TABLE "_contenu_institution_v" ADD COLUMN "version_maat_droit_titre" varchar;
  ALTER TABLE "_contenu_institution_v" ADD COLUMN "version_maat_droit_corps" jsonb;
  ALTER TABLE "_contenu_institution_v" ADD COLUMN "version_science_texte" varchar;
  ALTER TABLE "_contenu_institution_v" ADD COLUMN "version_quatre_niveaux_titre" varchar;
  ALTER TABLE "_contenu_institution_v" ADD COLUMN "version_prolongements_titre" varchar;
  ALTER TABLE "_contenu_institution_v" ADD COLUMN "version_prolongements_texte" varchar;
  ALTER TABLE "_contenu_institution_v" ADD COLUMN "version_prolongements_chantier" jsonb;
  ALTER TABLE "_contenu_institution_v" ADD COLUMN "version_brazzaville_titre" varchar;
  ALTER TABLE "_contenu_institution_v" ADD COLUMN "version_brazzaville_texte" varchar;
  ALTER TABLE "_contenu_institution_v" ADD COLUMN "version_brazzaville_note" varchar;
  ALTER TABLE "_contenu_institution_v" ADD COLUMN "version_ecole_titre" varchar;
  ALTER TABLE "_contenu_institution_v" ADD COLUMN "version_ecole_corps" jsonb;
  ALTER TABLE "_contenu_institution_v" ADD COLUMN "version_corpus_titre" varchar;
  ALTER TABLE "_contenu_institution_v" ADD COLUMN "version_corpus_corps" jsonb;
  ALTER TABLE "contenu_note_epistemologique_canon_sept_principes" ADD COLUMN "texte" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "seo_titre" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "seo_description" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "entete_surtitre" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "entete_titre" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "entete_chapo" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "embleme_alt" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "introduction" jsonb;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "architecture_titre" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "architecture_corps" jsonb;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "architecture_encadre" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "ordre_titre" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "ordre_formule" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "ordre_corps" jsonb;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "crgi_titre" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "crgi_intro" jsonb;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "crgi_formule" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "crgi_suite" jsonb;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "reconstruction_titre" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "reconstruction_these" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "reconstruction_corps" jsonb;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "reconstruction_formule" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "reconstruction_suite" jsonb;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "metrologie_titre" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "metrologie_bandeau_titre" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "metrologie_bandeau_ligne" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "metrologie_corps" jsonb;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "metrologie_formule" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "metrologie_suite" jsonb;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "mecanisme_titre" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "mecanisme_formule" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "mecanisme_corps" jsonb;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "mecanisme_citation" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "organon_titre" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "organon_corps" jsonb;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "organon_encadre" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "organon_note" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "cascade_titre" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "cascade_intro" jsonb;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "cascade_formule" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "cascade_suite" jsonb;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "ellipse_titre" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "ellipse_corps" jsonb;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "crise_titre" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "crise_corps" jsonb;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "unite_titre" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "unite_corps" jsonb;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "unite_formule" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "unite_suite" jsonb;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "unite_formule_2" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "acte_deces_titre" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "acte_deces_corps" jsonb;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "grandeur_titre" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "grandeur_corps" jsonb;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "canon_sept_titre" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "canon_sept_intro" jsonb;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "canon_sept_conclusion" jsonb;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "livre_titre" varchar;
  ALTER TABLE "contenu_note_epistemologique" ADD COLUMN "livre_corps" jsonb;
  ALTER TABLE "_contenu_note_epistemologique_v_version_canon_sept_principes" ADD COLUMN "texte" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_seo_titre" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_seo_description" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_entete_surtitre" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_entete_titre" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_entete_chapo" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_embleme_alt" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_introduction" jsonb;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_architecture_titre" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_architecture_corps" jsonb;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_architecture_encadre" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_ordre_titre" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_ordre_formule" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_ordre_corps" jsonb;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_crgi_titre" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_crgi_intro" jsonb;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_crgi_formule" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_crgi_suite" jsonb;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_reconstruction_titre" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_reconstruction_these" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_reconstruction_corps" jsonb;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_reconstruction_formule" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_reconstruction_suite" jsonb;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_metrologie_titre" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_metrologie_bandeau_titre" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_metrologie_bandeau_ligne" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_metrologie_corps" jsonb;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_metrologie_formule" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_metrologie_suite" jsonb;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_mecanisme_titre" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_mecanisme_formule" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_mecanisme_corps" jsonb;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_mecanisme_citation" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_organon_titre" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_organon_corps" jsonb;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_organon_encadre" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_organon_note" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_cascade_titre" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_cascade_intro" jsonb;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_cascade_formule" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_cascade_suite" jsonb;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_ellipse_titre" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_ellipse_corps" jsonb;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_crise_titre" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_crise_corps" jsonb;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_unite_titre" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_unite_corps" jsonb;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_unite_formule" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_unite_suite" jsonb;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_unite_formule_2" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_acte_deces_titre" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_acte_deces_corps" jsonb;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_grandeur_titre" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_grandeur_corps" jsonb;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_canon_sept_titre" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_canon_sept_intro" jsonb;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_canon_sept_conclusion" jsonb;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_livre_titre" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v" ADD COLUMN "version_livre_corps" jsonb;
  ALTER TABLE "contenu_concepts_v16_plans_paragraphes" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "contenu_concepts_v16_plans" ADD COLUMN "tag" varchar;
  ALTER TABLE "contenu_concepts_v16_plans" ADD COLUMN "titre" varchar;
  ALTER TABLE "contenu_concepts_v16_socle_paragraphes" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "contenu_concepts_v16_socle" ADD COLUMN "titre" varchar;
  ALTER TABLE "contenu_concepts_v16_mesure_paragraphes" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "contenu_concepts_v16_mesure" ADD COLUMN "titre" varchar;
  ALTER TABLE "contenu_concepts_v16_juridique_paragraphes" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "contenu_concepts_v16_juridique" ADD COLUMN "titre" varchar;
  ALTER TABLE "contenu_concepts_v16_operateurs" ADD COLUMN "terme" varchar;
  ALTER TABLE "contenu_concepts_v16_operateurs" ADD COLUMN "texte" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "seo_titre" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "seo_description" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_tete_surtitre" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_tete_titre" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_tete_intro" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_ouverture_chapeau" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_plans_titre" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_socle_titre" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_genese_titre" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_genese_surtitre" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_genese_sequence" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_genese_texte" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_mesure_titre" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_cascade_titre" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_cascade_carte_titre" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_cascade_carte_p1" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_cascade_carte_p2" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_juridique_titre" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_metamoderne_titre" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_metamoderne_texte" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_metamoderne_note" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_ellipse_titre" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_ellipse_texte" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_diagnostic_titre" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_diagnostic_p1" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_diagnostic_p2" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_declin_titre" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_declin_texte" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_operateurs_titre" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_operateurs_conclusion" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_cascade_juridique_titre" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_cascade_juridique_sequence" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_cascade_juridique_texte" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_proactivite_titre" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_proactivite_sequence" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_proactivite_texte" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_canon_titre" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_canon_p1" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_canon_p2" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_livre_titre" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_livre_p1" varchar;
  ALTER TABLE "contenu_concepts" ADD COLUMN "v16_livre_p2" varchar;
  ALTER TABLE "_contenu_concepts_v_version_v16_plans_paragraphes" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "_contenu_concepts_v_version_v16_plans" ADD COLUMN "tag" varchar;
  ALTER TABLE "_contenu_concepts_v_version_v16_plans" ADD COLUMN "titre" varchar;
  ALTER TABLE "_contenu_concepts_v_version_v16_socle_paragraphes" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "_contenu_concepts_v_version_v16_socle" ADD COLUMN "titre" varchar;
  ALTER TABLE "_contenu_concepts_v_version_v16_mesure_paragraphes" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "_contenu_concepts_v_version_v16_mesure" ADD COLUMN "titre" varchar;
  ALTER TABLE "_contenu_concepts_v_version_v16_juridique_paragraphes" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "_contenu_concepts_v_version_v16_juridique" ADD COLUMN "titre" varchar;
  ALTER TABLE "_contenu_concepts_v_version_v16_operateurs" ADD COLUMN "terme" varchar;
  ALTER TABLE "_contenu_concepts_v_version_v16_operateurs" ADD COLUMN "texte" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_seo_titre" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_seo_description" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_tete_surtitre" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_tete_titre" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_tete_intro" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_ouverture_chapeau" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_plans_titre" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_socle_titre" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_genese_titre" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_genese_surtitre" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_genese_sequence" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_genese_texte" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_mesure_titre" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_cascade_titre" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_cascade_carte_titre" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_cascade_carte_p1" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_cascade_carte_p2" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_juridique_titre" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_metamoderne_titre" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_metamoderne_texte" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_metamoderne_note" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_ellipse_titre" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_ellipse_texte" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_diagnostic_titre" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_diagnostic_p1" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_diagnostic_p2" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_declin_titre" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_declin_texte" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_operateurs_titre" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_operateurs_conclusion" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_cascade_juridique_titre" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_cascade_juridique_sequence" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_cascade_juridique_texte" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_proactivite_titre" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_proactivite_sequence" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_proactivite_texte" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_canon_titre" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_canon_p1" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_canon_p2" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_livre_titre" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_livre_p1" varchar;
  ALTER TABLE "_contenu_concepts_v" ADD COLUMN "version_v16_livre_p2" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "seo_titre" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "seo_description" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "entete_surtitre" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "entete_titre" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "entete_texte" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "intro_chapeau" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "intro_statuts" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "tome_i_couverture_alt" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "tome_i_rubrique" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "tome_i_titre" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "tome_i_description" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "tome_i_prix" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "tome_i_prix_format" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "tome_i_note" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "tome_i_bouton" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "tome_ii_couverture_alt" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "tome_ii_rubrique" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "tome_ii_auteur" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "tome_ii_titre" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "tome_ii_sous_titre" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "tome_ii_description" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "tome_ii_prix" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "tome_ii_prix_format" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "tome_ii_note" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "tome_ii_bouton" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "lecteur_titre" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "lecteur_chapeau" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "lecteur_tome_i" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "lecteur_tome_ii" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "lecteur_tomes_aria" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "lecteur_consigne" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "lecteur_textes_aria" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "lecteur_lire_integral" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "lecteur_ouvrir_integral" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "lecteur_retour" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "lecteur_note" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "diptyque_titre" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "diptyque_tome_i" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "diptyque_tome_ii" varchar;
  ALTER TABLE "contenu_ouvrage" ADD COLUMN "diptyque_corpus" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_seo_titre" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_seo_description" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_entete_surtitre" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_entete_titre" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_entete_texte" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_intro_chapeau" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_intro_statuts" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_tome_i_couverture_alt" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_tome_i_rubrique" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_tome_i_titre" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_tome_i_description" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_tome_i_prix" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_tome_i_prix_format" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_tome_i_note" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_tome_i_bouton" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_tome_ii_couverture_alt" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_tome_ii_rubrique" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_tome_ii_auteur" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_tome_ii_titre" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_tome_ii_sous_titre" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_tome_ii_description" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_tome_ii_prix" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_tome_ii_prix_format" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_tome_ii_note" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_tome_ii_bouton" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_lecteur_titre" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_lecteur_chapeau" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_lecteur_tome_i" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_lecteur_tome_ii" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_lecteur_tomes_aria" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_lecteur_consigne" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_lecteur_textes_aria" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_lecteur_lire_integral" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_lecteur_ouvrir_integral" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_lecteur_retour" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_lecteur_note" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_diptyque_titre" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_diptyque_tome_i" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_diptyque_tome_ii" varchar;
  ALTER TABLE "_contenu_ouvrage_v" ADD COLUMN "version_diptyque_corpus" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "seo_titre" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "seo_description" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "index_surtitre" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "index_titre" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "index_texte" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "index_voir_fiche" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "fiche_surtitre" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "fiche_retour" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "fiche_lien_lecture" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "fiche_lien_fiche" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "fiche_presentation" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "fiche_apport" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "fiche_biblio" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "fiche_biblio_reference" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "fiche_formats" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "fiche_num_titre" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "fiche_num_texte" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "fiche_num_prix" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "fiche_num_bouton" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "fiche_num_indisponible" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "fiche_imp_titre" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "fiche_imp_texte" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "fiche_imp_prix" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "fiche_imp_bouton" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "fiche_imp_indisponible" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "fiche_frais_titre" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "fiche_frais_texte" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "fiche_conditions" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "fiche_cond_numerique" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "fiche_cond_imprime" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "fiche_cond_livraison" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "fiche_reclamation" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "conditions_numerique" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "conditions_imprime" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "conditions_livraison" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "commande_seo_titre" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "commande_surtitre" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "commande_titre" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "commande_intro" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "commande_retour" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "commande_ouvrage" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "commande_quantite" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "commande_coordonnees" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "commande_nom" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "commande_email" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "commande_telephone" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "commande_adresse_titre" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "commande_adresse1" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "commande_adresse2" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "commande_code_postal" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "commande_ville" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "commande_pays" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "commande_recap" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "commande_recap_exemplaires" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "commande_recap_livraison" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "commande_recap_total" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "commande_recap_delai" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "commande_livraison_indisponible" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "commande_consentement" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "commande_bouton" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "commande_traitement" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "commande_erreur" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "commande_ferme" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "suivi_titre" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "suivi_surtitre" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "suivi_statut" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "suivi_attente" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "suivi_payee" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "suivi_en_impression" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "suivi_expediee" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "suivi_livree" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "suivi_annulee" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "suivi_remboursee" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "suivi_transporteur" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "suivi_numero_suivi" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "suivi_total" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "suivi_libelle_en_attente_paiement" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "suivi_libelle_payee" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "suivi_libelle_en_impression" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "suivi_libelle_expediee" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "suivi_libelle_livree" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "suivi_libelle_annulee" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "suivi_libelle_remboursee" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "suivi_reclamation" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "reclamation_seo_titre" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "reclamation_titre" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "reclamation_intro" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "reclamation_nom" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "reclamation_email" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "reclamation_reference" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "reclamation_objet" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "reclamation_message" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "reclamation_bouton" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "reclamation_succes" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "reclamation_erreur" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "mail_acheteur_objet" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "mail_acheteur_corps" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "mail_expedition_objet" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "mail_expedition_corps" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "mail_auteur_objet" varchar;
  ALTER TABLE "contenu_librairie" ADD COLUMN "mail_auteur_corps" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_seo_titre" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_seo_description" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_index_surtitre" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_index_titre" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_index_texte" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_index_voir_fiche" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_fiche_surtitre" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_fiche_retour" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_fiche_lien_lecture" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_fiche_lien_fiche" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_fiche_presentation" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_fiche_apport" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_fiche_biblio" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_fiche_biblio_reference" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_fiche_formats" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_fiche_num_titre" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_fiche_num_texte" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_fiche_num_prix" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_fiche_num_bouton" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_fiche_num_indisponible" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_fiche_imp_titre" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_fiche_imp_texte" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_fiche_imp_prix" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_fiche_imp_bouton" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_fiche_imp_indisponible" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_fiche_frais_titre" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_fiche_frais_texte" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_fiche_conditions" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_fiche_cond_numerique" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_fiche_cond_imprime" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_fiche_cond_livraison" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_fiche_reclamation" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_conditions_numerique" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_conditions_imprime" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_conditions_livraison" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_commande_seo_titre" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_commande_surtitre" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_commande_titre" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_commande_intro" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_commande_retour" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_commande_ouvrage" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_commande_quantite" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_commande_coordonnees" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_commande_nom" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_commande_email" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_commande_telephone" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_commande_adresse_titre" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_commande_adresse1" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_commande_adresse2" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_commande_code_postal" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_commande_ville" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_commande_pays" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_commande_recap" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_commande_recap_exemplaires" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_commande_recap_livraison" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_commande_recap_total" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_commande_recap_delai" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_commande_livraison_indisponible" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_commande_consentement" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_commande_bouton" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_commande_traitement" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_commande_erreur" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_commande_ferme" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_suivi_titre" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_suivi_surtitre" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_suivi_statut" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_suivi_attente" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_suivi_payee" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_suivi_en_impression" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_suivi_expediee" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_suivi_livree" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_suivi_annulee" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_suivi_remboursee" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_suivi_transporteur" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_suivi_numero_suivi" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_suivi_total" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_suivi_libelle_en_attente_paiement" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_suivi_libelle_payee" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_suivi_libelle_en_impression" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_suivi_libelle_expediee" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_suivi_libelle_livree" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_suivi_libelle_annulee" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_suivi_libelle_remboursee" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_suivi_reclamation" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_reclamation_seo_titre" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_reclamation_titre" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_reclamation_intro" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_reclamation_nom" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_reclamation_email" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_reclamation_reference" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_reclamation_objet" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_reclamation_message" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_reclamation_bouton" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_reclamation_succes" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_reclamation_erreur" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_mail_acheteur_objet" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_mail_acheteur_corps" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_mail_expedition_objet" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_mail_expedition_corps" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_mail_auteur_objet" varchar;
  ALTER TABLE "_contenu_librairie_v" ADD COLUMN "version_mail_auteur_corps" varchar;
  ALTER TABLE "contenu_blog" ADD COLUMN "seo_titre" varchar;
  ALTER TABLE "contenu_blog" ADD COLUMN "seo_description" varchar;
  ALTER TABLE "contenu_blog" ADD COLUMN "index_surtitre" varchar;
  ALTER TABLE "contenu_blog" ADD COLUMN "index_titre" varchar;
  ALTER TABLE "contenu_blog" ADD COLUMN "index_texte" varchar;
  ALTER TABLE "contenu_blog" ADD COLUMN "index_vide" varchar;
  ALTER TABLE "contenu_blog" ADD COLUMN "index_lire" varchar;
  ALTER TABLE "contenu_blog" ADD COLUMN "article_retour" varchar;
  ALTER TABLE "contenu_blog" ADD COLUMN "article_par" varchar;
  ALTER TABLE "_contenu_blog_v" ADD COLUMN "version_seo_titre" varchar;
  ALTER TABLE "_contenu_blog_v" ADD COLUMN "version_seo_description" varchar;
  ALTER TABLE "_contenu_blog_v" ADD COLUMN "version_index_surtitre" varchar;
  ALTER TABLE "_contenu_blog_v" ADD COLUMN "version_index_titre" varchar;
  ALTER TABLE "_contenu_blog_v" ADD COLUMN "version_index_texte" varchar;
  ALTER TABLE "_contenu_blog_v" ADD COLUMN "version_index_vide" varchar;
  ALTER TABLE "_contenu_blog_v" ADD COLUMN "version_index_lire" varchar;
  ALTER TABLE "_contenu_blog_v" ADD COLUMN "version_article_retour" varchar;
  ALTER TABLE "_contenu_blog_v" ADD COLUMN "version_article_par" varchar;
  ALTER TABLE "contenu_laboratoire_v16_requetes_paragraphes" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "contenu_laboratoire_v16_requetes" ADD COLUMN "tag" varchar;
  ALTER TABLE "contenu_laboratoire_v16_requetes" ADD COLUMN "titre" varchar;
  ALTER TABLE "contenu_laboratoire_v16_fondements_paragraphes" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "contenu_laboratoire_v16_fondements" ADD COLUMN "tag" varchar;
  ALTER TABLE "contenu_laboratoire_v16_fondements" ADD COLUMN "titre" varchar;
  ALTER TABLE "contenu_laboratoire_v16_notions" ADD COLUMN "terme" varchar;
  ALTER TABLE "contenu_laboratoire_v16_notions" ADD COLUMN "texte" varchar;
  ALTER TABLE "contenu_laboratoire_v16_operateurs_paragraphes" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "contenu_laboratoire_v16_operateurs" ADD COLUMN "tag" varchar;
  ALTER TABLE "contenu_laboratoire_v16_operateurs" ADD COLUMN "titre" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "seo_titre" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "seo_description" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "v16_tete_surtitre" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "v16_tete_titre" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "v16_tete_intro" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "v16_ouverture_chapeau" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "v16_s1_titre" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "v16_s1_texte" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "v16_s1_constat_intitule" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "v16_s1_constat_texte" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "v16_s2_titre" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "v16_s2_p1" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "v16_s2_p2" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "v16_s3_titre" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "v16_s3_p1" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "v16_s3_p2" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "v16_s4_titre" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "v16_s4_p1" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "v16_s4_p2" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "v16_s5_titre" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "v16_s5_p1" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "v16_s5_encadre" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "v16_operateurs_titre" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "v16_operateurs_intro" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "v16_operateurs_legende" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "v16_cascade_titre" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "v16_cascade_sequence" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "v16_cascade_texte" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "v16_guide_titre" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "v16_guide_sequence" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "v16_guide_texte" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "v16_demarche_titre" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "v16_demarche_p1" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "v16_demarche_p2" varchar;
  ALTER TABLE "contenu_laboratoire" ADD COLUMN "v16_demarche_p3" varchar;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_requetes_paragraphes" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_requetes" ADD COLUMN "tag" varchar;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_requetes" ADD COLUMN "titre" varchar;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_fondements_paragraphes" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_fondements" ADD COLUMN "tag" varchar;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_fondements" ADD COLUMN "titre" varchar;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_notions" ADD COLUMN "terme" varchar;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_notions" ADD COLUMN "texte" varchar;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_operateurs_paragraphes" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_operateurs" ADD COLUMN "tag" varchar;
  ALTER TABLE "_contenu_laboratoire_v_version_v16_operateurs" ADD COLUMN "titre" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_seo_titre" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_seo_description" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_v16_tete_surtitre" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_v16_tete_titre" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_v16_tete_intro" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_v16_ouverture_chapeau" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_v16_s1_titre" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_v16_s1_texte" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_v16_s1_constat_intitule" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_v16_s1_constat_texte" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_v16_s2_titre" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_v16_s2_p1" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_v16_s2_p2" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_v16_s3_titre" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_v16_s3_p1" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_v16_s3_p2" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_v16_s4_titre" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_v16_s4_p1" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_v16_s4_p2" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_v16_s5_titre" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_v16_s5_p1" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_v16_s5_encadre" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_v16_operateurs_titre" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_v16_operateurs_intro" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_v16_operateurs_legende" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_v16_cascade_titre" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_v16_cascade_sequence" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_v16_cascade_texte" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_v16_guide_titre" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_v16_guide_sequence" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_v16_guide_texte" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_v16_demarche_titre" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_v16_demarche_p1" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_v16_demarche_p2" varchar;
  ALTER TABLE "_contenu_laboratoire_v" ADD COLUMN "version_v16_demarche_p3" varchar;
  ALTER TABLE "contenu_transmission_v16_supports_paragraphes" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "contenu_transmission_v16_supports" ADD COLUMN "tag" varchar;
  ALTER TABLE "contenu_transmission_v16_supports" ADD COLUMN "titre" varchar;
  ALTER TABLE "contenu_transmission_v16_atlas_paragraphes" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "contenu_transmission_v16_atlas" ADD COLUMN "tag" varchar;
  ALTER TABLE "contenu_transmission_v16_atlas" ADD COLUMN "titre" varchar;
  ALTER TABLE "contenu_transmission_v16_bibliotheques_paragraphes" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "contenu_transmission_v16_bibliotheques" ADD COLUMN "titre" varchar;
  ALTER TABLE "contenu_transmission" ADD COLUMN "seo_titre" varchar;
  ALTER TABLE "contenu_transmission" ADD COLUMN "seo_description" varchar;
  ALTER TABLE "contenu_transmission" ADD COLUMN "v16_tete_surtitre" varchar;
  ALTER TABLE "contenu_transmission" ADD COLUMN "v16_tete_titre" varchar;
  ALTER TABLE "contenu_transmission" ADD COLUMN "v16_tete_intro" varchar;
  ALTER TABLE "contenu_transmission" ADD COLUMN "v16_ouverture_chapeau" varchar;
  ALTER TABLE "contenu_transmission" ADD COLUMN "v16_ouverture_sequence" varchar;
  ALTER TABLE "contenu_transmission" ADD COLUMN "v16_supports_titre" varchar;
  ALTER TABLE "contenu_transmission" ADD COLUMN "v16_thebes_titre" varchar;
  ALTER TABLE "contenu_transmission" ADD COLUMN "v16_thebes_texte" varchar;
  ALTER TABLE "contenu_transmission" ADD COLUMN "v16_bibliotheques_titre" varchar;
  ALTER TABLE "contenu_transmission" ADD COLUMN "v16_rencontre_titre" varchar;
  ALTER TABLE "contenu_transmission" ADD COLUMN "v16_rencontre_p1" varchar;
  ALTER TABLE "contenu_transmission" ADD COLUMN "v16_rencontre_p2" varchar;
  ALTER TABLE "contenu_transmission" ADD COLUMN "v16_rupture_titre" varchar;
  ALTER TABLE "contenu_transmission" ADD COLUMN "v16_rupture_p1" varchar;
  ALTER TABLE "contenu_transmission" ADD COLUMN "v16_rupture_p2" varchar;
  ALTER TABLE "contenu_transmission" ADD COLUMN "v16_bande_titre" varchar;
  ALTER TABLE "contenu_transmission" ADD COLUMN "v16_bande_p1" varchar;
  ALTER TABLE "contenu_transmission" ADD COLUMN "v16_bande_sequence" varchar;
  ALTER TABLE "contenu_transmission" ADD COLUMN "v16_bande_p2" varchar;
  ALTER TABLE "contenu_transmission" ADD COLUMN "v16_matrice_titre" varchar;
  ALTER TABLE "contenu_transmission" ADD COLUMN "v16_matrice_texte" varchar;
  ALTER TABLE "contenu_transmission" ADD COLUMN "v16_capacite_titre" varchar;
  ALTER TABLE "contenu_transmission" ADD COLUMN "v16_capacite_p1" varchar;
  ALTER TABLE "contenu_transmission" ADD COLUMN "v16_capacite_p2" varchar;
  ALTER TABLE "contenu_transmission" ADD COLUMN "v16_capacite_p3" varchar;
  ALTER TABLE "contenu_transmission" ADD COLUMN "v16_horizon_titre" varchar;
  ALTER TABLE "contenu_transmission" ADD COLUMN "v16_horizon_p1" varchar;
  ALTER TABLE "contenu_transmission" ADD COLUMN "v16_horizon_p2" varchar;
  ALTER TABLE "contenu_transmission" ADD COLUMN "v16_horizon_p3" varchar;
  ALTER TABLE "_contenu_transmission_v_version_v16_supports_paragraphes" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "_contenu_transmission_v_version_v16_supports" ADD COLUMN "tag" varchar;
  ALTER TABLE "_contenu_transmission_v_version_v16_supports" ADD COLUMN "titre" varchar;
  ALTER TABLE "_contenu_transmission_v_version_v16_atlas_paragraphes" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "_contenu_transmission_v_version_v16_atlas" ADD COLUMN "tag" varchar;
  ALTER TABLE "_contenu_transmission_v_version_v16_atlas" ADD COLUMN "titre" varchar;
  ALTER TABLE "_contenu_transmission_v_version_v16_bibliotheques_paragraphes" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "_contenu_transmission_v_version_v16_bibliotheques" ADD COLUMN "titre" varchar;
  ALTER TABLE "_contenu_transmission_v" ADD COLUMN "version_seo_titre" varchar;
  ALTER TABLE "_contenu_transmission_v" ADD COLUMN "version_seo_description" varchar;
  ALTER TABLE "_contenu_transmission_v" ADD COLUMN "version_v16_tete_surtitre" varchar;
  ALTER TABLE "_contenu_transmission_v" ADD COLUMN "version_v16_tete_titre" varchar;
  ALTER TABLE "_contenu_transmission_v" ADD COLUMN "version_v16_tete_intro" varchar;
  ALTER TABLE "_contenu_transmission_v" ADD COLUMN "version_v16_ouverture_chapeau" varchar;
  ALTER TABLE "_contenu_transmission_v" ADD COLUMN "version_v16_ouverture_sequence" varchar;
  ALTER TABLE "_contenu_transmission_v" ADD COLUMN "version_v16_supports_titre" varchar;
  ALTER TABLE "_contenu_transmission_v" ADD COLUMN "version_v16_thebes_titre" varchar;
  ALTER TABLE "_contenu_transmission_v" ADD COLUMN "version_v16_thebes_texte" varchar;
  ALTER TABLE "_contenu_transmission_v" ADD COLUMN "version_v16_bibliotheques_titre" varchar;
  ALTER TABLE "_contenu_transmission_v" ADD COLUMN "version_v16_rencontre_titre" varchar;
  ALTER TABLE "_contenu_transmission_v" ADD COLUMN "version_v16_rencontre_p1" varchar;
  ALTER TABLE "_contenu_transmission_v" ADD COLUMN "version_v16_rencontre_p2" varchar;
  ALTER TABLE "_contenu_transmission_v" ADD COLUMN "version_v16_rupture_titre" varchar;
  ALTER TABLE "_contenu_transmission_v" ADD COLUMN "version_v16_rupture_p1" varchar;
  ALTER TABLE "_contenu_transmission_v" ADD COLUMN "version_v16_rupture_p2" varchar;
  ALTER TABLE "_contenu_transmission_v" ADD COLUMN "version_v16_bande_titre" varchar;
  ALTER TABLE "_contenu_transmission_v" ADD COLUMN "version_v16_bande_p1" varchar;
  ALTER TABLE "_contenu_transmission_v" ADD COLUMN "version_v16_bande_sequence" varchar;
  ALTER TABLE "_contenu_transmission_v" ADD COLUMN "version_v16_bande_p2" varchar;
  ALTER TABLE "_contenu_transmission_v" ADD COLUMN "version_v16_matrice_titre" varchar;
  ALTER TABLE "_contenu_transmission_v" ADD COLUMN "version_v16_matrice_texte" varchar;
  ALTER TABLE "_contenu_transmission_v" ADD COLUMN "version_v16_capacite_titre" varchar;
  ALTER TABLE "_contenu_transmission_v" ADD COLUMN "version_v16_capacite_p1" varchar;
  ALTER TABLE "_contenu_transmission_v" ADD COLUMN "version_v16_capacite_p2" varchar;
  ALTER TABLE "_contenu_transmission_v" ADD COLUMN "version_v16_capacite_p3" varchar;
  ALTER TABLE "_contenu_transmission_v" ADD COLUMN "version_v16_horizon_titre" varchar;
  ALTER TABLE "_contenu_transmission_v" ADD COLUMN "version_v16_horizon_p1" varchar;
  ALTER TABLE "_contenu_transmission_v" ADD COLUMN "version_v16_horizon_p2" varchar;
  ALTER TABLE "_contenu_transmission_v" ADD COLUMN "version_v16_horizon_p3" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "seo_titre" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "seo_description" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "tete_surtitre" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "tete_titre" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "tete_intro" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "intro_titre" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "intro_texte" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "carte_compte_titre" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "carte_compte_texte" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "carte_compte_creer" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "carte_compte_connexion" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "carte_services_titre" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "carte_services_texte" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "carte_services_bouton" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "carte_collaborations_titre" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "carte_collaborations_texte" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "carte_collaborations_bouton" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "carte_lecteur_titre" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "carte_lecteur_texte" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "carte_lecteur_bouton" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "carte_donnees_titre" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "carte_donnees_texte" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "carte_donnees_bouton" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "retour" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "inscription_titre" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "inscription_intro" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "inscription_nom" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "inscription_prenoms" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "inscription_email" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "inscription_pays" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "inscription_ville" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "inscription_profession" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "inscription_interet" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "inscription_interet_choisir" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "inscription_mot_de_passe" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "inscription_mot_de_passe_aide" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "inscription_protection" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "inscription_protection_titre" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "inscription_consentement" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "inscription_bouton" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "connexion_titre" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "connexion_email" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "connexion_mot_de_passe" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "connexion_bouton" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "connexion_oubli" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "oubli_titre" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "oubli_bouton" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "oubli_confirmation" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "reinit_titre" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "reinit_champ" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "reinit_bouton" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "reinit_succes" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "reinit_invalide" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "verif_succes" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "verif_invalide" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "moncompte_titre" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "moncompte_identifie" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "moncompte_enregistrer" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "moncompte_enregistre" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "moncompte_deconnexion" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "moncompte_suppression_titre" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "moncompte_suppression_texte" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "moncompte_suppression_mdp" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "moncompte_suppression_bouton" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "moncompte_supprime" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "service_titre" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "service_nom" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "service_email" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "service_nature" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "service_nature_choisir" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "service_message" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "service_bouton" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "collaboration_titre" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "collaboration_nom" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "collaboration_email" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "collaboration_institution" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "collaboration_type" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "collaboration_type_choisir" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "collaboration_presentation" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "collaboration_bouton" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "lecteur_titre" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "lecteur_texte" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "lecteur_demandes" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "lecteur_aucune_demande" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "lecteur_ressources" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "lecteur_aucune_ressource" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "lecteur_col_identifiant" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "lecteur_col_nature" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "lecteur_col_date" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "lecteur_col_statut" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "donnees_titre" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "donnees_intro" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "donnees_profils_titre" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "donnees_profils_texte" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "donnees_activites_titre" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "donnees_activites_texte" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "donnees_interets_titre" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "donnees_interets_texte" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "donnees_consentements_titre" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "donnees_consentements_texte" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "donnees_commandes_titre" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "donnees_commandes_texte" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "donnees_soutiens_titre" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "donnees_soutiens_texte" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "donnees_statuts_titre" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "donnees_statuts_texte" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "fin_titre" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "fin_texte" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "message_inscription_ok" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "message_demande_ok" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "message_collaboration_ok" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "message_envoi" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "message_erreur_champs" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "message_erreur_mot_de_passe" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "message_erreur_identifiants" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "message_erreur_non_verifie" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "message_erreur_verrouille" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "message_erreur_limite" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "message_erreur_robot" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "message_erreur_connexion_requise" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "message_erreur_generique" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "opt_nature_information" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "opt_nature_documentaire" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "opt_nature_institutionnelle" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "opt_nature_ouvrages" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "opt_nature_autre" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "opt_collaboration_scientifique" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "opt_collaboration_universitaire" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "opt_collaboration_institutionnelle" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "opt_collaboration_editoriale" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "opt_collaboration_autre" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "opt_interet_recherche" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "opt_interet_droit" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "opt_interet_epistemologie" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "opt_interet_ouvrages" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "opt_interet_autre" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "opt_statut_nouvelle" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "opt_statut_en_cours" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "opt_statut_traitee" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "opt_statut_classee" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "mail_verification_objet" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "mail_verification_corps" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "mail_reinitialisation_objet" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "mail_reinitialisation_corps" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "mail_existant_objet" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "mail_existant_corps" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "mail_service_objet" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "mail_service_corps" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "mail_collaboration_objet" varchar;
  ALTER TABLE "contenu_utilisateurs" ADD COLUMN "mail_collaboration_corps" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_seo_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_seo_description" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_tete_surtitre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_tete_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_tete_intro" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_intro_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_intro_texte" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_carte_compte_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_carte_compte_texte" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_carte_compte_creer" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_carte_compte_connexion" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_carte_services_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_carte_services_texte" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_carte_services_bouton" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_carte_collaborations_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_carte_collaborations_texte" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_carte_collaborations_bouton" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_carte_lecteur_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_carte_lecteur_texte" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_carte_lecteur_bouton" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_carte_donnees_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_carte_donnees_texte" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_carte_donnees_bouton" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_retour" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_inscription_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_inscription_intro" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_inscription_nom" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_inscription_prenoms" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_inscription_email" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_inscription_pays" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_inscription_ville" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_inscription_profession" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_inscription_interet" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_inscription_interet_choisir" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_inscription_mot_de_passe" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_inscription_mot_de_passe_aide" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_inscription_protection" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_inscription_protection_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_inscription_consentement" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_inscription_bouton" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_connexion_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_connexion_email" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_connexion_mot_de_passe" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_connexion_bouton" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_connexion_oubli" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_oubli_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_oubli_bouton" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_oubli_confirmation" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_reinit_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_reinit_champ" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_reinit_bouton" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_reinit_succes" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_reinit_invalide" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_verif_succes" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_verif_invalide" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_moncompte_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_moncompte_identifie" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_moncompte_enregistrer" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_moncompte_enregistre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_moncompte_deconnexion" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_moncompte_suppression_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_moncompte_suppression_texte" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_moncompte_suppression_mdp" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_moncompte_suppression_bouton" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_moncompte_supprime" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_service_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_service_nom" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_service_email" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_service_nature" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_service_nature_choisir" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_service_message" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_service_bouton" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_collaboration_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_collaboration_nom" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_collaboration_email" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_collaboration_institution" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_collaboration_type" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_collaboration_type_choisir" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_collaboration_presentation" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_collaboration_bouton" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_lecteur_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_lecteur_texte" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_lecteur_demandes" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_lecteur_aucune_demande" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_lecteur_ressources" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_lecteur_aucune_ressource" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_lecteur_col_identifiant" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_lecteur_col_nature" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_lecteur_col_date" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_lecteur_col_statut" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_donnees_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_donnees_intro" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_donnees_profils_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_donnees_profils_texte" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_donnees_activites_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_donnees_activites_texte" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_donnees_interets_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_donnees_interets_texte" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_donnees_consentements_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_donnees_consentements_texte" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_donnees_commandes_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_donnees_commandes_texte" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_donnees_soutiens_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_donnees_soutiens_texte" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_donnees_statuts_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_donnees_statuts_texte" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_fin_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_fin_texte" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_message_inscription_ok" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_message_demande_ok" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_message_collaboration_ok" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_message_envoi" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_message_erreur_champs" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_message_erreur_mot_de_passe" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_message_erreur_identifiants" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_message_erreur_non_verifie" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_message_erreur_verrouille" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_message_erreur_limite" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_message_erreur_robot" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_message_erreur_connexion_requise" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_message_erreur_generique" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_opt_nature_information" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_opt_nature_documentaire" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_opt_nature_institutionnelle" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_opt_nature_ouvrages" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_opt_nature_autre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_opt_collaboration_scientifique" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_opt_collaboration_universitaire" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_opt_collaboration_institutionnelle" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_opt_collaboration_editoriale" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_opt_collaboration_autre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_opt_interet_recherche" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_opt_interet_droit" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_opt_interet_epistemologie" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_opt_interet_ouvrages" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_opt_interet_autre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_opt_statut_nouvelle" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_opt_statut_en_cours" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_opt_statut_traitee" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_opt_statut_classee" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_mail_verification_objet" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_mail_verification_corps" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_mail_reinitialisation_objet" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_mail_reinitialisation_corps" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_mail_existant_objet" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_mail_existant_corps" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_mail_service_objet" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_mail_service_corps" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_mail_collaboration_objet" varchar;
  ALTER TABLE "_contenu_utilisateurs_v" ADD COLUMN "version_mail_collaboration_corps" varchar;
  ALTER TABLE "contenu_mentions_legales" ADD COLUMN "hero_titre" varchar;
  ALTER TABLE "contenu_mentions_legales" ADD COLUMN "avertissement_corps" jsonb;
  ALTER TABLE "contenu_mentions_legales" ADD COLUMN "texte_corps" jsonb;
  ALTER TABLE "contenu_mentions_legales" ADD COLUMN "seo_titre" varchar;
  ALTER TABLE "contenu_mentions_legales" ADD COLUMN "seo_description" varchar;
  ALTER TABLE "_contenu_mentions_legales_v" ADD COLUMN "version_hero_titre" varchar;
  ALTER TABLE "_contenu_mentions_legales_v" ADD COLUMN "version_avertissement_corps" jsonb;
  ALTER TABLE "_contenu_mentions_legales_v" ADD COLUMN "version_texte_corps" jsonb;
  ALTER TABLE "_contenu_mentions_legales_v" ADD COLUMN "version_seo_titre" varchar;
  ALTER TABLE "_contenu_mentions_legales_v" ADD COLUMN "version_seo_description" varchar;
  ALTER TABLE "contenu_confidentialite" ADD COLUMN "hero_titre" varchar;
  ALTER TABLE "contenu_confidentialite" ADD COLUMN "avertissement_corps" jsonb;
  ALTER TABLE "contenu_confidentialite" ADD COLUMN "texte_corps" jsonb;
  ALTER TABLE "contenu_confidentialite" ADD COLUMN "seo_titre" varchar;
  ALTER TABLE "contenu_confidentialite" ADD COLUMN "seo_description" varchar;
  ALTER TABLE "_contenu_confidentialite_v" ADD COLUMN "version_hero_titre" varchar;
  ALTER TABLE "_contenu_confidentialite_v" ADD COLUMN "version_avertissement_corps" jsonb;
  ALTER TABLE "_contenu_confidentialite_v" ADD COLUMN "version_texte_corps" jsonb;
  ALTER TABLE "_contenu_confidentialite_v" ADD COLUMN "version_seo_titre" varchar;
  ALTER TABLE "_contenu_confidentialite_v" ADD COLUMN "version_seo_description" varchar;
  ALTER TABLE "contenu_cgv" ADD COLUMN "hero_titre" varchar;
  ALTER TABLE "contenu_cgv" ADD COLUMN "hero_sous_titre" varchar;
  ALTER TABLE "contenu_cgv" ADD COLUMN "avertissement_corps" jsonb;
  ALTER TABLE "contenu_cgv" ADD COLUMN "texte_corps" jsonb;
  ALTER TABLE "contenu_cgv" ADD COLUMN "seo_titre" varchar;
  ALTER TABLE "contenu_cgv" ADD COLUMN "seo_description" varchar;
  ALTER TABLE "_contenu_cgv_v" ADD COLUMN "version_hero_titre" varchar;
  ALTER TABLE "_contenu_cgv_v" ADD COLUMN "version_hero_sous_titre" varchar;
  ALTER TABLE "_contenu_cgv_v" ADD COLUMN "version_avertissement_corps" jsonb;
  ALTER TABLE "_contenu_cgv_v" ADD COLUMN "version_texte_corps" jsonb;
  ALTER TABLE "_contenu_cgv_v" ADD COLUMN "version_seo_titre" varchar;
  ALTER TABLE "_contenu_cgv_v" ADD COLUMN "version_seo_description" varchar;
  ALTER TABLE "contenu_site_navigation_contacts" ADD COLUMN "titre" varchar;
  ALTER TABLE "contenu_site_navigation_contacts" ADD COLUMN "texte" varchar;
  ALTER TABLE "contenu_site_navigation_contacts" ADD COLUMN "lien" varchar;
  ALTER TABLE "contenu_site_navigation_contacts" ADD COLUMN "aria" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "v16_marque_nom" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "v16_marque_devise" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "v16_marque_symbole" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "v16_menu" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "v16_contact_titre" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "v16_contact_intro" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "v16_signature_nom" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "v16_signature_devise" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "v16_auteur" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "v16_lieu" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "acces_aller_au_contenu" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "marque_nom" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "marque_devise" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "marque_logo_aria" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "entete_contact" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "entete_menu_ouvrir" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "entete_menu_fermer" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "entete_nav_aria" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "menu_fronton" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "menu_seuil" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "menu_institution" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "menu_constitution" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "menu_manifeste" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "menu_note_epistemologique" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "menu_ouvrage" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "menu_laboratoire" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "menu_concepts" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "menu_transmission" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "menu_declaration" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "menu_utilisateurs" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "position_sur_total" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "position_precedente_aria" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "position_suivante_aria" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "familles_seuil" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "familles_fondements" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "familles_savoir" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "familles_parcours" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "titre_fronton" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "titre_seuil" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "titre_institution" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "titre_constitution" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "titre_manifeste" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "titre_note_epistemologique" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "titre_ouvrage" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "titre_laboratoire" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "titre_concepts" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "titre_transmission" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "titre_declaration" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "titre_utilisateurs" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "pagination_nav_aria" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "pagination_precedente" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "pagination_suivante" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "pagination_retour_debut" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "sommaire_titre" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "pied_adresse" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "pied_email" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "pied_colonne_seuil" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "pied_fronton" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "pied_mentions" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "pied_lien_mentions_legales" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "pied_lien_confidentialite" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "pied_lien_librairie" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "pied_lien_blog" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "pied_lien_cgv" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "seo_titre_defaut" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "seo_modele_titre" varchar;
  ALTER TABLE "contenu_site_navigation" ADD COLUMN "seo_description" varchar;
  ALTER TABLE "_contenu_site_navigation_v_version_contacts" ADD COLUMN "titre" varchar;
  ALTER TABLE "_contenu_site_navigation_v_version_contacts" ADD COLUMN "texte" varchar;
  ALTER TABLE "_contenu_site_navigation_v_version_contacts" ADD COLUMN "lien" varchar;
  ALTER TABLE "_contenu_site_navigation_v_version_contacts" ADD COLUMN "aria" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_v16_marque_nom" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_v16_marque_devise" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_v16_marque_symbole" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_v16_menu" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_v16_contact_titre" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_v16_contact_intro" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_v16_signature_nom" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_v16_signature_devise" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_v16_auteur" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_v16_lieu" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_acces_aller_au_contenu" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_marque_nom" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_marque_devise" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_marque_logo_aria" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_entete_contact" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_entete_menu_ouvrir" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_entete_menu_fermer" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_entete_nav_aria" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_menu_fronton" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_menu_seuil" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_menu_institution" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_menu_constitution" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_menu_manifeste" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_menu_note_epistemologique" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_menu_ouvrage" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_menu_laboratoire" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_menu_concepts" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_menu_transmission" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_menu_declaration" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_menu_utilisateurs" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_position_sur_total" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_position_precedente_aria" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_position_suivante_aria" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_familles_seuil" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_familles_fondements" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_familles_savoir" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_familles_parcours" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_titre_fronton" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_titre_seuil" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_titre_institution" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_titre_constitution" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_titre_manifeste" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_titre_note_epistemologique" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_titre_ouvrage" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_titre_laboratoire" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_titre_concepts" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_titre_transmission" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_titre_declaration" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_titre_utilisateurs" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_pagination_nav_aria" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_pagination_precedente" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_pagination_suivante" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_pagination_retour_debut" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_sommaire_titre" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_pied_adresse" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_pied_email" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_pied_colonne_seuil" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_pied_fronton" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_pied_mentions" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_pied_lien_mentions_legales" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_pied_lien_confidentialite" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_pied_lien_librairie" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_pied_lien_blog" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_pied_lien_cgv" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_seo_titre_defaut" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_seo_modele_titre" varchar;
  ALTER TABLE "_contenu_site_navigation_v" ADD COLUMN "version_seo_description" varchar;
  ALTER TABLE "contenu_site_interface_boucle_etapes" ADD COLUMN "repere" varchar;
  ALTER TABLE "contenu_site_interface_boucle_etapes" ADD COLUMN "texte" varchar;
  ALTER TABLE "contenu_site_interface_commander_etapes_paiement" ADD COLUMN "texte" varchar;
  ALTER TABLE "contenu_site_interface_commander_etapes_devis" ADD COLUMN "texte" varchar;
  ALTER TABLE "contenu_site_interface_commander_moyens" ADD COLUMN "titre" varchar;
  ALTER TABLE "contenu_site_interface_commander_moyens" ADD COLUMN "detail" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "sommaire_titre" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "badge_acces_libre" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "badge_dans_ouvrage" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "fil_ariane_aria" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "concept_definition" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "concept_portee" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "ressource_debloque" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "ressource_en_preparation" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "ressource_classification" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "ressource_volume" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "ressource_statut" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "ressource_soumission" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "ressource_resume_suffixe" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "ressource_concepts_mobilises" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "ressource_telecharger" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "ressource_bientot" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "ressource_reserve_titre" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "ressource_reserve" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "ressource_saisir_code" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "niveau_module_i" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "niveau_module_ii" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "niveau_module_iii" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "niveau_inconnu" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "boucle_aria" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "boucle_ici" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "boucle_legende" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "code_copier" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "code_copie" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "legal_fil_accueil" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "comparaison_legende" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "comparaison_comparer" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "comparaison_public_cible" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "comparaison_duree" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "comparaison_prerequis" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "comparaison_regime_b2b" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "comparaison_regime_b2c" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "comparaison_acces" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "comparaison_programme" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "comparaison_tarifs" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "comparaison_programme_ouvrir" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "comparaison_programme_fermer" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "comparaison_livrables" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "comparaison_onglets_aria" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "commander_seo_titre" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "commander_seo_description" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "commander_fil_transmission" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "commander_duree" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "commander_prerequis" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "commander_ce_que_vous_recevez" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "commander_voir_programme" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "commander_bientot_titre" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "commander_bientot_texte" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "commander_bientot_lien" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "commander_formulaire_titre" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "commander_devis_titre" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "commander_apres_demande" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "commander_paiement_securise" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "commander_question" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "commander_question_lien" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "confirmation_seo_titre" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "confirmation_fil_transmission" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "confirmation_fil_confirmation" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "confirmation_introuvable_titre" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "confirmation_introuvable_texte" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "confirmation_devis_titre" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "confirmation_devis_texte" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "confirmation_confirmee_titre" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "confirmation_confirmee_texte" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "confirmation_votre_code" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "confirmation_acceder_laboratoire" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "confirmation_attente_titre" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "confirmation_attente_texte" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "erreur404_surtitre" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "erreur404_titre" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "erreur404_texte" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "erreur404_accueil" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "erreur404_tomes" varchar;
  ALTER TABLE "contenu_site_interface" ADD COLUMN "erreur404_plan" varchar;
  ALTER TABLE "_contenu_site_interface_v_version_boucle_etapes" ADD COLUMN "repere" varchar;
  ALTER TABLE "_contenu_site_interface_v_version_boucle_etapes" ADD COLUMN "texte" varchar;
  ALTER TABLE "_contenu_site_interface_v_version_commander_etapes_paiement" ADD COLUMN "texte" varchar;
  ALTER TABLE "_contenu_site_interface_v_version_commander_etapes_devis" ADD COLUMN "texte" varchar;
  ALTER TABLE "_contenu_site_interface_v_version_commander_moyens" ADD COLUMN "titre" varchar;
  ALTER TABLE "_contenu_site_interface_v_version_commander_moyens" ADD COLUMN "detail" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_sommaire_titre" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_badge_acces_libre" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_badge_dans_ouvrage" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_fil_ariane_aria" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_concept_definition" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_concept_portee" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_ressource_debloque" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_ressource_en_preparation" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_ressource_classification" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_ressource_volume" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_ressource_statut" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_ressource_soumission" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_ressource_resume_suffixe" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_ressource_concepts_mobilises" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_ressource_telecharger" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_ressource_bientot" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_ressource_reserve_titre" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_ressource_reserve" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_ressource_saisir_code" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_niveau_module_i" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_niveau_module_ii" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_niveau_module_iii" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_niveau_inconnu" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_boucle_aria" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_boucle_ici" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_boucle_legende" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_code_copier" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_code_copie" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_legal_fil_accueil" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_comparaison_legende" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_comparaison_comparer" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_comparaison_public_cible" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_comparaison_duree" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_comparaison_prerequis" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_comparaison_regime_b2b" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_comparaison_regime_b2c" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_comparaison_acces" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_comparaison_programme" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_comparaison_tarifs" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_comparaison_programme_ouvrir" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_comparaison_programme_fermer" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_comparaison_livrables" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_comparaison_onglets_aria" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_commander_seo_titre" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_commander_seo_description" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_commander_fil_transmission" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_commander_duree" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_commander_prerequis" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_commander_ce_que_vous_recevez" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_commander_voir_programme" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_commander_bientot_titre" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_commander_bientot_texte" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_commander_bientot_lien" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_commander_formulaire_titre" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_commander_devis_titre" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_commander_apres_demande" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_commander_paiement_securise" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_commander_question" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_commander_question_lien" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_confirmation_seo_titre" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_confirmation_fil_transmission" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_confirmation_fil_confirmation" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_confirmation_introuvable_titre" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_confirmation_introuvable_texte" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_confirmation_devis_titre" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_confirmation_devis_texte" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_confirmation_confirmee_titre" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_confirmation_confirmee_texte" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_confirmation_votre_code" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_confirmation_acceder_laboratoire" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_confirmation_attente_titre" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_confirmation_attente_texte" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_erreur404_surtitre" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_erreur404_titre" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_erreur404_texte" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_erreur404_accueil" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_erreur404_tomes" varchar;
  ALTER TABLE "_contenu_site_interface_v" ADD COLUMN "version_erreur404_plan" varchar;
  ALTER TABLE "contenu_site_formulaires_pays" ADD COLUMN "code" varchar;
  ALTER TABLE "contenu_site_formulaires_pays" ADD COLUMN "libelle" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "commun_nom" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "commun_email" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "commun_organisation" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "commun_champ_obligatoire" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "commun_erreur" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "commun_indisponible" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "contact_facultatif" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "contact_objet" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "contact_message" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "contact_consentement" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "contact_envoi" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "contact_bouton" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "contact_succes_titre" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "contact_succes_texte" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "inscription_regime_choix" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "inscription_regime" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "inscription_regime_b2b" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "inscription_regime_b2c" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "inscription_telephone" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "inscription_telephone_exemple" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "inscription_pays" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "inscription_consentement" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "inscription_recapitulatif" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "inscription_paiement_securise" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "inscription_traitement" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "inscription_payer" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "inscription_devis" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "acces_code" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "acces_exemple" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "acces_verification" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "acces_debloquer" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "acces_actif" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "acces_retirer" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "acces_erreur" varchar;
  ALTER TABLE "contenu_site_formulaires" ADD COLUMN "acces_indisponible" varchar;
  ALTER TABLE "_contenu_site_formulaires_v_version_pays" ADD COLUMN "code" varchar;
  ALTER TABLE "_contenu_site_formulaires_v_version_pays" ADD COLUMN "libelle" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_commun_nom" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_commun_email" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_commun_organisation" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_commun_champ_obligatoire" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_commun_erreur" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_commun_indisponible" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_contact_facultatif" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_contact_objet" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_contact_message" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_contact_consentement" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_contact_envoi" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_contact_bouton" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_contact_succes_titre" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_contact_succes_texte" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_inscription_regime_choix" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_inscription_regime" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_inscription_regime_b2b" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_inscription_regime_b2c" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_inscription_telephone" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_inscription_telephone_exemple" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_inscription_pays" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_inscription_consentement" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_inscription_recapitulatif" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_inscription_paiement_securise" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_inscription_traitement" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_inscription_payer" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_inscription_devis" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_acces_code" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_acces_exemple" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_acces_verification" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_acces_debloquer" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_acces_actif" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_acces_retirer" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_acces_erreur" varchar;
  ALTER TABLE "_contenu_site_formulaires_v" ADD COLUMN "version_acces_indisponible" varchar;
  ALTER TABLE "contenu_site_lecture" ADD COLUMN "seo_tome_titre" varchar;
  ALTER TABLE "contenu_site_lecture" ADD COLUMN "seo_tome_description" varchar;
  ALTER TABLE "contenu_site_lecture" ADD COLUMN "seo_texte_titre" varchar;
  ALTER TABLE "contenu_site_lecture" ADD COLUMN "seo_texte_description" varchar;
  ALTER TABLE "contenu_site_lecture" ADD COLUMN "sommaire_surtitre" varchar;
  ALTER TABLE "contenu_site_lecture" ADD COLUMN "sommaire_commencer" varchar;
  ALTER TABLE "contenu_site_lecture" ADD COLUMN "sommaire_compteur" varchar;
  ALTER TABLE "contenu_site_lecture" ADD COLUMN "sommaire_plan_titre" varchar;
  ALTER TABLE "contenu_site_lecture" ADD COLUMN "sommaire_lire_integral" varchar;
  ALTER TABLE "contenu_site_lecture" ADD COLUMN "sommaire_plan_note" varchar;
  ALTER TABLE "contenu_site_lecture" ADD COLUMN "texte_position" varchar;
  ALTER TABLE "contenu_site_lecture" ADD COLUMN "texte_duree" varchar;
  ALTER TABLE "contenu_site_lecture" ADD COLUMN "rail_sommaire" varchar;
  ALTER TABLE "contenu_site_lecture" ADD COLUMN "navigation_aria" varchar;
  ALTER TABLE "contenu_site_lecture" ADD COLUMN "navigation_ouvrages" varchar;
  ALTER TABLE "contenu_site_lecture" ADD COLUMN "navigation_suivant_titre" varchar;
  ALTER TABLE "contenu_site_lecture" ADD COLUMN "navigation_precedent" varchar;
  ALTER TABLE "contenu_site_lecture" ADD COLUMN "citer_titre" varchar;
  ALTER TABLE "contenu_site_lecture" ADD COLUMN "citer_reference" varchar;
  ALTER TABLE "contenu_site_lecture" ADD COLUMN "citer_copier" varchar;
  ALTER TABLE "contenu_site_lecture" ADD COLUMN "citer_copiee" varchar;
  ALTER TABLE "contenu_site_lecture" ADD COLUMN "acquerir_bouton" varchar;
  ALTER TABLE "contenu_site_lecture" ADD COLUMN "acquerir_nouvel_onglet" varchar;
  ALTER TABLE "contenu_site_lecture" ADD COLUMN "acquerir_paiement" varchar;
  ALTER TABLE "_contenu_site_lecture_v" ADD COLUMN "version_seo_tome_titre" varchar;
  ALTER TABLE "_contenu_site_lecture_v" ADD COLUMN "version_seo_tome_description" varchar;
  ALTER TABLE "_contenu_site_lecture_v" ADD COLUMN "version_seo_texte_titre" varchar;
  ALTER TABLE "_contenu_site_lecture_v" ADD COLUMN "version_seo_texte_description" varchar;
  ALTER TABLE "_contenu_site_lecture_v" ADD COLUMN "version_sommaire_surtitre" varchar;
  ALTER TABLE "_contenu_site_lecture_v" ADD COLUMN "version_sommaire_commencer" varchar;
  ALTER TABLE "_contenu_site_lecture_v" ADD COLUMN "version_sommaire_compteur" varchar;
  ALTER TABLE "_contenu_site_lecture_v" ADD COLUMN "version_sommaire_plan_titre" varchar;
  ALTER TABLE "_contenu_site_lecture_v" ADD COLUMN "version_sommaire_lire_integral" varchar;
  ALTER TABLE "_contenu_site_lecture_v" ADD COLUMN "version_sommaire_plan_note" varchar;
  ALTER TABLE "_contenu_site_lecture_v" ADD COLUMN "version_texte_position" varchar;
  ALTER TABLE "_contenu_site_lecture_v" ADD COLUMN "version_texte_duree" varchar;
  ALTER TABLE "_contenu_site_lecture_v" ADD COLUMN "version_rail_sommaire" varchar;
  ALTER TABLE "_contenu_site_lecture_v" ADD COLUMN "version_navigation_aria" varchar;
  ALTER TABLE "_contenu_site_lecture_v" ADD COLUMN "version_navigation_ouvrages" varchar;
  ALTER TABLE "_contenu_site_lecture_v" ADD COLUMN "version_navigation_suivant_titre" varchar;
  ALTER TABLE "_contenu_site_lecture_v" ADD COLUMN "version_navigation_precedent" varchar;
  ALTER TABLE "_contenu_site_lecture_v" ADD COLUMN "version_citer_titre" varchar;
  ALTER TABLE "_contenu_site_lecture_v" ADD COLUMN "version_citer_reference" varchar;
  ALTER TABLE "_contenu_site_lecture_v" ADD COLUMN "version_citer_copier" varchar;
  ALTER TABLE "_contenu_site_lecture_v" ADD COLUMN "version_citer_copiee" varchar;
  ALTER TABLE "_contenu_site_lecture_v" ADD COLUMN "version_acquerir_bouton" varchar;
  ALTER TABLE "_contenu_site_lecture_v" ADD COLUMN "version_acquerir_nouvel_onglet" varchar;
  ALTER TABLE "_contenu_site_lecture_v" ADD COLUMN "version_acquerir_paiement" varchar;
  ALTER TABLE "recueils_tome_i_presentation" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "recueils_tome_i_parties" ADD COLUMN "titre" varchar NOT NULL;
  ALTER TABLE "recueils_tome_i_parties" ADD COLUMN "description" varchar;
  ALTER TABLE "recueils_tome_i_plan" ADD COLUMN "titre" varchar NOT NULL;
  ALTER TABLE "recueils_tome_i_plan" ADD COLUMN "libre" varchar;
  ALTER TABLE "recueils_tome_ii_presentation" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "recueils_tome_ii_parties" ADD COLUMN "titre" varchar NOT NULL;
  ALTER TABLE "recueils_tome_ii_parties" ADD COLUMN "description" varchar;
  ALTER TABLE "recueils_tome_ii_plan" ADD COLUMN "titre" varchar NOT NULL;
  ALTER TABLE "recueils_tome_ii_plan" ADD COLUMN "libre" varchar;
  ALTER TABLE "recueils" ADD COLUMN "tome_i_etiquette" varchar;
  ALTER TABLE "recueils" ADD COLUMN "tome_i_titre" varchar;
  ALTER TABLE "recueils" ADD COLUMN "tome_i_sous_titre" varchar;
  ALTER TABLE "recueils" ADD COLUMN "tome_ii_etiquette" varchar;
  ALTER TABLE "recueils" ADD COLUMN "tome_ii_titre" varchar;
  ALTER TABLE "recueils" ADD COLUMN "tome_ii_sous_titre" varchar;
  ALTER TABLE "_recueils_v_version_tome_i_presentation" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "_recueils_v_version_tome_i_parties" ADD COLUMN "titre" varchar NOT NULL;
  ALTER TABLE "_recueils_v_version_tome_i_parties" ADD COLUMN "description" varchar;
  ALTER TABLE "_recueils_v_version_tome_i_plan" ADD COLUMN "titre" varchar NOT NULL;
  ALTER TABLE "_recueils_v_version_tome_i_plan" ADD COLUMN "libre" varchar;
  ALTER TABLE "_recueils_v_version_tome_ii_presentation" ADD COLUMN "texte" varchar NOT NULL;
  ALTER TABLE "_recueils_v_version_tome_ii_parties" ADD COLUMN "titre" varchar NOT NULL;
  ALTER TABLE "_recueils_v_version_tome_ii_parties" ADD COLUMN "description" varchar;
  ALTER TABLE "_recueils_v_version_tome_ii_plan" ADD COLUMN "titre" varchar NOT NULL;
  ALTER TABLE "_recueils_v_version_tome_ii_plan" ADD COLUMN "libre" varchar;
  ALTER TABLE "_recueils_v" ADD COLUMN "version_tome_i_etiquette" varchar;
  ALTER TABLE "_recueils_v" ADD COLUMN "version_tome_i_titre" varchar;
  ALTER TABLE "_recueils_v" ADD COLUMN "version_tome_i_sous_titre" varchar;
  ALTER TABLE "_recueils_v" ADD COLUMN "version_tome_ii_etiquette" varchar;
  ALTER TABLE "_recueils_v" ADD COLUMN "version_tome_ii_titre" varchar;
  ALTER TABLE "_recueils_v" ADD COLUMN "version_tome_ii_sous_titre" varchar;
  DROP TYPE "public"."_locales";`)
}
