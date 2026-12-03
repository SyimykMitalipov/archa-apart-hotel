import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CarFront, Coffee, CookingPot, MapPin, Trees } from "lucide-react";
import { LandingMotion } from "../components/landing-motion";
import { QuickBooking } from "../components/quick-booking";
import { GuestReviews } from "../components/guest-reviews";
import "./landing.css";
import { HeroCarousel } from "../components/hero-carousel";
import { PhotoGallery } from "../components/photo-gallery";
import { BookingSection } from "../components/booking-section";
import { hotel, hotelMaps, rooms } from "../lib/hotel";
import { hotelSchema, pageMetadata } from "../lib/seo";

export const metadata = pageMetadata(
  "Archa Apart Hotel — гостиница с кухней в Бишкеке",
  hotel.description,
  "/",
);

export default function Home() {
  return (
    <main id="main" className="home-page">
      <LandingMotion />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(hotelSchema).replace(/</g, "\\u003c"),
      }} />
      <section className="hero" aria-labelledby="hotel-title">
        <HeroCarousel />
        <div className="hero-content">
          <p className="hero-eyebrow">Archa Apart Hotel · Бишкек</p>
          <h1 id="hotel-title">Бишкек ближе.<br />Отдых спокойнее.</h1>
          <p className="hero-description">Номера с кухней, завтрак<br className="desktop-break" /> и уютный двор.</p>
          <div className="hero-actions">
            <a className="button" href="#rooms">Выбрать номер <ArrowRight size={20} aria-hidden="true" /></a>
            <a className="text-link" href={hotel.whatsapp}>Написать в WhatsApp <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
        <Link href="/rooms/family" className="hero-floating-photo" aria-label="Посмотреть семейный номер">
          <Image src="/images/family.webp" alt="Семейный номер с двуспальной и двухъярусной кроватями"
            fill sizes="(max-width: 640px) 170px, (max-width: 1000px) 36vw, 420px" />
          <span>Для поездки с семьёй <ArrowUpRight size={18} aria-hidden="true" /></span>
        </Link>
      </section>
      <div className="hero-reservation">
        <QuickBooking whatsapp={hotel.whatsapp} />
        <p>Прямой запрос в отель. Даты и стоимость подтвердит администратор.</p>
      </div>
      <div className="wrap info-strip">
        <ul aria-label="Удобства">
          <li><Coffee size={21} aria-hidden="true" /> Завтрак</li>
          <li><CookingPot size={21} aria-hidden="true" /> Своя кухня</li>
          <li><CarFront size={21} aria-hidden="true" /> Парковка</li>
          <li><Trees size={21} aria-hidden="true" /> Детская площадка</li>
        </ul>
      </div>
      <section className="wrap rooms-section" data-reveal id="rooms" aria-labelledby="rooms-title">
        <div className="section-heading">
          <h2 id="rooms-title">Пространство<br />для вашей поездки</h2>
        </div>
        <div className="rooms-grid">
          {rooms.map((room) => (
            <article className="room-card" data-reveal key={room.slug}>
              <Link href={`/rooms/${room.slug}`} className="room-card-link">
                <div className="room-image">
                  <Image src={room.image} alt={room.imageAlt} fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1240px) 33vw, 390px" />
                </div>
                <h3>{room.name}</h3>
                <p>{room.summary}</p>
                <span className="text-link">Посмотреть номер <ArrowRight size={17} aria-hidden="true" /></span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap about-section" id="about" data-reveal aria-labelledby="about-title">
        <div className="section-heading">
          <h2 id="about-title">Отель с кухней для поездки в Бишкек</h2>
          <p>Archa Apart Hotel — апарт-отель на улице Линейной, 107/1.
            Если вы ищете гостиницу в Бишкеке с кухней, здесь можно выбрать апартаменты
            с отдельной спальней, семейный или трёхместный номер.</p>
          <p>В номерах есть кухня и душевая, а на территории — Wi-Fi, частная парковка,
            терраса и детская площадка. Посмотрите фотографии и планировку перед
            бронированием, а стоимость проживания на ваши даты уточните напрямую у отеля.</p>
          <p>Ищете гостиницу в Бишкеке с завтраком? В Archa Apart Hotel есть завтрак —
            состав, время подачи и условия уточните при бронировании.</p>
        </div>
        <Link href="/blog/kak-vybrat-nomer" className="text-link">Как выбрать номер в гостинице →</Link>
      </section>
      <section className="courtyard" data-reveal id="courtyard" aria-labelledby="courtyard-title">
        <div className="wrap courtyard-inner">
          <div className="courtyard-photo">
            <Image src="/images/courtyard.webp" fill
              sizes="(max-width: 720px) 100vw, 55vw"
              alt="Вечерний двор Archa с очагом и детской площадкой" />
          </div>
          <div className="section-heading">
            <h2 id="courtyard-title">Вечер во дворе</h2>
            <p>После городских прогулок — ужин на террасе, настольный теннис и время вместе. Во дворе есть детская площадка.</p>
            <a href="#gallery" className="text-link">Посмотреть двор <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <PhotoGallery />

      <GuestReviews />

      <section className="wrap location" data-reveal id="location" aria-labelledby="location-title">
        <h2 id="location-title">Как добраться</h2>
        <address><MapPin size={20} aria-hidden="true" /> {hotel.city}, {hotel.street}</address>
        <nav className="map-links" aria-label="Открыть отель на карте">
          {hotelMaps.map(({ name, href }) => (
            <a key={name} className="button map-link" href={href}>
              <MapPin size={16} aria-hidden="true" /> {name} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ))}
        </nav>
      </section>

      <section className="wrap rooms-section questions-section" data-reveal aria-labelledby="questions-title">
        <div className="section-heading">
          <h2 id="questions-title">Проживание и бронирование: частые вопросы</h2>
        </div>
        <div className="stay-questions">
          <details>
            <summary>Есть ли завтрак в отеле?</summary>
            <p>Да, в Archa Apart Hotel есть завтрак. Уточните состав, время подачи
              и условия у администратора при бронировании.</p>
          </details>
          <details>
            <summary>Сколько стоит номер в гостинице?</summary>
            <p>Уточните стоимость проживания в Archa Apart Hotel на ваши даты:
              укажите заезд, выезд, категорию номера и число гостей.
              Администратор ответит в WhatsApp и подтвердит наличие мест.
              Отправка запроса ещё не означает подтверждение бронирования.</p>
            <a href="#booking" className="text-link">Запросить цену и свободные даты →</a>
          </details>
          <details>
            <summary>Есть ли в номерах собственная кухня?</summary>
            <p>Да. В апартаментах, семейном и трёхместном номерах есть кухня,
              где можно приготовить еду. Фотографии кухни и душевой есть на странице каждой категории.</p>
            <Link href="/rooms/one-bedroom" className="text-link">Апартаменты с кухней в Бишкеке →</Link>
          </details>
          <details>
            <summary>Подходит ли отель для проживания с детьми?</summary>
            <p>Для семейной поездки есть номер с двуспальной и двухъярусной кроватями,
              кухней и гостиной. Во дворе находится детская площадка.
              При бронировании сообщите число взрослых и возраст детей.</p>
            <Link href="/rooms/family" className="text-link">Семейный номер →</Link>
          </details>
          <details>
            <summary>Есть ли у гостиницы парковка?</summary>
            <p>На территории Archa Apart Hotel есть частная парковка.
              Если приезжаете на машине, уточните у администратора наличие места и въезд.</p>
          </details>
          <details>
            <summary>Как забронировать номер напрямую у отеля?</summary>
            <p>Заполните форму на сайте: она подготовит сообщение в WhatsApp.
              Также можно позвонить по номеру {hotel.phone}.
              Даты, стоимость и условия проживания подтвердит администратор.</p>
            <a href={`tel:${hotel.phone.replace(/\s/g, "")}`} className="text-link">Позвонить в отель →</a>
          </details>
          <details>
            <summary>Где найти отель на карте Бишкека?</summary>
            <p>Адрес гостиницы: {hotel.city}, {hotel.street}.
              В разделе «Как добраться» есть ссылки на 2ГИС, Google Maps и Яндекс Карты.</p>
            <a href="#location" className="text-link">Показать отель на карте →</a>
          </details>
        </div>
      </section>

      <BookingSection />
    </main>
  );
}
