# Imperial Route — Phase 1 Requirements and Implementation Pack

**Status:** Approved planning baseline  
**Phase:** Design Planning and Homepage UI/UX  
**Brand direction:** Premium Corporate  
**Website language:** English  
**Primary audience:** Prospective international students and travellers  
**Implementation target:** Google AI Studio, using the repository as the source of truth

## 1. Product definition

Imperial Route is an international education consultancy and travel agency. The website must present two equally important service divisions:

1. **Education Consultancy:** study opportunities in Ethiopia, admission guidance, scholarship information, university information, and student support.
2. **Travel Agency:** flight booking assistance, visa guidance, hotel reservations, and tour packages, subject to confirmation that each service is offered.

The site must feel like an established international consultancy brand. It must not resemble a generic travel-agency template with education content added as an afterthought.

## 2. Approved design decisions

- Design direction: Premium Corporate.
- Palette: Navy Blue, Gold, White, supported by restrained neutral surfaces.
- Headings: Playfair Display.
- Body and interface: Inter.
- Desktop hero: Split Hero with two balanced service panels.
- Desktop panel order: Education left; Travel right.
- A restrained diagonal gold divider separates the panels.
- Mobile hero: use the owner-approved two-slide carousel (Education and Travel), automatically advancing after a 5-second dwell. Provide visible, accessible manual controls. Pause rotation during user interaction, respect reduced-motion preferences, and do not make swipe the only navigation method. Tablet follows the approved reference; adapt conservatively at unshown widths.
- Website copy and all user-facing UI: English.
- Layout: mobile-first, responsive, accessible.
- Use the existing official brand assets; do not redraw or reinterpret the logo.

### 2.1 Canonical color tokens

Use [`design/tokens/colors.json`](tokens/colors.json) as the single source of truth for all brand colors, HEX values, semantic roles, and usage restrictions. Do not hardcode duplicate palette values or introduce unapproved colors. Any palette change requires explicit owner approval. Verify text/background contrast against WCAG 2.2 AA.

### 2.2 Layout rules

- Main content max-width: approximately 1240px.
- Center the content and use fluid side gutters.
- Use a consistent 4px spacing rhythm: 4, 8, 12, 16, 24, 32, 48, 64, 80, 96px.
- Control radius: 8px; cards: 12–16px.
- Use restrained borders and consistent shadows.
- Use one consistent line-icon family.
- Avoid excessive glassmorphism, decorative blobs, parallax, animated counters, and unnecessary motion.

## 3. Homepage information architecture

Implement these sections in this order:

1. Header and navigation.
2. Split Hero.
3. Trust and service indicators.
4. Our Core Services.
5. Study in Ethiopia.
6. Partner Universities.
7. Travel Services.
8. Why Choose Imperial Route?
9. News, Scholarships and Promotions.
10. Testimonials, final CTA and Footer.

Do not publish empty or fabricated content to fill a section. If verified partner-university data, current news, or approved testimonials are not available, use a clearly labelled development placeholder or hide the relevant content block until real content is supplied. Never publish fake institutions, testimonials, statistics, accreditation, awards, or partnership claims.

### 3.1 Header and navigation

Desktop navigation:
- Official Imperial Route logo at left.
- Home
- About Us
- Education
- Travel
- News & Updates
- Contact
- Apply Now CTA

Behavior:
- Sticky header after scroll, without obscuring page content.
- Education and Travel dropdowns only when real child routes exist.
- Visible active state and clear keyboard focus.
- Apply Now routes to the student application flow.
- Mobile navigation uses an accessible menu button and panel. Keep Apply Now discoverable.
- A top utility bar is optional and must not be populated until official contact details are verified.

### 3.2 Hero content

**Education panel**
- Eyebrow: STUDY IN ETHIOPIA
- Heading: Your Gateway to Higher Education in Ethiopia
- Supporting copy: Explore academic opportunities in Ethiopia with guidance on institutions, admission pathways, and scholarship information.
- CTA: Explore Education
- Destination: /education

**Travel panel**
- Eyebrow: TRAVEL WORLDWIDE
- Heading: Explore the World with Imperial Route
- Supporting copy: Get assistance with flight enquiries, visa guidance, hotel reservations, and travel planning.
- CTA: Explore Travel Services
- Destination: /travel

Each panel must have relevant licensed or client-approved photography. Both services receive equal visual priority. Use overlays only where necessary to maintain readable text contrast.

### 3.3 Trust and service indicators

Suggested descriptors:
- Education Consultancy
- Travel Agency
- Trusted & Reliable
- Global Opportunities

Treat these as service/value descriptors, not accreditation, guarantees, or quantified claims. Remove or revise any descriptor the company cannot substantiate. Do not add 24/7 support unless confirmed.

### 3.4 Core services

Present two balanced service cards.

**Education Consultancy**
- University Admissions
- Scholarship Opportunities
- Application Guidance
- International Student Support

**Travel Agency**
- Flight Booking Assistance
- Visa Assistance
- Hotel Reservations
- Tour Packages

Only show services that the business confirms it provides. Each card needs relevant imagery, concise copy, and one clear CTA.

### 3.5 Study in Ethiopia

Explain the value of studying in Ethiopia and the consultancy support available. Include:
- Why Study in Ethiopia?
- Study/admission pathway overview.
- Partner Universities (only confirmed partners).
- Scholarship Opportunities (current and verified only).
- Admission Process.
- CTA: Discover Study Opportunities.

Do not imply an institution is a partner merely because its image or name appears. University logos require permission or an approved source.

### 3.6 Partner Universities

Each approved university card may contain:
- Official logo or approved image.
- University name.
- City/region.
- Short factual description.
- View University action.

Only publish institutions and partnership claims confirmed by the business. Keep the data model ready for verified records, but do not seed fabricated institutions.

### 3.7 Travel services

Service cards:
- Flight Booking Assistance
- Visa Assistance
- Hotel Reservations
- Tour Packages

Each card uses a distinct relevant image and a Request Assistance CTA. This is an enquiry journey, not a live booking engine. Do not claim ticket issuance, hotel confirmation, visa approval, real-time availability, or payment processing.

### 3.8 Why Choose Imperial Route?

Use three or four concise, evidence-based reasons. Do not invent years of experience, customer totals, success rates, partner counts, accreditations, awards, or guarantees.

### 3.9 News, scholarships and promotions

Content must be dated and maintained. Each item should have a title, category, publication date, concise summary, and destination where available. Expired scholarship or admission notices must be removed or visibly marked expired. If there is no current verified content, hide the section rather than render fake articles.

### 3.10 Testimonials, final CTA and footer

Testimonials may only be published with authentic approved customer feedback and permission. Do not create placeholder quotes that look real.

Final CTA should provide two distinct actions:
- Start Your Application → /education/apply
- Send a Travel Enquiry → /travel#enquiry

Footer:
- Official logo and concise company description.
- Quick navigation.
- Education links.
- Travel links.
- Verified contact details.
- Approved social links.
- Privacy Policy and Terms links only when actual legal pages/content are available.

## 4. Routes and page scope

Required public routes:
- /
- /about
- /education
- /education/apply
- /travel
- /news
- /contact

Phase 1 implementation priority is the homepage UI and its shared shell. Other pages may be created as minimal, coherent route shells only if required to make navigation destinations real. Do not expand into a full admin dashboard or portal in this phase.

## 5. User journeys

### 5.1 Student application

Apply Now and education application CTAs route to /education/apply.

Recommended multi-step stages:
1. Personal information: full name, email, phone, country of residence.
2. Academic background: latest qualification, institution, graduation year, and relevant result.
3. Study preferences: intended level, field/program, preferred institution, intended intake.
4. Supporting information: message and document upload only when required.
5. Review, privacy notice, explicit consent, and submit.

Requirements:
- Per-step validation and visible progress.
- Review before submission.
- Collect only necessary information.
- Do not implement save/resume unless securely supported.
- Any uploaded documents must be private, validated server-side, size/type limited, and accessible only to authorized staff.
- Submission is a request for consultancy; it does not guarantee admission, scholarship, or visa approval.

### 5.2 Travel enquiry

Travel CTAs route to /travel#enquiry.

Suggested fields:
- Full name.
- Email address.
- Phone/WhatsApp.
- Service type: Flight booking, Visa assistance, Hotel reservation, Tour package, Other.
- Departure location, when relevant.
- Destination.
- Preferred departure date.
- Optional return date.
- Number of travellers.
- Message/additional requirements.
- Consent to be contacted.

Use conditional fields where relevant. Provide validation, submitting, success, and error states. A successful submission means the enquiry was received only. Do not collect passport scans or sensitive travel documents through a general enquiry form.

## 6. Technical architecture

Target stack:
- Next.js App Router.
- TypeScript with strict mode.
- Tailwind CSS.
- Supabase for future database, authentication, storage, and staff access.
- Vercel for deployment.

Implementation rules:
- Audit the repository before adding code.
- Preserve existing assets and useful work.
- Use reusable components and centralized design tokens.
- Prefer Server Components; add Client Components only for genuine interaction.
- Use server-side validation for any form submission.
- Never expose service-role keys or secrets in browser code.
- No live flight API, payment gateway, visa integration, CMS, admin dashboard, or unrelated portal in Phase 1.
- Do not connect Supabase or create production tables unless explicitly included in the approved implementation task. UI forms may use clearly labelled development mocks until backend requirements and credentials are confirmed.
- Never put real student/customer data or secrets in source control.

Suggested component groups:
- layout: SiteHeader, DesktopNavigation, MobileNavigation, SiteFooter.
- home: SplitHero, HeroPanel, TrustStrip, CoreServices, StudyInEthiopia, PartnerUniversities, TravelServices, WhyChooseUs, NewsUpdates, FinalCTA.
- shared: Button, SectionHeading, Container, ServiceCard, ImageFrame.
- forms: FormField, FormStepper, StudentApplicationForm, TravelEnquiryForm.

## 7. Responsive requirements

Mobile-first breakpoints:
- Small mobile: 360–389px.
- Standard mobile: 390–639px.
- Tablet: 640–1023px.
- Laptop: 1024–1279px.
- Desktop: 1280px and above.

At minimum, verify 360, 390, 768, 1024, 1280, 1440, and 1920px.

Mobile:
- Implement the two-slide mobile hero with a 5-second automatic dwell and visible, accessible manual controls. Ensure both Education and Travel remain discoverable without relying on autoplay.
- Stack cards and form fields in one column.
- Touch targets approximately 44×44 CSS pixels or larger.
- No horizontal overflow, clipped content, or tiny navigation text.

Tablet:
- Match the tablet composition shown in the approved UI reference. If the reference does not show the target width, adapt the same visual system conservatively without changing the hero concept.
- Collapse navigation before it becomes crowded.

Desktop:
- Balanced two-panel hero with a restrained diagonal gold divider.
- Consistent content grid and section alignment.
- Avoid excessive whitespace or oversized typography on large displays.

## 8. Accessibility, SEO and performance

Target WCAG 2.2 AA:
- Semantic landmarks and logical heading order.
- Keyboard-operable navigation, dropdowns, and forms.
- Visible focus states.
- Correct labels and accessible validation errors.
- Contrast verification for text and controls.
- Meaningful alt text; empty alt for decorative images.
- Reduced-motion support.
- Do not rely on color alone to convey state.

SEO/performance:
- Unique page title and description.
- Open Graph metadata.
- Sitemap and robots behavior appropriate to the site.
- Optimized responsive images with dimensions.
- Avoid layout shift and unnecessary client JavaScript.
- Use meaningful internal links and descriptive image alt text.

## 9. Content and asset governance

All website UI and copy must be in English. Write natural, concise, professional copy. Avoid lorem ipsum, generic AI slogans, keyword stuffing, and exaggerated promises.

The following must remain placeholders until supplied and verified:
- Phone, email, address, opening hours.
- Social media URLs.
- Partner universities and logos.
- Testimonials and customer names/photos.
- Statistics, awards, accreditation, experience claims.
- Legal policy text.
- Any service whose availability has not been confirmed.

Use approved Imperial Route logo and favicon assets already present at repository root. Preserve the source artwork. Do not recreate the logo, recolor it, distort it, or substitute the wordmark for the emblem icon.

Use licensed or client-approved photography. Reference mockup photos are not automatically licensed for production. Do not imply that a pictured institution, airline, hotel, or destination is a formal partner.

## 10. Acceptance criteria

Phase 1 homepage is ready for review when:
- The approved Imperial Route brand assets are preserved.
- Navy, gold, white, typography, spacing, and component styles are consistent.
- Both Education and Travel are equally visible and understandable.
- Desktop hero matches the approved UI reference. Mobile uses the approved two-slide Education/Travel carousel with 5-second automatic rotation and manual accessible controls, pauses during user interaction, and respects reduced-motion preferences.
- All homepage sections follow the approved order.
- University, news, testimonial, and company claims are verified or clearly withheld.
- Every visible CTA and navigation item has a defined working destination.
- Student application and travel enquiry remain distinct journeys.
- No pretend live booking or guaranteed outcomes are presented.
- Responsive checks pass at all required widths.
- Keyboard, focus, contrast, and reduced-motion checks pass.
- Images are optimized and do not cause layout shift.
- Metadata and basic SEO are in place.
- Lint, TypeScript, tests (if present), and production build pass.

## 11. Phase boundaries

**Included now:** repository audit, design tokens, homepage structure, responsive homepage UI, shared navigation/footer, defined CTA destinations, accessible interaction, visual QA.

**Deferred:** production Supabase schema, authentication, private document workflow, staff/admin dashboard, CMS, live flight/hotel integrations, payment processing, visa-provider integration, production email/WhatsApp automation.

No deployment, merge, production data change, or third-party integration should be performed without separate approval.
