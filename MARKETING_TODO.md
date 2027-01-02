# mamioWeb marketing backlog

Skills for every task: see the web rules in the shared AGENTS.md (`ecc:seo` always; `ecc:article-writing` + `ecc:brand-voice` for copy).

## Done
- [x] MEN-4741: 3 guides (hunger cues, burping, newborn weight loss; en, de, fr, pt-br, tr).
- [ ] MEN-4741 outcome check by 2027-03-03: GSC clicks for the 15 new URLs.
- [x] MEN-4562: 5 recordkeeping guides (medication, vaccines, growth, food reactions, newborn screening; en, de, fr, pt-br, tr).
- [ ] MEN-4562 outcome check by 2027-02-24: GSC clicks for the 25 new URLs.
- [x] MEN-4525: 4 articles (safe sleep, breastfeeding latch, sun protection, diarrhoea; en, de, fr, pt-br, tr).
- [ ] MEN-4525 outcome check by 2027-02-22: GSC clicks for the 20 new URLs.
- [x] MEN-256: 3 potty-training articles (en, de, fr, pt-br, tr), linked from the potty landing page.

- [x] MEN-993: 3 feeding long-tail articles (bottle amounts by age, pumping schedule, how long a breastfeed lasts; en, de, fr, pt-br, tr), linked from the bottle-feeding, pumping and breastfeeding landing pages.

- [x] MEN-1024: 3 solid-food articles (when to start solids, amounts by age, baby-led weaning vs purees; en, de, fr, pt-br, tr), linked from the feeding landing page.

- [x] MEN-1054: 3 guides (baby sleep needs by age, fever when to call the doctor, spit-up vs vomiting; en, de, fr, pt-br, tr), linked from the sleep, health and feeding landing pages.

- [x] MEN-1639: 5 guides (breast milk storage, room temperature for sleep, newborn jaundice, umbilical cord care, newborn bathing; en, de, fr, pt-br, tr), linked from the pumping, breastfeeding, sleep and health landing pages.

- [x] Home page redesign (28 languages): the app's Left/Right switch as the page, live in the hero; no-JS home now carries lead, features and store links.

## Open
- [ ] Landing pages (`FeaturePage`) still use the old look; restyle to match the new home.
- [ ] Home bundle is ~5 MB JS (all languages and articles in one chunk); split per language.
- [ ] Home shows English app screens outside en/de/tr; needs `scripts/import-app-screenshots.sh` run.
- [ ] MEN-4485 outcome check by 2027-02-06: 5 fixed prompts x3 in ChatGPT, count Mamio mentions (llms.txt + app schema sameAs).
- [ ] MEN-1639 outcome check by 2027-02-03: GSC clicks for the 25 new URLs.
- [ ] Clinician look at MEN-1639 FR notes: 2-month cord separation limit; sun-through-window jaundice mention.
- [ ] MEN-1549: THIN prerendered landing HTML (436 URLs, 95-149 words); add real body copy in the postbuild template.
- [ ] MEN-1547 outcome check by 2026-12-29: seo-crawl FATAL+REVENUE count (health log) and GSC clicks for retitled pages.
- [x] MEN-1480: 3 articles (constipation, diaper rash, babies and water; en, de, fr, pt-br, tr). Held two (de source down) published in MEN-1639.
- [ ] MEN-1480 outcome check by 2027-01-27: GSC clicks for the 15 new URLs.
- [ ] MEN-1054 outcome check by 2027-01-20: Search Console impressions (or PostHog pageviews) for the 15 new article URLs >= 100.
- [ ] MEN-1024 outcome check by 2026-12-19: Search Console impressions (or PostHog pageviews) for the 15 new solid-food article URLs >= 100.
- [ ] MEN-993 outcome check by 2026-12-18: Search Console impressions (or PostHog pageviews) for the 15 new feeding article URLs >= 100.
- [ ] MEN-256 outcome check by 2026-12-04: Search Console impressions (or PostHog pageviews) for the 15 potty article URLs >= 100. Source: MEN-254.
- [ ] Verify `mamio-baby-tracker.com` in Search Console and submit `sitemap.xml`.
- [ ] Native-speaker review of machine-written landing page translations (es, fr, pt-br, ja, ko, ar first).
- [ ] Translate verified articles to the other 23 languages (extend `articleLangs`/`sourceLabels`; needs local official sources).
- [ ] Add the teething articles to `featureBlogPostIds.teething` (pre-existing gap).
- [x] Long-tail guide: medication log exports (MEN-4562; Mamio Pro PDF report, official prescription remains primary).

See `SEO_PLAN.md` for the audit and history.
