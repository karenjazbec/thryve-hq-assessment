import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy & Responsible AI" };

const principles = [
  ["Human oversight", "Final strategic recommendations and client decisions remain human-led."],
  ["Privacy & confidentiality", "The experience should not request unnecessary sensitive information, and contractor information should be handled confidentially."],
  ["Information security", "Sensitive credentials must never be exposed or collected through the assessment experience."],
  ["Transparent AI use", "When AI supports education, organization, explanation, or implementation, that role should be clear."],
  ["Least-privilege access", "Systems and people should receive only the access appropriate to their role and task."],
  ["Optional, governed AI", "Contractors are not required to adopt AI. Any use should support an appropriate business process within established guardrails."],
] as const;

export default function PrivacyPage() {
  return (
    <main id="main-content">
      <section className="border-b border-line bg-ivory py-20 lg:py-28">
        <div className="container-shell"><p className="eyebrow">01 — Privacy &amp; Responsible AI</p><h1 className="mt-6 max-w-4xl font-display text-6xl leading-[0.98] tracking-[-0.035em] sm:text-7xl">Trust is part of the infrastructure.</h1><p className="mt-7 max-w-2xl text-base leading-8 text-muted">This initial application foundation reflects the governance principles below. A final legal privacy policy and operational terms will be published before production data collection.</p></div>
      </section>

      <section className="bg-paper py-20 lg:py-28">
        <div className="container-shell grid gap-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <div><p className="eyebrow">02 — Operating Principles</p><h2 className="mt-5 font-display text-4xl tracking-[-0.035em]">Clear boundaries for people, data, and AI.</h2></div>
          <div className="grid border-l border-t border-line sm:grid-cols-2">{principles.map(([title, body], index) => <article key={title} className="border-b border-r border-line p-6 lg:p-8"><p className="text-xs font-bold tracking-[0.16em] text-clay-dark">0{index + 1}</p><h3 className="mt-9 font-display text-2xl tracking-[-0.035em]">{title}</h3><p className="mt-4 text-base leading-7 text-muted">{body}</p></article>)}</div>
        </div>
      </section>

      <section className="bg-sand py-20 lg:py-24">
        <div className="container-shell grid gap-10 lg:grid-cols-2"><div><p className="eyebrow">03 — About Sage</p><h2 className="mt-5 font-display text-4xl tracking-[-0.035em]">AI-supported. Human-directed.</h2></div><div className="border-l-2 border-clay-dark pl-6 sm:pl-8"><p className="text-base leading-8 text-muted">Sage is an AI-supported growth strategy assistant and educational guide. Sage may educate, organize, explain approved recommendations, and support implementation. Sage does not replace Karen Becerra’s strategic judgment, independently make client decisions, or guarantee business outcomes.</p></div></div>
      </section>
    </main>
  );
}
