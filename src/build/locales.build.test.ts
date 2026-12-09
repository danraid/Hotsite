import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { localeInfo, locales } from '../i18n/locales';
import { source } from '../i18n/source';
import { translate } from '../i18n/translate';

describe('localized static pages', () => {
  for (const locale of locales) {
    const prefix = localeInfo[locale].prefix.slice(1);
    it(`renders localized homepage and legal pages: ${locale}`, () => {
      const html = readFileSync(resolve('dist', prefix, 'index.html'), 'utf8');
      expect(html).toContain(`lang="${locale}"`);
      expect(html).toContain(`content="${localeInfo[locale].og}"`);
      expect(html).toContain(translate(locale, source.hero[0]));
      expect(html).toContain(translate(locale, source.services[1]));
      expect(html).toContain(translate(locale, source.ui[14]));
      expect(html).toContain(translate(locale, source.ui[34]));
      expect(html).toContain(`href="${localeInfo[locale].prefix}/privacidade"`);
      for (const language of locales) {
        expect(html).toContain(`data-language-choice="${language}"`);
      }
      expect(html.match(/<h1\b/g)?.length).toBe(1);

      for (const legal of ['privacidade', 'cookies']) {
        const page = readFileSync(resolve('dist', prefix, legal, 'index.html'), 'utf8');
        expect(page).toContain(`lang="${locale}"`);
        expect(page).toContain('name="robots" content="noindex"');
        expect(page).toContain(translate(locale, source.ui[17]));
      }
    });
  }
});
