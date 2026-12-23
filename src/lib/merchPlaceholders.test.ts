import { describe, expect, it } from 'vitest';
import { getMerchPlaceholder } from './merchPlaceholders';

describe('merch category placeholders', () => {
  it('maps every inventory category to its own branded artwork', () => {
    expect(getMerchPlaceholder('Accessories')).toBe('/merch/placeholders/accessories.svg');
    expect(getMerchPlaceholder('Cosplay')).toBe('/merch/placeholders/cosplay.svg');
    expect(getMerchPlaceholder('Posters & Art')).toBe('/merch/placeholders/posters-art.svg');
    expect(getMerchPlaceholder('Stationery')).toBe('/merch/placeholders/stationery.svg');
    expect(getMerchPlaceholder('Collectibles')).toBe('/merch/placeholders/collectibles.svg');
    expect(getMerchPlaceholder('Apparel')).toBe('/merch/placeholders/apparel.svg');
  });

  it('uses the general placeholder for unknown or missing categories', () => {
    expect(getMerchPlaceholder('Other')).toBe('/merch/placeholders/general.svg');
    expect(getMerchPlaceholder(undefined)).toBe('/merch/placeholders/general.svg');
  });
});
