# CLAUDE.md — CBA Construct TM

Context for future sessions working on this repository.

## Project

One-page marketing site for **CBA Construct TM S.R.L.**, a construction company in
Variaș, jud. Timiș. Language: **Romanian**. Audience: **local homeowners**. Single page,
anchor-scroll sections, no router.

## Stack

- **Vite + React + TypeScript + Tailwind v4** (Tailwind via `@tailwindcss/vite`, no
  `tailwind.config.js`, no PostCSS — palette/type tokens live in `@theme` inside
  `src/index.css`).
- **Design source of truth = `prototype.html`** (kept at repo root, not shipped). Do **NOT**
  change the palette, logo, or copy without being explicitly asked. Components are a faithful
  port of the prototype, section-for-section.
- Fonts: **Archivo** (headlines) + **Inter** (body), loaded via Google Fonts `<link>` in
  `index.html`.

### Section → component map

| Prototype section | Component |
| --- | --- |
| `#cba-mark` SVG | `src/components/Logo.tsx` |
| `<header>` | `Header.tsx` (sticky) |
| `.hero` | `Hero.tsx` |
| `.pillars` | `Pillars.tsx` |
| `#servicii` | `Services.tsx` |
| `#contact` | `Contact.tsx` (info + wired form) |
| `<footer>` | `Footer.tsx` |

## Hosting / deploy

- **Hostinger shared hosting**, deployed by **GitHub Actions FTP** (`SamKirkland/FTP-Deploy-Action`)
  in `.github/workflows/deploy.yml`.
- **Staging**: automatic on push to `main`. **Production**: manual `workflow_dispatch`.
- Domain: **cba-construct.com** (canonical **HTTPS, non-www** — enforced by `public/.htaccess`).
- Mirrors the `ascendexp-solutions.com` workflow. Secrets/paths in the workflow are currently
  PLACEHOLDERS (see "Deploy readiness" below).

## ⚠️ HARD CONSTRAINT — single nested directory in `dist/`

**`dist/` may contain only ONE nested directory: `assets/` (produced by Vite).**

**Why:** the Hostinger FTP deploy returns a **550 error when the action tries to create a 2nd
nested directory mid-session.** So everything else must sit at the `dist/` root.

Consequences (do not violate):
- `contact.php` and `.htaccess` live in **`public/`** — Vite copies `public/` to the `dist/`
  root, so they land at the deploy root, not in a subfolder.
- **No `lib/` folder. Zero PHP dependencies / no Composer / no vendor dir.** The PHP backend is a
  single self-contained `contact.php`.
- Do not add build steps that emit additional nested folders under `dist/`. If you must, the FTP
  deploy will 550 — flatten instead.

## Contact form

- Frontend `src/components/Contact.tsx` POSTs JSON to `/contact.php`.
- Fields: `nume` (required) · `telefon` (required) · `email` (**optional**) · `mesaj` (required),
  plus a hidden honeypot input `company` (off-screen, `tabIndex=-1`, `aria-hidden`, autocomplete
  off). Payload: `{ name, phone, email, message, company }`.
- UI states (Romanian): sending `"Se trimite…"` → success card `"Mesaj trimis. Revenim cât de
  curând."` + `"Trimite alt mesaj"` reset; inline error `"Ceva n-a mers. Sună-ne la
  +40 779 276 044 sau scrie la cba.construct.tm@gmail.com."`. Success = `res.ok && data.ok`.
- Backend `public/contact.php` — PHP `mail()`. Security: honeypot (`company` non-empty →
  fake success), CR/LF header-injection guards on name/email/phone, length caps, `-f` envelope.
- **`MAIL_FROM = contact@cba-construct.com`** — MUST stay same-domain as the sending host so SPF
  passes. Do not change to a gmail address.
- **`MAIL_TO = contact@ascendexp-solutions.com` is a PLACEHOLDER** — flip to the real CBA
  destination at go-live.
- The PHP form is **NOT exercised by `vite dev`** (no PHP runtime locally). Test it on the host.

## Commands

```bash
npm run dev      # local dev server (form POST will 404 — no PHP locally)
npm run build    # tsc -b && vite build → dist/
npm run preview  # serve the production build
```

## Deploy readiness / TODO before go-live

- [ ] Buy **cba-construct.com** and set it up on Hostinger.
- [ ] Create a **staging subdomain** (or point both workflow triggers at the production root for now).
- [ ] Add **`FTP_SERVER` / `FTP_USERNAME` / `FTP_PASSWORD`** in repo Settings → Secrets.
- [ ] Reconcile the workflow placeholders (`server-dir`, secret usage) against the
      `aroncotrau/ascendexp-solutions.com` `deploy.yml`.
- [ ] Flip **`MAIL_TO`** in `public/contact.php` from `contact@ascendexp-solutions.com` to the
      real CBA destination.
- [ ] Verify **SPF / DKIM** on cba-construct.com so `mail()` with `From=contact@cba-construct.com`
      is accepted (not spam-foldered).

## Brand palette (tokens in `src/index.css` `@theme`)

| Token | Hex |
| --- | --- |
| ink | `#14100C` |
| ink-2 | `#1B1610` |
| card | `#221B13` |
| rust | `#A1492A` |
| rust-bright | `#C2592F` |
| rust-deep | `#7C351E` |
| gold | `#E0A92E` |
| gold-soft | `#D6A02A` |
| cream | `#F3ECDE` |
| cream-dim | `#B6AB97` |
