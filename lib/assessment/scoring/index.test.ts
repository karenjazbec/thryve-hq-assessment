import { describe, expect, it } from "vitest";
import { fixtureProfile } from "@/lib/assessment/fixtures";
import { calculateOverallScore, calculatePillarScore, getPillarStatus, getReadinessLevel } from "@/lib/assessment/scoring";
import { PILLAR_IDS } from "@/lib/assessment/types";

describe("pillar scoring", () => {
  it.each([[1, 0], [2, 25], [3, 50], [4, 75], [5, 100]] as const)("normalizes all %i responses to %i", (answer, expected) => {
    const profile = fixtureProfile(answer);
    for (const pillar of PILLAR_IDS) expect(calculatePillarScore(profile.responses, pillar)).toBe(expected);
  });

  it("excludes SG6 N/A from the Systems denominator", () => {
    const profile = fixtureProfile(5, { SG6: "NA" });
    expect(calculatePillarScore(profile.responses, "systems-ai-governance")).toBe(100);
  });
});

describe("overall weighted score", () => {
  it("uses the approved 30/25/25/20 weighting", () => {
    expect(calculateOverallScore([
      { pillarId: "growth-leadership", value: 100 }, { pillarId: "brand-marketing", value: 75 },
      { pillarId: "systems-ai-governance", value: 50 }, { pillarId: "business-development", value: 25 },
    ])).toBe(66.25);
  });
});

describe("classifications", () => {
  it.each([[0, "Foundation Needed"], [24, "Foundation Needed"], [25, "Building"], [49, "Building"], [50, "Growth Ready"], [69, "Growth Ready"], [70, "Growth Enabled"], [84, "Growth Enabled"], [85, "Advanced"], [100, "Advanced"]] as const)("classifies readiness %i as %s", (score, expected) => expect(getReadinessLevel(score)).toBe(expected));
  it.each([[0, "Priority Pillar"], [39, "Priority Pillar"], [40, "Development Pillar"], [59, "Development Pillar"], [60, "Functional Pillar"], [74, "Functional Pillar"], [75, "Strong Pillar"], [100, "Strong Pillar"]] as const)("classifies pillar %i as %s", (score, expected) => expect(getPillarStatus(score)).toBe(expected));
});
