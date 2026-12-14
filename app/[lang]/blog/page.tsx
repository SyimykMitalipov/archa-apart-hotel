import { translate, type Lang, type PageProps } from "../../../lib/i18n";
import Image from "next/image";
import Link from "next/link";
import { blogDescription, postsFor } from "../../../lib/blog";
import { pageMetadata } from "../../../lib/seo";

function intro(lang: Lang) {
  return translate(lang)(blogDescription, "Choose a room and plan your arrival in Bishkek.", "Бөлмө тандап, Бишкекке сапарыңызды пландаңыз.");
}

export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params;
  return pageMetadata(lang, translate(lang)("Отдых в Бишкеке: выбор номера и заезд — блог Archa Apart Hotel", "Bishkek travel tips — Archa Apart Hotel", "Бишкекке сапар — Archa Apart Hotel"), intro(lang), "/blog");
}

export default async function BlogPage({ params }: PageProps) {
  const { lang } = await params;
  const t = translate(lang);
  return (
    <main id="main" className="wrap blog-page">
      <h1>{t("Блог Archa Apart Hotel", "Archa Apart Hotel blog", "Archa Apart Hotel блогу")}</h1>
      <p>{intro(lang)}</p>
      <div className="blog-grid">
        {postsFor(lang).map((post) => (
          <article key={post.slug}>
            <Link href={`/${lang}/blog/${post.slug}`} className="blog-card">
              <div className="room-image">
                <Image src={post.image} alt={post.imageAlt} fill sizes="(max-width: 640px) 100vw, 50vw" />
              </div>
              <h2>{post.title}</h2>
              <p>{post.description}</p>
              <span className="text-link">{t("Читать статью", "Read article", "Окуу")} →</span>
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
