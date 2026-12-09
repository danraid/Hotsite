import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

// Hashes of the original source archive, not generated substitutes.
// prettier-ignore
const originals = [
  ['assets/acolhimento.webp', 'e1d916b9f961de563b1f7e70d9b21a04aeb11ca7f4c85e0bbb76f625519c38d1'],
  ['assets/hero.webp', 'ad9e48f0339dbf3e2ec32fd313d40e2833184f5567a52d22424bc2d41148b7c9'],
  ['assets/logo-lockup-light.svg', 'a46fd84f9ac3585e9f6d69c34747253c1fd18d33409c5eb6b0096560da1b40d7'],
  ['assets/logo-mark.svg', '5a2b2f3ae530250464ef66f10b9e75d36773d1ba304a78ad26462547498b29eb'],
  ['assets/natureza.webp', 'f54139f7ad2404a302599df9a8d03c40a175489176d9b616b611be674d1f7020'],
  ['assets/retrato.webp', '10091eba082a0468f30c3559cda952003be4df1ef16821a734ac84c6914517c8'],
  ['assets/sobre.webp', '7d9609b1abc5a453ca8e6625628bf740be4ee20d2b2a631e90e67d865af38b2f'],
  ['assets/trajetoria.webp', '210549cd2f7f8029629e6136369260ada957ffe0c57e33cf047003ac2ba901eb'],
  ['assets/vivencias.webp', '5dcb09b5a325078f8cefa925bb4a72fc726cf02a0d078ba40d30361963362975'],
  ['favicon.svg', '5a2b2f3ae530250464ef66f10b9e75d36773d1ba304a78ad26462547498b29eb'],
  ['favicon-32.png', '9a89773ca04a37cd65d0449dd2110499465908af9f0e9791466c761ff06628e9'],
  ['apple-touch-icon.png', '1ada561b52c7646ef2f21593810bdd99ca53af353e16ce83f6529347e788878d'],
] as const;

describe('homepage assets', () => {
  for (const [path, expected] of originals) {
    it(`preserves the original asset: ${path}`, () => {
      for (const directory of ['public', 'dist']) {
        const bytes = readFileSync(resolve(directory, path));
        expect(createHash('sha256').update(bytes).digest('hex')).toBe(expected);
      }
    });
  }
});
