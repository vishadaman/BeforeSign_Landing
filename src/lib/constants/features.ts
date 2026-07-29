import type { LucideIcon } from "lucide-react";
import {
  ShieldAlert,
  MessagesSquare,
  SearchX,
  BellRing,
  Handshake,
  ScrollText,
  Bot,
  FileStack,
  GitCompareArrows,
  PenTool,
} from "lucide-react";

export type FeatureVisual = "risk-feed" | "chat" | "redline" | "checklist" | null;

export interface Feature {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  /** Column span on the lg (6-col) bento grid. */
  span: 2 | 3 | 4;
  visual: FeatureVisual;
}

export const FEATURES: Feature[] = [
  {
    id: "risk-detection",
    icon: ShieldAlert,
    title: "Risk detection",
    description: "Every clause scored for financial, legal, and operational risk in real time.",
    span: 4,
    visual: "risk-feed",
  },
  {
    id: "ai-chat",
    icon: Bot,
    title: "AI chat",
    description: "Ask anything about the document and get a cited, contextual answer.",
    span: 2,
    visual: "chat",
  },
  {
    id: "plain-english",
    icon: MessagesSquare,
    title: "Plain English",
    description: "Dense legal language rewritten in the words you'd actually use.",
    span: 2,
    visual: null,
  },
  {
    id: "missing-clauses",
    icon: SearchX,
    title: "Missing clauses",
    description: "Flags what isn't there — protections you'd expect but weren't included.",
    span: 2,
    visual: null,
  },
  {
    id: "renewal-alerts",
    icon: BellRing,
    title: "Renewal alerts",
    description: "Never miss a cancellation window or auto-renewal deadline again.",
    span: 2,
    visual: null,
  },
  {
    id: "negotiation",
    icon: Handshake,
    title: "Negotiation suggestions",
    description: "Specific redlines and talking points ranked by leverage and likelihood.",
    span: 3,
    visual: "redline",
  },
  {
    id: "compliance",
    icon: ScrollText,
    title: "Compliance checks",
    description: "Cross-referenced against GDPR, CCPA, and industry-specific regulation.",
    span: 3,
    visual: "checklist",
  },
  {
    id: "document-summary",
    icon: FileStack,
    title: "Document summary",
    description: "A one-page brief of obligations, dates, and dollar amounts that matter.",
    span: 2,
    visual: null,
  },
  {
    id: "version-comparison",
    icon: GitCompareArrows,
    title: "Version comparison",
    description: "See exactly what changed between drafts, redlined automatically.",
    span: 2,
    visual: null,
  },
  {
    id: "signature-readiness",
    icon: PenTool,
    title: "Signature readiness",
    description: "A final go / no-go score so you know when it's actually safe to sign.",
    span: 2,
    visual: null,
  },
];
