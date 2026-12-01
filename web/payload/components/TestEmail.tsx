"use client";

import { useState } from "react";
import { Button } from "@payloadcms/ui";

/** Bouton « Envoyer un e-mail de test » des Réglages e-mail (vers l'adresse de l'administrateur connecté). */
export function TestEmail() {
  const [etat, setEtat] = useState<{ ok: boolean; message: string } | null>(null);
  const [envoi, setEnvoi] = useState(false);

  async function tester() {
    setEnvoi(true);
    setEtat(null);
    try {
      const res = await fetch("/api/globals/reglages-email/test", { method: "POST", credentials: "include" });
      const data = (await res.json()) as { ok?: boolean; message?: string };
      setEtat({ ok: Boolean(data.ok), message: data.message ?? "Réponse inattendue du serveur." });
    } catch {
      setEtat({ ok: false, message: "Le serveur du site n'a pas répondu." });
    } finally {
      setEnvoi(false);
    }
  }

  return (
    <div style={{ margin: "1rem 0 2rem" }}>
      <p style={{ fontSize: "0.85rem", margin: "0 0 0.5rem" }}>
        Enregistrez d&apos;abord les réglages, puis envoyez un e-mail de test à votre propre adresse.
      </p>
      <Button buttonStyle="secondary" size="small" onClick={tester} disabled={envoi}>
        {envoi ? "Envoi…" : "Envoyer un e-mail de test"}
      </Button>
      {etat && (
        <p role="status" style={{ marginTop: "0.5rem", fontSize: "0.9rem", color: etat.ok ? "var(--theme-success-500)" : "var(--theme-error-500)" }}>
          {etat.message}
        </p>
      )}
    </div>
  );
}
