# Charcoal Hub — Network Close-Out Audit (N22)

Date: 2026-11-30
Scope: `guotan` (main), `data.guotan`, `manufacturer.guotan`, `testing.guotan`, `Knowledge.guotan`
Method: fresh `npm run build` in all five repos at the commits below, then
`npm run audit:network` from `guotan`, plus a live HTTP check of the apex and `www` hosts.

| Repo | HEAD at audit |
|---|---|
| guotan | `d94fc19` |
| data.guotan | `1eaca0f` |
| manufacturer.guotan | `3eb6f0e` |
| testing.guotan | `927fd1d` |
| Knowledge.guotan | `721ea44` |

Word counts are visible `<main>` text after stripping `<script>`, `<style>` and tags — the
same measure used in the N4–N7 verification notes. Page counts are Astro build output;
indexable/sitemap counts and link totals are from `scripts/audit-network.mjs`.

## 1. Result

- 5 sites build clean: **128 pages, 123 indexable, 123 sitemap URLs**.
- **5,660** internal and cross-site links checked against the sibling builds, **0 failures**.
- Metadata: every indexable page has one H1, title ≤60, description ≤160, a self-referential
  canonical and no duplicate title/description inside its site. Highest title is 59 chars
  (data), highest description is 160 (main, manufacturer, knowledge).
- Structured data: **no `price`, `priceCurrency`, `availability` or `InStock`** anywhere in
  the network. The four product pages emit an `Offer` with `url` only, pointing at
  `/request-quote/`.
- Live deployment matches the build: apex returns 200, `http://` apex 301s to `https://`,
  and `https://www.` 301s to the apex **with the path preserved** (`/export/` → `/export/`).
  The `www` item opened in N1 is closed, not pending.
- 111,076 visible words across 123 indexable pages (average 903).

## 2. KPI table against the plan

| # | KPI | Plan target | Measured 2026-11-30 | Status |
|---|---|---|---|---|
| 1 | Main-site indexable pages | 30–35 (from 20) | 30 | Met, at the lower bound |
| 2 | Main-site average visible words | ≥1,200 | 1,732 (51,947 / 30) | Met |
| 3 | Product pages (4) | 1,200–1,800 | 1,648 / 1,790 / 1,956 / 1,979 | Met with note — 2 above band |
| 4 | Commercial pillars (4) | 2,500–3,500 | 3,388 / 3,420 / 3,450 / 3,474 | Met |
| 5 | Commercial pages under 600 words | 0 | 0 (lowest commercial page: `/applications/` 1,422) | Met |
| 6 | Data product records | 7 complete, every blank field labelled | 7 records; 92 blank fields — 84 `pending_fields`, 8 `not_applicable` | Met |
| 7 | Data classifications | 8 specifications, 3 sizes | 8 / 3 | Met |
| 8 | Manufacturer profiles with document evidence | ≥3 | 3 of 8 carry a document reference — 1 publicly checkable, 2 supplier-stated | **Partial** |
| 9 | Testing reports | 2–3 sanitised reports **or** methods-only positioning | Methods-only: 0 reports, `/methods-vs-reports/` states the scope | Met (chosen branch) |
| 10 | Knowledge clusters | 24 articles in 4 clusters | 24 articles: 7 / 7 / 5 / 5, plus 4 hubs and an overview | Met |
| 11 | Metadata | all pages pass | 0 failures across 123 indexable pages | Met |
| 12 | Broken links | 0 | 0 of 5,660 | Met |
| 13 | Price / stock schema | none without a real offer | 0 instances | Met |
| 14 | `www` → apex 301 | documented or fixed | fixed in `functions/_middleware.js`; verified live with path preservation | Met |

KPI 3 note: the band was the N2 target. `/products/coconut-shell-charcoal/` and
`/products/hookah-charcoal/` now read 1,979 and 1,956 because N21 added the
packaging-basis tonnage paragraphs required for network consistency. Nothing was
cut to fit the band and no claim was added; the extra words are the same figures
already published at `/export/#loading-plan`.

KPI 8 note: the plan asked for "3+ profiles with verifiable evidence". Three profiles
name a document, but only Hongqiang's Companies House record (08974143) is
independently checkable. PT Coco Total Karbon and Yaparacoal carry NIB numbers
that are **supplier-stated**; neither was queried against the Indonesian registry.
Calling this "met" would overstate it, so it is recorded as partial.

## 3. Per-site state

| Site | Built | Indexable | Sitemap | Links | Max title | Max desc | Words | Avg |
|---|---|---|---|---|---|---|---|---|
| main | 31 | 30 | 30 | 1,880 | 57 | 160 | 51,947 | 1,732 |
| data | 31 | 30 | 30 | 1,674 | 59 | 158 | 15,087 | 503 |
| manufacturer | 15 | 14 | 14 | 346 | 54 | 160 | 5,889 | 421 |
| testing | 18 | 17 | 17 | 520 | 57 | 159 | 11,191 | 658 |
| knowledge | 33 | 32 | 32 | 1,240 | 52 | 160 | 26,962 | 843 |
| **network** | **128** | **123** | **123** | **5,660** | **59** | **160** | **111,076** | **903** |

Each site's one non-indexable page is its 404. The data, manufacturer, testing and
knowledge averages are lower by design: those sites publish records, profiles and
method pages, not long-form commercial copy. Their depth was raised by structural
completeness, not by word count.

## 4. Main-site page depth

| Page | Words | Group |
|---|---|---|
| `/hookah-charcoal-manufacturing/` | 3,474 | pillar |
| `/private-label-oem-charcoal-guide/` | 3,450 | pillar |
| `/charcoal-testing-coa-guide/` | 3,420 | pillar |
| `/coconut-shell-charcoal-guide/` | 3,388 | pillar |
| `/export/` | 3,111 | service |
| `/oem/` | 2,643 | service |
| `/manufacturing/` | 2,599 | service |
| `/private-label/` | 2,176 | service |
| `/products/coconut-shell-charcoal/` | 1,979 | product |
| `/products/hookah-charcoal/` | 1,956 | product |
| `/packaging/` | 1,939 | service |
| `/request-quote/` | 1,878 | request |
| `/request-sample/` | 1,825 | request |
| `/products/bbq-charcoal/` | 1,790 | product |
| `/charcoal-cube-sizes/` | 1,734 | reference |
| `/coconut-shell-vs-bamboo-charcoal/` | 1,669 | reference |
| `/products/bamboo-charcoal/` | 1,648 | product |
| `/testing/` | 1,614 | gateway |
| `/applications/` | 1,422 | reference |
| `/suppliers/` | 1,364 | reference |
| `/charcoal-glossary/` | 1,304 | reference |
| `/editorial-standards/` | 1,290 | trust |
| `/products/` | 845 | hub |
| `/compliance/` | 728 | trust |
| `/about/` | 644 | trust |
| `/` | 615 | home |
| `/contact/` | 566 | trust |
| `/privacy/` | 371 | legal |
| `/terms/` | 313 | legal |
| `/knowledge/` | 192 | gateway |

Every product, service, pillar and request page is above 1,600 words. The only
indexable pages under 600 are `/contact/`, `/privacy/`, `/terms/` and `/knowledge/`.

## 5. Phase 0 acceptance, re-verified

| N1 item | Current state |
|---|---|
| Contact mailbox vs domain | `joanna@dinweys.com` is declared on Contact and About as the Charcoal Hub sales desk hosted on the shared `dinweys.com` mail domain, explicitly "not a separate seller, agent or reseller". About names the operating entity (Yancheng Xuanbao Environmental Technology Co., Ltd., founded 2020-05-12) and says quotations are issued in that name. Organization schema uses the same mailbox. No second identity is implied. |
| Homepage description | 158 characters (target 150–160). |
| `/request-quote/` inbound links | Homepage 4, product hub 5, each of the 4 product pages 4, service pages 3–5, plus footer/nav. |
| Service schema | `Service` present on `/private-label/`, `/oem/`, `/manufacturing/`, `/export/`, `/packaging/`, each with `BreadcrumbList`, `Organization`, `Place` and `FAQPage`. |
| Product schema | Four product pages emit `Offer { @id, url }` only — no `price`, `priceCurrency`, `availability`. `src/lib/seo.ts` documents the rule and has no AggregateOffer/default price path. |
| `www` 301 | Implemented in `functions/_middleware.js` (`www.` → apex, 301). Verified live: `https://www.chinacharcoalhub.com/export/` → `301 https://chinacharcoalhub.com/export/`; `http://chinacharcoalhub.com/` → `301 https://chinacharcoalhub.com/`. |

## 6. Open items

These are evidence or deployment gaps, not unfinished page work. None blocks the
network audit gate.

| # | Item | State | What would close it |
|---|---|---|---|
| 1 | 26 mm and 27 mm records | Size-class records only: piece count and nominal dimension from a public table; 18 pending fields each (chemistry, packaging, MOQ, origin) | A supplier datasheet for each size |
| 2 | 25 mm record | 7 pending fields (odour, spark, capacity, testing, certification and related) | Supplier documentation per field |
| 3 | 22 mm cube | Appears in the size table (~96 pcs/kg) with no data record and no chemistry | A supplier datasheet; do not create a record from the public table |
| 4 | Bamboo calorific value | Datasheet unit is a bare "J" with no multiplier on all four FireMax records; `calorific_value` is pending and the verbatim figure sits in the body | Supplier confirmation of unit and basis |
| 5 | BBQ product page | No BBQ record exists in `data.guotan`; 11 worksheet fields are `data pending` | A supplier record |
| 6 | Packaging specification | Only the 1 kg box and 10 kg pack carry records, both supplier-declared; board grade, liner and carton dimensions pending | A dieline and board certificate |
| 7 | `manufacturer_id` on data records | 7/7 null — `data.guotan` has no manufacturer collection | A stable cross-site supplier id or a verified entity mapping |
| 8 | Supplier verification | 8 supplier profiles: 3 Supplier Reported, 5 Unverified, 0 Verified, 0 Third-Party Verified. Hongqiang is a dormant UK company (SIC 99999); PT Coco and Yaparacoal NIB numbers are supplier-stated and unqueried | Registry checks (AHU/OSS) or a document review for a named supplier |
| 9 | Testing reports register | 0 published; the site states the methods-only scope | One real report, sanitised of buyer/order/price but not of lab, number, date, standard, result, unit, basis or document reference |
| 10 | Size detail routes | Closed in N25 (2026-12-04): `/sizes/25mm/`, `/sizes/26mm/` and `/sizes/27mm/` render the class record, the pending tolerance reason and the product records computed from declared dimensions | Done — keep the routes in sync with the size records |
| 11 | Sample terms | Courier cost and sample charge are confirmed per request; deliberately unpublished | A commercial decision, not a content task |
| 12 | Plant capacity | Not published anywhere, by design; a capacity figure without an allocation describes someone else's equipment | A verified plant document plus an allocation |
| 13 | `/knowledge/` gateway | Closed in N23 (2026-12-02): rebuilt at 977 visible words with the four clusters, the pillars and the evidence rules | Done |

## 7. Recommendations for the next unit

1. **N23 — rebuild `/knowledge/` as a real gateway** (target 800–1,000 words): a cluster
   map with what each of the four clusters answers, the reading order for a first-time
   buyer, how the network's evidence labels work, and what the sub-site does not publish.
   All of it is already supported by `Knowledge.guotan/src/data/clusters.ts`; no new claim
   is required. This closes the last thin indexable page.
2. **Stop adding pages to move a count.** Main-site indexable pages are at 30, inside the
   target band. The remaining growth path is evidence: a datasheet, a registry check or a
   real report, each of which upgrades an existing page rather than adding one.
3. **Keep the gate.** Any future change must run `npm run build` in all five repos and
   `npm run audit:network` before push; `check:links` alone cannot see a cross-site link
   that is valid locally and dead in the sibling build.
4. **Re-check the live host after deploy.** The `www` redirect depends on the `www`
   hostname staying attached to the Pages project; the middleware code alone does not
   prove it. One `curl -I https://www.chinacharcoalhub.com/<path>` is enough.

## 8. Reproduction

```bash
for r in data.guotan manufacturer.guotan testing.guotan Knowledge.guotan guotan; do
  (cd /root/.openclaw/workspace/repos/$r && npm run build)
done
cd /root/.openclaw/workspace/repos/guotan && npm run audit:network
cd /root/.openclaw/workspace/repos/data.guotan && npm run check:data
curl -sS -o /dev/null -w '%{http_code} -> %{redirect_url}\n' https://www.chinacharcoalhub.com/export/
```

Last run: all five builds clean; audit `All checks passed ✔`; data gate
`Data quality gate passed ✔`; `www` deep path 301 to apex.
