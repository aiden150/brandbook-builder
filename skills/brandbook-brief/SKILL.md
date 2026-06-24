---
name: brandbook-brief
description: "Structure a brand-book brief before building: capture brand strategy, audience, products, visual references, language, output routes, constraints, and approval gates."
---

# Brandbook Brief

Use this skill when the user wants to create a new brand book, create an alternate brand-book visual direction, convert a reference image/site into a brand-book direction, or prepare inputs for a brand-book build.

## Purpose

Turn an ambiguous brand request into a build-ready brief without over-questioning. The goal is a concise, usable creative brief that can drive a Shadcn/Tailwind brand-book app.

## Required Inputs

Collect or infer these fields:

- Brand name
- One-line identity
- Category and market
- Audience and buyer
- Products, services, or offers
- Strategic positioning
- Desired language
- Visual reference: image, URL, existing site, design system, or verbal direction
- Output target: local only, deployable site, route variant, or static doc
- Interactivity level: static brand book, lightly interactive route, or full working prototype

If any required field is missing but can be reasonably inferred from the user's materials, proceed and state the inference. Ask only when a missing answer would materially change the output.

## Brief Format

Produce a compact brief with these sections:

```markdown
**Brand**
- Name:
- Category:
- One-line identity:
- Audience:
- Products/services:

**Positioning**
- Core contrast:
- Proof points:
- Moat:
- Entry offer:

**Visual Direction**
- Reference source:
- Mood:
- Palette:
- Typography:
- Motion/texture:
- Avoid:

**Output**
- Route/page:
- Language:
- Framework:
- Deployment:
- QA gates:
```

## Design OS Principles

Use a Design OS-style structure:

- Start with strategy before visual style.
- Convert brand traits into reusable tokens.
- Convert tokens into primitives.
- Convert primitives into application patterns.
- Include messaging and usage guidance, not only visuals.
- Keep the system small enough to use.

## Visual Reference Handling

When a user supplies an image or site:

- Identify background treatment, color temperature, contrast, material, type style, border style, spacing, motion implication, and UI density.
- Separate assets from editable UI text.
- Avoid copying protected layouts exactly unless the user owns the source or requests a close internal prototype.
- If the reference image contains unwanted text, recommend using a clean version or crop/mask it.

## Output Requirements

Before handing off to build, state:

- What will be built.
- Which reference will drive the look.
- Which route or project will receive it.
- Whether deployment is included.

Keep the final brief short. The build skill should be able to act from it directly.
