# Verified data — lakeviewvillagetownhome.ca

Adopted 2026-12-22 from `fahadvscode/lakeviewvillage`. Source of the facts below is the repo's own
config (`lib/aura-config.ts`, `app/discovery-centre/page.tsx`, `app/page.tsx`) as deployed; the live
pages could not be re-read on 2026-12-22 because every non-Google request gets a Vercel Security
Checkpoint (HTTP 429). Google's crawler does get through — URL Inspection for `/discovery-centre`
returned `pageFetchState: SUCCESSFUL`, `crawledAs: MOBILE`, `Submitted and indexed`, verdict PASS.

## Project
- Name: Aura Lakeview Village (also written "Aura Towns", "Aura by Caivan")
- Builder: Caivan Communities
- Product: 2-storey stacked townhomes, 152 units in Phase 1
- Beds / baths / size: 2-3 bedrooms, 2-2.5 baths, 811-1,183 sq ft
- Plans: Birch 811 sq ft (2 bed, 2 bath) · Cedar 948 (2 bed, 2.5) · Maple 1,028 (3 bed, 2.5) · Oak 1,138 (3 bed, 2.5)
- Price: from the High $500,000s (the site's own estimate; the site prints a pricing disclaimer)
- Occupancy: anticipated summer 2027 (site says "subject to construction schedule")
- Parking: underground
- Community: Lakeview Village, 177 acres, City of Mississauga, Peel Region
- Site content `lastContentUpdate`: 2026-05-26

## Discovery Centre
- Lakeview Village Discovery Centre, 985 Jim Tovey Boulevard, Mississauga, ON L5E 0A8
- Hours: Mon-Thu 12-7pm, Sat-Sun 12-5pm, closed Friday
- Builders the page names as part of Lakeview Village: Caivan (Aura), Greenpark Group (Aquanova),
  Tridel (Harbourwalk), DECO, Opus Homes

## Claims that still need an outside source
- "4 minutes to Long Branch GO" — the site's own stat, no timetable or distance check on file.
- Occupancy "summer 2027" and prices are builder-side figures; confirm against Caivan before
  repeating them in a new section or FAQ.
- The website carries the disclaimer "Independent real estate website. Not affiliated with Caivan
  Communities."

## Rules of thumb used on every Ontario page
- New homes are enrolled with Tarion; the freehold statutory cap is $400,000.
- Ontario land transfer tax applies in Mississauga; there is no municipal land transfer tax outside
  Toronto, and the first-time buyer refund tops out at $4,000.
- Lakeshore West GO serves Port Credit and Long Branch stations; the Hurontario light rail is being
  built north from Port Credit.

## Domain note
`SITE_URL` is `https://lakeviewvillagetownhome.ca` (singular). An older `SEO-AUDIT-REPORT.md` records
the Vercel project as `lakeviewvillagetownhomes.ca` (plural) — the plural must 301 to the singular,
never the other way round. `seo-config.ts` builds every title from one `PRIMARY_KEYWORD`
("Aura Lakeview Village Townhomes"), which is why all page titles currently read alike.
