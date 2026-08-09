import { assessmentQuestions } from "@/data/assessment/questions";
import type { AssessmentAnswer, AssessmentResponseValue, AssessmentResponses, PillarId, PillarScore, QuestionId } from "@/lib/assessment/types";
import { PILLAR_IDS } from "@/lib/assessment/types";

export const PILLAR_WEIGHTS: Record<PillarId, number> = {
  "growth-leadership": 0.3,
  "brand-marketing": 0.25,
  "systems-ai-governance": 0.25,
  "business-development": 0.2,
};

export type ReadinessLevel = "Foundation Needed" | "Building" | "Growth Ready" | "Growth Enabled" | "Advanced";
export type PillarStatus = "Priority Pillar" | "Development Pillar" | "Functional Pillar" | "Strong Pillar";
export type QuestionStatus = "Critical Infrastructure Gap" | "Development Priority" | "Improvement Opportunity" | "Established" | "Strength" | "Future AI Readiness";

export function isNumericAnswer(value: AssessmentAnswer | undefined): value is AssessmentResponseValue {
  return typeof value === "number" && value >= 1 && value <= 5;
}

export function calculatePillarScore(responses: AssessmentResponses, pillarId: PillarId): number {
  const questions = assessmentQuestions.filter((question) => question.pillarId === pillarId);
  const answers = questions.map((question) => responses[question.id]);
  if (answers.some((answer) => answer === undefined)) throw new Error(`Incomplete responses for ${pillarId}`);
  if (answers.some((answer, index) => answer === "NA" && questions[index].id !== "SG6")) throw new Error("N/A is only valid for SG6");
  const numeric = answers.filter(isNumericAnswer);
  const minimum = numeric.length;
  const range = numeric.length * 4;
  if (numeric.length === 0) throw new Error(`No scored responses for ${pillarId}`);
  return ((numeric.reduce((sum, value) => sum + value, 0) - minimum) / range) * 100;
}

export function calculatePillarScores(responses: AssessmentResponses): PillarScore[] {
  return PILLAR_IDS.map((pillarId) => ({ pillarId, value: calculatePillarScore(responses, pillarId) }));
}

export function calculateOverallScore(pillarScores: readonly PillarScore[]): number {
  return pillarScores.reduce((sum, score) => sum + score.value * PILLAR_WEIGHTS[score.pillarId], 0);
}

export function getReadinessLevel(score: number): ReadinessLevel {
  if (score < 25) return "Foundation Needed";
  if (score < 50) return "Building";
  if (score < 70) return "Growth Ready";
  if (score < 85) return "Growth Enabled";
  return "Advanced";
}

export function getPillarStatus(score: number): PillarStatus {
  if (score < 40) return "Priority Pillar";
  if (score < 60) return "Development Pillar";
  if (score < 75) return "Functional Pillar";
  return "Strong Pillar";
}

export function getQuestionStatus(answer: AssessmentAnswer, questionId: QuestionId): QuestionStatus {
  if (answer === "NA") {
    if (questionId !== "SG6") throw new Error("N/A is only valid for SG6");
    return "Future AI Readiness";
  }
  return ({ 1: "Critical Infrastructure Gap", 2: "Development Priority", 3: "Improvement Opportunity", 4: "Established", 5: "Strength" } as const)[answer];
}

export function roundScore(score: number) { return Math.round(score); }

export const scoringStatus = { configured: true, version: 1 } as const;
