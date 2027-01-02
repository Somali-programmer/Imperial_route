import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { STUDY_PATHWAY_STEPS, VERIFIED_PARTNER_UNIVERSITIES } from "@/lib/content";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function StudyInEthiopia() {
  return (
    <section className="border-y border-slate-100 bg-slate-50 py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="max-w-3xl">
          <SectionHeading
            eyebrow="Education Consultancy"
            title="Study in Ethiopia with Structured Guidance"
            description="We help prospective students understand available study pathways, gather the right information early, and prepare clear application requests."
          />
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STUDY_PATHWAY_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-slate-100 bg-white p-5 shadow-xs"
            >
              <div className="flex items-center gap-3 lg:flex-col lg:items-start lg:gap-0">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-navy-950 text-xs font-bold text-gold-300 lg:h-7 lg:w-7">
                  {item.step}
                </span>
                <h3 className="text-base font-semibold leading-snug text-navy-950 lg:mt-3">
                  {item.title}
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 lg:mt-1.5">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/education"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-navy-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
          >
            <span>Discover Study Opportunities</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/education/apply"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-gold-500 px-5 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-600"
          >
            <span>Start Your Application</span>
          </Link>
        </div>

        {/* Partner Universities — rendered only when verified partner records are provided */}
        {VERIFIED_PARTNER_UNIVERSITIES.length > 0 ? (
          <div className="mt-16 border-t border-slate-100 pt-12">
            <SectionHeading
              eyebrow="Institutions"
              title="Partner Universities"
              align="center"
            />
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {VERIFIED_PARTNER_UNIVERSITIES.map((uni) => (
                <div
                  key={uni.id}
                  className="rounded-xl border border-slate-100 bg-white p-6"
                >
                  <h3 className="font-serif text-xl font-bold text-navy-950">
                    {uni.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-600">
                    {uni.location}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {uni.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
