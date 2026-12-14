import { Question, StayQuestions } from "../../components/stay-questions";
import { CopyAddress } from "../../components/navigation";
import { address, localized, translate, type PageProps } from "../../lib/i18n";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CarFront, Coffee, CookingPot, MapPin, Trees } from "lucide-react";
import { LandingMotion } from "../../components/landing-motion";
import { DeferredBookingForm } from "../../components/deferred-booking-form";
import { GuestReviews } from "../../components/guest-reviews";
import "../landing.css";
import { HeroCarousel } from "../../components/hero-carousel";
import { PhotoGallery } from "../../components/photo-gallery";
import { BookingSection } from "../../components/booking-section";
import { hotel, hotelMaps, roomsFor, hotelDescription } from "../../lib/hotel";
import { hotelSchema, pageMetadata } from "../../lib/seo";

export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params;
  return pageMetadata(lang, translate(lang)("Archa Apart Hotel — гостиница с кухней в Бишкеке",
    "Archa Apart Hotel — Rooms with kitchens in Bishkek", "Archa Apart Hotel — Бишкектеги ашканасы бар мейманкана"),
    hotelDescription(lang), "/");
}

export default async function Home({ params }: PageProps) {
  const { lang } = await params;
  const t = translate(lang);
  const rooms = roomsFor(lang);
  return (
    <main id="main" className="home-page">
      <LandingMotion />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(hotelSchema(lang)).replace(/</g, "\\u003c"),
      }} />
      <section className="hero" aria-labelledby="hotel-title">
        <HeroCarousel lang={lang} />
        <div className="hero-content">
          <p className="hero-eyebrow">{t("Archa Apart Hotel · Бишкек", "Archa Apart Hotel · Bishkek", "Archa Apart Hotel · Бишкек")}</p>
          <h1 id="hotel-title">{t("Бишкек ближе.", "Bishkek at your", "Бишкекте")}<br />{t("Отдых спокойнее.", "own pace.", "жайлуу эс алуу.")}</h1>
          <p className="hero-description">{t("Номера с кухней, завтрак", "Rooms with kitchens, breakfast", "Ашканасы бар бөлмөлөр, эртең мененки тамак")}<br className="desktop-break" /> {t("и уютный двор.", "and a quiet courtyard.", "жана жайлуу короо.")}</p>
          <div className="hero-actions">
            <a className="button" href="#rooms">{t("Выбрать номер", "Explore rooms", "Бөлмө тандоо")} <ArrowRight size={20} aria-hidden="true" /></a>
            <a className="text-link" href={hotel.whatsapp}>{t("Написать в WhatsApp", "Chat on WhatsApp", "WhatsApp аркылуу жазуу")} <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
        <Link href={localized(lang, "/rooms/family")} className="hero-floating-photo" aria-label={t("Посмотреть семейный номер", "View the family room", "Үй-бүлөлүк бөлмөнү көрүү")}>
          <Image src="/images/family.webp" alt={t("Семейный номер с двуспальной и двухъярусной кроватями", "Family room with a double bed and bunk beds", "Эки кишилик жана эки кабаттуу керебеттери бар бөлмө")}
            fill sizes="(max-width: 640px) 170px, (max-width: 1000px) 36vw, 420px" />
          <span>{t("Для поездки с семьёй", "For a family stay", "Үй-бүлө менен эс алуу")} <ArrowUpRight size={18} aria-hidden="true" /></span>
        </Link>
      </section>
      <div className="hero-reservation">
        <DeferredBookingForm compact lang={lang} whatsapp={hotel.whatsapp} />
        <p>{t("Прямой запрос в отель. Даты и стоимость подтвердит администратор.", "Enquire directly. Our team will confirm availability and rates.", "Бош орундарды жана бааны администратор тактап берет.")}</p>
      </div>
      <div className="wrap info-strip">
        <ul aria-label={t("Удобства", "Amenities", "Шарттар")}>
          <li><Coffee size={21} aria-hidden="true" /> {t("Завтрак", "Breakfast", "Эртең мененки тамак")}</li>
          <li><CookingPot size={21} aria-hidden="true" /> {t("Своя кухня", "Private kitchen", "Жеке ашкана")}</li>
          <li><CarFront size={21} aria-hidden="true" /> {t("Парковка", "Parking", "Унаа токтотуучу жай")}</li>
          <li><Trees size={21} aria-hidden="true" /> {t("Детская площадка", "Playground", "Балдар аянтчасы")}</li>
        </ul>
      </div>
      <section className="wrap rooms-section" data-reveal id="rooms" aria-labelledby="rooms-title">
        <div className="section-heading">
          <h2 id="rooms-title">{t("Пространство", "Find a room", "Сизге ылайыктуу")}<br />{t("для вашей поездки", "for your stay", "бөлмөнү тандаңыз")}</h2>
        </div>
        <div className="rooms-grid">
          {rooms.map((room) => (
            <article className="room-card" data-reveal key={room.slug}>
              <Link href={`/${lang}/rooms/${room.slug}`} className="room-card-link">
                <div className="room-image">
                  <Image src={room.image} alt={room.imageAlt} fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1240px) 33vw, 390px" />
                </div>
                <h3>{room.name}</h3>
                <p>{room.summary}</p>
                <span className="text-link">{t("Посмотреть номер", "View room", "Бөлмөнү көрүү")} <ArrowRight size={17} aria-hidden="true" /></span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap about-section" id="about" data-reveal aria-labelledby="about-title">
        <div className="section-heading">
          <h2 id="about-title">{t("Отель с кухней для поездки в Бишкек", "A kitchen of your own in Bishkek", "Бишкекте өз ашканаңыз менен эс алыңыз")}</h2>
          <p>{t("Archa Apart Hotel — апарт-отель на улице Линейной, 107/1. Если вы ищете гостиницу в Бишкеке с кухней, здесь можно выбрать апартаменты с отдельной спальней, семейный или трёхместный номер.", "Archa Apart Hotel is at 107/1 Lineynaya Street. Choose a one-bedroom apartment, a family room or a triple room.", "Archa Apart Hotel Линейная көчөсү, 107/1 дарегинде жайгашкан. Бир уктоочу бөлмөлүү батирди, үй-бүлөлүк же үч кишилик бөлмөнү тандаңыз.")}</p>
          <p>{t("В номерах есть кухня и душевая, а на территории — Wi-Fi, частная парковка, терраса и детская площадка. Посмотрите фотографии и планировку перед бронированием, а стоимость проживания на ваши даты уточните напрямую у отеля.", "Every room has a kitchen and a shower. There’s Wi-Fi, private parking, a terrace and a playground. Browse the photos and ask us for a quote for your dates.", "Ар бир бөлмөдө ашкана жана душ бар. Wi-Fi, жеке унаа токтотуучу жай, терраса жана оюн аянтчасы бар. Сүрөттөрдү көрүп, баасын бизден тактаңыз.")}</p>
          <p>{t("Ищете гостиницу в Бишкеке с завтраком? В Archa Apart Hotel есть завтрак — состав, время подачи и условия уточните при бронировании.", "Breakfast is available. Ask about the menu, serving times and price when booking.", "Эртең мененки тамак бар. Брондоодо менюну, убакытты жана бааны тактаңыз.")}</p>
        </div>
        <Link href={localized(lang, "/blog/kak-vybrat-nomer")} className="text-link">{t("Как выбрать номер в гостинице →", "How to choose your room →", "Бөлмөнү кантип тандоо керек → ")}</Link>
      </section>
      <section className="courtyard" data-reveal id="courtyard" aria-labelledby="courtyard-title">
        <div className="wrap courtyard-inner">
          <div className="courtyard-photo">
            <Image src="/images/courtyard.webp" fill
              sizes="(max-width: 720px) 100vw, 55vw"
              alt={t("Вечерний двор Archa с очагом и детской площадкой", "Courtyard with a fire pit and playground in the evening", "Кечки короо, от жагуучу жай жана оюн аянтчасы")} />
          </div>
          <div className="section-heading">
            <h2 id="courtyard-title">{t("Вечер во дворе", "Evenings in the courtyard", "Короодогу кечтер")}</h2>
            <p>{t("После городских прогулок — ужин на террасе, настольный теннис и время вместе. Во дворе есть детская площадка.", "After a day in the city, share dinner on the terrace or play table tennis. There’s a playground for the kids.", "Шаарды кыдыргандан кийин террасада чогуу тамактанып, стол теннисин ойноңуз. Балдар үчүн оюн аянтчасы бар.")}</p>
            <a href="#gallery" className="text-link">{t("Посмотреть двор", "See the courtyard", "Короону көрүү")} <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <PhotoGallery lang={lang} />

      <GuestReviews lang={lang} />

      <section className="wrap location" data-reveal id="location" aria-labelledby="location-title">
        <h2 id="location-title">{t("Как добраться", "Getting here", "Жол картасы")}</h2>
        <address><MapPin size={20} aria-hidden="true" /> {address(lang)}</address>
        <CopyAddress lang={lang} />
        <nav className="map-links" aria-label={t("Открыть отель на карте", "Open hotel on map", "Картадан ачуу")}>
          {hotelMaps.map(({ name, href }) => (
            <a key={name} className="button map-link" href={href}>
              <MapPin size={16} aria-hidden="true" /> {lang === "en" ? (name === "2ГИС" ? "2GIS" : name === "Яндекс Карты" ? "Yandex Maps" : name) : name} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ))}
        </nav>
      </section>

      <section id="faq" className="wrap rooms-section questions-section" data-reveal aria-labelledby="questions-title">
        <div className="section-heading">
          <h2 id="questions-title">{t("Проживание и бронирование: частые вопросы", "Questions about your stay", "Көп берилүүчү суроолор")}</h2>
          <a className="text-link question-contact" href={hotel.whatsapp}>
            {t("Задать вопрос в WhatsApp", "Ask us on WhatsApp", "WhatsApp аркылуу суроо берүү")}
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <StayQuestions>
          <Question title={t("Есть ли завтрак в отеле?", "Is breakfast available?", "Эртең мененки тамак барбы?")}>
            <p>{t("Да, в Archa Apart Hotel есть завтрак. Уточните состав, время подачи и условия у администратора при бронировании.", "Yes. Ask our team about the menu, serving times and terms when booking.", "Ооба. Брондоодо менюну, убакытты жана шарттарды администратордон сураңыз.")}</p>
          </Question>
          <Question title={t("Сколько стоит номер в гостинице?", "How much is a room?", "Бөлмөнүн баасы канча?")}>
            <p>{t("Уточните стоимость проживания в Archa Apart Hotel на ваши даты: укажите заезд, выезд, категорию номера и число гостей. Администратор ответит в WhatsApp и подтвердит наличие мест. Отправка запроса ещё не означает подтверждение бронирования.", "Send your dates, preferred room and guest count. We’ll reply on WhatsApp with availability and rates. An enquiry does not confirm a booking.", "Келүү жана кетүү күндөрүн, бөлмөнү жана коноктордун санын жазыңыз. Баасын жана бош орундарды WhatsApp аркылуу билдиребиз. Бронду администратор ырастайт.")}</p>
            <a href="#booking" className="text-link">{t("Запросить цену и свободные даты →", "Ask for rates and availability →", "Бош орундарды жана бааны суроо →")}</a>
          </Question>
          <Question title={t("Есть ли в номерах собственная кухня?", "Does each room have a kitchen?", "Ар бир бөлмөдө ашкана барбы?")}>
            <p>{t("Да. В апартаментах, семейном и трёхместном номерах есть кухня, где можно приготовить еду. Фотографии кухни и душевой есть на странице каждой категории.", "Yes. You can cook in all three room types. See kitchen and shower photos on each room page.", "Ооба. Үч түрүндө тең тамак жасай аласыз. Ар бир бөлмөнүн барагында ашкананын жана душтун сүрөттөрү бар.")}</p>
            <Link href={localized(lang, "/rooms/one-bedroom")} className="text-link">{t("Апартаменты с кухней в Бишкеке →", "Apartments with kitchens in Bishkek →", "Бишкектеги ашканасы бар батирлер →")}</Link>
          </Question>
          <Question title={t("Подходит ли отель для проживания с детьми?", "Can we stay with children?", "Балдар менен келсе болобу?")}>
            <p>{t("Для семейной поездки есть номер с двуспальной и двухъярусной кроватями, кухней и гостиной. Во дворе находится детская площадка. При бронировании сообщите число взрослых и возраст детей.", "The family room has a double bed, bunk beds, a kitchen and a living room. There’s a playground outside. Please tell us the number of adults and children’s ages.", "Үй-бүлөлүк бөлмөдө эки кишилик жана эки кабаттуу керебеттер, ашкана жана конок бөлмө бар. Короодо оюн аянтчасы бар. Чоңдордун санын жана балдардын жашын жазыңыз.")}</p>
            <Link href={localized(lang, "/rooms/family")} className="text-link">{t("Семейный номер →", "Family room →", "Үй-бүлөлүк бөлмө →")}</Link>
          </Question>
          <Question title={t("Есть ли у гостиницы парковка?", "Is parking available?", "Унаа токтотуучу жай барбы?")}>
            <p>{t("На территории Archa Apart Hotel есть частная парковка. Если приезжаете на машине, уточните у администратора наличие места и въезд.", "We have private parking. Ask about spaces and the entrance before you drive here.", "Жеке унаа токтотуучу жай бар. Келерден мурун бош орунду жана кире беришти тактаңыз.")}</p>
          </Question>
          <Question title={t("Как забронировать номер напрямую у отеля?", "How do I book directly?", "Кантип түз брондойм?")}>
            <p>{t("Заполните форму на сайте: она подготовит сообщение в WhatsApp. Также можно позвонить по номеру", "Fill in the form to prepare a WhatsApp message or call", "WhatsApp билдирүүсүн даярдоо үчүн форманы толтуруңуз же чалыңыз")} {hotel.phone}.
              {t("Даты, стоимость и условия проживания подтвердит администратор.", "Our team will confirm dates, rates and terms.", "Күндөрдү, бааны жана шарттарды администратор ырастайт.")}</p>
            <a href={`tel:${hotel.phone.replace(/\s/g, "")}`} className="text-link">{t("Позвонить в отель →", "Call the hotel →", "Чалуу →")}</a>
          </Question>
          <Question title={t("Где найти отель на карте Бишкека?", "Where is the hotel?", "Мейманкана кайда жайгашкан?")}>
            <p>{t("Адрес гостиницы:", "Address", "Дарек")} {address(lang)}.
              {t("В разделе «Как добраться» есть ссылки на 2ГИС, Google Maps и Яндекс Карты.", "Open the directions section for 2GIS, Google Maps and Yandex Maps.", "Жол картасы бөлүмүнөн 2GIS, Google Maps жана Яндекс Карталарды ачыңыз.")}</p>
            <a href="#location" className="text-link">{t("Показать отель на карте →", "Show on map →", "Картадан көрүү →")}</a>
          </Question>
        </StayQuestions>
      </section>

      <BookingSection lang={lang} />
    </main>
  );
}
