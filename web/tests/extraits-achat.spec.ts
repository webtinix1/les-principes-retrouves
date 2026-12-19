import { test, expect } from "@playwright/test";

/**
 * Lectures intégrales en accès libre et page « Acquérir les ouvrages », vus par un
 * visiteur anonyme (aucune session) : la partie réservée des textes n'est
 * jamais envoyée au navigateur, la coupure renvoie vers la connexion, et un
 * bouton d'achat n'existe que si le lien produit est renseigné au back-office.
 */

const BASE = process.env.BASE ?? "http://127.0.0.1:3000";

/** Les 13 textes de la liste « Lectures intégrales en accès libre ». */
const TEXTES: [string, string][] = [
  ["tome-i", "discours-preliminaire"],
  ["tome-i", "introduction-generale"],
  ["tome-i", "chapitre-i"],
  ["tome-i", "chapitre-ii"],
  ["tome-i", "chapitre-iv"],
  ["tome-i", "conclusion-generale"],
  ["tome-ii", "avant-propos"],
  ["tome-ii", "introduction-generale"],
  ["tome-ii", "chapitre-i"],
  ["tome-ii", "chapitre-ii"],
  ["tome-ii", "chapitre-iii"],
  ["tome-ii", "chapitre-iv"],
  ["tome-ii", "conclusion-generale"],
];

test("page Les ouvrages : liste des lectures en accès libre", async ({ request }) => {
  const rep = await request.get(`${BASE}/fr/ouvrage`);
  expect(rep.status()).toBe(200);
  const html = await rep.text();
  expect(html).toContain("Lectures intégrales en accès libre");
  expect(html).toContain("certains textes des deux ouvrages sont proposés dans leur intégralité");
  expect(html).toContain("Extrait de présentation");
  expect(html).toContain("sont accessibles dans leur intégralité. Chaque extrait ouvre directement");
  for (const [tome, slug] of TEXTES) expect(html).toContain(`/ouvrage/${tome}/${slug}`);
  // Maquette V13 : carte du Tome II à 79 € et section « Argumentaire et publics de lecture ».
  expect(html).toContain("Prix de l’édition numérique PDF : 79 €");
  expect(html).not.toContain("Théorie générale et formalisation");
  expect(html).toContain("Tome II · Argumentaire et publics de lecture");
  expect(html).toContain("Six portes d’entrée selon les publics");
  expect(html).toContain("Les sept avancées doctrinales du volume");
  expect(html).toContain("Un arsenal de travail en quatre instruments");
  expect(html).toContain("Le Tome I fonde ; le Tome II éprouve et applique juridiquement cette construction.");
  expect(html).toContain("Partie II, chapitre IV — L’Imperium de la rectification");
  expect(html).not.toContain("L’Impérium de la rectification");
  expect(html).toContain("/docs/tome-ii/tome-ii-01-epigraphes.pdf");
  // La page embarque le lecteur : la suite réservée n'y figure pas non plus.
  expect(html).not.toContain("ANNEXE DOCTRINALE MAJEURE");
});

/** Textes intégraux gratuits du Tome II (PDF de l'auteur) : un par texte de lecture. */
const PDF_TOME_II: Record<string, string> = {
  epigraphes: "tome-ii-01-epigraphes.pdf",
  "avant-propos": "tome-ii-02-avant-propos.pdf",
  "introduction-generale": "tome-ii-03-introduction-generale.pdf",
  "chapitre-i": "tome-ii-04-chapitre-i-experience-fondatrice.pdf",
  "chapitre-ii": "tome-ii-05-chapitre-ii-crise-chose-jugee.pdf",
  "chapitre-iii": "tome-ii-06-chapitre-iii-dogme-montesquieu.pdf",
  "chapitre-iv": "tome-ii-07-chapitre-iv-imperium-rectification.pdf",
  "conclusion-generale": "tome-ii-08-conclusion-generale.pdf",
};

for (const [slug, fichier] of Object.entries(PDF_TOME_II)) {
  test(`PDF intégral gratuit du Tome II : ${slug}`, async ({ request }) => {
    const rep = await request.get(`${BASE}/docs/tome-ii/${fichier}`);
    expect(rep.status()).toBe(200);
    expect((await rep.body()).subarray(0, 4).toString()).toBe("%PDF");
    const page = await (await request.get(`${BASE}/fr/ouvrage/tome-ii/${slug}`)).text();
    expect(page).toContain(`/docs/tome-ii/${fichier}`);
    expect(page).toContain("Lire le texte intégral (PDF)");
  });
}

for (const [tome, slug] of TEXTES.filter(([t]) => t === "tome-i")) {
  test(`lecture ${tome}/${slug} : arrêtée à la coupure`, async ({ request }) => {
    const rep = await request.get(`${BASE}/fr/ouvrage/${tome}/${slug}`);
    expect(rep.status()).toBe(200);
    const html = await rep.text();
    expect(html).toContain("Poursuivre cette lecture");
    expect(html).toContain("La suite de ce texte appartient à l’édition intégrale. Son accès est réservé aux abonnés.");
    expect(html).toContain("/espace-utilisateurs?panneau=connexion");
    expect(html).toContain("Connectez-vous à votre espace abonné lorsque le service sera activé sur le site.");
    expect(html).toContain("Texte reproduit séparément sous son titre propre");
    expect(html).toContain("← Revenir à la présentation des deux ouvrages");
    expect(html).toContain("← Retour aux ouvrages");
    expect(html).toContain("Extrait de lecture");
    expect(html).not.toContain("ANNEXE DOCTRINALE MAJEURE");
  });
}

test("Tome II, partie II, chapitre IV : le public s'arrête avant l'annexe doctrinale", async ({ request }) => {
  const html = await (await request.get(`${BASE}/fr/ouvrage/tome-ii/chapitre-iv`)).text();
  expect(html).toContain("L’annexe qui suit change de niveau d’analyse");
  expect(html).not.toMatch(/ANNEXE DOCTRINALE/i);
});

test("page Acquérir les ouvrages : textes, prix et boutons sans lien", async ({ request }) => {
  const rep = await request.get(`${BASE}/fr/achat`);
  expect(rep.status()).toBe(200);
  const html = await rep.text();
  for (const texte of ["Acquérir les ouvrages", "69 €", "79 €", "129 €", "Les deux volumes réunis"]) {
    expect(html).toContain(texte);
  }
  expect(html).toContain("Les acquisitions individuelles des Tomes I et II sont accessibles sur Chariow.");
  expect(html).not.toMatch(/développeur/i);
  // Diptyque sans lien : bouton désactivé, non cliquable.
  expect(html).toContain("purchase-cta-disabled");
  expect(html).toContain("Offre groupée bientôt disponible");
  // Aucune annonce d'indisponibilité, aucun lien factice.
  expect(html).not.toMatch(/non activé|en préparation|n’est pas encore ouverte|lien Chariow à renseigner/i);
  expect(html).not.toContain("#achat-");
  // Sans lien produit saisi au back-office : aucun bouton d'achat.
  expect(html).not.toContain("Voir la fiche et acheter sur Chariow");
  expect(html).not.toContain("Acquérir le diptyque");
});

for (const [tome, slug] of TEXTES.filter(([t]) => t === "tome-ii")) {
  test(`lecture ${tome}/${slug} : texte intégral gratuit en PDF, sans suite réservée`, async ({ request }) => {
    const rep = await request.get(`${BASE}/fr/ouvrage/${tome}/${slug}`);
    expect(rep.status()).toBe(200);
    const html = await rep.text();
    expect(html).toContain("Le texte intégral est offert en lecture libre, au format PDF.");
    expect(html).not.toContain("Poursuivre cette lecture");
    expect(html).not.toContain("Son accès est réservé aux abonnés");
    expect(html).toContain("Texte reproduit séparément sous son titre propre");
    expect(html).toContain("← Revenir à la présentation des deux ouvrages");
    expect(html).toContain("← Retour aux ouvrages");
    expect(html).not.toContain("ANNEXE DOCTRINALE MAJEURE");
  });
}
