"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import { translate, type Lang } from "../lib/i18n";
import { photosFor } from "../lib/photos";

const slides = [
  { src: "/images/hero-livingroom.webp", photo: "hero" },
  { src: "/images/triple.webp", photo: "triple" },
  { src: "/images/covered-terrace.webp", photo: "covered-terrace" },
  { src: "/images/kitchen.webp", photo: "kitchen" },
  { src: "/images/facade-day.webp", photo: "facade-day", fit: "contain" },
];

export function HeroCarousel({ lang }: { lang: Lang }) {
  const t = translate(lang);
  const labels = Object.fromEntries(photosFor(lang).flatMap<readonly [string, string]>(group => [...group.photos]));
  const photos = useRef<HTMLDivElement>(null);
  const ready = useRef(new Set<number>());
  const [active, setActive] = useState(0);
  const [pending, setPending] = useState<number | null>(null);
  const [loaded, setLoaded] = useState<number[]>([0]);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || !photos.current) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let timer: number | undefined;

    function updateTimer() {
      window.clearTimeout(timer);
      if (visible && !motion.matches && !document.hidden) {
        timer = window.setTimeout(() => {
          const next = (active + 1) % slides.length;
          setPending(next);
          if (ready.current.has(next)) setActive(next);
          setLoaded((current) => current.includes(next) ? current : [...current, next]);
        }, 3000);
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateTimer();
    }, { threshold: 0.25 });
    observer.observe(photos.current);
    motion.addEventListener("change", updateTimer);
    document.addEventListener("visibilitychange", updateTimer);

    return () => {
      observer.disconnect();
      motion.removeEventListener("change", updateTimer);
      document.removeEventListener("visibilitychange", updateTimer);
      window.clearTimeout(timer);
    };
  }, [paused, active, loaded]);

  function select(next: number) {
    setPaused(true);
    setLoaded((current) => current.includes(next) ? current : [...current, next]);
    setPending(next);
    if (ready.current.has(next)) setActive(next);
  }

  return (
    <>
      <div ref={photos} className="hero-photos">
        {slides.map(({ src, photo, fit }, index) => loaded.includes(index) && (
          <div key={src} className="hero-slide" data-active={active === index} data-fit={fit}
            aria-hidden={active !== index}>
            <Image className="hero-image" src={src} alt={labels[photo]} fill
              sizes={fit === "contain" ? "(max-width: 640px) 260px, 395px" : "100vw"}
              onLoad={() => {
                ready.current.add(index);
                if (pending === index) setActive(index);
              }}
              loading={index === 0 ? undefined : "eager"}
              preload={index === 0} fetchPriority={index === 0 ? undefined : "low"} />
          </div>
        ))}
      </div>
      <div className="hero-pagination" role="group" aria-label={t("Фотографии отеля","Hotel photos","Сүрөттөр")}>
        {slides.map((slide, index) => (
          <button key={slide.src} type="button" onClick={() => select(index)}
            aria-label={`${labels[slide.photo]}. ${t("Показать фото и остановить автопоказ", "Show photo and pause", "Сүрөттү ачып, авто көрсөтүүнү токтотуу")}`}
            aria-pressed={active === index}>
            <span aria-hidden="true" />
          </button>
        ))}
      </div>
    </>
  );
}
