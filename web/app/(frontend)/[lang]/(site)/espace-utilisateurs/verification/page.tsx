import { redirect } from "next/navigation";
import { payloadClient } from "@/lib/payload";
import { journaliser } from "@/lib/espace/securite";
import { cheminLangue } from "@/lib/i18n";
import { langueDe } from "@/lib/i18n-serveur";

export const dynamic = "force-dynamic";

/**
 * Lien reçu par e-mail : vérifie l'adresse puis renvoie vers l'Espace utilisateurs
 * (panneau de connexion) avec le résultat.
 */
export default async function VerificationPage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ token?: string }>;
}) {
  const langue = await langueDe(params);
  const { token } = await searchParams;
  let ok = false;
  if (token && token.length < 200) {
    const payload = await payloadClient();
    try {
      ok = await payload.verifyEmail({ collection: "lecteurs", token });
      if (ok) await journaliser(payload, "verification");
    } catch {
      ok = false;
    }
  }
  redirect(cheminLangue(langue, `/espace-utilisateurs?panneau=connexion&verifie=${ok ? "1" : "0"}`));
}
