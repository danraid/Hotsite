import { describe, expect, it } from 'vitest';
import { locales, localeFromPath, localizedPath, localizedHref } from './locales';
import { source } from './source';
import { translate, translator } from './translate';

describe('localization', () => {
  it('resolves all locale routes and preserves fragments', () => {
    expect(localeFromPath('/pt-pt/')).toBe('pt-PT');
    expect(localeFromPath('/es/privacidade/')).toBe('es');
    expect(localizedPath('en', '/es/privacidade/')).toBe('/en/privacidade/');
    expect(localizedHref('es', '/#cta-final')).toBe('/es/#cta-final');
    expect(localizedHref('pt-PT', 'https://agenda.example.pt')).toBe('https://agenda.example.pt');
  });

  it('has a nonempty catalogue for every source string', () => {
    for (const locale of locales) {
      for (const group of Object.values(source)) {
        for (const value of group) expect(translate(locale, value).trim()).not.toBe('');
      }
    }
    expect(translate('en', source.hero[0])).not.toBe(source.hero[0]);
    expect(translate('es', source.hero[0])).not.toBe(source.hero[0]);
    expect(translate('pt-PT', source.hero[0])).not.toBe(source.hero[0]);
  });

  it('localizes a WhatsApp greeting without changing the destination', () => {
    const original = 'Olá, gostaria de agendar uma conversa inicial.';
    const url = new URL(
      translator('/en/').href(`https://wa.me/351912345678?text=${encodeURIComponent(original)}`),
    );
    expect(url.pathname).toBe('/351912345678');
    expect(url.searchParams.get('text')).toBe(
      'Hello, I would like to schedule an initial conversation.',
    );
  });
});
