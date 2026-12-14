"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Copy, Globe2, Menu, Phone, X } from "lucide-react";
import { address, languages, locales, translate, type Lang } from "../lib/i18n";
import { hotel } from "../lib/hotel";

export function Navigation({ lang }: { lang: Lang }) {
  const t = translate(lang);
  const path = usePathname();
  const [panel, setPanel] = useState<"language" | "menu" | null>(null);
  const controls = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!panel) return;
    function outside(event: Event) {
      if (!controls.current?.contains(event.target as Node)) setPanel(null);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setPanel(null);
        trigger.current?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [panel]);

  const links = [
    ["#rooms", t("Номера", "Rooms", "Бөлмөлөр")],
    ["#about", t("Об отеле", "About", "Биз жөнүндө")],
    ["#reviews", t("Отзывы", "Reviews", "Пикирлер")],
    ["#gallery", t("Фото", "Photos", "Сүрөттөр")],
    ["#location", t("Контакты", "Contact", "Байланыш")],
    ["/blog", t("Блог", "Blog", "Блог")],
  ].map(([href, label]) => <Link key={href} href={`/${lang}${href}`} onClick={() => setPanel(null)}>{label}</Link>);
  const booking = t("Забронировать", "Book now", "Брондоо");
  const menu = t("Меню", "Menu", "Меню");
  return <>
    <nav aria-label={menu}>{links.filter((_, i) => i !== 1)}</nav>
    <div className="nav-tools" ref={controls}>
      <Link className="button header-cta" href={path.includes("/rooms/") ? "#booking" : `/${lang}#booking`} onClick={() => setPanel(null)}>
        {booking}
      </Link>
      <button className="nav-toggle" aria-expanded={panel === "language"}
        aria-label={t("Выбрать язык", "Choose language", "Тил тандоо") + ", " + languages[lang]}
        onClick={e => { trigger.current = e.currentTarget; setPanel(panel === "language" ? null : "language"); }}>
        <Globe2 size={17} />{lang.toUpperCase()}<ChevronDown size={14} />
      </button>
      {panel === "language" && <div className="nav-panel">
        {locales.map(code => <a key={code} lang={code} hrefLang={code} aria-current={code === lang ? "page" : undefined}
          href={path.replace(/^\/(ru|en|ky)(?=\/|$)/, "/" + code)}
          onClick={event => {
            event.currentTarget.href = event.currentTarget.pathname + location.search + location.hash;
            setPanel(null);
          }}>{languages[code]} {code === lang && <Check size={17} />}</a>)}
      </div>}
      <button className="nav-toggle burger" aria-expanded={panel === "menu"} aria-label={menu}
        onClick={e => { trigger.current = e.currentTarget; setPanel(panel === "menu" ? null : "menu"); }}>
        {panel === "menu" ? <X /> : <Menu />}
      </button>
      {panel === "menu" && <div className="nav-panel mobile-links">
        {links}
        <Link href={path.includes("/rooms/") ? "#booking" : `/${lang}#booking`} onClick={() => setPanel(null)}>{booking}</Link>
        <a href={`tel:${hotel.phone.replace(/\s/g, "")}`}><Phone size={16} />{hotel.phone}</a>
      </div>}
    </div>
  </>;
}

export function CopyAddress({ lang }: { lang: Lang }) {
  const t = translate(lang);
  const [status, setStatus] = useState("");
  return <button className="copy-address" aria-live="polite" onClick={async () => {
    try {
      await navigator.clipboard.writeText(address(lang));
      setStatus(t("Адрес скопирован", "Address copied", "Дарек көчүрүлдү"));
    } catch {
      setStatus(t("Выделите адрес выше", "Select the address above", "Жогорудагы даректи белгилеңиз"));
    }
  }}><Copy size={16} />{status || t("Скопировать адрес", "Copy address", "Даректи көчүрүү")}</button>;
}
