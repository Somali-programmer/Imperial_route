import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { STUDY_PATHWAY_STEPS, VERIFIED_PARTNER_UNIVERSITIES } from "@/lib/content";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

export const metadata: Metadata = {
  title: "Education Consultancy",
  description:
    "Explore higher-education opportunities in Ethiopia with guidance on institutions, admission pathways, and scholarship information.",
};

const EDUCATION_SUPPORT = [
  "University and programme information aligned with your background",
  "Admission pathway guidance and checklist preparation",
  "Verified scholarship and intake information when available",
  "Structured student application request review",
];

export default function EducationPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-950 py-16 text-white sm:py-24">
        <Image
          src="/images/hero-education.jpg"
          alt="University students walking together in a campus courtyard"
          fill
          priority
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-top opacity-25"
        />
        <Container className="relative z-10">
          <span className="inline-block rounded-md bg-gold-500 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-navy-950">
            STUDY IN ETHIOPIA
          </span>
          <h1 className="mt-4 max-w-2xl font-serif text-4xl font-bold leading-tight sm:text-5xl">
            Your Gateway to Higher Education in Ethiopia
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-100 sm:text-lg">
            Imperial Route helps prospective students understand institutions, academic programmes,
            admission requirements, and scholarship updates across Ethiopia.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/education/apply"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-gold-500 px-6 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-600"
            >
              <span>Start Your Application</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[48px] items-center rounded-lg border border-white/70 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-gold-300 hover:text-gold-300"
            >
              Ask a Question
            </Link>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Consultancy Support"
                title="How We Support Prospective Students"
                description="Our education consultancy focuses on clarity from initial research through application preparation. Submitting a request does not guarantee admission, scholarship funding, or visa approval."
              />
              <ul className="mt-6 space-y-3 text-sm text-slate-900 sm:text-base">
                {EDUCATION_SUPPORT.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-navy-950"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-100 shadow-sm">
                <Image
                  src="/images/study-ethiopia.jpg"
                  alt="Students studying collaboratively in a bright university library"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-slate-100 bg-slate-50 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Step-by-Step"
            title="The Student Pathway"
            description="A transparent sequence designed to help you organize your academic plans."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STUDY_PATHWAY_STEPS.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-slate-100 bg-white p-6"
              >
                <div className="flex items-center gap-3 lg:flex-col lg:items-start lg:gap-0">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-navy-950 text-xs font-bold text-gold-300">
                    {step.step}
                  </span>
                  <h3 className="font-serif text-xl font-bold leading-snug text-navy-950 lg:mt-4">
                    {step.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 lg:mt-2">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-slate-100 bg-white p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-bold text-navy-950">
              Partner Universities
            </h2>
            {VERIFIED_PARTNER_UNIVERSITIES.length > 0 ? (
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {VERIFIED_PARTNER_UNIVERSITIES.map((uni) => (
                  <div key={uni.id} className="rounded-xl border border-slate-100 p-5">
                    <h3 className="font-serif text-lg font-bold text-navy-950">{uni.name}</h3>
                    <p className="text-xs text-slate-600">{uni.location}</p>
                    <p className="mt-2 text-sm text-slate-600">{uni.description}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                Verified partner university profiles and official logos will be published here once
                confirmed by Imperial Route. We do not list unverified institutions or imply
                partnerships from editorial photographs.
              </p>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
