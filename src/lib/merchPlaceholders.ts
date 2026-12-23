const CATEGORY_PLACEHOLDERS: Record<string, string> = {
  accessories: '/merch/placeholders/accessories.svg',
  cosplay: '/merch/placeholders/cosplay.svg',
  'posters & art': '/merch/placeholders/posters-art.svg',
  stationery: '/merch/placeholders/stationery.svg',
  collectibles: '/merch/placeholders/collectibles.svg',
  apparel: '/merch/placeholders/apparel.svg',
};

export function getMerchPlaceholder(category: string | null | undefined): string {
  return CATEGORY_PLACEHOLDERS[(category ?? '').trim().toLowerCase()]
    ?? '/merch/placeholders/general.svg';
}
