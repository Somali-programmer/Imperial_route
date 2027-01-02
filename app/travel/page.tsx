import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { TRAVEL_SERVICES } from "@/lib/content";
import { TravelEnquiryForm } from "@/components/forms/TravelEnquiryForm";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

export const metadata: Metadata = {
  title: "Travel Agency & Enquiry",
  description:
    "Get assistance with flight booking enquiries, visa guidance, hotel reservations, and tour packages through Imperial Route.",
};

export default function TravelPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-950 py-16 text-white sm:py-24">
        <Image
          src="/images/hero-travel.jpg"
          alt="White commercial airplane taking off above an airport terminal"
          fill
          priority
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-center opacity-30"
        />
        <Container className="relative z-10">
          <span className="inline-block rounded-md bg-gold-500 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-navy-950">
            TRAVEL WORLDWIDE
          </span>
          <h1 className="mt-4 max-w-2xl font-serif text-4xl font-bold leading-tight sm:text-5xl">
            Explore the World with Imperial Route
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-100 sm:text-lg">
            Get coordinated assistance with flight enquiries, visa guidance, hotel reservations,
            and tour planning. All requests submitted online are enquiries only.
          </p>
          <a
            href="#enquiry"
            className="mt-8 inline-flex min-h-[48px] items-center rounded-lg bg-gold-500 px-6 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-600"
          >
            Send a Travel Enquiry
          </a>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="What We Assist With"
            title="Travel Planning Services"
            description="Select any service below to request tailored assistance. Imperial Route does not issue instant tickets, hotel confirmations, or visa approvals directly through this site."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRAVEL_SERVICES.map((service) => (
              <article
                key={service.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-xs"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-50">
                  <Image
                    src={service.imageSrc}
                    alt={service.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="font-serif text-xl font-bold text-navy-950">{service.title}</h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="enquiry" className="scroll-mt-24 border-t border-slate-100 bg-slate-50 py-16 sm:py-20">
        <Container className="max-w-[920px]">
          <SectionHeading
            eyebrow="Travel Enquiry"
            title="Send a Travel Enquiry"
            description="Share your preferred itinerary details and our team can advise on suitable options."
          />
          <div className="mt-8">
            <Suspense
              fallback={
                <div className="rounded-2xl border border-slate-100 bg-white p-10 text-sm text-slate-600">
                  Loading travel enquiry form...
                </div>
              }
            >
              <TravelEnquiryForm />
            </Suspense>
          </div>
        </Container>
      </section>
    </>
  );
}
