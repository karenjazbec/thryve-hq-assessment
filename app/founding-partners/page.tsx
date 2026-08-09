import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { BOOKING_URL } from "@/lib/site-links";

export const metadata: Metadata = { title: "Founding Partner Pathway" };

export default function FoundingPartnersPage() {
  return (
    <main id="main-content">
      <section className="border-b border-line bg-brown-deep py-20 text-paper lg:py-28">
        <div className="container-shell grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div><p className="eyebrow !text-clay">01 — Founding Partner Pathway</p><h1 className="mt-6 max-w-4xl font-display text-6xl leading-[0.95] tracking-[-0.035em] sm:text-7xl lg:text-8xl">Build the infrastructure behind the next stage.</h1></div>
          <div className="border-l border-white/20 pl-6 sm:pl-8"><p className="text-base leading-8 text-white/65">A pathway for contractors interested in exploring Thryve HQ’s human-led business infrastructure and growth consulting.</p><Link href="/assessment" className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-white underline decoration-copper underline-offset-8">Begin with the assessment <ArrowUpRight /></Link></div>
        </div>
      </section>

      <section className="bg-paper py-24 lg:py-32">
        <div className="container-shell grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <SectionHeading eyebrow="02 — Designed for clarity" title="A conversation, not an automated qualification decision." description="No qualification rules have been implemented. Any potential engagement is considered through direct, human-led discussion." />
          <div id="pathway" className="border-t border-ink/15">
            {[
              ["01", "Take the assessment", "Complete the Contractor Growth Readiness Assessment™ to establish a structured current-state view."],
              ["02", "Review the picture", "Use the report as a structured basis for an Executive Business Review with Karen."],
              ["03", "Discuss fit", "Consider the appropriate pathway through a human-led conversation—without automated qualification or promised outcomes."],
            ].map(([number, title, body]) => <article key={number} className="grid gap-5 border-b border-line py-8 sm:grid-cols-[4rem_1fr]"><p className="text-xs font-bold tracking-[0.16em] text-clay-dark">{number}</p><div><h2 className="font-display text-3xl tracking-[-0.035em]">{title}</h2><p className="mt-3 max-w-xl text-base leading-7 text-muted">{body}</p></div></article>)}
          </div>
        </div>
      </section>

      <section id="executive-review" className="border-y border-line bg-sand py-24 lg:py-28">
        <div className="container-shell"><div className="max-w-4xl border border-line bg-paper p-7 sm:p-12 lg:p-16"><p className="eyebrow">03 — Executive Business Review</p><h2 className="mt-5 font-display text-4xl leading-[1.02] tracking-[-0.035em] sm:text-6xl">Bring human judgment to the diagnostic.</h2><p className="mt-6 max-w-2xl text-base leading-8 text-muted">Karen Becerra leads the strategic interpretation and client decisions. Sage may support education, organization, and implementation only within approved, transparent guardrails.</p><div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap"><a href={BOOKING_URL} target="_blank" rel="noreferrer" className="button-primary">Book an Executive Business Review <ArrowUpRight /></a><Link href="/assessment" className="button-secondary">Take the assessment <ArrowRight /></Link></div></div></div>
      </section>
    </main>
  );
}
