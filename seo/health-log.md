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
