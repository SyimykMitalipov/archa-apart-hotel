import { locales, translate, type Lang } from "../../lib/i18n";
import { notFound } from "next/navigation";
import "../ui.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { FloatingWhatsApp, Footer, Header } from "../../components/site-chrome";
import { siteOrigin } from "../../lib/seo";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: siteOrigin ? new URL(siteOrigin) : undefined,
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map(lang => ({ lang }));
}

export default async function RootLayout({ children, params }: { params: Promise<{ lang: string }>; children: ReactNode }) {
  const lang = (await params).lang as Lang;
  if (!locales.includes(lang)) notFound();
  const t = translate(lang);
  return (
    <html lang={lang}>
      <body>
        <a className="skip-link" href="#main">{t("Перейти к содержанию", "Skip to content", "Мазмунга өтүү")}</a>
        <Header lang={lang} />
        {children}
        <Footer lang={lang} />
        <FloatingWhatsApp lang={lang} />
      </body>
    </html>
  );
}
