# Imperial Route — Approved UI Design System

**Status:** Design baseline for implementation  
**Product:** Imperial Route — Educational Consultancy and Travel Agency  
**Design direction:** Premium Corporate  
**Language:** English only  
**Primary brand colors:** Navy Blue, Gold, White  
**Homepage composition:** Split Hero  
**Architecture direction:** Next.js App Router + TypeScript + Tailwind CSS + Supabase

## 1. Source of truth and visual references

Use the three client-supplied images in the project conversation as the visual source of truth:
1. The wide navy-and-gold Imperial Route wordmark: official brand lockup.
2. The responsive homepage presentation showing tablet, phone, and desktop: authoritative homepage layout and responsive direction.
3. The standalone crowned globe, IR monogram, and aircraft emblem: authoritative favicon/app-icon artwork.

Do not reinterpret the logo, invent a new symbol, or replace the supplied design with a generic travel-agency template. If reference files are added to the repository, store unchanged originals under `design/references/` and use them only as references. The favicon package is derived from the supplied emblem while preserving its proportions and artwork.

The supplied reference is a visual target, not permission to copy unlicensed third-party photography. Replace reference mockup photography with licensed or client-approved assets.

## 2. Brand palette

Use these as initial implementation tokens sampled/derived from the supplied brand artwork. Keep the palette restrained: navy is the structural color, gold is the action/accent color, white is the content surface.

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

Gold text on white is not an acceptable default for small text. Use navy text on gold buttons. Check all text/background pairs for WCAG AA contrast. Do not introduce gradients, extra accent colors, or random tints without a clear token-level reason.

## 3. Typography

- **Display/headings:** `Playfair Display` (serif), used selectively for premium editorial headings and the brand feel.
- **Body/UI:** `Inter` (sans-serif), for navigation, paragraphs, forms, labels, buttons, and utility text.
- Use supplied logo artwork for brand lettering; never typeset a substitute logo.
- Headings use a consistent scale and line-height. Body text must remain readable on small screens. Avoid excessive uppercase text and long centered paragraphs.

## 4. Layout and visual language

- Overall feel: established, premium, clear, credible, welcoming, and service-oriented.
- Main content max-width: approximately 1240px; centered with fluid side gutters.
- Use a 4px spacing rhythm: 4, 8, 12, 16, 24, 32, 48, 64, 80, 96px.
- Use a restrained radius system: 8px for controls, 12–16px for cards, and larger radii only where the reference clearly calls for them.
- Borders should be subtle. Shadows should be restrained and consistent.
- Use one consistent icon family (Lucide or equivalent) with consistent stroke weight.
- Avoid excessive glassmorphism, floating widgets, animated counters, parallax, noisy patterns, and template-like decorative blobs.

## 5. Header and navigation

### Desktop
A compact, deep-navy header with the official horizontal logo lockup at left, primary navigation, and a gold **Apply Now** action at right. Navigation:
- Home
- About Us
- Education
- Travel
- News & Updates
- Contact
- Apply Now

Education and Travel may have dropdowns only when real child pages exist. Add a thin gold active indicator. A utility row for official email, phone, location, and social links may appear above the main navigation only after verified details are supplied.

### Mobile/tablet
Use the compact logo/emblem and a clear menu control. Menu opens as a keyboard-accessible panel/drawer; it must not obscure or trap users unexpectedly. Keep Apply Now discoverable. Do not shrink desktop navigation until it becomes unreadable.

## 6. Homepage structure

Follow this exact order unless the product owner explicitly approves a change:

1. **Header:** logo, navigation, Apply Now.
2. **Split Hero:** two side-by-side service panels on desktop.
   - Left: Education / Study in Ethiopia.
   - Right: Travel / Travel Worldwide.
   - A narrow, deliberate gold diagonal divider separates the two panels, matching the supplied visual.
   - Each panel contains a small category eyebrow, a strong heading, short explanatory copy, one primary CTA, and one relevant image.
   - Education CTA: **Explore Education** (links to Education page).
   - Travel CTA: **Explore Travel Services** (links to Travel page).
   - Do not place two competing primary buttons inside each panel.
3. **Trust/service strip:** Education Consultancy, Travel Agency, Trusted & Reliable, Global Opportunities. These are service/value labels, not claims of accreditation or guarantees. Remove any claim that cannot be substantiated; do not publish 24/7 support unless confirmed.
4. **Core Services:** clear introduction followed by two balanced service cards for Education Consultancy and Travel Agency.
5. **Study in Ethiopia:** informative section explaining the education pathway and how Imperial Route assists. Use accurate, verified information.
6. **Travel services:** flight enquiry, visa assistance, hotel reservations, and tour packages, where actually offered.
7. **Why Imperial Route:** concise verified reasons to choose the agency. No fabricated statistics, partner counts, awards, or testimonials.
8. **News & Updates / Scholarships:** current, dated content. Expired notices must be removed or clearly marked expired.
9. **Final CTA:** invite visitors to make an education application or send a travel enquiry.
10. **Footer:** official logo, short description, verified contact information, navigation, social links, and legal links.

## 7. Responsive behavior

Use mobile-first responsive design. Suggested breakpoints:
- Small mobile: 360–389px
- Standard mobile: 390–639px
- Tablet: 640–1023px
- Laptop: 1024–1279px
- Desktop: 1280px and above

### Mobile
- Stack the two hero panels vertically; Education first, Travel second.
- Keep each panel visually distinct, with its own image and CTA.
- Do not squeeze two desktop panels into a narrow viewport.
- Use image overlays only where needed to maintain text contrast.
- Stack service cards in one column.
- Keep forms single-column with large touch targets.
- Avoid horizontal scrolling and clipped text.

### Tablet
- Preserve the two-part visual identity. Use a split hero only if both panels have enough room for legible text and CTAs; otherwise stack.
- Use two-column service cards when content fits.
- Navigation may collapse to a menu before it becomes crowded.

### Laptop and desktop
- Use the split hero with balanced panel widths and image crops.
- Keep content aligned to the same container grid.
- Use two-column service cards and wider editorial sections.
- Do not enlarge text or whitespace excessively on 1920px displays.

## 8. Forms and user journeys

### Travel: enquiry form (not a booking engine)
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
1. Personal information: full name, email, phone, country of residence.
2. Academic background: latest qualification, institution, graduation year, grades/result (only necessary fields).
3. Study preferences: intended level, field/program, preferred institution, intended intake.
4. Supporting information: statement/message and document upload only if required.
5. Review and consent: summary, privacy notice, explicit consent, submit.

Use a stepper with progress, save/resume only if securely implemented, clear validation, and a review step. Do not ask for unnecessary sensitive information. Uploads must use private storage, server-side validation, size/type limits, and access controls. Never expose student documents through public URLs. Clearly state that submission is an application/request for consultancy and does not guarantee admission, scholarship, or visa approval.

## 9. Content and copywriting requirements

**All user-facing website content must be in English.** No Somali UI labels, mixed-language headings, or placeholder Latin text.

Write clear, professional, human-sounding copy in concise English. Avoid exaggerated marketing claims, keyword stuffing, vague AI-style slogans, and generic filler. Use specific service descriptions and clear actions.

Suggested approved-direction copy (edit for factual accuracy before publication):

- Education eyebrow: **STUDY IN ETHIOPIA**
- Education headline: **Your Gateway to Higher Education in Ethiopia**
- Education supporting copy: **Explore academic opportunities in Ethiopia with guidance on institutions, admission pathways, and scholarship information.**
- Education CTA: **Explore Education**
- Travel eyebrow: **TRAVEL WORLDWIDE**
- Travel headline: **Explore the World with Imperial Route**
- Travel supporting copy: **Get assistance with flight enquiries, visa guidance, hotel reservations, and travel planning.**
- Travel CTA: **Explore Travel Services**
- Core services heading: **Guidance for Your Education and Travel Goals**
- Education card: **Explore study opportunities, admission guidance, and relevant scholarship information.**
- Travel card: **Plan your journey with assistance for flights, visa processes, accommodation, and tours.**
- Final CTA heading: **Where Would You Like Your Next Journey to Lead?**
- Student action: **Start Your Application**
- Travel action: **Send a Travel Enquiry**

Do not claim guaranteed scholarships, admission, visa approval, lowest prices, official airline/university partnerships, accreditations, years of experience, number of students, or 24/7 service unless the client supplies evidence and approves the wording. Contact details, address, social accounts, testimonials, partner logos, and legal statements must be supplied and verified; never invent them. Use clearly marked temporary placeholders only during development.

## 10. Imagery and assets

- Education imagery: authentic, licensed photographs of students, learning environments, universities, and campus life. Reflect the intended audience respectfully and naturally.
- Travel imagery: licensed aircraft, destinations, airports, accommodation, and travel experiences.
- Maintain consistent photographic treatment and image ratios.
- Use real image assets with appropriate alt text; do not embed text into photos.
- Do not imply a photographed university, airline, hotel, or destination is a partner or owned property unless confirmed.
- Optimize images and define dimensions to avoid layout shift.
- Preserve the official logo proportions, colors, and clear space. Do not redraw, distort, crop, recolor, or add effects to the master logo.

## 11. Favicon and app icon

Use the supplied standalone crowned globe + IR monogram + aircraft artwork as the only favicon source. The generated favicon package should include:
- `favicon.ico` (16, 32, 48px frames)
- PNG icons at 16, 32, 48, 64, 96, 128, 180, 192, 256, and 512px
- `apple-touch-icon.png` (180px)
- `android-chrome-192x192.png`
- `android-chrome-512x512.png`
- `site.webmanifest`

Keep the source artwork intact; use high-quality downsampling and appropriate padding so the crown, globe, IR letters, and aircraft remain recognizable at small sizes. The app icon may use the full square navy-backed emblem. Do not substitute the wide wordmark for the favicon.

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
- It visibly follows the supplied Imperial Route references, not a generic travel template.
- The official brand artwork is preserved.
- Navy, gold, and white tokens are used consistently.
- Desktop has a balanced split hero; mobile stacks the two panels cleanly.
- The Travel journey is an enquiry, not a pretend booking.
- The Education journey is a structured student application.
- All website UI and copy are English.
- No unverified company details or claims appear.
- All buttons, links, dropdowns, and forms have real, defined behavior.
- Responsive layouts pass 360px, 390px, 768px, 1024px, 1280px, 1440px, and 1920px checks.
- The favicon package uses the supplied emblem without redesign.
