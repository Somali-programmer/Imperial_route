import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { CORE_SERVICES } from "@/lib/content";
import { Container } from "@/components/shared/Container";

export function CoreServices() {
  return (
    <section id="services" className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Left editorial intro matching UI design reference */}
          <div className="flex flex-col justify-center lg:col-span-4 lg:pr-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy-800">
              Our Core Services
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">
              Comprehensive Solutions for Your Goals
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Whether you are exploring higher education in Ethiopia or planning
              international travel, Imperial Route provides structured, reliable guidance
              across both divisions.
            </p>
            <div className="mt-6 hidden lg:block">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-lg bg-navy-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
              >
                <span>Explore All Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right two balanced service cards */}
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            {CORE_SERVICES.map((service) => (
              <article
                key={service.id}
                className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-2xl border border-slate-100 bg-navy-900 shadow-sm sm:min-h-[360px]"
              >
                <Image
                  src={service.imageSrc}
                  alt={service.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  referrerPolicy="no-referrer"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/75 to-navy-950/20"
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-transparent"
                  aria-hidden="true"
                />

                <div className="relative z-10 p-6 sm:p-7">
                  <h3 className="font-serif text-2xl font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 max-w-xs text-sm text-slate-100">
                    {service.summary}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-sm text-white">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-gold-500"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5">
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-gold-500 px-4 py-2.5 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-600"
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Mobile & Tablet placement: below the two service cards */}
        <div className="mt-8 flex justify-center lg:hidden">
          <Link
            href="/about"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-navy-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800 sm:w-auto"
          >
            <span>Explore All Services</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
