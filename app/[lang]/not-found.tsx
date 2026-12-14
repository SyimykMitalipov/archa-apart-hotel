"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { translate, type Lang } from "../../lib/i18n";

export default function NotFound() {
  const { lang } = useParams<{ lang: Lang }>();
  const t = translate(lang);
  return (
    <main id="main" className="wrap room-detail">
      <h1>{t("Страница не найдена", "Page not found", "Барак табылган жок")}</h1>
      <Link href={`/${lang}`} className="text-link">{t("На главную", "Go home", "Башкы бет")}</Link>
    </main>
  );
}
