import type { Metadata } from "next";
import { ResultsReport } from "@/components/results/results-report";

export const metadata: Metadata = { title: "Growth Readiness Report" };

export default function ResultsPage() {
  return <main id="main-content" className="bg-cream pt-8 sm:pt-12"><ResultsReport /></main>;
}
