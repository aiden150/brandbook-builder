# Brandbook Builder

Brandbook Builder is a local Codex plugin for creating polished brand-book websites from brand briefs, visual references, and Design OS-style structure.

## Skills

- `brandbook-brief`  
  Structures a build-ready brand brief.

- `brandbook-build`  
  Builds Shadcn/Tailwind/Vite brand-book apps and visual-direction routes.

- `brandbook-qa-deploy`  
  Validates, QA checks, and deploys brand-book websites, including Vercel workflows.

- `shadcn-system-brief`  
  Collects required brand-book input for a Shadcn-only design system run.

- `shadcn-system-build`  
  Builds foundation, token, semantic-token, theme, and component-system documentation around Shadcn UI.

- `shadcn-system-audit`  
  Audits a project for Shadcn-only compliance and design-system quality gates.

## What It Helps Build

- Brand-book websites
- Alternate visual directions
- Design-system sections
- Shadcn-only component systems
- Shadcn UI component systems
- Importable product and system component libraries
- Messaging frameworks
- Vercel-published brand artifacts

## Structure

```txt
.codex-plugin/plugin.json
skills/
  brandbook-brief/SKILL.md
  brandbook-build/SKILL.md
  brandbook-qa-deploy/SKILL.md
  shadcn-system-brief/SKILL.md
  shadcn-system-build/SKILL.md
  shadcn-system-audit/SKILL.md
assets/
  brandbook-section-map.md
scripts/
  validate-brandbook-project.mjs
  audit-shadcn-system.mjs
```

## Validation

From the plugin root:

```bash
python3 ~/.codex/skills/.system/plugin-creator/scripts/validate_plugin.py .
```
