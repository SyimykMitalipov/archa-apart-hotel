import { translate, type Lang } from "./i18n.ts";
const datePattern = /^\d{4}-\d{2}-\d{2}$/;

function validDate(value: string) {
  if (!datePattern.test(value)) return false;
  const date = new Date(value + "T00:00:00Z");
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function bishkekToday(now = new Date()) {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Bishkek" }).format(now);
}

export function makeBookingMessage(
  { arrival, departure, guests, room }: { arrival: string; departure: string; guests: number; room?: string },
  today: string, lang: Lang = "ru",
) {
  const t = translate(lang);
  if (!validDate(arrival) || !validDate(departure) || arrival < today || departure <= arrival) {
    throw new Error(t("Укажите заезд не раньше сегодняшнего дня и выезд после даты заезда.", "Choose today or later for check-in and a later day for check-out.", "Келүү күнүн бүгүндөн баштап, кетүү күнүн андан кийин тандаңыз."));
  }
  if (!Number.isSafeInteger(guests) || guests < 1) {
    throw new Error(t("Укажите количество гостей.", "Enter the guest count.", "Коноктордун санын жазыңыз."));
  }

  const formatDate = (date: string) => date.split("-").reverse().join(".");
  return [
    t("Здравствуйте! Подскажите, пожалуйста, есть ли свободный номер в Archa Apart Hotel?", "Hello! Do you have a room available at Archa Apart Hotel?", "Саламатсызбы! Archa Apart Hotel мейманканасында бош бөлмө барбы?"),
    room ? `${t("Категория", "Room", "Бөлмө")}: ${room}` : "",
    `${t("Заезд", "Check-in", "Келүү")}: ${formatDate(arrival)}`,
    `${t("Выезд", "Check-out", "Кетүү")}: ${formatDate(departure)}`,
    `${t("Гостей", "Guests", "Коноктор")}: ${guests}`,
  ].filter(Boolean).join("\n");
}
