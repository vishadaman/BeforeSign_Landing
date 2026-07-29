import type { RiskLevel } from "@/lib/constants/contract-demo";

export const RISK_META: Record<
  RiskLevel,
  {
    label: string;
    dot: string;
    text: string;
    bg: string;
    ring: string;
    badgeVariant: "high" | "medium" | "low";
  }
> = {
  high: {
    label: "High risk",
    dot: "bg-risk-high",
    text: "text-risk-high",
    bg: "bg-risk-high-bg",
    ring: "ring-risk-high/30",
    badgeVariant: "high",
  },
  medium: {
    label: "Medium risk",
    dot: "bg-risk-medium",
    text: "text-risk-medium",
    bg: "bg-risk-medium-bg",
    ring: "ring-risk-medium/30",
    badgeVariant: "medium",
  },
  low: {
    label: "Low risk",
    dot: "bg-risk-low",
    text: "text-risk-low",
    bg: "bg-risk-low-bg",
    ring: "ring-risk-low/30",
    badgeVariant: "low",
  },
};
