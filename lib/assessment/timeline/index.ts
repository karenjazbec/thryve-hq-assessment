import type { DependencyFlag } from "@/lib/assessment/dependencies";
import type { AssessmentAnswer, QuestionId } from "@/lib/assessment/types";

export type TimelinePhase = "DAYS_1_30" | "DAYS_31_60" | "DAYS_61_90" | "DAYS_90_PLUS";
export type TimelineItem = { questionId: QuestionId; answer: AssessmentAnswer; phase: TimelinePhase };

export const TIMELINE_CAPACITY: Record<TimelinePhase, number> = { DAYS_1_30: 3, DAYS_31_60: 3, DAYS_61_90: 3, DAYS_90_PLUS: 2 };

const basePhase: Record<QuestionId, TimelinePhase> = {
  GL1: "DAYS_1_30", GL2: "DAYS_1_30", GL3: "DAYS_1_30", GL4: "DAYS_31_60", GL5: "DAYS_31_60", GL6: "DAYS_1_30",
  BM1: "DAYS_1_30", BM2: "DAYS_31_60", BM3: "DAYS_61_90", BM4: "DAYS_31_60", BM5: "DAYS_61_90", BM6: "DAYS_31_60",
  SG1: "DAYS_1_30", SG2: "DAYS_1_30", SG3: "DAYS_1_30", SG4: "DAYS_61_90", SG5: "DAYS_31_60", SG6: "DAYS_1_30",
  BD1: "DAYS_31_60", BD2: "DAYS_1_30", BD3: "DAYS_1_30", BD4: "DAYS_31_60", BD5: "DAYS_61_90", BD6: "DAYS_31_60",
};

const phaseOrder: TimelinePhase[] = ["DAYS_1_30", "DAYS_31_60", "DAYS_61_90", "DAYS_90_PLUS"];

function constrainedPhase(id: QuestionId, answer: AssessmentAnswer, flags: readonly DependencyFlag[]): TimelinePhase {
  if (typeof answer === "number" && answer >= 4) return "DAYS_90_PLUS";
  if (id === "BM3" && (flags.includes("POSITIONING_FOUNDATION") || flags.includes("LEAD_INFRASTRUCTURE_FIRST"))) return "DAYS_90_PLUS";
  if (id === "BM5" && flags.includes("POSITIONING_FOUNDATION")) return "DAYS_90_PLUS";
  if (id === "BD5" && (flags.includes("TARGET_MARKET_FOUNDATION") || flags.includes("PIPELINE_FOUNDATION"))) return "DAYS_90_PLUS";
  if (id === "SG4" && flags.includes("OWNER_DEPENDENCY_RISK")) return "DAYS_90_PLUS";
  return basePhase[id];
}

export function buildTimeline(
  ranked: readonly { questionId: QuestionId; answer: AssessmentAnswer }[],
  flags: readonly DependencyFlag[],
): TimelineItem[] {
  const counts: Record<TimelinePhase, number> = { DAYS_1_30: 0, DAYS_31_60: 0, DAYS_61_90: 0, DAYS_90_PLUS: 0 };
  const items: TimelineItem[] = [];
  for (const recommendation of ranked) {
    let phase = constrainedPhase(recommendation.questionId, recommendation.answer, flags);
    let phaseIndex = phaseOrder.indexOf(phase);
    while (counts[phase] >= TIMELINE_CAPACITY[phase] && phaseIndex < phaseOrder.length - 1) phase = phaseOrder[++phaseIndex];
    if (counts[phase] >= TIMELINE_CAPACITY[phase]) continue;
    counts[phase] += 1;
    items.push({ ...recommendation, phase });
  }
  return items;
}
