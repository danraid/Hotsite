import { defaultLocale, localizedPath, locales, pagePath, type Locale } from '../i18n/locales';

const storageKey = 'hotsite-language';

export function preferredLocale(languages: readonly string[]): Locale {
  for (const language of languages) {
    const value = language.toLowerCase();
    if (value === 'pt-br' || value === 'pt') return 'pt-BR';
    if (value.startsWith('pt-')) return 'pt-PT';
    if (value === 'en' || value.startsWith('en-')) return 'en';
    if (value === 'es' || value.startsWith('es-')) return 'es';
  }
  return defaultLocale;
}

function savedLocale(): Locale | undefined {
  try {
    const value = localStorage.getItem(storageKey);
    return locales.find((locale) => locale === value);
  } catch {
    return undefined;
  }
}

function saveLocale(locale: Locale): void {
  try {
    localStorage.setItem(storageKey, locale);
  } catch {
    // All localized links still work when browser storage is unavailable.
  }
}

export function initLanguagePreference(): void {
  const selector = document.querySelector<HTMLDetailsElement>('.language-switcher');
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && selector?.open) {
      selector.open = false;
      selector.querySelector('summary')?.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    if (selector?.open && !selector.contains(event.target)) selector.open = false;
    const link = event.target.closest<HTMLAnchorElement>('a[data-language-choice]');
    const locale = locales.find((item) => item === link?.dataset.languageChoice);
    if (!link || !locale) return;
    saveLocale(locale);
    const target = new URL(link.href);
    if (pagePath(location.pathname) === '/' && location.hash && !target.hash) {
      target.hash = location.hash;
      link.href = target.href;
    }
  });

  if (location.pathname !== '/' || location.hash || location.search) return;

  const stored = savedLocale();
  if (stored) {
    if (stored !== defaultLocale) location.replace(localizedPath(stored));
    return;
  }

  const preferred = preferredLocale(navigator.languages ?? [navigator.language]);
  if (preferred === defaultLocale) return;

  const suggestion = document.getElementById('language-suggestion');
  const link = suggestion?.querySelector<HTMLElement>(
    `[data-language-suggestion="${preferred}"]`,
  );
  if (!suggestion || !link) return;
  link.hidden = false;
  suggestion.hidden = false;
  suggestion.querySelector('[data-language-dismiss]')?.addEventListener('click', () => {
    saveLocale(defaultLocale);
    suggestion.hidden = true;
  });
}
