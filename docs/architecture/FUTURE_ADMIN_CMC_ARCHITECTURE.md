# Future Admin Dashboard & Content Management Center Architecture

**Status:** Recommended design and architecture only — NOT approved for implementation.
**Prerequisite:** The complete public website must be implemented, reviewed, accepted by the owner, and stable before any Admin Dashboard, CMC, backend workflows, or database implementation begins.

## 1. Authority and scope

This is a planning document only. It does not authorize routes, components, database tables, migrations, Supabase projects or branches, authentication flows, dashboards, CMS features, integrations, or production changes.

The public website remains the immediate priority. Recommendations must be revalidated against actual business workflows, privacy obligations, current vendor documentation, and owner requirements when the future phase is approved. The owner must explicitly approve the design, data architecture, backend structure, security model, technology choices, scope, and implementation plan before development starts.

CMC means **Content Management Center**. It is a module inside the future Admin Dashboard, not a separate standalone application and not a Customer Management Center.

## 2. Recommended product structure

One platform with three separated surfaces:

1. **Public Website:** public information, services, education/travel pages, and public enquiry/application journeys.
2. **Admin Dashboard:** private staff workspace for student applications, travel enquiries, reference data, staff access, and audit activity.
3. **Content Management Center:** controlled management of public pages, homepage sections, news, scholarships, media, and publication workflow.

Recommended future route namespace (not to be created now):
- /admin — authenticated workspace overview.
- /admin/applications — student applications.
- /admin/travel-enquiries — travel enquiries.
- /admin/education — education reference content.
- /admin/travel — travel service content.
- /admin/content — CMC.
- /admin/content/pages — pages and sections.
- /admin/content/news — news.
- /admin/content/scholarships — scholarship content.
- /admin/content/media — media library.
- /admin/users — staff and roles.
- /admin/audit-logs — audit history.
- /admin/settings — approved settings.

## 3. Recommended Admin Dashboard design

**Direction:** Premium Enterprise SaaS, using Imperial Route's existing brand system in a restrained, work-oriented interface.

### Layout
- Persistent left sidebar on desktop with grouped, clearly labelled navigation.
- Top utility bar for page context, notifications, account menu, and session actions.
- Main workspace with page title, concise context, primary action, and responsive content.
- Deliberately designed tablet/mobile navigation; do not merely squeeze the desktop sidebar.
- Prioritize information density, legibility, and task completion over marketing decoration.

### Visual language
- Continue using the canonical tokens in design/tokens/colors.json; do not invent a second palette.
- Navy for sidebar, primary navigation, structural elements, and headings.
- White for workspace and cards.
- Slate light surfaces for backgrounds and grouping.
- Gold as a restrained action/selection accent, not a large page background.
- Inter for tables, controls, forms, labels, and most interface text. Playfair Display only selectively for brand-level headings.
- Reuse spacing, focus, border, radius, and typography rules where appropriate.
- Status must use text and/or icons as well as color.
- Target WCAG 2.2 AA, keyboard support, visible focus, and accessible forms/tables.

### Overview page
Recommended widgets:
- Student applications grouped by workflow status.
- Travel enquiries grouped by workflow status.
- Pending staff actions and recently updated records.
- Recent administrative activity.
- Trends only when data is meaningful and sufficiently complete.

Metrics must come from authorized real data, never hardcoded demo values presented as production metrics. Summary queries must enforce least privilege.

### Operational modules
Keep the two workflows independent:
- **Student Applications:** list, detail/review, status history, optional assignment/notes, and private document access only if required.
- **Travel Enquiries:** list, detail, service category, follow-up status, optional assignment/notes.

An application is not an admission decision. A travel enquiry is not a booking, ticket, hotel confirmation, payment, or visa outcome.

## 4. Recommended CMC design

CMC should be a structured content management interface, not an unrestricted visual page builder.

### Modules
- Page Management.
- Homepage Sections.
- Education Content: institutions, programmes, admission information, scholarships, where verified.
- Travel Content: approved services, destinations, packages, and guidance.
- News & Updates.
- Media Library: assets, metadata, alt text, file validation, and usage references.
- SEO Metadata.
- Revision History.

### Structured content
Prefer typed, schema-validated content blocks and section records over arbitrary HTML, scripts, or unrestricted layout editing. Editors should only modify fields that approved public components can safely render. Keep content data separate from presentation. Do not permit executable code, arbitrary CSS, or untrusted markup.

### Publishing workflow
Recommended lifecycle:
1. Draft.
2. In Review.
3. Approved.
4. Published.
5. Archived.

A simpler Draft → Published workflow may be sufficient for a small team; do not add multi-step approval unless the business needs it. Provide preview before publication. Scheduled publishing is optional and must be justified. Record author, reviewer/publisher, timestamps, and revision identifiers.

## 5. Recommended data architecture

Use relational PostgreSQL in Supabase, organized by business domain. The following are logical domains and candidate entities, not a finalized schema or approved table names.

### Identity and authorization
- User profile linked to Supabase Auth identity.
- Staff role assignments.
- Optional permission mapping if roles alone are insufficient.
- Staff status and access lifecycle.

Never use user-editable profile metadata as an authorization source. Enforce authorization server-side and through database policies using trusted role/permission records.

### Student applications
- Student application.
- Academic background, if multiple records are needed.
- Study preferences.
- Application status history.
- Optional staff assignment and internal notes.
- Private document metadata only if document collection is necessary.

Collect only information needed for the real workflow. Define lawful purpose, consent, retention, deletion, access, and correction procedures before collecting real personal data.

### Travel enquiries
- Travel enquiry.
- Requested service and destination details.
- Enquiry status history.
- Optional staff assignment and follow-up notes.

Keep this domain separate from student applications.

### Public content
- Page definitions.
- Page sections/content blocks.
- News articles and categories.
- Scholarship records/notices.
- Education institution/programme records, only if verified and needed.
- Travel service/destination/package records, only if verified and needed.
- Media metadata.
- Content revisions and publication metadata.

Use relational columns for queryable reusable data. Use validated JSONB only for bounded section-specific configuration where justified. Avoid duplicating the same content in multiple stores.

### Audit and integrity
- Append-oriented audit events for security-relevant administrative actions.
- Record actor, action, timestamp, target identifier, and minimized change context.
- Never copy credentials, secrets, private documents, or unnecessary personal data into logs.
- Define retention and access rules.
- Specify keys, constraints, indexes, status transitions, timestamps, archival/deletion, pagination, concurrency, backup, and recovery when schema design is approved.

Do not create tables or migrations now.

## 6. Recommended backend structure

Prefer a **modular monolith** initially: one Next.js application and one Supabase-backed platform, with clear boundaries between public pages, operations, and content publishing. Do not introduce microservices without a demonstrated need.

Suggested logical server-side modules:
- auth — identity and sessions.
- authorization — roles, permissions, access checks.
- applications — student application use cases.
- travel-enquiries — travel enquiry use cases.
- content — page and section reads/writes.
- publishing — review, publish, unpublish, archive.
- media — asset metadata and upload authorization.
- audit — administrative event recording.
- notifications — only if approved.

Keep database access in server-only data-access functions. Use typed input/output contracts. Public reads expose only public-safe published content. Administrative writes require authenticated, authorized server-side operations and database policies. Hiding a button is not authorization.

Request paths:
- Public visitor → public Next.js page/server component → public-safe data function → published content.
- Staff member → authenticated Admin route → server session and permission check → domain use case → Supabase/PostgreSQL with RLS → audit event where required.

Use Supabase Auth for identity, PostgreSQL for relational data, and Supabase Storage only when approved file storage is needed. Private student documents require private buckets, strict file validation, and authorized short-lived access. Never expose service-role/secret keys in browser code.

## 7. Public website maintainability and scalability

The public website must be engineered now so future Admin/CMC integration can be added without a costly rewrite. This is a requirement for public-site implementation, not permission to build future modules.

### Suggested organization

```text
src/
  app/
    (public)/
      page.tsx
      about/
      education/
      travel/
      news/
      contact/
    api/                 # only approved public endpoints
  components/
    layout/
    ui/
    public/
  features/
    education/
    travel/
    news/
    enquiries/
  lib/
    config/
    validation/
    seo/
    utils/
  server/
    content/
    enquiries/
  types/
  styles/
public/
design/
  tokens/
  references/
```

This is illustrative, not a mandate to create empty folders. Adapt to the actual Next.js conventions and repository audit. Do not create future admin routes or CMS modules now.

### Engineering requirements
- Keep Server Components as the default; use Client Components only for real browser interactions.
- Separate UI, business rules, validation, and data access.
- Use stable TypeScript content/input contracts.
- Centralize design tokens and shared layout primitives.
- Validate external input at system boundaries.
- Validate environment variables and keep secrets server-only.
- Define explicit data-access interfaces so future Supabase integration does not couple every page component to database calls.
- Avoid speculative abstraction layers.
- Build pages from reusable typed sections; avoid duplicating content in multiple components.
- Keep public rendering independent of drafts and privileged CMS endpoints.
- Optimize images/fonts and avoid unnecessary client JavaScript.
- Add pagination for growing lists; avoid fetching entire datasets.
- Add loading, empty, error, and error-boundary states.
- Configure cache/revalidation only after the actual content source and freshness requirements are known.
- Add observability only with approved privacy and retention policies.
- Use strict TypeScript, linting, formatting, lockfiles, tests, documented setup, and CI checks.
- Test pure logic, critical components/forms, and end-to-end public journeys.
- Maintain responsive, accessibility, SEO, and performance checks.

## 8. Technology recommendations

### Core recommendation

| Area | Recommended technology | Reason |
|---|---|---|
| Language | TypeScript strict | Type-safe contracts and maintainability |
| Framework | Next.js App Router | Public site and future protected routes in one app |
| UI runtime | React via Next.js | Component-based UI |
| Styling | Tailwind CSS, version selected at app bootstrap | Token-driven consistent styling |
| Database | Supabase PostgreSQL | Relational model, SQL constraints and transactions |
| Authentication | Supabase Auth | Future staff identity/session management |
| Storage | Supabase Storage, only if needed | Private document/media storage |
| Hosting | Vercel | Next.js deployment and preview workflow |
| Source control | Git + GitHub | Branches, review, CI |
| Validation | Zod or one equivalent schema library, if needed | Input contracts |
| Forms | Native React/HTML first; React Hook Form only if complexity justifies | Avoid unnecessary dependencies |
| Unit tests | Vitest | Fast unit testing |
| Browser tests | Playwright, where appropriate | Critical journey regression |
| CI | GitHub Actions or repository's chosen CI | Repeatable quality gates |

Pin compatible package versions and commit the lockfile. Verify current vendor documentation at implementation time. Do not assume Tailwind major version or exact dependency versions in advance.

### Optional tools only when justified
- Transactional email provider after sender verification and notification rules.
- CAPTCHA/bot protection if form abuse warrants it.
- Error monitoring/analytics after privacy and consent review.
- Background jobs/queues only for a real asynchronous workload.
- Search service only if PostgreSQL search is insufficient.
- Rich text editor only if structured fields do not meet approved editor needs.
- External object storage only if Supabase Storage is insufficient.

### Not recommended by default
- A second backend framework (NestJS/Express) alongside Next.js.
- Microservices/distributed systems.
- Redux/global state manager before complex shared client state exists.
- Prisma or another ORM by default when SQL migrations and typed data-access functions are sufficient.
- GraphQL where server functions and PostgreSQL queries meet requirements.
- Redis/message broker/queue without a real workload.
- Third-party headless CMS while the intended CMC is integrated and first-party.
- Multiple CSS frameworks, component libraries, validation libraries, date libraries, or icon packs.
- Kubernetes or infrastructure orchestration without a concrete need.

These are not permanent prohibitions; reconsider only when a documented requirement justifies the complexity and cost.

## 9. Security and privacy requirements

Before future implementation, define:
- Staff role matrix and permissions.
- Authentication lifecycle, MFA, session expiry, account recovery.
- RLS policies for every exposed table.
- Server-side authorization for every privileged operation.
- Private storage access and signed URL strategy.
- Input/file validation, rate limits, and abuse controls.
- Audit coverage and retention.
- Student-data purpose, consent, access, retention, deletion, and breach response.
- Backup/restore and incident response.
- Environment separation and secret management.

Never authorize staff based on user-editable metadata. Never expose service-role/secret keys in browser bundles or NEXT_PUBLIC variables. RLS is mandatory database enforcement, not a replacement for server-side authorization.

## 10. Mandatory implementation gates

**Gate A — Public website completion**
- Approved public routes and journeys implemented.
- Responsive, accessibility, SEO, and performance checks completed.
- Lint, typecheck, tests, and production build pass.
- Owner review completed.

**Gate B — Public website acceptance**
- Owner explicitly accepts the public website.
- Known defects and deferred work documented.
- Stable public-site baseline recorded.
- No Admin/CMC implementation before acceptance.

**Gate C — Future design and architecture approval**
- Business workflows confirmed.
- Admin and CMC visual design, navigation, responsive behavior, roles, and permissions approved.
- Data model, backend structure, security/privacy, and technology choices reviewed and approved.
- Scope and acceptance criteria approved.

**Gate D — Explicit implementation authorization**
- Owner explicitly authorizes the future phase.
- Work starts on a dedicated branch.
- Public-site baseline is protected.
- Production data, migrations, integrations, and deployment require their own approval where applicable.

Until these gates are satisfied, Admin Dashboard and CMC remain documentation-only recommendations.

## 11. Future decisions not to guess

Confirm staff roles/headcount, multiple roles per person, required student documents, application and enquiry status transitions, assignment/notes/history requirements, content approval complexity, scheduled publishing, editable content types, privacy/retention rules, notification channels, reporting/export needs, audit retention, expected data volumes, and performance targets.

## 12. Final recommendation

Adopt a modular monolith using the approved Next.js + TypeScript + Tailwind + Supabase + Vercel direction, with a future Premium Enterprise SaaS Admin Dashboard and integrated structured CMC.

Build the public website now with modular feature boundaries, typed content contracts, reusable design primitives, secure server/data boundaries, performance discipline, and automated quality checks. This provides a maintainable and scalable foundation without implementing future modules prematurely.

**This document is recommendation only. It does not authorize implementation. The public website must be completed and explicitly accepted before Admin Dashboard or CMC implementation can begin.**
