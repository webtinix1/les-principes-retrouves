"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { cheminLangue } from "@/lib/i18n";
import { useLangue } from "@/lib/i18n-client";

/**
 * Lien interne qui garde la langue courante (`/en/...`, `/es/...`). Remplace
 * `next/link` partout : adresses `/api`, `/admin`, fichiers, ancres et liens
 * externes passent inchangés.
 */
export default function Lien({ href, ...reste }: ComponentProps<typeof Link>) {
  const langue = useLangue();
  return <Link href={typeof href === "string" ? cheminLangue(langue, href) : href} {...reste} />;
}
