# Surface brief — Contact

## Scope

The contact page. Mode: Persuade (Operate-adjacent — the form must work). Audience: a visitor ready to make contact. Job: provide three equal-stature paths — call, email, visit — and a message form that posts to Resend. Default locale: Albanian.

## Must preserve

- Real phone (+389 70 314 235), real email (`liridon_deari@hotmail.com`), real address (`Bul. Vëllezërit Gjinoski, Nr. 75, lok. 24, Gostivar`), real office hours (Mon–Fri 08:30–16:30, Saturday by appointment).
- Honeypot `website` field, server-side Zod validation, honest error state.
- Keyboard operation, visible focus, correct labels.

## Direction contract

**THESIS:** The back-cover colophon of the publication. The page refuses the default contact pattern — map embed, three generic icons, blue submit button — and commits to a typographic colophon: the office's apparatus laid out as a publication's legal/contact block, with the form set like reader correspondence.

**OWN-WORLD:** Ink ground on the colophon block; bone on the form section (the message is the reader writing back). Prata for the page heading; Literata for body; Archivo caps for field labels, which float above the inputs; gold rules replace borders — inputs are a single 1px gold rule along the bottom, not a box. Submit button is a solid ink pill with bone type and a gold rule across its underside. Honeypot stays off-screen.

**STORY:** The visitor sees three equal-width blocks — telephone, email, visit — set as a colophon on ink. Scrolling flips the ground to bone; the form opens. They type, hit send, and either get a single calm confirmation (same typographic register, no modal) or an honest error block pointing them to the direct email.

**FIRST VIEWPORT:** Desktop (1440). Ink ground. Masthead chrome. Col-2-5: Archivo caps "N° 05 — KONTAKTI"; "Na shkruani." in Prata at `clamp(3rem, 6vw, 5.25rem)`; 44ch lede in Literata. Col-7-11: three-row colophon block (telephone / email / adresa) each row with Archivo caps label, Prata value, gold hairline between rows. Scroll to bone for the form.

**FORM:** modern-editorial, inherited from the home-pinned world. seed: none (pinned).

**FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
