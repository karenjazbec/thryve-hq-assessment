import { QUESTION_IDS, type AssessmentAnswer, type AssessmentContext, type AssessmentSession, type QuestionId } from "@/lib/assessment/types";

const defaultContext: AssessmentContext = { companyType: "Residential", primaryTrade: "General Contractor", teamSize: "6–15", growthObjectives: [] };

export function fixtureProfile(defaultAnswer: AssessmentAnswer, overrides: Partial<Record<QuestionId, AssessmentAnswer>> = {}, context: Partial<AssessmentContext> = {}): AssessmentSession {
  const responses = Object.fromEntries(QUESTION_IDS.map((id) => [id, defaultAnswer])) as Record<QuestionId, AssessmentAnswer>;
  return { version: 1, responses: { ...responses, ...overrides }, context: { ...defaultContext, ...context }, completedAt: "2026-01-01T00:00:00.000Z" };
}

export const fixtureProfiles = {
  earlyStageResidential: fixtureProfile(3, { GL1: 1, GL2: 1, GL3: 2, GL4: 2, GL5: 2, GL6: 1, SG1: 1, SG2: 1, SG3: 1, SG4: 2, SG5: 1, SG6: 2 }),
  highMarketingLowSystems: fixtureProfile(3, { BM1: 4, BM2: 4, BM3: 4, BM4: 4, BM5: 4, BM6: 4, SG1: 2, SG2: 2, SG3: 2, SG4: 2, SG5: 2, SG6: 2 }),
  strongSystemsWeakMarketing: fixtureProfile(3, { BM1: 2, BM2: 2, BM3: 2, BM4: 2, BM5: 2, BM6: 2, SG1: 4, SG2: 4, SG3: 4, SG4: 4, SG5: 4, SG6: 4 }),
  advanced: fixtureProfile(5, {}, { companyType: "Commercial", teamSize: "31–75", companyName: "Mature Contractor" }),
  aiNotApplicable: fixtureProfile(3, { SG6: "NA" }),
  ownerDependent: fixtureProfile(3, { GL6: 2, SG3: 2 }),
  commercialGrowthReady: fixtureProfile(4, {}, { companyType: "Commercial", teamSize: "16–30" }),
  crmObjective: fixtureProfile(3, {}, { growthObjectives: ["Improve CRM/follow-up"] }),
};
