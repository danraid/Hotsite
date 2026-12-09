import { describe, expect, it } from 'vitest';
import { preferredLocale } from './language-preference';

describe('browser language preferences', () => {
  it('respects browser priority and distinguishes Portuguese variants', () => {
    expect(preferredLocale(['pt-PT', 'en-US'])).toBe('pt-PT');
    expect(preferredLocale(['pt-BR'])).toBe('pt-BR');
    expect(preferredLocale(['pt'])).toBe('pt-BR');
    expect(preferredLocale(['fr-FR', 'es-MX', 'en'])).toBe('es');
    expect(preferredLocale(['en-US', 'pt-PT'])).toBe('en');
    expect(preferredLocale(['ja-JP'])).toBe('pt-BR');
  });
});
