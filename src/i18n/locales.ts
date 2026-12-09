export const locales = ['pt-BR', 'pt-PT', 'en', 'es'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'pt-BR';

export const localeInfo: Record<
  Locale,
  { prefix: string; label: string; flag: string; og: string }
> = {
  'pt-BR': { prefix: '', label: 'Português (Brasil)', flag: '🇧🇷', og: 'pt_BR' },
  'pt-PT': { prefix: '/pt-pt', label: 'Português (Portugal)', flag: '🇵🇹', og: 'pt_PT' },
  en: { prefix: '/en', label: 'English', flag: '🇬🇧', og: 'en_GB' },
  es: { prefix: '/es', label: 'Español', flag: '🇪🇸', og: 'es_ES' },
};

export function localeFromPath(path: string): Locale {
  const segment = path.split('/')[1];
  return locales.find((locale) => localeInfo[locale].prefix === `/${segment}`) ?? defaultLocale;
}

export function pagePath(path: string): string {
  const prefix = localeInfo[localeFromPath(path)].prefix;
  return prefix ? path.slice(prefix.length) || '/' : path;
}

export function localizedPath(locale: Locale, path = '/'): string {
  const normalized = pagePath(path);
  const suffix = normalized.startsWith('/') ? normalized : `/${normalized}`;
  return `${localeInfo[locale].prefix}${suffix}`;
}

export function localizedHref(locale: Locale, href: string): string {
  if (!href.startsWith('/') || href.startsWith('//')) return href;
  const [path, fragment] = href.split('#', 2);
  return localizedPath(locale, path) + (fragment === undefined ? '' : `#${fragment}`);
}

export function alternatePages(path: string) {
  return locales.map((locale) => ({ locale, href: localizedPath(locale, path) }));
}
