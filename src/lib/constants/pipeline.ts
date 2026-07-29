import type { LucideIcon } from "lucide-react";
import {
  UploadCloud,
  Cog,
  ScanText,
  BrainCircuit,
  Link2,
  ShieldAlert,
  FileCheck2,
  PenTool,
} from "lucide-react";

export interface PipelineStage {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    icon: UploadCloud,
    title: "Upload",
    description: "Any format — PDF, Word, or a scanned photo of a paper contract.",
  },
  {
    icon: Cog,
    title: "Processing",
    description: "The document is parsed, paginated, and structured into sections and clauses.",
  },
  {
    icon: ScanText,
    title: "OCR",
    description: "Scanned or image-based pages are converted into clean, searchable text.",
  },
  {
    icon: BrainCircuit,
    title: "AI analysis",
    description: "Every clause is read in context — not keyword-matched, actually understood.",
  },
  {
    icon: Link2,
    title: "Grounding",
    description: "Findings are checked against real contract law and market-standard terms.",
  },
  {
    icon: ShieldAlert,
    title: "Risk detection",
    description: "Clauses are scored for financial, legal, and operational exposure.",
  },
  {
    icon: FileCheck2,
    title: "Report",
    description: "A plain-English summary, risk score, and negotiation suggestions are compiled.",
  },
  {
    icon: PenTool,
    title: "Signature",
    description: "Sign with confidence — or send it back with exactly what to renegotiate.",
  },
];
