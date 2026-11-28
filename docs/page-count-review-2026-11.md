# Main-site page-count review — N20 (2026-11-28)

Scope: `guotan` main site only. Sub-sites unchanged.

## Starting point

25 indexable pages after N19. The 12-night plan's target is 30–35 indexable pages, with the
condition "only pages with a real query and evidence plan; no filler".

## Where the 25 pages sat

| Cluster | Pages |
|---|---|
| Commercial services | `/private-label/`, `/oem/`, `/manufacturing/`, `/export/`, `/packaging/`, `/testing/` |
| Products | 4 category pages + `/products/` |
| Conversion | `/request-quote/`, `/request-sample/`, home |
| Editorial | 4 pillars + `/knowledge/` gateway |
| Trust | `/about/`, `/contact/`, `/compliance/`, `/editorial-standards/`, `/privacy/`, `/terms/` |

The missing intake was not another product page. It was the layer between "I have a requirement"
and "I have a specification": size choice, application fit, material comparison, supplier
qualification and vocabulary. Each of those has a real query, an existing record behind it, and no
need for a new claim.

## Pages added (5)

| URL | Query intent | Evidence plan | Words |
|---|---|---|---|
| `/charcoal-cube-sizes/` | "charcoal cube sizes", "25mm vs 26mm vs 27mm", "charcoal size tolerance" | Three supplier-declared size records (nominal dimension + pieces/kg), piece-volume arithmetic, existing ASTM records on the 25 mm product. Tolerance stated as an open field, not a standard. | 1,759 |
| `/applications/` | "charcoal for hookah", "BBQ charcoal", "incense charcoal" | Two data application records, four product records including the RB33 tablet and SI87 bar, testing methods for odour/burn/ash. BBQ stated as an open category with no supplier record. | 1,442 |
| `/suppliers/` | "charcoal suppliers China", "how to verify a charcoal supplier" | Live directory state (8 supplier profiles: 3 Supplier Reported, 5 Unverified, 0 Verified), the four status definitions, the qualification sequence. No individual supplier is recommended. | 1,390 |
| `/coconut-shell-vs-bamboo-charcoal/` | "coconut shell vs bamboo charcoal", "which charcoal burns longer" | The 25 mm coconut record and three FireMax bamboo records side by side, with the format confound and the missing bamboo fixed-carbon/calorific values stated explicitly. | 1,696 |
| `/charcoal-glossary/` | "charcoal glossary", "what is fixed carbon", "what is a COA" | 40 definitional terms drawn from the specification records, testing methods and shipping pages already published; `DefinedTermSet` JSON-LD. No product claim. | 1,322 |

Result: **30 indexable pages**, 31 built (30 + 404), 30 sitemap URLs.

## Pages considered and rejected

| Candidate | Why not |
|---|---|
| `/charcoal-price/` | No real offer exists. A price page would either publish a number the business cannot honour or restate "request a quote" in 1,000 words. The knowledge hub already covers price drivers. |
| `/certificates/` | No certificate is on file for any supplier. A page about certificates without a document is a trust claim without evidence. |
| `/case-studies/` | No client consent and no anonymised order records. Fabricating either would break the network rule. |
| `/markets/{us,eu,gulf}/` | Destination rules change and the EUDR/GPSR position is already caveated. Per-market pages would need legal review, not copywriting. |
| `/charcoal-grades/` | The coconut pillar already defines what "grade" means and why no formal hookah grade standard exists. A second page would compete with it. |
| `/quality-control/` | The manufacturing page already runs the six QC gates with their records. A second page would restate it. |
| Additional product categories (lump, shisha flavours, electric burner) | No record and no supplier evidence. Adding a category page would create a thin page and a false impression of range. |

## Internal linking

- Footer gains five links: cube sizes and coconut-vs-bamboo under Products; applications under
  Sourcing; supplier directory and glossary under Quality & Data.
- Homepage product-database section gains four reference cards.
- Products hub links the size guide, application guide and comparison from the "choose by what you
  know" section.
- Coconut and hookah product pages link the size guide from their size-class sections.
- Manufacturing links the supplier directory guide from the qualification paragraph.
- Knowledge gateway links all five new pages.
- Every new page links `/request-quote/`; the glossary and applications pages also link
  `/request-sample/`.

## Metadata and schema

| Page | Title | Description | H1 | H2 | JSON-LD |
|---|---:|---:|---:|---:|---|
| `/charcoal-cube-sizes/` | 43 | 149 | 1 | 10 | BreadcrumbList, Organization, WebPage, FAQPage |
| `/applications/` | 46 | 154 | 1 | 10 | BreadcrumbList, Organization, WebPage, FAQPage |
| `/suppliers/` | 43 | 160 | 1 | 9 | BreadcrumbList, Organization, WebPage, FAQPage |
| `/coconut-shell-vs-bamboo-charcoal/` | 32 | 152 | 1 | 11 | BreadcrumbList, Organization, Article, FAQPage |
| `/charcoal-glossary/` | 39 | 145 | 1 | 6 | BreadcrumbList, Organization, WebPage, DefinedTermSet |

No `Offer`, `price` or `availability` node is emitted on any new page. The glossary's
`DefinedTermSet` contains definitions only.

## What the count does not buy

Five pages do not create five new sources of evidence. The new pages organise and explain records
that already existed; where a field is missing (26/27 mm chemistry, bamboo fixed carbon, BBQ supplier
records, size tolerances, supplier documents) the page says so. The remaining gap to a genuinely
deeper site is document-driven, not page-driven: a supplier datasheet, a measured batch or a real
report would improve more than another URL.
