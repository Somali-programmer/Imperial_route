import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Newspaper } from "lucide-react";
import { VERIFIED_NEWS_ITEMS } from "@/lib/content";
import { Container } from "@/components/shared/Container";

export const metadata: Metadata = {
  title: "News & Updates",
  description:
    "Verified news, scholarship notices, admission timelines, and travel updates from Imperial Route.",
};

export default function NewsPage() {
  return (
    <>
      <section className="bg-navy-950 py-16 text-white sm:py-20">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-300">
            Announcements
          </p>
          <h1 className="mt-3 max-w-2xl font-serif text-4xl font-bold leading-tight sm:text-5xl">
            News, Scholarships &amp; Updates
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-100">
            Current, verified notices covering higher-education intakes, scholarships, and travel
            planning updates.
          </p>
        </Container>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <Container>
          {VERIFIED_NEWS_ITEMS.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {VERIFIED_NEWS_ITEMS.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-navy-800">
                    {item.category} &middot; {item.date}
                  </p>
                  <h2 className="mt-2 font-serif text-2xl font-bold text-navy-950">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.summary}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-2xl rounded-2xl border border-slate-100 bg-white p-8 text-center shadow-sm sm:p-12">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-navy-950 text-gold-500">
                <Newspaper className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-serif text-2xl font-bold text-navy-950">
                No Published Announcements Yet
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                To ensure accuracy, Imperial Route publishes only dated, verified scholarship
                notices, admission updates, and travel promotions. Check back here for official
                announcements.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/education/apply"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-950 hover:bg-gold-600"
                >
                  <span>Start Student Application</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/travel#enquiry"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-navy-950 px-5 py-2.5 text-sm font-semibold text-navy-950 hover:bg-slate-50"
                >
                  <span>Send a Travel Enquiry</span>
                </Link>
              </div>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
