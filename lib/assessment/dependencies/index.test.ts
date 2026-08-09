import { describe, expect, it } from "vitest";
import { evaluateDependencies } from "@/lib/assessment/dependencies";
import { fixtureProfile } from "@/lib/assessment/fixtures";

describe("dependency flags", () => {
  it("activates the approved foundational flags", () => {
    const profile = fixtureProfile(3, { GL1: 2, BM1: 2, SG1: 2, GL3: 2, BM6: 2, SG5: 2, SG3: 2, GL6: 2, SG6: 2, BD2: 2, BD3: 2, BM5: 2, BM3: 3 });
    const result = evaluateDependencies(profile.responses, profile.context);
    expect(result.flags).toEqual(expect.arrayContaining(["LEADERSHIP_FOUNDATION", "POSITIONING_FOUNDATION", "LEAD_INFRASTRUCTURE_FIRST", "MEASUREMENT_FOUNDATION", "OWNER_DEPENDENCY_RISK", "AI_GOVERNANCE_PRIORITY", "TARGET_MARKET_FOUNDATION", "PIPELINE_FOUNDATION", "CONVERSION_PRIORITY"]));
  });

  it("treats SG6 N/A as future readiness, not a deficiency", () => {
    const result = evaluateDependencies(fixtureProfile(4, { SG6: "NA" }).responses);
    expect(result.flags).toContain("FUTURE_AI_READINESS");
    expect(result.flags).not.toContain("AI_GOVERNANCE_PRIORITY");
  });
});
