import { test } from "node:test";
import assert from "node:assert/strict";
import { localized, locales } from "../lib/i18n.ts";
import { makeBookingMessage } from "../lib/booking.ts";

test("internal routes and anchors keep their locale, map URLs stay external", () => {
  for (const lang of locales) {
    assert.equal(localized(lang, "/"), "/" + lang);
    assert.equal(localized(lang, "/#rooms"), "/" + lang + "#rooms");
    assert.equal(localized(lang, "/rooms/family"), "/" + lang + "/rooms/family");
    assert.equal(localized(lang, "https://2gis.kg"), "https://2gis.kg");
  }
});

test("WhatsApp enquiries use the language of the page", () => {
  const trip = { arrival: "2026-12-21", departure: "2026-12-23", guests: 3 };
  assert.match(makeBookingMessage(trip, trip.arrival, "en"), /Check-in: 21.12.2026\nCheck-out: 23.12.2026\nGuests: 3/);
  assert.match(makeBookingMessage(trip, trip.arrival, "ky"), /Келүү: 21.12.2026\nКетүү: 23.12.2026\nКоноктор: 3/);
  assert.throws(() => makeBookingMessage({ ...trip, guests: 0 }, trip.arrival, "ky"), /Коноктордун/);
});
