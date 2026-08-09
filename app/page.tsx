import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { HumanLed } from "@/components/landing/human-led";
import { Pillars } from "@/components/landing/pillars";
import { ProcessBand } from "@/components/landing/process-band";

export default function HomePage() {
  return (
    <main id="main-content">
      <section className="relative overflow-hidden border-b border-line bg-ivory">
        <div className="absolute inset-y-0 right-0 hidden w-[38%] border-l border-line bg-sand lg:block" aria-hidden="true" />
        <div className="container-shell relative grid min-h-[calc(100vh-76px)] items-stretch lg:grid-cols-[1.6fr_0.8fr]">
          <div className="min-w-0 flex flex-col justify-center py-20 lg:pr-16 lg:py-28 xl:pr-24">
            <p className="eyebrow">01 — The Outsourced Growth Department</p>
            <p className="mt-4 text-sm font-semibold text-forest">Business Infrastructure &amp; Growth Consulting for Contractors</p>
            <h1 className="mt-10 max-w-5xl font-display text-[clamp(3rem,13vw,7.875rem)] font-medium leading-[0.92] tracking-[-0.035em] text-brown-deep">You don’t need another marketing agency. You need a <span className="italic text-clay-dark">business built for growth.</span></h1>
            <div className="mt-10 grid gap-8 border-t border-ink/15 pt-8 md:grid-cols-[1fr_auto] md:items-end">
              <p className="max-w-2xl text-base leading-8 text-ink/65 sm:text-lg">Thryve HQ helps residential and commercial contractors strengthen the strategy, brand, systems, AI, and business-development infrastructure behind sustainable growth.</p>
              <Link href="/assessment" className="button-primary w-full px-5 sm:w-auto">Take the Growth Readiness Assessment <ArrowRight /></Link>
            </div>
          </div>
          <aside className="relative hidden items-center justify-center px-10 py-14 lg:flex" aria-label="Approved photography placeholder">
            <div className="relative w-full max-w-[390px] pt-10">
              <div className="absolute right-[-12%] top-[4%] h-72 w-72 rounded-full border border-stone" aria-hidden="true" />
              <div className="arch-frame relative grid min-h-[520px] place-items-center overflow-hidden border border-line bg-ivory-soft fine-grid">
                <p className="max-w-44 text-center text-[0.7rem] font-bold uppercase tracking-[0.18em] text-muted">Approved arch photography placeholder</p>
              </div>
              <p className="absolute -right-7 top-1/2 -rotate-90 text-[0.58rem] font-bold uppercase tracking-[0.28em] text-brown-soft">Thryve / HQ</p>
              <div className="absolute -bottom-5 -left-8 max-w-[230px] bg-paper p-6 shadow-soft"><p className="eyebrow">The diagnostic lens</p><p className="mt-3 font-display text-2xl leading-tight text-brown-deep">Four connected areas. One clearer view.</p></div>
            </div>
          </aside>
        </div>
      </section>
      <Pillars />
      <ProcessBand />
      <HumanLed />
      <section className="border-t border-line bg-paper py-24 lg:py-28">
        <div className="container-shell flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-3xl"><p className="eyebrow">05 — A structured place to begin</p><h2 className="mt-5 font-display text-4xl leading-[1.02] tracking-[-0.035em] sm:text-6xl">See the business behind the work more clearly.</h2></div>
          <Link href="/assessment" className="button-primary">Take the assessment <ArrowUpRight /></Link>
        </div>
      </section>
    </main>
  );
}
