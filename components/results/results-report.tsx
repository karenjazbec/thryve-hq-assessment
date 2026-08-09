"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check } from "@/components/icons";
import { ScoreRing } from "@/components/results/score-ring";
import { getApprovedRecommendation } from "@/data/assessment/recommendations";
import { buildAssessmentResult, type AssessmentResult } from "@/lib/assessment/results";
import { ASSESSMENT_SESSION_KEY, hasRequiredAssessmentContext, loadAssessmentSession } from "@/lib/assessment/session";
import type { TimelinePhase } from "@/lib/assessment/timeline";
import { PILLAR_NAMES } from "@/lib/assessment/types";
import { BOOKING_URL } from "@/lib/site-links";

const phaseDetails: Record<TimelinePhase, { days: string; verb: string; description: string }> = {
  DAYS_1_30: { days: "Days 1–30", verb: "Stabilize", description: "Choose owners and close the most important foundation gaps." },
  DAYS_31_60: { days: "Days 31–60", verb: "Build", description: "Install the core processes and make them repeatable." },
  DAYS_61_90: { days: "Days 61–90", verb: "Activate", description: "Put the new structure into daily use and review progress." },
  DAYS_90_PLUS: { days: "90+ days", verb: "Optimize", description: "Improve what works before adding more complexity." },
};

const phaseOrder = Object.keys(phaseDetails) as TimelinePhase[];

export function ResultsReport() {
  const router = useRouter();
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const hydrate = window.setTimeout(() => {
      const session = loadAssessmentSession(window.localStorage);
      if (!session.completedAt || !hasRequiredAssessmentContext(session.context)) {
        setMissing(true);
        return;
      }
      try {
        setResult(buildAssessmentResult(session));
      } catch {
        setMissing(true);
      }
    }, 0);
    return () => window.clearTimeout(hydrate);
  }, []);

  if (missing) return <MissingResults />;
  if (!result) return <div className="container-shell min-h-[36rem] py-16"><div className="h-96 animate-pulse border border-ink/10 bg-white" aria-label="Loading results" /></div>;

  const lowest = [...result.pillarScores].sort((a, b) => a.value - b.value)[0];
  const strongest = [...result.pillarScores].sort((a, b) => b.value - a.value)[0];
  const cta = getCta(result);
  const companyLabel = result.context.companyName || "Your business";

  return (
    <div className="container-shell pb-24">
      <main className="border-x border-b border-ink/15 bg-white">
        <header className="grid border-b border-ink/15 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="p-6 sm:p-10 lg:p-14">
            <p className="eyebrow">Your growth plan</p>
            <h1 className="mt-7 max-w-3xl font-display text-5xl leading-[0.95] tracking-[-0.05em] sm:text-7xl">Here’s what to focus on next.</h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-muted">A simple, sequenced plan for {companyLabel}—built from the assessment without replaying every answer.</p>
            <div className="mt-9 flex flex-wrap gap-x-7 gap-y-2 border-t border-ink/10 pt-5 text-xs text-muted">
              {result.context.primaryTrade && <span>{result.context.primaryTrade === "Other" ? result.context.otherTrade : result.context.primaryTrade}</span>}
              {result.context.companyType && <span>{result.context.companyType}</span>}
              {result.context.teamSize && <span>{result.context.teamSize} employees</span>}
            </div>
          </div>
          <div className="flex flex-col items-center justify-center border-t border-line bg-sand p-10 lg:border-l lg:border-t-0">
            <ScoreRing size="small" value={result.displayOverallScore} label="Overall growth readiness" />
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.12em] text-clay-dark">{result.readinessLevel}</p>
            <p className="mt-2 text-center text-xs text-muted">Overall growth readiness</p>
          </div>
        </header>

        <section className="border-b border-line p-6 sm:p-10 lg:p-12" aria-labelledby="readiness-heading">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Readiness at a glance</p>
              <h2 id="readiness-heading" className="mt-4 font-display text-4xl tracking-[-0.04em] sm:text-5xl">One graph. Four foundations.</h2>
            </div>
            <p className="text-xs text-muted"><span className="inline-block h-3 border-l-2 border-clay-dark align-[-2px]" /> 70 = strong foundation</p>
          </div>

          <div className="mt-10 space-y-7" role="img" aria-label={readinessSummary(result)}>
            {result.pillarScores.map((pillar) => {
              const value = Math.round(pillar.value);
              return (
                <div key={pillar.pillarId} className="grid gap-3 sm:grid-cols-[13rem_1fr_3rem] sm:items-center">
                  <div>
                    <p className="text-sm font-bold">{PILLAR_NAMES[pillar.pillarId]}</p>
                    <p className="text-xs text-muted">{result.pillarStatuses[pillar.pillarId]}</p>
                  </div>
                  <div className="relative h-3 bg-stone/55" aria-hidden="true">
                    <div className="absolute inset-y-0 left-0 bg-brown" style={{ width: `${pillar.value}%` }} />
                    <div className="absolute -bottom-1 -top-1 left-[70%] border-l-2 border-clay-dark" />
                  </div>
                  <p className="font-display text-3xl sm:text-right">{value}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 grid gap-px bg-line sm:grid-cols-2">
            <GraphNote label="Build first" title={PILLAR_NAMES[lowest.pillarId]} text="This is the foundation most likely to unlock the rest of the plan." />
            <GraphNote label="Build from" title={PILLAR_NAMES[strongest.pillarId]} text="Use this stronger area as the starting point for change." />
          </div>
        </section>

        <section id="priorities" className="border-b border-line bg-brown-deep p-6 text-paper sm:p-10 lg:p-12">
          <p className="eyebrow !text-clay">Your simple solutions</p>
          <h2 className="mt-4 max-w-3xl font-display text-4xl tracking-[-0.04em] sm:text-5xl">Do these three things first.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-paper/65">Keep the first 90 days focused. Each action should have one owner, one due date, and one clear definition of done.</p>
          <div className="mt-9 grid border-l border-t border-paper/15 lg:grid-cols-3">
            {result.priorities.map((item, index) => (
              <article key={item.questionId} className="border-b border-r border-paper/15 p-6 lg:p-8">
                <div className="flex items-center justify-between">
                  <span className="font-display text-4xl text-clay">0{index + 1}</span>
                  <Check className="h-5 w-5 text-clay" />
                </div>
                <h3 className="mt-7 text-lg font-bold leading-7">{item.recommendation.title}</h3>
                <p className="mt-3 text-sm leading-7 text-paper/65">{simplifyDetail(item.recommendation.detail)}</p>
              </article>
            ))}
          </div>
        </section>

        {result.strategicObservation && (
          <section className="grid border-b border-line lg:grid-cols-[0.7fr_1.3fr]">
            <div className="bg-sand p-6 fine-grid sm:p-10 lg:p-12">
              <p className="eyebrow">Why this order</p>
              <p className="mt-8 font-display text-3xl tracking-[-0.035em]">Fix the constraint before adding more activity.</p>
            </div>
            <div className="p-6 sm:p-10 lg:p-12">
              <h2 className="font-display text-4xl tracking-[-0.035em]">{result.strategicObservation.headline}</h2>
              <p className="mt-5 max-w-3xl text-base leading-7 text-muted">{result.strategicObservation.explanation}</p>
            </div>
          </section>
        )}

        <Roadmap result={result} />

        <section className="grid border-b border-line lg:grid-cols-[0.8fr_1.2fr]">
          <div className="bg-ivory-soft p-6 sm:p-10 lg:p-12">
            <p className="eyebrow">Capacity outlook</p>
            <p className="mt-7 font-display text-5xl tracking-[-0.04em]">{result.growthCapacity?.status ?? "Developing"}</p>
          </div>
          <div className="p-6 sm:p-10 lg:p-12">
            <h2 className="font-display text-3xl tracking-[-0.035em]">What this means</h2>
            <p className="mt-5 max-w-3xl text-base leading-7 text-muted">{result.growthCapacity?.explanation ?? "Focus on the recommended foundations before adding more growth activity."}</p>
          </div>
        </section>

        <section className="p-6 sm:p-10 lg:p-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="eyebrow">Your next step</p>
              <h2 className="mt-4 max-w-3xl font-display text-4xl tracking-[-0.035em] sm:text-5xl">{cta.heading}</h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-muted">{cta.supportingCopy}</p>
            </div>
            <div className="flex flex-col gap-3">
              <Link href={cta.primaryHref} className="button-secondary">{cta.primaryLabel} <ArrowRight /></Link>
              <a href={BOOKING_URL} target="_blank" rel="noreferrer" className="button-primary">Book an Executive Business Review <ArrowUpRight /></a>
            </div>
          </div>
        </section>
      </main>

      <Disclaimer />
      <button type="button" onClick={() => { window.localStorage.removeItem(ASSESSMENT_SESSION_KEY); router.push("/assessment"); }} className="mt-6 text-xs font-bold text-ink/50 underline underline-offset-4">Start a new assessment</button>
    </div>
  );
}

function GraphNote({ label, title, text }: { label: string; title: string; text: string }) {
  return <article className="bg-ivory-soft p-5 sm:p-6"><p className="eyebrow">{label}</p><h3 className="mt-3 text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{text}</p></article>;
}

function Roadmap({ result }: { result: AssessmentResult }) {
  return (
    <section className="border-b border-line bg-sand p-6 sm:p-10 lg:p-12" aria-labelledby="roadmap-heading">
      <p className="eyebrow">Your timeline</p>
      <h2 id="roadmap-heading" className="mt-4 font-display text-4xl tracking-[-0.04em] sm:text-5xl">A focused 90-day path.</h2>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">Finish the foundation work before moving to growth activation. Items can move as capacity and priorities change.</p>

      <ol className="relative mt-10 grid gap-0 lg:grid-cols-4">
        <div className="absolute left-[12.5%] right-[12.5%] top-5 hidden border-t border-brown/35 lg:block" aria-hidden="true" />
        {phaseOrder.map((phase, index) => {
          const phaseItems = result.timeline.filter((item) => item.phase === phase).slice(0, 3);
          const details = phaseDetails[phase];
          return (
            <li key={phase} className="relative border-l border-brown/30 pb-9 pl-8 last:pb-0 lg:border-l-0 lg:px-4 lg:pb-0 lg:pt-12">
              <span className="absolute -left-[0.56rem] top-0 grid h-[1.125rem] w-[1.125rem] place-items-center rounded-full bg-brown text-[0.55rem] font-bold text-paper lg:left-1/2 lg:top-0 lg:-translate-x-1/2" aria-hidden="true">{index + 1}</span>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-clay-dark">{details.days}</p>
              <h3 className="mt-2 font-display text-3xl tracking-[-0.035em]">{details.verb}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{details.description}</p>
              <ul className="mt-5 space-y-3">
                {phaseItems.length ? phaseItems.map((item) => {
                  const recommendation = getApprovedRecommendation(item.questionId, item.answer);
                  return <li key={item.questionId} className="flex gap-2 text-sm font-bold leading-6"><Check className="mt-1 h-4 w-4 shrink-0 text-clay-dark" /><span>{recommendation.title}</span></li>;
                }) : <li className="text-sm leading-6 text-muted">Review progress and protect capacity.</li>}
              </ul>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function MissingResults() {
  return <div className="container-shell py-24"><div className="mx-auto max-w-2xl border border-line bg-paper p-8 sm:p-12"><p className="eyebrow">Your growth plan</p><h1 className="mt-5 font-display text-5xl tracking-[-0.035em]">Complete the assessment to view your plan.</h1><p className="mt-5 text-base leading-7 text-muted">We’ll turn your answers into a simple graph and a focused 90-day timeline.</p><Link href="/assessment" className="button-primary mt-8">Take the assessment <ArrowRight /></Link></div></div>;
}

function readinessSummary(result: AssessmentResult) {
  return result.pillarScores.map((pillar) => `${PILLAR_NAMES[pillar.pillarId]}: ${Math.round(pillar.value)} out of 100`).join("; ");
}

function simplifyDetail(detail: string) {
  const firstSentence = detail.match(/^[^.!?]+[.!?]/)?.[0] ?? detail;
  return firstSentence.replace(/^Establish /, "Create ").replace(/^Identify /, "Choose ");
}

function Disclaimer() {
  return <aside className="mt-6 border border-ink/15 bg-paper p-6 text-xs leading-6 text-ink/60" aria-label="Assessment disclaimer"><h2 className="font-bold uppercase tracking-[0.12em] text-ink">About your results</h2><p className="mt-3">The Contractor Growth Readiness Assessment™ is an educational planning tool based on self-reported information. Its scores, recommendations, and timeline do not guarantee business outcomes. Results depend on human judgment, implementation quality, resources, market conditions, and appropriate professional advice.</p></aside>;
}

function getCta(result: AssessmentResult) {
  if (result.ctaRoute === "EDUCATIONAL") return { heading: "Start with the first three actions.", supportingCopy: "Use the timeline as a planning guide. Keep the work small, assign ownership, and review progress every 30 days.", primaryLabel: "Review the three actions", primaryHref: "#priorities" };
  if (result.ctaRoute === "EXECUTIVE_REVIEW") return { heading: "Turn this plan into an operating rhythm.", supportingCopy: "A human-led review can help confirm the sequence, owners, and realistic scope for your team.", primaryLabel: "Explore the review process", primaryHref: "/founding-partners#executive-review" };
  return { heading: "Choose the first action and assign an owner.", supportingCopy: "If you want help validating the sequence, Thryve HQ can review the plan with you.", primaryLabel: "Explore working with Thryve HQ", primaryHref: "/founding-partners" };
}
