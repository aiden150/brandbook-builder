---
name: shadcn-system-audit
description: "Audit a Shadcn-only design system for forbidden UI libraries, raw interactive primitives, hardcoded styles, token gaps, theme coverage, and build or responsive issues."
---

# Shadcn System Audit

Use this skill to validate a Shadcn-only design system or a brand-book project that includes design-system documentation.

## Required Input Gate

Every audit run must identify the current project path and system target. If the user does not provide a path, use the current workspace root only after stating that assumption.

Required:

- Project path
- Theme scope
- Component scope
- Whether the audit should fix issues or report only

## Audit Philosophy

Audit for this contract:

> Product components may be custom, but their UI primitives must be Shadcn components. No competing UI component library is allowed.

## Automated Checks

Run or emulate:

```bash
node <plugin>/scripts/audit-shadcn-system.mjs <project-root>
npm run build
```

Also check:

- route direct access
- desktop overflow
- mobile overflow
- console errors
- image loading
- theme variables present
- no accidental pure-white/pure-black borders when a tinted visual direction is requested
- requested language is obeyed

## What To Flag

Flag:

- forbidden UI library imports
- Headless UI imports
- missing importable module structure for tokens, product components, or system previews
- reusable design-system examples hardcoded directly inside page files
- custom roles for dialog, switch, tablist, menu, listbox, combobox, tooltip, or checkbox
- fake buttons using div/span with click handlers
- hardcoded color sprawl outside token/theme files
- Shadcn primitive duplication
- non-standard opacity classes that silently fall back
- missing Theme 0 Dark/Light variables when requested
- text token gaps
- component examples that use raw divs instead of Shadcn wrappers
- page files that define the component library instead of importing it

## False Positive Handling

Do not blindly fail on every role attribute. Some roles may be legitimate inside Shadcn/Radix output or accessibility-only markup. Inspect context before calling it a violation.

Do not require every project to have a huge component library. For small brand books, module-structure findings are P2 unless the user requested a production design system.

## Final Report Format

Return:

```markdown
**Shadcn System Audit**
- Result:
- Project:
- Theme scope:
- Component scope:

**Findings**
- [P0/P1/P2/P3] file:line issue

**Checks**
- Build:
- Forbidden imports:
- Raw primitives:
- Token coverage:
- Theme coverage:
- Responsive:

**Next Fixes**
- ...
```

If fixes are requested, implement them and rerun the audit.
