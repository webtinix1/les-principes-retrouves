import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "contenu_note_epistemologique_2" (
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "contenu_note_epistemologique_2_locales" (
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
  
  CREATE TABLE "_contenu_note_epistemologique_2_v" (
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_contenu_note_epistemologique_2_v_locales" (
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
  
  CREATE TABLE "contenu_librairie_2" (
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "contenu_librairie_2_locales" (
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
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_librairie_2_v" (
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_contenu_librairie_2_v_locales" (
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
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "contenu_librairie_3" (
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "contenu_librairie_3_locales" (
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
  
  CREATE TABLE "_contenu_librairie_3_v" (
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_contenu_librairie_3_v_locales" (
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
  
  CREATE TABLE "contenu_utilisateurs_2" (
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "contenu_utilisateurs_2_locales" (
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
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_utilisateurs_2_v" (
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_contenu_utilisateurs_2_v_locales" (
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
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "contenu_utilisateurs_3" (
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "contenu_utilisateurs_3_locales" (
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
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "_contenu_utilisateurs_3_v" (
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_contenu_utilisateurs_3_v_locales" (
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
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" uuid NOT NULL
  );
  
  CREATE TABLE "contenu_utilisateurs_4" (
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "contenu_utilisateurs_4_locales" (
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
  
  CREATE TABLE "_contenu_utilisateurs_4_v" (
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_contenu_utilisateurs_4_v_locales" (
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
  
  CREATE TABLE "contenu_site_navigation_2" (
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "contenu_site_navigation_2_locales" (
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
  
  CREATE TABLE "_contenu_site_navigation_2_v" (
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_contenu_site_navigation_2_v_locales" (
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
  
  CREATE TABLE "contenu_site_interface_2" (
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "contenu_site_interface_2_locales" (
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
  
  CREATE TABLE "_contenu_site_interface_2_v" (
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_contenu_site_interface_2_v_locales" (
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
  
  ALTER TABLE "contenu_note_epistemologique_2_locales" ADD CONSTRAINT "contenu_note_epistemologique_2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_note_epistemologique_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_note_epistemologique_2_v_locales" ADD CONSTRAINT "_contenu_note_epistemologique_2_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_note_epistemologique_2_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_librairie_2_locales" ADD CONSTRAINT "contenu_librairie_2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_librairie_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_librairie_2_v_locales" ADD CONSTRAINT "_contenu_librairie_2_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_librairie_2_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_librairie_3_locales" ADD CONSTRAINT "contenu_librairie_3_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_librairie_3"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_librairie_3_v_locales" ADD CONSTRAINT "_contenu_librairie_3_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_librairie_3_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_utilisateurs_2_locales" ADD CONSTRAINT "contenu_utilisateurs_2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_utilisateurs_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_utilisateurs_2_v_locales" ADD CONSTRAINT "_contenu_utilisateurs_2_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_utilisateurs_2_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_utilisateurs_3_locales" ADD CONSTRAINT "contenu_utilisateurs_3_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_utilisateurs_3"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_utilisateurs_3_v_locales" ADD CONSTRAINT "_contenu_utilisateurs_3_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_utilisateurs_3_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_utilisateurs_4_locales" ADD CONSTRAINT "contenu_utilisateurs_4_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_utilisateurs_4"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_utilisateurs_4_v_locales" ADD CONSTRAINT "_contenu_utilisateurs_4_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_utilisateurs_4_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_site_navigation_2_locales" ADD CONSTRAINT "contenu_site_navigation_2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_site_navigation_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_site_navigation_2_v_locales" ADD CONSTRAINT "_contenu_site_navigation_2_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_site_navigation_2_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contenu_site_interface_2_locales" ADD CONSTRAINT "contenu_site_interface_2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contenu_site_interface_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contenu_site_interface_2_v_locales" ADD CONSTRAINT "_contenu_site_interface_2_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contenu_site_interface_2_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "contenu_note_epistemologique_2_locales_locale_parent_id_uniq" ON "contenu_note_epistemologique_2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_note_epistemologique_2_locales_parent_id_idx" ON "contenu_note_epistemologique_2_locales" USING btree ("_parent_id");
  CREATE INDEX "_contenu_note_epistemologique_2_v_created_at_idx" ON "_contenu_note_epistemologique_2_v" USING btree ("created_at");
  CREATE INDEX "_contenu_note_epistemologique_2_v_updated_at_idx" ON "_contenu_note_epistemologique_2_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_contenu_note_epistemologique_2_v_locales_locale_parent_id_u" ON "_contenu_note_epistemologique_2_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_note_epistemologique_2_v_locales_parent_id_idx" ON "_contenu_note_epistemologique_2_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_librairie_2_locales_locale_parent_id_unique" ON "contenu_librairie_2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_librairie_2_locales_parent_id_idx" ON "contenu_librairie_2_locales" USING btree ("_parent_id");
  CREATE INDEX "_contenu_librairie_2_v_created_at_idx" ON "_contenu_librairie_2_v" USING btree ("created_at");
  CREATE INDEX "_contenu_librairie_2_v_updated_at_idx" ON "_contenu_librairie_2_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_contenu_librairie_2_v_locales_locale_parent_id_unique" ON "_contenu_librairie_2_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_librairie_2_v_locales_parent_id_idx" ON "_contenu_librairie_2_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_librairie_3_locales_locale_parent_id_unique" ON "contenu_librairie_3_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_librairie_3_locales_parent_id_idx" ON "contenu_librairie_3_locales" USING btree ("_parent_id");
  CREATE INDEX "_contenu_librairie_3_v_created_at_idx" ON "_contenu_librairie_3_v" USING btree ("created_at");
  CREATE INDEX "_contenu_librairie_3_v_updated_at_idx" ON "_contenu_librairie_3_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_contenu_librairie_3_v_locales_locale_parent_id_unique" ON "_contenu_librairie_3_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_librairie_3_v_locales_parent_id_idx" ON "_contenu_librairie_3_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_utilisateurs_2_locales_locale_parent_id_unique" ON "contenu_utilisateurs_2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_utilisateurs_2_locales_parent_id_idx" ON "contenu_utilisateurs_2_locales" USING btree ("_parent_id");
  CREATE INDEX "_contenu_utilisateurs_2_v_created_at_idx" ON "_contenu_utilisateurs_2_v" USING btree ("created_at");
  CREATE INDEX "_contenu_utilisateurs_2_v_updated_at_idx" ON "_contenu_utilisateurs_2_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_contenu_utilisateurs_2_v_locales_locale_parent_id_unique" ON "_contenu_utilisateurs_2_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_utilisateurs_2_v_locales_parent_id_idx" ON "_contenu_utilisateurs_2_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_utilisateurs_3_locales_locale_parent_id_unique" ON "contenu_utilisateurs_3_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_utilisateurs_3_locales_parent_id_idx" ON "contenu_utilisateurs_3_locales" USING btree ("_parent_id");
  CREATE INDEX "_contenu_utilisateurs_3_v_created_at_idx" ON "_contenu_utilisateurs_3_v" USING btree ("created_at");
  CREATE INDEX "_contenu_utilisateurs_3_v_updated_at_idx" ON "_contenu_utilisateurs_3_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_contenu_utilisateurs_3_v_locales_locale_parent_id_unique" ON "_contenu_utilisateurs_3_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_utilisateurs_3_v_locales_parent_id_idx" ON "_contenu_utilisateurs_3_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_utilisateurs_4_locales_locale_parent_id_unique" ON "contenu_utilisateurs_4_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_utilisateurs_4_locales_parent_id_idx" ON "contenu_utilisateurs_4_locales" USING btree ("_parent_id");
  CREATE INDEX "_contenu_utilisateurs_4_v_created_at_idx" ON "_contenu_utilisateurs_4_v" USING btree ("created_at");
  CREATE INDEX "_contenu_utilisateurs_4_v_updated_at_idx" ON "_contenu_utilisateurs_4_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_contenu_utilisateurs_4_v_locales_locale_parent_id_unique" ON "_contenu_utilisateurs_4_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_utilisateurs_4_v_locales_parent_id_idx" ON "_contenu_utilisateurs_4_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_site_navigation_2_locales_locale_parent_id_unique" ON "contenu_site_navigation_2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_site_navigation_2_locales_parent_id_idx" ON "contenu_site_navigation_2_locales" USING btree ("_parent_id");
  CREATE INDEX "_contenu_site_navigation_2_v_created_at_idx" ON "_contenu_site_navigation_2_v" USING btree ("created_at");
  CREATE INDEX "_contenu_site_navigation_2_v_updated_at_idx" ON "_contenu_site_navigation_2_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_contenu_site_navigation_2_v_locales_locale_parent_id_unique" ON "_contenu_site_navigation_2_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_site_navigation_2_v_locales_parent_id_idx" ON "_contenu_site_navigation_2_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contenu_site_interface_2_locales_locale_parent_id_unique" ON "contenu_site_interface_2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contenu_site_interface_2_locales_parent_id_idx" ON "contenu_site_interface_2_locales" USING btree ("_parent_id");
  CREATE INDEX "_contenu_site_interface_2_v_created_at_idx" ON "_contenu_site_interface_2_v" USING btree ("created_at");
  CREATE INDEX "_contenu_site_interface_2_v_updated_at_idx" ON "_contenu_site_interface_2_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_contenu_site_interface_2_v_locales_locale_parent_id_unique" ON "_contenu_site_interface_2_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contenu_site_interface_2_v_locales_parent_id_idx" ON "_contenu_site_interface_2_v_locales" USING btree ("_parent_id");
  -- Déplacement des textes vers les nouveaux globals (« <page>_2 », « _3 »…)
  -- AVANT la suppression des colonnes dans le global d'origine : une ligne
  -- par nouveau global, puis recopie de chaque langue déjà saisie.
  DO $$
  DECLARE
    t record;
    partie text;
    origine text;
    cols text;
    nid uuid;
  BEGIN
    FOR t IN
      SELECT table_name FROM information_schema.tables
      WHERE table_schema = 'public' AND table_name ~ '^contenu_[a-z_]+_[0-9]+_locales$'
    LOOP
      partie := left(t.table_name, length(t.table_name) - 8);
      origine := regexp_replace(partie, '_[0-9]+$', '') || '_locales';
      SELECT string_agg(quote_ident(c.column_name), ', ' ORDER BY c.ordinal_position) INTO cols
      FROM information_schema.columns c
      WHERE c.table_schema = 'public' AND c.table_name = t.table_name
        AND c.column_name NOT IN ('id', '_locale', '_parent_id')
        AND EXISTS (
          SELECT 1 FROM information_schema.columns p
          WHERE p.table_schema = 'public' AND p.table_name = origine AND p.column_name = c.column_name
        );
      EXECUTE format('SELECT id FROM %I LIMIT 1', partie) INTO nid;
      IF nid IS NULL THEN
        EXECUTE format('INSERT INTO %I (updated_at, created_at) VALUES (now(), now()) RETURNING id', partie) INTO nid;
      END IF;
      IF cols IS NOT NULL THEN
        EXECUTE format(
          'INSERT INTO %I (%s, "_locale", "_parent_id") SELECT %s, "_locale", %L::uuid FROM %I ON CONFLICT DO NOTHING',
          t.table_name, cols, cols, nid, origine
        );
      END IF;
    END LOOP;
  END $$;

  ALTER TABLE "contenu_note_epistemologique_locales" DROP COLUMN "unite_titre";
  ALTER TABLE "contenu_note_epistemologique_locales" DROP COLUMN "unite_corps";
  ALTER TABLE "contenu_note_epistemologique_locales" DROP COLUMN "unite_formule";
  ALTER TABLE "contenu_note_epistemologique_locales" DROP COLUMN "unite_suite";
  ALTER TABLE "contenu_note_epistemologique_locales" DROP COLUMN "unite_formule_2";
  ALTER TABLE "contenu_note_epistemologique_locales" DROP COLUMN "acte_deces_titre";
  ALTER TABLE "contenu_note_epistemologique_locales" DROP COLUMN "acte_deces_corps";
  ALTER TABLE "contenu_note_epistemologique_locales" DROP COLUMN "grandeur_titre";
  ALTER TABLE "contenu_note_epistemologique_locales" DROP COLUMN "grandeur_corps";
  ALTER TABLE "contenu_note_epistemologique_locales" DROP COLUMN "canon_sept_titre";
  ALTER TABLE "contenu_note_epistemologique_locales" DROP COLUMN "canon_sept_intro";
  ALTER TABLE "contenu_note_epistemologique_locales" DROP COLUMN "canon_sept_conclusion";
  ALTER TABLE "contenu_note_epistemologique_locales" DROP COLUMN "livre_titre";
  ALTER TABLE "contenu_note_epistemologique_locales" DROP COLUMN "livre_corps";
  ALTER TABLE "_contenu_note_epistemologique_v_locales" DROP COLUMN "version_unite_titre";
  ALTER TABLE "_contenu_note_epistemologique_v_locales" DROP COLUMN "version_unite_corps";
  ALTER TABLE "_contenu_note_epistemologique_v_locales" DROP COLUMN "version_unite_formule";
  ALTER TABLE "_contenu_note_epistemologique_v_locales" DROP COLUMN "version_unite_suite";
  ALTER TABLE "_contenu_note_epistemologique_v_locales" DROP COLUMN "version_unite_formule_2";
  ALTER TABLE "_contenu_note_epistemologique_v_locales" DROP COLUMN "version_acte_deces_titre";
  ALTER TABLE "_contenu_note_epistemologique_v_locales" DROP COLUMN "version_acte_deces_corps";
  ALTER TABLE "_contenu_note_epistemologique_v_locales" DROP COLUMN "version_grandeur_titre";
  ALTER TABLE "_contenu_note_epistemologique_v_locales" DROP COLUMN "version_grandeur_corps";
  ALTER TABLE "_contenu_note_epistemologique_v_locales" DROP COLUMN "version_canon_sept_titre";
  ALTER TABLE "_contenu_note_epistemologique_v_locales" DROP COLUMN "version_canon_sept_intro";
  ALTER TABLE "_contenu_note_epistemologique_v_locales" DROP COLUMN "version_canon_sept_conclusion";
  ALTER TABLE "_contenu_note_epistemologique_v_locales" DROP COLUMN "version_livre_titre";
  ALTER TABLE "_contenu_note_epistemologique_v_locales" DROP COLUMN "version_livre_corps";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "commande_seo_titre";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "commande_surtitre";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "commande_titre";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "commande_intro";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "commande_retour";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "commande_ouvrage";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "commande_quantite";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "commande_coordonnees";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "commande_nom";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "commande_email";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "commande_telephone";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "commande_adresse_titre";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "commande_adresse1";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "commande_adresse2";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "commande_code_postal";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "commande_ville";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "commande_pays";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "commande_recap";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "commande_recap_exemplaires";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "commande_recap_livraison";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "commande_recap_total";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "commande_recap_delai";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "commande_livraison_indisponible";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "commande_consentement";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "commande_bouton";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "commande_traitement";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "commande_erreur";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "commande_ferme";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "suivi_titre";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "suivi_surtitre";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "suivi_statut";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "suivi_attente";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "suivi_payee";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "suivi_en_impression";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "suivi_expediee";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "suivi_livree";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "suivi_annulee";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "suivi_remboursee";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "suivi_transporteur";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "suivi_numero_suivi";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "suivi_total";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "suivi_libelle_en_attente_paiement";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "suivi_libelle_payee";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "suivi_libelle_en_impression";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "suivi_libelle_expediee";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "suivi_libelle_livree";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "suivi_libelle_annulee";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "suivi_libelle_remboursee";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "suivi_reclamation";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "reclamation_seo_titre";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "reclamation_titre";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "reclamation_intro";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "reclamation_nom";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "reclamation_email";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "reclamation_reference";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "reclamation_objet";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "reclamation_message";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "reclamation_bouton";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "reclamation_succes";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "reclamation_erreur";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "mail_acheteur_objet";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "mail_acheteur_corps";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "mail_expedition_objet";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "mail_expedition_corps";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "mail_auteur_objet";
  ALTER TABLE "contenu_librairie_locales" DROP COLUMN "mail_auteur_corps";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_commande_seo_titre";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_commande_surtitre";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_commande_titre";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_commande_intro";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_commande_retour";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_commande_ouvrage";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_commande_quantite";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_commande_coordonnees";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_commande_nom";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_commande_email";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_commande_telephone";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_commande_adresse_titre";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_commande_adresse1";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_commande_adresse2";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_commande_code_postal";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_commande_ville";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_commande_pays";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_commande_recap";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_commande_recap_exemplaires";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_commande_recap_livraison";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_commande_recap_total";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_commande_recap_delai";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_commande_livraison_indisponible";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_commande_consentement";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_commande_bouton";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_commande_traitement";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_commande_erreur";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_commande_ferme";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_suivi_titre";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_suivi_surtitre";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_suivi_statut";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_suivi_attente";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_suivi_payee";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_suivi_en_impression";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_suivi_expediee";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_suivi_livree";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_suivi_annulee";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_suivi_remboursee";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_suivi_transporteur";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_suivi_numero_suivi";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_suivi_total";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_suivi_libelle_en_attente_paiement";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_suivi_libelle_payee";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_suivi_libelle_en_impression";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_suivi_libelle_expediee";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_suivi_libelle_livree";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_suivi_libelle_annulee";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_suivi_libelle_remboursee";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_suivi_reclamation";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_reclamation_seo_titre";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_reclamation_titre";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_reclamation_intro";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_reclamation_nom";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_reclamation_email";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_reclamation_reference";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_reclamation_objet";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_reclamation_message";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_reclamation_bouton";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_reclamation_succes";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_reclamation_erreur";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_mail_acheteur_objet";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_mail_acheteur_corps";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_mail_expedition_objet";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_mail_expedition_corps";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_mail_auteur_objet";
  ALTER TABLE "_contenu_librairie_v_locales" DROP COLUMN "version_mail_auteur_corps";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "oubli_titre";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "oubli_bouton";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "oubli_confirmation";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "reinit_titre";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "reinit_champ";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "reinit_bouton";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "reinit_succes";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "reinit_invalide";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "verif_succes";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "verif_invalide";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "moncompte_titre";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "moncompte_identifie";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "moncompte_enregistrer";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "moncompte_enregistre";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "moncompte_deconnexion";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "moncompte_suppression_titre";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "moncompte_suppression_texte";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "moncompte_suppression_mdp";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "moncompte_suppression_bouton";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "moncompte_supprime";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "service_titre";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "service_nom";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "service_email";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "service_nature";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "service_nature_choisir";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "service_message";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "service_bouton";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "collaboration_titre";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "collaboration_nom";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "collaboration_email";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "collaboration_institution";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "collaboration_type";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "collaboration_type_choisir";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "collaboration_presentation";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "collaboration_bouton";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "lecteur_titre";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "lecteur_texte";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "lecteur_demandes";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "lecteur_aucune_demande";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "lecteur_ressources";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "lecteur_aucune_ressource";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "lecteur_col_identifiant";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "lecteur_col_nature";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "lecteur_col_date";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "lecteur_col_statut";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "donnees_titre";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "donnees_intro";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "donnees_profils_titre";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "donnees_profils_texte";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "donnees_activites_titre";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "donnees_activites_texte";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "donnees_interets_titre";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "donnees_interets_texte";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "donnees_consentements_titre";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "donnees_consentements_texte";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "donnees_commandes_titre";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "donnees_commandes_texte";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "donnees_soutiens_titre";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "donnees_soutiens_texte";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "donnees_statuts_titre";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "donnees_statuts_texte";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "fin_titre";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "fin_texte";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "message_inscription_ok";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "message_demande_ok";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "message_collaboration_ok";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "message_envoi";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "message_erreur_champs";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "message_erreur_mot_de_passe";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "message_erreur_identifiants";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "message_erreur_non_verifie";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "message_erreur_verrouille";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "message_erreur_limite";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "message_erreur_robot";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "message_erreur_connexion_requise";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "message_erreur_generique";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "opt_nature_information";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "opt_nature_documentaire";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "opt_nature_institutionnelle";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "opt_nature_ouvrages";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "opt_nature_autre";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "opt_collaboration_scientifique";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "opt_collaboration_universitaire";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "opt_collaboration_institutionnelle";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "opt_collaboration_editoriale";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "opt_collaboration_autre";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "opt_interet_recherche";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "opt_interet_droit";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "opt_interet_epistemologie";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "opt_interet_ouvrages";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "opt_interet_autre";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "opt_statut_nouvelle";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "opt_statut_en_cours";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "opt_statut_traitee";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "opt_statut_classee";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "mail_verification_objet";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "mail_verification_corps";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "mail_reinitialisation_objet";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "mail_reinitialisation_corps";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "mail_existant_objet";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "mail_existant_corps";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "mail_service_objet";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "mail_service_corps";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "mail_collaboration_objet";
  ALTER TABLE "contenu_utilisateurs_locales" DROP COLUMN "mail_collaboration_corps";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_oubli_titre";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_oubli_bouton";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_oubli_confirmation";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_reinit_titre";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_reinit_champ";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_reinit_bouton";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_reinit_succes";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_reinit_invalide";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_verif_succes";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_verif_invalide";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_moncompte_titre";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_moncompte_identifie";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_moncompte_enregistrer";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_moncompte_enregistre";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_moncompte_deconnexion";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_moncompte_suppression_titre";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_moncompte_suppression_texte";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_moncompte_suppression_mdp";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_moncompte_suppression_bouton";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_moncompte_supprime";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_service_titre";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_service_nom";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_service_email";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_service_nature";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_service_nature_choisir";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_service_message";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_service_bouton";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_collaboration_titre";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_collaboration_nom";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_collaboration_email";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_collaboration_institution";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_collaboration_type";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_collaboration_type_choisir";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_collaboration_presentation";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_collaboration_bouton";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_lecteur_titre";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_lecteur_texte";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_lecteur_demandes";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_lecteur_aucune_demande";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_lecteur_ressources";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_lecteur_aucune_ressource";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_lecteur_col_identifiant";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_lecteur_col_nature";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_lecteur_col_date";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_lecteur_col_statut";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_donnees_titre";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_donnees_intro";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_donnees_profils_titre";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_donnees_profils_texte";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_donnees_activites_titre";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_donnees_activites_texte";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_donnees_interets_titre";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_donnees_interets_texte";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_donnees_consentements_titre";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_donnees_consentements_texte";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_donnees_commandes_titre";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_donnees_commandes_texte";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_donnees_soutiens_titre";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_donnees_soutiens_texte";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_donnees_statuts_titre";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_donnees_statuts_texte";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_fin_titre";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_fin_texte";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_message_inscription_ok";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_message_demande_ok";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_message_collaboration_ok";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_message_envoi";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_message_erreur_champs";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_message_erreur_mot_de_passe";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_message_erreur_identifiants";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_message_erreur_non_verifie";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_message_erreur_verrouille";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_message_erreur_limite";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_message_erreur_robot";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_message_erreur_connexion_requise";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_message_erreur_generique";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_opt_nature_information";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_opt_nature_documentaire";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_opt_nature_institutionnelle";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_opt_nature_ouvrages";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_opt_nature_autre";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_opt_collaboration_scientifique";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_opt_collaboration_universitaire";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_opt_collaboration_institutionnelle";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_opt_collaboration_editoriale";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_opt_collaboration_autre";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_opt_interet_recherche";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_opt_interet_droit";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_opt_interet_epistemologie";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_opt_interet_ouvrages";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_opt_interet_autre";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_opt_statut_nouvelle";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_opt_statut_en_cours";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_opt_statut_traitee";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_opt_statut_classee";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_mail_verification_objet";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_mail_verification_corps";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_mail_reinitialisation_objet";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_mail_reinitialisation_corps";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_mail_existant_objet";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_mail_existant_corps";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_mail_service_objet";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_mail_service_corps";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_mail_collaboration_objet";
  ALTER TABLE "_contenu_utilisateurs_v_locales" DROP COLUMN "version_mail_collaboration_corps";
  ALTER TABLE "contenu_site_navigation_locales" DROP COLUMN "titre_fronton";
  ALTER TABLE "contenu_site_navigation_locales" DROP COLUMN "titre_seuil";
  ALTER TABLE "contenu_site_navigation_locales" DROP COLUMN "titre_institution";
  ALTER TABLE "contenu_site_navigation_locales" DROP COLUMN "titre_constitution";
  ALTER TABLE "contenu_site_navigation_locales" DROP COLUMN "titre_manifeste";
  ALTER TABLE "contenu_site_navigation_locales" DROP COLUMN "titre_note_epistemologique";
  ALTER TABLE "contenu_site_navigation_locales" DROP COLUMN "titre_ouvrage";
  ALTER TABLE "contenu_site_navigation_locales" DROP COLUMN "titre_laboratoire";
  ALTER TABLE "contenu_site_navigation_locales" DROP COLUMN "titre_concepts";
  ALTER TABLE "contenu_site_navigation_locales" DROP COLUMN "titre_transmission";
  ALTER TABLE "contenu_site_navigation_locales" DROP COLUMN "titre_declaration";
  ALTER TABLE "contenu_site_navigation_locales" DROP COLUMN "titre_utilisateurs";
  ALTER TABLE "contenu_site_navigation_locales" DROP COLUMN "pagination_nav_aria";
  ALTER TABLE "contenu_site_navigation_locales" DROP COLUMN "pagination_precedente";
  ALTER TABLE "contenu_site_navigation_locales" DROP COLUMN "pagination_suivante";
  ALTER TABLE "contenu_site_navigation_locales" DROP COLUMN "pagination_retour_debut";
  ALTER TABLE "contenu_site_navigation_locales" DROP COLUMN "sommaire_titre";
  ALTER TABLE "contenu_site_navigation_locales" DROP COLUMN "pied_adresse";
  ALTER TABLE "contenu_site_navigation_locales" DROP COLUMN "pied_email";
  ALTER TABLE "contenu_site_navigation_locales" DROP COLUMN "pied_colonne_seuil";
  ALTER TABLE "contenu_site_navigation_locales" DROP COLUMN "pied_fronton";
  ALTER TABLE "contenu_site_navigation_locales" DROP COLUMN "pied_mentions";
  ALTER TABLE "contenu_site_navigation_locales" DROP COLUMN "pied_lien_mentions_legales";
  ALTER TABLE "contenu_site_navigation_locales" DROP COLUMN "pied_lien_confidentialite";
  ALTER TABLE "contenu_site_navigation_locales" DROP COLUMN "pied_lien_librairie";
  ALTER TABLE "contenu_site_navigation_locales" DROP COLUMN "pied_lien_blog";
  ALTER TABLE "contenu_site_navigation_locales" DROP COLUMN "pied_lien_cgv";
  ALTER TABLE "contenu_site_navigation_locales" DROP COLUMN "seo_titre_defaut";
  ALTER TABLE "contenu_site_navigation_locales" DROP COLUMN "seo_modele_titre";
  ALTER TABLE "contenu_site_navigation_locales" DROP COLUMN "seo_description";
  ALTER TABLE "_contenu_site_navigation_v_locales" DROP COLUMN "version_titre_fronton";
  ALTER TABLE "_contenu_site_navigation_v_locales" DROP COLUMN "version_titre_seuil";
  ALTER TABLE "_contenu_site_navigation_v_locales" DROP COLUMN "version_titre_institution";
  ALTER TABLE "_contenu_site_navigation_v_locales" DROP COLUMN "version_titre_constitution";
  ALTER TABLE "_contenu_site_navigation_v_locales" DROP COLUMN "version_titre_manifeste";
  ALTER TABLE "_contenu_site_navigation_v_locales" DROP COLUMN "version_titre_note_epistemologique";
  ALTER TABLE "_contenu_site_navigation_v_locales" DROP COLUMN "version_titre_ouvrage";
  ALTER TABLE "_contenu_site_navigation_v_locales" DROP COLUMN "version_titre_laboratoire";
  ALTER TABLE "_contenu_site_navigation_v_locales" DROP COLUMN "version_titre_concepts";
  ALTER TABLE "_contenu_site_navigation_v_locales" DROP COLUMN "version_titre_transmission";
  ALTER TABLE "_contenu_site_navigation_v_locales" DROP COLUMN "version_titre_declaration";
  ALTER TABLE "_contenu_site_navigation_v_locales" DROP COLUMN "version_titre_utilisateurs";
  ALTER TABLE "_contenu_site_navigation_v_locales" DROP COLUMN "version_pagination_nav_aria";
  ALTER TABLE "_contenu_site_navigation_v_locales" DROP COLUMN "version_pagination_precedente";
  ALTER TABLE "_contenu_site_navigation_v_locales" DROP COLUMN "version_pagination_suivante";
  ALTER TABLE "_contenu_site_navigation_v_locales" DROP COLUMN "version_pagination_retour_debut";
  ALTER TABLE "_contenu_site_navigation_v_locales" DROP COLUMN "version_sommaire_titre";
  ALTER TABLE "_contenu_site_navigation_v_locales" DROP COLUMN "version_pied_adresse";
  ALTER TABLE "_contenu_site_navigation_v_locales" DROP COLUMN "version_pied_email";
  ALTER TABLE "_contenu_site_navigation_v_locales" DROP COLUMN "version_pied_colonne_seuil";
  ALTER TABLE "_contenu_site_navigation_v_locales" DROP COLUMN "version_pied_fronton";
  ALTER TABLE "_contenu_site_navigation_v_locales" DROP COLUMN "version_pied_mentions";
  ALTER TABLE "_contenu_site_navigation_v_locales" DROP COLUMN "version_pied_lien_mentions_legales";
  ALTER TABLE "_contenu_site_navigation_v_locales" DROP COLUMN "version_pied_lien_confidentialite";
  ALTER TABLE "_contenu_site_navigation_v_locales" DROP COLUMN "version_pied_lien_librairie";
  ALTER TABLE "_contenu_site_navigation_v_locales" DROP COLUMN "version_pied_lien_blog";
  ALTER TABLE "_contenu_site_navigation_v_locales" DROP COLUMN "version_pied_lien_cgv";
  ALTER TABLE "_contenu_site_navigation_v_locales" DROP COLUMN "version_seo_titre_defaut";
  ALTER TABLE "_contenu_site_navigation_v_locales" DROP COLUMN "version_seo_modele_titre";
  ALTER TABLE "_contenu_site_navigation_v_locales" DROP COLUMN "version_seo_description";
  ALTER TABLE "contenu_site_interface_locales" DROP COLUMN "commander_fil_transmission";
  ALTER TABLE "contenu_site_interface_locales" DROP COLUMN "commander_duree";
  ALTER TABLE "contenu_site_interface_locales" DROP COLUMN "commander_prerequis";
  ALTER TABLE "contenu_site_interface_locales" DROP COLUMN "commander_ce_que_vous_recevez";
  ALTER TABLE "contenu_site_interface_locales" DROP COLUMN "commander_voir_programme";
  ALTER TABLE "contenu_site_interface_locales" DROP COLUMN "commander_bientot_titre";
  ALTER TABLE "contenu_site_interface_locales" DROP COLUMN "commander_bientot_texte";
  ALTER TABLE "contenu_site_interface_locales" DROP COLUMN "commander_bientot_lien";
  ALTER TABLE "contenu_site_interface_locales" DROP COLUMN "commander_formulaire_titre";
  ALTER TABLE "contenu_site_interface_locales" DROP COLUMN "commander_devis_titre";
  ALTER TABLE "contenu_site_interface_locales" DROP COLUMN "commander_apres_demande";
  ALTER TABLE "contenu_site_interface_locales" DROP COLUMN "commander_paiement_securise";
  ALTER TABLE "contenu_site_interface_locales" DROP COLUMN "commander_question";
  ALTER TABLE "contenu_site_interface_locales" DROP COLUMN "commander_question_lien";
  ALTER TABLE "contenu_site_interface_locales" DROP COLUMN "confirmation_seo_titre";
  ALTER TABLE "contenu_site_interface_locales" DROP COLUMN "confirmation_fil_transmission";
  ALTER TABLE "contenu_site_interface_locales" DROP COLUMN "confirmation_fil_confirmation";
  ALTER TABLE "contenu_site_interface_locales" DROP COLUMN "confirmation_introuvable_titre";
  ALTER TABLE "contenu_site_interface_locales" DROP COLUMN "confirmation_introuvable_texte";
  ALTER TABLE "contenu_site_interface_locales" DROP COLUMN "confirmation_devis_titre";
  ALTER TABLE "contenu_site_interface_locales" DROP COLUMN "confirmation_devis_texte";
  ALTER TABLE "contenu_site_interface_locales" DROP COLUMN "confirmation_confirmee_titre";
  ALTER TABLE "contenu_site_interface_locales" DROP COLUMN "confirmation_confirmee_texte";
  ALTER TABLE "contenu_site_interface_locales" DROP COLUMN "confirmation_votre_code";
  ALTER TABLE "contenu_site_interface_locales" DROP COLUMN "confirmation_acceder_laboratoire";
  ALTER TABLE "contenu_site_interface_locales" DROP COLUMN "confirmation_attente_titre";
  ALTER TABLE "contenu_site_interface_locales" DROP COLUMN "confirmation_attente_texte";
  ALTER TABLE "contenu_site_interface_locales" DROP COLUMN "erreur404_surtitre";
  ALTER TABLE "contenu_site_interface_locales" DROP COLUMN "erreur404_titre";
  ALTER TABLE "contenu_site_interface_locales" DROP COLUMN "erreur404_texte";
  ALTER TABLE "contenu_site_interface_locales" DROP COLUMN "erreur404_accueil";
  ALTER TABLE "contenu_site_interface_locales" DROP COLUMN "erreur404_tomes";
  ALTER TABLE "contenu_site_interface_locales" DROP COLUMN "erreur404_plan";
  ALTER TABLE "_contenu_site_interface_v_locales" DROP COLUMN "version_commander_fil_transmission";
  ALTER TABLE "_contenu_site_interface_v_locales" DROP COLUMN "version_commander_duree";
  ALTER TABLE "_contenu_site_interface_v_locales" DROP COLUMN "version_commander_prerequis";
  ALTER TABLE "_contenu_site_interface_v_locales" DROP COLUMN "version_commander_ce_que_vous_recevez";
  ALTER TABLE "_contenu_site_interface_v_locales" DROP COLUMN "version_commander_voir_programme";
  ALTER TABLE "_contenu_site_interface_v_locales" DROP COLUMN "version_commander_bientot_titre";
  ALTER TABLE "_contenu_site_interface_v_locales" DROP COLUMN "version_commander_bientot_texte";
  ALTER TABLE "_contenu_site_interface_v_locales" DROP COLUMN "version_commander_bientot_lien";
  ALTER TABLE "_contenu_site_interface_v_locales" DROP COLUMN "version_commander_formulaire_titre";
  ALTER TABLE "_contenu_site_interface_v_locales" DROP COLUMN "version_commander_devis_titre";
  ALTER TABLE "_contenu_site_interface_v_locales" DROP COLUMN "version_commander_apres_demande";
  ALTER TABLE "_contenu_site_interface_v_locales" DROP COLUMN "version_commander_paiement_securise";
  ALTER TABLE "_contenu_site_interface_v_locales" DROP COLUMN "version_commander_question";
  ALTER TABLE "_contenu_site_interface_v_locales" DROP COLUMN "version_commander_question_lien";
  ALTER TABLE "_contenu_site_interface_v_locales" DROP COLUMN "version_confirmation_seo_titre";
  ALTER TABLE "_contenu_site_interface_v_locales" DROP COLUMN "version_confirmation_fil_transmission";
  ALTER TABLE "_contenu_site_interface_v_locales" DROP COLUMN "version_confirmation_fil_confirmation";
  ALTER TABLE "_contenu_site_interface_v_locales" DROP COLUMN "version_confirmation_introuvable_titre";
  ALTER TABLE "_contenu_site_interface_v_locales" DROP COLUMN "version_confirmation_introuvable_texte";
  ALTER TABLE "_contenu_site_interface_v_locales" DROP COLUMN "version_confirmation_devis_titre";
  ALTER TABLE "_contenu_site_interface_v_locales" DROP COLUMN "version_confirmation_devis_texte";
  ALTER TABLE "_contenu_site_interface_v_locales" DROP COLUMN "version_confirmation_confirmee_titre";
  ALTER TABLE "_contenu_site_interface_v_locales" DROP COLUMN "version_confirmation_confirmee_texte";
  ALTER TABLE "_contenu_site_interface_v_locales" DROP COLUMN "version_confirmation_votre_code";
  ALTER TABLE "_contenu_site_interface_v_locales" DROP COLUMN "version_confirmation_acceder_laboratoire";
  ALTER TABLE "_contenu_site_interface_v_locales" DROP COLUMN "version_confirmation_attente_titre";
  ALTER TABLE "_contenu_site_interface_v_locales" DROP COLUMN "version_confirmation_attente_texte";
  ALTER TABLE "_contenu_site_interface_v_locales" DROP COLUMN "version_erreur404_surtitre";
  ALTER TABLE "_contenu_site_interface_v_locales" DROP COLUMN "version_erreur404_titre";
  ALTER TABLE "_contenu_site_interface_v_locales" DROP COLUMN "version_erreur404_texte";
  ALTER TABLE "_contenu_site_interface_v_locales" DROP COLUMN "version_erreur404_accueil";
  ALTER TABLE "_contenu_site_interface_v_locales" DROP COLUMN "version_erreur404_tomes";
  ALTER TABLE "_contenu_site_interface_v_locales" DROP COLUMN "version_erreur404_plan";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "contenu_note_epistemologique_2" CASCADE;
  DROP TABLE "contenu_note_epistemologique_2_locales" CASCADE;
  DROP TABLE "_contenu_note_epistemologique_2_v" CASCADE;
  DROP TABLE "_contenu_note_epistemologique_2_v_locales" CASCADE;
  DROP TABLE "contenu_librairie_2" CASCADE;
  DROP TABLE "contenu_librairie_2_locales" CASCADE;
  DROP TABLE "_contenu_librairie_2_v" CASCADE;
  DROP TABLE "_contenu_librairie_2_v_locales" CASCADE;
  DROP TABLE "contenu_librairie_3" CASCADE;
  DROP TABLE "contenu_librairie_3_locales" CASCADE;
  DROP TABLE "_contenu_librairie_3_v" CASCADE;
  DROP TABLE "_contenu_librairie_3_v_locales" CASCADE;
  DROP TABLE "contenu_utilisateurs_2" CASCADE;
  DROP TABLE "contenu_utilisateurs_2_locales" CASCADE;
  DROP TABLE "_contenu_utilisateurs_2_v" CASCADE;
  DROP TABLE "_contenu_utilisateurs_2_v_locales" CASCADE;
  DROP TABLE "contenu_utilisateurs_3" CASCADE;
  DROP TABLE "contenu_utilisateurs_3_locales" CASCADE;
  DROP TABLE "_contenu_utilisateurs_3_v" CASCADE;
  DROP TABLE "_contenu_utilisateurs_3_v_locales" CASCADE;
  DROP TABLE "contenu_utilisateurs_4" CASCADE;
  DROP TABLE "contenu_utilisateurs_4_locales" CASCADE;
  DROP TABLE "_contenu_utilisateurs_4_v" CASCADE;
  DROP TABLE "_contenu_utilisateurs_4_v_locales" CASCADE;
  DROP TABLE "contenu_site_navigation_2" CASCADE;
  DROP TABLE "contenu_site_navigation_2_locales" CASCADE;
  DROP TABLE "_contenu_site_navigation_2_v" CASCADE;
  DROP TABLE "_contenu_site_navigation_2_v_locales" CASCADE;
  DROP TABLE "contenu_site_interface_2" CASCADE;
  DROP TABLE "contenu_site_interface_2_locales" CASCADE;
  DROP TABLE "_contenu_site_interface_2_v" CASCADE;
  DROP TABLE "_contenu_site_interface_2_v_locales" CASCADE;
  ALTER TABLE "contenu_note_epistemologique_locales" ADD COLUMN "unite_titre" varchar;
  ALTER TABLE "contenu_note_epistemologique_locales" ADD COLUMN "unite_corps" jsonb;
  ALTER TABLE "contenu_note_epistemologique_locales" ADD COLUMN "unite_formule" varchar;
  ALTER TABLE "contenu_note_epistemologique_locales" ADD COLUMN "unite_suite" jsonb;
  ALTER TABLE "contenu_note_epistemologique_locales" ADD COLUMN "unite_formule_2" varchar;
  ALTER TABLE "contenu_note_epistemologique_locales" ADD COLUMN "acte_deces_titre" varchar;
  ALTER TABLE "contenu_note_epistemologique_locales" ADD COLUMN "acte_deces_corps" jsonb;
  ALTER TABLE "contenu_note_epistemologique_locales" ADD COLUMN "grandeur_titre" varchar;
  ALTER TABLE "contenu_note_epistemologique_locales" ADD COLUMN "grandeur_corps" jsonb;
  ALTER TABLE "contenu_note_epistemologique_locales" ADD COLUMN "canon_sept_titre" varchar;
  ALTER TABLE "contenu_note_epistemologique_locales" ADD COLUMN "canon_sept_intro" jsonb;
  ALTER TABLE "contenu_note_epistemologique_locales" ADD COLUMN "canon_sept_conclusion" jsonb;
  ALTER TABLE "contenu_note_epistemologique_locales" ADD COLUMN "livre_titre" varchar;
  ALTER TABLE "contenu_note_epistemologique_locales" ADD COLUMN "livre_corps" jsonb;
  ALTER TABLE "_contenu_note_epistemologique_v_locales" ADD COLUMN "version_unite_titre" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v_locales" ADD COLUMN "version_unite_corps" jsonb;
  ALTER TABLE "_contenu_note_epistemologique_v_locales" ADD COLUMN "version_unite_formule" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v_locales" ADD COLUMN "version_unite_suite" jsonb;
  ALTER TABLE "_contenu_note_epistemologique_v_locales" ADD COLUMN "version_unite_formule_2" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v_locales" ADD COLUMN "version_acte_deces_titre" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v_locales" ADD COLUMN "version_acte_deces_corps" jsonb;
  ALTER TABLE "_contenu_note_epistemologique_v_locales" ADD COLUMN "version_grandeur_titre" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v_locales" ADD COLUMN "version_grandeur_corps" jsonb;
  ALTER TABLE "_contenu_note_epistemologique_v_locales" ADD COLUMN "version_canon_sept_titre" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v_locales" ADD COLUMN "version_canon_sept_intro" jsonb;
  ALTER TABLE "_contenu_note_epistemologique_v_locales" ADD COLUMN "version_canon_sept_conclusion" jsonb;
  ALTER TABLE "_contenu_note_epistemologique_v_locales" ADD COLUMN "version_livre_titre" varchar;
  ALTER TABLE "_contenu_note_epistemologique_v_locales" ADD COLUMN "version_livre_corps" jsonb;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "commande_seo_titre" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "commande_surtitre" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "commande_titre" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "commande_intro" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "commande_retour" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "commande_ouvrage" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "commande_quantite" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "commande_coordonnees" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "commande_nom" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "commande_email" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "commande_telephone" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "commande_adresse_titre" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "commande_adresse1" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "commande_adresse2" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "commande_code_postal" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "commande_ville" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "commande_pays" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "commande_recap" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "commande_recap_exemplaires" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "commande_recap_livraison" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "commande_recap_total" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "commande_recap_delai" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "commande_livraison_indisponible" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "commande_consentement" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "commande_bouton" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "commande_traitement" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "commande_erreur" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "commande_ferme" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "suivi_titre" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "suivi_surtitre" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "suivi_statut" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "suivi_attente" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "suivi_payee" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "suivi_en_impression" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "suivi_expediee" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "suivi_livree" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "suivi_annulee" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "suivi_remboursee" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "suivi_transporteur" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "suivi_numero_suivi" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "suivi_total" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "suivi_libelle_en_attente_paiement" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "suivi_libelle_payee" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "suivi_libelle_en_impression" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "suivi_libelle_expediee" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "suivi_libelle_livree" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "suivi_libelle_annulee" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "suivi_libelle_remboursee" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "suivi_reclamation" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "reclamation_seo_titre" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "reclamation_titre" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "reclamation_intro" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "reclamation_nom" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "reclamation_email" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "reclamation_reference" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "reclamation_objet" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "reclamation_message" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "reclamation_bouton" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "reclamation_succes" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "reclamation_erreur" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "mail_acheteur_objet" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "mail_acheteur_corps" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "mail_expedition_objet" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "mail_expedition_corps" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "mail_auteur_objet" varchar;
  ALTER TABLE "contenu_librairie_locales" ADD COLUMN "mail_auteur_corps" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_commande_seo_titre" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_commande_surtitre" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_commande_titre" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_commande_intro" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_commande_retour" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_commande_ouvrage" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_commande_quantite" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_commande_coordonnees" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_commande_nom" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_commande_email" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_commande_telephone" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_commande_adresse_titre" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_commande_adresse1" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_commande_adresse2" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_commande_code_postal" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_commande_ville" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_commande_pays" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_commande_recap" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_commande_recap_exemplaires" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_commande_recap_livraison" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_commande_recap_total" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_commande_recap_delai" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_commande_livraison_indisponible" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_commande_consentement" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_commande_bouton" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_commande_traitement" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_commande_erreur" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_commande_ferme" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_suivi_titre" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_suivi_surtitre" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_suivi_statut" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_suivi_attente" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_suivi_payee" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_suivi_en_impression" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_suivi_expediee" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_suivi_livree" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_suivi_annulee" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_suivi_remboursee" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_suivi_transporteur" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_suivi_numero_suivi" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_suivi_total" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_suivi_libelle_en_attente_paiement" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_suivi_libelle_payee" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_suivi_libelle_en_impression" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_suivi_libelle_expediee" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_suivi_libelle_livree" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_suivi_libelle_annulee" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_suivi_libelle_remboursee" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_suivi_reclamation" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_reclamation_seo_titre" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_reclamation_titre" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_reclamation_intro" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_reclamation_nom" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_reclamation_email" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_reclamation_reference" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_reclamation_objet" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_reclamation_message" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_reclamation_bouton" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_reclamation_succes" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_reclamation_erreur" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_mail_acheteur_objet" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_mail_acheteur_corps" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_mail_expedition_objet" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_mail_expedition_corps" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_mail_auteur_objet" varchar;
  ALTER TABLE "_contenu_librairie_v_locales" ADD COLUMN "version_mail_auteur_corps" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "oubli_titre" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "oubli_bouton" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "oubli_confirmation" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "reinit_titre" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "reinit_champ" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "reinit_bouton" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "reinit_succes" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "reinit_invalide" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "verif_succes" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "verif_invalide" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "moncompte_titre" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "moncompte_identifie" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "moncompte_enregistrer" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "moncompte_enregistre" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "moncompte_deconnexion" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "moncompte_suppression_titre" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "moncompte_suppression_texte" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "moncompte_suppression_mdp" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "moncompte_suppression_bouton" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "moncompte_supprime" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "service_titre" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "service_nom" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "service_email" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "service_nature" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "service_nature_choisir" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "service_message" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "service_bouton" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "collaboration_titre" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "collaboration_nom" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "collaboration_email" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "collaboration_institution" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "collaboration_type" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "collaboration_type_choisir" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "collaboration_presentation" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "collaboration_bouton" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "lecteur_titre" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "lecteur_texte" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "lecteur_demandes" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "lecteur_aucune_demande" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "lecteur_ressources" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "lecteur_aucune_ressource" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "lecteur_col_identifiant" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "lecteur_col_nature" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "lecteur_col_date" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "lecteur_col_statut" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "donnees_titre" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "donnees_intro" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "donnees_profils_titre" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "donnees_profils_texte" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "donnees_activites_titre" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "donnees_activites_texte" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "donnees_interets_titre" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "donnees_interets_texte" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "donnees_consentements_titre" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "donnees_consentements_texte" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "donnees_commandes_titre" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "donnees_commandes_texte" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "donnees_soutiens_titre" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "donnees_soutiens_texte" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "donnees_statuts_titre" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "donnees_statuts_texte" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "fin_titre" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "fin_texte" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "message_inscription_ok" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "message_demande_ok" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "message_collaboration_ok" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "message_envoi" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "message_erreur_champs" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "message_erreur_mot_de_passe" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "message_erreur_identifiants" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "message_erreur_non_verifie" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "message_erreur_verrouille" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "message_erreur_limite" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "message_erreur_robot" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "message_erreur_connexion_requise" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "message_erreur_generique" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "opt_nature_information" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "opt_nature_documentaire" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "opt_nature_institutionnelle" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "opt_nature_ouvrages" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "opt_nature_autre" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "opt_collaboration_scientifique" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "opt_collaboration_universitaire" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "opt_collaboration_institutionnelle" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "opt_collaboration_editoriale" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "opt_collaboration_autre" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "opt_interet_recherche" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "opt_interet_droit" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "opt_interet_epistemologie" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "opt_interet_ouvrages" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "opt_interet_autre" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "opt_statut_nouvelle" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "opt_statut_en_cours" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "opt_statut_traitee" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "opt_statut_classee" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "mail_verification_objet" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "mail_verification_corps" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "mail_reinitialisation_objet" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "mail_reinitialisation_corps" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "mail_existant_objet" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "mail_existant_corps" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "mail_service_objet" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "mail_service_corps" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "mail_collaboration_objet" varchar;
  ALTER TABLE "contenu_utilisateurs_locales" ADD COLUMN "mail_collaboration_corps" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_oubli_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_oubli_bouton" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_oubli_confirmation" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_reinit_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_reinit_champ" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_reinit_bouton" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_reinit_succes" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_reinit_invalide" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_verif_succes" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_verif_invalide" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_moncompte_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_moncompte_identifie" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_moncompte_enregistrer" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_moncompte_enregistre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_moncompte_deconnexion" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_moncompte_suppression_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_moncompte_suppression_texte" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_moncompte_suppression_mdp" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_moncompte_suppression_bouton" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_moncompte_supprime" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_service_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_service_nom" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_service_email" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_service_nature" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_service_nature_choisir" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_service_message" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_service_bouton" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_collaboration_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_collaboration_nom" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_collaboration_email" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_collaboration_institution" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_collaboration_type" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_collaboration_type_choisir" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_collaboration_presentation" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_collaboration_bouton" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_lecteur_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_lecteur_texte" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_lecteur_demandes" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_lecteur_aucune_demande" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_lecteur_ressources" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_lecteur_aucune_ressource" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_lecteur_col_identifiant" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_lecteur_col_nature" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_lecteur_col_date" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_lecteur_col_statut" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_donnees_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_donnees_intro" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_donnees_profils_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_donnees_profils_texte" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_donnees_activites_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_donnees_activites_texte" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_donnees_interets_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_donnees_interets_texte" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_donnees_consentements_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_donnees_consentements_texte" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_donnees_commandes_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_donnees_commandes_texte" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_donnees_soutiens_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_donnees_soutiens_texte" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_donnees_statuts_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_donnees_statuts_texte" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_fin_titre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_fin_texte" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_message_inscription_ok" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_message_demande_ok" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_message_collaboration_ok" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_message_envoi" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_message_erreur_champs" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_message_erreur_mot_de_passe" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_message_erreur_identifiants" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_message_erreur_non_verifie" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_message_erreur_verrouille" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_message_erreur_limite" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_message_erreur_robot" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_message_erreur_connexion_requise" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_message_erreur_generique" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_opt_nature_information" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_opt_nature_documentaire" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_opt_nature_institutionnelle" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_opt_nature_ouvrages" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_opt_nature_autre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_opt_collaboration_scientifique" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_opt_collaboration_universitaire" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_opt_collaboration_institutionnelle" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_opt_collaboration_editoriale" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_opt_collaboration_autre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_opt_interet_recherche" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_opt_interet_droit" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_opt_interet_epistemologie" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_opt_interet_ouvrages" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_opt_interet_autre" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_opt_statut_nouvelle" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_opt_statut_en_cours" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_opt_statut_traitee" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_opt_statut_classee" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_mail_verification_objet" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_mail_verification_corps" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_mail_reinitialisation_objet" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_mail_reinitialisation_corps" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_mail_existant_objet" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_mail_existant_corps" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_mail_service_objet" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_mail_service_corps" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_mail_collaboration_objet" varchar;
  ALTER TABLE "_contenu_utilisateurs_v_locales" ADD COLUMN "version_mail_collaboration_corps" varchar;
  ALTER TABLE "contenu_site_navigation_locales" ADD COLUMN "titre_fronton" varchar;
  ALTER TABLE "contenu_site_navigation_locales" ADD COLUMN "titre_seuil" varchar;
  ALTER TABLE "contenu_site_navigation_locales" ADD COLUMN "titre_institution" varchar;
  ALTER TABLE "contenu_site_navigation_locales" ADD COLUMN "titre_constitution" varchar;
  ALTER TABLE "contenu_site_navigation_locales" ADD COLUMN "titre_manifeste" varchar;
  ALTER TABLE "contenu_site_navigation_locales" ADD COLUMN "titre_note_epistemologique" varchar;
  ALTER TABLE "contenu_site_navigation_locales" ADD COLUMN "titre_ouvrage" varchar;
  ALTER TABLE "contenu_site_navigation_locales" ADD COLUMN "titre_laboratoire" varchar;
  ALTER TABLE "contenu_site_navigation_locales" ADD COLUMN "titre_concepts" varchar;
  ALTER TABLE "contenu_site_navigation_locales" ADD COLUMN "titre_transmission" varchar;
  ALTER TABLE "contenu_site_navigation_locales" ADD COLUMN "titre_declaration" varchar;
  ALTER TABLE "contenu_site_navigation_locales" ADD COLUMN "titre_utilisateurs" varchar;
  ALTER TABLE "contenu_site_navigation_locales" ADD COLUMN "pagination_nav_aria" varchar;
  ALTER TABLE "contenu_site_navigation_locales" ADD COLUMN "pagination_precedente" varchar;
  ALTER TABLE "contenu_site_navigation_locales" ADD COLUMN "pagination_suivante" varchar;
  ALTER TABLE "contenu_site_navigation_locales" ADD COLUMN "pagination_retour_debut" varchar;
  ALTER TABLE "contenu_site_navigation_locales" ADD COLUMN "sommaire_titre" varchar;
  ALTER TABLE "contenu_site_navigation_locales" ADD COLUMN "pied_adresse" varchar;
  ALTER TABLE "contenu_site_navigation_locales" ADD COLUMN "pied_email" varchar;
  ALTER TABLE "contenu_site_navigation_locales" ADD COLUMN "pied_colonne_seuil" varchar;
  ALTER TABLE "contenu_site_navigation_locales" ADD COLUMN "pied_fronton" varchar;
  ALTER TABLE "contenu_site_navigation_locales" ADD COLUMN "pied_mentions" varchar;
  ALTER TABLE "contenu_site_navigation_locales" ADD COLUMN "pied_lien_mentions_legales" varchar;
  ALTER TABLE "contenu_site_navigation_locales" ADD COLUMN "pied_lien_confidentialite" varchar;
  ALTER TABLE "contenu_site_navigation_locales" ADD COLUMN "pied_lien_librairie" varchar;
  ALTER TABLE "contenu_site_navigation_locales" ADD COLUMN "pied_lien_blog" varchar;
  ALTER TABLE "contenu_site_navigation_locales" ADD COLUMN "pied_lien_cgv" varchar;
  ALTER TABLE "contenu_site_navigation_locales" ADD COLUMN "seo_titre_defaut" varchar;
  ALTER TABLE "contenu_site_navigation_locales" ADD COLUMN "seo_modele_titre" varchar;
  ALTER TABLE "contenu_site_navigation_locales" ADD COLUMN "seo_description" varchar;
  ALTER TABLE "_contenu_site_navigation_v_locales" ADD COLUMN "version_titre_fronton" varchar;
  ALTER TABLE "_contenu_site_navigation_v_locales" ADD COLUMN "version_titre_seuil" varchar;
  ALTER TABLE "_contenu_site_navigation_v_locales" ADD COLUMN "version_titre_institution" varchar;
  ALTER TABLE "_contenu_site_navigation_v_locales" ADD COLUMN "version_titre_constitution" varchar;
  ALTER TABLE "_contenu_site_navigation_v_locales" ADD COLUMN "version_titre_manifeste" varchar;
  ALTER TABLE "_contenu_site_navigation_v_locales" ADD COLUMN "version_titre_note_epistemologique" varchar;
  ALTER TABLE "_contenu_site_navigation_v_locales" ADD COLUMN "version_titre_ouvrage" varchar;
  ALTER TABLE "_contenu_site_navigation_v_locales" ADD COLUMN "version_titre_laboratoire" varchar;
  ALTER TABLE "_contenu_site_navigation_v_locales" ADD COLUMN "version_titre_concepts" varchar;
  ALTER TABLE "_contenu_site_navigation_v_locales" ADD COLUMN "version_titre_transmission" varchar;
  ALTER TABLE "_contenu_site_navigation_v_locales" ADD COLUMN "version_titre_declaration" varchar;
  ALTER TABLE "_contenu_site_navigation_v_locales" ADD COLUMN "version_titre_utilisateurs" varchar;
  ALTER TABLE "_contenu_site_navigation_v_locales" ADD COLUMN "version_pagination_nav_aria" varchar;
  ALTER TABLE "_contenu_site_navigation_v_locales" ADD COLUMN "version_pagination_precedente" varchar;
  ALTER TABLE "_contenu_site_navigation_v_locales" ADD COLUMN "version_pagination_suivante" varchar;
  ALTER TABLE "_contenu_site_navigation_v_locales" ADD COLUMN "version_pagination_retour_debut" varchar;
  ALTER TABLE "_contenu_site_navigation_v_locales" ADD COLUMN "version_sommaire_titre" varchar;
  ALTER TABLE "_contenu_site_navigation_v_locales" ADD COLUMN "version_pied_adresse" varchar;
  ALTER TABLE "_contenu_site_navigation_v_locales" ADD COLUMN "version_pied_email" varchar;
  ALTER TABLE "_contenu_site_navigation_v_locales" ADD COLUMN "version_pied_colonne_seuil" varchar;
  ALTER TABLE "_contenu_site_navigation_v_locales" ADD COLUMN "version_pied_fronton" varchar;
  ALTER TABLE "_contenu_site_navigation_v_locales" ADD COLUMN "version_pied_mentions" varchar;
  ALTER TABLE "_contenu_site_navigation_v_locales" ADD COLUMN "version_pied_lien_mentions_legales" varchar;
  ALTER TABLE "_contenu_site_navigation_v_locales" ADD COLUMN "version_pied_lien_confidentialite" varchar;
  ALTER TABLE "_contenu_site_navigation_v_locales" ADD COLUMN "version_pied_lien_librairie" varchar;
  ALTER TABLE "_contenu_site_navigation_v_locales" ADD COLUMN "version_pied_lien_blog" varchar;
  ALTER TABLE "_contenu_site_navigation_v_locales" ADD COLUMN "version_pied_lien_cgv" varchar;
  ALTER TABLE "_contenu_site_navigation_v_locales" ADD COLUMN "version_seo_titre_defaut" varchar;
  ALTER TABLE "_contenu_site_navigation_v_locales" ADD COLUMN "version_seo_modele_titre" varchar;
  ALTER TABLE "_contenu_site_navigation_v_locales" ADD COLUMN "version_seo_description" varchar;
  ALTER TABLE "contenu_site_interface_locales" ADD COLUMN "commander_fil_transmission" varchar;
  ALTER TABLE "contenu_site_interface_locales" ADD COLUMN "commander_duree" varchar;
  ALTER TABLE "contenu_site_interface_locales" ADD COLUMN "commander_prerequis" varchar;
  ALTER TABLE "contenu_site_interface_locales" ADD COLUMN "commander_ce_que_vous_recevez" varchar;
  ALTER TABLE "contenu_site_interface_locales" ADD COLUMN "commander_voir_programme" varchar;
  ALTER TABLE "contenu_site_interface_locales" ADD COLUMN "commander_bientot_titre" varchar;
  ALTER TABLE "contenu_site_interface_locales" ADD COLUMN "commander_bientot_texte" varchar;
  ALTER TABLE "contenu_site_interface_locales" ADD COLUMN "commander_bientot_lien" varchar;
  ALTER TABLE "contenu_site_interface_locales" ADD COLUMN "commander_formulaire_titre" varchar;
  ALTER TABLE "contenu_site_interface_locales" ADD COLUMN "commander_devis_titre" varchar;
  ALTER TABLE "contenu_site_interface_locales" ADD COLUMN "commander_apres_demande" varchar;
  ALTER TABLE "contenu_site_interface_locales" ADD COLUMN "commander_paiement_securise" varchar;
  ALTER TABLE "contenu_site_interface_locales" ADD COLUMN "commander_question" varchar;
  ALTER TABLE "contenu_site_interface_locales" ADD COLUMN "commander_question_lien" varchar;
  ALTER TABLE "contenu_site_interface_locales" ADD COLUMN "confirmation_seo_titre" varchar;
  ALTER TABLE "contenu_site_interface_locales" ADD COLUMN "confirmation_fil_transmission" varchar;
  ALTER TABLE "contenu_site_interface_locales" ADD COLUMN "confirmation_fil_confirmation" varchar;
  ALTER TABLE "contenu_site_interface_locales" ADD COLUMN "confirmation_introuvable_titre" varchar;
  ALTER TABLE "contenu_site_interface_locales" ADD COLUMN "confirmation_introuvable_texte" varchar;
  ALTER TABLE "contenu_site_interface_locales" ADD COLUMN "confirmation_devis_titre" varchar;
  ALTER TABLE "contenu_site_interface_locales" ADD COLUMN "confirmation_devis_texte" varchar;
  ALTER TABLE "contenu_site_interface_locales" ADD COLUMN "confirmation_confirmee_titre" varchar;
  ALTER TABLE "contenu_site_interface_locales" ADD COLUMN "confirmation_confirmee_texte" varchar;
  ALTER TABLE "contenu_site_interface_locales" ADD COLUMN "confirmation_votre_code" varchar;
  ALTER TABLE "contenu_site_interface_locales" ADD COLUMN "confirmation_acceder_laboratoire" varchar;
  ALTER TABLE "contenu_site_interface_locales" ADD COLUMN "confirmation_attente_titre" varchar;
  ALTER TABLE "contenu_site_interface_locales" ADD COLUMN "confirmation_attente_texte" varchar;
  ALTER TABLE "contenu_site_interface_locales" ADD COLUMN "erreur404_surtitre" varchar;
  ALTER TABLE "contenu_site_interface_locales" ADD COLUMN "erreur404_titre" varchar;
  ALTER TABLE "contenu_site_interface_locales" ADD COLUMN "erreur404_texte" varchar;
  ALTER TABLE "contenu_site_interface_locales" ADD COLUMN "erreur404_accueil" varchar;
  ALTER TABLE "contenu_site_interface_locales" ADD COLUMN "erreur404_tomes" varchar;
  ALTER TABLE "contenu_site_interface_locales" ADD COLUMN "erreur404_plan" varchar;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD COLUMN "version_commander_fil_transmission" varchar;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD COLUMN "version_commander_duree" varchar;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD COLUMN "version_commander_prerequis" varchar;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD COLUMN "version_commander_ce_que_vous_recevez" varchar;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD COLUMN "version_commander_voir_programme" varchar;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD COLUMN "version_commander_bientot_titre" varchar;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD COLUMN "version_commander_bientot_texte" varchar;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD COLUMN "version_commander_bientot_lien" varchar;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD COLUMN "version_commander_formulaire_titre" varchar;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD COLUMN "version_commander_devis_titre" varchar;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD COLUMN "version_commander_apres_demande" varchar;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD COLUMN "version_commander_paiement_securise" varchar;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD COLUMN "version_commander_question" varchar;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD COLUMN "version_commander_question_lien" varchar;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD COLUMN "version_confirmation_seo_titre" varchar;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD COLUMN "version_confirmation_fil_transmission" varchar;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD COLUMN "version_confirmation_fil_confirmation" varchar;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD COLUMN "version_confirmation_introuvable_titre" varchar;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD COLUMN "version_confirmation_introuvable_texte" varchar;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD COLUMN "version_confirmation_devis_titre" varchar;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD COLUMN "version_confirmation_devis_texte" varchar;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD COLUMN "version_confirmation_confirmee_titre" varchar;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD COLUMN "version_confirmation_confirmee_texte" varchar;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD COLUMN "version_confirmation_votre_code" varchar;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD COLUMN "version_confirmation_acceder_laboratoire" varchar;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD COLUMN "version_confirmation_attente_titre" varchar;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD COLUMN "version_confirmation_attente_texte" varchar;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD COLUMN "version_erreur404_surtitre" varchar;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD COLUMN "version_erreur404_titre" varchar;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD COLUMN "version_erreur404_texte" varchar;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD COLUMN "version_erreur404_accueil" varchar;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD COLUMN "version_erreur404_tomes" varchar;
  ALTER TABLE "_contenu_site_interface_v_locales" ADD COLUMN "version_erreur404_plan" varchar;`)
}
