"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { TRAVEL_SERVICES } from "@/lib/content";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

const AUTO_PLAY_MS = 4500;

export function TravelServices() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (event: MediaQueryListEvent) => setPrefersReducedMotion(event.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  const scrollToSlide = useCallback((index: number) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const cards = container.querySelectorAll<HTMLElement>("[data-travel-card]");
    const target = cards[index];
    if (!target) return;
    const paddingLeft = Number.parseFloat(window.getComputedStyle(container).paddingLeft) || 0;
    container.scrollTo({
      left: Math.max(0, target.offsetLeft - container.offsetLeft - paddingLeft),
      behavior: "smooth",
    });
    setActiveIndex(index);
  }, []);

  const goToPrev = useCallback(() => {
    const nextIndex = (activeIndex - 1 + TRAVEL_SERVICES.length) % TRAVEL_SERVICES.length;
    scrollToSlide(nextIndex);
  }, [activeIndex, scrollToSlide]);

  const goToNext = useCallback(() => {
    const nextIndex = (activeIndex + 1) % TRAVEL_SERVICES.length;
    scrollToSlide(nextIndex);
  }, [activeIndex, scrollToSlide]);

  const handleScroll = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const cards = container.querySelectorAll<HTMLElement>("[data-travel-card]");
    let closestIndex = 0;
    let minDistance = Number.POSITIVE_INFINITY;
    const paddingLeft = Number.parseFloat(window.getComputedStyle(container).paddingLeft) || 0;
    const containerLeft = container.scrollLeft + container.offsetLeft + paddingLeft;
    cards.forEach((card, idx) => {
      const distance = Math.abs(card.offsetLeft - containerLeft);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = idx;
      }
    });
    setActiveIndex(closestIndex);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      if (window.innerWidth >= 1024) return;
      goToNext();
    }, AUTO_PLAY_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion, goToNext]);

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Travel Agency"
            title="Tailored Travel Enquiry Assistance"
            description="Submit your preferred route, dates, and travel needs. Our team handles enquiries personally — this is not an automated booking engine."
          />
          <Link
            href="/travel#enquiry"
            className="hidden shrink-0 items-center gap-2 rounded-lg bg-navy-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800 lg:inline-flex"
          >
            <span>Send a Travel Enquiry</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile & Tablet Horizontal Carousel */}
        <div
          className="mt-10 lg:hidden"
          role="region"
          aria-roledescription="carousel"
          aria-label="Travel services"
          onTouchStart={() => setIsPaused(true)}
        >
          <div className="relative -mx-4 sm:-mx-6">
            <div
              ref={scrollContainerRef}
              onScroll={handleScroll}
              className="flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto scroll-smooth px-6 pb-2 sm:scroll-px-8 sm:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {TRAVEL_SERVICES.map((service) => (
                <article
                  key={service.id}
                  data-travel-card
                  className="flex w-full shrink-0 snap-center flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-xs sm:w-[calc(50%-0.5rem)] sm:snap-start"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-50">
                    <Image
                      src={service.imageSrc}
                      alt={service.imageAlt}
                      fill
                      sizes="(min-width: 640px) 50vw, 100vw"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-serif text-xl font-bold text-navy-950">
                      {service.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                      {service.description}
                    </p>
                    <div className="mt-5">
                      <Link
                        href={service.href}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-gold-500 px-4 py-2.5 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-600"
                      >
                        <span>{service.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Side arrows positioned close to the outer left/right screen edges */}
            <button
              type="button"
              onClick={() => {
                setIsPaused(true);
                goToPrev();
              }}
              aria-label="Previous travel service"
              className="absolute left-1 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-navy-950/15 bg-white/95 text-navy-950 shadow-md transition-colors hover:bg-navy-950 hover:text-gold-300 sm:left-2"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPaused(true);
                goToNext();
              }}
              aria-label="Next travel service"
              className="absolute right-1 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-navy-950/15 bg-white/95 text-navy-950 shadow-md transition-colors hover:bg-navy-950 hover:text-gold-300 sm:right-2"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Centered Dot Indicators (Play/Pause button removed) */}
          <div
            className="mt-4 flex items-center justify-center gap-2"
            role="tablist"
            aria-label="Select travel service"
          >
            {TRAVEL_SERVICES.map((service, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-label={`Show ${service.title}`}
                  onClick={() => {
                    setIsPaused(true);
                    scrollToSlide(index);
                  }}
                  className={`h-2.5 rounded-full transition-all ${
                    selected ? "w-7 bg-navy-950" : "w-2.5 bg-slate-600/30 hover:bg-slate-600/60"
                  }`}
                />
              );
            })}
          </div>

          {/* Mobile & Tablet placement: Send a Travel Enquiry button below the cards */}
          <div className="mt-7 flex justify-center">
            <Link
              href="/travel#enquiry"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-navy-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800 sm:w-auto"
            >
              <span>Send a Travel Enquiry</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Desktop 4-column grid */}
        <div className="mt-10 hidden gap-6 lg:grid lg:grid-cols-4">
          {TRAVEL_SERVICES.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-xs transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-50">
                <Image
                  src={service.imageSrc}
                  alt={service.imageAlt}
                  fill
                  sizes="25vw"
                  referrerPolicy="no-referrer"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-serif text-xl font-bold text-navy-950">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>
                <div className="mt-5">
                  <Link
                    href={service.href}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-gold-500 px-4 py-2.5 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-600"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
