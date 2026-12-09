/**
 * Central site configuration — Janaína Hollanda hotsite
 *
 * Configure verified public destinations at build time (see .env.example).
 * CTAs, contact details, and metadata must be verified with the client.
 *
 * ## Conversion destinations (PROD-002)
 *
 * All primary CTAs and WhatsApp links read from this file only.
 * Section components must not hard-code URLs or phone numbers.
 *
 * ### primaryCta — booking / scheduling destination
 * - `type: 'url'` — external calendar or landing page (`href` + `external`)
 * - `type: 'whatsapp'` — opens WhatsApp (prefer `whatsapp` block when dedicated)
 * - `type: 'form'` — reserved for future lead form (not implemented)
 *
 * ### whatsapp — direct WhatsApp contact
 * - `number` — digits only with country code (e.g. `5511999999999`)
 * - `enabled` — set `true` after number is verified
 *
 * ### booking — alias for primary scheduling CTA
 * Use `primaryCta` for all “Agendar” buttons (header, hero, como-funciona, cta-final, footer).
 */

import { heroContent } from '../content/hero';
import { truncateMetaDescription } from '../utils/truncate-meta-description';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { resolvePublicSettings } from './public-settings';

export type ConversionDestinationType = 'url' | 'whatsapp' | 'form';

export type AnalyticsProvider = 'none' | 'plausible' | 'ga4' | 'matomo';

export interface CtaLink {
  label: string;
  href: string;
  external: boolean;
  /** Destination kind — default `url` for calendar links */
  type?: ConversionDestinationType;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface FooterConfig {
  professionalName: string;
  /** Omit from UI when empty — do not invent regulated titles */
  professionalTitle: string;
  email: string;
  phone: string;
  /** Optional in-person service region */
  region: string;
  privacyPolicyPath: string;
  /** When set, exposes a cookies policy link in the footer */
  cookiesPolicyPath?: string;
  integratedCareNotice: string;
}

export interface WhatsAppConfig {
  number: string;
  prefillMessage: string;
  enabled: boolean;
}

/** Scheduling / booking CTA — same destination as `primaryCta` */
export type BookingConfig = CtaLink;

export interface AnalyticsConfig {
  /** OPEN — owner selects platform before launch */
  provider: AnalyticsProvider;
  requiresConsent: boolean;
  plausibleDomain: string;
  ga4MeasurementId: string;
}

export interface SiteConfig {
  siteName: string;
  /** URL externa de calendário de vivências; quando ausente, CTA usa âncora #vivencias */
  workshopsUrl?: string;
  primaryCta: CtaLink;
  /** Booking alias — mirrors primaryCta for conversion audit */
  booking: BookingConfig;
  whatsapp: WhatsAppConfig;
  analytics: AnalyticsConfig;
  contact: {
    email: string;
    phone: string;
  };
  metadata: {
    title: string;
    description: string;
    canonical: string;
    ogImage: string;
    indexable: boolean;
  };
  navigation: NavItem[];
  footer: FooterConfig;
}

const settings = resolvePublicSettings(import.meta.env);
const whatsapp: WhatsAppConfig = {
  number: settings.whatsappNumber,
  prefillMessage: 'Olá, gostaria de agendar uma conversa inicial.',
  enabled: Boolean(settings.whatsappNumber),
};
const whatsappUrl = buildWhatsAppUrl(whatsapp);
const bookingHref =
  settings.bookingUrl ||
  whatsappUrl ||
  (settings.contactEmail ? `mailto:${settings.contactEmail}` : '/#cta-final');

export const siteConfig: SiteConfig = {
  siteName: 'Janaína Hollanda',
  workshopsUrl: settings.workshopsUrl,

  // Confirm all configured destinations before publishing.
  primaryCta: {
    label: 'Agendar uma conversa',
    href: bookingHref,
    external: bookingHref.startsWith('https://'),
    type: !settings.bookingUrl && whatsappUrl ? 'whatsapp' : 'url',
  },

  get booking(): BookingConfig {
    return siteConfig.primaryCta;
  },

  whatsapp,

  analytics: {
    // OPEN — set provider when owner defines analytics platform
    provider: 'none',
    requiresConsent: true,
    plausibleDomain: '',
    ga4MeasurementId: '',
  },

  contact: {
    email: settings.contactEmail,
    phone: settings.contactPhone ? `+${settings.contactPhone}` : '',
  },

  metadata: {
    title: 'Janaína Hollanda — Acompanhamento terapêutico e desenvolvimento pessoal',
    description: truncateMetaDescription(heroContent.supportingCopy),
    canonical: settings.canonical,
    ogImage: settings.ogImage,
    indexable: settings.indexable,
  },

  navigation: [
    { label: 'Início', href: '#hero' },
    { label: 'Atendimentos', href: '#atendimentos' },
    { label: 'Abordagem', href: '#abordagem' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Como funciona', href: '#como-funciona' },
  ],

  footer: {
    professionalName: 'Janaína Hollanda',
    // OPEN — não preencher sem verificação
    professionalTitle: '',
    email: settings.contactEmail,
    phone: settings.contactPhone ? `+${settings.contactPhone}` : '',
    // OPEN — região de atendimento presencial
    region: '',
    privacyPolicyPath: '/privacidade',
    cookiesPolicyPath: '/cookies',
    integratedCareNotice:
      'Quando a situação exigir acompanhamento médico, psicológico ou de outro profissional de saúde, o processo terapêutico deverá ser compreendido como parte de um cuidado integrado, e não como substituição da assistência indicada.',
  },
};

export default siteConfig;
