import { source, type Translation } from './source';
import { en } from './en';
import { es } from './es';
import { ptPT } from './pt-pt';
import { defaultLocale, localeFromPath, localizedHref, type Locale } from './locales';

const catalogues: Record<Locale, Translation> = {
  'pt-BR': source,
  'pt-PT': ptPT,
  en,
  es,
};

const keys = Object.keys(source) as (keyof Translation)[];
const dictionaries = Object.fromEntries(
  Object.entries(catalogues).map(([locale, catalogue]) => {
    const dictionary = new Map<string, string>();
    for (const key of keys) {
      if (catalogue[key].length !== source[key].length) {
        throw new Error(`Invalid translation length: ${locale}/${key}`);
      }
      source[key].forEach((value, index) => dictionary.set(value, catalogue[key][index]));
    }
    return [locale, dictionary];
  }),
) as Record<Locale, Map<string, string>>;

export function translate(locale: Locale, value: string): string {
  return dictionaries[locale].get(value) ?? value;
}

export function translator(path: string) {
  const locale = localeFromPath(path);
  const t = (value: string) => translate(locale, value);
  const href = (value: string) => {
    const localized = localizedHref(locale, value);
    if (!localized.startsWith('https://wa.me/')) return localized;
    const url = new URL(localized);
    const message = url.searchParams.get('text');
    if (message && locale !== defaultLocale) url.searchParams.set('text', t(message));
    return url.href;
  };
  return { locale, t, href };
}
