import { PillarMark } from "@/components/ui/pillar-mark";
import { SectionHeading } from "@/components/ui/section-heading";

const pillars = [
  { number: "01", title: "Growth Leadership", description: "Strategic direction, decision-making, accountability, and leadership infrastructure." },
  { number: "02", title: "Brand & Marketing", description: "The brand and marketing foundation that supports a clear, consistent market presence." },
  { number: "03", title: "Systems, AI & Governance", description: "Appropriate systems, responsible AI use, oversight, privacy, and operational governance." },
  { number: "04", title: "Business Development", description: "The infrastructure that supports organized relationship-building and business development." },
] as const;

export function Pillars() {
  return (
    <section id="infrastructure" className="border-t border-line bg-paper py-24 lg:py-32">
      <div className="container-shell">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <SectionHeading eyebrow="02 — Your infrastructure" title="Growth rests on infrastructure." description="Thryve HQ looks beyond isolated tactics to the business foundation beneath them." />
          <div className="border-t border-ink/15">
            {pillars.map((pillar) => (
              <article key={pillar.number} className="grid gap-5 border-b border-ink/15 py-7 sm:grid-cols-[4rem_1fr] sm:py-8">
                <PillarMark number={pillar.number} />
                <div>
                  <h3 className="font-display text-2xl tracking-[-0.025em] sm:text-3xl">{pillar.title}</h3>
                  <p className="mt-3 max-w-xl text-sm leading-7 text-ink/60">{pillar.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
