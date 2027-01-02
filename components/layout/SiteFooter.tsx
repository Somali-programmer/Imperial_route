import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/lib/content";
import { Container } from "@/components/shared/Container";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-navy-950 text-white">
      {/* Restrained gold accent rule echoing the approved brand footer */}
      <div className="h-1.5 w-full bg-gold-500" aria-hidden="true" />

      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-block max-w-full" aria-label="Imperial Route home">
              <Image
                src="/brand/header-name.webp"
                alt="Imperial Route — Educational Consultancy and Travel Agency"
                width={1536}
                height={513}
                referrerPolicy="no-referrer"
                className="h-[84px] w-auto max-w-full object-contain object-left mix-blend-lighten sm:h-14 sm:max-w-none"
              />
            </Link>
            <p className="mt-4 max-w-md font-serif text-lg italic text-gold-300">
              {SITE_CONFIG.heroTagline}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-100">
              {SITE_CONFIG.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:contents">
            <div className="lg:col-span-2">
              <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-gold-300">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/" className="text-slate-100 transition-colors hover:text-gold-300">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-slate-100 transition-colors hover:text-gold-300">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/news" className="text-slate-100 transition-colors hover:text-gold-300">
                    News &amp; Updates
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-slate-100 transition-colors hover:text-gold-300">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-gold-300">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/education" className="text-slate-100 transition-colors hover:text-gold-300">
                    Study in Ethiopia
                  </Link>
                </li>
                <li>
                  <Link href="/education/apply" className="text-slate-100 transition-colors hover:text-gold-300">
                    Student Application
                  </Link>
                </li>
                <li>
                  <Link href="/travel" className="text-slate-100 transition-colors hover:text-gold-300">
                    Travel Services
                  </Link>
                </li>
                <li>
                  <Link href="/travel#enquiry" className="text-slate-100 transition-colors hover:text-gold-300">
                    Travel Enquiry
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-gold-300">
              Get in Touch
            </h3>
            {SITE_CONFIG.verifiedContact ? (
              <ul className="mt-4 space-y-2 text-sm text-slate-100">
                <li>{SITE_CONFIG.verifiedContact.email}</li>
                <li>{SITE_CONFIG.verifiedContact.phone}</li>
                <li>{SITE_CONFIG.verifiedContact.location}</li>
              </ul>
            ) : (
              <p className="mt-4 text-sm leading-relaxed text-slate-100">
                Official email, phone, and office address details will be published once confirmed.
                Use our online enquiry form to reach the team.
              </p>
            )}
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 rounded-lg border border-gold-500 px-4 py-2.5 text-sm font-semibold text-gold-300 transition-colors hover:bg-gold-500 hover:text-navy-950"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Contact Form</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-navy-800 pt-6 text-xs text-slate-100 sm:flex-row sm:items-center">
          <p>&copy; {currentYear} {SITE_CONFIG.name}. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
