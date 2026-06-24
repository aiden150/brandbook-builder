---
name: brandbook-qa-deploy
description: Validate, QA, and deploy a brand-book website, with checks for build success, responsive layout, language consistency, image loading, visual-direction details, and Vercel production deployment.
---

# Brandbook QA Deploy

Use this skill when a brand-book site is ready to validate, when the user asks to publish it, or when a deployed version needs verification.

## Local QA Gates

Always run the project build command when available:

```bash
npm run build
```

Then verify:

- App loads locally.
- No console errors.
- No horizontal overflow on desktop.
- No horizontal overflow on mobile.
- Images load.
- Key routes load directly.
- User-requested language is obeyed.
- Cover follows the intended role.
- Design-system section exists if requested.
- Visual reference constraints are reflected.

## Visual QA Checklist

Check common brand-book issues:

- Cover looks like a brand-book cover, not only a landing page.
- Borders are not accidentally pure white or default shadcn gray when the direction calls for tinted glass.
- Text does not overflow or collide.
- Cards are not nested unnecessarily.
- Glass panels have readable contrast.
- Palette is not accidentally one-note unless intentionally directed.
- Reference image text is not unintentionally visible under editable UI text.
- Logos are not overused.

## Language QA

If the user requested English-only, run a Hangul scan:

```bash
rg -n "[가-힣]" src index.html
```

Adapt the scan for other requested languages.

## Browser QA

Use the in-app browser when available for:

- Local route check
- Live deployment check
- Desktop viewport check
- Mobile viewport check
- Computed style checks for sensitive details such as border color

Prefer targeted DOM/CSS checks over subjective claims.

## Vercel Deployment

When the user asks to publish to Vercel:

1. Confirm Vercel CLI is installed.
2. Confirm login state with `vercel whoami`.
3. Run production build locally first.
4. Deploy with:

```bash
vercel --prod --yes
```

If project naming fails because the folder name has spaces or uppercase characters, specify a lowercase hyphenated project name during the initial link.

After deployment, verify:

- Production URL loads.
- Custom alias is attached if Vercel reports one.
- The relevant route loads directly.
- Console has no errors.
- Images load.

## Final Report

Return:

- Production URL
- Routes created or updated
- Build result
- QA checks completed
- Any residual risk or next recommended polish
