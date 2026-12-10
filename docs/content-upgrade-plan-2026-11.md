# Charcoal Hub — Compressed Content Upgrade Plan

Status: approved  
Scope: `guotan` main site + `data.guotan`, `manufacturer.guotan`, `testing.guotan`, `Knowledge.guotan`  
Audit: `/root/.openclaw/workspace/reports/chinacharcoalhub-content-audit-2026-11.md`  
Cadence: one work unit per night, 04:00–07:30 Asia/Shanghai  
Compressed timeline: **12 nights** (instead of 90 days)  
Checkpoint: `docs/nightly-progress.md`

## 1. Objective

Upgrade the network from a thin 107-page hub into a credible B2B sourcing system:

- main site: 20 → 30–35 indexable pages, average 1,200+ words
- 4 product pages: 475–791 → 1,200–1,800 words
- 4 commercial pillars: 2,500–3,500 words each
- data: complete 7 product records and spec status
- manufacturer: 3+ profiles with verifiable evidence
- testing: 2–3 sanitised sample reports or explicit methods-only positioning
- knowledge: 24 articles regrouped into 4 clusters

## 2. Hard rules

- No invented company names, contacts, certificates, test results, prices, MOQs or client logos.
- Keep `data pending`, `supplier-reported`, `unverified` where evidence is missing.
- No fixed price or `InStock` schema unless a real offer exists.
- No human/medical claims; charcoal is a fuel/product, not a health product.
- Every modified page: one H1, title ≤60, description ≤160.
- Build, check internal links, commit only task files, push.
- Stop at 07:30; incomplete work marked `partial`; no half-built push.

## 3. 12-night queue

| Night | Work unit | Main output | Acceptance |
|---|---|---|---|
| N1 | Phase 0 repairs | Contact/entity consistency, homepage description, RFQ internal links, Service schema, www 301 note, Product schema without fixed price/stock | Build; 5 service pages have Service schema; `/request-quote/` has inbound links |
| N2 | Product upgrade 1 | Coconut shell + hookah product pages to 1,200–1,800 words | Specs/evidence labels clear; links to data/test/knowledge |
| N3 | Product upgrade 2 | BBQ + bamboo product pages; product hub | No unexplained `data pending`; pending fields labelled |
| N4 | Pillar 1 | Coconut Shell Charcoal: Specification, Grades and Buyer's Guide | 2,500–3,500 words; 8–12 H2; links 3 products + 5 KB |
| N5 | Pillar 2 | Hookah Charcoal Manufacturing: Quality, Density and Consistency | 2,500–3,500 words; process/spec/QC; links |
| N6 | Pillar 3 | Charcoal Testing & COA: What Buyers Can Verify | 2,500–3,500 words; testing methods; 8+ sources |
| N7 | Pillar 4 | Private Label & OEM Charcoal: From Specification to Shipment | 2,500–3,500 words; OEM process, labels, MOQ, QA |
| N8 | Data site | Complete 7 product records, 8 specifications, 3 sizes | No empty required fields without status; build |
| N9 | Manufacturer site | 3 profiles with verifiable documents; status legend | Unverified profiles clearly labelled; no ranking |
| N10 | Testing site | 2–3 sanitised sample reports or methods-only page | Reports traceable; no fabricated results |
| N11 | Knowledge clusters | Group 24 articles into 4 clusters; add cross-links | 4 cluster hubs; internal links |
| N12 | Trust + QA | About/contact/compliance; schema; metadata; sitemap; final audit | Build, 0 broken links, metadata pass |

## 4. Nightly workflow

1. Read this plan and `docs/nightly-progress.md`.
2. Take the `Next` unit only.
3. Read relevant source files and existing pages.
4. Make the smallest complete change that satisfies the acceptance criteria.
5. `npm run build` in the affected repo.
6. Check H1/title/description/internal links.
7. Commit only task files; push.
8. Update progress: task, date, commit, build pages, next.
9. Report 5 lines.

## 5. Current priority

**Queue closed.** N1–N30 are complete. The last content unit shipped in N26; N27–N30 were
verification nights. There is no `Next` content task, because every item left in
`docs/network-closeout-2026-11.md` §6 needs evidence or a commercial decision — a supplier
datasheet, a registry check, a real test report, a packaging dieline, a sample-terms call —
before any page can change.

Standing rule for any future firing of the nightly job: **do not restart at N1 and do not add
pages to move a count.** Run the verification path only:

1. `npm run build` in all five repos (expect 131 built / 126 indexable).
2. `npm run audit:network` in `guotan` — N1 invariants, metadata, links, sitemap.
3. `npm run check:data` in `data.guotan`.
4. `npm run check:live` in `guotan` — host redirects and live/build parity.

A green run is a no-change night: record the result and stop. If a check fails, fix the
regression, not the gate.

N1 acceptance — shipped 2026-11-10 (`346092e`), re-verified 2026-12-05 (`89cb325`) and
2026-12-10:

- Contact names `Yancheng Xuanbao Environmental Technology Co., Ltd.` as the operating entity
  and explains `joanna@dinweys.com` as the sales desk on the shared `dinweys.com` domain. No
  mailbox or legal entity was invented.
- Homepage description 158 characters, one H1, title 53.
- `/request-quote/` inbound links: 4× per product page, 5× products hub, 4× homepage, 3–5× per
  service page.
- Exactly one `Service` node on `/private-label/`, `/oem/`, `/manufacturing/`, `/export/`,
  `/packaging/`.
- No `AggregateOffer`, `lowPrice`, `highPrice` or `InStock` in any build output; every product
  `Offer.url` is `/request-quote/`.
- `www` → apex 301 with the path preserved, verified live at the root and on `/export/`.

## 6. Reporting

```
N{id} {task}
- repo/files:
- build:
- H1/title/desc:
- links/schema:
- commit:
- next:
```
