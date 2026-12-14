"use client";

import { parseDate, type CalendarDate } from "@internationalized/date";
import { Button, Label, ListBox, NumberField, Select } from "@heroui/react";
import { I18nProvider } from "react-aria-components";
import { roomsFor } from "../lib/hotel";
import { translate, type Lang } from "../lib/i18n";
import { BookingDatePicker } from "./booking-date-picker";
import { useState, type FormEvent } from "react";
import { bishkekToday, makeBookingMessage } from "../lib/booking";

export type BookingProps = { lang: Lang; whatsapp: string; room?: string; compact?: boolean };

export function BookingForm({ whatsapp, room, compact, lang }: BookingProps) {
  const t = translate(lang);
  const [arrival, setArrival] = useState<CalendarDate | null>(null);
  const [departure, setDeparture] = useState<CalendarDate | null>(null);
  const [guests, setGuests] = useState(2);
  const [category, setCategory] = useState("any");
  const [error, setError] = useState("");
  const rooms = roomsFor(lang);
  const today = parseDate(bishkekToday());
  const nights = arrival && departure ? departure.compare(arrival) : 0;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      const message = makeBookingMessage({
        arrival: arrival?.toString() ?? "",
        departure: departure?.toString() ?? "",
        guests,
        room: room ?? rooms.find(({ slug }) => slug === category)?.name,
      }, bishkekToday(), lang);
      const destination = new URL(whatsapp);
      destination.searchParams.set("text", message);
      window.location.assign(destination.href);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t("Проверьте даты", "Check your dates", "Күндөрдү текшериңиз"));
    }
  }

  return (
    <I18nProvider locale={{ru: "ru-RU", en: "en-GB", ky: "ky-KG"}[lang]}>
      <form onSubmit={submit} noValidate className={compact ? "booking-form compact" : "booking-form"}
        aria-label={t("Запрос свободных дат", "Availability enquiry", "Бош орундарды суроо")}>
        <BookingDatePicker label={t("Заезд", "Check-in", "Келүү")} minValue={today} value={arrival}
          onChange={date => {
            setArrival(date);
            if (date && departure && date.compare(departure) >= 0) setDeparture(null);
            setError("");
          }} />
        <BookingDatePicker label={t("Выезд", "Check-out", "Кетүү")} value={departure}
          onChange={date => { setDeparture(date); setError(""); }}
          minValue={(arrival && arrival.compare(today) > 0 ? arrival : today).add({ days: 1 })} />
        <NumberField className="booking-field" minValue={1} step={1} value={guests}
          onChange={value => { setGuests(value); setError(""); }} isRequired>
          <Label>{t("Гости", "Guests", "Коноктор")}</Label>
          <NumberField.Group>
            <NumberField.DecrementButton />
            <NumberField.Input />
            <NumberField.IncrementButton />
          </NumberField.Group>
        </NumberField>
        {!compact && !room && (
          <Select className="booking-field booking-category" value={category} onChange={key => setCategory(String(key))}>
            <Label>{t("Категория номера", "Room type", "Бөлмөнүн түрү")}</Label>
            <Select.Trigger><Select.Value /><Select.Indicator /></Select.Trigger>
            <Select.Popover>
              <ListBox>
                <ListBox.Item id="any">{t("Любая категория", "Any room", "Каалаган бөлмө")}</ListBox.Item>
                {rooms.map(({ slug, name }) => <ListBox.Item key={slug} id={slug}>{name}</ListBox.Item>)}
              </ListBox>
            </Select.Popover>
          </Select>
        )}
        <Button type="submit" className="booking-submit">
          {compact ? t("Узнать наличие", "Check availability", "Бош орундар") : t("Отправить запрос", "Enquire on WhatsApp", "Сурам жөнөтүү")}
        </Button>
        {nights > 0 && <output>{t("Ночей", "Nights", "Түндөрдүн саны")} · {nights}</output>}
        {error && <p className="form-error" role="alert">{error}</p>}
      </form>
    </I18nProvider>
  );
}
