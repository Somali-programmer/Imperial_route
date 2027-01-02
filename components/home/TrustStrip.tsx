import { Globe, GraduationCap, Plane, ShieldCheck } from "lucide-react";
import { TRUST_INDICATORS } from "@/lib/content";
import { Container } from "@/components/shared/Container";

const ICONS = {
  GraduationCap,
  Plane,
  ShieldCheck,
  Globe,
};

export function TrustStrip() {
  return (
    <section
      aria-label="Service overview indicators"
      className="border-b border-slate-100 bg-white shadow-[0_6px_24px_rgba(0,15,65,0.06)]"
    >
      <Container>
        <div className="grid grid-cols-2 divide-slate-100 md:grid-cols-4 md:divide-x">
          {TRUST_INDICATORS.map((item) => {
            const Icon = ICONS[item.icon];
            return (
              <div
                key={item.id}
                className="flex flex-col items-center px-3 py-6 text-center sm:px-5 sm:py-7"
              >
                <Icon
                  className="h-7 w-7 text-navy-950 sm:h-8 sm:w-8"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <p className="mt-2.5 text-sm font-semibold text-navy-950 sm:text-base">
                  {item.label}
                </p>
                <p className="mt-0.5 hidden text-xs text-slate-600 sm:block">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
