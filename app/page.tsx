import { VERIFIED_NEWS_ITEMS, VERIFIED_TESTIMONIALS } from "@/lib/content";
import { SplitHero } from "@/components/home/SplitHero";
import { TrustStrip } from "@/components/home/TrustStrip";
import { CoreServices } from "@/components/home/CoreServices";
import { StudyInEthiopia } from "@/components/home/StudyInEthiopia";
import { TravelServices } from "@/components/home/TravelServices";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

export default function HomePage() {
  return (
    <>
      <SplitHero />
      <TrustStrip />
      <CoreServices />
      <StudyInEthiopia />
      <TravelServices />
      <WhyChooseUs />

      {/* News & Updates — hidden until verified dated articles exist */}
      {VERIFIED_NEWS_ITEMS.length > 0 ? (
        <section className="bg-white py-16 sm:py-20">
          <Container>
            <SectionHeading
              eyebrow="Updates"
              title="News, Scholarships and Promotions"
            />
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {VERIFIED_NEWS_ITEMS.map((item) => (
                <article
                  key={item.id}
                  className="rounded-xl border border-slate-100 bg-white p-6"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-navy-800">
                    {item.category} &middot; {item.date}
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-bold text-navy-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">{item.summary}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {/* Testimonials — hidden until authentic approved feedback is supplied */}
      {VERIFIED_TESTIMONIALS.length > 0 ? (
        <section className="border-t border-slate-100 bg-slate-50 py-16 sm:py-20">
          <Container>
            <SectionHeading eyebrow="Feedback" title="Client Testimonials" align="center" />
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {VERIFIED_TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.id}
                  className="rounded-xl border border-slate-100 bg-white p-6"
                >
                  <p className="text-sm leading-relaxed text-slate-900">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <footer className="mt-4 text-xs font-semibold text-navy-950">
                    {item.author} &mdash; <span className="font-normal text-slate-600">{item.role}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <FinalCTA />
    </>
  );
}
