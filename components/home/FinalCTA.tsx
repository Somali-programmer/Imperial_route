import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/shared/Container";

export function FinalCTA() {
  return (
    <section className="bg-navy-900 py-16 text-white sm:py-20">
      <Container>
        <div className="max-w-3xl text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-300">
            Ready to Take the Next Step?
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold leading-tight sm:text-4xl">
            Start Your Education Application or Plan Your Next Journey
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-100">
            Choose the dedicated pathway below so we can review your request clearly. Student
            applications do not guarantee admission, and travel requests are enquiries only.
          </p>
          <div className="mt-8 flex flex-col items-start justify-start gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Link
              href="/education/apply"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-gold-500 px-6 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-600 sm:w-auto"
            >
              <span>Start Your Application</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/travel#enquiry"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border border-white/70 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-gold-300 hover:text-gold-300 sm:w-auto"
            >
              <span>Send a Travel Enquiry</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
