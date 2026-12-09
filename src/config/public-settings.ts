/** Public build-time settings. Missing or invalid values fail closed. */
function text(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function httpsUrl(value: unknown): URL | null {
  try {
    const url = new URL(text(value));
    const host = url.hostname.toLowerCase();
    if (
      url.protocol !== 'https:' ||
      url.username ||
      url.password ||
      !host.includes('.') ||
      /(^|\.)(example\.com|example\.org|example\.net|localhost)$/.test(host) ||
      /\.(test|invalid|local)$/.test(host)
    ) {
      return null;
    }
    return url;
  } catch {
    return null;
  }
}

function phone(value: unknown): string {
  const digits = text(value).replace(/[\s()+-]/g, '');
  return /^[1-9]\d{6,14}$/.test(digits) ? digits : '';
}

export function resolvePublicSettings(env: Record<string, unknown>) {
  const site = httpsUrl(env.PUBLIC_SITE_URL);
  const canonical = site && site.pathname === '/' && !site.search && !site.hash ? site.origin : '';
  const email = text(env.PUBLIC_CONTACT_EMAIL);
  const validEmail = /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(email) ? email : '';

  return {
    canonical,
    indexable: Boolean(canonical && text(env.PUBLIC_INDEXABLE) === 'true'),
    ogImage: httpsUrl(env.PUBLIC_OG_IMAGE_URL)?.href ?? '',
    bookingUrl: httpsUrl(env.PUBLIC_BOOKING_URL)?.href ?? '',
    workshopsUrl: httpsUrl(env.PUBLIC_WORKSHOPS_URL)?.href,
    whatsappNumber: phone(env.PUBLIC_WHATSAPP_NUMBER),
    contactEmail: validEmail,
    contactPhone: phone(env.PUBLIC_CONTACT_PHONE),
  };
}
