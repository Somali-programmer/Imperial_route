"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { HERO_SLIDES } from "@/lib/content";

const AUTO_ADVANCE_MS = 5000;

export function SplitHero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (event: MediaQueryListEvent) => setPrefersReducedMotion(event.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion]);

  const goToPrev = () => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goToNext = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const educationSlide = HERO_SLIDES[0];
  const travelSlide = HERO_SLIDES[1];
  const currentMobileSlide = HERO_SLIDES[activeSlide];

  return (
    <section aria-label="Imperial Route services overview" className="relative bg-navy-950">
      {/* Desktop & Tablet Split Hero with restrained diagonal gold divider */}
      <div className="relative hidden overflow-hidden md:grid md:min-h-[500px] md:grid-cols-2 lg:min-h-[560px]">
        {/* Left Panel: Education Consultancy */}
        <div
          className="group relative flex items-end overflow-hidden bg-navy-900 md:-mr-8 lg:-mr-10"
          style={{
            clipPath: "polygon(0 0, 100% 0, calc(100% - 56px) 100%, 0 100%)",
          }}
        >
          <Image
            src={educationSlide.imageSrc}
            alt={educationSlide.imageAlt}
            fill
            priority
            sizes="55vw"
            referrerPolicy="no-referrer"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/60 to-navy-950/20"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-navy-950/85 via-navy-950/35 to-transparent"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full px-8 pb-12 pt-20 lg:px-14 lg:pb-16 lg:pr-24 xl:pl-[max(3.5rem,calc((100vw-1240px)/2+2rem))]">
            <span className="inline-block rounded-md bg-gold-500 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-navy-950">
              {educationSlide.eyebrow}
            </span>
            <h1 className="mt-4 max-w-lg font-serif text-3xl font-bold leading-[1.15] text-white lg:text-[42px]">
              Your Gateway to{" "}
              <span className="text-gold-300">Higher Education</span> in Ethiopia
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-100 lg:text-base">
              {educationSlide.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href={educationSlide.ctaHref}
                className="inline-flex items-center gap-2 rounded-lg bg-gold-500 px-5 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-600"
              >
                <span>{educationSlide.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              {educationSlide.secondaryCtaHref && educationSlide.secondaryCtaLabel ? (
                <Link
                  href={educationSlide.secondaryCtaHref}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/70 bg-navy-950/50 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-gold-300 hover:bg-navy-950/80 hover:text-gold-300"
                >
                  <span>{educationSlide.secondaryCtaLabel}</span>
                </Link>
              ) : null}
            </div>
          </div>
        </div>

        {/* Right Panel: Travel Agency */}
        <div
          className="group relative flex items-end overflow-hidden bg-navy-900 md:-ml-8 lg:-ml-10"
          style={{
            clipPath: "polygon(56px 0, 100% 0, 100% 100%, 0 100%)",
          }}
        >
          <Image
            src={travelSlide.imageSrc}
            alt={travelSlide.imageAlt}
            fill
            priority
            sizes="55vw"
            referrerPolicy="no-referrer"
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/55 to-navy-950/15"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-navy-950/60 via-transparent to-navy-950/20"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full px-8 pb-12 pl-20 pt-20 lg:px-14 lg:pb-16 lg:pl-24 xl:pr-[max(3.5rem,calc((100vw-1240px)/2+2rem))]">
            <span className="inline-block rounded-md bg-gold-500 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-navy-950">
              {travelSlide.eyebrow}
            </span>
            <h2 className="mt-4 max-w-lg font-serif text-3xl font-bold leading-[1.15] text-white lg:text-[42px]">
              Explore the World with{" "}
              <span className="text-gold-300">Imperial Route</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-100 lg:text-base">
              {travelSlide.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href={travelSlide.ctaHref}
                className="inline-flex items-center gap-2 rounded-lg bg-gold-500 px-5 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-600"
              >
                <span>{travelSlide.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Diagonal Gold Divider */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-[6px] -translate-x-1/2 bg-gold-500 shadow-[0_0_16px_rgba(0,15,65,0.45)]"
          style={{
            transform: "translateX(-50%) skewX(-6deg)",
          }}
        />
      </div>

      {/* Mobile Two-Slide Carousel (owner-approved, 5s dwell, manual accessible controls) */}
      <div
        className="relative md:hidden"
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured divisions: Education Consultancy and Travel Agency"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
      >
        <div className="relative min-h-[470px] overflow-hidden bg-navy-900">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentMobileSlide.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0 flex items-end"
            >
              <Image
                src={currentMobileSlide.imageSrc}
                alt={currentMobileSlide.imageAlt}
                fill
                priority
                sizes="100vw"
                referrerPolicy="no-referrer"
                className="object-cover object-top"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/70 to-navy-950/25"
                aria-hidden="true"
              />

              <div className="relative z-10 w-full px-5 pb-16 pt-20">
                <span className="inline-block rounded-md bg-gold-500 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-navy-950">
                  {currentMobileSlide.eyebrow}
                </span>
                <p className="mt-3 font-serif text-3xl font-bold leading-tight text-white">
                  {currentMobileSlide.heading}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-100">
                  {currentMobileSlide.description}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <Link
                    href={currentMobileSlide.ctaHref}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-600"
                  >
                    <span>{currentMobileSlide.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  {currentMobileSlide.secondaryCtaHref &&
                  currentMobileSlide.secondaryCtaLabel ? (
                    <Link
                      href={currentMobileSlide.secondaryCtaHref}
                      className="inline-flex min-h-[44px] items-center rounded-lg border border-white/70 bg-navy-950/60 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-gold-300"
                    >
                      {currentMobileSlide.secondaryCtaLabel}
                    </Link>
                  ) : null}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Accessible Carousel Controls */}
          <div className="absolute inset-x-0 bottom-3 z-20 flex items-center justify-between px-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goToPrev}
                aria-label="Previous slide"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-navy-950/70 text-white transition-colors hover:border-gold-500 hover:text-gold-300"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goToNext}
                aria-label="Next slide"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-navy-950/70 text-white transition-colors hover:border-gold-500 hover:text-gold-300"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-2" role="tablist" aria-label="Select slide">
              {HERO_SLIDES.map((slide, index) => {
                const selected = index === activeSlide;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-label={`Show ${slide.id === "education" ? "Education Consultancy" : "Travel Agency"} slide`}
                    onClick={() => setActiveSlide(index)}
                    className={`h-2.5 rounded-full transition-all ${
                      selected ? "w-7 bg-gold-500" : "w-2.5 bg-white/60 hover:bg-white"
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? "Resume automatic slide rotation" : "Pause automatic slide rotation"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-navy-950/70 text-white transition-colors hover:border-gold-500 hover:text-gold-300"
            >
              {isPaused || prefersReducedMotion ? (
                <Play className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Pause className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
