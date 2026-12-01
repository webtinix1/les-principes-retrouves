import { envoiEmailConfigure } from "@/payload/email";
import { lireConfigSmtp } from "@/payload/globals/reglages-email";

/** Import différé : ce module sert aussi dans la configuration Payload (pas de cycle). */
async function payloadClient() {
  return (await import("@/lib/payload")).payloadClient();
}

/**
 * Envoi d'e-mail transactionnel (best-effort), par le même canal que tous les
 * e-mails du site : serveur SMTP du back-office (Réglages › Réglages e-mail),
 * sinon Resend, sinon rien (« skipped »).
 * Retourne "sent" | "skipped" (non configuré) | "error". Ne lève jamais.
 */
export async function sendMail(input: {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
}): Promise<"sent" | "skipped" | "error"> {
  try {
    const payload = await payloadClient();
    if (!(await envoiEmailConfigure(payload))) return "skipped";
    await payload.sendEmail({ to: input.to, subject: input.subject, text: input.text, replyTo: input.replyTo });
    return "sent";
  } catch (err) {
    console.error("[e-mail] échec de l'envoi :", (err as Error).message);
    return "error";
  }
}

/**
 * Adresse qui reçoit les messages du site (formulaire de contact,
 * notifications internes) : celle des Réglages e-mail, sinon CONTACT_INBOX_EMAIL.
 */
export async function adresseNotifications(): Promise<string | null> {
  try {
    const config = await lireConfigSmtp(await payloadClient());
    if (config?.destinataireNotifications) return config.destinataireNotifications;
  } catch {
    /* base injoignable : repli sur la variable d'environnement */
  }
  return process.env.CONTACT_INBOX_EMAIL || null;
}
