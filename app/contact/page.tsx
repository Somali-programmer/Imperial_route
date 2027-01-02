import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, GraduationCap, Plane } from "lucide-react";
import { SITE_CONFIG } from "@/lib/content";
import { ContactEnquiryForm } from "@/components/forms/ContactEnquiryForm";
import { Container } from "@/components/shared/Container";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Imperial Route for general enquiries regarding educational consultancy in Ethiopia or travel planning assistance.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-navy-950 py-16 text-white sm:py-20">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-300">
            Contact Us
          </p>
          <h1 className="mt-3 max-w-2xl font-serif text-4xl font-bold leading-tight sm:text-5xl">
            Get in Touch with Imperial Route
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-100">
            Have a question about studying in Ethiopia or planning a trip? Send a general message
            below or use one of our dedicated intake forms.
          </p>
        </Container>
      </section>

      <section className="bg-slate-50 py-12 sm:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ContactEnquiryForm />
            </div>

            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs sm:p-8">
                <h2 className="font-serif text-2xl font-bold text-navy-950">
                  Official Contact Details
                </h2>
                {SITE_CONFIG.verifiedContact ? (
                  <dl className="mt-4 space-y-3 text-sm text-slate-900">
                    <div>
                      <dt className="font-semibold text-navy-950">Email</dt>
                      <dd>{SITE_CONFIG.verifiedContact.email}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-navy-950">Phone</dt>
                      <dd>{SITE_CONFIG.verifiedContact.phone}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-navy-950">Location</dt>
                      <dd>{SITE_CONFIG.verifiedContact.location}</dd>
                    </div>
                  </dl>
                ) : (
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    Verified office address, phone/WhatsApp number, email, and business hours will
                    be published here once supplied and approved by Imperial Route.
                  </p>
                )}
              </div>

              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs sm:p-8">
                <h2 className="font-serif text-xl font-bold text-navy-950">Dedicated Forms</h2>
                <div className="mt-4 space-y-3">
                  <Link
                    href="/education/apply"
                    className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-4 transition-colors hover:border-gold-500"
                  >
                    <div className="flex items-center gap-3">
                      <GraduationCap className="h-5 w-5 text-navy-950" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-semibold text-navy-950">Student Application</p>
                        <p className="text-xs text-slate-600">Multi-step academic intake</p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-navy-950" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/travel#enquiry"
                    className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-4 transition-colors hover:border-gold-500"
                  >
                    <div className="flex items-center gap-3">
                      <Plane className="h-5 w-5 text-navy-950" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-semibold text-navy-950">Travel Enquiry</p>
                        <p className="text-xs text-slate-600">Flights, visas, hotels, and tours</p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-navy-950" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
