import Link from "@/components/lien";
import { getTextes } from "@/lib/contenu";
import { getArticles } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";
import { CarteArticle } from "@/components/blog/carte-article";
import { langueDe } from "@/lib/i18n-serveur";

type Props = { params: Promise<{ lang: string }> };
import "@/components/blog/blog.css";

export const revalidate = 3600;

export async function generateMetadata({ params }: Props) {
  const langue = await langueDe(params);
  const t = await getTextes("blog", langue);
  return pageMetadata({ title: t["seo.titre"], description: t["seo.description"], path: "/blog", langue });
}

/** Le blog : tous les articles publiés, du plus récent au plus ancien. */
export default async function BlogPage({ params }: Props) {
  const langue = await langueDe(params);
  const [t, articles] = await Promise.all([getTextes("blog", langue), getArticles(langue)]);
  return (
    <section className="page fade" id="page-blog">
      <div className="page-head">
        <div className="wrap">
          <div className="eyebrow">{t["index.surtitre"]}</div>
          <h1>{t["index.titre"]}</h1>
          <p>{t["index.texte"]}</p>
        </div>
      </div>
      <div className="content">
        <div className="wrap">
          <div className="band">{t["index.regle"]}</div>
          <h2 className="titre-h3">{t["index.articles_titre"]}</h2>
          {articles.length === 0 ? (
            <p className="blog-vide">{t["index.vide"]}</p>
          ) : (
            <div className="blog-grille">
              {articles.map((a) => (
                <CarteArticle key={a.slug} article={a} lire={t["index.lire"]} titreNiveau="h2" langue={langue} />
              ))}
            </div>
          )}
          <p>
            {t["index.carnet_avant"]} <Link href="/carnet">{t["index.carnet_lien"]}</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}
