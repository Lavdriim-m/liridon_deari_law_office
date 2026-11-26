# Surface brief — Contact

## Scope

Mode: Operate (on the form) with Persuade framing (on the page). Audience: a visitor ready to reach out. Job: give them phone, email, address, hours, a form that works, and a map pin.

## Must preserve

- The form posts to a server route and sends via Resend using env vars; failure states are explicit and honest; success state clearly confirms.
- Contact details authoritative: phone +389 70 314 235, email liridon_deari@hotmail.com, address bul. Braka Gjinoski, Br. 75, lok. 24, Gostivar. Hours Mon–Fri 08:30–16:30, Saturday by appointment, Sunday closed.
- Resend is the delivery mechanism; the user will supply `RESEND_API_KEY` and `CONTACT_INBOX` env vars post-scaffold.

## Direction contract

**THESIS:** A contact page designed as the inside flap of a letterhead folder — the office's plate of information on the left, a plainly-drawn letter form on the right. Refuses the busy "request a free consultation!!!" category default and the opposite "minimal form in a white void" default.

**OWN-WORLD:** Inherits home. Two columns on desktop: left column is a typeset information card (name of office, address, phone, email, hours) laid out as a real stationery plate with small-caps labels in gold and value text in body serif. Right column is a form set in body serif with hairline-thin gold field rules (not boxes), labels above, no placeholder-text trickery.

**STORY:** The visitor sees every way to make contact at once, chooses: tap the phone number on mobile, write a message in the form, or save the address for a walk-in.

**FIRST VIEWPORT:** Page title "Kontakti" in display serif at top. Below: the two columns appear immediately, information card at left visible in full, form visible from name field through the subject field.

**FORM:** Same world. seed: none (pinned).

**FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
