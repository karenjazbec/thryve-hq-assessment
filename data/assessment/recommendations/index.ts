import type { AssessmentAnswer, QuestionId } from "@/lib/assessment/types";

export type RecommendationState = "LOW" | "DEVELOPING" | "STRONG" | "NA";
export type RecommendationCopy = { title: string; detail: string };
type RecommendationLibrary = Record<QuestionId, Partial<Record<RecommendationState, RecommendationCopy>>>;

export const approvedRecommendations: RecommendationLibrary = {
  GL1: {
    LOW: { title: "Clarify the direction of the business.", detail: "Establish a clear 1–3 year direction so leadership decisions, investments, hiring, marketing, and growth initiatives can support the same destination." },
    DEVELOPING: { title: "Strengthen leadership alignment around the vision.", detail: "Translate the existing direction into clearer business priorities and measurable objectives." },
    STRONG: { title: "Maintain strategic alignment.", detail: "Continue reviewing the company's direction as markets, capabilities, leadership priorities, and growth opportunities evolve." },
  },
  GL2: {
    LOW: { title: "Establish focused 90-day business priorities.", detail: "Identify a limited number of priorities leadership can realistically own, measure, and advance." },
    DEVELOPING: { title: "Make quarterly priorities more operational.", detail: "Clarify ownership, milestones, deadlines, and measures of progress." },
    STRONG: { title: "Continue disciplined quarterly planning.", detail: "Use performance and business conditions to determine the next set of priorities." },
  },
  GL3: {
    LOW: { title: "Establish a leadership scorecard.", detail: "Identify a focused set of KPIs that gives leadership visibility into the areas most important to business performance." },
    DEVELOPING: { title: "Improve KPI discipline.", detail: "Define ownership, data sources, review cadence, and what decisions each KPI should inform." },
    STRONG: { title: "Refine the leadership scorecard.", detail: "Periodically review whether current KPIs still support strategic decisions." },
  },
  GL4: {
    LOW: { title: "Create clearer accountability.", detail: "Assign important initiatives to a responsible owner with a deadline and defined follow-up." },
    DEVELOPING: { title: "Strengthen the accountability rhythm.", detail: "Make progress reviews consistent and document decisions, blockers, and next actions." },
    STRONG: { title: "Maintain accountability while reducing unnecessary oversight.", detail: "Ensure ownership remains clear as the team grows." },
  },
  GL5: {
    LOW: { title: "Create a more structured decision process.", detail: "Use business goals, relevant data, and established priorities to evaluate important decisions." },
    DEVELOPING: { title: "Improve consistency in leadership decisions.", detail: "Define which information and business priorities should guide recurring decisions." },
    STRONG: { title: "Continue evidence-informed decision-making.", detail: "Review whether decision processes remain effective as complexity increases." },
  },
  GL6: {
    LOW: { title: "Reduce unnecessary owner dependency.", detail: "Identify recurring decisions and processes that can be documented, delegated, or assigned while preserving appropriate owner oversight." },
    DEVELOPING: { title: "Continue transferring operational ownership.", detail: "Clarify decision authority and document recurring processes that still depend unnecessarily on the owner." },
    STRONG: { title: "Protect leadership capacity.", detail: "Continue developing team ownership and systems so the owner's time can remain focused on high-value leadership responsibilities." },
  },
  BM1: {
    LOW: { title: "Clarify market positioning.", detail: "Define who the company serves, what it does particularly well, and why the right customer should choose it." },
    DEVELOPING: { title: "Strengthen positioning consistency.", detail: "Make sure the same value proposition appears across the website, sales conversations, proposals, and marketing." },
    STRONG: { title: "Protect and refine differentiation.", detail: "Continue evaluating positioning as competitors, markets, and priority services change." },
  },
  BM2: {
    LOW: { title: "Bring the brand in line with the business.", detail: "Prioritize the customer-facing assets that no longer accurately represent the company's quality, capabilities, or professionalism." },
    DEVELOPING: { title: "Improve brand consistency.", detail: "Align website, messaging, visuals, proposals, and customer-facing materials." },
    STRONG: { title: "Maintain brand credibility.", detail: "Periodically review whether customer-facing assets continue to reflect the company accurately." },
  },
  BM3: {
    LOW: { title: "Evaluate search visibility.", detail: "Review whether prospective customers can discover the company for priority services and markets before increasing search investment." },
    DEVELOPING: { title: "Strengthen search foundations.", detail: "Identify gaps across website content, local visibility, service-market relevance, and search performance." },
    STRONG: { title: "Continue improving qualified search visibility.", detail: "Focus on relevant markets and services rather than visibility for its own sake." },
  },
  BM4: {
    LOW: { title: "Establish a review process.", detail: "Define when reviews are requested, who owns the request, how responses are handled, and how reputation is monitored." },
    DEVELOPING: { title: "Make reputation management consistent.", detail: "Improve request timing, response discipline, and internal ownership." },
    STRONG: { title: "Maintain reputation discipline.", detail: "Continue monitoring review quality, responsiveness, and customer feedback patterns." },
  },
  BM5: {
    LOW: { title: "Clarify the customer next step.", detail: "Make it easier for qualified prospects to understand services, build trust, and take the appropriate action." },
    DEVELOPING: { title: "Reduce conversion friction.", detail: "Review calls to action, forms, navigation, messaging, and the transition from inquiry to follow-up." },
    STRONG: { title: "Continue conversion improvement.", detail: "Use customer behavior and inquiry quality to identify targeted improvements." },
  },
  BM6: {
    LOW: { title: "Establish basic marketing attribution.", detail: "Create enough visibility to understand where meaningful inquiries and opportunities originate." },
    DEVELOPING: { title: "Improve marketing measurement.", detail: "Connect channel activity to inquiries, opportunities, and meaningful business outcomes." },
    STRONG: { title: "Use measurement to guide investment.", detail: "Continue evaluating marketing based on business contribution rather than activity alone." },
  },
  SG1: {
    LOW: { title: "Establish a reliable customer information system.", detail: "Define where prospect and customer information belongs, who maintains it, and what information must be captured." },
    DEVELOPING: { title: "Improve CRM consistency.", detail: "Standardize required fields, stages, ownership, and usage expectations." },
    STRONG: { title: "Optimize CRM value.", detail: "Continue improving data quality, workflows, reporting, and appropriate integrations." },
  },
  SG2: {
    LOW: { title: "Establish a defined lead-management process.", detail: "Clarify who owns new inquiries, expected response steps, status tracking, and follow-up." },
    DEVELOPING: { title: "Improve follow-up consistency.", detail: "Standardize cadence, responsibilities, documentation, and escalation for unattended opportunities." },
    STRONG: { title: "Optimize follow-up performance.", detail: "Review responsiveness, conversion patterns, workflow effectiveness, and customer experience." },
  },
  SG3: {
    LOW: { title: "Document the most important recurring processes.", detail: "Start with workflows where inconsistency, training difficulty, or owner dependency creates the greatest business risk." },
    DEVELOPING: { title: "Strengthen process documentation.", detail: "Establish ownership, update practices, and a consistent location for approved procedures." },
    STRONG: { title: "Maintain a living operating system.", detail: "Review documentation as processes, roles, systems, and requirements change." },
  },
  SG4: {
    LOW: { title: "Identify appropriate automation opportunities.", detail: "Start with repetitive, well-understood processes and preserve human oversight where judgment or customer relationships matter." },
    DEVELOPING: { title: "Improve automation intentionally.", detail: "Evaluate reliability, ownership, exceptions, customer impact, and whether each automation still serves a useful purpose." },
    STRONG: { title: "Optimize rather than automate indiscriminately.", detail: "Continue measuring whether automation improves consistency and capacity without introducing unnecessary complexity." },
  },
  SG5: {
    LOW: { title: "Establish reliable operational visibility.", detail: "Identify the information leadership needs regularly and determine trustworthy data sources." },
    DEVELOPING: { title: "Improve reporting consistency.", detail: "Standardize definitions, ownership, frequency, and decision-making use." },
    STRONG: { title: "Keep reporting decision-focused.", detail: "Remove low-value reporting and improve visibility where leadership needs it most." },
  },
  SG6: {
    LOW: { title: "Establish basic AI governance before expanding AI use.", detail: "Define approved uses, responsible owners, human review, privacy expectations, confidential-information restrictions, and access." },
    DEVELOPING: { title: "Formalize AI governance.", detail: "Document approved tools and use cases, ownership, knowledge sources, access controls, review practices, and change management." },
    STRONG: { title: "Maintain continuous AI governance.", detail: "Periodically review tools, access, approved knowledge, risks, performance, and business requirements." },
    NA: { title: "Prepare before adoption.", detail: "Your company does not currently use AI. If AI is introduced later, establish purpose, ownership, approved use, privacy expectations, access controls, and human oversight before deployment." },
  },
  BD1: {
    LOW: { title: "Define the opportunity process.", detail: "Establish clear stages from qualified conversation through proposal, follow-up, decision, and close." },
    DEVELOPING: { title: "Improve sales-process consistency.", detail: "Clarify stage criteria, ownership, next actions, and documentation." },
    STRONG: { title: "Optimize the sales process.", detail: "Review conversion patterns, cycle time, customer experience, and recurring friction." },
  },
  BD2: {
    LOW: { title: "Clarify priority markets and accounts.", detail: "Identify which customers, segments, services, or account types deserve focused business-development attention." },
    DEVELOPING: { title: "Improve target-market prioritization.", detail: "Use strategic fit and business objectives to concentrate resources." },
    STRONG: { title: "Continuously refine target priorities.", detail: "Adjust account and market focus as opportunities and company capabilities evolve." },
  },
  BD3: {
    LOW: { title: "Create pipeline visibility.", detail: "Establish one place where active opportunities, owners, stages, next steps, and expected decisions can be reviewed." },
    DEVELOPING: { title: "Strengthen pipeline management.", detail: "Improve stage definitions, update discipline, next-action tracking, and leadership review." },
    STRONG: { title: "Use pipeline intelligence strategically.", detail: "Review patterns, bottlenecks, relationship gaps, and future opportunity development." },
  },
  BD4: {
    LOW: { title: "Establish business-development follow-up discipline.", detail: "Define how prospects, proposals, referrals, and relationship opportunities remain active until an appropriate next step is reached." },
    DEVELOPING: { title: "Improve follow-up consistency.", detail: "Use ownership, next-action dates, CRM visibility, and appropriate reminders." },
    STRONG: { title: "Optimize relationship follow-up.", detail: "Continue balancing consistency with personalized, relationship-based communication." },
  },
  BD5: {
    LOW: { title: "Build a relationship-development strategy.", detail: "Identify referral sources, partners, associations, commercial relationships, or strategic accounts that align with business objectives." },
    DEVELOPING: { title: "Make relationship development intentional.", detail: "Define priority relationships, ownership, engagement cadence, and desired outcomes." },
    STRONG: { title: "Deepen strategic relationships.", detail: "Focus on mutual value, consistency, credibility, and long-term relationship quality." },
  },
  BD6: {
    LOW: { title: "Create a post-project relationship process.", detail: "Establish appropriate ways to stay connected with past customers and identify repeat, referral, or expansion opportunities." },
    DEVELOPING: { title: "Strengthen customer retention activity.", detail: "Clarify timing, ownership, customer segmentation, and relationship touchpoints." },
    STRONG: { title: "Use customer relationships as a long-term business asset.", detail: "Continue improving retention, repeat-business, referral, and relationship-development processes." },
  },
};

export function getRecommendationState(answer: AssessmentAnswer): RecommendationState {
  if (answer === "NA") return "NA";
  if (answer <= 2) return "LOW";
  if (answer === 3) return "DEVELOPING";
  return "STRONG";
}

export function getApprovedRecommendation(questionId: QuestionId, answer: AssessmentAnswer): RecommendationCopy {
  const state = getRecommendationState(answer);
  const recommendation = approvedRecommendations[questionId][state];
  if (!recommendation) throw new Error(`No approved ${state} recommendation for ${questionId}`);
  return recommendation;
}
