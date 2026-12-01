import { createCipheriv, createDecipheriv, createHash, randomBytes } from "crypto";
import type { GlobalConfig, Payload, PayloadRequest } from "payload";
import { accesAdministrateur, estAdministrateur } from "../access";

/**
 * Réglages e-mail du back-office (réservés à l'administrateur) : serveur SMTP
 * par lequel partent TOUS les e-mails automatiques du site (vérification de
 * compte, mot de passe oublié, accusés de réception, commandes, formulaire de
 * contact). Comme l'extension « SMTP » de WordPress : on saisit les
 * informations du serveur d'envoi, puis on envoie un e-mail de test.
 *
 * Le mot de passe est chiffré en base (AES-256-GCM, clé dérivée de
 * PAYLOAD_SECRET) et n'est jamais renvoyé au navigateur : le champ reste vide
 * à l'affichage ; le laisser vide à l'enregistrement conserve l'ancien.
 */

export const SLUG_REGLAGES_EMAIL = "reglages-email";

const PREFIXE = "enc:v1:";

function cle(): Buffer {
  return createHash("sha256")
    .update(`${process.env.PAYLOAD_SECRET ?? ""}:reglages-email`)
    .digest();
}

export function chiffrer(texte: string): string {
  const iv = randomBytes(12);
  const c = createCipheriv("aes-256-gcm", cle(), iv);
  const donnees = Buffer.concat([c.update(texte, "utf8"), c.final()]);
  return PREFIXE + [iv, c.getAuthTag(), donnees].map((b) => b.toString("base64")).join(":");
}

export function dechiffrer(valeur: string): string {
  if (!valeur.startsWith(PREFIXE)) return valeur;
  const [iv, tag, donnees] = valeur.slice(PREFIXE.length).split(":").map((x) => Buffer.from(x, "base64"));
  const d = createDecipheriv("aes-256-gcm", cle(), iv);
  d.setAuthTag(tag);
  return Buffer.concat([d.update(donnees), d.final()]).toString("utf8");
}

export type ConfigSmtp = {
  hote: string;
  port: number;
  securite: "starttls" | "ssl" | "aucune";
  utilisateur: string;
  motDePasse: string;
  expediteurNom: string;
  expediteurAdresse: string;
  repondreA: string | null;
  destinataireNotifications: string | null;
  majLe: string;
};

type DocReglages = {
  actif?: boolean | null;
  hote?: string | null;
  port?: number | null;
  securite?: ConfigSmtp["securite"] | null;
  utilisateur?: string | null;
  mot_de_passe?: string | null;
  expediteur_nom?: string | null;
  expediteur_adresse?: string | null;
  repondre_a?: string | null;
  destinataire_notifications?: string | null;
  updatedAt?: string | null;
};

/** Contexte de lecture interne (serveur) : le mot de passe chiffré est conservé. */
const LECTURE_INTERNE = "reglagesEmailInterne";

/**
 * Réglages SMTP actifs et complets, mot de passe déchiffré ; `null` sinon
 * (envoi désactivé, champs manquants ou base injoignable).
 */
export async function lireConfigSmtp(payload: Payload): Promise<ConfigSmtp | null> {
  try {
    const d = (await payload.findGlobal({
      slug: SLUG_REGLAGES_EMAIL as never,
      depth: 0,
      overrideAccess: true,
      context: { [LECTURE_INTERNE]: true },
    })) as unknown as DocReglages;
    if (!d?.actif || !d.hote || !d.port || !d.expediteur_adresse) return null;
    return {
      hote: d.hote.trim(),
      port: d.port,
      securite: d.securite ?? "starttls",
      utilisateur: (d.utilisateur ?? "").trim(),
      motDePasse: d.mot_de_passe ? dechiffrer(d.mot_de_passe) : "",
      expediteurNom: (d.expediteur_nom ?? "").trim() || "Les Principes Retrouvés",
      expediteurAdresse: d.expediteur_adresse.trim(),
      repondreA: d.repondre_a?.trim() || null,
      destinataireNotifications: d.destinataire_notifications?.trim() || null,
      majLe: d.updatedAt ?? "",
    };
  } catch {
    return null;
  }
}

async function envoyerTest(req: PayloadRequest): Promise<Response> {
  if (!estAdministrateur(req)) return Response.json({ ok: false, message: "Réservé à l'administrateur." }, { status: 403 });
  const destinataire = (req.user as { email?: string } | null)?.email;
  if (!destinataire) return Response.json({ ok: false, message: "Adresse de l'administrateur inconnue." }, { status: 400 });
  const config = await lireConfigSmtp(req.payload);
  if (!config) {
    return Response.json(
      { ok: false, message: "Envoi non activé ou incomplet : cochez « Activer », renseignez le serveur, le port et l'adresse d'expédition, puis enregistrez." },
      { status: 400 },
    );
  }
  try {
    await req.payload.sendEmail({
      to: destinataire,
      subject: "E-mail de test — Les Principes Retrouvés",
      text: `Cet e-mail confirme que l'envoi fonctionne.\n\nServeur : ${config.hote}:${config.port} (${config.securite})\nExpéditeur : ${config.expediteurNom} <${config.expediteurAdresse}>`,
    });
    return Response.json({ ok: true, message: `E-mail de test envoyé à ${destinataire}. Vérifiez la boîte de réception (et les indésirables).` });
  } catch (err) {
    return Response.json({ ok: false, message: `Échec de l'envoi : ${(err as Error).message}` }, { status: 502 });
  }
}

export const ReglagesEmail: GlobalConfig = {
  slug: SLUG_REGLAGES_EMAIL,
  label: "Réglages e-mail",
  admin: {
    group: "Réglages",
    description:
      "Serveur d'envoi (SMTP) de tous les e-mails automatiques du site : création de compte, mot de passe oublié, accusés de réception, commandes, formulaire de contact. Enregistrez, puis envoyez un e-mail de test.",
  },
  access: { read: accesAdministrateur, update: accesAdministrateur },
  endpoints: [{ path: "/test", method: "post", handler: envoyerTest }],
  hooks: {
    beforeChange: [
      async ({ data, originalDoc }) => {
        const saisi = typeof data.mot_de_passe === "string" ? data.mot_de_passe : "";
        if (saisi && !saisi.startsWith(PREFIXE)) data.mot_de_passe = chiffrer(saisi);
        else data.mot_de_passe = (originalDoc as DocReglages | undefined)?.mot_de_passe ?? null;
        return data;
      },
    ],
    afterRead: [
      ({ doc, context }) => {
        // Jamais renvoyé au navigateur ; seul le serveur (envoi) le lit.
        if (context?.[LECTURE_INTERNE]) return doc;
        return { ...(doc as DocReglages), mot_de_passe: "" };
      },
    ],
  },
  fields: [
    {
      name: "actif",
      type: "checkbox",
      label: "Activer l'envoi par ce serveur",
      defaultValue: false,
      admin: {
        description:
          "Décoché : les e-mails partent par la configuration technique du serveur (si elle existe), sinon ne partent pas.",
      },
    },
    {
      type: "row",
      fields: [
        {
          name: "hote",
          type: "text",
          label: "Serveur SMTP",
          admin: { width: "50%", placeholder: "smtp.exemple.com", description: "Fourni par votre hébergeur de messagerie." },
        },
        {
          name: "port",
          type: "number",
          label: "Port",
          defaultValue: 587,
          admin: { width: "20%", description: "587 (STARTTLS) ou 465 (SSL)." },
        },
        {
          name: "securite",
          type: "select",
          label: "Sécurité",
          defaultValue: "starttls",
          options: [
            { label: "STARTTLS (port 587)", value: "starttls" },
            { label: "SSL/TLS (port 465)", value: "ssl" },
            { label: "Aucune (déconseillé)", value: "aucune" },
          ],
          admin: { width: "30%" },
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "utilisateur",
          type: "text",
          label: "Identifiant",
          admin: { width: "50%", placeholder: "contact@lesprincipesretrouves.com", autoComplete: "off" },
        },
        {
          name: "mot_de_passe",
          type: "text",
          label: "Mot de passe",
          admin: {
            width: "50%",
            autoComplete: "new-password",
            components: { Field: "@/payload/components/ChampMotDePasse#ChampMotDePasse" },
            description: "Chiffré en base et jamais réaffiché. Laissez vide pour conserver le mot de passe enregistré.",
          },
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "expediteur_nom",
          type: "text",
          label: "Nom de l'expéditeur",
          defaultValue: "Les Principes Retrouvés",
          admin: { width: "50%" },
        },
        {
          name: "expediteur_adresse",
          type: "email",
          label: "Adresse d'expédition",
          admin: { width: "50%", description: "Doit être autorisée par le serveur SMTP (souvent identique à l'identifiant)." },
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "repondre_a",
          type: "email",
          label: "Adresse de réponse (facultatif)",
          admin: { width: "50%" },
        },
        {
          name: "destinataire_notifications",
          type: "email",
          label: "Adresse qui reçoit les messages du site",
          admin: { width: "50%", description: "Formulaire de contact et notifications internes." },
        },
      ],
    },
    {
      name: "test",
      type: "ui",
      admin: { components: { Field: "@/payload/components/TestEmail#TestEmail" } },
    },
  ],
};
