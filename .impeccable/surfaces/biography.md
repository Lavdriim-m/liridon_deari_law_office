# Surface brief — Biography

## Scope

The attorney's own page. Mode: Persuade (Read-forward). Audience: a visitor who wants to know who, specifically, will handle their matter. Job: present a credible, no-embellishment profile that the owner can later fill with real detail without a redesign. Default locale: Albanian.

## Must preserve

- No fabricated years, institutions, degrees, or memberships.
- The `timeline` keys from `messages/*.json` as the canonical structure.
- A disclaimer that generic entries will be replaced with real detail.

## Direction contract

**THESIS:** A contributor's page from a serious periodical, not a LinkedIn profile. The page refuses the category's smiling-headshot-plus-bullet-list default, and the opposite dark "founder story" tech-saas block. It commits to a reading rhythm of named chapters, year labels set as display numerals, and a short honest disclosure that generic content awaits real detail from the attorney.

**OWN-WORLD:** Ink ground. Bone type. Gold rules and numerals. Prata for chapter titles at `clamp(1.5rem, 2.8vw, 2.25rem)`; chapter year/label set in Prata at `clamp(2.25rem, 4.2vw, 3.5rem)` gold. Literata for body at 1.075rem on ink. Archivo caps for section apparatus. A single vertical gold rule runs the full column height between year and title, drawn on scroll by a `useScroll` transform rather than pre-rendered.

**STORY:** The visitor reads four short chapters: formation, early practice, independent office, languages. The gold vertical rule draws down as they scroll, mapping their progress through the piece. No photo; the heraldic monogram stands in where a portrait would sit. A single quiet link at the foot invites a message.

**FIRST VIEWPORT:** Desktop (1440). Ink ground. Masthead chrome. Col-2-5 marginalia: Archivo caps "N° 03 — BIOGRAFIA" over gold rule; small disclaimer in Literata italic 0.95rem. Col-6-11: name in Prata at `clamp(3rem, 6.5vw, 6rem)`; underneath, 56ch lede in Literata on ink. Gold vertical rule begins at col-6 left edge.

**FORM:** modern-editorial, inherited from the home-pinned world. seed: none (pinned).

**FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
