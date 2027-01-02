import { ClipboardList, Compass, FileCheck2, Users } from "lucide-react";
import { WHY_CHOOSE_ITEMS } from "@/lib/content";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

const ICONS = {
  Compass,
  FileCheck2,
  ClipboardList,
  Users,
};

export function WhyChooseUs() {
  return (
    <section className="border-t border-slate-100 bg-slate-50 py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Our Approach"
          title="Why Choose Imperial Route?"
          description="Practical, transparent support designed around your academic plans and travel enquiries."
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_ITEMS.map((item) => {
            const Icon = ICONS[item.icon];
            return (
              <div
                key={item.id}
                className="flex flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-xs"
              >
                <div className="flex items-center gap-3.5 lg:flex-col lg:items-start lg:gap-0">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-950 text-gold-500 lg:h-12 lg:w-12">
                    <Icon className="h-5 w-5 lg:h-6 lg:w-6" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-xl font-bold leading-snug text-navy-950 lg:mt-5">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 lg:mt-2">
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
