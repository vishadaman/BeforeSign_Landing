export type RiskLevel = "high" | "medium" | "low";

export interface DemoClause {
  id: string;
  text: string;
  risk: RiskLevel;
  label: string;
  explanation: string;
}

export const DEMO_DOCUMENT_NAME = "MasterServiceAgreement_v3.pdf";

export const DEMO_CLAUSES: DemoClause[] = [
  {
    id: "renewal",
    text: "This Agreement automatically renews for successive 12-month terms unless either party provides written notice of non-renewal at least 90 days prior to expiration.",
    risk: "high",
    label: "Auto-renewal trap",
    explanation:
      "This locks you into another full year unless you cancel exactly 90 days early. Most people miss this window entirely.",
  },
  {
    id: "liability",
    text: "The Service Provider's total liability under this Agreement shall not exceed the fees paid in the preceding one (1) month.",
    risk: "high",
    label: "Liability cap too low",
    explanation:
      "If something goes wrong, you can only recover one month of fees — regardless of the actual damages you incur.",
  },
  {
    id: "non-solicit",
    text: "Client shall not, during the term and for twelve (12) months thereafter, engage, hire, or solicit any employee or contractor of Service Provider.",
    risk: "medium",
    label: "Extended non-solicit",
    explanation:
      "Fairly standard clause, but the 12-month window is longer than the typical 6-month market practice.",
  },
  {
    id: "payment",
    text: "All fees are payable within fifteen (15) days of invoice date. Late payments accrue interest at 1.5% per month.",
    risk: "medium",
    label: "Tight payment window",
    explanation:
      "Fifteen days is stricter than the usual net-30 standard. The 1.5% late interest rate is within normal range.",
  },
  {
    id: "termination",
    text: "Either party may terminate this Agreement for convenience upon thirty (30) days' written notice, without penalty.",
    risk: "low",
    label: "Fair termination terms",
    explanation:
      "Balanced and reciprocal — both sides get an equal, reasonable exit path with no hidden penalty.",
  },
];

export const DEMO_SCORE = 74;
export const DEMO_VERDICT = "Needs negotiation";
