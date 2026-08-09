export const PILLAR_IDS = ["growth-leadership", "brand-marketing", "systems-ai-governance", "business-development"] as const;
export type PillarId = (typeof PILLAR_IDS)[number];

export const QUESTION_IDS = [
  "GL1", "GL2", "GL3", "GL4", "GL5", "GL6",
  "BM1", "BM2", "BM3", "BM4", "BM5", "BM6",
  "SG1", "SG2", "SG3", "SG4", "SG5", "SG6",
  "BD1", "BD2", "BD3", "BD4", "BD5", "BD6",
] as const;
export type QuestionId = (typeof QUESTION_IDS)[number];

export type AssessmentResponseValue = 1 | 2 | 3 | 4 | 5;
export type AssessmentAnswer = AssessmentResponseValue | "NA";

export type AssessmentQuestion = {
  id: QuestionId;
  pillarId: PillarId;
  prompt: string;
  allowsNotApplicable?: boolean;
};

export type AssessmentResponses = Partial<Record<QuestionId, AssessmentAnswer>>;

export type CompanyType = "Residential" | "Commercial" | "Both";
export type TeamSize = "1–5" | "6–15" | "16–30" | "31–75" | "76+";
export const PRIMARY_TRADES = [
  "General Contractor", "Home Builder", "Remodeling / Renovation", "Roofing", "Restoration", "HVAC", "Plumbing", "Electrical", "Mechanical", "Concrete / Masonry", "Painting / Coatings", "Flooring", "Landscaping / Outdoor Services", "Windows & Doors", "Solar / Energy", "Fire / Life Safety", "Facility / Building Services", "Tenant Improvement", "Design-Build", "Specialty Contractor", "Other",
] as const;
export type PrimaryTrade = (typeof PRIMARY_TRADES)[number];
export const GROWTH_OBJECTIVES = [
  "Strengthen overall business infrastructure",
  "Improve marketing and visibility",
  "Improve CRM/follow-up",
  "Improve systems and operations",
  "Implement AI responsibly",
  "Grow commercial business",
  "Build referral/partnership channels",
  "Reduce owner dependency",
  "Improve reporting/accountability",
] as const;
export type GrowthObjective = (typeof GROWTH_OBJECTIVES)[number];

export type AssessmentContext = {
  companyName?: string;
  licenseNumber?: string;
  email?: string;
  phone?: string;
  companyType?: CompanyType;
  primaryTrade?: PrimaryTrade;
  otherTrade?: string;
  teamSize?: TeamSize;
  growthObjectives: GrowthObjective[];
  biggestChallenge?: string;
};

export type AssessmentSession = {
  version: 1;
  responses: AssessmentResponses;
  context: AssessmentContext;
  completedAt?: string;
};

export type PillarScore = { pillarId: PillarId; value: number };

export const PILLAR_NAMES: Record<PillarId, string> = {
  "growth-leadership": "Growth Leadership",
  "brand-marketing": "Brand & Marketing",
  "systems-ai-governance": "Systems, AI & Governance",
  "business-development": "Business Development",
};
