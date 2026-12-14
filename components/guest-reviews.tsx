import { translate, type Lang } from "../lib/i18n";
import { ArrowUpRight, Quote } from "lucide-react";
import { guestReviews, reviewPlatforms } from "../lib/reviews";

export function GuestReviews({ lang }: { lang: Lang }) {
  const t = translate(lang);
  const excerpts = [
    ["We loved it, the staff were helpful! Peace and quiet!", "Бизге жакты, кызматкерлер жардамга даяр! Тынч жана бейпил!", "United Kingdom", "Улуу Британия"],
    ["Wonderful, cosy hotel. Clean and tidy", "Сонун, жайлуу мейманкана. Таза, тыкан", "23 October 2026", "2026-жылдын 23-октябры"],
    ["Convenient location near the border. Cleanliness. Design. Friendly staff. High-quality, snow-white bedding.", "Жайгашкан жери ыңгайлуу. Чек арага жакын. Тазалык. Дизайн. Кызматкерлер жылуу мамиле кылат. Төшөнчүлөр сапаттуу, аппак.", "Kazakhstan", "Казакстан"],
    ["A very cosy and quiet place to relax.", "Эс алуу үчүн абдан жайлуу жана тынч жер.", "11 October 2026", "2026-жылдын 11-октябры"],
  ];
  return (
    <section className="wrap guest-reviews" id="reviews" aria-labelledby="reviews-title">
      <div className="reviews-heading">
        <div>
          <p className="reviews-eyebrow">{t("Впечатления гостей","Guest reviews","Коноктордун пикирлери")}</p>
          <h2 id="reviews-title">{t("Тёплые слова. Настоящие впечатления.", "In our guests’ words", "Коноктор эмне дейт?")}</h2>
        </div>
        <p>{t("О чистоте, спокойствии и гостеприимстве — словами тех, кто уже побывал в Archa Apart Hotel.", "Guests share what stood out about their stay at Archa Apart Hotel.", "Archa Apart Hotel мейманканасында эс алгандардын пикирлери.")}</p>
      </div>
      <div className="review-platforms">
        {reviewPlatforms.map((platform, i) => (
          <a className="review-platform" key={platform.className === "2gis" ? "2GIS" : platform.name} href={platform.href} target="_blank" rel="noopener noreferrer">
            <span className={`review-platform-name review-platform-${platform.className}`}>{platform.className === "2gis" ? "2GIS" : platform.name}</span>
            <span className="review-platform-score"><strong>{lang === "en" ? platform.score.replace(",", ".") : platform.score}</strong><span>/ {platform.scale}</span></span>
            <span className="review-platform-detail"><strong>{t(platform.label, i ? "Guest rating" : "Exceptional", i ? "Коноктордун баасы" : "Эң мыкты")}</strong><span>{t(platform.count, i ? "43 ratings · 36 reviews" : "12 reviews", i ? "43 баа · 36 пикир" : "12 пикир")}</span></span>
            <span className="review-platform-action">{t("Читать отзывы", "Read reviews", "Пикирлерди окуу")} <ArrowUpRight size={18} aria-hidden="true" /></span>
          </a>
        ))}
      </div>
      <div className="guest-review-grid">
        {guestReviews.map((review, i) => (
          <figure className="guest-review" key={review.author}>
            <Quote size={23} strokeWidth={1.5} aria-hidden="true" />
            <blockquote><p>«{t(review.quote, excerpts[i][0], excerpts[i][1])}»</p></blockquote>
            <figcaption>
              <strong>{review.author}</strong><span>{t(review.context, excerpts[i][2], excerpts[i][3])}</span>
              <a href={review.href} target="_blank" rel="noopener noreferrer">
                {review.source === "2ГИС" ? "2GIS" : review.source} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="reviews-note">{t("Цитаты из Booking.com и 2ГИС. Оценки проверены 3 декабря 2026 года. Актуальные данные — на площадках.", "Translated excerpts from Booking.com and 2GIS. Ratings checked on 3 December 2026. See each platform for updates.", "Booking.com жана 2GIS пикирлеринен которулган үзүндүлөр. Баалар 2026-жылдын 3-декабрында текшерилген. Акыркы маалыматты сайттардан көрүңүз.")}</p>
    </section>
  );
}
