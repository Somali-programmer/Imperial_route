import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FEATURED_HOME_UNIVERSITIES } from "@/lib/universities";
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
            description="We help prospective students explore leading public and private universities in Ethiopia, understand requirements, and prepare clear application requests."
          />
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_HOME_UNIVERSITIES.map((uni) => (
            <Link
              key={uni.id}
              href={`/education?university=${uni.id}#universities`}
              className="group rounded-xl border border-slate-100 bg-white p-5 shadow-xs transition-all hover:border-gold-500/70 hover:shadow-md"
            >
              <div className="flex items-center gap-3 lg:flex-col lg:items-start lg:gap-0">
                <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-100 bg-white p-1 lg:h-14 lg:w-14">
                  <Image
                    src={uni.logoSrc}
                    alt={`${uni.name} logo`}
                    width={56}
                    height={56}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain"
                  />
                </div>
                <h3 className="font-serif text-lg font-bold leading-snug text-navy-950 transition-colors group-hover:text-navy-800 lg:mt-3 lg:text-xl">
                  {uni.name}
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 lg:mt-1.5">
                {uni.shortDescription}
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/education"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-navy-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
          >
            <span>Discover All 15 Universities</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/education/apply"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-gold-500 px-5 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-600"
          >
            <span>Start Your Application</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
