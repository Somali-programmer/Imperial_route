# Imperial Route — Design Handoff

This folder is the single design handoff for the implementation agent. Do not add broad project documentation outside this folder unless explicitly requested.

## Read in this order
1. [Approved design system and requirements](README.md)
2. [Homepage visual specification](homepage-visual-spec.md)
3. [AI agent implementation brief](AI_AGENT_IMPLEMENTATION_BRIEF.md)
4. [Favicon package instructions](favicon/README.md)

## Reference assets
The `references/` folder contains the owner's original logo banner, responsive homepage mockup, and standalone emblem. Use these as the visual source of truth. The standalone emblem is the source for favicon assets.

## Confirmed product requirements
- Website language: English.
- Design: Premium Corporate; Navy Blue + Gold + White.
- Desktop/tablet homepage: Split Hero with a gold diagonal separator.
- Mobile homepage: accessible two-slide hero selector, Education first and Travel second; no autoplay.
- Travel flow: enquiry form, not a booking engine.
- Education flow: multi-step student application.
- Proposed architecture: Next.js App Router, TypeScript, Tailwind CSS, Supabase.
- User-facing content must be polished English. Do not invent company details, partnerships, statistics, testimonials, contact data, or guarantees.

## Status
Design and implementation handoff prepared. Before coding, the agent must audit the current repository and preserve existing work. No implementation or production integrations are authorized by these documents alone.
