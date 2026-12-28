import { describe, expect, it } from 'vitest';
import { decodeSecretPayload, encodeSecretPayload, extractSecretFromHash } from '../utils/secretQrCodec';
import { SecretCardPayload } from '../types/game';

describe('Secret QR Card Codec', () => {
  const sample: SecretCardPayload = {
    v: 1,
    lang: 'ca',
    titleCa: 'El viatge de Chihiro · Pel·lícula especial',
    titleEs: 'El viaje de Chihiro · España ñ',
    titleOriginal: 'Sen to Chihiro no Kamikakushi',
    year: 2001,
    category: 'censored',
    submode: 'taboo',
    tabooCa: ['Porcs', 'Banys', 'Esperits', 'Drac', 'Bruixa'],
    tabooEs: ['Cerdos', 'Baños', 'Espíritus', 'Dragón', 'Bruja'],
    hintCa: 'Un esperit negre amb màscara blanca i boletes de sutge.',
    hintEs: 'Un espíritu negro con máscara blanca y bolitas de hollín.',
    quoteCa: 'Piano nostàlgic de Joe Hisaishi.',
    quoteEs: 'Piano nostálgico de Joe Hisaishi.',
    durationSec: 75,
  };

  it('round-trips Catalan and Spanish special characters accurately', () => {
    const token = encodeSecretPayload(sample);
    expect(token.length).toBeGreaterThan(20);
    // Token must be URL-safe and obfuscated (not exposing plain-text title)
    expect(token.includes('Chihiro')).toBe(false);
    expect(token.includes('Porcs')).toBe(false);

    const decoded = decodeSecretPayload(token);
    expect(decoded).toEqual(sample);
  });

  it('extracts payload from #secret= URL hash and rejects invalid tokens', () => {
    const token = encodeSecretPayload(sample);
    const hash = `#secret=${encodeURIComponent(token)}`;
    expect(extractSecretFromHash(hash)).toEqual(sample);
    expect(extractSecretFromHash('#other=123')).toBeNull();
    expect(decodeSecretPayload('not-valid-!!!')).toBeNull();
  });

  it('handles malformed percent-encoding and rejects tampered payloads without throwing (#5)', () => {
    expect(() => extractSecretFromHash('#secret=%E0')).not.toThrow();
    expect(extractSecretFromHash('#secret=%E0')).toBeNull();

    const badSubmodeToken = encodeSecretPayload({
      ...sample,
      submode: 'nonexistent_mode' as SecretCardPayload['submode'],
    });
    expect(decodeSecretPayload(badSubmodeToken)).toBeNull();

    const badTabooToken = encodeSecretPayload({
      ...sample,
      tabooCa: 'not-an-array' as unknown as string[],
    });
    expect(decodeSecretPayload(badTabooToken)).toBeNull();
  });
});
