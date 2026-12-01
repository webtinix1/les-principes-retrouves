import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_reglages_email_securite" AS ENUM('starttls', 'ssl', 'aucune');
  CREATE TABLE "reglages_email" (
  	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  	"actif" boolean DEFAULT false,
  	"hote" varchar,
  	"port" numeric DEFAULT 587,
  	"securite" "enum_reglages_email_securite" DEFAULT 'starttls',
  	"utilisateur" varchar,
  	"mot_de_passe" varchar,
  	"expediteur_nom" varchar DEFAULT 'Les Principes Retrouvés',
  	"expediteur_adresse" varchar,
  	"repondre_a" varchar,
  	"destinataire_notifications" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  `)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "reglages_email" CASCADE;
  DROP TYPE "public"."enum_reglages_email_securite";`)
}
