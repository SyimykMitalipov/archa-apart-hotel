import { address, localized, translate, type PageProps } from "../../../lib/i18n";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BedDouble, Images, MapPin, MessageCircle, Phone } from "lucide-react";
import { hotel, hotelMaps } from "../../../lib/hotel";
import { indexable, pageMetadata } from "../../../lib/seo";
import styles from "./links.module.css";

export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params;
  const t = translate(lang);
  return {
  ...pageMetadata(lang,
    t("Archa Apart Hotel — бронирование и ссылки","Archa Apart Hotel — booking and links","Archa Apart Hotel — брондоо жана шилтемелер"),
    t("Бронирование в WhatsApp, фотографии номеров и маршрут до Archa Apart Hotel в Бишкеке.", "Booking, photos and directions to Archa Apart Hotel.", "Брондоо, сүрөттөр жана жол картасы."),
    "/links",
  ),
  robots: { index: false, follow: indexable },
};

}
export default async function HotelLinksPage({ params }: PageProps) {
  const { lang } = await params;
  const t = translate(lang);

  return (
    <main id="main" className={styles.page} data-hotel-links>
      <div className={styles.card}>
        <div className={styles.cover}>
          <Image src="/images/covered-terrace.webp" alt={t("Терраса Archa Apart Hotel", "Archa Apart Hotel terrace", "Archa Apart Hotel террасасы")}
            fill sizes="(max-width: 560px) 100vw, 480px" preload />
        </div>
        <div className={styles.content}>
          <Image src="/images/brand.webp" alt="" width={168} height={49} />
          <h1>{hotel.name}</h1>
          <p>{t("Апарт-отель в Бишкеке", "Apart hotel in Bishkek", "Бишкектеги апарт-отель")}</p>
          <nav className={styles.actions} aria-label={t("Ссылки отеля", "Hotel links", "Шилтемелер")}>
            <a className="button" href={hotel.whatsapp}>
              <MessageCircle size={20} aria-hidden="true" />{t("Забронировать в WhatsApp", "Book via WhatsApp", "WhatsApp аркылуу брондоо")} <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a className={styles.link} href={`tel:${hotel.phone.replace(/\s/g, "")}`}>
              <Phone size={20} aria-hidden="true" /> {t("Позвонить", "Call us", "Чалуу")} <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <Link className={styles.link} href={localized(lang, "/#rooms")}>
              <BedDouble size={20} aria-hidden="true" /> {t("Номера и апартаменты", "Rooms and apartments", "Бөлмөлөр жана батирлер")} <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link className={styles.link} href={localized(lang, "/#gallery")}>
              <Images size={20} aria-hidden="true" /> {t("Фотографии отеля", "Hotel photos", "Сүрөттөр")} <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </nav>
          <section className={styles.location} aria-labelledby="links-location">
            <h2 id="links-location">{t("Как добраться", "Getting here", "Жол картасы")}</h2>
            <p><MapPin size={17} aria-hidden="true" /> {address(lang)}</p>
            <div className={styles.maps}>
              {hotelMaps.map(({ name, href }) => (
                <a key={name} href={href}>{lang === "en" ? (name === "2ГИС" ? "2GIS" : name === "Яндекс Карты" ? "Yandex Maps" : name) : name} <ArrowUpRight size={14} aria-hidden="true" /></a>
              ))}
            </div>
          </section>
          <Link className="text-link" href={localized(lang, "/")}>{t("На сайт отеля", "Hotel website", "Мейманкананын сайты")} <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
    </main>
  );
}
