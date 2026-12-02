"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { bishkekToday, makeBookingMessage } from "../lib/booking";

export function QuickBooking({ whatsapp }: { whatsapp: string }) {
  const [arrival, setArrival] = useState("");
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const data = new FormData(event.currentTarget);
    try {
      const message = makeBookingMessage({
        arrival: String(data.get("arrival")),
        departure: String(data.get("departure")),
        guests: Number(data.get("guests")),
      }, bishkekToday());
      const destination = new URL(whatsapp);
      destination.searchParams.set("text", message);
      window.location.assign(destination.href);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Проверьте даты поездки.");
    }
  }

  return (
    <form className="quick-booking" onSubmit={submit} aria-label="Запрос свободных дат">
      <label>Заезд
        <input aria-label="Дата заезда" type="date" name="arrival" required value={arrival}
          onChange={(event) => setArrival(event.target.value)}
          onFocus={(event) => { event.currentTarget.min = bishkekToday(); }} />
      </label>
      <label>Выезд
        <input aria-label="Дата выезда" type="date" name="departure" required min={arrival || undefined} />
      </label>
      <label>Гости
        <input aria-label="Количество гостей" type="number" name="guests" min="1" step="1" defaultValue="2" required />
      </label>
      <button className="button" type="submit">Узнать наличие <ArrowUpRight size={19} aria-hidden="true" /></button>
      {error && <p className="quick-error" role="alert">{error}</p>}
    </form>
  );
}
