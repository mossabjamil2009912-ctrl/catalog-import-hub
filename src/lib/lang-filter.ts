// Keeps the language tab rule in one place so it can be tested: null shows every
// catalog, "ar"/"en" show only the catalogs written in that language.
export function filterByLang<T extends { language: string }>(list: T[], lang: string | null): T[] {
  if (lang !== "ar" && lang !== "en") return list;
  return list.filter((c) => c.language === lang);
}
