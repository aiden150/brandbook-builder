---
name: shadcn-system-brief
description: "Collect required brand-book input every time before creating or extending a Shadcn-only design system with foundation, tokens, semantic tokens, themes, and components."
---

# Shadcn System Brief

Use this skill whenever the user wants to create, extend, or audit a Shadcn-only design system based on a brand book.

## Non-Negotiable Input Gate

Every run must start by confirming fresh input for the current design-system task. Do not rely only on memory from previous runs unless the user explicitly says to reuse it.

Required input:

- Brand book source: existing route, URL, repo path, markdown, screenshot, or brief
- Brand name
- Design-system target: SaaS UI, report UI, dashboard, landing page, internal tool, or multi-surface
- Theme scope: Theme 0 Dark, Theme 0 Light, both, or additional named themes
- Visual direction: classic, neon, enterprise, editorial, or other
- Component scope: core only, product components, or full system
- Output target: docs page, code tokens, component library, audit report, or deployable site
- Language for user-facing docs

If input is missing, ask concise questions before building. If the user supplies enough context in the prompt, play it back briefly and proceed.

## Brief Output

Produce this brief before build:

```markdown
**Brand Source**
- Source:
- Brand:
- Visual direction:

**Design System Scope**
- Target surfaces:
- Theme scope:
- Token scope:
- Component scope:
- Output:

**Shadcn-Only Contract**
- UI primitive policy:
- Allowed supporting libraries:
- Forbidden libraries:
- Audit gates:
```

## Shadcn-Only Contract

Use this exact principle:

> Shadcn owns interaction. Tokens own appearance. Product components own domain meaning. Themes own brand expression. Visual assets own atmosphere.

Rules:

- Product components may be custom, but their UI primitives must be Shadcn components.
- No competing UI component library is allowed.
- Interactive primitives must come from Shadcn components or local wrappers around Shadcn/Radix patterns.
- Styling may use Tailwind, CSS variables, CVA, and semantic tokens.
- Visual assets, backgrounds, Canvas/WebGL, and generated imagery are allowed as atmosphere, not as replacement UI controls.

Allowed:

- Shadcn UI
- Radix only through Shadcn-style wrappers
- Tailwind CSS
- CSS variables
- class-variance-authority
- tailwind-merge
- lucide-react by default
- Recharts only through Shadcn Chart patterns
- TanStack Table only through Shadcn Table patterns
- React Hook Form only through Shadcn Form patterns

Forbidden:

- MUI
- Ant Design
- Chakra UI
- Mantine
- DaisyUI
- Flowbite
- Headless UI
- custom Dialog, Select, Dropdown, Tabs, Switch, Tooltip, or Popover primitives
- fake controls built from raw divs where a Shadcn primitive exists
- component libraries that bring their own styling system

Hand off to `shadcn-system-build` after the brief is clear.
