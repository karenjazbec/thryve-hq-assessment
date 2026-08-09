import type { AssessmentQuestion } from "@/lib/assessment/types";

export const assessmentQuestions: readonly AssessmentQuestion[] = [
  { id: "GL1", pillarId: "growth-leadership", prompt: "Our leadership team has a clear vision for where the business is going over the next 1–3 years." },
  { id: "GL2", pillarId: "growth-leadership", prompt: "We have clearly defined business priorities for the next 90 days." },
  { id: "GL3", pillarId: "growth-leadership", prompt: "We regularly review a defined set of KPIs to understand how the business is performing." },
  { id: "GL4", pillarId: "growth-leadership", prompt: "Important initiatives have a clear owner, deadline, and follow-up process." },
  { id: "GL5", pillarId: "growth-leadership", prompt: "Our leadership team uses goals and business data to guide important decisions." },
  { id: "GL6", pillarId: "growth-leadership", prompt: "The business can operate effectively without the owner personally managing every important process or decision." },
  { id: "BM1", pillarId: "brand-marketing", prompt: "A prospective customer can quickly understand who we serve, what we do, and why they should choose us." },
  { id: "BM2", pillarId: "brand-marketing", prompt: "Our website and marketing materials accurately reflect the quality and professionalism of our company today." },
  { id: "BM3", pillarId: "brand-marketing", prompt: "Our business is visible when prospective customers search online for the services we provide in our priority markets." },
  { id: "BM4", pillarId: "brand-marketing", prompt: "We have a consistent process for requesting, monitoring, and responding to customer reviews." },
  { id: "BM5", pillarId: "brand-marketing", prompt: "Our website and marketing make it clear what a qualified prospect should do next." },
  { id: "BM6", pillarId: "brand-marketing", prompt: "We can identify which marketing activities are generating meaningful inquiries or opportunities." },
  { id: "SG1", pillarId: "systems-ai-governance", prompt: "Customer and prospect information is consistently captured and maintained in a central CRM or business system." },
  { id: "SG2", pillarId: "systems-ai-governance", prompt: "Every new inquiry has a defined follow-up process, including who is responsible and what happens next." },
  { id: "SG3", pillarId: "systems-ai-governance", prompt: "Our important recurring business processes are documented so the team knows how work should be handled." },
  { id: "SG4", pillarId: "systems-ai-governance", prompt: "We use automation intentionally to reduce repetitive work while maintaining appropriate human oversight." },
  { id: "SG5", pillarId: "systems-ai-governance", prompt: "Leadership can easily access reliable information about leads, pipeline, marketing, and other important business activity." },
  { id: "SG6", pillarId: "systems-ai-governance", prompt: "If we use AI, we have clear rules for approved use, human review, privacy, confidential information, and access.", allowsNotApplicable: true },
  { id: "BD1", pillarId: "business-development", prompt: "We have a defined process for moving qualified opportunities from first conversation through proposal and decision." },
  { id: "BD2", pillarId: "business-development", prompt: "We know which customer types, market segments, or accounts are most valuable for us to pursue." },
  { id: "BD3", pillarId: "business-development", prompt: "Leadership has clear visibility into active opportunities, next steps, ownership, and pipeline status." },
  { id: "BD4", pillarId: "business-development", prompt: "Prospects, proposals, referrals, and relationship opportunities receive consistent follow-up." },
  { id: "BD5", pillarId: "business-development", prompt: "We intentionally develop referral sources, partnerships, or strategic relationships in addition to relying on inbound leads." },
  { id: "BD6", pillarId: "business-development", prompt: "We have a process for staying connected with past customers and identifying repeat, referral, or expansion opportunities." },
] as const;

export const questionsById = Object.fromEntries(assessmentQuestions.map((question) => [question.id, question])) as Record<(typeof assessmentQuestions)[number]["id"], AssessmentQuestion>;
