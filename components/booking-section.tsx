import { translate, type Lang } from "../lib/i18n";
import { hotel } from "../lib/hotel";
import { DeferredBookingForm } from "./deferred-booking-form";

export function BookingSection({ room, lang }: { room?: string; lang: Lang }) {
  const t = translate(lang);
  return (
    <section className="booking-section" id="booking" aria-labelledby="booking-title">
      <div className="wrap booking-inner">
        <div>
          <h2 id="booking-title">{t("Бронирование", "Request a booking", "Брондоо")}</h2>
          <p>{t("Укажите даты и число гостей. В WhatsApp откроется готовое сообщение для администратора.", "Choose dates and guest count. WhatsApp will open with a message for our team to confirm availability and rates.", "Күндөрдү жана коноктордун санын тандаңыз. WhatsApp аркылуу администраторго жөнөтүү үчүн билдирүү даярдалат.")}</p>
          <a href={hotel.whatsapp} className="text-link">{t("Написать без указания дат", "Message without dates", "Күндөрдү көрсөтпөй жазуу")} ↗</a>
        </div>
        <DeferredBookingForm lang={lang} whatsapp={hotel.whatsapp} room={room} />
      </div>
    </section>
  );
}
