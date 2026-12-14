import { localized, locales, translate, type Lang } from "./i18n";
import type { Metadata } from "next";
import { hotel, hotelCoordinates, hotelMaps, hotelDescription, type roomsFor } from "./hotel";

function configuredOrigin() {
  const productionHost = process.env.VERCEL_ENV === "production"
    ? process.env.VERCEL_PROJECT_PRODUCTION_URL
    : undefined;
  const raw = process.env.SITE_URL || (productionHost ? `https://${productionHost}` : undefined);
  if (!raw) return undefined;

  const url = new URL(raw);
  if (!["https:", "http:"].includes(url.protocol) || url.username || url.password ||
    url.pathname !== "/" || url.search || url.hash) {
    throw new Error("SITE_URL must be an absolute HTTP(S) origin without a path.");
  }
  return url.origin;
}

export const siteOrigin = configuredOrigin();
export const indexable = siteOrigin?.startsWith("https://") === true &&
  process.env.VERCEL_ENV !== "preview" &&
  (process.env.SITE_INDEXABLE === "true" ||
    (process.env.VERCEL_ENV === "production" && process.env.SITE_INDEXABLE !== "false"));

type PageImage = { src: string; alt: string };

export function pageMetadata(
  lang: Lang, title: string, description: string, path: string,
  image: PageImage = { src: "/images/hero.webp", alt: hotel.name },
): Metadata {
  const url = siteOrigin ? new URL(localized(lang, path), siteOrigin).href : undefined;

  return {
    title,
    description,
    alternates: url ? { canonical: url, languages: Object.fromEntries(locales.map(code => [code, new URL(localized(code, path), siteOrigin).href])) } : undefined,
    robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      title,
      description,
      type: "website",
      locale: lang === "en" ? "en_GB" : `${lang}_KG`,
      siteName: hotel.name,
      url,
      images: siteOrigin ? [{ url: image.src, alt: image.alt }] : undefined,
    },
    twitter: { card: "summary_large_image", title, description,
      images: siteOrigin ? [{ url: image.src, alt: image.alt }] : undefined },
  };
}

export function hotelSchema(lang: Lang) {
  const t = translate(lang);
  return {
  "@context": "https://schema.org",
  "@type": "Hotel",
  "@id": siteOrigin ? `${siteOrigin}/#hotel` : undefined,
  url: siteOrigin && `${siteOrigin}/${lang}`,
  name: hotel.name,
  alternateName: "Арча апарт-отель",
  description: hotelDescription(lang),
  telephone: hotel.phone,
  image: siteOrigin ? new URL("/images/hero.webp", siteOrigin).href : undefined,
  logo: siteOrigin ? new URL("/images/brand.webp", siteOrigin).href : undefined,
  address: {
    "@type": "PostalAddress",
    streetAddress: lang === "en" ? "107/1 Lineynaya St" : hotel.street,
    addressLocality: lang === "en" ? "Bishkek" : hotel.city,
    addressCountry: "KG",
  },
  geo: { "@type": "GeoCoordinates", ...hotelCoordinates },
  hasMap: hotel.map,
  sameAs: [...hotelMaps.map(({ href }) => href), hotel.booking, hotel.instagram],
  amenityFeature: [t("Завтрак","Breakfast","Эртең мененки тамак"), "Wi-Fi", t("Частная парковка","Private parking","Жеке унаа токтотуучу жай"), t("Терраса","Terrace","Терраса"), t("Детская площадка","Playground","Балдар аянтчасы")].map((name) => ({
    "@type": "LocationFeatureSpecification",
    name,
    value: true,
  })),
};
}

export function roomBreadcrumbSchema(lang: Lang, name: string, slug: string) {
  if (!siteOrigin) return undefined;

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: hotel.name, item: `${siteOrigin}/${lang}` },
      { "@type": "ListItem", position: 2, name, item: `${siteOrigin}/${lang}/rooms/${slug}` },
    ],
  };
}

// Describe photographed room features without inventing prices, ratings or availability.
export function roomSchema(lang: Lang, room: ReturnType<typeof roomsFor>[number]) {
  const t = translate(lang);
  if (!siteOrigin) return undefined;
  const url = new URL(`/${lang}/rooms/${room.slug}`, siteOrigin).href;
  return {
    "@context": "https://schema.org",
    "@type": "HotelRoom",
    "@id": `${url}#room`,
    url,
    name: `${room.name} — ${hotel.name}, ${lang === "en" ? "Bishkek" : hotel.city}`,
    description: room.seoDescription,
    image: new URL(room.image, siteOrigin).href,
    containedInPlace: { "@type": "Hotel", "@id": `${siteOrigin}/#hotel`, name: hotel.name, url: siteOrigin },
    amenityFeature: [t("Кухня","Kitchen","Ашкана"), t("Гостиная","Living room","Конок бөлмө"), t("Душевая","Shower","Душ")].map((name) => ({
      "@type": "LocationFeatureSpecification", name, value: true,
    })),
  };
}
