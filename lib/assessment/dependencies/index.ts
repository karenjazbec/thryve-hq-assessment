import type { AssessmentContext, AssessmentResponses, QuestionId } from "@/lib/assessment/types";

export type DependencyFlag =
  | "LEADERSHIP_FOUNDATION"
  | "POSITIONING_FOUNDATION"
  | "LEAD_INFRASTRUCTURE_FIRST"
  | "MEASUREMENT_FOUNDATION"
  | "OWNER_DEPENDENCY_RISK"
  | "AI_GOVERNANCE_PRIORITY"
  | "FUTURE_AI_READINESS"
  | "TARGET_MARKET_FOUNDATION"
  | "PIPELINE_FOUNDATION"
  | "REPUTATION_PRIORITY"
  | "CONVERSION_PRIORITY";

export type DependencyResult = { flags: DependencyFlag[]; raisedQuestionIds: QuestionId[] };

export function evaluateDependencies(responses: AssessmentResponses, context: AssessmentContext = { growthObjectives: [] }): DependencyResult {
  const flags = new Set<DependencyFlag>();
  const raised = new Set<QuestionId>();
  const low = (id: QuestionId) => typeof responses[id] === "number" && responses[id] <= 2;

  if (low("GL1") || low("GL2")) { flags.add("LEADERSHIP_FOUNDATION"); ["GL1", "GL2", "GL3", "GL4"].forEach((id) => raised.add(id as QuestionId)); }
  if (low("BM1")) { flags.add("POSITIONING_FOUNDATION"); raised.add("BM1"); }
  if (low("SG1") || low("SG2")) { flags.add("LEAD_INFRASTRUCTURE_FIRST"); ["SG1", "SG2", "SG5"].forEach((id) => raised.add(id as QuestionId)); }
  if (low("GL3") || low("BM6") || low("SG5")) { flags.add("MEASUREMENT_FOUNDATION"); ["GL3", "BM6", "SG5"].forEach((id) => raised.add(id as QuestionId)); }
  if (low("SG3") && low("GL6")) { flags.add("OWNER_DEPENDENCY_RISK"); raised.add("SG3"); raised.add("GL6"); }
  if (responses.SG6 === "NA") { flags.add("FUTURE_AI_READINESS"); }
  else if (low("SG6")) { flags.add("AI_GOVERNANCE_PRIORITY"); raised.add("SG6"); }
  if (low("BD2")) { flags.add("TARGET_MARKET_FOUNDATION"); raised.add("BD2"); }
  if (low("BD3") || low("BD4")) { flags.add("PIPELINE_FOUNDATION"); raised.add("BD3"); raised.add("BD4"); }
  if (low("BM4") && context.growthObjectives.includes("Improve marketing and visibility")) { flags.add("REPUTATION_PRIORITY"); raised.add("BM4"); }
  if (low("BM5") && typeof responses.BM3 === "number" && responses.BM3 >= 3) { flags.add("CONVERSION_PRIORITY"); raised.add("BM5"); }

  return { flags: [...flags], raisedQuestionIds: [...raised] };
}
