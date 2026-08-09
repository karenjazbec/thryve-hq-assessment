import { Check } from "@/components/icons";
import { SectionHeading } from "@/components/ui/section-heading";

const guardrails = ["Human oversight", "Transparent AI use", "Privacy and confidentiality", "Least-privilege access"];

export function HumanLed() {
  return (
    <section id="about" className="overflow-hidden bg-cream py-24 lg:py-32">
      <div className="container-shell grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
        <div className="relative min-h-[430px] border border-ink/15 bg-mist p-6 fine-grid sm:p-10">
          <div className="absolute right-0 top-0 h-24 w-24 border-b border-l border-ink/15 bg-cream" />
          <div className="relative flex h-full min-h-[350px] flex-col justify-end border-l-2 border-copper pl-7 sm:pl-10">
            <p className="eyebrow">Founder &amp; strategist</p>
            <p className="mt-5 font-display text-4xl tracking-[-0.04em] sm:text-5xl">Karen Becerra</p>
            <p className="mt-4 max-w-sm text-sm leading-7 text-ink/65">Founder, Business Strategist, Growth Consultant, and Fractional CMO.</p>
          </div>
        </div>
        <div>
          <SectionHeading eyebrow="04 — Human-led by design" title="Technology supports the work. It does not own the judgment." description="Final strategic recommendations and client decisions remain human-led. Sage, the AI-supported growth strategy assistant and educational guide, may educate, organize, explain approved recommendations, and support implementation within clear guardrails." />
          <ul className="mt-9 grid gap-3 sm:grid-cols-2">
            {guardrails.map((item) => <li key={item} className="flex items-center gap-3 border-t border-ink/15 py-4 text-sm font-semibold"><span className="grid h-6 w-6 place-items-center rounded-full bg-sage/30 text-forest"><Check /></span>{item}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
