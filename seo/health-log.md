# SEO health log

## 2026-11-24
Crawl (1184 URLs, 594 issues): FATAL 0 · REVENUE 441 (THIN 438, dup title 1, dup desc 2) · FLUFF 153.
GSC: not queried (no access check run this pass).
Fixed: trimmed over-long home meta descriptions (en, tr, pt, ro, uk, id, sw).
Not issues (crawler artifacts): fr/uk/ja "short" descriptions and fr duplicate description (apostrophe truncates the crawler's regex; real descriptions are full and distinct); `/` vs `/en/` same title/description (root is x-default, own canonical); `/impressum/` not in sitemap (noindex by design).
Left: THIN prerendered landing pages (~100-145 words, 438 URLs; needs a content-template change), CJK descriptions under 50 chars (normal for CJK), blog titles 71-77 chars (52), native review of translations.

## 2026-12-01
Crawl (1199 URLs, 561 issues): FATAL 0 · REVENUE 438 (THIN 436, dup title 1, dup desc 1) · FLUFF 123 (title 52, desc length 70, not-in-sitemap 1). No regressions vs 11-24.
GSC: token OK, site list empty (service account not added to the property) → skipped.
Fixed (verified in built HTML): blog titles >70 chars 52→0 (45 by dropping the brand suffix in `postbuild.mjs`, 7 rewritten); 10 over-long fr/de/el/tr/pt-br descriptions and the short /support/ description.
Not issues: `/` vs `/en/` same title/description (x-default); `/impressum/` noindex by design; CJK descriptions under 50 chars.
Left: THIN landing HTML (436, MEN-1549); GSC access for the service account; native review of translations.

## 2026-12-15 (MEN-1724)
Crawl (1224 URLs, 494 issues): FATAL 0 · REVENUE 434 (THIN 432, dup title 1, dup desc 1) · FLUFF 60 (desc length 59, not-in-sitemap 1). No regressions vs 12-01 (THIN 436→432).
GSC: OK now (sc-domain:mamio-baby-tracker.com, siteRestrictedUser). 2026-11-15..12-12: 4 clicks, 4389 impressions.
Page-2 (pos 8-20, ≥20 impr): en `when-to-start-solid-foods` ("when to start solids" pos 9.6, 47 impr) already answers query in title+intro, no edit. cluster-feeding blogs (vi, sv, cs, ro, ja) pos 9-11: localized, no fix this run. de `/still-tracker/` "still tracker" pos 8.7.
Low CTR: only brand query "mamio" on locale homes (pos 4-6, 0 clicks): brand SERP, not a title problem.
Fixed: nothing (log only).
Left: THIN landing HTML (432, MEN-1549); native review of translations; CJK short descriptions (normal); `/` vs `/en/` dup (x-default); `/impressum/` noindex by design.

## 2026-12-19 (MEN-4414)
Crawl (1224 URLs, 494 issues): FATAL 0 · REVENUE 434 (THIN 432, dup title 1, dup desc 1) · FLUFF 60 (desc length 59, not-in-sitemap 1). Identical to 12-15, no regressions.
GSC: OK. 2026-11-19..12-16: 5 clicks, 4476 impressions.
Page-2 (pos 8-20, ≥20 impr): same set as 12-15 (en solids pos 8-9.6 already answers query; cluster-feeding blogs vi/cs/ro/ja/uk/sv pos 9-12; de still-tracker 8.7). Localized already, no edit.
Low CTR: brand query only. Not a title problem.
Fixed: nothing (log only).
Left: THIN landing HTML (432, MEN-1549); native review of translations; CJK short descriptions (normal); `/` vs `/en/` dup (x-default); `/impressum/` noindex by design.

## 2026-12-27 (MEN-4557)
- Crawl: 1269 URLs. FATAL 0 · REVENUE 430 · FLUFF 60
- GSC: 133 clicks · 10955 impr | 2026-11-27..2026-12-24
- Fixed: nothing
- Left: 1) MEN-1549 THIN 428 2) `/`/`/en/` duplicate title/description (x-default) 3) CJK short descriptions 4) `/impressum/` noindex
- Crawl detail: THIN 432→428; duplicate title 1, description 1; short descriptions 59; `/impressum/` 1. No new regression.
- Page 2: 7 query/page rows (≥20 impr, position 8–20): cluster feeding ja/cs/ro/sv/vi; wake windows el/vi. vi cluster 67 impr; vi wake 27.
- No rewrite: query intent already in title/H1/intro; zero-CTR, high-position rows are brand queries. GSC site totals from daily, not truncated query rows.

## 2026-12-27 (MEN-4592)
- GSC: page indexing 1143 indexed · 92 not (redirect 10, noindex 1, discovered 70, crawled 10, duplicate canonical 1)
- Fixed: `/` canonical + home x-default → `/en/`, `/` out of sitemap (Google had chosen `/` over `/en/`)
- Left: 1) MEN-1549 THIN 2) discovered 70 (Google-side)

## 2027-01-02 (MEN-4730)
- Crawl: 1268 URLs. FATAL 0 · REVENUE 428 · FLUFF 61
- GSC: 143 clicks · 11467 impr | 2026-12-02..2026-12-29
- Fixed: title/H1/intro answer query: /vi/blog/bu-don-cluster-feeding-nen-ghi-gi/, /vi/blog/khung-gio-thuc-cua-be/, /ja/blog/cluster-feeding-what-to-log/
- Left: 1) MEN-1549 THIN 428 2) other page-2 rows (SEO queue) 3) CJK short descriptions
- Page 2 before: vi cluster 64 impr pos 9.0; vi wake 29 pos 8.4; ja cluster 43 pos 9.4.
- Not issues: `/` not in sitemap (MEN-4592); `/impressum/` noindex by design.
