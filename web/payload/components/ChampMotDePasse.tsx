"use client";

import { PasswordField } from "@payloadcms/ui";
import type { TextFieldClientComponent } from "payload";

/**
 * Mot de passe SMTP saisi masqué. Facultatif : vide à l'enregistrement, le mot
 * de passe déjà enregistré (chiffré) est conservé.
 */
export const ChampMotDePasse: TextFieldClientComponent = ({ field, path }) => (
  <div>
    <PasswordField field={field} path={path ?? field.name} autoComplete="new-password" validate={() => true} />
    <p className="field-description" style={{ marginTop: "-0.75rem" }}>
      Chiffré en base et jamais réaffiché. Laissez vide pour conserver le mot de passe enregistré.
    </p>
  </div>
);
