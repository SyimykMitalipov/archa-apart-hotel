import { locales, localized } from "../lib/i18n";
import type { MetadataRoute } from "next";
import { posts } from "../lib/blog";
import { rooms } from "../lib/hotel";
import { indexable, siteOrigin } from "../lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexable) return [];
  return [
    "/",
    ...rooms.map(({ slug }) => `/rooms/${slug}`),
    "/blog",
    ...posts.map(({ slug }) => `/blog/${slug}`),
  ].flatMap(path => locales.map(lang => ({
    url: new URL(localized(lang, path), siteOrigin).href,
  })));
}
