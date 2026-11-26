# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 15 (App Router) + TypeScript + Tailwind CSS + Framer Motion + next-intl. Deployment target: Vercel. Transactional email via Resend (server-side API route). Chosen by the user before init.

## Users

Primary visitors are prospective clients in the Gostivar region of North Macedonia and the wider Polog Valley who are evaluating whether to retain an attorney for a personal, family, civil, administrative, or small-business legal matter. They arrive from a referral, a search for a local attorney, or a direct business-card hand-off. Visits are typically short and decision-oriented: understand what the office does, decide whether it looks trustworthy, and find a way to make contact. Many visitors are reading Albanian first, Macedonian second, English third; readers often share a device with family members.

Secondary visitors: Albanian-speaking diaspora clients outside North Macedonia (Western Europe, North America) needing representation back home for inheritance, property, or civil matters, and business counterparties verifying that the firm is real before signing or paying.

## Product Purpose

Give the office a professional digital presence that converts an unknown visitor into a phone call, email, or walk-in. The site is a credibility instrument first and an information surface second. Success means: a visitor who had never heard of the firm reaches the end of the home page believing this is a serious, competent, trustworthy lawyer in their own language, and knows exactly how to make contact.

Explicitly not goals: content marketing, SEO lead-funnel, blog, newsletter, client portal, online booking, document uploads, or payment collection.

## Positioning

A single-attorney practice in Gostivar presenting itself in the classical register of the profession: heritage, discretion, personal attention. The site should feel closer to a notary's or a private-office firm than to a modern consumer legal-tech product. Multilingual service across the three languages of the region is a baseline expectation, not a differentiator — but the site does need to express it visibly and work equally well in each language.

## Operating Context

- Visitors use mobile phones more than desktops; connections in the region can be slow; the site must remain readable and fast on a 3-year-old Android.
- The region is trilingual (Albanian, Macedonian, English). Visitors expect to land in their own language and should be able to switch without losing context. Albanian is the default locale given the attorney's own linguistic community.
- The office operates Mon–Fri 08:30–16:30 local time, Saturday by appointment, closed Sunday.
- First contact is made by phone, walk-in, or email. The website contact form is one more inbound channel; it must not create expectations of same-day digital response or 24/7 availability.
- Legal services in North Macedonia are regulated. Public claims about outcomes, specializations, or statistics are legally and ethically sensitive. The site must not fabricate credentials, case counts, success rates, testimonials, or "years of experience" figures.

## Capabilities and Constraints

- Five pages: Home, Services, About, Biography, Contact.
- Three locales under URL-based routing: `/sq` (default), `/mk`, `/en`.
- Contact form posts to a server route that sends via Resend using env-var credentials. Inbox delivery target is set by env var (will receive at `liridon_deari@hotmail.com`).
- No blog, no CMS, no auth, no dashboard, no payments.
- Copy is generic / placeholder-safe at launch: no invented years-of-practice, case counts, bar council positions, degrees, publications, or awards. All real credentials and biographical detail will be added by the owner after review.
- Practice-area list in the initial build is a sensible default drawn from general civil practice in North Macedonia; the owner will prune/confirm.
- No professional headshot is available at launch; the design must not depend on one.

## Brand Commitments

- **Name as displayed:** "Avokat Liridon Deari" (Albanian) / "Адвокат Лиридон Деари" (Macedonian) / "Attorney Liridon Deari" (English). "Zyra e avokatisë" / "Advokatska kancelarija" / "Law Office" as the subordinate line.
- **Logo:** navy-and-gold heraldic "LD" monogram inside a shield with laurel wreath (`images/Logo.jpg`, outside the project root). Treated as the visual anchor of the brand.
- **Palette commitment (owner-supplied via logo):** deep navy and warm antique gold on an off-white / parchment ground. Full design direction is the designer's to set in DESIGN.md within those commitments.
- **Visual direction pinned by the owner:** classical-luxe — serif typography, ivory/parchment tones, understated high-craft motion. The designer owns the execution; the register is pinned.
- **Voice:** restrained, confident, formal-but-warm; third person for the firm, first person plural ("we") permitted in context. No sales language, no superlatives, no guarantees of outcome.

## Evidence on Hand

- `images/Logo.jpg` — the firm's heraldic LD logo (navy + gold). Authoritative.
- `images/Avokat Liridon Deari.JPG` — a decorative promotional/business-card composition featuring a Lady Justice illustration and the contact block. Used as reference for tone and for extracting the contact details; the Lady Justice artwork is not licensed for reuse on the site.
- **Contact details (authoritative):** phone `+389 70 314 235`; email `liridon_deari@hotmail.com`; address `bul. Braka Gjinoski, Br. 75, lok. 24, Gostivar`; hours Mon–Fri 08:30–16:30, Saturday by appointment, Sunday closed.

**Absences the design must not paper over with invention:**
- No headshot of the attorney.
- No verified credentials (law school, years, bar admission date, specializations, certifications, past positions, publications, awards).
- No client testimonials.
- No case statistics or outcome counts.
- No third-party press, directory listings, or professional-association logos.

## Product Principles

1. **Credibility before persuasion.** The site earns trust by looking considered and well-made, not by making claims. If a claim is not verified, it does not appear.
2. **Trilingual as first-class, not translated.** Every surface is designed to work in all three languages; the Albanian typesetting is not an afterthought of the English one.
3. **Classical register, contemporary craft.** Serif typography, generous whitespace, restrained gold, deliberate motion. Nothing cheap, nothing trendy, nothing that will look dated in three years.
4. **One path to contact, made obvious.** Phone, email, address, hours — reachable from every page in two taps.
5. **Mobile-first, slow-connection-tolerant.** Weight budget matters; motion is additive and never load-blocking.

## Accessibility & Inclusion

Target WCAG 2.1 AA. Navy-on-ivory and gold-on-navy pairings must be verified against contrast ratios in the actual type sizes used. All three locales ship with correct `lang` attributes; Cyrillic (Macedonian) renders in a serif that supports the script natively. Contact form is keyboard-operable with visible focus and real `<label>`s. Motion respects `prefers-reduced-motion`.
