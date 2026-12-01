import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";

/**
 * En-têtes de sécurité appliqués à toutes les routes.
 *
 * CSP : le site est rendu statiquement (pas de middleware, donc pas de nonce
 * par requête). Next.js injecte la charge RSC et des styles en inline — d'où
 * `'unsafe-inline'` sur script/style, seule option compatible avec le SSG.
 * On pré-autorise Cloudflare Turnstile (activable plus tard sur le formulaire
 * de contact) ; le checkout Chariow est une redirection pleine page, donc rien
 * à autoriser ici. Les polices sont auto-hébergées (next/font) → `font-src 'self'`.
 */
const CSP = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com",
  "connect-src 'self'",
  "frame-src https://challenges.cloudflare.com",
  "upgrade-insecure-requests",
].join("; ");

const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CSP },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  // Isole la fenêtre du site des fenêtres ouvertes par d'autres origines.
  // Compatible avec les paiements (redirections pleine page, pas de pop-up).
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  // Sortie autonome : image Docker minimale (server.js + deps strictement nécessaires)
  output: "standalone",
  // Ne pas divulguer la stack applicative.
  poweredByHeader: false,
  async headers() {
    return [
      { source: "/:path*", headers: SECURITY_HEADERS },
      // Images de la charte (public/v16) : mises en cache un jour par le
      // navigateur, puis revalidées (pas « immutable » : un fichier peut être
      // remplacé sous le même nom).
      {
        source: "/v16/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },
  async rewrites() {
    // Les navigateurs et robots demandent /favicon.ico par défaut : on sert l'icône du site.
    return [{ source: "/favicon.ico", destination: "/icon.png" }];
  },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
