import { localized, translate, type Lang } from "../../../../lib/i18n";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { BookingSection } from "../../../../components/booking-section";
import { hotel, rooms, roomsFor } from "../../../../lib/hotel";
import { pageMetadata, roomBreadcrumbSchema, roomSchema } from "../../../../lib/seo";

type RoomPageProps = { params: Promise<{ slug: string; lang: Lang }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return rooms.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: RoomPageProps) {
  const { slug, lang } = await params;
  const room = roomsFor(lang).find((entry) => entry.slug === slug);
  if (!room) notFound();

  return pageMetadata(lang, `${room.name} ${translate(lang)("в Бишкеке", "in Bishkek", "· Бишкек")} — ${hotel.name}`, room.seoDescription, `/rooms/${room.slug}`,
    { src: room.image, alt: room.imageAlt });
}

export default async function RoomPage({ params }: RoomPageProps) {
  const { slug, lang } = await params;
  const room = roomsFor(lang).find((entry) => entry.slug === slug);
  if (!room) notFound();

  const t = translate(lang);
  const livingRoom = room.slug === "triple" ? "/images/hero.webp" : "/images/hero-livingroom.webp";
  const details = [
    { src: livingRoom, label: t("Гостиная","Living room","Конок бөлмө") },
    { src: "/images/kitchen.webp", label: t("Кухня","Kitchen","Ашкана") },
    { src: "/images/bathroom.webp", label: t("Душевая","Shower","Душ") },
  ];
  const breadcrumb = roomBreadcrumbSchema(lang, room.name, room.slug);
  const structuredRoom = roomSchema(lang, room);

  return (
    <main id="main">
      {breadcrumb && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c"),
        }} />
      )}
      {structuredRoom && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredRoom).replace(/</g, "\\u003c"),
        }} />
      )}
      <article className="wrap room-detail">
        <nav className="breadcrumb" aria-label={t("Хлебные крошки", "Breadcrumbs", "Багыт")}>
          <Link href={localized(lang, "/")} className="text-link">{hotel.name}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{room.name}</span>
        </nav>
        <Link href={localized(lang, "/#rooms")} className="text-link"><ArrowLeft size={17} aria-hidden="true" /> {t("Все номера", "All rooms", "Бардык бөлмөлөр")}</Link>
        <div className="room-detail-grid">
          <div>
            <p className="eyebrow">{hotel.name} · {lang === "en" ? "Bishkek" : hotel.city}</p>
            <h1>{room.name} {t("в Бишкеке", "in Bishkek", "· Бишкек")}</h1>
            <p>{room.description}</p>
            <a href="#booking" className="button">{t("Забронировать", "Book now", "Брондоо")}</a>
          </div>
          <div className="room-image">
            <Image src={room.image} alt={room.imageAlt} fill preload sizes="(max-width: 720px) 100vw, 55vw" />
          </div>
        </div>
        <section className="room-details" aria-labelledby="room-details-title">
          <h2 id="room-details-title">{t("Что внутри", "Inside the room", "Бөлмөнүн ичи")}</h2>
          <div className="rooms-grid">
            {details.map(({ src, label }) => (
              <figure key={label}>
                <div className="room-image">
                  <Image src={src} alt={`${label} · ${room.name}`} fill
                    sizes="(max-width: 640px) 100vw, 33vw" />
                </div>
                <figcaption>{label}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      </article>
      <BookingSection lang={lang} room={room.name} />
    </main>
  );
}
