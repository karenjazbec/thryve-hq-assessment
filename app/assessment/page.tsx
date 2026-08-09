import type { Metadata } from "next";
import { AssessmentShell } from "@/components/assessment/assessment-shell";

export const metadata: Metadata = { title: "Growth Readiness Assessment" };

export default function AssessmentPage() {
  return (
    <main id="main-content" className="min-h-screen bg-ivory py-12 sm:py-16 lg:py-20">
      <div className="container-shell">
        <div className="mb-12 max-w-3xl">
          <p className="eyebrow">01 — The Assessment</p>
          <h1 className="mt-5 font-display text-5xl leading-[0.98] tracking-[-0.035em] text-brown-deep sm:text-7xl">A structured view of the business behind the work.</h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-ink/60">Answer 24 scored questions across four infrastructure areas, followed by a short set of non-scored business context questions.</p>
        </div>
        <AssessmentShell />
      </div>
    </main>
  );
}
