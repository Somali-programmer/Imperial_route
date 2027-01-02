import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, GraduationCap, Plane } from "lucide-react";
import { WHY_CHOOSE_ITEMS } from "@/lib/content";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Imperial Route — an educational consultancy and travel agency dedicated to clear guidance across higher education in Ethiopia and worldwide travel planning.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy-950 py-16 text-white sm:py-20">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-300">
            About Imperial Route
          </p>
          <h1 className="mt-3 max-w-2xl font-serif text-4xl font-bold leading-tight sm:text-5xl">
            Educational Consultancy &amp; Travel Agency
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-100 sm:text-lg">
            Imperial Route brings together two complementary divisions — higher-education
            consultancy focused on Ethiopia and enquiry-based travel planning assistance — with
            equal clarity and professionalism.
          </p>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Our Dual Mission"
                title="Serving Students and Travellers with Clarity"
                description="Whether guiding a prospective student through higher-education options in Ethiopia or organizing travel enquiries for individuals and families, we prioritize accurate information over hype."
              />
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-100 bg-slate-50 p-5">
                  <GraduationCap className="h-6 w-6 text-navy-950" aria-hidden="true" />
                  <h2 className="mt-3 font-serif text-xl font-bold text-navy-950">Education</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    Programme exploration, admission guidance, scholarship information, and
                    structured application support.
                  </p>
                  <Link
                    href="/education"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-navy-950 underline decoration-gold-500 decoration-2 underline-offset-4"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="rounded-xl border border-slate-100 bg-slate-50 p-5">
                  <Plane className="h-6 w-6 text-navy-950" aria-hidden="true" />
                  <h2 className="mt-3 font-serif text-xl font-bold text-navy-950">Travel</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    Assistance with flight enquiries, visa guidance, hotel reservations, and
                    custom tour planning.
                  </p>
                  <Link
                    href="/travel"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-navy-950 underline decoration-gold-500 decoration-2 underline-offset-4"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-100 bg-navy-950 shadow-sm">
                <Image
                  src="/brand/logo.webp"
                  alt="Official Imperial Route emblem"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  referrerPolicy="no-referrer"
                  className="object-contain p-10"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-slate-100 bg-slate-50 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Working Standards"
            title="How We Work"
            description="Every interaction is grounded in verified information and clear boundaries."
            align="center"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-slate-100 bg-white p-6"
              >
                <h3 className="font-serif text-xl font-bold text-navy-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
