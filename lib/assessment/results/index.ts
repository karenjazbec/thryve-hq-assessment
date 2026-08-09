import { assessmentQuestions, questionsById } from "@/data/assessment/questions";
import { getApprovedRecommendation, getRecommendationState, type RecommendationCopy, type RecommendationState } from "@/data/assessment/recommendations";
import { evaluateDependencies, type DependencyFlag } from "@/lib/assessment/dependencies";
import { calculateOverallScore, calculatePillarScores, getPillarStatus, getQuestionStatus, getReadinessLevel, roundScore, type PillarStatus, type QuestionStatus, type ReadinessLevel } from "@/lib/assessment/scoring";
import { buildTimeline, type TimelineItem } from "@/lib/assessment/timeline";
import type { AssessmentAnswer, AssessmentContext, AssessmentResponses, AssessmentSession, GrowthObjective, PillarId, PillarScore, QuestionId } from "@/lib/assessment/types";

export type ResultRecommendation = {
  questionId: QuestionId;
  pillarId: PillarId;
  answer: AssessmentAnswer;
  questionStatus: QuestionStatus;
  state: RecommendationState;
  recommendation: RecommendationCopy;
  dependencyPriority: boolean;
};

export type CtaRoute = "EDUCATIONAL" | "GROWTH_CONVERSATION" | "EXECUTIVE_REVIEW";
export type AiReadinessStatus = "Not Yet Using AI" | "AI Curious" | "AI Ready" | "AI Enabled";
export type AiReadiness = { status: AiReadinessStatus; explanation: string };
export type GrowthCapacityStatus = "Constrained" | "Developing" | "Stronger" | "Expanded";
export type GrowthCapacityOutlook = { status: GrowthCapacityStatus; explanation: string };
export type StrategicObservation = { id: string; headline: string; explanation: string };

export type AssessmentResult = {
  overallScore: number;
  displayOverallScore: number;
  readinessLevel: ReadinessLevel;
  pillarScores: readonly PillarScore[];
  pillarStatuses: Record<PillarId, PillarStatus>;
  questionResults: ResultRecommendation[];
  priorities: ResultRecommendation[];
  strengths: ResultRecommendation[];
  opportunities: ResultRecommendation[];
  rankedImprovementRecommendations: ResultRecommendation[];
  dependencyFlags: DependencyFlag[];
  timeline: TimelineItem[];
  ctaRoute: CtaRoute;
  aiReadiness: AiReadiness | null;
  growthCapacity: GrowthCapacityOutlook | null;
  strategicObservation: StrategicObservation | null;
  context: AssessmentContext;
  generatedAt: string;
};

const pillarMultipliers: Record<PillarId, number> = { "growth-leadership": 1.3, "brand-marketing": 1.25, "systems-ai-governance": 1.25, "business-development": 1.2 };
const internalPriorityValue: Record<Exclude<AssessmentAnswer, "NA">, number> = { 1: 100, 2: 70, 3: 40, 4: 10, 5: 0 };
const objectiveQuestionMap: Record<GrowthObjective, readonly QuestionId[]> = {
  "Strengthen overall business infrastructure": ["GL2", "GL3", "GL4", "SG1", "SG2", "SG3", "SG5", "BD3"],
  "Improve marketing and visibility": ["BM1", "BM2", "BM3", "BM4", "BM5", "BM6"],
  "Improve CRM/follow-up": ["SG1", "SG2", "SG5", "BD3", "BD4"],
  "Improve systems and operations": ["SG1", "SG3", "SG4", "SG5", "GL4", "GL6"],
  "Implement AI responsibly": ["SG3", "SG4", "SG6"],
  "Grow commercial business": ["BD1", "BD2", "BD3", "BD4", "BD5"],
  "Build referral/partnership channels": ["BD2", "BD4", "BD5", "BD6"],
  "Reduce owner dependency": ["GL4", "GL6", "SG3", "SG5"],
  "Improve reporting/accountability": ["GL3", "GL4", "SG5", "BD3"],
};

export function getObjectiveBoost(questionId: QuestionId, objectives: readonly GrowthObjective[]): number {
  return Math.min(20, objectives.reduce((boost, objective) => boost + (objectiveQuestionMap[objective].includes(questionId) ? 10 : 0), 0));
}

function requireCompleteResponses(responses: AssessmentResponses): asserts responses is Record<QuestionId, AssessmentAnswer> {
  const missing = assessmentQuestions.filter((question) => responses[question.id] === undefined);
  if (missing.length) throw new Error(`Assessment is incomplete: ${missing.map((question) => question.id).join(", ")}`);
}

function makeRecommendation(questionId: QuestionId, answer: AssessmentAnswer, dependencyIds: ReadonlySet<QuestionId>): ResultRecommendation {
  return {
    questionId,
    pillarId: questionsById[questionId].pillarId,
    answer,
    questionStatus: getQuestionStatus(answer, questionId),
    state: getRecommendationState(answer),
    recommendation: getApprovedRecommendation(questionId, answer),
    dependencyPriority: dependencyIds.has(questionId),
  };
}

function rankImprovements(items: ResultRecommendation[], scores: ReadonlyMap<PillarId, number>, objectives: readonly GrowthObjective[]) {
  return [...items].sort((a, b) => {
    const aCritical = a.answer === 1 ? 1 : 0;
    const bCritical = b.answer === 1 ? 1 : 0;
    if (aCritical !== bCritical) return bCritical - aCritical;
    if (a.dependencyPriority !== b.dependencyPriority) return Number(b.dependencyPriority) - Number(a.dependencyPriority);
    const pillarDifference = (scores.get(a.pillarId) ?? 0) - (scores.get(b.pillarId) ?? 0);
    if (pillarDifference !== 0) return pillarDifference;
    const aInternal = a.answer === "NA" ? 0 : internalPriorityValue[a.answer] * pillarMultipliers[a.pillarId] + getObjectiveBoost(a.questionId, objectives);
    const bInternal = b.answer === "NA" ? 0 : internalPriorityValue[b.answer] * pillarMultipliers[b.pillarId] + getObjectiveBoost(b.questionId, objectives);
    if (aInternal !== bInternal) return bInternal - aInternal;
    return assessmentQuestions.findIndex((q) => q.id === a.questionId) - assessmentQuestions.findIndex((q) => q.id === b.questionId);
  });
}

export function routeCta(overallScore: number, context: AssessmentContext, flags: readonly DependencyFlag[], pillarScores: readonly PillarScore[] = []): CtaRoute {
  if (overallScore < 40) return "EDUCATIONAL";
  const largerTeam = context.teamSize === "16–30" || context.teamSize === "31–75" || context.teamSize === "76+";
  const executiveComplexity = largerTeam || context.companyType === "Commercial" || context.companyType === "Both" || flags.filter((flag) => flag !== "FUTURE_AI_READINESS").length >= 2 || flags.includes("OWNER_DEPENDENCY_RISK") || pillarScores.filter((score) => score.value < 60).length >= 2;
  if (overallScore >= 60 && executiveComplexity) return "EXECUTIVE_REVIEW";
  const majorFoundation = flags.some((flag) => ["LEADERSHIP_FOUNDATION", "LEAD_INFRASTRUCTURE_FIRST", "OWNER_DEPENDENCY_RISK"].includes(flag));
  if (overallScore < 60 && majorFoundation) return "EDUCATIONAL";
  return "GROWTH_CONVERSATION";
}

export function classifyAiReadiness(responses: Record<QuestionId, AssessmentAnswer>): AiReadiness | null {
  if (responses.SG6 === "NA") return { status: "Not Yet Using AI", explanation: "Your company does not currently use AI. You do not need AI to have a strong business. If AI is introduced later, establish purpose, ownership, approved use, privacy expectations, access controls, and human oversight before deployment." };
  const sg3 = responses.SG3 as number;
  const sg4 = responses.SG4 as number;
  const sg6 = responses.SG6 as number;
  if (sg3 <= 2 || sg4 <= 2 || sg6 <= 2) return { status: "AI Curious", explanation: "Your business is using or exploring AI, but process maturity, automation practices, or governance should be strengthened before broader adoption." };
  if (sg3 >= 4 && sg4 >= 4 && sg6 >= 4) return { status: "AI Enabled", explanation: "Your business appears to have stronger process, automation, and governance foundations for responsible AI use. The priority should be continued review, documentation, performance monitoring, and human oversight." };
  if (sg3 >= 3 && sg4 >= 3 && sg6 >= 3) return { status: "AI Ready", explanation: "Your current processes, automation practices, and AI governance suggest that selected AI-supported workflows may be appropriate when introduced with clear ownership and human review." };
  return null;
}

export function getGrowthCapacity(overallScore: number, pillarScores: readonly PillarScore[]): GrowthCapacityOutlook | null {
  const below40 = pillarScores.filter((score) => score.value < 40).length;
  if (overallScore < 40 || below40 >= 2) return { status: "Constrained", explanation: "Your current infrastructure may make additional growth harder to manage consistently. Strengthening foundational systems and leadership priorities should come before significant expansion." };
  if (overallScore < 60) return { status: "Developing", explanation: "Several important foundations are in place, but additional structure may be needed to support growth with greater consistency and visibility." };
  if (overallScore < 75 && below40 <= 1) return { status: "Stronger", explanation: "Your business appears to have a functional infrastructure base with targeted opportunities to strengthen capacity, consistency, and coordination." };
  if (overallScore >= 75 && below40 === 1) return { status: "Stronger", explanation: "Your business appears to have a functional infrastructure base with targeted opportunities to strengthen capacity, consistency, and coordination." };
  if (below40 === 0) return { status: "Expanded", explanation: "Your responses suggest that your business has stronger infrastructure across the major growth areas. Future focus may shift toward optimization, selective expansion, and continuous improvement." };
  return null;
}

export function selectStrategicObservation(overallScore: number, pillarScores: readonly PillarScore[], responses: Record<QuestionId, AssessmentAnswer>, flags: readonly DependencyFlag[]): StrategicObservation | null {
  const scores = new Map(pillarScores.map((score) => [score.pillarId, score.value]));
  const bm = scores.get("brand-marketing")!; const sg = scores.get("systems-ai-governance")!; const gl = scores.get("growth-leadership")!; const bd = scores.get("business-development")!;
  if (bm >= 70 && sg < 50) return { id: "MARKETING_AHEAD_OF_SYSTEMS", headline: "Your marketing may be ahead of your operating infrastructure.", explanation: "Your responses suggest that customer-facing growth foundations are developing faster than the systems used to capture, manage, follow up, and measure opportunities. Strengthening those systems may be more important than significantly increasing demand right now." };
  if (sg >= 70 && bm < 50) return { id: "SYSTEMS_AHEAD_OF_MARKET_VISIBILITY", headline: "Your operating infrastructure may be stronger than your market visibility.", explanation: "Your responses suggest that the business has meaningful systems in place, while positioning, visibility, or customer-facing growth may represent a larger opportunity." };
  if (gl < 40) return { id: "LEADERSHIP_FOUNDATION", headline: "Leadership infrastructure may be limiting growth.", explanation: "Your responses suggest that clearer direction, 90-day priorities, measurement, or accountability may need attention before additional growth initiatives are activated." };
  if (((responses.BD3 as number) <= 2 || (responses.BD4 as number) <= 2) && bd < 60) return { id: "PIPELINE_STRUCTURE", headline: "Business development activity may need stronger pipeline structure.", explanation: "Your responses suggest that opportunities, next steps, or follow-up may not yet be managed consistently enough to support broader relationship or outreach activity." };
  if (flags.includes("OWNER_DEPENDENCY_RISK")) return { id: "OWNER_DEPENDENCY", headline: "Owner dependency may be limiting organizational capacity.", explanation: "Your responses suggest that important processes or decisions may still depend heavily on owner involvement. Documenting, delegating, and assigning ownership may help strengthen business continuity and leadership capacity." };
  if (overallScore >= 85 && pillarScores.every((score) => score.value >= 70) && assessmentQuestions.every((question) => responses[question.id] !== 1)) return { id: "OPTIMIZATION_OPPORTUNITY", headline: "Your next opportunity may be optimization rather than foundational repair.", explanation: "Your responses suggest that the major areas of business infrastructure are well developed. The next step may be identifying where focused optimization, strategic expansion, or continuous improvement creates the most value." };
  return null;
}

export function buildAssessmentResult(session: AssessmentSession): AssessmentResult {
  const responses = session.responses;
  requireCompleteResponses(responses);
  const dependencies = evaluateDependencies(responses, session.context);
  const dependencyIds = new Set(dependencies.raisedQuestionIds);
  const pillarScores = calculatePillarScores(responses);
  const scoreMap = new Map(pillarScores.map((score) => [score.pillarId, score.value]));
  const all = assessmentQuestions.map((question) => makeRecommendation(question.id, responses[question.id], dependencyIds));
  const rankedImprovementRecommendations = rankImprovements(all.filter((item) => item.answer === "NA" || item.answer <= 3), scoreMap, session.context.growthObjectives);
  const strengths = [...all.filter((item) => typeof item.answer === "number" && item.answer >= 4)]
    .sort((a, b) => Number(b.answer) - Number(a.answer) || pillarMultipliers[b.pillarId] - pillarMultipliers[a.pillarId])
    .slice(0, 2);
  const overallScore = calculateOverallScore(pillarScores);
  const pillarStatuses = Object.fromEntries(pillarScores.map((score) => [score.pillarId, getPillarStatus(score.value)])) as Record<PillarId, PillarStatus>;
  return {
    overallScore,
    displayOverallScore: roundScore(overallScore),
    readinessLevel: getReadinessLevel(overallScore),
    pillarScores,
    pillarStatuses,
    questionResults: all,
    priorities: rankedImprovementRecommendations.filter((item) => item.answer !== "NA").slice(0, 3),
    strengths,
    opportunities: rankedImprovementRecommendations.filter((item) => item.answer === 3).slice(0, 3),
    rankedImprovementRecommendations,
    dependencyFlags: dependencies.flags,
    timeline: buildTimeline((rankedImprovementRecommendations.length ? rankedImprovementRecommendations : all.filter((item) => typeof item.answer === "number" && item.answer >= 4)).map((item) => ({ questionId: item.questionId, answer: item.answer })), dependencies.flags),
    ctaRoute: routeCta(overallScore, session.context, dependencies.flags, pillarScores),
    aiReadiness: classifyAiReadiness(responses),
    growthCapacity: getGrowthCapacity(overallScore, pillarScores),
    strategicObservation: selectStrategicObservation(overallScore, pillarScores, responses, dependencies.flags),
    context: session.context,
    generatedAt: session.completedAt ?? new Date().toISOString(),
  };
}

export function isAssessmentConfigured() { return true; }
