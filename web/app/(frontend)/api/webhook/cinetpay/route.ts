import { NextResponse } from "next/server";

export const runtime = "nodejs";

/**
 * Webhook de confirmation CinetPay des FORMATIONS (squelette, non branché).
 *
 * Il répond toujours 501 : tant que la vérification n'est pas écrite, un simple
 * POST { commande_id } ne doit en aucun cas pouvoir émettre un code d'accès,
 * même si CINETPAY_SECRET_KEY est ajoutée au serveur (par ex. pour la librairie,
 * qui a son propre webhook vérifié : /api/librairie/paiement/notification).
 *
 * Pour le brancher : relire le statut réel via l'API CinetPay /v2/payment/check
 * (cpm_trans_id), retrouver la commande par sa référence de paiement, puis
 * appeler finalizePaidCommande — comme le fait le webhook de la librairie.
 */
export async function POST() {
  return NextResponse.json({ ok: false, error: "Webhook non configuré." }, { status: 501 });
}
