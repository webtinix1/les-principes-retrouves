import { NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "crypto";
import { payloadClient } from "@/lib/payload";
import { chariowProductId, getSale, saleEstPayee } from "@/lib/chariow";
import { finalizePaidCommande } from "@/lib/checkout";

export const runtime = "nodejs";

/**
 * Webhook Chariow (« Pulses ») des formations.
 *
 * Sécurité : le corps reçu n'est JAMAIS cru. Seul l'identifiant de vente en
 * est extrait ; la vente est relue chez Chariow (GET /v1/sales/{id}, clé
 * serveur), et c'est elle qui désigne la commande (référence de paiement posée
 * au checkout, ou `custom_metadata.commande_id` renvoyé par Chariow). Le
 * produit vendu doit correspondre à celui de la commande, et seule une
 * commande « en attente » peut être finalisée. Un appel forgé ne peut donc
 * finaliser que la commande réellement payée chez Chariow. La signature HMAC
 * (CHARIOW_WEBHOOK_SECRET ou CHARIOW_PULSE_SECRET) est contrôlée et journalisée
 * à titre indicatif, pour ne pas bloquer un paiement réel si le secret saisi
 * sur le serveur diffère de celui de Chariow.
 */
function verifieSignature(raw: string, signature: string | null): boolean {
  const secrets = [process.env.CHARIOW_WEBHOOK_SECRET, process.env.CHARIOW_PULSE_SECRET].filter(Boolean) as string[];
  if (secrets.length === 0) return true;
  if (!signature) return false;
  const b = Buffer.from(signature.replace(/^sha256=/, ""));
  return secrets.some((secret) => {
    const a = Buffer.from(createHmac("sha256", secret).update(raw).digest("hex"));
    return a.length === b.length && timingSafeEqual(a, b);
  });
}

type Obj = Record<string, unknown>;
const obj = (v: unknown): Obj => (v && typeof v === "object" ? (v as Obj) : {});
const txt = (v: unknown) => (typeof v === "string" && v ? v : null);

/** Extrait l'identifiant de vente Chariow depuis un payload de forme variable. */
function extraitSaleId(p: Obj): string | null {
  const d = obj(p.data ?? p);
  return txt(d.id) ?? txt(obj(d.sale).id) ?? txt(obj(p.sale).id) ?? txt(obj(d.purchase).id) ?? txt(d.sale_id);
}

export async function POST(request: Request) {
  const raw = await request.text();
  const signature = request.headers.get("x-chariow-signature") ?? request.headers.get("x-signature");
  if (!verifieSignature(raw, signature)) {
    console.warn("[webhook chariow] signature absente ou invalide : la vente est relue chez Chariow.");
  }

  let payload: Obj;
  try {
    payload = JSON.parse(raw) as Obj;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const saleId = extraitSaleId(payload);
  if (!saleId) {
    // Événement sans vente exploitable (ex. abandoned.sale) → accusé de réception.
    return NextResponse.json({ ok: true, ignored: true });
  }

  // Source de vérité : la vente réellement payée chez Chariow.
  const sale = await getSale(saleId);
  if (!sale || !saleEstPayee(sale)) {
    return NextResponse.json({ ok: true, pending: true });
  }
  const vente = sale as unknown as Obj;

  // Commande désignée par Chariow lui-même (jamais par le corps reçu).
  const cms = await payloadClient();
  const parRef = await cms.find({
    collection: "commandes",
    where: { payment_ref: { equals: saleId } },
    limit: 1,
    depth: 0,
  });
  const meta = obj(vente.custom_metadata ?? vente.metadata);
  const commandeChariow = txt(meta.commande_id);
  // Identifiant annoncé dans le corps : accepté seulement s'il est relié à CETTE
  // vente (référence de transaction posée au checkout, ou même acheteur).
  const corps = obj(payload.data ?? payload);
  const commandeAnnoncee = txt(obj(corps.custom_metadata ?? corps.metadata).commande_id);
  const lire = (id: string | null) =>
    id ? cms.findByID({ collection: "commandes", id, depth: 0 }).catch(() => null) : Promise.resolve(null);
  let commande: Awaited<ReturnType<typeof lire>> = parRef.docs[0] ?? (await lire(commandeChariow));
  if (!commande && commandeAnnoncee) {
    const candidate = await lire(commandeAnnoncee);
    const transaction = txt(obj(vente.payment).transaction_id);
    const emailVente = (txt(obj(vente.customer).email) ?? txt(vente.email) ?? "").toLowerCase();
    const produit = txt(obj(vente.product).id) ?? txt(vente.product_id);
    const reliee =
      candidate &&
      ((candidate.payment_ref && (candidate.payment_ref === saleId || candidate.payment_ref === transaction)) ||
        // Même acheteur ET produit vendu identique à celui de la commande.
        (emailVente &&
          emailVente === candidate.buyer_email.toLowerCase() &&
          produit !== null &&
          produit === chariowProductId(candidate.module_id, candidate.tarif_type)));
    commande = reliee ? candidate : null;
  }

  if (!commande) {
    console.warn("[webhook chariow] vente payée sans commande correspondante:", saleId);
    return NextResponse.json({ ok: true, unmatched: true });
  }

  // Le produit vendu doit être celui de la commande (si Chariow le précise).
  const produitVendu = txt(obj(vente.product).id) ?? txt(vente.product_id);
  const produitAttendu = chariowProductId(commande.module_id, commande.tarif_type);
  if (produitVendu && produitVendu !== produitAttendu) {
    console.warn("[webhook chariow] produit de la vente différent de celui de la commande:", saleId, commande.id);
    return NextResponse.json({ ok: false, mismatch: true }, { status: 409 });
  }

  // Commande déjà finalisée : idempotent (le code existant est conservé).
  if (commande.statut !== "en_attente" && commande.statut !== "paye") {
    console.warn("[webhook chariow] commande non finalisable:", commande.id, commande.statut);
    return NextResponse.json({ ok: false, refused: true }, { status: 409 });
  }

  try {
    await finalizePaidCommande(commande.id, saleId);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[webhook chariow]", err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
