export const languages = { ru: "Русский", en: "English", ky: "Кыргызча" } as const;
export type Lang = keyof typeof languages;
export const locales = Object.keys(languages) as Lang[];
export type PageProps = { params: Promise<{ lang: Lang }> };

export function translate(lang: Lang) {
  return (ru: string, en: string, ky: string) => ({ ru, en, ky })[lang];
}

export function localized(lang: Lang, path: string) {
  return path.startsWith("/") ? "/" + lang + path.replace(/^\/(?=#|$)/, "") : path;
}

export function address(lang: Lang) {
  return translate(lang)("Бишкек, ул. Линейная, 107/1", "107/1 Lineynaya St, Bishkek", "Бишкек, Линейная көчөсү, 107/1");
}
