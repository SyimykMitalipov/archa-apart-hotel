"use client";

import { translate, type Lang } from "../lib/i18n";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useRef, useState } from "react";
import { photosFor } from "../lib/photos";



export function PhotoGallery({ lang }: { lang: Lang }) {
  const t = translate(lang);
  const photoGroups = photosFor(lang);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [group, setGroup] = useState<string | null>(null);
  const [current, setCurrent] = useState(0);
  const visibleGroups = photoGroups.filter(({ name }) => !group || name === group);
  const visiblePhotos = visibleGroups.flatMap(({ photos }) => [...photos]);
  const [id, alt] = visiblePhotos[current] ?? photoGroups[0].photos[0];

  function move(step: number) {
    setCurrent((index) => (index + step + visiblePhotos.length) % visiblePhotos.length);
  }

  return (
    <section id="gallery" className="wrap gallery" aria-labelledby="gallery-title">
      <div className="section-heading">
        <h2 id="gallery-title">{t("Фотогалерея", "Photo gallery", "Сүрөттөр")}</h2>
        <p>{t("Номера, двор и фасад Archa Apart Hotel", "Rooms, courtyard and exterior of Archa Apart Hotel", "Archa Apart Hotel бөлмөлөрү, короосу жана сырткы көрүнүшү")}</p>
      </div>
      <div className="gallery-filters" role="group" aria-label={t("Разделы фотогалереи", "Gallery categories", "Бөлүмдөр")}>
        <button type="button" aria-pressed={group === null} onClick={() => setGroup(null)}>{t("Все фото", "All photos", "Бардык сүрөттөр")}</button>
        {photoGroups.map(({ name }) => (
          <button type="button" key={name} aria-pressed={group === name}
            onClick={() => setGroup(name)}>{name}</button>
        ))}
      </div>
      <div className="gallery-grid">
        {visiblePhotos.map(([photoId, description], index) => (
          <button type="button" className="gallery-photo" key={photoId}
            aria-label={`${t("Открыть фото","Open photo","Сүрөттү ачуу")}: ${description}`}
            onClick={(event) => {
              opener.current = event.currentTarget;
              setCurrent(index);
              setOpen(true);
              dialog.current?.showModal();
            }}>
            <Image src={`/images/${photoId}.webp`} alt={description} fill
              sizes="(max-width: 640px) 45vw, (max-width: 1000px) 30vw, 310px" />
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="gallery-dialog" aria-label={t("Просмотр фотографии", "Photo viewer", "Сүрөттү көрүү")}
        onClose={() => { setOpen(false); opener.current?.focus(); }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}>
        <div className="gallery-viewer">
          <button type="button" className="gallery-close" aria-label={t("Закрыть просмотр", "Close", "Жабуу")}
            onClick={() => dialog.current?.close()} autoFocus><X /></button>
          <div className="gallery-full-photo">
            {open && <Image src={`/images/${id}.webp`} alt={alt} fill sizes="(max-width: 960px) 95vw, 960px" />}
          </div>
          <div className="gallery-controls">
            <button type="button" onClick={() => move(-1)} aria-label={t("Предыдущее фото", "Previous photo", "Мурунку сүрөт")}><ChevronLeft /></button>
            <p aria-live="polite">{alt} · {current + 1} / {visiblePhotos.length}</p>
            <button type="button" onClick={() => move(1)} aria-label={t("Следующее фото", "Next photo", "Кийинки сүрөт")}><ChevronRight /></button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
