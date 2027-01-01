# Homepage Visual Specification — Imperial Route

## Authority of the reference

The exact UI Design Reference stored in `design/references/` is the sole visual authority for this homepage. Match its layout, proportions, section composition, colors, typography, image treatment, spacing, and responsive presentation. Do not replace it with a new concept.

If this file and the reference appear to conflict, the reference wins. This document defines content and interaction requirements; it does not authorize a visual redesign.

## Header

Reproduce the reference's header composition and responsive behavior:
- Official Imperial Route logo and its exact visual treatment.
- Navigation for Home, About Us, Education, Travel, News & Updates, and Contact.
- Apply Now as the primary student-application action.
- Sticky behavior only if consistent with the reference and implemented without obscuring content.
- Accessible menu behavior on smaller viewports.
- Optional contact utility row only after official details are verified.

## Hero

Reproduce the reference's exact hero layout. Preserve the visible relationship between Education and Travel, including panel proportions, image placement, text alignment, separators, and CTA placement.

Content direction:

**Education**
- Eyebrow: STUDY IN ETHIOPIA
- Heading: “Your Gateway to Higher Education in Ethiopia”
- Supporting text: “Explore academic opportunities in Ethiopia with guidance on institutions, admission pathways, and scholarship information.”
- CTA: “Explore Education” → `/education`

**Travel**
- Eyebrow: TRAVEL WORLDWIDE
- Heading: “Explore the World with Imperial Route”
- Supporting text: “Get assistance with flight enquiries, visa guidance, hotel reservations, and travel planning.”
- CTA: “Explore Travel Services” → `/travel`

The mobile hero is an owner-approved two-slide carousel: Education first and Travel second. Automatically advance after a 5-second dwell and allow manual switching through visible, accessible controls. Pause automatic rotation during user interaction, respect reduced-motion preferences, and do not make swipe the only navigation method. For unshown viewport sizes, make the smallest responsive adaptation needed to preserve the same visual identity and legibility.

## Trust/service indicators

Represent the service/value labels visible or required by the approved content:
- Education Consultancy
- Travel Agency
- Trusted & Reliable
- Global Opportunities

Do not present these as accreditation, guarantees, or quantified proof. Remove claims that cannot be substantiated. Do not claim 24/7 support unless verified.

## Core services

Present two balanced service areas: Education Consultancy and Travel Agency. Follow the reference's card geometry, imagery, typography, and spacing. Each needs concise factual copy and a clear CTA.

## Remaining homepage content

Include the following approved content areas, following the reference's actual visual grouping and order:
1. Study in Ethiopia.
2. Partner Universities — verified partners only.
3. Travel Services — only services actually offered.
4. Why Choose Imperial Route? — factual differentiators only.
5. News, Scholarships and Promotions — dated and current content only.
6. Testimonials — authentic, approved feedback only.
7. Final CTA and Footer — verified contact information only.

Do not fabricate partners, testimonials, statistics, promotions, awards, accreditation, or company history. Hide sections with no verified content rather than presenting fake content as real.

## Image direction

Use licensed or client-approved images. Match the reference's subject category, crop, ratio, composition, and treatment. Education imagery should represent students, campuses, learning, and academic consultation. Travel imagery may represent aircraft, destinations, airports, hotels, and travel experiences. Do not imply a pictured institution, airline, or hotel is a partner.

## Visual rhythm

Use the reference as the guide for section heights, content width, spacing, card sizes, alignment, radii, borders, and shadows. Use the approved Navy Blue, Gold, White palette and Playfair Display / Inter typography. Do not add arbitrary gradients, decorative blobs, excessive animation, or unrelated UI patterns.

## Interaction

- Every CTA must have a real destination.
- Apply Now opens the student application route.
- Education actions lead to Education content.
- Travel actions lead to Travel content or the enquiry form.
- The mobile menu and all controls must be keyboard-operable and expose visible focus states.
- The mobile hero carousel must support automatic and manual slide changes, with accessible controls and reduced-motion handling.
