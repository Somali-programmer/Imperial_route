"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { NAVIGATION_ITEMS } from "@/lib/content";
import { Container } from "@/components/shared/Container";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    }
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 border-b border-navy-800/80 bg-navy-950 text-white shadow-sm"
    >
      <Container>
        <div className="flex h-[96px] items-center justify-between gap-3 sm:h-[84px] sm:gap-4">
          <Link
            href="/"
            className="flex min-w-0 shrink-0 items-center rounded-lg focus-visible:outline-gold-500"
            aria-label="Imperial Route home"
          >
            <Image
              src="/brand/header-name.webp"
              alt="Imperial Route — Educational Consultancy and Travel Agency"
              width={1536}
              height={513}
              priority
              referrerPolicy="no-referrer"
              className="h-[82px] w-auto max-w-[calc(100vw-88px)] object-contain object-left mix-blend-lighten sm:h-12 sm:max-w-none md:h-[52px]"
            />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAVIGATION_ITEMS.map((item) => {
              const active = isActive(item.href);
              const hasChildren = Boolean(item.children?.length);
              const isOpen = openDropdown === item.label;

              if (hasChildren && item.children) {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenDropdown((prev) => (prev === item.label ? null : item.label))
                      }
                      aria-expanded={isOpen}
                      aria-haspopup="menu"
                      className={`relative flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                        active
                          ? "text-gold-300"
                          : "text-white hover:text-gold-300"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                      {active ? (
                        <span
                          className="absolute inset-x-3.5 -bottom-0.5 h-0.5 bg-gold-500"
                          aria-hidden="true"
                        />
                      ) : null}
                    </button>

                    <AnimatePresence>
                      {isOpen ? (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 4 }}
                          transition={{ duration: 0.16 }}
                          role="menu"
                          className="absolute left-0 top-full mt-1 w-64 rounded-xl border border-slate-100 bg-white p-2 text-slate-900 shadow-lg"
                        >
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              role="menuitem"
                              onClick={() => setOpenDropdown(null)}
                              className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-slate-50"
                            >
                              <span className="block text-sm font-semibold text-navy-950">
                                {child.label}
                              </span>
                              <span className="mt-0.5 block text-xs text-slate-600">
                                {child.description}
                              </span>
                            </Link>
                          ))}
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                    active ? "text-gold-300" : "text-white hover:text-gold-300"
                  }`}
                >
                  {item.label}
                  {active ? (
                    <span
                      className="absolute inset-x-3.5 -bottom-0.5 h-0.5 bg-gold-500"
                      aria-hidden="true"
                    />
                  ) : null}
                </Link>
              );
            })}

            <Link
              href="/education/apply"
              className="ml-3 inline-flex items-center gap-1.5 rounded-lg bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-950 whitespace-nowrap transition-colors hover:bg-gold-600"
            >
              <span>Apply Now</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </nav>

          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href="/education/apply"
              className="hidden items-center gap-1 rounded-lg bg-gold-500 px-4 py-2 text-sm font-semibold text-navy-950 whitespace-nowrap transition-colors hover:bg-gold-600 sm:inline-flex"
            >
              <span>Apply Now</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-navy-800 text-white transition-colors hover:bg-navy-900"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </Container>

      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-navy-800 bg-navy-900 lg:hidden"
          >
            <Container className="py-4">
              <div className="flex flex-col gap-1">
                {NAVIGATION_ITEMS.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <div key={item.label} className="border-b border-navy-800/60 pb-1 last:border-b-0">
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 py-2 text-base font-medium transition-colors ${
                          active
                            ? "bg-navy-800 text-gold-300"
                            : "text-white hover:bg-navy-800"
                        }`}
                      >
                        <span>{item.label}</span>
                      </Link>
                      {item.children ? (
                        <div className="mt-1 mb-1 ml-3 flex flex-col gap-1 border-l border-gold-500/40 pl-3">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="flex min-h-[40px] items-center rounded-lg px-2 py-1.5 text-sm text-slate-100 hover:bg-navy-800 hover:text-gold-300"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
                <div className="pt-3">
                  <Link
                    href="/education/apply"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-gold-500 px-5 py-3 text-base font-semibold text-navy-950 transition-colors hover:bg-gold-600"
                  >
                    <span>Apply Now</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Container>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
