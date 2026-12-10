import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const html = () => readFileSync(resolve('dist', 'index.html'), 'utf8');

describe('imported homepage', () => {
  it('renders the seven source sections in the original order', () => {
    const page = html();
    const ids = [
      'hero',
      'como-posso-ajudar',
      'sobre',
      'atendimentos',
      'abordagem',
      'como-funciona',
      'cta-final',
    ];
    const positions = ids.map((id) => page.indexOf(`data-section-id="${id}"`));
    expect(positions.every((position) => position >= 0)).toBe(true);
    expect(positions).toEqual([...positions].sort((a, b) => a - b));
    expect(page.match(/<h1\b/g)?.length).toBe(1);
    expect(page).not.toContain('data-section-id="contexto"');
    expect(page).not.toContain('data-section-id="transicao"');
  });

  it('renders the original brand, copy and updated photographs', () => {
    const page = html();
    expect(page).toContain('Janaina Raid');
    expect(page).toContain('Um espaço para se reencontrar.');
    expect(page).toContain('Olá, sou Janaina Raid.');
    expect(page).toContain('Caminhos diferentes para momentos distintos.');
    for (const asset of [
      'hero',
      'sobre',
      'trajetoria',
      'constelacao-familiar',
      'vivencias',
      'natureza',
    ]) {
      expect(page).toContain(`src="/assets/${asset}.webp"`);
    }
    const assets = [
      ['atendimento-individual', 'trajetoria'],
      ['constelacao-familiar', 'constelacao-familiar'],
      ['vivencias', 'vivencias'],
    ];
    for (const [id, asset] of assets) {
      const card = page.match(new RegExp(`<article[^>]*id="${id}"[^>]*>[\\s\\S]*?</article>`))?.[0];
      expect(card).toContain(`src="/assets/${asset}.webp"`);
      expect(readFileSync(resolve('dist', 'assets', `${asset}.webp`)).length).toBeGreaterThan(0);
    }
    expect(page).toContain('src="/assets/logo-lockup-light.svg"');
    expect(page).toContain('src="/assets/logo-mark.svg"');
    expect(page).toContain('href="/favicon-32.png"');
    expect(page).toContain('href="/apple-touch-icon.png"');
    expect(page).toContain('fetchpriority="high"');
    expect(page).toContain('loading="lazy"');
  });

  it('preserves service identifiers, ordered steps, and the health notice', () => {
    const page = html();
    for (const id of ['atendimento-individual', 'constelacao-familiar', 'vivencias']) {
      expect(page).toContain(`id="${id}"`);
    }
    expect(page).toContain('<ol');
    expect(page).toContain('Duração, valores e cancelamento');
    expect(page).toContain('não substitui tratamento médico');
    expect(page).toContain('não é apresentada como tratamento clínico comprovado');
    expect(page).not.toContain('href="https://wa.me/');
    expect(page).toContain('aria-disabled="true"');
    expect(page).toContain('href="/privacidade"');
  });
});
