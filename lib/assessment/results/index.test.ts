import { describe, expect, it } from "vitest";
import { getRecommendationState } from "@/data/assessment/recommendations";
import { fixtureProfile, fixtureProfiles } from "@/lib/assessment/fixtures";
import { buildAssessmentResult, classifyAiReadiness, getGrowthCapacity, getObjectiveBoost, isAssessmentConfigured, routeCta } from "@/lib/assessment/results";

describe("recommendation mapping", () => {
  it.each([[1, "LOW"], [2, "LOW"], [3, "DEVELOPING"], [4, "STRONG"], [5, "STRONG"], ["NA", "NA"]] as const)("maps %s to %s", (answer, state) => expect(getRecommendationState(answer)).toBe(state));
});

describe("priority selection and scenarios", () => {
  it("uses critical gaps, dependencies, and pillar order deterministically", () => {
    const result = buildAssessmentResult(fixtureProfile(3, { GL1: 1, SG1: 1 }));
    expect(result.priorities.map((item) => item.questionId).slice(0, 2)).toEqual(["GL1", "SG1"]);
    expect(result.priorities).toHaveLength(3);
  });

  it("handles high marketing with low systems", () => {
    const result = buildAssessmentResult(fixtureProfiles.highMarketingLowSystems);
    expect(result.pillarScores.find((score) => score.pillarId === "systems-ai-governance")?.value).toBe(25);
    expect(result.dependencyFlags).toContain("LEAD_INFRASTRUCTURE_FIRST");
    expect(result.strategicObservation?.id).toBe("MARKETING_AHEAD_OF_SYSTEMS");
    expect(result.ctaRoute).toBe("EDUCATIONAL");
  });

  it("handles strong systems with weak marketing", () => {
    const result = buildAssessmentResult(fixtureProfiles.strongSystemsWeakMarketing);
    expect(result.pillarScores.find((score) => score.pillarId === "brand-marketing")?.value).toBe(25);
    expect(result.dependencyFlags).toContain("POSITIONING_FOUNDATION");
    expect(result.strategicObservation?.id).toBe("SYSTEMS_AHEAD_OF_MARKET_VISIBILITY");
    expect(result.priorities[0].pillarId).toBe("brand-marketing");
  });

  it("handles an advanced overall profile", () => {
    const result = buildAssessmentResult(fixtureProfiles.advanced);
    expect(result.displayOverallScore).toBe(100);
    expect(result.readinessLevel).toBe("Advanced");
    expect(result.growthCapacity?.status).toBe("Expanded");
    expect(result.strategicObservation?.id).toBe("OPTIMIZATION_OPPORTUNITY");
    expect(result.timeline.every((item) => item.phase === "DAYS_90_PLUS")).toBe(true);
    expect(result.ctaRoute).toBe("EXECUTIVE_REVIEW");
  });

  it("handles AI N/A without lowering the Systems score", () => {
    const result = buildAssessmentResult(fixtureProfiles.aiNotApplicable);
    expect(result.pillarScores.find((score) => score.pillarId === "systems-ai-governance")?.value).toBe(50);
    expect(result.aiReadiness?.status).toBe("Not Yet Using AI");
    expect(result.dependencyFlags).toContain("FUTURE_AI_READINESS");
  });

  it("handles an early-stage residential profile", () => {
    const result = buildAssessmentResult(fixtureProfiles.earlyStageResidential);
    expect(["Foundation Needed", "Building"]).toContain(result.readinessLevel);
    expect(result.growthCapacity?.status).toBe("Constrained");
    expect(result.ctaRoute).not.toBe("EXECUTIVE_REVIEW");
    expect(result.priorities[0].dependencyPriority).toBe(true);
  });

  it("handles owner dependency before automation", () => {
    const result = buildAssessmentResult(fixtureProfiles.ownerDependent);
    expect(result.dependencyFlags).toContain("OWNER_DEPENDENCY_RISK");
    expect(result.strategicObservation?.id).toBe("OWNER_DEPENDENCY");
    expect(result.timeline.find((item) => item.questionId === "SG4")?.phase).not.toBe("DAYS_1_30");
  });

  it("applies CRM objective boosts without changing scores", () => {
    const withObjective = buildAssessmentResult(fixtureProfiles.crmObjective);
    const withoutObjective = buildAssessmentResult(fixtureProfile(3));
    expect(getObjectiveBoost("SG1", ["Improve CRM/follow-up"])).toBe(10);
    expect(getObjectiveBoost("BD4", ["Improve CRM/follow-up", "Build referral/partnership channels"])).toBe(20);
    expect(getObjectiveBoost("GL1", ["Improve CRM/follow-up"])).toBe(0);
    expect(withObjective.overallScore).toBe(withoutObjective.overallScore);
    expect(withObjective.pillarScores).toEqual(withoutObjective.pillarScores);
  });
});

describe("AI Growth Readiness", () => {
  it("classifies all four approved states", () => {
    expect(classifyAiReadiness(fixtureProfile(3, { SG6: "NA" }).responses as never)?.status).toBe("Not Yet Using AI");
    expect(classifyAiReadiness(fixtureProfile(3, { SG3: 2, SG6: 3 }).responses as never)?.status).toBe("AI Curious");
    expect(classifyAiReadiness(fixtureProfile(3, { SG3: 3, SG4: 3, SG6: 3 }).responses as never)?.status).toBe("AI Ready");
    expect(classifyAiReadiness(fixtureProfile(4).responses as never)?.status).toBe("AI Enabled");
  });

  it("classifies weak automation as AI Curious even when process and governance are strong", () => {
    expect(classifyAiReadiness(fixtureProfile(4, { SG3: 4, SG4: 2, SG6: 4 }).responses as never)?.status).toBe("AI Curious");
  });
});

describe("Growth Capacity Outlook", () => {
  const scores = (values: number[]) => (["growth-leadership", "brand-marketing", "systems-ai-governance", "business-development"] as const).map((pillarId, index) => ({ pillarId, value: values[index] }));
  it("classifies approved capacity states", () => {
    expect(getGrowthCapacity(39, scores([50, 50, 50, 50]))?.status).toBe("Constrained");
    expect(getGrowthCapacity(50, scores([50, 50, 50, 50]))?.status).toBe("Developing");
    expect(getGrowthCapacity(65, scores([65, 65, 65, 65]))?.status).toBe("Stronger");
    expect(getGrowthCapacity(75, scores([90, 90, 90, 35]))?.status).toBe("Stronger");
    expect(getGrowthCapacity(75, scores([75, 75, 75, 75]))?.status).toBe("Expanded");
  });
});

describe("CTA routing", () => {
  it("routes a residential score below 40 to education", () => expect(routeCta(39, { companyType: "Residential", growthObjectives: [] }, [])).toBe("EDUCATIONAL"));
  it("routes a mid-range score to a growth conversation", () => expect(routeCta(55, { growthObjectives: [] }, [])).toBe("GROWTH_CONVERSATION"));
  it("routes eligible commercial complexity to review", () => expect(routeCta(60, { companyType: "Commercial", growthObjectives: [] }, [])).toBe("EXECUTIVE_REVIEW"));
  it("routes eligible larger-team complexity to review", () => expect(routeCta(60, { teamSize: "16–30", growthObjectives: [] }, [])).toBe("EXECUTIVE_REVIEW"));
  it("routes commercial owner dependency to Executive Review before education", () => expect(routeCta(65, { companyType: "Commercial", growthObjectives: [] }, ["OWNER_DEPENDENCY_RISK"])).toBe("EXECUTIVE_REVIEW"));
  it("routes a 45 score with a foundational dependency to education", () => expect(routeCta(45, { companyType: "Residential", growthObjectives: [] }, ["LEAD_INFRASTRUCTURE_FIRST"])).toBe("EDUCATIONAL"));
  it("routes a 65 score without complexity to a growth conversation", () => expect(routeCta(65, { companyType: "Residential", teamSize: "6–15", growthObjectives: [] }, [], [{ pillarId: "growth-leadership", value: 65 }, { pillarId: "brand-marketing", value: 65 }, { pillarId: "systems-ai-governance", value: 65 }, { pillarId: "business-development", value: 65 }])).toBe("GROWTH_CONVERSATION"));
});

it("marks the approved assessment configuration active", () => expect(isAssessmentConfigured()).toBe(true));
