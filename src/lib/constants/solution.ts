import type { LucideIcon } from "lucide-react";
import { UploadCloud, ScanSearch, BookOpenCheck, Handshake, BadgeCheck } from "lucide-react";

export interface SolutionStep {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const SOLUTION_STEPS: SolutionStep[] = [
  {
    icon: UploadCloud,
    title: "Upload",
    description: "Drop in any PDF, Word doc, or scanned contract. No formatting required.",
  },
  {
    icon: ScanSearch,
    title: "Analyze",
    description: "AI reads every clause, cross-referencing thousands of real-world agreements.",
  },
  {
    icon: BookOpenCheck,
    title: "Understand",
    description: "Risk, obligations, and hidden terms explained in plain English — instantly.",
  },
  {
    icon: Handshake,
    title: "Negotiate",
    description: "Get specific redline suggestions and talking points to push back with confidence.",
  },
  {
    icon: BadgeCheck,
    title: "Sign confidently",
    description: "Know exactly what you're agreeing to before your name ever hits the page.",
  },
];
