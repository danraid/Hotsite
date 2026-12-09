import type { APIRoute } from 'astro';
import { siteConfig } from '../config/site.config';
import { alternatePages } from '../i18n/locales';

export const GET: APIRoute = () => {
  const { canonical, indexable } = siteConfig.metadata;
  const pages = alternatePages('/');
  const links = pages
    .map(
      ({ locale, href }) =>
        `<xhtml:link rel="alternate" hreflang="${locale}" href="${canonical}${href}"/>`,
    )
    .join('');
  const defaultLink = `<xhtml:link rel="alternate" hreflang="x-default" href="${canonical}/"/>`;
  const entry = indexable
    ? pages
        .map(({ href }) => `<url><loc>${canonical}${href}</loc>${links}${defaultLink}</url>`)
        .join('')
    : '';
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${entry}</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
