import { hotel } from "./hotel";

// Manually verified on the public property pages, 2026-12-03.
// Keep ratings separate: Booking uses /10; 2GIS uses /5 and distinguishes ratings from reviews.
export const reviewPlatforms = [
  { name: "Booking.com", score: "9,8", scale: "10", label: "Великолепно", count: "12 отзывов",
    href: `${hotel.booking}#blockdisplay4`, className: "booking" },
  { name: "2ГИС", score: "5,0", scale: "5", label: "Оценка гостей", count: "43 оценки · 36 отзывов",
    href: `${hotel.map}/tab/reviews`, className: "2gis" },
] as const;

export const guestReviews = [
  { author: "Торогазиева", source: "Booking.com", context: "Великобритания",
    quote: "Нам понравилось, отзывчивый персонал! Тихо и спокойно!", href: reviewPlatforms[0].href },
  { author: "Elena Pelykh", source: "2ГИС", context: "23 октября 2026",
    quote: "Замечательный, уютный отель. Чисто, опрятно", href: reviewPlatforms[1].href },
  { author: "Saule", source: "Booking.com", context: "Казахстан",
    quote: "Удобное месторасположение. Недалеко от границы. Чистота. Дизайн. Персонал дружелюбный. Постельное качественное и белоснежное.",
    href: reviewPlatforms[0].href },
  { author: "Vasilya Ibragimova", source: "2ГИС", context: "11 октября 2026",
    quote: "Очень уютное и тихое место для отдыха.", href: reviewPlatforms[1].href },
] as const;
