export interface StatCard {
  value: number;
  suffix?: string;
  decimals?: number;
  label: string;
  description: string;
}

export const PROBLEM_STATS: StatCard[] = [
  {
    value: 71,
    suffix: "%",
    label: "Sign without reading",
    description: "of people admit to accepting terms without reading them in full.",
  },
  {
    value: 43,
    label: "Average pages",
    description: "in a typical enterprise vendor or employment contract.",
  },
  {
    value: 6,
    suffix: " hrs",
    label: "Manual review time",
    description: "spent by legal teams reviewing a single mid-size agreement.",
  },
  {
    value: 2.3,
    decimals: 1,
    suffix: "B",
    label: "Lost annually",
    description: "in the US alone to unfavorable terms buried in fine print.",
  },
];

export interface TimelineStep {
  title: string;
  description: string;
}

export const PAIN_TIMELINE: TimelineStep[] = [
  { title: "Contract arrives", description: "40 pages, dense legal language, tight deadline." },
  { title: "Skim, not read", description: "Most people scroll to the signature line in minutes." },
  { title: "Uncertainty sets in", description: "Something feels off, but there's no time to call a lawyer." },
  { title: "Sign anyway", description: "Deadlines win. The contract gets signed unread." },
  { title: "Issues surface later", description: "Auto-renewals, penalties, and caps appear — after it's binding." },
];

export const JARGON_EXAMPLE = {
  legalese:
    "Notwithstanding anything to the contrary herein, Licensee's indemnification obligations pursuant to Section 8.2 shall survive termination of this Agreement in perpetuity and shall not be subject to the limitation of liability set forth in Section 9.1.",
  plain:
    "Even after this contract ends, you must keep covering the other party's legal costs forever — and that promise isn't capped, unlike everything else in the agreement.",
};
