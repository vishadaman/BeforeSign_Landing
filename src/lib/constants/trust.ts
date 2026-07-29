import type { LucideIcon } from "lucide-react";
import {
  Lock,
  EyeOff,
  ShieldCheck,
  Globe2,
  BrainCircuit,
  KeyRound,
  FileLock2,
  Fingerprint,
} from "lucide-react";

export interface TrustClaim {
  icon: LucideIcon;
  label: string;
}

/**
 * Real, verifiable claims only — no fabricated customer logos or reviews.
 * BeforeSign is pre-launch; this strip communicates trust through
 * architecture and principles, not social proof we don't have yet.
 */
export const TRUST_CLAIMS: TrustClaim[] = [
  { icon: Lock, label: "AES-256 encryption at rest" },
  { icon: KeyRound, label: "TLS 1.3 in transit" },
  { icon: BrainCircuit, label: "Never used to train models" },
  { icon: EyeOff, label: "Private by default" },
  { icon: Globe2, label: "GDPR-ready data handling" },
  { icon: FileLock2, label: "SOC 2 Type II — in progress" },
  { icon: Fingerprint, label: "Independent audits, annually" },
  { icon: ShieldCheck, label: "You own your documents. Always." },
];
