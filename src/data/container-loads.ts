/**
 * Container load reference for coconut shell hookah charcoal.
 *
 * A tonnage without a packaging basis is not comparable, so the main site
 * quotes the same three bases everywhere and links back to the full table on
 * /export/. The values are planning figures, not commitments:
 *
 *  - retail and bulk ranges: reported industry ranges from public loading
 *    guides, floor-stuffed
 *  - 14.4 t / 23.4 t: the supplier-declared figure on the 25 mm natural
 *    coconut shell record, a denser retail pack loaded conservatively
 *
 * Change a value here, not in page copy, so the network cannot drift.
 */
export type ContainerLoadBasis = {
  id: 'retail' | 'bulk' | 'conservative';
  basis: string;
  twentyFt: string;
  fortyFt: string;
  status: string;
};

export const CONTAINER_LOAD_BASES: ContainerLoadBasis[] = [
  {
    id: 'retail',
    basis: 'Full retail packaging, floor-stuffed',
    twentyFt: '17–18.5 t',
    fortyFt: '25–26 t',
    status: 'Reported industry range',
  },
  {
    id: 'bulk',
    basis: 'Bulk packaging, floor-stuffed',
    twentyFt: '19.5–20 t',
    fortyFt: '26–28 t',
    status: 'Reported industry range',
  },
  {
    id: 'conservative',
    basis: 'Denser retail pack, conservative loading',
    twentyFt: '14.4 t',
    fortyFt: '23.4 t',
    status: 'Public supplier planning figure',
  },
];

/** Canonical table of the three bases, on the export page. */
export const CONTAINER_LOAD_REFERENCE = '/export/#loading-plan';
