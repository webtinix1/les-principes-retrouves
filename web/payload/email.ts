import type { EmailAdapter, Payload, SendEmailOptions } from "payload";
import nodemailer, { type Transporter } from "nodemailer";
import { lireConfigSmtp, type ConfigSmtp } from "./globals/reglages-email";

/**
 * Adaptateur e-mail Payload → API Resend (même compte que le formulaire de
 * contact, cf. lib/email.ts). Sert aux e-mails du back-office : mot de passe
 * oublié, notifications Payload.
 *
 * Actif seulement si RESEND_API_KEY et RESEND_FROM sont renseignés ; sinon
 * Payload écrit les e-mails dans les logs (comportement par défaut).
 * RESEND_FROM accepte "adresse@domaine" ou "Nom <adresse@domaine>".
 */

type Adresse = { name: string; address: string };
type Destinataire = SendEmailOptions["to"];

function analyserFrom(valeur: string): Adresse {
  const m = /^\s*(.*?)\s*<\s*([^>]+)\s*>\s*$/.exec(valeur);
  return m
    ? { name: m[1].replace(/^"|"$/g, ""), address: m[2] }
    : { name: "Les Principes Retrouvés", address: valeur.trim() };
}

function formater(a: unknown): string {
  if (!a) return "";
  if (typeof a === "string") return a;
  const { name, address } = a as Adresse;
  return name ? `${name} <${address}>` : address;
}

/** Liste d'adresses, ou `undefined` si vide (Resend refuse les tableaux vides). */
function liste(d: Destinataire): string[] | undefined {
  if (!d) return undefined;
  const adresses = (Array.isArray(d) ? d : [d]).map(formater).filter(Boolean);
  return adresses.length ? adresses : undefined;
}

export function emailResend(): EmailAdapter | undefined {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM;
  if (!apiKey || !from) return undefined;

  const expediteur = analyserFrom(from);

  return () => ({
    name: "resend",
    defaultFromAddress: expediteur.address,
    defaultFromName: expediteur.name,
    async sendEmail(message) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: formater(message.from) || formater(expediteur),
          to: liste(message.to),
          cc: liste(message.cc),
          bcc: liste(message.bcc),
          reply_to: liste(message.replyTo as Destinataire),
          subject: message.subject,
          html: typeof message.html === "string" ? message.html : undefined,
          text: typeof message.text === "string" ? message.text : undefined,
        }),
      });
      if (!res.ok) {
        throw new Error(`Resend : envoi refusé (${res.status}) ${await res.text()}`);
      }
      return res.json();
    },
  });
}

/** Transporteurs SMTP réutilisés tant que les réglages ne changent pas. */
const transporteurs = new Map<string, Transporter>();

function transporteur(c: ConfigSmtp): Transporter {
  const cleCache = `${c.majLe}|${c.hote}|${c.port}|${c.securite}|${c.utilisateur}`;
  let t = transporteurs.get(cleCache);
  if (!t) {
    transporteurs.clear();
    t = nodemailer.createTransport({
      host: c.hote,
      port: c.port,
      secure: c.securite === "ssl",
      requireTLS: c.securite === "starttls",
      auth: c.utilisateur ? { user: c.utilisateur, pass: c.motDePasse } : undefined,
      connectionTimeout: 15_000,
      greetingTimeout: 15_000,
      socketTimeout: 30_000,
    });
    transporteurs.set(cleCache, t);
  }
  return t;
}

/** Envoi par le serveur SMTP saisi dans le back-office (Réglages › Réglages e-mail). */
async function envoyerSmtp(c: ConfigSmtp, message: SendEmailOptions) {
  return transporteur(c).sendMail({
    from: { name: c.expediteurNom, address: c.expediteurAdresse },
    to: message.to as never,
    cc: message.cc as never,
    bcc: message.bcc as never,
    replyTo: (message.replyTo as never) ?? c.repondreA ?? undefined,
    subject: message.subject,
    text: typeof message.text === "string" ? message.text : undefined,
    html: typeof message.html === "string" ? message.html : undefined,
  });
}

function modeTransport() {
  const mode = (process.env.EMAIL_TRANSPORT || "").toLowerCase();
  // En production, seulement sur autorisation explicite (CI : build de production testé de bout en bout).
  const parFichier =
    mode === "fichier" && (process.env.NODE_ENV !== "production" || process.env.EMAIL_FICHIER_EN_PRODUCTION === "oui");
  return { mode, parFichier };
}

/**
 * Vrai si un envoi réel est possible : réglages SMTP du back-office actifs,
 * Resend configuré, ou mode fichier (tests). Sinon les e-mails ne partent pas.
 */
export async function envoiEmailConfigure(payload: Payload): Promise<boolean> {
  const { parFichier } = modeTransport();
  if (parFichier || emailResend()) return true;
  return (await lireConfigSmtp(payload)) !== null;
}

/**
 * Adaptateur des e-mails, par ordre de priorité :
 *  1. EMAIL_TRANSPORT=fichier : écrit chaque message dans .dev-emails/ (tests ; refusé en production) ;
 *  2. le serveur SMTP saisi dans le back-office (Réglages › Réglages e-mail), s'il est activé ;
 *  3. Resend (RESEND_API_KEY et RESEND_FROM), configuration technique historique ;
 *  4. sinon la console (le message est seulement écrit dans les journaux du serveur).
 */
export function emailAdapter(): EmailAdapter {
  const { parFichier } = modeTransport();
  const resend = emailResend();
  return (args) => {
    const console_ = journal(parFichier)(args);
    const viaResend = resend?.(args);
    return {
      name: "les-principes-retrouves",
      defaultFromAddress: "contact@lesprincipesretrouves.com",
      defaultFromName: "Les Principes Retrouvés",
      async sendEmail(message) {
        if (parFichier) return console_.sendEmail(message);
        const config = await lireConfigSmtp(args.payload);
        if (config) return envoyerSmtp(config, message);
        if (viaResend) return viaResend.sendEmail(message);
        return console_.sendEmail(message);
      },
    };
  };
}

/** Écriture du message dans les journaux (et dans .dev-emails/ en mode fichier). */
function journal(parFichier: boolean): EmailAdapter {
  return () => ({
    name: parFichier ? "fichier" : "console",
    defaultFromAddress: "contact@lesprincipesretrouves.com",
    defaultFromName: "Les Principes Retrouvés",
    async sendEmail(message) {
      const a = Array.isArray(message.to) ? message.to.map(formater).join(", ") : formater(message.to);
      const html = typeof message.html === "string" ? message.html : "";
      // Les e-mails natifs de Payload (vérification…) n'ont qu'un corps HTML : version texte lisible.
      const texte =
        typeof message.text === "string" && message.text
          ? message.text
          : html
              .replace(/<a [^>]*href="([^"]+)"[^>]*>[^<]*<\/a>/g, "$1")
              .replace(/<\/p>/g, "\n")
              .replace(/<[^>]+>/g, "")
              .replace(/&amp;/g, "&");
      console.log(`\n[e-mail] À : ${a}\n[e-mail] Objet : ${message.subject}\n${texte}\n`);
      if (parFichier) {
        const { mkdir, writeFile } = await import("node:fs/promises");
        await mkdir(".dev-emails", { recursive: true });
        await writeFile(
          `.dev-emails/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.json`,
          JSON.stringify({ to: a, subject: message.subject, text: texte, html: message.html }, null, 2),
        );
      }
      return { ok: true };
    },
  });
}
