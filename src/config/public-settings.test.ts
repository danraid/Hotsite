import { describe, expect, it } from 'vitest';
import { resolvePublicSettings } from './public-settings';

describe('public settings', () => {
  it('não indexa nem inventa destinos sem configuração', () => {
    const settings = resolvePublicSettings({});
    expect(settings.indexable).toBe(false);
    expect(settings.canonical).toBe('');
    expect(settings.bookingUrl).toBe('');
    expect(settings.whatsappNumber).toBe('');
    expect(settings.contactEmail).toBe('');
  });

  it('rejeita URLs inseguras, placeholders e números inválidos', () => {
    const settings = resolvePublicSettings({
      PUBLIC_SITE_URL: 'https://example.com',
      PUBLIC_INDEXABLE: 'true',
      PUBLIC_BOOKING_URL: 'javascript:alert(1)',
      PUBLIC_OG_IMAGE_URL: 'http://example.org/image.jpg',
      PUBLIC_WHATSAPP_NUMBER: '123',
      PUBLIC_CONTACT_EMAIL: 'not-an-email',
    });
    expect(settings.indexable).toBe(false);
    expect(settings.bookingUrl).toBe('');
    expect(settings.ogImage).toBe('');
    expect(settings.whatsappNumber).toBe('');
    expect(settings.contactEmail).toBe('');
  });

  it('normaliza configuração HTTPS e requer opt-in explícito de indexação', () => {
    const env = {
      PUBLIC_SITE_URL: 'https://hotsite.example.pt/',
      PUBLIC_BOOKING_URL: 'https://agenda.example.pt/booking',
      PUBLIC_WHATSAPP_NUMBER: '+351 912 345 678',
      PUBLIC_CONTACT_EMAIL: 'contato@example.pt',
    };
    expect(resolvePublicSettings(env).indexable).toBe(false);
    const settings = resolvePublicSettings({ ...env, PUBLIC_INDEXABLE: 'true' });
    expect(settings.canonical).toBe('https://hotsite.example.pt');
    expect(settings.indexable).toBe(true);
    expect(settings.bookingUrl).toBe(env.PUBLIC_BOOKING_URL);
    expect(settings.whatsappNumber).toBe('351912345678');
    expect(settings.contactEmail).toBe(env.PUBLIC_CONTACT_EMAIL);
  });

  it('não aceita domínio com caminho ou credenciais', () => {
    const path = resolvePublicSettings({ PUBLIC_SITE_URL: 'https://example.pt/path' });
    const credentials = resolvePublicSettings({ PUBLIC_SITE_URL: 'https://x:y@example.pt' });
    expect(path.canonical).toBe('');
    expect(credentials.canonical).toBe('');
  });
});
