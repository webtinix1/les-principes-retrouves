import { payloadClient } from "@/lib/payload";
import { generateAccessCode, getModule } from "@/lib/commerce";
import { sendMail } from "@/lib/email";
import type { CodeAcces } from "@/payload-types";

/**
 * Finalise une commande payée : passe le statut à "paye", émet le code d'accès
 * et notifie l'acheteur. Idempotent (si un code existe déjà, il est renvoyé).
 * Appelé par api/checkout (paiement immédiat mock) et par les webhooks.
 */
export async function finalizePaidCommande(
  commande_id: string,
  payment_ref: string,
): Promise<CodeAcces> {
  const payload = await payloadClient();
  const commande = await payload.findByID({ collection: "commandes", id: commande_id, depth: 0 });

  const existant = await payload.find({
    collection: "codes-acces",
    where: { commande: { equals: commande_id } },
    limit: 1,
    depth: 0,
  });
  if (existant.docs[0]) return existant.docs[0];

  // Seule une commande payante en attente de paiement peut être finalisée :
  // jamais une demande de devis (Module III), une commande échouée ou remboursée.
  if (commande.statut !== "en_attente") {
    throw new Error(`Commande ${commande_id} au statut « ${commande.statut} » : finalisation refusée.`);
  }

  const mod = await getModule(commande.module_id);
  const niveau = (mod?.niveau ?? "module_i") as CodeAcces["niveau"];

  // Transaction : statut payé + code émis, ou rien.
  const req = { transactionID: await payload.db.beginTransaction() ?? undefined };
  let created: CodeAcces;
  try {
    await payload.update({
      collection: "commandes",
      id: commande_id,
      data: { statut: "paye", payment_ref },
      req,
    });
    created = await payload.create({
      collection: "codes-acces",
      data: {
        code: generateAccessCode(),
        niveau,
        email: commande.buyer_email,
        commande: commande_id,
      },
      req,
    });
    if (req.transactionID) await payload.db.commitTransaction(req.transactionID);
  } catch (err) {
    if (req.transactionID) await payload.db.rollbackTransaction(req.transactionID);
    throw err;
  }

  await sendMail({
    to: commande.buyer_email,
    subject: `Votre code d'accès — ${commande.module_titre}`,
    text:
      `Bonjour ${commande.buyer_nom},\n\n` +
      `Votre inscription à « ${commande.module_titre} » est confirmée.\n` +
      `Votre code d'accès : ${created.code}\n\n` +
      `Ce code débloque les ressources associées sur le Laboratoire Doctrinal.\n\n` +
      `Institut de Brazzaville`,
  });

  return created;
}

/**
 * Renvoie par e-mail le code d'accès déjà détenu par cette adresse pour ce
 * niveau (cas « déjà acheté » signalé par le prestataire). Rien n'est affiché à
 * l'écran : seule la personne qui lit cette boîte obtient le code.
 */
export async function renvoyerCodeExistant(email: string, niveau: string | null | undefined): Promise<void> {
  const payload = await payloadClient();
  const { docs } = await payload.find({
    collection: "codes-acces",
    where: {
      and: [
        { email: { equals: email } },
        ...(niveau ? [{ niveau: { equals: niveau } }] : []),
        { revoked: { not_equals: true } },
      ],
    },
    sort: "-createdAt",
    limit: 1,
    depth: 1,
  });
  const code = docs[0];
  if (!code) return;
  const commande = typeof code.commande === "object" && code.commande ? code.commande : null;
  const titre = commande?.module_titre ?? "votre formation";
  await sendMail({
    to: code.email,
    subject: `Votre code d'accès — ${titre}`,
    text:
      `Bonjour${commande?.buyer_nom ? ` ${commande.buyer_nom}` : ""},\n\n` +
      `Rappel de votre code d'accès pour « ${titre} » : ${code.code}\n\n` +
      `Institut de Brazzaville`,
  });
}
