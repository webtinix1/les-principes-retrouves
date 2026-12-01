/**
 * Liste les textes français des champs traduisibles (globals et collections
 * de contenu) dans un fichier JSON { "texte fr": "" }, à traduire.
 *   SORTIE=chemin.json yarn payload run scripts/traductions/extraire.ts
 */
import "dotenv/config";
import { writeFile } from "fs/promises";
import { getPayload } from "payload";
import config from "@payload-config";
import { chaines, cibles } from "@/payload/parcours-traductions";

const payload = await getPayload({ config });
const { globals, collections } = cibles(payload);
const vus = new Map<string, number>();
const ajouter = (s: string) => vus.set(s, (vus.get(s) ?? 0) + 1);

for (const g of globals) {
  const doc = await payload.findGlobal({ slug: g.slug as never, locale: "fr", fallbackLocale: false as never, depth: 0 });
  chaines(g.fields, doc).forEach(ajouter);
}
for (const c of collections) {
  const { docs } = await payload.find({ collection: c.slug as never, locale: "fr", fallbackLocale: false as never, depth: 0, pagination: false });
  for (const d of docs) chaines(c.fields, d).forEach(ajouter);
  console.log(c.slug, docs.length);
}
const textes = [...vus.keys()];
const total = textes.reduce((n, s) => n + s.length, 0);
console.log(`globals ${globals.length}, collections ${collections.length}, textes uniques ${textes.length}, caractères ${total}`);
await writeFile(process.env.SORTIE ?? "textes-fr.json", JSON.stringify(textes, null, 1));
process.exit(0);
