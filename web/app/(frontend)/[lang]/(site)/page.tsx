import Link from "@/components/lien";
import { getTextes } from "@/lib/contenu";
import { getArticlesUne } from "@/lib/blog";
import { CarteArticle } from "@/components/blog/carte-article";
import "@/components/blog/blog.css";
import { pageMetadata, JsonLd, organizationJsonLd, siteWebJsonLd } from "@/lib/seo";
import { choisir } from "@/lib/choix-langue";
import { langueDe } from "@/lib/i18n-serveur";
import { VitrineFronton, CampagneFronton, FasciculeFronton } from "@/components/fronton/sections-v74";

type Props = { params: Promise<{ lang: string }> };

export const revalidate = 3600;

export async function generateMetadata({ params }: Props) {
  const langue = await langueDe(params);
  const t = await getTextes("fronton", langue);
  return pageMetadata({ title: t["seo.titre"], description: t["seo.description"], path: "/", langue });
}

/** Le Fronton — page d'entrée, conforme au prototype maître V16. */
export default async function Fronton({ params }: Props) {
  const langue = await langueDe(params);
  const [t, une] = await Promise.all([getTextes("fronton", langue), getArticlesUne(langue)]);
  return (
    <section className="page fade" id="page-fronton">
      <JsonLd data={organizationJsonLd()} />
      <JsonLd data={siteWebJsonLd(langue)} />
      <div className="fronton">
        <div className="wrap fronton-inner">
          <h1>{t["titre"]}</h1>
          <div className="dedications">
            <p>{t["dedicace_1"]}</p>
            <p>{t["dedicace_2"]}</p>
            <p>{t["dedicace_3"]}</p>
          </div>
        </div>
        <div className="maat-emblem-wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="maat-emblem"
            src="/v16/embleme-maat.webp"
            alt={t["embleme_alt"]}
            width={1600}
            height={892}
            loading="eager"
            fetchPriority="high"
          />
        </div>
        {/* Lien vers l’image seule : agrandissable au doigt sur mobile, où son texte est petit. */}
        <figure className="v27-pyramid-figure">
          <a className="pyramid-lien" href="/v16/pyramide-maat-sigma.webp" target="_blank" rel="noopener">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="pyramid-image"
              src="/v16/pyramide-maat-sigma.webp"
              alt={t["pyramide_alt"]}
              width={1800}
              height={986}
            />
          </a>
          <figcaption className="v27-pyramid-caption">
            {choisir(langue)(
              "La pyramide canonique de Maât–Σ — architecture préalable de l’intelligibilité.",
              "The canonical pyramid of Maat–Σ — the prior architecture of intelligibility.",
              "La pirámide canónica de Maat–Σ — arquitectura previa de la inteligibilidad.",
              "A pirâmide canónica de Maat–Σ — arquitetura prévia da inteligibilidade.",
            )}
          </figcaption>
        </figure>
        <div className="v27-threshold-action">
          <Link href="/seuil">{choisir(langue)("Franchir le Seuil", "Cross the Threshold", "Cruzar el Umbral", "Transpor o Limiar")} <span aria-hidden="true">↓</span></Link>
        </div>
        <div aria-label={t["thebes_aria"]} className="thebes-river" role="img">
          <div className="thebes-river-title">{t["thebes_titre"]}</div>
        </div>
        <div className="balance-emblem-wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="balance-emblem"
            src="/v16/balance-maat.webp"
            alt={t["balance_alt"]}
            width={375}
            height={310}
            loading="lazy"
          />
        </div>
      </div>
      <VitrineFronton langue={langue} />
      <CampagneFronton langue={langue} />
      <FasciculeFronton langue={langue} />
      {une.length > 0 && (
        <section className="fronton-blog" aria-labelledby="fronton-blog-titre">
          <div className="wrap">
            <div className="eyebrow">{t["blog.surtitre"]}</div>
            <h2 id="fronton-blog-titre">{t["blog.titre"]}</h2>
            <div className="blog-grille">
              {une.map((a) => (
                <CarteArticle key={a.slug} article={a} lire={t["blog.lire"]} langue={langue} />
              ))}
            </div>
            <p className="fronton-blog-tous">
              <Link href="/blog">{t["blog.tous"]} →</Link>
            </p>
          </div>
        </section>
      )}
    </section>
  );
}
