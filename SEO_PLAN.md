# Mamio SEO Plan

## Sprint 1 implemented

- Added indexable EN/TR feature pages for breastfeeding, baby feeding, diaper tracking, baby sleep, and baby health records.
- Added homepage internal links to the new SEO pages for crawl discovery.
- Updated postbuild generation so every SEO page gets localized static HTML, canonical tags, reciprocal hreflang tags, structured data, and sitemap entries.
- Added root-page browser language routing so visitors landing on `/` are sent to `/en/`, `/de/`, or `/tr/` based on their browser or laptop language preference.
- Verified with `npm run build` and `npm run lint`.

## Sprint 2 implemented

- Added a localized homepage guide section that links every existing EN/DE/TR blog article through normal anchors.
- Linked SEO feature pages to their most relevant localized blog guides, such as breastfeeding pages to side-balance and newborn-feed articles.
- Added postbuild static fallback internal links so generated home and feature HTML exposes tracker, guide, and support links before JavaScript runs.
- Verified with `npm run build` and `npm run lint`.

## Sprint 3 implemented

- Added localized EN/DE/TR landing pages for the next high-intent growth clusters: bottle feeding tracker, pumping tracker, mixed feeding tracker, tummy time tracker, vaccine/medication reminders, and growth/doctor visit reports.
- Connected the new cluster pages to the existing static generation flow so each gets canonical tags, reciprocal hreflang tags, structured data, fallback links, and sitemap entries.
- Linked the new tracker pages to the closest existing parent guides while leaving room for dedicated cluster articles.

## Sprint 4 implemented

- Added dedicated EN/DE/TR blog guides for bottle feeding logs, pumping output, mixed feeding routines, tummy time progress, vaccine/medication reminders, and growth/doctor visit reports.
- Updated feature-to-guide relationships so the new landing pages surface their matching articles and broad feeding/health/care pages expose stronger cluster coverage.
- Added static guide-to-tracker links in generated blog HTML, creating crawlable internal links from every new article back to its matching landing page.

## Sprint 5 implemented

- Added six long-tail EN/DE/TR guides: cluster feeding, how often to breastfeed a newborn, wet/dirty diaper counts, baby wake windows, starting solids and allergen logging, and a pediatrician visit checklist (`src/blog-content-extra.js`). The blog now has 17 guides x 3 languages.
- Added a crawlable guides hub per language (`/en/blog/`, `/de/blog/`, `/tr/blog/`) with `CollectionPage`/`ItemList`/`BreadcrumbList` structured data.
- Articles now carry `BreadcrumbList`, `author`, `image`, `dateModified`, a "keep reading" block of related guides, and a link back to the hub.
- Blog and hub sitemap entries now include reciprocal `hreflang` alternates.
- The homepage shows the six newest guides plus a "View all guides" link instead of dumping every article.

## Sprint 6 implemented

- Site now ships in all 28 app languages (en, de, tr plus es, fr, it, pt, pt-br, nl, sv, pl, cs, ro, el, ru, uk, ar, he, hi, bn, th, vi, id, sw, ja, ko, zh-hans, zh-hant). Every language has the homepage, 12 tracker landing pages, the guides hub, and all 17 guides: 872 sitemap URLs with reciprocal `hreflang`.
- `src/locale-registry.js` is the single source of truth (URL code, `hreflang`, `og:locale`, `dir`). Translations live in `src/locales/<code>/` and are wired in `src/locales/index.js`.
- `node scripts/validate-locales.mjs` checks every language against the English source (shape, slugs, date, title/description length). `node scripts/export-i18n-source.mjs <dir>` exports the English source for translators.
- Arabic and Hebrew render right-to-left (`dir="rtl"` on generated pages and in the app); the header uses a language dropdown; the root redirect maps browser tags (zh-TW, zh-CN, pt-BR, iw) to the right URL.
- Translations are model-written transcreations. Have a native speaker review at least the top markets before relying on them for rankings.
- Known gaps: screenshots fall back to the English set for new languages; `/privacy/`, `/terms/`, `/support/` stay English-only.

## Sprint 7 implemented

- Seven landing pages for features added to the app, in all 28 languages (`src/seo-pages-new.js` for en/de/tr, `src/locales/<code>/seo.js` for the rest): milestones and first words, WHO growth percentiles, tooth chart, potty training, baby exercises and massage, Apple Watch and widgets, several babies. Every claim was checked against the app code (Pro-only and iOS-only parts are named). 1068 sitemap URLs.
- Infrastructure for researched articles (`src/articles/`): one file per article with en, de, fr, pt-br, tr, a `sources` list and a `reviewed` date, rendered as a Sources block and as `citation`/`dateModified` in Article structured data. Posts may now exist in only some languages; sitemap, hreflang, hubs, related posts and the home guide list skip missing languages. `node scripts/check-article.mjs <id>` checks one article; `validate-locales.mjs` checks all of them.
- The first ten articles are drafted but not published: their sources still need to be opened and checked against the official pages.

## Next SEO priorities

1. Submit and monitor Search Console
   - Verify `mamio-baby-tracker.com` in Google Search Console.
   - Submit `https://mamio-baby-tracker.com/sitemap.xml`.
   - Check indexing, crawl errors, Core Web Vitals, and top queries weekly during launch.

2. Improve localized landing pages
   - Native-speaker review of the machine-written translations, starting with es, fr, pt-br, ja, ko, ar.
   - Localized App Store screenshots per language (currently English fallback).

3. Build keyword-focused content clusters
   - Add secondary long-tail guides for breastfeeding timer, bottle amounts by age intent, pumping schedule support, and medication log exports (cluster feeding, wake windows, wet diapers, solids, and doctor visit checklist are done).
   - Add more cross-links between sibling guides inside the same cluster once article volume grows.
   - Keep medical/developmental language careful: Mamio records observations and reminders; clinicians provide advice.

4. Improve conversion signals
   - Add store badges or platform-specific download sections once both App Store and Google Play pages are final.
   - Add App Store rating/review snippets only if they are accurate and can be kept current.
   - Add support, privacy, and offline-data claims consistently on every high-intent landing page.

5. Measure technical quality
   - Keep screenshots compressed and verify LCP image weight after each redesign.
   - Test mobile layout, structured data, canonical tags, and reciprocal `hreflang` after every build.
   - Avoid thin pages: every new SEO page should answer a real parent search intent with useful, non-medical-advice content.

## Launch foundation

- Point `mamio-baby-tracker.com` to the static host and force HTTPS.
- Publish the localized routes: `/` as x-default, plus `/en/`, `/de/`, and `/tr/`.
- Keep the existing `hreflang`, canonical tags, `robots.txt`, and `sitemap.xml` in sync when new languages or pages are added.
- Keep the App Store URL wired into the main CTA, footer link, and SoftwareApplication structured data.

## Core keyword map

- English: `baby feeding tracker`, `breastfeeding tracker`, `baby care tracker`, `diaper tracker`, `offline baby tracker`.
- German: `Baby Tracker`, `Still Tracker`, `Baby Pflege App`, `Windel Tracker`, `Baby Schlaf Tracker`.
- Turkish: `bebek takip uygulaması`, `emzirme takip uygulaması`, `bebek bakım takibi`, `bez takip uygulaması`, `bebek uyku takibi`.

## Page plan

- Homepage: broad product positioning, privacy, screenshots, Free vs Pro, language support.
- `/features/breastfeeding-tracker/`: breastfeeding timer, left/right side, side balance, missed sessions.
- `/features/baby-care-timeline/`: bottles, diapers, solids, sleep, pumping, and daily timeline.
- `/features/health-growth/`: growth, vaccines, symptoms, medication, doctor visits, PDF reports.
- `/privacy/`: offline-first data ownership, local storage, no account required.
- `/support/`: FAQ, export reports, subscription basics, and contact.

## Content plan

- Publish 3 to 5 practical articles per language around parent search intent:
  - "How to track newborn feeds without overthinking it"
  - "Breastfeeding side balance: what to record and why"
  - "When diaper color should be monitored"
  - "Preparing a baby health report for a doctor visit"
- Keep medical language careful: explain that Mamio helps record care events and does not replace medical advice.

## Technical SEO checklist

- Keep each localized route self-canonical.
- Add reciprocal `hreflang` entries for every translated page.
- Use one clear H1 per page and descriptive H2 sections.
- Compress screenshots and add descriptive alt text.
- Submit the sitemap in Google Search Console after DNS is live.
- Monitor indexed pages, Core Web Vitals, image weight, and search queries monthly.

References:

- Google SEO Starter Guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Google localized versions / hreflang: https://developers.google.com/search/docs/specialty/international/localized-versions
- Google structured data introduction: https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data

## MEN-130 (2026-11-04)

- Fact-checked the parked article drafts with the health-article-factcheck skill (one fresh agent each, every source opened). Published in en, de, fr, pt-br, tr: baby massage, milestones by age, first words, growth percentiles, teething, twins. Review notes: `docs/article-reviews/`.
- Not published: `crawling-development` (no openable fr/tr local official source), `night-waking-sleep-regression` (pt-br/tr claims unverified, SBP and Turkish ministry hosts returned 403). Original drafts remain on `origin/drafts/unverified-articles`.
- Still open: `baby-fever-when-to-worry`, `potty-training-readiness`; translating the verified articles to the other 23 languages (needs `articleLangs`/`sourceLabels` extension and local official sources per language).

## MEN-134 (2026-11-07)

- Four teething/dental guides from the MEN-132 research, fact-checked with health-article-factcheck (fresh agent each, sources opened), published in en, de, fr, pt-br, tr: `teething-remedies-what-to-avoid`, `brushing-baby-teeth-fluoride-by-age`, `baby-first-dentist-visit`, `teething-fever-or-illness`. Reviews: `docs/article-reviews/`.
- The fifth topic (teething timeline by month) is already owned by `teething-timeline` (MEN-130); not duplicated.
- Known gaps (see each review's open questions): TR has no national ministry page for most topics (regional ministry hospital pages used); BR has no fever red-flag page (NHS attributed); HAS fluoride doc is 2010.

## MEN-256 (2026-11-13)

- Three age-staged potty-training guides (demand test for the potty-tracker idea, source MEN-254), in en, de, fr, pt-br, tr. Each links to the `potty` landing page and the two siblings. Reviews: `docs/article-reviews/`.
  - `potty-training-readiness` (18 mo to 3 y): "when to start potty training"
  - `how-to-potty-train-toddler` (2 to 3 y): "potty training" / "toilet training"
  - `night-time-potty-training` (3 to 5 y): "night time potty training"
- `featureBlogPostIds.potty` lists the three first.
- Outcome: Search Console impressions (or PostHog pageviews) for the 15 URLs >= 100 by 2026-12-04.

## MEN-993 (2026-11-18)

- Three feeding long-tail guides in en, de, fr, pt-br, tr. Each links to its tracker landing page. Reviews: `docs/article-reviews/`.
  - `bottle-amounts-by-age` (`bottleFeeding`): "how much formula by age"
  - `pumping-schedule` (`pumping`): "pumping schedule"
  - `how-long-breastfeeding-session` (`breastfeeding`): "how long should a breastfeed last"
- `featureBlogPostIds` bottleFeeding, pumping, breastfeeding start with them; all three also in `feeding`.
- Outcome: Search Console impressions (or PostHog pageviews) for the 15 URLs >= 100 by 2026-12-18.

## MEN-1024 (2026-11-19)

- Three solid-food guides in en, de, fr, pt-br, tr, all linked from the `feeding` landing page. Reviews: `docs/article-reviews/`.
  - `when-to-start-solids`: "when to start solid foods"
  - `solid-food-amounts-by-age`: "how much solid food by age"
  - `baby-led-weaning-vs-purees`: "baby led weaning vs purees"
- `featureBlogPostIds.feeding` lists them after `newborn-feeds`. No allergen/honey/choking articles (DE-only guides already exist).
- Outcome: Search Console impressions (or PostHog pageviews) for the 15 URLs >= 100 by 2026-12-19.

## MEN-1054 (2026-11-21)

- Three guides in en, de, fr, pt-br, tr. Reviews: `docs/article-reviews/`.
  - `how-much-sleep-baby-needs-by-age` (`sleep`): "how much sleep does a baby need"
  - `baby-fever-when-to-call-doctor` (`health`): "baby fever when to call the doctor"
  - `baby-spit-up-vs-vomiting-reflux` (`feeding`): "baby spit up vs vomiting"
- Only 3 of 5 requested: each needs a fully sourced 5-locale fact-check.
- Outcome: Search Console impressions (or PostHog pageviews) for the 15 URLs >= 100 by 2027-01-20.

## MEN-1480 (2026-11-28)

- 3 of 5 guides published in en, de, fr, pt-br, tr. Reviews: `docs/article-reviews/`.
  - `baby-constipation-signs-when-to-call` (`diaper`): "baby constipation when to call doctor"
  - `diaper-rash-care-when-to-call` (`diaper`): "diaper rash treatment when to see doctor"
  - `when-can-babies-drink-water` (`feeding`): "when can babies drink water"
- Held back: `breast-milk-storage`, `baby-room-temperature-sleep` (de claims rest on kindergesundheit-info.de, HTTP 502). Draft + review in `docs/article-reviews/unpublished/`; re-check de when the host is up.
- Outcome: Search Console clicks for the 15 URLs by 2027-01-27.

## MEN-1639 (2026-12-05)

- 5 guides in en, de, fr, pt-br, tr. Reviews: `docs/article-reviews/`.
  - `breast-milk-storage` (`pumping`, `breastfeeding`): "breast milk storage guidelines" (held from MEN-1480, de now verified)
  - `baby-room-temperature-sleep` (`sleep`): "baby room temperature for sleep" (held from MEN-1480, de now verified)
  - `newborn-jaundice-when-to-call` (`health`): "newborn jaundice when to call doctor"
  - `umbilical-cord-stump-care` (`health`): "umbilical cord stump care"
  - `how-often-to-bathe-newborn` (`health`): "how often to bathe a newborn"
- No search-volume data behind the topic picks.
- Outcome: Search Console clicks for the 25 URLs by 2027-02-03.


## MEN-4525 (2026-12-24)

- 4 guides in en, de, fr, pt-br, tr. Sources per language in each article file, opened 2026-12-24.
  - `safe-sleep-for-babies` (`sleep`): "safe sleep for babies"
  - `breastfeeding-latch-and-positions` (`breastfeeding`, `feeding`): "breastfeeding positions and latch"
  - `baby-sun-protection` (`health`): "can babies wear sunscreen"
  - `baby-diarrhea-dehydration-when-to-call` (`diaper`, `health`): "baby diarrhea when to call doctor"
- Sunscreen, sun-age limit, room temperature and diarrhoea thresholds differ by country; each language follows its local source.
- No search-volume data behind the topic picks. No clinician or native-speaker review.
- Outcome: Search Console clicks for the 20 URLs by 2027-02-22.

## MEN-4562 (2026-12-26)

- 5 guides in en, de, fr, pt-br, tr. Each locale cites three opened public health sources; records complement official documents. No treatment or vaccine schedule inferred from an app.
  - `baby-medication-log-for-doctor` (`health`, `reminders`, `reports`): "baby medication log for doctor"; Mamio Pro health PDF export.
  - `baby-vaccine-record-checklist` (`reminders`, `health`): "baby vaccine record checklist"; official vaccine card remains proof.
  - `baby-growth-measurement-record` (`growthPercentiles`, `health`, `reports`): "baby growth measurement record"; clinician interprets curves.
  - `baby-food-reaction-diary` (`feeding`): "baby food reaction diary"; notes support clinical assessment.
  - `newborn-screening-results-checklist` (`health`): "newborn screening results checklist"; official result and follow-up remain with care team.
- Topic selection: five distinct recordkeeping intents; existing guides cover clinical signs, feeding amounts and broad visit preparation.
- Outcome: GSC clicks for the 25 new URLs by 2027-02-24.

## Topic backlog (added MEN-4741, 2027-01-02)

Narrow intents tied to a tracker page (GSC: narrow topics rank 7-10, broad health 50-80). No search-volume data. Deduped against existing slugs.

- `baby-hunger-cues` (`breastfeeding`, `feeding`): "baby hunger cues" (done, MEN-4741)
- `how-to-burp-a-baby` (`bottleFeeding`): "how to burp a baby" (done, MEN-4741)
- `newborn-weight-loss-and-regain` (`growthPercentiles`): "newborn weight loss" (done, MEN-4741)
- `how-to-prepare-baby-formula` (`bottleFeeding`): "how to prepare formula"
- `is-baby-getting-enough-milk` (`breastfeeding`): "is my baby getting enough milk"
- `cleaning-baby-bottles` (`bottleFeeding`): "how to sterilise baby bottles"
- `waking-newborn-to-feed` (`feeding`): "should I wake my newborn to feed"
- `combining-breast-and-bottle` (`mixedFeeding`): "how to introduce a bottle"
- `baby-hiccups` (`feeding`): "baby hiccups"
- `newborn-nail-care` (`health`): "how to cut baby nails"

## MEN-4741 (2027-01-02)

- 3 of 5 guides in en, de, fr, pt-br, tr (run time limit). Reviews: `docs/article-reviews/`.
  - `baby-hunger-cues` (`breastfeeding`, `feeding`): "baby hunger cues"
  - `how-to-burp-a-baby` (`bottleFeeding`, `feeding`): "how to burp a baby"
  - `newborn-weight-loss-and-regain` (`growthPercentiles`): "newborn weight loss"
- Rest of the topic backlog above stays open. No clinician or native-speaker review.
- Outcome: GSC clicks for the 15 new URLs by 2027-03-03.
