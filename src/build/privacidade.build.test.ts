import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const PRIVACIDADE_HTML_PATH = resolve(process.cwd(), 'dist/privacidade/index.html');

function readBuiltPrivacidadeHtml(): string {
  return readFileSync(PRIVACIDADE_HTML_PATH, 'utf8');
}

describe('privacidade build output', () => {
  it('gera rota estática com informação de privacidade', () => {
    const html = readBuiltPrivacidadeHtml();

    expect(html).toContain('Política de privacidade');
    expect(html).toContain('Responsável pelo tratamento');
    expect(html).toContain('Dados tratados e finalidades');
    expect(html).not.toContain('Conteúdo pendente de aprovação legal');
    expect(html).toContain('name="robots" content="noindex"');
  });
});
