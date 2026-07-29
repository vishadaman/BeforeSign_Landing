import type { RiskLevel } from "@/lib/constants/contract-demo";

export interface DemoDocClause {
  id: string;
  text: string;
  risk: RiskLevel;
  label: string;
  explanation: string;
}

export interface DemoDocSection {
  heading: string;
  clauses: DemoDocClause[];
}

export const DEMO_DOCUMENT: DemoDocSection[] = [
  {
    heading: "1. Term & Termination",
    clauses: [
      {
        id: "d1",
        text: "This Agreement shall commence on the Effective Date and continue for an initial term of twelve (12) months, automatically renewing thereafter for successive twelve (12) month periods.",
        risk: "high",
        label: "Silent auto-renewal",
        explanation:
          "No reminder is required before renewal. You need to track this date yourself, every year, indefinitely.",
      },
      {
        id: "d2",
        text: "Either party may terminate this Agreement for material breach upon fifteen (15) days' written notice, provided the breaching party fails to cure within such period.",
        risk: "low",
        label: "Standard cure period",
        explanation: "Reasonable and mutual — a typical, fair cure-period clause with no red flags.",
      },
    ],
  },
  {
    heading: "2. Fees & Payment",
    clauses: [
      {
        id: "d3",
        text: "Client agrees to pay all invoiced amounts within fifteen (15) days of receipt. Amounts unpaid after the due date shall accrue interest at 1.5% per month, compounded.",
        risk: "medium",
        label: "Compounding late interest",
        explanation:
          "Compounding interest on a short 15-day window can escalate quickly compared to the industry-standard simple interest.",
      },
      {
        id: "d4",
        text: "All fees are non-refundable and non-cancelable once paid, regardless of usage.",
        risk: "high",
        label: "No refund, no exceptions",
        explanation:
          "There is zero flexibility here — even in cases of service failure, you forfeit the entire payment.",
      },
    ],
  },
  {
    heading: "3. Liability & Indemnification",
    clauses: [
      {
        id: "d5",
        text: "In no event shall either party's aggregate liability exceed the total fees paid in the twelve (12) months preceding the claim.",
        risk: "low",
        label: "Reasonable liability cap",
        explanation: "A 12-month lookback is generous and mutual — this protects both sides fairly.",
      },
      {
        id: "d6",
        text: "Client shall indemnify and hold harmless Service Provider from any and all claims, including those arising from Service Provider's own negligence.",
        risk: "high",
        label: "One-sided indemnity",
        explanation:
          "You'd be covering the other party's legal costs even when the fault is entirely theirs — this is unusually one-sided.",
      },
    ],
  },
  {
    heading: "4. Confidentiality & IP",
    clauses: [
      {
        id: "d7",
        text: "Confidential Information disclosed under this Agreement shall remain protected for a period of five (5) years following termination.",
        risk: "medium",
        label: "Extended confidentiality",
        explanation:
          "Five years is longer than the common 2–3 year standard, but not unreasonable for sensitive data.",
      },
      {
        id: "d8",
        text: "Any feedback, suggestions, or derivative work created by Client while using the Service shall become the sole property of Service Provider.",
        risk: "medium",
        label: "Broad IP assignment",
        explanation:
          "Your own ideas and improvements could legally belong to them — worth negotiating a carve-out.",
      },
    ],
  },
];

export const DEMO_DOC_OVERALL_SCORE = 61;
