---
name: shadcn-system-build
description: "Build a Shadcn-only design system from a confirmed brand-book brief, including foundation, primitive tokens, semantic tokens, themes, core components, product components, and patterns."
---

# Shadcn System Build

Use this skill after `shadcn-system-brief` has confirmed the current run's inputs.

## Required Input Check

Before editing files, confirm the current run includes:

- Brand book source
- Theme scope
- Component scope
- Output target
- Language

If any are missing, stop and request the missing input. This skill must not silently reuse stale brand-book assumptions.

## System Architecture

Build the system in this order:

1. Foundation
2. Primitive Tokens
3. Semantic Tokens
4. Theme Mapping
5. Core Shadcn Components
6. Product Components
7. Patterns
8. Audit Gates

## Importable System Rule

Brand-book pages demonstrate the system. They must not be the system.

Do not hardcode reusable design-system components directly inside `App.tsx`, route files, or brand-book pages. Every reusable primitive wrapper, product component, and system preview should live in an importable module.

Required module boundaries:

```txt
src/
  tokens/
    primitive.ts
    semantic.ts
    themes/
      theme-0-dark.ts
      theme-0-light.ts
  components/
    ui/
    product/
    system/
  pages/ or routes/
```

Rules:

- `components/ui/*` contains Shadcn primitives and local Shadcn wrappers.
- `components/product/*` contains domain components built from Shadcn primitives.
- `components/system/*` contains documentation and preview components.
- `tokens/*` contains primitive, semantic, and theme token exports.
- Page files should import and compose components; they should not define the component library inline.
- Reusable UI repeated more than once must become an importable component.
- Any component documented in the design system must be importable from a stable module path.

Acceptable inline code:

- one-off section copy
- simple layout wrappers
- decorative backgrounds
- small arrays of copy data

Not acceptable inline code:

- MetricCard, RiskCard, EvidencePanel, DashboardShell, ReportTable, LandingHero, or any named product component
- Shadcn primitive compositions repeated across sections
- component examples that cannot be imported into a SaaS product

## Foundation

Document:

- brand principles
- accessibility rules
- density rules
- motion principles
- layout philosophy
- theme philosophy
- Shadcn-only policy

## Primitive Tokens

Use raw materials:

- color scales
- typography
- spacing
- radius
- shadow
- blur
- motion
- z-index
- breakpoints

Use 5-step `xs / s / m / l / xl` only where it helps:

- spacing
- radius
- shadow
- blur
- text
- icon
- component size
- motion duration
- density

Do not force 5 steps onto:

- color scales
- semantic roles
- z-index
- breakpoints

## Text Tokens

Use this structure:

```ts
text.display.xs/s/m/l/xl
text.heading.xs/s/m/l/xl
text.body.xs/s/m/l/xl
text.label.xs/s/m/l/xl
text.code.xs/s/m/l/xl
```

Each text token includes:

- fontFamily
- fontSize
- lineHeight
- fontWeight
- letterSpacing

## Semantic Tokens

Use role-based tokens:

```txt
background
foreground
surface
surface-muted
surface-raised
surface-overlay
surface-glass
border
border-strong
border-glass
primary
secondary
accent
muted
success
warning
danger
info
focus-ring
chart-*
status-*
```

## Themes

At minimum support requested Theme 0 variants:

- `theme-0-dark`
- `theme-0-light`

Each theme maps semantic tokens to primitive tokens. Do not let components directly depend on raw palette values unless documenting primitive examples.

## Core Components

Core components must be Shadcn wrappers or Shadcn-style local components:

- Button
- Card
- Badge
- Tabs
- Dialog
- Sheet
- Dropdown
- Select
- Input
- Textarea
- Checkbox
- Radio
- Switch
- Table
- Tooltip
- Command
- Form
- Toast

## Product Components

Product components may be custom, but must compose core Shadcn primitives:

- MetricCard
- RiskCard
- ReadinessBadge
- EvidencePanel
- MigrationStepper
- ReportTable
- DashboardShell
- LandingHero
- PricingSection
- EmptyState

For each product component, document:

- purpose
- allowed primitives
- token usage
- variants
- do/don't
- import path
- example usage

## Build Standards

- Do not introduce competing UI libraries.
- Do not create raw custom interactive primitives.
- Do not leave reusable design-system components hardcoded inside brand-book pages.
- Keep tokens in CSS variables or typed token modules.
- Use Shadcn components as the implementation layer.
- Make examples responsive.
- Include both theme documentation and component examples when requested.

Run `shadcn-system-audit` before handoff.
