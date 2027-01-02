"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Building2,
  Calendar,
  ExternalLink,
  GraduationCap,
  MapPin,
  Search,
  X,
} from "lucide-react";
import { ETHIOPIAN_UNIVERSITIES, type University, type UniversityType } from "@/lib/universities";

type FilterOption = "all" | UniversityType;

const FILTER_TABS: { id: FilterOption; label: string }[] = [
  { id: "all", label: `All Universities (${ETHIOPIAN_UNIVERSITIES.length})` },
  {
    id: "public",
    label: `Public Government (${ETHIOPIAN_UNIVERSITIES.filter((u) => u.type === "public").length})`,
  },
  {
    id: "private",
    label: `Private (${ETHIOPIAN_UNIVERSITIES.filter((u) => u.type === "private").length})`,
  },
];

export function UniversitiesDirectory() {
  const searchParams = useSearchParams();
  const [filter, setFilter] = useState<FilterOption>("all");
  const [query, setQuery] = useState("");
  const [selectedUniversity, setSelectedUniversity] = useState<University | null>(null);

  // Open modal automatically when navigated from a homepage featured university card
  useEffect(() => {
    const requestedId = searchParams.get("university");
    if (!requestedId) return;
    const match = ETHIOPIAN_UNIVERSITIES.find((u) => u.id === requestedId);
    if (match) setSelectedUniversity(match);
  }, [searchParams]);

  // Escape key & scroll lock while detail modal is open
  useEffect(() => {
    if (!selectedUniversity) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedUniversity(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedUniversity]);

  const filteredUniversities = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return ETHIOPIAN_UNIVERSITIES.filter((uni) => {
      const matchesType = filter === "all" || uni.type === filter;
      if (!matchesType) return false;
      if (!normalized) return true;
      return (
        uni.name.toLowerCase().includes(normalized) ||
        uni.location.toLowerCase().includes(normalized) ||
        uni.region.toLowerCase().includes(normalized) ||
        uni.typeLabel.toLowerCase().includes(normalized)
      );
    });
  }, [filter, query]);

  return (
    <div>
      {/* Filter tabs and search bar */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter universities by type"
        >
          {FILTER_TABS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`min-h-[42px] rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-navy-950 text-white"
                    : "border border-slate-100 bg-white text-slate-900 hover:border-navy-950/40"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-600"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search university or city..."
            aria-label="Search universities by name or city"
            className="block min-h-[42px] w-full rounded-lg border border-slate-100 bg-white pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-600/70 focus:border-navy-950 focus:outline-none focus:ring-2 focus:ring-gold-500/60"
          />
        </div>
      </div>

      {/* Results count */}
      <p className="mt-5 text-sm text-slate-600">
        Showing <strong className="font-semibold text-navy-950">{filteredUniversities.length}</strong>{" "}
        {filteredUniversities.length === 1 ? "university" : "universities"}
      </p>

      {/* Responsive 1 / 2 / 3 column cards grid */}
      {filteredUniversities.length > 0 ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredUniversities.map((uni) => (
            <article
              key={uni.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-xs transition-all hover:border-navy-950/20 hover:shadow-md"
            >
              <div className="relative aspect-[3/2] w-full overflow-hidden bg-slate-50">
                <Image
                  src={uni.campusImageSrc}
                  alt={`${uni.name} campus`}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  referrerPolicy="no-referrer"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-navy-950/20"
                  aria-hidden="true"
                />
                <span
                  className={`absolute left-3 top-3 inline-flex items-center rounded-md px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] shadow-xs ${
                    uni.type === "public"
                      ? "bg-navy-950 text-gold-300"
                      : "bg-gold-500 text-navy-950"
                  }`}
                >
                  {uni.typeLabel}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-3">
                  <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-white p-1 shadow-xs">
                    <Image
                      src={uni.logoSrc}
                      alt={`${uni.name} logo`}
                      width={48}
                      height={48}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-serif text-lg font-bold leading-snug text-navy-950 sm:text-xl">
                      {uni.name}
                    </h3>
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-600">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-navy-800" aria-hidden="true" />
                      <span className="truncate">{uni.location}</span>
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-900">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-50 px-2.5 py-1 font-medium">
                    <Building2 className="h-3.5 w-3.5 text-navy-950" aria-hidden="true" />
                    {uni.campusCount}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-50 px-2.5 py-1 font-medium">
                    <Calendar className="h-3.5 w-3.5 text-navy-950" aria-hidden="true" />
                    Est. {uni.founded}
                  </span>
                </div>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                  {uni.shortDescription}
                </p>

                <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedUniversity(uni)}
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-gold-500 px-4 py-2 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-600"
                  >
                    <span>View Details</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-slate-100 bg-white p-10 text-center">
          <p className="text-base font-semibold text-navy-950">No universities matched your search.</p>
          <p className="mt-1 text-sm text-slate-600">Try clearing the search box or switching filters.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setFilter("all");
            }}
            className="mt-4 inline-flex min-h-[42px] items-center rounded-lg bg-navy-950 px-5 py-2 text-sm font-semibold text-white hover:bg-navy-800"
          >
            Show All Universities
          </button>
        </div>
      )}

      {/* Responsive Accessible University Detail Modal */}
      <AnimatePresence>
        {selectedUniversity ? (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="university-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedUniversity(null)}
              className="fixed inset-0 bg-navy-950/70 backdrop-blur-[2px]"
            />

            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className="relative z-10 flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:max-h-[88vh] sm:rounded-2xl"
            >
              {/* Modal campus banner */}
              <div className="relative h-48 shrink-0 overflow-hidden bg-navy-950 sm:h-56">
                <Image
                  src={selectedUniversity.campusImageSrc}
                  alt={`${selectedUniversity.name} campus`}
                  fill
                  sizes="(min-width: 640px) 672px, 100vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/40 to-navy-950/25"
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={() => setSelectedUniversity(null)}
                  aria-label="Close university details"
                  className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy-950/80 text-white transition-colors hover:bg-navy-950 hover:text-gold-300"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
                <span
                  className={`absolute left-4 top-4 inline-flex items-center rounded-md px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] ${
                    selectedUniversity.type === "public"
                      ? "bg-navy-950 text-gold-300"
                      : "bg-gold-500 text-navy-950"
                  }`}
                >
                  {selectedUniversity.typeLabel}
                </span>

                <div className="absolute inset-x-4 bottom-4 flex items-center gap-3.5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/80 bg-white p-1.5 shadow-md sm:h-16 sm:w-16">
                    <Image
                      src={selectedUniversity.logoSrc}
                      alt={`${selectedUniversity.name} official logo`}
                      width={64}
                      height={64}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0 text-white">
                    <h2
                      id="university-modal-title"
                      className="font-serif text-xl font-bold leading-tight sm:text-2xl"
                    >
                      {selectedUniversity.name}
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-100 sm:text-sm">
                      {selectedUniversity.location} &middot; {selectedUniversity.region}
                    </p>
                  </div>
                </div>
              </div>

              {/* Scrollable detail content */}
              <div className="flex-1 overflow-y-auto p-5 sm:p-6">
                <div className="grid grid-cols-3 gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 text-center">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-600">
                      Founded
                    </p>
                    <p className="mt-1 text-sm font-bold text-navy-950 sm:text-base">
                      {selectedUniversity.founded}
                    </p>
                  </div>
                  <div className="border-x border-slate-100 px-2">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-600">
                      Campuses
                    </p>
                    <p className="mt-1 text-sm font-bold text-navy-950 sm:text-base">
                      {selectedUniversity.campusCount}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-600">
                      Sector
                    </p>
                    <p className="mt-1 text-sm font-bold text-navy-950 sm:text-base">
                      {selectedUniversity.type === "public" ? "Public" : "Private"}
                    </p>
                  </div>
                </div>

                <div className="mt-5">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-navy-800">
                    Overview
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-900 sm:text-base">
                    {selectedUniversity.description}
                  </p>
                </div>

                <div className="mt-5">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-navy-800">
                    Main Campuses &amp; Centers
                  </h3>
                  <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                    {selectedUniversity.campuses.map((campus) => (
                      <li
                        key={campus}
                        className="flex items-start gap-2 rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                      >
                        <Building2
                          className="mt-0.5 h-4 w-4 shrink-0 text-navy-950"
                          aria-hidden="true"
                        />
                        <span>{campus}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-navy-800">
                    Key Study Areas
                  </h3>
                  <ul className="mt-2.5 flex flex-wrap gap-2">
                    {selectedUniversity.focusAreas.map((area) => (
                      <li
                        key={area}
                        className="inline-flex items-center gap-1.5 rounded-md border border-slate-100 bg-white px-3 py-1.5 text-xs font-medium text-navy-950"
                      >
                        <GraduationCap className="h-3.5 w-3.5 text-navy-800" aria-hidden="true" />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {selectedUniversity.isRepresentativePhoto ? (
                  <p className="mt-5 text-xs text-slate-600">
                    Campus image is a representative architectural illustration. Official
                    university logo and institutional facts are presented for student guidance;
                    always confirm current admissions and campus details on the university&apos;s
                    official website.
                  </p>
                ) : (
                  <p className="mt-5 text-xs text-slate-600">
                    Always confirm current admission criteria, tuition, and intake deadlines
                    directly on the university&apos;s official website.
                  </p>
                )}
              </div>

              {/* Sticky modal footer actions */}
              <div className="flex flex-col gap-2.5 border-t border-slate-100 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                <a
                  href={selectedUniversity.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-navy-950/25 bg-white px-4 py-2.5 text-sm font-semibold text-navy-950 transition-colors hover:border-navy-950"
                >
                  <span>Official Website</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href={`/education/apply?university=${encodeURIComponent(selectedUniversity.name)}`}
                  onClick={() => setSelectedUniversity(null)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-600"
                >
                  <span>Apply for {selectedUniversity.shortName}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
