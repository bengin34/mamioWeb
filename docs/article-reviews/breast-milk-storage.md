# breast-milk-storage: fact-check 2026-12-05

## 2026-12-05 re-check (German pages back)
Sources opened: 16 in total (14 on 2026-11-28 plus kindergesundheit-info.de x2). Claims restored: 8. Still removed: 2 (Kita name label; funnel size help by midwife). All 16 source URLs of the article re-requested: 15 returned 200 to curl; CDC refused curl (403), it opened via WebFetch.
Spot-check of other languages: CDC page re-read, time limits unchanged. The rest were checked for HTTP status only, their text was not re-read.

K1 = https://www.kindergesundheit-info.de/themen/ernaehrung/alltagstipps/stillen/hygiene-bei-muttermilch/
K2 = https://www.kindergesundheit-info.de/themen/ernaehrung/alltagstipps/stillen/berufstaetigkeit/ (supports: keep pumped milk cooled at work and on the way home)

| Lang | Restored claim | Quote (K1) | Status |
|---|---|---|---|
| de | 25-32 °C max 4 h | "Bei 25 bis 32 °C sind es maximal 4 Stunden." | restored |
| de | Gefrierfach -15 °C max 2 wk | "die Gefrierfächer im Kühlschrank (-15 °C) nur für eine Lagerung von maximal 2 Wochen" | restored |
| de | Cool bag 24 h at 15 °C; precool, keep shut | "bei 15 °Celsius bis zu 24 Stunden transportiert werden. Die Milch möglichst vorkühlen und die Kühltasche beim Transport nicht öffnen" | restored |
| de | Unsuitable containers; sturdy closed bags | "Eisbeutel oder normale Tiefkühlbeutel ... eignen sich deshalb nicht"; "Marmeladengläser oder Babybreigläser sollten nicht verwendet werden"; "stabil und gut verschlossen" | restored |
| de | Date, smudge-proof | "wischfest auf den Muttermilchflaschen bzw. -beuteln vermerkt" | restored |
| de | Swirl gently | "Ein leichtes Schwenken der Flasche hilft das eventuell aufgerahmte Fett zu verteilen." | restored |
| de | Microwave heats unevenly | "wegen der ungleichmäßigen Erhitzung keinesfalls in der Mikrowelle" | restored |
| de | Pump prescription, only if mother or baby ill | "Wenn Sie oder ihr Baby krank sind ... Rezept ... In diesem Fall werden die Kosten ... übernommen." | restored (with condition) |

## First pass 2026-11-28 (de "removed" rows superseded above)

Sources opened: 14 (kindergesundheit-info.de x2 returned HTTP 502 in WebFetch and curl, so they are NOT verified and were dropped; web.archive.org blocked). Claims checked: ~95. Changed: 17. Removed: 9.

## Claims by language
| Lang | Claim | Source | Status |
|---|---|---|---|
| en | CDC room 4 h <=77F; fridge 4 d; freezer ~6 mo best, 12 acceptable; cooler 24 h; thaw oldest first; thawed in fridge 24 h; warmed/room temp 2 h; never refreeze; never microwave; not in door; swirl; wrist; leftovers 2 h | CDC "handling breastmilk": "At room temperature (77°F or colder) for up to 4 hours." | ok |
| en | NHS fridge 8 d at 4C or lower at back, 3 d if unsure/5-10C; ice compartment 2 wk; freezer 6 mo at -18C; cool bag 24 h; no room-temp limit | NHS "Expressing and storing breast milk" | ok |
| en | NHS: sterilised container, label/date, small quantities, thermometer, defrost slowly in fridge, jug of warm water, use straight away, gentle shake, cold from fridge OK, hot spots, 1 h after baby drank, helpline 0300 100 0212, hospital staff | NHS page: "Use it straight away." etc. | ok |
| en | "CDC and NHS both say not to heat on the stove" (CDC page only says microwave) | CDC | rewritten (per-body attribution) |
| en | "Ask one of these people which limit applies" | no page states it | removed |
| de | Fridge 4-6C 4 d; room 15-25C 6-8 h then use; freeze if needed after 3+ days; cool at once; -18C 6 mo (12 acceptable); thaw 12 h fridge / 1-4 h room / water max 37C then 2 h; thawed 2 d, no refreeze; 2-3 cm space; meal portions; label date; back wall not door; warm 37C; cold OK; no microwave; leftovers 2 h; add chilled to frozen, refreeze at once; hand expression help | gesund-ins-leben.de: "Frische Muttermilch hält sich im Kühlschrank bei 4 bis 6 °C für 4 Tage." | ok |
| de | 25-32C max 4 h; Gefrierfach -15C 2 wk; Kühltasche 24 h at 15C | only kindergesundheit-info.de (not opened) | removed |
| de | Unsuitable containers (Gefrierbeutel, Eisbeutel, jam jars); sturdy closable bags; Kita name; wischfest; precool and keep bag shut; "schwenken"; microwave "heats unevenly"; pump on prescription paid by Krankenkasse; funnel size help by midwife | not on GiL page (or only K) | removed / rewritten to what GiL says (bags single-use, Kühlbox mit Akkus, funnel attachment named) |
| de | Source list | K pages not opened | removed; only GiL remains (see verdict) |
| fr | 4 h at 20-25C; 48 h at +4C; 4 mo at -18C; freeze at once; wash hot water + dish soap, no sterilising; 60-100 ml; date and time; cold chain; thaw >=6 h fridge or bain-marie; never refreeze; no microwave; forearm; warmed within 30 min; out of fridge within 1 h; opened bottle discarded; pump rental partial refund | 1000-premiers-jours.fr "Recueillir et conserver son lait" | ok |
| fr | 60/90 ml, wait ~1 month; 37C, max 40C bottle warmer, swirl no shaking; nursery discard after 1 h | Santé.fr "Allaiter et travailler" | ok |
| fr | Preterm: fridge not beyond 2 days; neonatology teams help | Santé.fr preterm page ("avant son acheminement" not on page) | rewritten |
| fr | "These professionals can also answer your questions; ask before giving milk" | not stated | removed |
| pt-br | Fridge 12 h; freezer 15 d; donation 10 d to milk bank; first collection; glass jars, boil 15 min, two fingers; label; bain-marie off heat; thawed 12 h fridge; no boil/microwave; ~40C; wrist; discard leftovers; 30-40 min out; Florianópolis support | MS news page + HU-UFSC | ok |
| pt-br | SBP: ~20 min boiling, no thaw at room temp, no refreeze, thawed up to 24 h, cup/spoon | SBP PDF (pdftotext) | ok (flagged as older doc, article keeps 12 h) |
| tr | Room 4 h (16-29 / 19-26 / 25C); fridge 4 d; freezer 6 mo; cooler 24 h; date+time; thaw in fridge; thawed 1 h room / 24 h fridge; no stove/microwave heating; warm in hot water; Şarkışla bebek bakım odası/gebe okulu | Şiran, Şarkışla, Erbaa | ok |
| tr | İslahiye differing values (3 h, 3 d, 3 mo; 5-8 d), steril kap, oldest first, night in fridge, microwave reduces anti-infective properties, discard heated leftovers, 24 h unheated | İslahiye DH | ok |
| tr | Per-feed portions | Şiran: "Her sağımda bebeğe verilecek miktarda ayrılarak saklanmalıdır." | rewritten (attributed) |
| tr | "Do not refreeze" unattributed; stove/microwave unattributed | refreeze only on İslahiye; heating on Şiran | rewritten (attributed); FAQ answer too |
| tr | "aile sağlığı merkezi" as contact | not on opened pages | removed |

## Local vs global differences
- Fridge: CDC 4 d, NHS 8 d (4C) / 3 d, DE 4 d, FR 48 h, BR 12 h, TR 4 d. Freezer: CDC 6-12 mo, NHS 6 mo, DE 6 (12) mo, FR 4 mo, BR 15 d, TR 6 mo (İslahiye 3 mo). Each language follows local pages and says others differ.
- Thawed milk: CDC 24 h, NHS straight away, DE 2 d, FR not stated, BR 12 h (SBP 24 h), TR 24 h.
- GiL itself notes "Muttermilch to go" leaflet gives slightly different, equally safe figures.

## Open questions for a clinician (if any)
- None clinical. TR relies on provincial hospital pages that disagree in places (İslahiye).

Verdict: publish after fixes (done). de now has 3 opened official sources; en, fr, pt-br, tr unchanged apart from dates.
