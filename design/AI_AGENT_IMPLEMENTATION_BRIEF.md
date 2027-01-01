# AI Agent Implementation Brief — Imperial Route

## Mission

Implement the Imperial Route website using the approved brand assets, repository requirements, and the exact UI Design Reference in `design/references/`. This is a reference-led implementation, not a redesign exercise and not a generic travel-agency template.

## Required reading

1. `design/README.md` — source-of-truth rules, brand system, content, accessibility, and acceptance criteria.
2. `design/homepage-visual-spec.md` — homepage content and reference-led visual requirements.
3. `design/PHASE_1_IMPLEMENTATION_PACK.md` — approved Phase 1 scope and business requirements.
4. `design/HANDOFF.md` — handoff and workflow.
6. `design/references/` — inspect the exact visual reference before writing UI code.

## Non-negotiable design rule

The exact UI Design Reference in `design/references/` is the single source of truth for visual implementation. Inspect it before coding and reproduce it faithfully.

Match its:
- Desktop, tablet, and mobile compositions where shown.
- Header dimensions, logo placement, navigation, and CTA treatment.
- Hero layout, panel proportions, image crops, typography, alignment, and controls.
- Section order/grouping, spacing, content width, cards, borders, radii, shadows, and footer.
- Colors, type hierarchy, visual rhythm, and overall brand character.

Do not invent a different layout. The owner has approved a mobile two-slide carousel for Education and Travel. Automatically advance after a 5-second dwell and allow manual switching through visible, accessible controls. Pause automatic rotation while the user interacts, respect reduced-motion preferences, and do not make swipe the only navigation method. If a viewport is not represented, make a conservative responsive adaptation of the same design.

If any text file conflicts with the reference, follow the reference and report the conflict. Never use an AI-generated redesign as a replacement for the supplied reference.

## Work protocol

1. Audit repository first: branch, package manager, framework/version, routes, components, styling, assets, tests, deployment, and existing changes.
2. Use `design/references/UI-design-reference.webp` as the approved UI Design Reference. Inspect it before coding; do not guess or substitute another design.
3. Report audit findings and a concise implementation plan before significant edits.
4. Work on a dedicated feature branch; never commit directly to main.
5. Preserve existing functionality and unrelated files. Do not perform broad cleanup without approval.
6. Do not merge, deploy, or alter production data unless separately authorized.
7. Do not claim work is complete unless validation actually passes.

## Product and content

Imperial Route has two equally important divisions:

**Education Consultancy**
- Study opportunities in Ethiopia.
- University and program information.
- Admission guidance.
- Scholarship information.
- Student recruitment and support.

**Travel Agency**
- Flight booking assistance.
- Visa guidance.
- Hotel reservations.
- Travel packages and tours.

Only present services confirmed as offered by the business. All user-facing UI and copy must be in English. Use concise, professional, natural English. Do not invent contact details, company history, partner universities, airline/hotel partnerships, testimonials, awards, accreditations, statistics, or guarantees.

## Routes

- `/` Home
- `/about` About Us
- `/education` Education Consultancy
- `/education/apply` Student Application
- `/travel` Travel Agency / Travel Enquiry
- `/news` News & Updates / Scholarships
- `/contact` Contact

## Homepage content

Cover the approved business content: header/navigation, Education and Travel hero, trust/service indicators, core services, Study in Ethiopia, Partner Universities, Travel Services, Why Choose Imperial Route, News/Scholarships/Promotions, testimonials where approved, final CTA, and footer. Follow the reference's exact visual grouping and order rather than forcing an alternative layout.

## Forms

### Travel enquiry — not booking

Fields may include full name, email, phone/WhatsApp, service type, departure location where relevant, destination, preferred travel date, optional return date, traveller count, message, and consent. Use conditional fields where appropriate. Validate client and server. A successful submission means enquiry received only; it does not mean ticket issued, hotel confirmed, visa approved, or payment completed. Do not collect passport scans through a general enquiry form.

### Student application

Use a structured multi-step application:
1. Personal information.
2. Academic background.
3. Study preferences.
4. Supporting information/documents only if required.
5. Review, privacy notice, consent, and submission.

Collect only necessary information. Validate each step and provide clear feedback. Private student documents require private storage, server-side validation, size/type limits, and staff-only access. Never expose documents through public URLs. Submission does not guarantee admission, scholarship, or visa approval.

## Supabase and integrations

Inspect existing Supabase setup first. Do not invent credentials. Keep service-role keys server-only. Validate inputs server-side; protect public forms against spam/rate abuse. Anonymous users must not read submissions. Use tested RLS and staff authorization. Private storage only for approved required documents. Define retention/deletion before production data collection.

Do not add payment, live flight APIs, visa integrations, CMS/admin dashboard, or unrelated portal functionality without explicit approval. Use development-only mocks if provider, credentials, schema, or privacy decisions are pending, and label them clearly.

## Engineering

- Use Next.js App Router + TypeScript + Tailwind CSS unless audit finds an existing approved setup to preserve.
- Centralize design tokens; avoid scattered arbitrary hex values.
- Prefer Server Components; add Client Components only for genuine interactions.
- Reuse components without forcing a component structure that changes the reference.
- Use server-side validation for form submission.
- Never expose service-role keys or secrets in browser code.
- Add page metadata, Open Graph basics, sitemap, robots behavior, and favicon metadata.
- Avoid unnecessary dependencies and client JavaScript.
- Never place real student/customer data or secrets in source control.

## Validation and handoff

Run lint, TypeScript checks, tests, and production build. Verify no broken links/dead CTAs; test 360, 390, 768, 1024, 1280, 1440, and 1920px; keyboard navigation, focus, reduced motion; form validation and submission states; RLS/private document access if backend is implemented; no horizontal overflow/layout shift/clipped text.

Report changed files, commands/results, preview screenshots, limitations, and missing owner inputs.

## Definition of done

The implementation faithfully matches the approved UI Design Reference at the shown viewports, preserves Imperial Route brand artwork, represents Education and Travel accurately, keeps student application and travel enquiry distinct, protects sensitive data, and passes the validation that is reported. Do not claim production integrations or security tests that were not completed.
