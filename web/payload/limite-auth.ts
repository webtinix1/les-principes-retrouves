import { APIError, type CollectionBeforeOperationHook } from "payload";
import { rateLimit } from "@/lib/rate-limit";

/** Plafond relevé en CI (tests de bout en bout), comme pour l'espace lecteur. */
const MULT = Math.max(1, Number(process.env.ESPACE_LIMITE_MULT ?? 1));

/** Opérations d'authentification bridées par IP : 20 essais / 10 min. */
const BRIDEES = new Set(["login", "forgotPassword", "resetPassword", "unlock"]);

/**
 * Limitation de débit par IP des routes d'authentification du back-office
 * (/api/users/login, forgot-password…), qui ne sont pas derrière
 * l'authentification de /admin : complète le verrouillage par compte (5 échecs)
 * contre les essais en masse sur plusieurs comptes et l'envoi massif d'e-mails.
 */
export const limiterAuthentification: CollectionBeforeOperationHook = ({ operation, req, args }) => {
  if (!BRIDEES.has(operation)) return args;
  const h = req.headers;
  const ip = h?.get("x-forwarded-for")?.split(",")[0]?.trim() || h?.get("x-real-ip")?.trim() || "inconnu";
  const r = rateLimit(`auth-admin-${operation}`, ip, 20 * MULT, 10 * 60_000);
  if (!r.ok) throw new APIError("Trop de tentatives. Merci de patienter avant de réessayer.", 429, undefined, true);
  return args;
};
