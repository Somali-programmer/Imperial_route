# Imperial Route — Approved UI Design System

**Status:** Design baseline for implementation  
**Product:** Imperial Route — International Education Consultancy and Travel Agency  
**Design direction:** Premium Corporate  
**Language:** English only  
**Architecture direction:** Next.js App Router + TypeScript + Tailwind CSS + Supabase

## 1. Source of truth — mandatory

The canonical product, scope, and engineering specification is [`../PROJECT_OVERVIEW.md`](../PROJECT_OVERVIEW.md). This file is a supporting visual design specification. In a conflict, the project overview governs product/engineering requirements and the approved UI reference governs visual composition.

The **UI Design Reference image in `design/references/` is the single visual source of truth** for the website. Reproduce its visual direction faithfully. Do not redesign it, reinterpret it, replace it with a generic travel-agency template, or substitute an independently invented layout.

The reference takes precedence over conflicting descriptions elsewhere in the repository. If any document, prompt, or implementation instruction conflicts with the reference, follow the reference and update the conflicting instruction.

This applies to:
- Header and navigation proportions.
- Logo placement and scale.
- Hero composition, panel arrangement, image placement, text alignment, and CTA placement.
- Section order and visual hierarchy.
- Color usage, typography, spacing, borders, radii, shadows, and decorative details.
- Desktop, tablet, and mobile presentation wherever the reference shows those viewport states.

**Responsive rule:** follow the responsive behavior visible in the reference. Do not independently decide to stack hero panels, create a carousel/two-slide selector, add autoplay, or change the mobile composition unless that behavior is explicitly visible in the reference. Where a viewport is not shown, adapt the same visual system conservatively while preserving hierarchy, service balance, usability, and accessibility. Do not invent a new visual concept.

The official logo and standalone emblem artwork are brand assets, not design prompts. Preserve their proportions, colors, and artwork. Never redraw, distort, crop, recolor, or replace them.

The supplied reference is a visual target, not permission to use unlicensed third-party photography. Replace mockup photography with licensed or client-approved assets while matching the reference's subject, crop, placement, and visual treatment.

## 2. Brand palette

Use these as implementation tokens sampled/derived from the supplied brand artwork. The reference governs where and how each color is used.

| Token | Hex | Intended use |
|---|---|---|
| Navy 950 | `#000F41` | Primary brand/header/footer background |
| Navy 900 | `#06143B` | Hero panels, dark surfaces |
| Navy 800 | `#10234D` | Secondary dark surface |
| Gold 500 | `#F5C800` | Main CTA, active navigation, highlights |
| Gold 600 | `#D9A900` | Gold hover/deeper accent |
| Gold 300 | `#FFDF55` | Decorative highlight only |
| White | `#FFFFFF` | Cards and primary content background |
| Slate 50 | `#F4F7FC` | Alternate section background |
| Slate 100 | `#E7ECF4` | Borders/dividers |
| Slate 600 | `#536078` | Secondary body text |
| Slate 900 | `#172033` | Main text on light surfaces |

Gold text on white is not an acceptable default for small text. Use navy text on gold buttons where consistent with the reference. Check all text/background pairs for WCAG 2.2 AA contrast. Do not introduce gradients, extra accent colors, or random tints without a clear token-level reason.

## 3. Typography

- **Display/headings:** `Playfair Display` (serif), used selectively for premium editorial headings and the brand feel.
- **Body/UI:** `Inter` (sans-serif), for navigation, paragraphs, forms, labels, buttons, and utility text.
- Use supplied logo artwork for brand lettering; never typeset a substitute logo.
- Match the reference's font hierarchy, scale, weight, line-height, and alignment. Body text must remain readable on small screens.

## 4. Layout and visual language

- Overall feel: established, premium, clear, credible, welcoming, and service-oriented.
- Main content max-width: approximately 1240px unless the reference clearly specifies another proportion.
- Use a consistent 4px spacing rhythm: 4, 8, 12, 16, 24, 32, 48, 64, 80, 96px.
- Use restrained radii and shadows consistent with the reference.
- Use one consistent icon family (Lucide or equivalent) with consistent stroke weight.
- Do not add glassmorphism, floating widgets, animated counters, parallax, noisy patterns, or decorative blobs that are absent from the reference.

## 5. Header and navigation

Use the reference for the exact header composition, height, alignment, logo scale, spacing, and responsive treatment.

Required navigation destinations:
- Home
- About Us
- Education
- Travel
- News & Updates
- Contact
- Apply Now

Education and Travel may have dropdowns only when real child pages exist. Keep keyboard navigation, visible focus, and mobile menu behavior accessible. A utility row for official email, phone, location, and social links may appear only after verified details are supplied.

## 6. Homepage structure

The reference governs the exact visual composition and section treatment. The following business content must be represented without changing the reference's design language:

1. Header and navigation.
2. Hero presenting both Education Consultancy and Travel Agency.
3. Trust/service indicators.
4. Core Services.
5. Study in Ethiopia.
6. Partner Universities.
7. Travel Services.
8. Why Choose Imperial Route?
9. News, Scholarships and Promotions.
10. Testimonials, final CTA and Footer.

If the reference groups, combines, or orders these elements differently, preserve its visible composition while ensuring all approved business information is covered. Do not add fabricated content to fill a section. Hide unavailable content or use clearly marked development placeholders.

## 7. Business divisions and content

### Education Consultancy
- Study opportunities in Ethiopia.
- University and program information.
- Admission guidance.
- Scholarship information.
- Student recruitment and support.

### Travel Agency
- Flight booking assistance.
- Visa guidance.
- Hotel reservations.
- Travel packages and tours.

Only present services confirmed as offered by the business. Do not imply a photographed institution, airline, or hotel is a formal partner.

## 8. Forms and user journeys

### Travel enquiry (not a booking engine)
The Travel CTA opens a dedicated Travel page or enquiry section with a travel enquiry form. Suggested fields:
- Full name
- Email address
- Phone / WhatsApp
- Service type (Flight booking, Visa assistance, Hotel reservation, Tour package, Other)
- Departure location (where relevant)
- Destination
- Preferred travel date
- Return date (optional)
- Number of travellers
- Message / additional requirements
- Consent to be contacted

Show conditional fields only when relevant. Validate on client and server. Provide clear submitting, success, validation-error, and server-error states. Submission means **enquiry received**, not ticket issued, reservation confirmed, visa approved, or payment completed. Do not collect passport scans or sensitive travel documents in a general enquiry form.

### Education: student application form
The Education CTA and **Apply Now** should route to a dedicated student application flow. Suggested stages:
1. Personal information.
2. Academic background.
3. Study preferences.
4. Supporting information and document upload only if required.
5. Review and consent.

Use a stepper with progress, save/resume only if securely implemented, clear validation, and a review step. Do not ask for unnecessary sensitive information. Uploads must use private storage, server-side validation, size/type limits, and access controls. Never expose student documents through public URLs. Clearly state that submission does not guarantee admission, scholarship, or visa approval.

## 9. Content and copywriting requirements

**All user-facing website content must be in English.** Write clear, professional, human-sounding copy. Avoid exaggerated marketing claims, keyword stuffing, vague AI-style slogans, and generic filler.

Do not claim guaranteed scholarships, admission, visa approval, lowest prices, official airline/university partnerships, accreditations, years of experience, number of students, or 24/7 service unless the client supplies evidence and approves the wording. Contact details, address, social accounts, testimonials, partner logos, and legal statements must be supplied and verified.

## 10. Imagery and assets

- Education imagery: authentic, licensed photographs of students, learning environments, universities, and campus life.
- Travel imagery: licensed aircraft, destinations, airports, accommodation, and travel experiences.
- Match the reference's image placement, aspect ratio, crop, and visual treatment.
- Use real image assets with appropriate alt text; do not embed text into photos.
- Optimize images and define dimensions to avoid layout shift.
- Preserve official logo proportions, colors, and clear space.

## 11. Favicon and app icon

Use the supplied standalone crowned globe + IR monogram + aircraft artwork as the only favicon source. Preserve source artwork and proportions. Do not substitute the wide wordmark for the favicon. Keep existing approved favicon assets intact; do not regenerate or overwrite them without a separate asset audit and approval.

## 12. Accessibility and quality

Target WCAG 2.2 AA:
- Semantic landmarks and logical heading structure.
- Keyboard-operable navigation and forms.
- Visible focus states.
- Proper labels and associated validation errors.
- Accessible dropdowns and menu states.
- Contrast checked for all text and controls.
- Meaningful alt text; empty alt for decorative imagery.
- Reduced-motion support.
- Touch targets around 44×44 CSS pixels or larger.
- No information conveyed by color alone.

## 13. Acceptance criteria

The design is ready for implementation review when:
- It faithfully follows the exact UI Design Reference in `design/references/`.
- No independently invented hero or mobile interaction replaces the reference.
- Official brand artwork is preserved.
- Colors, typography, spacing, and responsive behavior match the reference.
- Education and Travel are both clearly represented.
- Travel is an enquiry, not a pretend booking.
- Education is a structured student application.
- All website UI and copy are English.
- No unverified company details or claims appear.
- All buttons, links, dropdowns, and forms have real, defined behavior.
- Responsive layouts preserve the reference's visual hierarchy and remain usable.
- Accessibility, SEO, and performance requirements are met.
