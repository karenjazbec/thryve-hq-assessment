import type { AssessmentContext, AssessmentSession } from "@/lib/assessment/types";

export const ASSESSMENT_SESSION_KEY = "thryve-hq:assessment:v1";

export const emptyAssessmentSession: AssessmentSession = { version: 1, responses: {}, context: { growthObjectives: [] } };

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidAssessmentEmail(value?: string) {
  return Boolean(value?.trim() && emailPattern.test(value.trim()));
}

export function hasRequiredAssessmentContext(context: AssessmentContext) {
  return Boolean(
    context.companyName?.trim()
    && context.licenseNumber?.trim()
    && isValidAssessmentEmail(context.email)
    && context.phone?.trim()
    && context.companyType
    && context.primaryTrade?.trim()
    && context.teamSize,
  );
}

export function loadAssessmentSession(storage: Pick<Storage, "getItem">): AssessmentSession {
  try {
    const raw = storage.getItem(ASSESSMENT_SESSION_KEY);
    if (!raw) return emptyAssessmentSession;
    const parsed = JSON.parse(raw) as AssessmentSession;
    return parsed.version === 1 ? parsed : emptyAssessmentSession;
  } catch { return emptyAssessmentSession; }
}

export function saveAssessmentSession(storage: Pick<Storage, "setItem">, session: AssessmentSession) {
  storage.setItem(ASSESSMENT_SESSION_KEY, JSON.stringify(session));
}
