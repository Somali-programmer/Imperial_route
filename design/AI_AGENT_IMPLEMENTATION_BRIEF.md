# AI Agent Implementation Brief — Imperial Route

## Mission
Implement the approved Imperial Route website using the design requirements and reference images in this folder. This is a production-oriented branded interface, not a generic travel-agency template. Preserve existing repository work and conventions.

## Required reading
1. `design/README.md` — design system, palette, typography, page structure, content rules, accessibility, acceptance criteria.
2. `design/homepage-visual-spec.md` — detailed homepage composition and responsive behavior.
3. `design/HANDOFF.md` — scope and source-of-truth summary.
4. `design/favicon/README.md` — favicon package installation.
5. `design/references/` — original client visual references.

## Work protocol
1. Audit repository first: package manager, framework/version, routes, components, styling, assets, tests, deployment, current uncommitted changes.
2. Report audit findings and a concise plan before significant edits.
3. Work on a dedicated feature branch; never commit directly to main.
4. Preserve existing functionality and unrelated files. Do not perform broad cleanup without approval.
5. Do not merge, deploy, or alter production data unless separately authorized.

## Design system
- Premium Corporate; Navy Blue + Gold + White.
- Use exact color tokens and typeface pairings in `design/README.md`.
- Desktop/tablet: split hero, diagonal gold divider.
- Mobile: two-slide hero selector, Education first, Travel second; no autoplay.
- Keep consistent typography, spacing, buttons, cards, imagery, and section rhythm.
- Preserve the supplied logo and emblem exactly; do not redraw, distort, crop, recolor, or replace them.
- All UI, forms, labels, errors, buttons, and content must be in English.
- No generic template sections, random colors, gradient blobs, fake counters, or unapproved visual effects.

## Required routes
- `/` Home
- `/about` About Us
- `/education` Education Consultancy
- `/education/apply` Student Application
- `/travel` Travel Agency / Travel Enquiry
- `/news` News & Updates / Scholarships
- `/contact` Contact

## Homepage order
1. Header and navigation with Apply Now.
2. Split Hero (Education left, Travel right on desktop).
3. Trust/service strip.
4. Core Services with two balanced cards.
5. Study in Ethiopia.
6. Travel Services.
7. Why Imperial Route (verified facts only).
8. News & Updates / Scholarships (dated content only).
9. Final CTA.
10. Footer with verified company details.

## Forms

### Travel enquiry (not booking)
Fields: full name, email, phone/WhatsApp, service type (flight booking, visa assistance, hotel reservation, tour package, other), departure location where relevant, destination, preferred departure date, optional return date, number of travellers, message, consent to be contacted. Use conditional fields sensibly. Validate client and server. Show pending, success, validation-error, and server-error states. Confirmation means enquiry received only; never claim ticket/hotel confirmed or visa approved.

### Student application
Multi-step stages:
1. Personal information.
2. Academic background.
3. Study preferences.
4. Supporting information/documents only if necessary.
5. Review, privacy notice, consent, submit.

Provide progress, per-step validation, review-before-submit, and clear feedback. Collect minimum necessary information. Student documents, if required, must be private, authorized, validated server-side for size/type/content, and never exposed through public URLs. Submission does not guarantee admission, scholarship, or visa approval.

## Supabase and integrations
Inspect existing Supabase setup first. Do not invent credentials. Keep service-role keys server-only. Validate inputs server-side; protect public forms against spam/rate abuse. Anonymous users must not read submissions. Use tested RLS and staff authorization. Private storage only for approved required documents. Define retention/deletion before production data collection. Do not add payment, live flight APIs, visa integrations, CMS/admin dashboard, or unrelated portal functionality without explicit approval. Use development-only mocks if provider, credentials, schema, or privacy decisions are pending, and label them clearly.

## Copywriting
Write concise, polished, natural English. Avoid lorem ipsum, AI filler, robotic slogans, keyword stuffing, and unsupported claims. Use approved-direction copy:
- Education heading: “Your Gateway to Higher Education in Ethiopia”
- Education support: “Explore academic opportunities in Ethiopia with guidance on institutions, admission pathways, and scholarship information.”
- Travel heading: “Explore the World with Imperial Route”
- Travel support: “Get assistance with flight enquiries, visa guidance, hotel reservations, and travel planning.”
- Core services heading: “Guidance for Your Education and Travel Goals”
- Student CTA: “Start Your Application”
- Travel CTA: “Send a Travel Enquiry”
- Final CTA: “Where Would You Like Your Next Journey to Lead?”

Write suitable About, Education, Travel, News, and Contact copy using known facts only. Address, phone, email, opening hours, university/airline/hotel partners, testimonials, social URLs, statistics, awards, accreditation, and years of experience must remain clearly marked development placeholders until provided and verified. Never promise scholarships, admission, visa approval, flight availability, or hotel reservations.

## Engineering
- Use Next.js App Router + TypeScript + Tailwind CSS unless audit finds an existing approved setup to preserve.
- Centralize tokens; no scattered arbitrary hex codes.
- Reusable components: SiteHeader, DesktopNavigation, MobileNavigation, SplitHero, HeroPanel, TrustStrip, ServiceCard, SectionHeading, CTASection, SiteFooter, FormField, FormStepper, TravelEnquiryForm, StudentApplicationForm.
- Semantic HTML, keyboard-operable controls, visible focus, proper labels, responsive images with dimensions.
- Add page metadata, Open Graph basics, sitemap, robots behavior, and favicon metadata.
- Avoid unnecessary dependencies and client JS.
- Never expose secrets or real student/customer data in source control.

## Validation and handoff
Run lint, TypeScript checks, tests, and production build. Verify no broken links/dead CTAs; test 360, 390, 768, 1024, 1280, 1440, 1920px; keyboard navigation, focus, reduced motion; form validation and all submission states; RLS/private document access if backend is implemented; no horizontal overflow/layout shift/clipped text. Report changed files, commands/results, preview screenshots, limitations, and missing owner inputs.

## Definition of done
The website is recognizably the approved Imperial Route design across devices, all content is English, brand artwork is preserved, Travel enquiry and Student application are distinct workflows, sensitive data is protected, and validation passes. Do not claim production integrations or security tests that were not actually completed.
