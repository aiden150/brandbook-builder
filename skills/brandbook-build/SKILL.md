---
name: brandbook-build
description: Build a polished Shadcn/Tailwind/Vite brand-book website from a confirmed brief, including visual directions, design-system sections, and brand messaging.
---

# Brandbook Build

Use this skill after a brand-book brief is clear or already provided in the conversation. This skill turns the brief into a local app or route.

## Default Stack

Prefer:

- Vite
- React
- TypeScript
- Tailwind CSS
- Shadcn-style local UI primitives
- Lucide icons unless the reference clearly calls for a different icon family

For existing projects, preserve the current stack and extend it rather than replacing it.

## Build Contract

The brand book should include:

- Cover
- Brand essence
- Positioning
- Audience or market
- Voice and messaging
- Color system
- Typography
- Logo or mark usage when available
- Design system summary
- Application examples
- Product/service narrative

For alternate visual directions, use a separate route when useful, for example:

- `/classic`
- `/neon`
- `/editorial`
- `/enterprise`

Do not overwrite a previous direction unless the user asks.

## Cover Rules

Brand-book covers should feel like documents, not marketing landing pages.

- Use simple title and description by default.
- Do not place the logo on the cover unless the user asks or the reference clearly requires it.
- Avoid CTA-heavy hero sections on covers.
- If building a visual-direction route, a more expressive cover is acceptable, but keep it obviously part of a brand book.

## Design System Section

Include a concise design system section:

- Tokens: semantic colors, type, radius, spacing, shadow, motion
- Primitives: Button, Card, Badge, Tabs, Separator, Table or Metric
- Patterns: evidence cards, product modules, comparison tables, report pages
- Rules: when to use, when to avoid, accessibility and density guidance

Keep it actionable, not encyclopedic.

## Visual Direction Rules

For each visual direction, define:

- Name
- Mood
- Palette
- Surface/material style
- Type behavior
- Motion/texture
- Component behavior
- Example application

Avoid one-note palettes. When a user explicitly asks for a dominant palette, support it with neutrals, contrast colors, and state colors.

## Image Assets

Use supplied images when the user explicitly says to use them.

- Copy assets into `public/` or an equivalent static asset folder.
- Use descriptive filenames.
- Check image loading in the browser.
- If an image includes unwanted text, ask for a clean image or mask/crop it only when that does not degrade the design.

## Implementation Standards

- Keep all user-facing content in the requested language.
- Make routes responsive.
- Avoid horizontal overflow.
- Use stable dimensions for fixed-format UI.
- Avoid nested card-on-card visuals unless the inner card is a real component example.
- Keep radius at 8px or less unless the direction specifically calls for glass/pill surfaces.
- Use glassmorphism carefully: translucent panels need tinted borders, readable text, and strong dark backing.

## Before Finishing

Run:

- Dependency install if needed
- `npm run build` or equivalent
- Browser check on desktop
- Browser check on mobile when practical

If deployment is requested, hand off to `brandbook-qa-deploy`.
