import { describe, expect, it } from "vitest";
import { buildTimeline, TIMELINE_CAPACITY } from "@/lib/assessment/timeline";
import { QUESTION_IDS } from "@/lib/assessment/types";

describe("timeline engine", () => {
  it("honors every phase capacity", () => {
    const timeline = buildTimeline(QUESTION_IDS.map((questionId) => ({ questionId, answer: 2 as const })), []);
    for (const [phase, capacity] of Object.entries(TIMELINE_CAPACITY)) expect(timeline.filter((item) => item.phase === phase)).toHaveLength(capacity);
  });

  it("does not place downstream activity before an unresolved dependency", () => {
    const timeline = buildTimeline([{ questionId: "BM1", answer: 2 }, { questionId: "BM3", answer: 2 }], ["POSITIONING_FOUNDATION"]);
    expect(timeline.find((item) => item.questionId === "BM1")?.phase).toBe("DAYS_1_30");
    expect(timeline.find((item) => item.questionId === "BM3")?.phase).toBe("DAYS_90_PLUS");
  });
});
