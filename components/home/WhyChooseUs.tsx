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
          align="center"
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_ITEMS.map((item) => {
            const Icon = ICONS[item.icon];
            return (
              <div
                key={item.id}
                className="flex flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-xs"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-950 text-gold-500">
                  <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-serif text-xl font-bold text-navy-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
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
