import type { LucideIcon } from "lucide-react";
import { Home, Briefcase, Truck, Wrench, FileLock2, ShoppingCart } from "lucide-react";

export interface UseCase {
  id: string;
  icon: LucideIcon;
  label: string;
  description: string;
  checks: string[];
}

export const USE_CASES: UseCase[] = [
  {
    id: "rental",
    icon: Home,
    label: "Rental",
    description: "Lease agreements, sublets, and rental renewals — before you commit to a home.",
    checks: [
      "Security deposit terms and return conditions",
      "Rent increase caps and notice periods",
      "Early termination penalties",
      "Maintenance and repair responsibility",
    ],
  },
  {
    id: "employment",
    icon: Briefcase,
    label: "Employment",
    description: "Offer letters and employment contracts — know what you're actually agreeing to.",
    checks: [
      "Non-compete and non-solicit scope",
      "Equity vesting schedule and cliffs",
      "Severance and termination terms",
      "IP assignment language",
    ],
  },
  {
    id: "vendor",
    icon: Truck,
    label: "Vendor",
    description: "Supplier and vendor agreements — protect your business from one-sided terms.",
    checks: [
      "Liability caps and indemnification",
      "SLA commitments and penalties",
      "Payment terms and late fees",
      "Auto-renewal and exit clauses",
    ],
  },
  {
    id: "service",
    icon: Wrench,
    label: "Service",
    description: "Freelance and service agreements — scope, pricing, and ownership made clear.",
    checks: [
      "Scope of work and change orders",
      "Ownership of deliverables",
      "Payment milestones",
      "Cancellation and refund terms",
    ],
  },
  {
    id: "nda",
    icon: FileLock2,
    label: "NDA",
    description: "Non-disclosure agreements — understand what you can and can't share.",
    checks: [
      "Definition of confidential information",
      "Duration of confidentiality obligations",
      "Mutual vs one-directional terms",
      "Carve-outs and exceptions",
    ],
  },
  {
    id: "procurement",
    icon: ShoppingCart,
    label: "Procurement",
    description: "Purchase orders and procurement contracts — for teams buying at scale.",
    checks: [
      "Delivery timelines and penalties",
      "Warranty and return conditions",
      "Volume pricing and discount tiers",
      "Compliance and audit rights",
    ],
  },
];
