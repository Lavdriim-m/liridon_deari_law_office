# liridondeari.com

The website for the law office of **Avokat Liridon Deari** in Gostivar, North Macedonia. Built with Next.js 15, TypeScript, Tailwind, Framer Motion, and next-intl. Email delivery via Resend.

## Local development

```bash
pnpm install
cp .env.example .env.local   # then fill in secrets (see below)
pnpm dev                     # http://localhost:3000
```

The app auto-redirects `/` to the default locale (`/sq`). Three locales are supported: `/sq` (Albanian, default), `/mk` (Macedonian), `/en` (English).

## Pages

| Path | Component |
|---|---|
| `/[locale]` | Home |
| `/[locale]/services` | Shërbimet |
| `/[locale]/about` | Zyra (The Office) |
| `/[locale]/biography` | Biografia |
| `/[locale]/contact` | Kontakti (with Resend form) |

## Environment variables

Copy `.env.example` to `.env.local` and fill in:

- `RESEND_API_KEY` — from https://resend.com/api-keys
- `CONTACT_FROM` — the verified sender address, e.g. `"Avokat Liridon Deari <no-reply@liridondeari.com>"`. Until the sending domain is verified in Resend, you can use `onboarding@resend.dev` for testing.
- `CONTACT_INBOX` — where contact-form submissions land (defaults to `liridon_deari@hotmail.com` if unset).
- `NEXT_PUBLIC_SITE_URL` — canonical URL, used for metadata.

## Resend domain setup

1. Create a free Resend account at https://resend.com.
2. Add `liridondeari.com` as a sending domain and follow the DNS instructions (SPF / DKIM / DMARC records).
3. Once the domain shows **Verified**, swap `CONTACT_FROM` to use your real sender address (e.g. `hello@liridondeari.com`).
4. Rotate `RESEND_API_KEY` if any test key was ever committed.

Until the domain is verified, submissions will fail with `send_failed`. The site surfaces an honest error in the UI and never silently drops a message.

## Editing content

All user-visible copy lives in `messages/{sq,mk,en}.json`. The copy at launch is intentionally generic/placeholder — biographical details, specific years, firm history, and testimonials are **not fabricated**. The owner should replace generic text with real detail in all three locales before shipping to production.

Key places to review before launch:

- `messages/*.json` → `biography.timeline` — fill in real education, years, roles
- `messages/*.json` → `services.list` — prune or rename practice areas to match the actual practice
- `messages/*.json` → `about.essay` and `about.principles` — adjust wording to the attorney's own voice
- `messages/*.json` → `contact.card.address*` — verify the street address

## Deployment (Vercel)

```bash
# one-time
vercel link

# subsequent
vercel --prod
```

Set the four environment variables in **Project → Settings → Environment Variables** in Vercel. Point the `liridondeari.com` DNS record at Vercel (A / CNAME as Vercel instructs).

## Design system — modern-editorial

The site reads as an independent quarterly: deep-ink hero and closing spreads, warm bone interior reading sections, antique gold as the one accent, oversized serif display, and asymmetric 12-column layouts.

- **Palette**: deep navy ink (`#0B1022`) default ground; warm bone (`#ECE6D5`) interior sections; antique gold (`#C8A15B`) as hairlines, numerals, and section marks. Tokens in `tailwind.config.ts`.
- **Type**: display — Prata (high-contrast art-deco serif, Latin + Cyrillic); body — Literata (variable, Latin + Cyrillic); UI labels — Manrope (small caps, wide tracking).
- **Motion**: Motion library with `[0.19, 1, 0.22, 1]` quill ease; hero name has a word-by-word fade-up, gold rules draw in on scroll, biography timeline's gold column fills via `useScroll`. All entrances respect `prefers-reduced-motion`.
- **Grid**: max-width 1440px, 12-column desktop with 24px gutters.

See `.impeccable/surfaces/*.md` for the direction contract and per-page briefs.

## Anti-slop guarantees (at launch)

- No fabricated credentials, years of practice, case statistics, success rates, testimonials, awards, or professional-body logos.
- No stock lawyer-at-desk hero photography.
- No AI-cliché gradient-text or glow-everywhere styling.
- No icon-topped card grids.
- Real street address, real phone, real email.

## Scripts

```bash
pnpm dev         # dev server
pnpm build       # production build
pnpm start       # serve production build
pnpm typecheck   # tsc --noEmit
```
