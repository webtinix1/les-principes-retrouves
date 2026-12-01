import { randomBytes } from "crypto";
import type { CheckoutInput, CheckoutResult, PaymentProvider } from "./types";

/**
 * Fournisseur simulé : valide le paiement immédiatement. Permet de tester tout
 * le tunnel (commande → code → e-mail) sans compte marchand. Utilisé tant que
 * PAYMENT_PROVIDER n'est pas "cinetpay".
 */
export const mockProvider: PaymentProvider = {
  id: "mock",
  async createCheckout(input: CheckoutInput): Promise<CheckoutResult> {
    // Garde-fou : en production, un oubli de PAYMENT_PROVIDER ne doit pas
    // délivrer des codes gratuits. Autorisation explicite requise (tests).
    if (process.env.NODE_ENV === "production" && process.env.FORMATIONS_PAIEMENT_SIMULE !== "oui") {
      throw new Error("Paiement simulé refusé en production (PAYMENT_PROVIDER non configuré).");
    }
    const ref = `MOCK-${randomBytes(5).toString("hex").toUpperCase()}`;
    void input;
    return { kind: "paid", payment_ref: ref };
  },
};
