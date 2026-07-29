import type { LucideIcon } from "lucide-react";
import { Lock, BrainCircuit, Globe2, ShieldCheck } from "lucide-react";

export interface TrustClaim {
  icon: LucideIcon;
  label: string;
}

/**
 * Real, verifiable claims only — no fabricated customer logos or reviews.
 * BeforeSign is pre-launch; this strip communicates trust through
 * architecture and principles, not social proof we don't have yet.
 *
 * Kept intentionally short (4, not 8+) — a handful of confident claims
 * read as trustworthy; a wall of badges reads as noise.
 */
export const TRUST_CLAIMS: TrustClaim[] = [
  { icon: Lock, label: "AES-256 encryption, end to end" },
  { icon: BrainCircuit, label: "Never used to train models" },
  { icon: Globe2, label: "GDPR-ready data handling" },
  { icon: ShieldCheck, label: "SOC 2 Type II — in progress" },
];
