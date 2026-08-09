import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AssessmentShell } from "@/components/assessment/assessment-shell";
import { buildAssessmentResult } from "@/lib/assessment/results";
import { loadAssessmentSession } from "@/lib/assessment/session";
import { PRIMARY_TRADES } from "@/lib/assessment/types";

const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

describe("AssessmentShell", () => {
  beforeEach(() => { window.localStorage.clear(); push.mockReset(); });
  afterEach(cleanup);

  it("exposes the five approved response states before allowing continuation", async () => {
    render(<AssessmentShell />);
    expect(await screen.findAllByRole("radio")).toHaveLength(5);
    const continueButton = screen.getByRole("button", { name: /continue/i });
    expect(continueButton).toBeDisabled();
    fireEvent.click(screen.getByRole("radio", { name: /partially in place/i }));
    expect(continueButton).toBeEnabled();
  });

  it("completes all questions, saves approved context, and survives a session reload", async () => {
    render(<AssessmentShell />);
    await screen.findByRole("radio", { name: /consistent and working/i });

    for (let index = 0; index < 24; index += 1) {
      fireEvent.click(screen.getByRole("radio", { name: /consistent and working/i }));
      fireEvent.click(screen.getByRole("button", { name: /continue/i }));
    }

    await screen.findByRole("heading", { name: /tell us about the business/i });
    const tradeSelect = screen.getByLabelText("Primary Trade") as HTMLSelectElement;
    expect([...tradeSelect.options].slice(1).map((option) => option.text)).toEqual(PRIMARY_TRADES);
    const resultsButton = screen.getByRole("button", { name: /view my results/i });
    expect(resultsButton).toBeDisabled();
    fireEvent.change(screen.getByLabelText(/company name/i), { target: { value: "  ABC Roofing  " } });
    fireEvent.blur(screen.getByLabelText(/company name/i));
    fireEvent.change(screen.getByLabelText(/contractor license number/i), { target: { value: "  LIC-12345  " } });
    fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: "  owner@example.com  " } });
    fireEvent.change(screen.getByLabelText(/phone number/i), { target: { value: "  (555) 555-0123  " } });
    fireEvent.click(screen.getByRole("radio", { name: "Residential" }));
    fireEvent.change(tradeSelect, { target: { value: "Roofing" } });
    fireEvent.click(screen.getByRole("radio", { name: "6–15" }));
    expect(resultsButton).toBeEnabled();
    fireEvent.click(resultsButton);

    await waitFor(() => expect(push).toHaveBeenCalledWith("/results"));
    const restored = loadAssessmentSession(window.localStorage);
    expect(restored.completedAt).toBeTruthy();
    expect(restored.context.companyName).toBe("ABC Roofing");
    expect(restored.context.licenseNumber).toBe("LIC-12345");
    expect(restored.context.email).toBe("owner@example.com");
    expect(restored.context.phone).toBe("(555) 555-0123");
    expect(restored.context.primaryTrade).toBe("Roofing");
    expect(buildAssessmentResult(restored).displayOverallScore).toBe(75);
  }, 15_000);
});
