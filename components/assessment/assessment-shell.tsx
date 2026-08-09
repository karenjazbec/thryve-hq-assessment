"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "@/components/icons";
import { assessmentQuestions } from "@/data/assessment/questions";
import { ASSESSMENT_SESSION_KEY, emptyAssessmentSession, hasRequiredAssessmentContext, isValidAssessmentEmail, loadAssessmentSession, saveAssessmentSession } from "@/lib/assessment/session";
import { GROWTH_OBJECTIVES, PILLAR_NAMES, PRIMARY_TRADES, type AssessmentAnswer, type AssessmentContext, type AssessmentResponseValue, type AssessmentSession, type CompanyType, type GrowthObjective, type PillarId, type PrimaryTrade, type TeamSize } from "@/lib/assessment/types";

const responseOptions: { value: AssessmentResponseValue; label: string }[] = [
  { value: 1, label: "Not in place" },
  { value: 2, label: "Started, but inconsistent" },
  { value: 3, label: "Partially in place" },
  { value: 4, label: "Consistent and working" },
  { value: 5, label: "Strong, documented, and measured" },
];

const pillarStart: Record<PillarId, number> = { "growth-leadership": 0, "brand-marketing": 6, "systems-ai-governance": 12, "business-development": 18 };
const companyTypes: CompanyType[] = ["Residential", "Commercial", "Both"];
const teamSizes: TeamSize[] = ["1–5", "6–15", "16–30", "31–75", "76+"];

export function AssessmentShell() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [session, setSession] = useState<AssessmentSession>(emptyAssessmentSession);
  const [ready, setReady] = useState(false);
  const isContextStep = step === assessmentQuestions.length;
  const question = assessmentQuestions[Math.min(step, assessmentQuestions.length - 1)];
  const progress = ((step + 1) / (assessmentQuestions.length + 1)) * 100;
  const selected = session.responses[question.id];

  useEffect(() => {
    const hydrate = window.setTimeout(() => {
      const stored = loadAssessmentSession(window.localStorage);
      setSession(stored);
      const firstMissing = assessmentQuestions.findIndex((item) => stored.responses[item.id] === undefined);
      setStep(firstMissing === -1 ? assessmentQuestions.length : firstMissing);
      setReady(true);
    }, 0);
    return () => window.clearTimeout(hydrate);
  }, []);

  const persist = (next: AssessmentSession) => { setSession(next); saveAssessmentSession(window.localStorage, next); };
  const selectAnswer = (answer: AssessmentAnswer) => persist({ ...session, responses: { ...session.responses, [question.id]: answer } });
  const updateContext = (patch: Partial<AssessmentContext>) => persist({ ...session, context: { ...session.context, ...patch } });
  const toggleObjective = (objective: GrowthObjective) => {
    const current = session.context.growthObjectives;
    const next = current.includes(objective) ? current.filter((item) => item !== objective) : current.length < 2 ? [...current, objective] : current;
    updateContext({ growthObjectives: next });
  };
  const contextComplete = hasRequiredAssessmentContext(session.context);
  const continueAssessment = () => {
    if (!isContextStep) {
      if (selected === undefined) return;
      setStep((value) => value + 1);
      return;
    }
    if (!contextComplete) return;
    const completed = {
      ...session,
      context: {
        ...session.context,
        companyName: session.context.companyName?.trim() || undefined,
        licenseNumber: session.context.licenseNumber?.trim() || undefined,
        email: session.context.email?.trim() || undefined,
        phone: session.context.phone?.trim() || undefined,
        otherTrade: session.context.otherTrade?.trim() || undefined,
        biggestChallenge: session.context.biggestChallenge?.trim() || undefined,
      },
      completedAt: new Date().toISOString(),
    };
    persist(completed);
    router.push("/results");
  };

  if (!ready) return <div className="min-h-[32rem] animate-pulse border border-ink/10 bg-white" aria-label="Loading assessment" />;

  return (
    <div className="mx-auto max-w-6xl">
      <div className="border-y border-line bg-sand px-4 py-3 text-xs font-semibold leading-5 text-muted" role="note">
        Your current session is stored only in this browser. Assessment answers are not sent to Thryve HQ or any third party in V1.
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[17rem_1fr] lg:gap-10">
        <aside className="hidden lg:block" aria-label="Assessment pillars">
          <p className="eyebrow">Assessment sections</p>
          <ol className="mt-6 space-y-1">
            {(Object.keys(PILLAR_NAMES) as PillarId[]).map((pillarId, index) => {
              const start = pillarStart[pillarId];
              const isCurrent = !isContextStep && question.pillarId === pillarId;
              const isPast = step >= start + 6;
              return <li key={pillarId} className={`border-l px-4 py-3 text-sm ${isCurrent ? "border-clay-dark bg-paper font-bold text-brown-deep" : isPast ? "border-stone text-muted" : "border-line text-muted/60"}`} aria-current={isCurrent ? "step" : undefined}><span className="mr-2 font-sans text-[0.68rem] tracking-[0.16em]">0{index + 1}</span>{PILLAR_NAMES[pillarId]}</li>;
            })}
            <li className={`border-l px-4 py-3 text-sm ${isContextStep ? "border-clay-dark bg-paper font-bold text-brown-deep" : "border-line text-muted/60"}`} aria-current={isContextStep ? "step" : undefined}><span className="mr-2 font-sans text-[0.68rem] tracking-[0.16em]">05</span>Business context</li>
          </ol>
          <button type="button" onClick={() => { window.localStorage.removeItem(ASSESSMENT_SESSION_KEY); setSession(emptyAssessmentSession); setStep(0); }} className="mt-8 text-xs font-bold text-ink/45 underline underline-offset-4 hover:text-ink">Clear saved session</button>
        </aside>

        <section aria-labelledby="question-title">
          <div className="mb-4 flex items-end justify-between gap-4">
            <div><p className="eyebrow">{isContextStep ? "Business context" : PILLAR_NAMES[question.pillarId]}</p><p className="mt-2 text-xs text-ink/45">Step {step + 1} of {assessmentQuestions.length + 1}</p></div>
            <p className="text-xs font-bold tabular-nums text-forest">{Math.round(progress)}%</p>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-stone" role="progressbar" aria-label="Assessment progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}><div className="h-full rounded-full bg-clay-dark transition-[width] duration-300" style={{ width: `${progress}%` }} /></div>

          <div className="mt-5 border border-line bg-paper p-6 sm:p-10">
            {isContextStep ? (
              <ContextQuestions context={session.context} updateContext={updateContext} toggleObjective={toggleObjective} />
            ) : (
              <fieldset>
                <legend id="question-title" className="font-display text-3xl leading-tight tracking-[-0.035em] sm:text-4xl"><span className="mb-4 block font-sans text-xs font-bold uppercase tracking-[0.16em] text-copper">{question.id}</span>{question.prompt}</legend>
                <div className="mt-8 grid gap-3">
                  {responseOptions.map((option) => <label key={option.value} className={`flex cursor-pointer items-center gap-4 border p-4 transition hover:border-clay-dark sm:p-5 ${selected === option.value ? "border-clay-dark bg-ivory-soft" : "border-stone"}`}><input type="radio" name={question.id} value={option.value} checked={selected === option.value} onChange={() => selectAnswer(option.value)} className="h-5 w-5 shrink-0 accent-clay-dark" /><span className="text-base font-bold text-ink/80"><span className="mr-3 font-sans text-xs tracking-[0.12em] text-muted">{option.value}</span>{option.label}</span></label>)}
                  {question.allowsNotApplicable && <label className={`flex cursor-pointer items-center gap-4 border p-4 transition hover:border-clay-dark sm:p-5 ${selected === "NA" ? "border-clay-dark bg-ivory-soft" : "border-stone"}`}><input type="radio" name={question.id} value="NA" checked={selected === "NA"} onChange={() => selectAnswer("NA")} className="h-5 w-5 shrink-0 accent-clay-dark" /><span className="text-base font-bold text-ink/80"><span className="mr-3 font-sans text-xs tracking-[0.12em] text-muted">N/A</span>We do not currently use AI</span></label>}
                </div>
              </fieldset>
            )}

            <div className="mt-9 flex items-center justify-between border-t border-ink/10 pt-6">
              <button type="button" onClick={() => setStep((value) => Math.max(0, value - 1))} disabled={step === 0} className="button-secondary disabled:cursor-not-allowed disabled:opacity-35">Previous</button>
              <button type="button" onClick={continueAssessment} disabled={isContextStep ? !contextComplete : selected === undefined} className="button-primary disabled:cursor-not-allowed disabled:opacity-35">{isContextStep ? "View my results" : "Continue"} <ArrowRight /></button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function ContextQuestions({ context, updateContext, toggleObjective }: { context: AssessmentContext; updateContext: (patch: Partial<AssessmentContext>) => void; toggleObjective: (objective: GrowthObjective) => void }) {
  return (
    <div>
      <p className="eyebrow">Non-scored context</p><h1 id="question-title" className="mt-4 font-display text-4xl tracking-[-0.04em]">Tell us about the business.</h1><p className="mt-3 text-sm leading-6 text-ink/55">These answers add context and do not change pillar scores. Fields marked required must be completed to view the report.</p>
      <div className="mt-8 grid gap-7">
        <div className="grid gap-7 sm:grid-cols-2">
          <label htmlFor="company-name" className="text-sm font-bold">Company Name <span className="font-normal text-clay-dark">(required)</span><input id="company-name" required autoComplete="organization" value={context.companyName ?? ""} onChange={(event) => updateContext({ companyName: event.target.value })} onBlur={(event) => updateContext({ companyName: event.target.value.trim() || undefined })} maxLength={100} className="mt-3 block min-h-12 w-full border border-stone bg-paper px-4 text-base font-normal" /></label>
          <label htmlFor="license-number" className="text-sm font-bold">Contractor License Number <span className="font-normal text-clay-dark">(required)</span><input id="license-number" required spellCheck={false} value={context.licenseNumber ?? ""} onChange={(event) => updateContext({ licenseNumber: event.target.value })} onBlur={(event) => updateContext({ licenseNumber: event.target.value.trim() || undefined })} maxLength={60} className="mt-3 block min-h-12 w-full border border-stone bg-paper px-4 text-base font-normal" /></label>
          <label htmlFor="email" className="text-sm font-bold">Email Address <span className="font-normal text-clay-dark">(required)</span><input id="email" type="email" required autoComplete="email" aria-invalid={Boolean(context.email && !isValidAssessmentEmail(context.email))} aria-describedby={context.email && !isValidAssessmentEmail(context.email) ? "email-error" : undefined} value={context.email ?? ""} onChange={(event) => updateContext({ email: event.target.value })} onBlur={(event) => updateContext({ email: event.target.value.trim() || undefined })} maxLength={254} className="mt-3 block min-h-12 w-full border border-stone bg-paper px-4 text-base font-normal" />{context.email && !isValidAssessmentEmail(context.email) && <span id="email-error" className="mt-2 block text-xs font-normal text-clay-dark">Enter a valid email address.</span>}</label>
          <label htmlFor="phone" className="text-sm font-bold">Phone Number <span className="font-normal text-clay-dark">(required)</span><input id="phone" type="tel" required autoComplete="tel" value={context.phone ?? ""} onChange={(event) => updateContext({ phone: event.target.value })} onBlur={(event) => updateContext({ phone: event.target.value.trim() || undefined })} maxLength={30} className="mt-3 block min-h-12 w-full border border-stone bg-paper px-4 text-base font-normal" /></label>
        </div>
        <fieldset><legend className="text-sm font-bold">Primary Market Served</legend><div className="mt-3 flex flex-wrap gap-3">{companyTypes.map((value) => <label key={value} className={`cursor-pointer border px-4 py-3 text-sm font-semibold ${context.companyType === value ? "border-clay-dark bg-ivory-soft" : "border-stone"}`}><input className="sr-only" type="radio" name="companyType" checked={context.companyType === value} onChange={() => updateContext({ companyType: value })} />{value}</label>)}</div></fieldset>
        <div><label htmlFor="primary-trade" className="text-sm font-bold">Primary Trade</label><select id="primary-trade" value={context.primaryTrade ?? ""} onChange={(event) => updateContext({ primaryTrade: (event.target.value || undefined) as PrimaryTrade | undefined, otherTrade: event.target.value === "Other" ? context.otherTrade : undefined })} className="mt-3 block min-h-12 w-full border border-stone bg-paper px-4 text-base"><option value="">Select a trade</option>{PRIMARY_TRADES.map((trade) => <option key={trade} value={trade}>{trade}</option>)}</select>{context.primaryTrade === "Other" && <label className="mt-3 block text-xs font-bold text-muted">Other Trade <span className="font-normal">(optional)</span><input value={context.otherTrade ?? ""} onChange={(event) => updateContext({ otherTrade: event.target.value })} onBlur={(event) => updateContext({ otherTrade: event.target.value.trim() || undefined })} maxLength={80} className="mt-2 block min-h-12 w-full border border-stone bg-paper px-4 text-base font-normal" /></label>}</div>
        <fieldset><legend className="text-sm font-bold">Team size</legend><div className="mt-3 flex flex-wrap gap-3">{teamSizes.map((value) => <label key={value} className={`cursor-pointer border px-4 py-3 text-sm font-semibold ${context.teamSize === value ? "border-clay-dark bg-ivory-soft" : "border-stone"}`}><input className="sr-only" type="radio" name="teamSize" checked={context.teamSize === value} onChange={() => updateContext({ teamSize: value })} />{value}</label>)}</div></fieldset>
        <fieldset><legend className="text-sm font-bold">Primary growth objective <span className="font-normal text-muted">(select up to 2)</span></legend><div className="mt-3 grid gap-2 sm:grid-cols-2">{GROWTH_OBJECTIVES.map((objective) => <label key={objective} className={`flex cursor-pointer items-start gap-3 border p-3 text-xs font-semibold leading-5 ${context.growthObjectives.includes(objective) ? "border-clay-dark bg-ivory-soft" : "border-stone"}`}><input type="checkbox" checked={context.growthObjectives.includes(objective)} disabled={!context.growthObjectives.includes(objective) && context.growthObjectives.length >= 2} onChange={() => toggleObjective(objective)} className="mt-0.5 h-4 w-4 accent-clay-dark" />{objective}</label>)}</div></fieldset>
        <label htmlFor="biggest-challenge" className="text-sm font-bold">Biggest challenge right now <span className="font-normal text-muted">(optional)</span><textarea id="biggest-challenge" value={context.biggestChallenge ?? ""} onChange={(event) => updateContext({ biggestChallenge: event.target.value })} maxLength={500} rows={4} className="mt-3 block w-full resize-y border border-stone bg-paper p-4 text-base font-normal" /></label>
      </div>
    </div>
  );
}
