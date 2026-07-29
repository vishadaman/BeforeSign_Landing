import type { LucideIcon } from "lucide-react";
import { Lock, EyeOff, ShieldCheck, Globe2, BrainCircuit, ServerCog } from "lucide-react";

export interface SecurityPoint {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const SECURITY_POINTS: SecurityPoint[] = [
  {
    icon: Lock,
    title: "End-to-end encryption",
    description: "AES-256 at rest, TLS 1.3 in transit. Your documents are encrypted from the moment you upload them.",
  },
  {
    icon: BrainCircuit,
    title: "Your documents never train our models",
    description: "Contracts you upload are used only to generate your analysis — never for model training, ever.",
  },
  {
    icon: EyeOff,
    title: "Private by default",
    description: "Documents are automatically purged from active storage after your session, unless you choose to save them.",
  },
  {
    icon: Globe2,
    title: "GDPR-ready data handling",
    description: "Full data subject rights support, EU data residency options, and transparent processing records.",
  },
  {
    icon: ServerCog,
    title: "Regional processing",
    description: "Choose where your data is processed to meet internal compliance or residency requirements.",
  },
  {
    icon: ShieldCheck,
    title: "Independently audited",
    description: "Annual third-party penetration testing and continuous infrastructure monitoring.",
  },
];

export const CERTIFICATIONS = ["SOC 2 Type II", "GDPR", "CCPA", "ISO 27001"];
