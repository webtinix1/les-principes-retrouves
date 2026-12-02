import type { CollectionSlug, GlobalSlug, Plugin } from "payload";
import { translator, googleResolver, type TranslateResolver } from "@payload-enchants/translator";
import { GLOBALS_CONTENU } from "./globals/contenu";
import { LANGUE_DEFAUT } from "./localisation";
import { estAdmin } from "./access";

/**
 * Bouton « Traduire » du back-office (plugin @payload-enchants/translator).
 *
 * Sur une fiche ouverte dans une langue (EN ou ES), il propose de pré-remplir
 * les champs depuis une autre langue (le français en pratique), texte riche
 * compris, fiche par fiche : le résultat est placé dans le formulaire, à
 * relire puis à enregistrer. Aucune traduction en masse.
 *
 * Actif seulement si une clé est configurée :
 *   - OPENAI_API_KEY (modèle TRADUCTION_MODELE, « gpt-4o-mini » par défaut) ;
 *   - GOOGLE_TRANSLATE_API_KEY (Google Cloud Translation).
 * Sans clé, le plugin n'est pas chargé : ni bouton, ni erreur.
 */

/** Collections traduisibles (cf. `traduisible()` dans payload.config.ts). */
const COLLECTIONS: CollectionSlug[] = [
  "articles",
  "medias",
  "concepts",
  "strates",
  "autorites",
  "modules",
  "ressources",
  "textes-lecture",
  "ouvrages",
];

const NOMS_LANGUES: Record<string, string> = { fr: "French", en: "English", es: "Spanish", pt: "European Portuguese" };

/** Jamais de traduction vers le français : la version française n'est pas touchée. */
function protegerFrancais(resolveur: TranslateResolver): TranslateResolver {
  return {
    key: resolveur.key,
    resolve: (args) => (args.localeTo === LANGUE_DEFAUT ? { success: false } : resolveur.resolve(args)),
  };
}

function resolveurOpenAI(apiKey: string, model: string): TranslateResolver {
  return {
    key: "openai",
    resolve: async ({ localeFrom, localeTo, req, texts }) => {
      if (texts.length === 0) return { success: true, translatedTexts: [] };
      const de = NOMS_LANGUES[localeFrom] ?? localeFrom;
      const vers = NOMS_LANGUES[localeTo] ?? localeTo;
      const TAILLE = 60;
      const traduits: string[] = [];
      try {
        for (let i = 0; i < texts.length; i += TAILLE) {
          const lot = texts.slice(i, i + TAILLE);
          const res = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
            body: JSON.stringify({
              model,
              temperature: 0.2,
              response_format: { type: "json_object" },
              messages: [
                {
                  role: "system",
                  content:
                    `You are a professional translator for a philosophical and legal publication. Translate each string from ${de} to ${vers}. ` +
                    "Keep the register formal and precise. Keep proper names, numbers, URLs, HTML tags and {placeholders} unchanged. " +
                    "Translate nothing but the text. " +
                    'Reply with a JSON object {"textes": [...]} holding exactly the same number of strings, in the same order.',
                },
                { role: "user", content: JSON.stringify({ textes: lot }) },
              ],
            }),
          });
          const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
          if (!res.ok) {
            req.payload.logger.error({ msg: "Traduction OpenAI refusée", statut: res.status, data });
            return { success: false };
          }
          const sortie = (JSON.parse(data.choices?.[0]?.message?.content ?? "{}") as { textes?: unknown }).textes;
          if (!Array.isArray(sortie) || sortie.length !== lot.length || sortie.some((t) => typeof t !== "string")) {
            req.payload.logger.error("Traduction OpenAI : réponse inattendue.");
            return { success: false };
          }
          traduits.push(...(sortie as string[]));
        }
        return { success: true, translatedTexts: traduits };
      } catch (err) {
        req.payload.logger.error({ msg: "Traduction OpenAI en échec", erreur: (err as Error).message });
        return { success: false };
      }
    },
  };
}

/**
 * Le point d'accès du plugin (/api/translator/translate) ne vérifie pas la
 * session : on l'enveloppe pour le réserver aux comptes du back-office (sinon
 * n'importe qui consommerait la clé de traduction et lirait des documents non
 * publiés).
 */
function reserverAuBackOffice(plugin: Plugin): Plugin {
  return async (config) => {
    const sortie = await plugin(config);
    return {
      ...sortie,
      endpoints: (sortie.endpoints ?? []).map((e) =>
        e.path === "/translator/translate"
          ? {
              ...e,
              handler: (req) =>
                estAdmin(req) ? e.handler(req) : Response.json({ error: "Non autorisé." }, { status: 403 }),
            }
          : e,
      ),
    };
  };
}

/** Plugins Payload à ajouter à la configuration : vide si aucune clé n'est configurée. */
export function pluginTraduction(): Plugin[] {
  const resolvers: TranslateResolver[] = [];
  const openai = process.env.OPENAI_API_KEY?.trim();
  const google = process.env.GOOGLE_TRANSLATE_API_KEY?.trim();
  if (openai) resolvers.push(resolveurOpenAI(openai, process.env.TRADUCTION_MODELE?.trim() || "gpt-4o-mini"));
  if (google) resolvers.push(googleResolver({ apiKey: google }));
  if (resolvers.length === 0) return [];

  return [
    reserverAuBackOffice(
      translator({
        collections: COLLECTIONS,
        globals: [...GLOBALS_CONTENU.map((g) => g.slug as GlobalSlug), "recueils"],
        resolvers: resolvers.map(protegerFrancais),
      }),
    ),
  ];
}
