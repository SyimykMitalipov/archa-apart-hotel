import { ArrowUpRight, Quote } from "lucide-react";
import { guestReviews, reviewPlatforms } from "../lib/reviews";

export function GuestReviews() {
  return (
    <section className="wrap guest-reviews" id="reviews" aria-labelledby="reviews-title">
      <div className="reviews-heading">
        <div>
          <p className="reviews-eyebrow">Впечатления гостей</p>
          <h2 id="reviews-title">Тёплые слова.<br />Настоящие впечатления.</h2>
        </div>
        <p>О чистоте, спокойствии и гостеприимстве — словами тех, кто уже побывал в Archa Apart Hotel.</p>
      </div>
      <div className="review-platforms">
        {reviewPlatforms.map((platform) => (
          <a className="review-platform" key={platform.name} href={platform.href} target="_blank" rel="noopener noreferrer"
            aria-label={`Отзывы на ${platform.name}: ${platform.score} из ${platform.scale}. ${platform.count}. Откроется в новой вкладке`}>
            <span className={`review-platform-name review-platform-${platform.className}`}>{platform.name}</span>
            <span className="review-platform-score"><strong>{platform.score}</strong><span>/ {platform.scale}</span></span>
            <span className="review-platform-detail"><strong>{platform.label}</strong><span>{platform.count}</span></span>
            <span className="review-platform-action">Читать отзывы <ArrowUpRight size={18} aria-hidden="true" /></span>
          </a>
        ))}
      </div>
      <div className="guest-review-grid">
        {guestReviews.map((review) => (
          <figure className="guest-review" key={review.author}>
            <Quote size={23} strokeWidth={1.5} aria-hidden="true" />
            <blockquote><p>«{review.quote}»</p></blockquote>
            <figcaption>
              <strong>{review.author}</strong><span>{review.context}</span>
              <a href={review.href} target="_blank" rel="noopener noreferrer"
                aria-label={`Читать отзывы на ${review.source}, включая отзыв ${review.author}. Откроется в новой вкладке`}>
                {review.source} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="reviews-note">Короткие цитаты из отзывов на Booking.com и в 2ГИС. Оценки и количество отзывов проверены 3 декабря 2026 года; актуальные данные — на площадках.</p>
    </section>
  );
}
