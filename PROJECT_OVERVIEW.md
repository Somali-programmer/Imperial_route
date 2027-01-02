# Imperial Route — Project Overview & Implementation Specification

**Document status:** Canonical project source of truth  
**Project:** Imperial Route — Educational Consultancy and Travel Agency  
**Design direction:** Premium Corporate  
**Website language:** English only  
**Approved stack:** Next.js App Router, TypeScript, Tailwind CSS, Supabase  
**Current stage:** Phase 1 — Design planning and homepage UI/UX  
**Document owner:** Project owner / Imperial Route

> This document replaces the earlier overlapping design and handoff documents. Treat it as the single authoritative specification for product scope, brand, visual design, content, implementation, and acceptance. If an older note conflicts with this document or the approved visual reference, this document and the reference take precedence.

---

## 1. Project overview

Imperial Route is an Educational Consultancy and Travel Agency. The website must communicate both business divisions clearly and with equal importance:

1. **Education Consultancy:** information and guidance for people exploring higher-education opportunities in Ethiopia, including institutions, admission pathways, academic programmes, and scholarship information.
2. **Travel Agency:** assistance with travel enquiries such as flight booking, visa guidance, hotel reservations, and tour packages, limited to services the company confirms it provides.

The website is a professional corporate website and lead-generation platform. It is not a live flight-booking engine, visa-approval service, university admission portal, payment platform, or staff administration system in the current phase.

Primary audiences:
- Prospective students and families seeking education information and application guidance.
- Individuals and families seeking travel assistance.
- People who need verified company information and a way to contact Imperial Route.

Primary conversion goals:
- Receive a student application through the Student Application Form.
- Receive a travel request through the Travel Enquiry Form.
- Help visitors understand the company's two service divisions and contact the company.

## 2. Approved decisions — do not change without owner approval

| Area | Approved decision |
|---|---|
| Brand positioning | Premium Corporate |
| Palette | Navy Blue + Gold + White |
| Language | English only across all user-facing UI and content |
| Homepage hero | Split Hero, Education and Travel |
| Hero hierarchy | Education first/left; Travel second/right |
| Hero separator | Restrained diagonal gold divider, as shown in the reference |
| Responsive design | Follow the actual mobile/tablet/desktop composition in the approved reference |
| Student journey | Student Application Form |
| Travel journey | Travel Enquiry Form, not instant booking |
| Frontend | Next.js App Router + TypeScript |
| Styling | Tailwind CSS with centralized tokens |
| Backend direction | Supabase |
| Deployment direction | Vercel |
| Brand artwork | Use supplied logo and emblem without redesigning them |

Do not replace the approved visual reference with a generic travel template or a newly invented design. The owner has explicitly approved a mobile two-slide hero: Education and Travel, with automatic rotation after a 5-second dwell and manual user controls. Do not add other unapproved hero structures.

## 3. Brand and design system

### 3.1 Canonical color tokens

The machine-readable source of truth is [`design/tokens/colors.json`](design/tokens/colors.json). Implementations and supporting documentation must consume or reference that file rather than duplicating HEX values. The token values and usage rules require explicit owner approval before changes.

### 3.2 Typography

- **Playfair Display:** premium editorial headings and selected display text.
- **Inter:** body copy, navigation, labels, forms, buttons, and interface text.
- Use the supplied logo artwork for the brand lettering. Never recreate the wordmark with typed text.
- Preserve a clear type scale and comfortable line-height across screen sizes.

### 3.3 Layout and components

- Use a centered content grid, approximately 1240px maximum width on large screens, with fluid gutters.
- Use a consistent 4px spacing rhythm: 4, 8, 12, 16, 24, 32, 48, 64, 80, 96px.
- Use restrained radii, borders, and shadows consistent with the reference.
- Use one consistent icon family and stroke weight.
- Keep section spacing, card padding, heading alignment, and CTA treatment consistent throughout the website.
- Avoid unnecessary motion, parallax, glassmorphism, floating widgets, animated counters, and heavy 3D styling.

## 4. Visual source of truth and reference assets

The approved homepage UI reference and official brand reference images are present in `design/references/` on this unified branch:
- `design/references/UI-design-reference.webp` — approved responsive homepage visual reference.
- `design/references/header-name.webp` — horizontal brand lockup reference.
- `design/references/logo.webp` — standalone emblem reference.

The implementation agent must inspect these exact repository files before coding. Do not substitute a generic template or guess the visual layout.

Reference priority once supplied:
1. The approved UI reference governs layout, proportions, responsive presentation, image placement, visual hierarchy, and styling.
2. This document governs business content, functionality, implementation constraints, and acceptance criteria.
3. If an older prompt or document conflicts with this specification, disregard the outdated instruction and report the conflict.

The reference is a design target, not proof that mockup photography is licensed. Use client-approved or properly licensed photographs in the implementation. Match the reference's subject category, composition, crop, and treatment. Never imply that a pictured university, airline, or hotel is a formal partner.

### 4.1 Official brand assets

Preserve the logo and emblem artwork. Do not redraw, stretch, distort, crop, recolor, add effects to, or replace the official artwork. Use the horizontal wordmark in suitable brand/header/footer placements and the standalone emblem for icon contexts.

### 4.2 Favicon package already in main

The favicon package has already been added to the repository root on `main`. Preserve these files and use them; do not regenerate, overwrite, rename, or duplicate them:

- `favicon.ico`
- `favicon-16x16.png`
- `favicon-32x32.png`
- `favicon-48x48.png`
- `favicon-64x64.png`
- `favicon-96x96.png`
- `favicon-128x128.png`
- `favicon-180x180.png`
- `favicon-192x192.png`
- `favicon-256x256.png`
- `favicon-512x512.png`
- `apple-touch-icon.png`
- `android-chrome-192x192.png`
- `android-chrome-512x512.png`
- `icon-source.png`
- `site.webmanifest`

The agent must inspect the package and configure the Next.js metadata/icons correctly. Check that the manifest paths match the actual root/public asset strategy. If the project uses a Next.js `public/` directory, move/copy assets only as part of a deliberate integration and avoid keeping unnecessary duplicates. Do not assume that files in the repository root are automatically served as public web assets.

## 5. Homepage information architecture

Follow the approved visual reference for exact composition, grouping, section order, proportions, and responsive behavior. The homepage must cover these business content areas without forcing a different visual layout:

1. Header and navigation.
2. Hero presenting Education Consultancy and Travel Agency.
3. Trust/service indicators.
4. Core Services.
5. Study in Ethiopia.
6. Partner Universities — verified partners only.
7. Travel Services.
8. Why Choose Imperial Route?
9. News, Scholarships and Promotions — current, dated information only.
10. Testimonials — authentic approved feedback only.
11. Final CTA.
12. Footer.

If content is not available or verified, hide the relevant section or use an unmistakably internal development placeholder. Never publish fake partner universities, logos, testimonials, statistics, promotions, accreditation, awards, or company-history claims.

### 5.1 Header and navigation

Required navigation:
- Home
- About Us
- Education
- Travel
- News & Updates
- Contact
- Apply Now

Use the logo placement, proportions, alignment, spacing, and responsive navigation behavior visible in the reference. Education and Travel dropdowns are allowed only when real child routes exist. Provide keyboard-operable menus and visible focus states. A contact utility row may be added only after official email, phone, location, and social details are supplied and verified.

### 5.2 Hero copy

**Education panel**
- Eyebrow: `STUDY IN ETHIOPIA`
- Heading: `Your Gateway to Higher Education in Ethiopia`
- Supporting copy: `Explore academic opportunities in Ethiopia with guidance on institutions, admission pathways, and scholarship information.`
- CTA: `Explore Education`
- Destination: `/education`

**Travel panel**
- Eyebrow: `TRAVEL WORLDWIDE`
- Heading: `Explore the World with Imperial Route`
- Supporting copy: `Get assistance with flight enquiries, visa guidance, hotel reservations, and travel planning.`
- CTA: `Explore Travel Services`
- Destination: `/travel`

Both business divisions must be clear and receive balanced visual importance. Use image overlays only where needed for text legibility.

### 5.3 Trust/service indicators

Approved content direction:
- Education Consultancy
- Travel Agency
- Trusted & Reliable
- Global Opportunities

These are descriptive labels, not evidence of accreditation, guarantees, or quantified performance. Do not claim 24/7 support unless confirmed.

### 5.4 Core service content

**Education Consultancy**
- University and programme information.
- Admission guidance.
- Scholarship information.
- Student application support.

**Travel Agency**
- Flight booking assistance.
- Visa guidance.
- Hotel reservations.
- Tour packages.

Only publish services confirmed as offered by the business. Each service area needs concise copy and a clear action.

### 5.5 Study in Ethiopia and partner universities

Explain the education consultancy service and the steps a prospective student can take. University names, partner status, logos, admission criteria, fees, deadlines, and scholarship information must be verified before publication. Do not imply a partnership based on a photograph or a university name appearing on the website.

### 5.6 Travel services

Describe the travel services actually offered and direct visitors to the enquiry form. Do not represent the site as having live inventory, real-time availability, ticket issuance, hotel confirmation, visa approval, or payment processing.

### 5.7 Why Choose Imperial Route?

Use concise, factual differentiators supported by information from the business. Do not invent years of experience, customer counts, success rates, partner counts, awards, or accreditations.

### 5.8 News, scholarships and promotions

Only publish dated, current, verified information. Expired notices must be removed or clearly marked expired. If no current content is supplied, hide the section rather than create fictitious news.

### 5.9 Testimonials and footer

Testimonials require authentic customer feedback and permission. Do not fabricate quotes or names.

Footer may include:
- Official logo and short company description.
- Navigation and service links.
- Verified contact information.
- Approved social profiles.
- Privacy Policy and Terms links only when the actual legal content exists.

## 6. Required routes

| Route | Purpose |
|---|---|
| `/` | Homepage |
| `/about` | Company introduction and approach |
| `/education` | Education consultancy services and study information |
| `/education/apply` | Student application form |
| `/travel` | Travel services and travel enquiry form |
| `/news` | News, scholarships and updates |
| `/contact` | Verified contact details and general enquiry |

Phase 1 priority is the homepage UI/UX and shared site shell. Other pages may be built as coherent route pages or minimal functional route shells as needed to ensure that navigation and CTAs do not lead to dead links. Do not expand into a full admin dashboard or student portal in Phase 1.

## 7. Forms and user journeys

### 7.1 Travel Enquiry Form

This is an enquiry form, not a booking engine.

Suggested fields:
- Full name.
- Email address.
- Phone / WhatsApp.
- Service type: Flight booking, Visa assistance, Hotel reservation, Tour package, Other.
- Departure city/country, when relevant.
- Destination.
- Preferred departure date.
- Return date, optional.
- Number of travellers.
- Message / additional requirements.
- Consent to be contacted.

Behavior:
- Show conditional fields only when relevant to the selected service.
- Validate required fields on both client and server.
- Show submitting, success, validation-error, and server-error states.
- A successful submission means the enquiry was received only.
- Never state or imply that a flight, hotel, tour, or visa is confirmed or approved.
- Do not request passport scans or sensitive travel documents in the general enquiry form.

CTA wording: `Send a Travel Enquiry`. Suggested anchor: `/travel#enquiry`.

### 7.2 Student Application Form

Create a clear multi-step application:

1. **Personal information:** full name, email, phone, country of residence, and only other necessary fields.
2. **Academic background:** latest qualification, institution, graduation year, and relevant results.
3. **Study preferences:** intended study level, field/programme, preferred institution, and intended intake.
4. **Supporting information:** message and document upload only if the business requires them.
5. **Review and consent:** privacy notice, explicit consent, review, and submission.

Behavior:
- Display progress and validate each step.
- Allow the applicant to review information before submission.
- Collect only necessary personal information.
- Do not implement save/resume unless it is securely supported.
- If document uploads are required, use private storage, server-side file validation, strict size/type limits, and authorized staff access only.
- Never expose private student documents through public URLs.
- Clearly state that submitting an application does not guarantee admission, scholarship, or visa approval.

CTA wording: `Start Your Application` or `Apply Now`.

## 8. Technical architecture and engineering rules

Approved target stack:
- Next.js App Router.
- TypeScript with strict mode.
- Tailwind CSS.
- Supabase for approved backend requirements.
- Vercel deployment.

Implementation rules:
- Audit the existing repository before changing files. Confirm framework, dependencies, scripts, routes, current assets, package manager, and any existing code.
- Preserve useful work and existing approved assets.
- Use centralized design tokens for the approved palette, typography, spacing, radii, and component states.
- Prefer Server Components; use Client Components only for actual interactions.
- Use reusable components where appropriate, without forcing component boundaries that distort the visual reference.
- Validate form data on the server.
- Keep service-role keys and all secrets server-only.
- Never commit real student/customer information or secrets.
- Add page metadata, Open Graph basics, sitemap, and appropriate robots behavior.
- Optimize images and prevent layout shift.
- Do not add unnecessary dependencies.

Suggested component responsibilities:
- Shared shell: SiteHeader, DesktopNavigation, MobileNavigation, SiteFooter.
- Homepage: SplitHero, HeroPanel, TrustStrip, CoreServices, StudyInEthiopia, PartnerUniversities, TravelServices, WhyChooseUs, NewsUpdates, Testimonials, FinalCTA.
- Shared UI: Container, Button, SectionHeading, ServiceCard, FormField.
- Forms: StudentApplicationForm, FormStepper, TravelEnquiryForm.

Component names are suggestions, not a mandate. The reference and maintainability take priority.

## 9. Supabase and security boundaries

Supabase is the approved backend direction, but production integration must follow a repository audit and an explicitly approved implementation scope.

Potential data separation:
- `student_applications`
- `travel_enquiries`
- `student_application_documents`, only if document collection is genuinely required.

Security requirements for any approved integration:
- Never expose the service-role key to the browser.
- Validate and normalize all inputs server-side.
- Protect public forms against spam and abuse.
- Anonymous visitors must not be able to read application or enquiry submissions.
- Apply and test Row Level Security (RLS) policies.
- Restrict staff access by explicit roles.
- Store student documents in private storage only.
- Validate file content/type and size server-side.
- Do not expose personal data or document URLs in public logs.
- Establish retention and deletion rules before collecting real student data.

Not included without separate approval:
- Staff/admin dashboard.
- CMS or blog administration.
- Student login/portal.
- Live flight/hotel APIs.
- Visa-provider integrations.
- Payment processing.
- Email/WhatsApp automation.
- Production database changes or migrations.

If credentials, business rules, or privacy decisions are not available, use clearly labelled development mocks. Never invent credentials or claim a production integration is complete when it is not.

## 10. Responsive behavior

The approved reference governs the actual composition at the viewports it shows. Do not impose a new responsive concept.

General responsive rules:
- Preserve the same brand, type hierarchy, content priorities, image treatment, and CTA style.
- Maintain legible copy and usable controls.
- Collapse navigation before it becomes crowded.
- Keep both Education and Travel discoverable.
- Prevent horizontal overflow, clipped content, overlapping text, and tiny tap targets.
- Use a conservative adaptation only where the reference does not show a particular viewport.

Required visual QA widths:
- 360px
- 390px
- 768px
- 1024px
- 1280px
- 1440px
- 1920px

The mobile hero is an owner-approved two-slide carousel: automatically advance after a 5-second dwell, and allow manual switching through visible, accessible controls. Do not make swipe the only navigation method. Pause automatic rotation while a user is interacting with the carousel, and respect reduced-motion preferences.

## 11. Accessibility, SEO and performance

Target WCAG 2.2 AA:
- Semantic landmarks and logical heading hierarchy.
- Keyboard-operable navigation, menus, and forms.
- Visible focus states.
- Correct form labels and accessible validation feedback.
- Verified text/control contrast.
- Meaningful image alt text; empty alt for decorative images.
- Reduced-motion support.
- Do not convey state by color alone.
- Touch targets around 44×44 CSS pixels or larger where practical.

SEO and performance:
- Unique page titles and descriptions.
- Open Graph metadata.
- Sitemap and appropriate robots behavior.
- Optimized responsive images with defined dimensions.
- Avoid unnecessary client-side JavaScript and layout shift.
- Descriptive internal links and image alt text.

## 12. Content governance — information still required from the business

Do not invent or infer the following:
- Official email, phone/WhatsApp, physical address, location, and business hours.
- Social media URLs.
- Confirmed list of services offered.
- Partner universities and permission to use their logos.
- Current scholarship, admission, travel, and promotional information.
- Testimonials and permission to publish them.
- Company history, experience, statistics, awards, and accreditation.
- Approved privacy policy, terms, and data-retention policy.
- Student application document requirements and staff access roles.

Until supplied and approved, omit the content or use clearly labelled internal placeholders that are not presented as public facts.

## 13. AI coding agent operating instructions

The implementation agent must:

1. Read this document fully.
2. Inspect every image in `design/references/` and the existing favicon files before coding.
3. Audit the repository and report the current branch, framework, package manager, project structure, dependencies, existing implementation, and available scripts.
4. Compare the actual reference image with this specification. Report any ambiguity or conflict before making design assumptions.
5. Propose a small implementation plan and work on a dedicated feature branch. Never commit directly to `main`.
6. Implement the homepage and shared shell in small, reviewable stages.
7. Keep all visible copy in English and follow the supplied content exactly where it is specified.
8. Do not invent company facts, partners, contact details, testimonials, or statistics.
9. Do not add unapproved features or backend integrations.
10. Run lint, TypeScript checks, tests (if present), and a production build.
11. Verify all CTAs, navigation destinations, responsive widths, keyboard interaction, focus states, contrast, and reduced-motion behavior.
12. Report changed files, commands and actual results, screenshots, unresolved issues, and any owner-supplied information still required.
13. Do not merge, deploy, or change production data without explicit approval.

## 14. Phase plan and boundaries

### Phase 1 — Design planning and homepage UI/UX
Included:
- Repository audit.
- Design tokens and shared visual rules.
- Homepage implementation based on the approved reference.
- Responsive header/navigation and footer.
- Homepage sections and defined CTA destinations.
- Accessible interactions.
- Visual QA and build verification.

### Phase 2 — Public service pages and enquiry/application UI
- About, Education, Travel, News, and Contact pages.
- Student application form UI.
- Travel enquiry form UI.
- Content review with the business owner.

### Phase 3 — Approved backend integration
- Supabase schema and migrations.
- Secure server-side form submission.
- RLS and staff authorization.
- Private document storage only if required.
- Abuse prevention and retention rules.

### Phase 4 — Final QA and release
- Cross-device and browser testing.
- Accessibility and SEO checks.
- Performance review.
- Owner acceptance.
- Deployment only after explicit approval.

Do not silently expand the scope of one phase into another.

## 15. Definition of done

The Phase 1 homepage is ready for review only when:
- It faithfully follows the approved UI reference at the viewports shown.
- Official logo and favicon artwork are preserved.
- Navy, gold, white, typography, spacing, and component styling are consistent.
- Education and Travel are equally clear.
- All visible website content is in English.
- All navigation and CTAs have defined, working destinations.
- No fake partners, testimonials, statistics, or company claims appear.
- No pretend live booking or guaranteed admission/visa outcomes are presented.
- Responsive QA is completed at the specified widths.
- Keyboard navigation, focus, contrast, and reduced motion are checked.
- Images are optimized and do not cause layout shift.
- Metadata and basic SEO are present.
- Lint, TypeScript, available tests, and production build pass.

The agent must report evidence for each completed item. Do not claim production readiness or security validation that has not been performed.


## 16. Future Admin Dashboard and Content Management Center (CMC)

The future Admin Dashboard and its integrated **Content Management Center (CMC)** are documented as recommended architecture only in [docs/architecture/FUTURE_ADMIN_CMC_ARCHITECTURE.md](docs/architecture/FUTURE_ADMIN_CMC_ARCHITECTURE.md).

This future design is **not approved for implementation yet**. The public website must first be completed, reviewed, and explicitly accepted by the owner. Only after that acceptance may the Admin Dashboard/CMC design, data architecture, backend structure, security model, and technology choices be reviewed for final approval. Implementation requires separate explicit authorization.

The public website must nevertheless be built with maintainability and future scalability in mind: modular feature boundaries, reusable design primitives, typed content contracts, separation of presentation/business logic/data access, server-side validation, secure environment handling, performance discipline, accessibility, and automated quality checks. This preparation must not create premature admin routes, CMS modules, database tables, migrations, or integrations.

The recommended technology direction and exclusions are recorded in the future architecture document. Do not add a second backend framework, separate CMS, microservices, extra state management, or other optional infrastructure without a documented requirement and owner approval.
