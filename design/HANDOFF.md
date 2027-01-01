# Imperial Route — Design Handoff

This file is a concise navigation guide. **[PROJECT_OVERVIEW.md](../PROJECT_OVERVIEW.md) is the single canonical project specification.** If this handoff or any other supporting document conflicts with it, follow the project overview and the approved UI reference.

## Read in this order

1. [Canonical project overview and implementation specification](../PROJECT_OVERVIEW.md)
2. [Approved UI design system](README.md)
3. [Homepage visual specification](homepage-visual-spec.md)
4. [Phase 1 requirements and implementation pack](PHASE_1_IMPLEMENTATION_PACK.md)
5. [AI agent implementation brief](AI_AGENT_IMPLEMENTATION_BRIEF.md)

## Reference assets

- `references/UI-design-reference.webp` — responsive homepage UI reference and visual authority.
- `references/header-name.webp` — horizontal brand lockup.
- `references/logo.webp` — standalone emblem.

Inspect the exact files before implementation. Preserve official artwork and proportions. Use licensed or client-approved production photography; the mockup does not grant image rights.

## Confirmed project direction

- Product: International Education Consultancy and Travel Agency.
- Design: Premium Corporate; Navy Blue, Gold, and White.
- Website language: English.
- Stack direction: Next.js App Router, TypeScript, Tailwind CSS, Supabase, and Vercel.
- Student journey: structured application, not a guarantee of admission.
- Travel journey: enquiry, not instant booking or confirmation.
- Phase 1: homepage UI/UX and shared public-site shell; no admin dashboard, CMS, payment, or live booking integrations.

## Responsive design rule

Follow the exact composition shown in the approved UI reference. Do not impose stacking, tabs, a carousel, a slide selector, or autoplay unless that behavior is visibly present in the reference. For unshown viewport sizes, make a conservative adaptation that preserves the same hierarchy and provides access to both Education and Travel.

## Handoff status

Planning and design references are prepared for implementation review. Before coding, inspect the repository and confirm the approved reference. Do not merge, deploy, change production data, or add third-party integrations without separate approval.
