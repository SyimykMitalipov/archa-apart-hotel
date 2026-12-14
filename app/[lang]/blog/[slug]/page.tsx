import { localized, translate, type Lang } from "../../../../lib/i18n";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts, postsFor } from "../../../../lib/blog";
import { pageMetadata } from "../../../../lib/seo";

type PostPageProps = { params: Promise<{ slug: string; lang: Lang }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PostPageProps) {
  const { slug, lang } = await params;
  const post = postsFor(lang).find((entry) => entry.slug === slug);
  if (!post) notFound();

  return pageMetadata(lang, post.title, post.description, `/blog/${post.slug}`,
    { src: post.image, alt: post.imageAlt });
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug, lang } = await params;
  const post = postsFor(lang).find((entry) => entry.slug === slug);
  if (!post) notFound();

  return (
    <main id="main" className="wrap blog-page">
      <article className="blog-post">
        <Link className="text-link" href={localized(lang, "/blog")}>← {translate(lang)("Все статьи", "All articles", "Бардык макалалар")}</Link>
        <h1>{post.title}</h1>
        <p>{post.description}</p>
        <div className="room-image blog-cover">
          <Image src={post.image} alt={post.imageAlt} fill sizes="(max-width: 800px) 100vw, 760px" preload />
        </div>
        {post.sections.map(({ title, text, link }) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{text}</p>
            <Link href={localized(lang, link.href)} className="text-link">{link.label} →</Link>
          </section>
        ))}
        <Link className="button" href={localized(lang, "/#booking")}>{translate(lang)("Забронировать", "Book now", "Брондоо")}</Link>
      </article>
    </main>
  );
}
