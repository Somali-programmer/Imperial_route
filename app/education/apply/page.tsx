import { Suspense } from "react";
import type { Metadata } from "next";
import { StudentApplicationForm } from "@/components/forms/StudentApplicationForm";
import { Container } from "@/components/shared/Container";

export const metadata: Metadata = {
  title: "Student Application",
  description:
    "Submit a structured multi-step student application request to explore higher-education opportunities in Ethiopia with Imperial Route.",
};

export default function StudentApplicationPage() {
  return (
    <>
      <section className="bg-navy-950 py-14 text-white sm:py-16">
        <Container>
          <span className="inline-block rounded-md bg-gold-500 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-navy-950">
            EDUCATION CONSULTANCY
          </span>
          <h1 className="mt-4 max-w-2xl font-serif text-3xl font-bold leading-tight sm:text-4xl">
            Student Application Request
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-100">
            Complete the five short steps below so our consultancy team can review your academic
            background and study goals.
          </p>
        </Container>
      </section>

      <section className="bg-slate-50 py-12 sm:py-16">
        <Container className="max-w-[920px]">
          <Suspense
            fallback={
              <div className="rounded-2xl border border-slate-100 bg-white p-8 text-sm text-slate-600 shadow-sm">
                Loading application form...
              </div>
            }
          >
            <StudentApplicationForm />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
