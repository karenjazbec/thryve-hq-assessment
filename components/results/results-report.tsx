"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { ScoreRing } from "@/components/results/score-ring";
import { PillarMark } from "@/components/ui/pillar-mark";
import { assessmentQuestions } from "@/data/assessment/questions";
import { getApprovedRecommendation } from "@/data/assessment/recommendations";
import { buildAssessmentResult, type AssessmentResult, type ResultRecommendation } from "@/lib/assessment/results";
import { ASSESSMENT_SESSION_KEY, hasRequiredAssessmentContext, loadAssessmentSession } from "@/lib/assessment/session";
import { PILLAR_IDS, PILLAR_NAMES, type PillarId } from "@/lib/assessment/types";
import { BOOKING_URL } from "@/lib/site-links";

const pillarNumbers: Record<PillarId, string> = { "growth-leadership": "01", "brand-marketing": "02", "systems-ai-governance": "03", "business-development": "04" };
const phaseLabels = { DAYS_1_30: "Days 1–30 — Stabilize", DAYS_31_60: "Days 31–60 — Build", DAYS_61_90: "Days 61–90 — Activate", DAYS_90_PLUS: "90+ Days — Optimize" } as const;
const comparisonRows = ["Lead follow-up", "Reporting", "SOP / knowledge access", "Customer communication", "Pipeline", "Marketing operations"];

export function ResultsReport() {
  const router = useRouter();
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const hydrate = window.setTimeout(() => {
      const session = loadAssessmentSession(window.localStorage);
      if (!session.completedAt || !hasRequiredAssessmentContext(session.context)) { setMissing(true); return; }
      try { setResult(buildAssessmentResult(session)); } catch { setMissing(true); }
    }, 0);
    return () => window.clearTimeout(hydrate);
  }, []);

  if (missing) return <MissingResults />;
  if (!result) return <div className="container-shell min-h-[36rem] py-16"><div className="h-96 animate-pulse border border-ink/10 bg-white" aria-label="Loading results" /></div>;

  const sortedPillars = [...result.pillarScores].sort((a, b) => a.value - b.value);
  const lowest = sortedPillars[0];
  const cta = getCta(result);
  const primaryTrade = result.context.primaryTrade === "Other" && result.context.otherTrade ? result.context.otherTrade : result.context.primaryTrade;

  return (
    <div className="container-shell pb-24">
      <div className="border-x border-b border-ink/15 bg-white">
        <header className="grid border-b border-ink/15 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="p-6 sm:p-10 lg:p-14">
            <p className="eyebrow">01 — Your Current State</p>
            <h1 className="mt-8 max-w-3xl font-display text-5xl leading-[0.95] tracking-[-0.05em] sm:text-7xl">Your growth infrastructure, clearly mapped.</h1>
            <p className="mt-6 max-w-xl text-sm leading-7 text-ink/60">An educational current-state report based only on the responses provided in this browser.</p>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-ink/10 pt-5 text-xs text-ink/55">
              {result.context.companyName && <p><strong className="text-ink">Prepared for:</strong> {result.context.companyName}</p>}<p><strong className="text-ink">License Number:</strong> {result.context.licenseNumber || "Not provided"}</p><p><strong className="text-ink">Email:</strong> {result.context.email || "Not provided"}</p><p><strong className="text-ink">Phone:</strong> {result.context.phone || "Not provided"}</p><p><strong className="text-ink">Primary Market Served:</strong> {result.context.companyType || "Not provided"}</p><p><strong className="text-ink">Primary Trade:</strong> {primaryTrade || "Not provided"}</p><p><strong className="text-ink">Team Size:</strong> {result.context.teamSize || "Not provided"}</p>
            </div>
          </div>
          <div className="flex flex-col items-center justify-center border-t border-line bg-sand p-10 lg:border-l lg:border-t-0"><ScoreRing size="small" value={result.displayOverallScore} label="Overall Growth Readiness Score" /><p className="mt-5 text-xs font-bold uppercase tracking-[0.12em] text-clay-dark">{result.readinessLevel}</p></div>
        </header>

        <section className="grid border-b border-ink/15 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="border-b border-ink/15 p-6 sm:p-10 lg:border-b-0 lg:border-r lg:p-12"><p className="eyebrow">Executive interpretation</p><h2 className="mt-5 font-display text-4xl tracking-[-0.04em]">A current-state planning view.</h2></div>
          <div className="p-6 sm:p-10 lg:p-12"><p className="text-base leading-8 text-ink/65">Your overall Growth Readiness Score is <strong className="text-ink">{result.displayOverallScore}</strong>, classified as <strong className="text-ink">{result.readinessLevel}</strong>. {PILLAR_NAMES[lowest.pillarId]} is the lowest current-state pillar at {Math.round(lowest.value)}, classified as {result.pillarStatuses[lowest.pillarId]}. The approved model identified {result.dependencyFlags.filter((flag) => flag !== "FUTURE_AI_READINESS").length} active sequencing {result.dependencyFlags.filter((flag) => flag !== "FUTURE_AI_READINESS").length === 1 ? "dependency" : "dependencies"}. These results support planning and require human judgment; they do not predict business outcomes.</p></div>
        </section>

        <section className="border-b border-ink/15 p-6 sm:p-10 lg:p-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="eyebrow">02 — The Four Infrastructures</p><h2 className="mt-4 font-display text-5xl tracking-[-0.035em]">Your connected infrastructure profile.</h2></div><p className="text-xs font-bold uppercase tracking-[0.12em] text-clay-dark">Current responses / 100</p></div>
          <div className="mt-8 grid border-l border-t border-ink/15 sm:grid-cols-2 xl:grid-cols-4">{result.pillarScores.map((pillar) => <article key={pillar.pillarId} className="border-b border-r border-ink/15 p-6"><div className="flex items-center justify-between"><PillarMark number={pillarNumbers[pillar.pillarId]} compact /><span className="font-display text-4xl">{Math.round(pillar.value)}</span></div><h3 className="mt-8 min-h-12 text-sm font-bold leading-6">{PILLAR_NAMES[pillar.pillarId]}</h3><div className="mt-4 h-1 bg-ink/10"><div className="h-full bg-forest" style={{ width: `${pillar.value}%` }} /></div><p className="mt-3 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-ink/45">{result.pillarStatuses[pillar.pillarId]}</p></article>)}</div>
        </section>

        <TargetConditions result={result} />
        <ConstraintMap result={result} />
        {result.strategicObservation && <StrategicObservationSection result={result} />}

        {PILLAR_IDS.map((pillarId) => <PillarDeepDive key={pillarId} pillarId={pillarId} result={result} />)}

        <AiEducation result={result} />

        <section id="priorities" className="border-b border-ink/15 bg-forest p-6 text-white sm:p-10 lg:p-12">
          <p className="eyebrow !text-clay">06 — Your Priorities</p><h2 className="mt-4 font-display text-5xl tracking-[-0.035em]">Top 3 priorities</h2>
          <div className="mt-8 grid border-l border-t border-white/15 md:grid-cols-3">{result.priorities.map((item, index) => <article key={item.questionId} className="border-b border-r border-white/15 p-6 lg:p-8"><p className="font-display text-5xl text-copper">0{index + 1}</p><p className="mt-8 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-white/45">{item.questionId} · {item.questionStatus}</p><h3 className="mt-3 text-base font-bold">{item.recommendation.title}</h3><p className="mt-3 text-sm leading-7 text-white/60">{item.recommendation.detail}</p></article>)}</div>
        </section>

        <section className="border-b border-ink/15 p-6 sm:p-10 lg:p-12"><p className="eyebrow">Infrastructure path</p><h2 className="mt-4 max-w-3xl font-display text-4xl tracking-[-0.04em]">Current State → Recommended Infrastructure → Potential Business Effect</h2><div className="mt-8 grid border border-ink/15 lg:grid-cols-3"><div className="border-b border-ink/15 p-6 lg:border-b-0 lg:border-r lg:p-8"><p className="eyebrow">Current state</p><p className="mt-10 font-display text-2xl">{lowest.value < 40 ? "Priority infrastructure gaps are present." : `${PILLAR_NAMES[lowest.pillarId]} is the lowest current-state pillar.`}</p></div><div className="border-b border-ink/15 p-6 lg:border-b-0 lg:border-r lg:p-8"><p className="eyebrow">Recommended infrastructure</p><p className="mt-10 font-display text-2xl">{result.priorities[0]?.recommendation.title ?? result.questionResults[0].recommendation.title}</p></div><div className="p-6 lg:p-8"><p className="eyebrow">Potential business effect</p><p className="mt-10 font-display text-2xl">Potentially stronger business capacity when implementation is appropriate and consistent—not a guaranteed outcome.</p></div></div></section>

        <Roadmap result={result} />

        <section className="grid border-b border-line lg:grid-cols-[0.8fr_1.2fr]"><div className="bg-sand p-6 fine-grid sm:p-10 lg:p-12"><p className="eyebrow">08 — Growth Capacity Outlook</p><p className="mt-8 font-display text-5xl tracking-[-0.035em]">{result.growthCapacity?.status ?? "Pending approved classification"}</p><p className="mt-3 text-xs font-bold uppercase tracking-[0.12em] text-clay-dark">Current infrastructure conditions</p></div><div className="p-6 sm:p-10 lg:p-12"><h2 className="font-display text-3xl tracking-[-0.035em]">A current-state outlook, not a forecast.</h2><p className="mt-5 text-base leading-7 text-muted">{result.growthCapacity?.explanation ?? "The supplied rules do not classify this combination of overall and pillar scores."}</p><p className="mt-4 text-xs leading-6 text-muted">This outlook reflects current infrastructure conditions based on self-reported responses. It is not a forecast of future business performance.</p></div></section>

        <section className="border-b border-line p-6 sm:p-10 lg:p-12"><p className="eyebrow">09 — What Success Depends On</p><h2 className="mt-4 font-display text-4xl tracking-[-0.035em]">Implementation remains human-led.</h2><p className="mt-6 max-w-4xl text-base leading-7 text-muted">Actual results vary based on leadership decisions, implementation quality, consistency, employee participation, available resources, market conditions, competition, customer demand, economic conditions, technology adoption, data quality, regulatory requirements, and the time and effort invested by the business.</p></section>

        <section className="p-6 sm:p-10 lg:p-12"><div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end"><div><p className="eyebrow">10 — Your Next Step</p><h2 className="mt-4 max-w-3xl font-display text-4xl tracking-[-0.035em] sm:text-5xl">{cta.heading}</h2><p className="mt-5 max-w-2xl text-base leading-7 text-muted">{cta.supportingCopy}</p><p className="mt-3 max-w-2xl text-xs leading-6 text-muted">Karen Becerra remains the final strategic decision-maker. Booking a review does not automatically qualify, approve, or accept a client.</p></div><div className="flex flex-col gap-3"><Link href={cta.primaryHref} className="button-secondary">{cta.primaryLabel} <ArrowRight /></Link>{cta.secondaryLabel && <Link href={cta.secondaryHref!} className="button-secondary">{cta.secondaryLabel} <ArrowRight /></Link>}<a href={BOOKING_URL} target="_blank" rel="noreferrer" className="button-primary">Book an Executive Business Review <ArrowUpRight /></a><Link href="/founding-partners#pathway" className="button-secondary">Explore Founding Partnership <ArrowRight /></Link></div></div></section>
      </div>

      <Disclaimer />
      <button type="button" onClick={() => { window.localStorage.removeItem(ASSESSMENT_SESSION_KEY); router.push("/assessment"); }} className="mt-6 text-xs font-bold text-ink/50 underline underline-offset-4">Start a new assessment</button>
    </div>
  );
}

function MissingResults() { return <div className="container-shell py-24"><div className="mx-auto max-w-2xl border border-line bg-paper p-8 sm:p-12"><p className="eyebrow">01 — Your Current State</p><h1 className="mt-5 font-display text-5xl tracking-[-0.035em]">Complete the assessment to view results.</h1><p className="mt-5 text-base leading-7 text-muted">Results are calculated locally from a complete V1 assessment session.</p><Link href="/assessment" className="button-primary mt-8">Take the assessment <ArrowRight /></Link></div></div>; }

function TargetConditions({ result }: { result: AssessmentResult }) {
  return <section className="border-b border-line p-6 sm:p-10 lg:p-12"><p className="eyebrow">Recommended Target Condition</p><h2 className="mt-4 font-display text-4xl tracking-[-0.035em]">Infrastructure targets, not score projections.</h2><div className="mt-8 grid border-l border-t border-line md:grid-cols-2">{result.pillarScores.map((pillar) => { const target = result.rankedImprovementRecommendations.find((item) => item.pillarId === pillar.pillarId) ?? result.questionResults.find((item) => item.pillarId === pillar.pillarId)!; return <article key={pillar.pillarId} className="border-b border-r border-line p-6"><div className="flex items-center justify-between"><h3 className="font-bold">{PILLAR_NAMES[pillar.pillarId]}</h3><p className="font-display text-3xl">{Math.round(pillar.value)}</p></div><div className="mt-4 h-1 bg-stone"><div className="h-full bg-brown" style={{ width: `${pillar.value}%` }} /></div><p className="mt-6 text-[0.72rem] font-bold uppercase tracking-[0.18em] text-clay-dark">Recommended target condition</p><p className="mt-2 text-base leading-7 text-muted">{target.recommendation.title}</p></article>; })}</div></section>;
}

function ConstraintMap({ result }: { result: AssessmentResult }) {
  return <>
    <section className="border-b border-line p-6 sm:p-10 lg:p-12"><p className="eyebrow">03 — What Is Supporting Growth</p><h2 className="mt-4 font-display text-4xl tracking-[-0.035em]">Established strengths</h2><ResultList items={result.strengths} empty="No strength met the approved selection rule." /></section>
    <section className="border-b border-line bg-ivory-soft p-6 sm:p-10 lg:p-12"><p className="eyebrow">04 — What May Be Creating Friction</p><div className="mt-7 grid border-l border-t border-line md:grid-cols-2"><article className="border-b border-r border-line p-6 lg:p-8"><h2 className="font-display text-3xl tracking-[-0.035em]">Constraints</h2><ResultItems items={result.priorities} empty="No constraint met the approved selection rule." /></article><article className="border-b border-r border-line p-6 lg:p-8"><h2 className="font-display text-3xl tracking-[-0.035em]">Opportunities</h2><ResultItems items={result.opportunities} empty="No opportunity met the approved selection rule." /></article></div></section>
  </>;
}

function ResultList({ items, empty }: { items: ResultRecommendation[]; empty: string }) { return <div className="mt-7 grid border-l border-t border-line md:grid-cols-2">{items.length ? items.map((item) => <article key={item.questionId} className="border-b border-r border-line p-6"><p className="text-xs font-bold tracking-[0.12em] text-clay-dark">{item.questionId}</p><p className="mt-2 text-base leading-7 text-muted">{item.recommendation.title}</p></article>) : <p className="border-b border-r border-line p-6 text-base text-muted">{empty}</p>}</div>; }
function ResultItems({ items, empty }: { items: ResultRecommendation[]; empty: string }) { return <ul className="mt-6 space-y-5">{items.length ? items.map((item) => <li key={item.questionId}><p className="text-xs font-bold tracking-[0.12em] text-clay-dark">{item.questionId}</p><p className="mt-1 text-base leading-7 text-muted">{item.recommendation.title}</p></li>) : <li className="text-base leading-7 text-muted">{empty}</li>}</ul>; }

function StrategicObservationSection({ result }: { result: AssessmentResult }) {
  const observation = result.strategicObservation!;
  return <section className="grid border-b border-line lg:grid-cols-[0.7fr_1.3fr]"><div className="bg-sand p-6 fine-grid sm:p-10 lg:p-12"><p className="eyebrow">Strategic Observation</p><p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-clay-dark">One deterministic observation selected</p></div><div className="p-6 sm:p-10 lg:p-12"><h2 className="font-display text-4xl tracking-[-0.035em]">{observation.headline}</h2><p className="mt-5 text-base leading-7 text-muted">{observation.explanation}</p></div></section>;
}

function PillarDeepDive({ pillarId, result }: { pillarId: PillarId; result: AssessmentResult }) {
  const score = result.pillarScores.find((item) => item.pillarId === pillarId)!;
  const items = assessmentQuestions.filter((question) => question.pillarId === pillarId);
  const answers = new Map(result.questionResults.map((item) => [item.questionId, item]));
  return <section className="border-b border-line p-6 sm:p-10 lg:p-12"><div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="eyebrow">Pillar deep dive</p><h2 className="mt-4 font-display text-4xl tracking-[-0.035em]">{PILLAR_NAMES[pillarId]}</h2></div><div className="sm:text-right"><p className="font-display text-5xl">{Math.round(score.value)}</p><p className="text-xs font-bold uppercase tracking-[0.1em] text-clay-dark">{result.pillarStatuses[pillarId]}</p></div></div><div className="mt-8 divide-y divide-line border-y border-line">{items.map((question) => { const item = answers.get(question.id); return <article key={question.id} className="grid gap-4 py-6 lg:grid-cols-[4rem_1fr_1fr]"><p className="text-xs font-bold tracking-[0.12em] text-clay-dark">{question.id}</p><div><p className="text-base font-bold leading-7">{question.prompt}</p><p className="mt-2 text-xs text-muted">{item?.questionStatus}</p></div><div><p className="text-base font-bold">{item?.recommendation.title}</p><p className="mt-2 text-base leading-7 text-muted">{item?.recommendation.detail}</p></div></article>; })}</div></section>;
}

function AiEducation({ result }: { result: AssessmentResult }) {
  return <section className="border-b border-line p-6 sm:p-10 lg:p-12"><div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="eyebrow">05 — Traditional to Systemized to AI-Supported</p><h2 className="mt-4 font-display text-4xl tracking-[-0.035em]">AI is selective support, not the strategy.</h2></div><div className="max-w-sm"><p className="text-base font-bold text-brown-deep">{result.aiReadiness?.status ?? "Pending approved classification"}</p><p className="mt-2 text-xs leading-5 text-muted">{result.aiReadiness?.explanation ?? "The supplied rules do not classify this combination of SG3, SG4, and SG6 responses."}</p></div></div><div className="mt-8 overflow-x-auto"><table className="w-full min-w-[760px] border-collapse text-left"><thead><tr>{["Example category", "Traditional", "Systemized", "AI-Supported"].map((heading) => <th key={heading} className="border border-line bg-sand p-4 text-xs uppercase tracking-[0.1em]">{heading}</th>)}</tr></thead><tbody>{comparisonRows.map((row) => <tr key={row}><th className="border border-line p-4 text-sm">{row}</th><td className="border border-line p-4 text-sm text-muted">Handled manually</td><td className="border border-line p-4 text-sm text-muted">Defined process, ownership, and documentation</td><td className="border border-line p-4 text-sm text-muted">Approved AI support with access controls and human review</td></tr>)}</tbody></table></div><p className="mt-5 text-xs leading-6 text-muted">AI is optional. It should support defined processes, not replace professional judgment or human oversight. Governance should precede broader AI adoption.</p></section>;
}

function Roadmap({ result }: { result: AssessmentResult }) {
  return <section className="border-b border-line bg-sand p-6 sm:p-10 lg:p-12"><p className="eyebrow">07 — Your 30 / 60 / 90 Roadmap</p><h2 className="mt-4 font-display text-4xl tracking-[-0.035em]">Assess what exists. Install the foundation. Activate growth.</h2><p className="mt-4 max-w-2xl text-base leading-7 text-muted">Milestones are recommended planning guidance, not forecasts of score or business improvement.</p><div className="mt-8 grid border-l border-t border-line lg:grid-cols-4">{Object.entries(phaseLabels).map(([phase, label]) => { const items = result.timeline.filter((item) => item.phase === phase); return <article key={phase} className="border-b border-r border-line bg-ivory p-5"><h3 className="text-xs font-bold uppercase tracking-[0.1em] text-clay-dark">{label}</h3><ul className="mt-6 space-y-5">{items.length ? items.map((item) => { const rec = getApprovedRecommendation(item.questionId, item.answer); return <li key={item.questionId}><p className="text-xs font-bold text-muted">{item.questionId}</p><p className="mt-1 text-sm font-semibold leading-6">{rec.title}</p></li>; }) : <li className="text-sm leading-6 text-muted">No milestone selected for this phase.</li>}</ul></article>; })}</div></section>;
}

function Disclaimer() { return <aside className="mt-6 border border-ink/15 bg-mist p-6 text-xs leading-6 text-ink/60" aria-label="Assessment disclaimer"><h2 className="font-bold uppercase tracking-[0.12em] text-ink">About your results</h2><p className="mt-3">The Contractor Growth Readiness Assessment™ is an educational business-planning tool based on the information you provide. Scores, recommendations, timelines, target states, and growth-capacity observations are intended to help identify potential areas for improvement and planning.</p><p className="mt-3">They do not guarantee revenue, sales, leads, profitability, search rankings, ROI, productivity improvements, or other business outcomes.</p><p className="mt-3">Actual results vary based on factors including leadership decisions, implementation quality, consistency, employee participation, available resources, market conditions, competition, customer demand, economic conditions, technology adoption, data quality, regulatory requirements, and the time and effort invested by the business.</p><p className="mt-3">AI and automation recommendations require appropriate human oversight, privacy, security, access controls, governance, and professional judgment. The assessment does not replace legal, accounting, tax, financial, engineering, safety, regulatory, or other qualified professional advice.</p></aside>; }

function getCta(result: AssessmentResult) {
  if (result.ctaRoute === "EDUCATIONAL") return { heading: "Start with the recommended priorities.", supportingCopy: "Use the approved priority sequence as an educational planning guide before considering broader growth activation.", primaryLabel: "Review My Recommended Priorities", primaryHref: "#priorities", secondaryLabel: "Learn How Thryve HQ Works", secondaryHref: "/#infrastructure" };
  if (result.ctaRoute === "EXECUTIVE_REVIEW") return { heading: "Request a human-led strategic review.", supportingCopy: "Your results suggest that a deeper business review may be appropriate. An Executive Business Review with Karen Becerra can help determine whether Thryve HQ is the right strategic partner for your next stage.", primaryLabel: "Request an Executive Business Review", primaryHref: "/founding-partners#executive-review", secondaryLabel: undefined, secondaryHref: undefined };
  return { heading: "Explore the appropriate next conversation.", supportingCopy: "If you'd like help evaluating these priorities more deeply, Thryve HQ can help you determine what your business needs next.", primaryLabel: "Explore Working With Thryve HQ", primaryHref: "/founding-partners", secondaryLabel: undefined, secondaryHref: undefined };
}
